const assert = require("node:assert/strict");
const test = require("node:test");
const calendarUtils = require("../calendar-utils.js");
const {
  deleteException,
  deleteSeries,
  fetchCalendarData,
  insertSeries,
  saveException,
  splitSchedule,
  stopSchedule,
  updateSeries
} = require("../calendar-data-utils.js");

function fakeClient(responses) {
  return {
    from(table) {
      return {
        select() {
          const { data, error } = responses[table];
          return {
            order: () => ({
              async range(start, end) {
                return { data: data && data.slice(start, end + 1), error, count: data ? data.length : null };
              }
            })
          };
        }
      };
    }
  };
}

test("fetches calendar rows from fake Supabase data", async () => {
  const result = await fetchCalendarData(fakeClient({
    personal_schedules: {
      data: [{
        id: "series-a", title: "Đi làm", event_type: "work",
        start_date: "2026-12-21", start_time: "08:00", end_time: "17:00",
        recurrence_rule: "weekly", recurrence_weekdays: [1,2,3,4,5],
        recurrence_end_date: null, note: "", status: "busy"
      }],
      error: null
    },
    personal_schedule_exceptions: { data: [], error: null }
  }), calendarUtils);
  assert.equal(result.schedules.length, 1);
  assert.equal(result.exceptions.length, 0);
});

test("surfaces fake RLS denial and network errors", async () => {
  await assert.rejects(
    fetchCalendarData(fakeClient({
      personal_schedules: { data: null, error: { message: "row-level security denied" } },
      personal_schedule_exceptions: { data: [], error: null }
    }), calendarUtils),
    /row-level security denied/
  );
  await assert.rejects(
    fetchCalendarData(fakeClient({
      personal_schedules: { data: null, error: { message: "network unavailable" } },
      personal_schedule_exceptions: { data: [], error: null }
    }), calendarUtils),
    /network unavailable/
  );
});

test("calls the stop RPC with the exact series, date and exception confirmation", async () => {
  let rpcArguments;
  const client = {
    rpc(name, args) {
      rpcArguments = { name, args };
      return Promise.resolve({ error: null });
    }
  };
  await stopSchedule(client, "series-a", "2027-03-01", true);
  assert.deepEqual(rpcArguments, {
    name: "stop_personal_schedule",
    args: {
      p_series_id: "series-a",
      p_from_date: "2027-03-01",
      p_delete_future_exceptions: true
    }
  });
});

test("surfaces fake stop RPC errors", async () => {
  await assert.rejects(
    stopSchedule({
      rpc() {
        return Promise.resolve({ error: { message: "future exceptions require confirmation" } });
      }
    }, "series-a", "2027-03-01", false),
    /future exceptions require confirmation/
  );
});

function writeClient(result, log = []) {
  const builder = {
    insert(row) { log.push(["insert", row]); return builder; },
    update(row) { log.push(["update", row]); return builder; },
    delete() { log.push(["delete"]); return builder; },
    upsert(row, options) { log.push(["upsert", row, options]); return builder; },
    eq(column, value) { log.push(["eq", column, value]); return builder; },
    async select(columns) { log.push(["select", columns]); return result; }
  };
  return { log, from(table) { log.push(["from", table]); return builder; } };
}

const exceptionRow = {
  id: "x1", series_id: "series-a", original_date: "2027-03-01", exception_type: "cancel"
};

const writes = [
  ["insert", client => insertSeries(client, { id: "series-a" }), { id: "series-a" }],
  ["update", client => updateSeries(client, "series-a", { title: "New" }), { id: "series-a" }],
  ["delete series", client => deleteSeries(client, "series-a"), { id: "series-a" }],
  ["save exception", client => saveException(client, exceptionRow), exceptionRow],
  ["delete exception", client => deleteException(client, "x1"), { id: "x1" }]
];

for (const [name, write, row] of writes) {
  test(`${name} succeeds only when the affected row is returned`, async () => {
    assert.deepEqual(await write(writeClient({ data: [row], error: null })), row);
    for (const data of [[], null, [row, row], [{ ...row, id: "other", series_id: "other" }]]) {
      await assert.rejects(
        write(writeClient({ data, error: null })),
        error => error.code === "NO_ROWS" && /Nothing was changed/.test(error.message)
      );
    }
    await assert.rejects(
      write(writeClient({ data: null, error: { message: "row-level security", code: "42501" } })),
      error => error.code === "42501"
    );
  });
}

test("targets one series by ID and keeps the exception conflict key", async () => {
  const update = writeClient({ data: [{ id: "series-a" }], error: null });
  await updateSeries(update, "series-a", { title: "New" });
  assert.deepEqual(update.log.find(entry => entry[0] === "eq"), ["eq", "id", "series-a"]);

  const upsert = writeClient({ data: [exceptionRow], error: null });
  await saveException(upsert, exceptionRow);
  assert.deepEqual(upsert.log.find(entry => entry[0] === "upsert")[2], { onConflict: "series_id,original_date" });
});

test("passes the split series to the split RPC and surfaces its refusal", async () => {
  let call;
  const series = {
    id: "series-b", title: "Work", event_type: "work", start_time: "08:00", end_time: "17:00",
    recurrence_rule: "weekly", recurrence_weekdays: [1], recurrence_end_date: null, note: ""
  };
  await splitSchedule({ async rpc(name, args) { call = { name, args }; return { error: null }; } },
    "series-a", "2027-03-01", series);
  assert.equal(call.name, "split_personal_schedule");
  assert.deepEqual([call.args.p_series_id, call.args.p_from_date, call.args.p_new_id], ["series-a", "2027-03-01", "series-b"]);
  await assert.rejects(
    splitSchedule({ async rpc() { return { error: { message: "Personal schedule series not found.", code: "P0002" } }; } },
      "series-a", "2027-03-01", series),
    error => error.code === "P0002"
  );
});

test("reads calendar tables beyond 1,000 rows", async () => {
  const exceptions = Array.from({ length: 1500 }, (_, index) => ({
    id: `x${index}`, series_id: "series-a", original_date: "2027-03-01", exception_type: "cancel"
  }));
  const result = await fetchCalendarData(fakeClient({
    personal_schedules: { data: [], error: null },
    personal_schedule_exceptions: { data: exceptions, error: null }
  }), calendarUtils);
  assert.equal(result.exceptions.length, 1500);
});
