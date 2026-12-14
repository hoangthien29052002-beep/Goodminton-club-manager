const assert = require("node:assert/strict");
const test = require("node:test");
const {
  deleteAbsence,
  findAttendanceRecord,
  insertAbsence
} = require("../attendance-utils.js");

function createMockClient(records, errors = {}) {
  const calls = { inserted: [], deleted: [] };
  const matches = (record, filters) =>
    filters.every(([column, value]) => record[column] === value);

  return {
    calls,
    from(table) {
      assert.equal(table, "attendance");
      return {
        select() {
          const filters = [];
          const query = {
            eq(column, value) {
              filters.push([column, value]);
              return query;
            },
            then(resolve, reject) {
              return Promise.resolve(errors.read
                ? { data: null, error: errors.read }
                : { data: records.filter(record => matches(record, filters)), error: null })
                .then(resolve, reject);
            }
          };
          return query;
        },
        insert(record) {
          calls.inserted.push(record);
          return {
            select() {
              return {
                async single() {
                  if (errors.insert) return { data: null, error: errors.insert };
                  records.push({ ...record });
                  return { data: { ...record }, error: null };
                }
              };
            }
          };
        },
        delete() {
          const filters = [];
          const query = {
            eq(column, value) {
              filters.push([column, value]);
              return query;
            },
            select() {
              return {
                async single() {
                  if (errors.delete) return { data: null, error: errors.delete };
                  const index = records.findIndex(record => matches(record, filters));
                  if (index === -1) return { data: null, error: new Error("No matching row.") };
                  calls.deleted.push(filters.slice());
                  return { data: records.splice(index, 1)[0], error: null };
                }
              };
            }
          };
          return query;
        }
      };
    }
  };
}

const absence = {
  id: "absence-1",
  classId: "class-1",
  date: "2026-12-07",
  studentId: "student-1",
  status: "Absent"
};

test("inserts one confirmed Absent row and refuses a duplicate tuple", async () => {
  const records = [];
  const client = createMockClient(records);

  assert.deepEqual(await insertAbsence(client, absence), absence);
  assert.equal(records.length, 1);
  assert.equal(records[0].status, "Absent");
  assert.equal(client.calls.inserted.length, 1);
  await assert.rejects(
    insertAbsence(client, { ...absence, id: "absence-2" }),
    /attendance record already exists/
  );
  assert.equal(client.calls.inserted.length, 1);
});

test("does not replace or delete an existing Present row", async () => {
  const present = { ...absence, id: "present-1", status: "Present" };
  const records = [present];
  const client = createMockClient(records);

  await assert.rejects(insertAbsence(client, absence), /attendance record already exists/);
  await assert.rejects(deleteAbsence(client, present), /No matching row/);
  assert.deepEqual(records, [present]);
  assert.equal(client.calls.inserted.length, 0);
  assert.equal(client.calls.deleted.length, 0);
});

test("deletes only the matching Absent row after server confirmation", async () => {
  const present = { ...absence, id: "present-1", status: "Present" };
  const records = [present, absence];
  const client = createMockClient(records);

  assert.deepEqual(await deleteAbsence(client, absence), absence);
  assert.deepEqual(records, [present]);
  assert.deepEqual(client.calls.deleted[0], [
    ["id", absence.id],
    ["classId", absence.classId],
    ["date", absence.date],
    ["studentId", absence.studentId],
    ["status", "Absent"]
  ]);
});

test("records and cancels absences for the exact class and student", async () => {
  const classARecord = { ...absence, id: "class-a-absence", classId: "class-a", studentId: "student-a" };
  const classBRecord = { ...absence, id: "class-b-absence", classId: "class-b", studentId: "student-b" };
  const records = [classARecord];
  const client = createMockClient(records);

  await insertAbsence(client, classBRecord);
  assert.equal(findAttendanceRecord(records, "class-a", absence.date, "student-a"), classARecord);
  assert.deepEqual(findAttendanceRecord(records, "class-b", absence.date, "student-b"), classBRecord);

  await deleteAbsence(client, classBRecord);
  assert.deepEqual(records, [classARecord]);
});

test("prefers an Absent row when legacy duplicate rows exist", () => {
  const present = { ...absence, id: "present-1", status: "Present" };
  assert.equal(findAttendanceRecord([present, absence], "class-1", "2026-12-07", "student-1"), absence);
});

test("surfaces read, write, and permission errors without changing local records", async () => {
  const records = [];
  const readClient = createMockClient(records, { read: new Error("network unavailable") });
  await assert.rejects(insertAbsence(readClient, absence), /network unavailable/);

  const writeClient = createMockClient(records, { insert: new Error("permission denied") });
  await assert.rejects(insertAbsence(writeClient, absence), /permission denied/);
  assert.deepEqual(records, []);

  const removeClient = createMockClient([absence], { delete: new Error("row-level security") });
  await assert.rejects(deleteAbsence(removeClient, absence), /row-level security/);
  assert.deepEqual(removeClient.calls.deleted, []);
});
