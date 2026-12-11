const assert = require("node:assert/strict");
const test = require("node:test");
const { createBackup, getBackupFileName, TABLE_NAMES } = require("../backup.js");

function createMockClient(tables, options = {}) {
  const requestedRanges = [];
  const requestedQueries = [];
  return {
    requestedRanges,
    requestedQueries,
    from(tableName) {
      return {
        select(columns, selectOptions) {
          return {
            order(column, orderOptions) {
              return {
                async range(from, to) {
                  requestedRanges.push({ tableName, from, to });
                  requestedQueries.push({
                    tableName,
                    columns,
                    count: selectOptions.count,
                    orderColumn: column,
                    ascending: orderOptions.ascending
                  });
                  if (options.errorTable === tableName) {
                    return {
                      data: null,
                      error: { message: "permission denied", code: "42501" },
                      count: null
                    };
                  }
                  const rows = tables[tableName];
                  if (!rows) throw new Error("mock has no table");
                  const count = options.invalidCountTable === tableName ? null : rows.length;
                  return { data: rows.slice(from, to + 1), error: null, count };
                }
              };
            }
          };
        }
      };
    }
  };
}

test("exports all four tables across pages with exact counts and preserved rows", async () => {
  const tables = {
    students: Array.from({ length: 1002 }, (_, id) => ({ id, name: `Student ${id}` })),
    classes: [{ id: "class-1" }],
    attendance: [{ id: "attendance-1", studentId: 1, classId: "class-1" }],
    fees: [{ id: "fee-1", studentId: 1 }]
  };
  const client = createMockClient(tables);
  const timestamp = new Date("2026-12-11T07:21:00.000Z");
  const backup = await createBackup(client, timestamp);

  assert.deepEqual(Object.keys(backup.tables), TABLE_NAMES);
  assert.equal(backup.formatVersion, 1);
  assert.equal(backup.backedUpAt, timestamp.toISOString());
  assert.deepEqual(backup.counts, {
    students: 1002,
    classes: 1,
    attendance: 1,
    fees: 1
  });
  assert.equal(backup.tables.students.length, 1002);
  assert.deepEqual(backup.tables.attendance[0], tables.attendance[0]);
  assert.deepEqual(backup.tables.fees[0], tables.fees[0]);
  assert.deepEqual(JSON.parse(JSON.stringify(backup)), backup);
  assert.deepEqual(client.requestedRanges.slice(0, 2), [
    { tableName: "students", from: 0, to: 999 },
    { tableName: "students", from: 1000, to: 1999 }
  ]);
  assert.deepEqual(client.requestedQueries[0], {
    tableName: "students",
    columns: "*",
    count: "exact",
    orderColumn: "id",
    ascending: true
  });
});

test("does not return a backup when RLS rejects a table", async () => {
  const tables = { students: [], classes: [], attendance: [], fees: [] };
  const client = createMockClient(tables, { errorTable: "attendance" });

  await assert.rejects(
    createBackup(client),
    error => error.message === "attendance: Supabase denied access to this table." &&
      error.backupDiagnostics.tableName === "attendance" &&
      error.backupDiagnostics.operation === "SELECT with exact count and pagination" &&
      error.backupDiagnostics.code === "42501" &&
      error.backupDiagnostics.source === "supabase" &&
      error.backupDiagnostics.category === "permission"
  );
});

test("does not return a backup when the network request fails", async () => {
  const client = createMockClient({ students: [], classes: [], attendance: [], fees: [] });
  client.from = tableName => ({
    select: () => ({
      order: () => ({
        async range() {
          if (tableName === "classes") {
            return { data: null, error: { message: "Failed to fetch" }, count: null };
          }
          return { data: [], error: null, count: 0 };
        }
      })
    })
  });

  await assert.rejects(
    createBackup(client),
    error => error.message === "classes: Supabase could not be reached." &&
      error.backupDiagnostics.tableName === "classes" &&
      error.backupDiagnostics.operation === "SELECT with exact count and pagination" &&
      error.backupDiagnostics.code === "NETWORK_ERROR" &&
      error.backupDiagnostics.source === "supabase" &&
      error.backupDiagnostics.category === "network"
  );
});

test("does not return a backup when an exact row count is unavailable", async () => {
  const tables = { students: [], classes: [], attendance: [], fees: [] };
  const client = createMockClient(tables, { invalidCountTable: "students" });

  await assert.rejects(createBackup(client), /students: Supabase did not return a valid exact row count/);
});

test("does not return a backup if a page is missing despite a larger exact count", async () => {
  const client = createMockClient({ students: [], classes: [], attendance: [], fees: [] });
  client.from = tableName => ({
    select: () => ({
      order: () => ({
        async range() {
          return {
            data: [],
            error: null,
            count: tableName === "students" ? 1 : 0
          };
        }
      })
    })
  });

  await assert.rejects(createBackup(client), /students: Supabase returned an incomplete page/);
});

test("does not return a backup if the exact row count changes between pages", async () => {
  const client = createMockClient({ students: [], classes: [], attendance: [], fees: [] });
  let studentPage = 0;
  client.from = tableName => ({
    select: () => ({
      order: () => ({
        async range() {
          if (tableName === "students") {
            studentPage += 1;
            return {
              data: studentPage === 1 ? [{ id: "student-1" }] : [{ id: "student-2" }],
              error: null,
              count: studentPage === 1 ? 2 : 3
            };
          }
          return { data: [], error: null, count: 0 };
        }
      })
    })
  });

  await assert.rejects(createBackup(client, new Date(), 1), /students: The row count changed/);
});

test("creates the requested local-date filename", () => {
  assert.equal(
    getBackupFileName(new Date(2026, 11, 11)),
    "goodminton-backup-2026-12-11.json"
  );
});
