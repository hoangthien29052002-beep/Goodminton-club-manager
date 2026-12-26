const assert = require("node:assert/strict");
const test = require("node:test");
const { fetchAllRows, fetchTableRows } = require("../data-utils.js");

function fakeClient(rows, options = {}) {
  const calls = [];
  return {
    calls,
    from(table) {
      return {
        select(columns, selectOptions) {
          return {
            order(column) {
              return {
                async range(from, to) {
                  calls.push({ table, columns, count: selectOptions.count, column, from, to });
                  if (options.respond) return options.respond(calls.length, from, to);
                  const end = Math.min(to + 1, from + (options.serverCap || Infinity));
                  return { data: rows.slice(from, end), error: null, count: rows.length };
                }
              };
            }
          };
        }
      };
    }
  };
}

const makeRows = count => Array.from({ length: count }, (_, index) => ({ id: `r${index}`, value: index }));

test("reads more than 1,000 rows without truncation or changes", async () => {
  const rows = makeRows(2503);
  const client = fakeClient(rows);
  assert.deepEqual(await fetchTableRows(client, "students", "id,value"), rows);
  assert.deepEqual(client.calls.map(call => call.from), [0, 1000, 2000]);
  assert.deepEqual([client.calls[0].columns, client.calls[0].count, client.calls[0].column], ["id,value", "exact", "id"]);
});

test("still reads everything when the server caps pages below the requested size", async () => {
  const rows = makeRows(1200);
  assert.equal((await fetchTableRows(fakeClient(rows, { serverCap: 500 }), "attendance")).length, 1200);
});

test("returns an empty list for an empty table", async () => {
  assert.deepEqual(await fetchTableRows(fakeClient([]), "classes"), []);
});

test("fails instead of returning partial data", async () => {
  const cases = [
    [/network down/, call => call === 1 ? { data: [{ id: 1 }], count: 2 } : { error: { message: "network down" } }],
    [/row count changed/, call => ({ data: [{ id: call }], count: call === 1 ? 2 : 3 })],
    [/returned twice/, () => ({ data: [{ id: 1 }], count: 2 })],
    [/incomplete page/, () => ({ data: [], count: 2 })],
    [/exact row count/, () => ({ data: [], count: null })],
    [/more records/, () => ({ data: [{ id: 1 }, { id: 2 }], count: 1 })]
  ];
  for (const [pattern, respond] of cases) {
    await assert.rejects(fetchTableRows(fakeClient([], { respond }), "students"), pattern);
  }
});

test("keeps error codes and wraps thrown request errors", async () => {
  await assert.rejects(
    fetchAllRows(() => ({ range: async () => ({ error: { message: "denied", code: "42501" } }) }), "students"),
    error => error.code === "42501" && error.message === "students: denied"
  );
  await assert.rejects(
    fetchAllRows(() => ({ range: async () => { throw new TypeError("Failed to fetch"); } }), "students"),
    /students: Failed to fetch/
  );
});
