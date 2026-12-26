const assert = require("node:assert/strict");
const test = require("node:test");
const { createBackup, getBackupFileName, TABLE_NAMES } = require("../backup.js");

const EXTRA_TABLES = TABLE_NAMES.slice(5);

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
                  if (options.missingTables?.includes(tableName)) {
                    return { data: null, error: { code: "PGRST205", message: "Could not find the table" }, count: null };
                  }
                  const rows = tables[tableName] || (EXTRA_TABLES.includes(tableName) ? [] : null);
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

test("exports all ten tables across pages with exact counts and preserved rows", async () => {
  const tables = {
    students: Array.from({ length: 1002 }, (_, id) => ({ id, name: `Student ${id}` })),
    classes: [{ id: "class-1" }],
    class_schedules: [
      { id: 21, class_id: "class-1", weekday: 1, start_time: "18:00:00", duration_minutes: 60 },
      { id: 22, class_id: "class-1", weekday: 3, start_time: "19:00:00", duration_minutes: 90 }
    ],
    attendance: [{ id: "attendance-1", studentId: 1, classId: "class-1" }],
    fees: [{ id: "fee-1", studentId: 1 }]
  };
  const client = createMockClient(tables);
  const timestamp = new Date("2026-12-11T07:21:00.000Z");
  const backup = await createBackup(client, timestamp);

  assert.deepEqual(Object.keys(backup.tables), TABLE_NAMES);
  assert.equal(backup.formatVersion, 3);
  assert.deepEqual(backup.missingTables, []);
  assert.equal(backup.backedUpAt, timestamp.toISOString());
  assert.deepEqual(backup.counts, {
    students: 1002,
    classes: 1,
    class_schedules: 2,
    attendance: 1,
    fees: 1,
    class_fee_policies: 0,
    fee_credit_settlements: 0,
    expenses: 0,
    personal_schedules: 0,
    personal_schedule_exceptions: 0
  });
  assert.equal(backup.tables.students.length, 1002);
  assert.deepEqual(backup.tables.class_schedules, tables.class_schedules);
  assert.equal(backup.tables.class_schedules[1].class_id, backup.tables.classes[0].id);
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

test("paginates class schedules beyond 1,000 records and verifies their class links", async () => {
  const classes = Array.from({ length: 144 }, (_, index) => ({ id: `class-${index}` }));
  const classSchedules = Array.from({ length: 1002 }, (_, index) => ({
    id: index + 1,
    class_id: `class-${Math.floor(index / 7)}`,
    weekday: index % 7 + 1,
    start_time: "18:00:00",
    duration_minutes: 60
  }));
  const client = createMockClient({
    students: [],
    classes,
    class_schedules: classSchedules,
    attendance: [],
    fees: []
  });

  const backup = await createBackup(client);

  assert.equal(backup.counts.class_schedules, 1002);
  assert.equal(backup.tables.class_schedules.length, 1002);
  assert.deepEqual(client.requestedRanges.filter(range => range.tableName === "class_schedules"), [
    { tableName: "class_schedules", from: 0, to: 999 },
    { tableName: "class_schedules", from: 1000, to: 1999 }
  ]);
  assert.equal(backup.tables.class_schedules[1001].id, 1002);
  assert.equal(backup.tables.class_schedules[1001].class_id, "class-143");
});

test("allows an empty class_schedules table and reports its zero count", async () => {
  const backup = await createBackup(createMockClient({
    students: [],
    classes: [],
    class_schedules: [],
    attendance: [],
    fees: []
  }));

  assert.deepEqual(backup.tables.class_schedules, []);
  assert.equal(backup.counts.class_schedules, 0);
});

test("does not return a backup when class_schedules RLS denies access", async () => {
  const tables = { students: [], classes: [], class_schedules: [], attendance: [], fees: [] };
  const client = createMockClient(tables, { errorTable: "class_schedules" });

  await assert.rejects(
    createBackup(client),
    error => error.message === "class_schedules: Supabase denied access to this table." &&
      error.backupDiagnostics.tableName === "class_schedules" &&
      error.backupDiagnostics.operation === "SELECT with exact count and pagination" &&
      error.backupDiagnostics.code === "42501" &&
      error.backupDiagnostics.source === "supabase" &&
      error.backupDiagnostics.category === "permission"
  );
});

test("does not return a backup when the network request fails", async () => {
  const client = createMockClient({ students: [], classes: [], class_schedules: [], attendance: [], fees: [] });
  client.from = tableName => ({
    select: () => ({
      order: () => ({
        async range() {
          if (tableName === "class_schedules") {
            return { data: null, error: { message: "Failed to fetch" }, count: null };
          }
          return { data: [], error: null, count: 0 };
        }
      })
    })
  });

  await assert.rejects(
    createBackup(client),
    error => error.message === "class_schedules: Supabase could not be reached." &&
      error.backupDiagnostics.tableName === "class_schedules" &&
      error.backupDiagnostics.operation === "SELECT with exact count and pagination" &&
      error.backupDiagnostics.code === "NETWORK_ERROR" &&
      error.backupDiagnostics.source === "supabase" &&
      error.backupDiagnostics.category === "network"
  );
});

test("does not return a backup when an exact row count is unavailable", async () => {
  const tables = { students: [], classes: [], class_schedules: [], attendance: [], fees: [] };
  const client = createMockClient(tables, { invalidCountTable: "students" });

  await assert.rejects(createBackup(client), /students: Supabase did not return a valid exact row count/);
});

test("does not return a backup if a page is missing despite a larger exact count", async () => {
  const client = createMockClient({ students: [], classes: [], class_schedules: [], attendance: [], fees: [] });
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
  const client = createMockClient({ students: [], classes: [], class_schedules: [], attendance: [], fees: [] });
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

test("rejects class schedules that reference a class outside the exported table", async () => {
  const tables = {
    students: [],
    classes: [{ id: "class-1" }],
    class_schedules: [{
      id: 1,
      class_id: "missing-class",
      weekday: 1,
      start_time: "18:00:00",
      duration_minutes: 60
    }],
    attendance: [],
    fees: []
  };
  const client = createMockClient(tables);

  await assert.rejects(
    createBackup(client),
    error => error.message === "class_schedules: A class schedule references a class that was not included in the backup." &&
      error.backupDiagnostics.tableName === "class_schedules" &&
      error.backupDiagnostics.operation === "VERIFY_RELATIONSHIP" &&
      error.backupDiagnostics.code === "ORPHAN_CLASS_REFERENCE" &&
      error.backupDiagnostics.source === "validation" &&
      error.backupDiagnostics.category === "integrity"
  );
});

function fullTables() {
  return {
    students: [{ id: "s1" }],
    classes: [{ id: "c1" }],
    class_schedules: [{ id: 1, class_id: "c1" }],
    attendance: [],
    fees: [{ id: "f1", studentId: "s1" }],
    class_fee_policies: [{ class_id: "c1", fee_type: "per_session" }],
    fee_credit_settlements: [{ id: 7, student_id: "s1", source_period: "2026-11", settlement_period: "2027-01", amount: 1000 }],
    expenses: Array.from({ length: 1001 }, (_, index) => ({ id: `e${index}`, period: "2026-12", amount: 1 })),
    personal_schedules: [{ id: "series-1" }],
    personal_schedule_exceptions: [{ id: "x1", series_id: "series-1", original_date: "2026-12-28" }]
  };
}

test("preserves the newer tables, their identifiers and pagination", async () => {
  const tables = fullTables();
  const client = createMockClient(tables);
  const backup = await createBackup(client);

  for (const name of TABLE_NAMES) {
    assert.deepEqual(backup.tables[name], tables[name], name);
    assert.equal(backup.counts[name], tables[name].length, name);
  }
  assert.equal(client.requestedRanges.filter(range => range.tableName === "expenses").length, 2);
  assert.equal(client.requestedQueries.find(q => q.tableName === "class_fee_policies").orderColumn, "class_id");
});

test("reports optional tables that do not exist instead of exporting them as empty", async () => {
  const tables = { students: [], classes: [], class_schedules: [], attendance: [], fees: [] };
  const backup = await createBackup(createMockClient(tables, { missingTables: ["expenses"] }));

  assert.deepEqual(backup.missingTables, ["expenses"]);
  assert.equal("expenses" in backup.tables, false);
  assert.equal("expenses" in backup.counts, false);
});

test("fails when a required table is missing or an optional one is denied", async () => {
  const tables = { students: [], classes: [], class_schedules: [], attendance: [], fees: [] };
  await assert.rejects(createBackup(createMockClient(tables, { missingTables: ["fees"] })), /fees: /);
  await assert.rejects(createBackup(createMockClient(tables, { errorTable: "expenses" })), /expenses: Supabase denied/);
});

test("rejects orphaned policies, settlements and calendar exceptions", async () => {
  for (const [table, column] of [
    ["class_fee_policies", "class_id"],
    ["fee_credit_settlements", "student_id"],
    ["personal_schedule_exceptions", "series_id"]
  ]) {
    const tables = fullTables();
    tables[table] = [{ ...tables[table][0], [column]: "missing" }];
    await assert.rejects(
      createBackup(createMockClient(tables)),
      error => error.backupDiagnostics.tableName === table &&
        error.backupDiagnostics.category === "integrity",
      table
    );
  }
});

test("rejects a row returned on two pages", async () => {
  const tables = fullTables();
  tables.students = [{ id: "s1" }, { id: "s1" }];
  await assert.rejects(createBackup(createMockClient(tables), new Date(), 1), /students: A record was returned twice/);
});

test("creates the requested local-date filename", () => {
  assert.equal(
    getBackupFileName(new Date(2026, 11, 11)),
    "goodminton-backup-2026-12-11.json"
  );
});
