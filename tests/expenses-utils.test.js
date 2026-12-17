const assert = require("node:assert/strict");
const test = require("node:test");
const {
  CATEGORIES,
  deleteExpense,
  fetchExpenses,
  insertExpense,
  normalizeExpense,
  summarizeMonth,
  updateExpense
} = require("../expenses-utils.js");

function createExpenseClient(records = [], options = {}) {
  const calls = { insert: [], update: [], delete: [], ranges: [] };
  return {
    calls,
    from(table) {
      assert.equal(table, "expenses");
      return {
        select(columns, selectOptions) {
          const filters = [];
          const query = {
            eq(column, value) {
              filters.push([column, value]);
              return query;
            },
            order(column, orderOptions) {
              query.orderColumn = column;
              query.ascending = orderOptions.ascending;
              return query;
            },
            async range(from, to) {
              calls.ranges.push({ columns, count: selectOptions.count, filters, from, to });
              if (options.fetchError) return { data: null, error: options.fetchError, count: null };
              if (options.networkError) throw new Error("Failed to fetch");
              const matching = records.filter(record =>
                filters.every(([column, value]) => record[column] === value)
              );
              if (options.incomplete && from > 0) {
                return { data: [], error: null, count: matching.length };
              }
              return { data: matching.slice(from, to + 1), error: null, count: matching.length };
            }
          };
          return query;
        },
        insert(record) {
          calls.insert.push(record);
          return {
            select() {
              return {
                async single() {
                  if (options.insertError) return { data: null, error: options.insertError };
                  records.push(record);
                  return { data: record, error: null };
                }
              };
            }
          };
        },
        update(changes) {
          calls.update.push({ changes, id: "" });
          const call = calls.update[calls.update.length - 1];
          return {
            eq(column, value) {
              assert.equal(column, "id");
              call.id = value;
              return this;
            },
            select() {
              return {
                async maybeSingle() {
                  if (options.updateError) return { data: null, error: options.updateError };
                  const record = records.find(item => item.id === call.id);
                  if (!record) return { data: null, error: null };
                  Object.assign(record, changes);
                  return { data: record, error: null };
                }
              };
            }
          };
        },
        delete() {
          calls.delete.push({ id: "" });
          const call = calls.delete[calls.delete.length - 1];
          return {
            eq(column, value) {
              assert.equal(column, "id");
              call.id = value;
              return this;
            },
            select() {
              return {
                async maybeSingle() {
                  if (options.deleteError) return { data: null, error: options.deleteError };
                  const index = records.findIndex(item => item.id === call.id);
                  if (index < 0) return { data: null, error: null };
                  const [deleted] = records.splice(index, 1);
                  return { data: { id: deleted.id }, error: null };
                }
              };
            }
          };
        }
      };
    }
  };
}

test("validates the supported expense categories, VND amount and optional note", () => {
  assert.deepEqual(CATEGORIES, ["court", "shuttle", "equipment", "other"]);
  assert.deepEqual(normalizeExpense({
    id: "e1",
    period: "2026-12",
    category: "court",
    amount: "150000",
    note: "  Court rental "
  }), {
    id: "e1",
    period: "2026-12",
    category: "court",
    amount: 150000,
    note: "Court rental"
  });
  assert.equal(normalizeExpense({
    id: "e2",
    period: "2026-12",
    category: "other",
    amount: 0,
    note: " "
  }).note, null);
  for (const amount of [-1, 0.5, Number.MAX_SAFE_INTEGER + 1, ""]) {
    assert.throws(() => normalizeExpense({
      id: "bad",
      period: "2026-12",
      category: "other",
      amount
    }), /Expense amount/);
  }
  assert.throws(() => normalizeExpense({
    id: "bad",
    period: "2026-13",
    category: "other",
    amount: 1
  }), /period/);
  assert.throws(() => normalizeExpense({
    id: "bad",
    period: "2026-12",
    category: "unknown",
    amount: 1
  }), /category/);
});

