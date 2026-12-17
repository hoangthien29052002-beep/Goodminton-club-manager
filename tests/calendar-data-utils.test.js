const assert = require("node:assert/strict");
const test = require("node:test");
const calendarUtils = require("../calendar-utils.js");
const { fetchCalendarData, stopSchedule } = require("../calendar-data-utils.js");

function fakeClient(responses) {
  return {
    from(table) {
      return {
        async select() {
          return responses[table];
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