test("summarizes Paid fees only and avoids claiming profit when no expenses exist", () => {
  const fees = [
    { id: "f1", period: "2026-12", status: "Paid", amount: 300000 },
    { id: "f2", period: "2026-12", status: "Due", amount: 200000 },
    { id: "f3", period: "2026-12", status: "Overdue", amount: 100000 },
    { id: "f4", period: "2026-11", status: "Paid", amount: 700000 }
  ];
  assert.deepEqual(summarizeMonth(fees, [], "2026-12"), {
    income: 300000,
    expenses: 0,
    difference: null,
    hasExpenses: false
  });
  assert.deepEqual(summarizeMonth(fees, [{
    id: "e1",
    period: "2026-12",
    category: "shuttle",
    amount: 50000,
    note: null
  }], "2026-12"), {
    income: 300000,
    expenses: 50000,
    difference: 250000,
    hasExpenses: true
  });
  assert.throws(() => summarizeMonth(fees, [
    { id: "e1", period: "2026-12", category: "other", amount: 1, note: null },
    { id: "e1", period: "2026-12", category: "other", amount: 1, note: null }
  ], "2026-12"), /Duplicate expense/);
});

test("fetches all monthly expenses with exact-count pagination and surfaces read errors", async () => {
  const records = Array.from({ length: 1002 }, (_, index) => ({
    id: `e${index}`,
    period: "2026-12",
    category: "other",
    amount: index,
    note: null
  }));
  const client = createExpenseClient(records);
  const results = await fetchExpenses(client, "2026-12");
  assert.equal(results.length, 1002);
  assert.deepEqual(client.calls.ranges.map(range => [range.from, range.to]), [
    [0, 999],
    [1000, 1999]
  ]);
  assert.equal(client.calls.ranges[0].count, "exact");
  assert.deepEqual(client.calls.ranges[0].filters, [["period", "2026-12"]]);
  await assert.rejects(
    fetchExpenses(createExpenseClient(records, { incomplete: true }), "2026-12"),
    /incomplete or oversized page/
  );
  await assert.rejects(
    fetchExpenses(createExpenseClient([], {
      fetchError: { code: "42501", message: "permission denied" }
    }), "2026-12"),
    /expenses: permission denied/
  );
  await assert.rejects(
    fetchExpenses(createExpenseClient([], { networkError: true }), "2026-12"),
    /Failed to fetch/
  );
});

test("inserts, edits and deletes only confirmed expense records", async () => {
  const records = [];
  const client = createExpenseClient(records);
  const inserted = await insertExpense(client, {
    id: "e1",
    period: "2026-12",
    category: "court",
    amount: 120000,
    note: ""
  });
  assert.deepEqual(inserted, {
    id: "e1",
    period: "2026-12",
    category: "court",
    amount: 120000,
    note: null
  });
  const updated = await updateExpense(client, {
    id: "e1",
    period: "2026-11",
    category: "equipment",
    amount: 90000,
    note: "Net"
  });
  assert.equal(updated.period, "2026-11");
  assert.equal(updated.category, "equipment");
  assert.equal(updated.amount, 90000);
  assert.deepEqual(client.calls.update[0], {
    changes: {
      period: "2026-11",
      category: "equipment",
      amount: 90000,
      note: "Net"
    },
    id: "e1"
  });
  assert.deepEqual(await deleteExpense(client, "e1"), { id: "e1" });
  assert.equal(records.length, 0);

  const rlsClient = createExpenseClient([], {
    insertError: { code: "42501", message: "permission denied" }
  });
  await assert.rejects(insertExpense(rlsClient, {
    id: "e2",
    period: "2026-12",
    category: "other",
    amount: 100
  }), /permission denied/);

  const networkClient = createExpenseClient([], {
    deleteError: { message: "Failed to fetch" }
  });
  await assert.rejects(deleteExpense(networkClient, "e3"), /Failed to fetch/);

  const deniedUpdateClient = createExpenseClient([], {
    updateError: { code: "42501", message: "permission denied" }
  });
  await assert.rejects(updateExpense(deniedUpdateClient, {
    id: "e4",
    period: "2026-12",
    category: "other",
    amount: 1
  }), /permission denied/);
});
