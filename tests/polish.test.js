// Error wording and attendance undo. The app.js functions are taken from its source and run with stubs.
const assert = require("node:assert/strict");
const test = require("node:test");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");
const attendanceUtils = require("../attendance-utils.js");
const { describeErrorText } = require("../ui.js");

const source = readFileSync(join(__dirname, "..", "app.js"), "utf8").replace(/\r\n/g, "\n");
const dictionaryStart = source.indexOf("const vietnameseText = {");
const vietnamese = vm.runInNewContext(
  `${source.slice(dictionaryStart, source.indexOf("\n};", dictionaryStart) + 3)} vietnameseText`
);
const describe = (raw, lang) => describeErrorText(
  raw,
  key => (lang === "vi" ? vietnamese[key] ?? key : key),
  lang,
  key => Object.hasOwn(vietnamese, key)
);

test("a missing stored fee field is explained and keeps its field name", () => {
  assert.match(describe("base_amount is required.", "vi"), /thiếu hoặc sai dữ liệu tính: Học phí gốc.*\(base_amount\)|thiếu hoặc sai dữ liệu tính: .+ \(base_amount\)/);
  assert.match(describe("base_amount is required.", "en"), /missing or has invalid calculation data: Base fee \(base_amount\)/);
});

test("known, network and unknown errors", () => {
  assert.equal(describe("The split date is before the first occurrence.", "vi"), vietnamese["The split date is before the first occurrence."]);
  assert.equal(describe("The split date is before the first occurrence.", "en"), "The split date is before the first occurrence.");
  assert.match(describe("fees: TypeError: Failed to fetch", "vi"), /Không kết nối được máy chủ/);
  assert.match(describe("duplicate key value violates unique constraint", "vi"), /Chi tiết kỹ thuật: duplicate key value/);
  assert.equal(describe("duplicate key value violates unique constraint", "en"), "duplicate key value violates unique constraint");
  assert.equal(describe("Không thể lưu vì lớp không có lịch.", "vi"), "Không thể lưu vì lớp không có lịch.");
});

test("no Vietnamese string mixes in the English fee words", () => {
  for (const value of Object.values(vietnamese)) assert.doesNotMatch(value, /\b(Automatic|Manual|Paid|Due|Overdue)\b/);
});

function harness({ attendance = [], fail = false } = {}) {
  const start = source.indexOf("const absencePending = new Set();");
  const code = source.slice(start, source.indexOf("function redrawAttendanceStudentRow(", start));
  const calls = [];
  const toasts = [];
  const data = { attendance: [...attendance], students: [{ id: "s1", name: "An $& Test" }], classes: [{ id: "c1" }], classSchedules: [] };
  let counter = 0;
  const context = vm.createContext({
    data,
    Date, Map, Set,
    t: key => key,
    uid: prefix => `${prefix}${++counter}`,
    showToast: (message, type, action) => toasts.push({ message, type, action }),
    upsertLoadedRecord: (name, record) => data[name].push(record),
    refreshAttendanceData: async () => {},
    redrawAttendanceStudentRow: () => {},
    attendanceUtils: {
      findAttendanceRecord: attendanceUtils.findAttendanceRecord,
      insertAbsence: async (_client, record) => { calls.push(["insert", record.id]); return record; },
      deleteAbsence: async (_client, record) => { calls.push(["delete", record.id]); return record; }
    },
    classScheduleUtils: { isScheduledOnDate: () => true, validateStoredSchedules: rows => rows },
    supabaseClient: { from: () => ({ select: () => ({ eq: async () => ({ data: [], error: null }) }) }) },
    runCoreMutation: async (_button, _label, _success, operation, apply) => {
      if (fail) return false;
      const { data: result } = await operation();
      apply(result);
      return true;
    }
  });
  vm.runInContext(code, context);
  return { save: context.saveAbsence, calls, toasts, data };
}

const target = { classId: "c1", studentId: "s1", date: "2026-12-26" };

test("undo removes exactly the absence that was just recorded", async () => {
  const app = harness();
  await app.save({}, target, true);
  assert.equal(app.toasts[0].message, "Absence recorded for An $& Test.");
  await app.toasts[0].action.run({});
  assert.deepEqual(app.calls, [["insert", "a1"], ["delete", "a1"]]);
  assert.equal(app.data.attendance.length, 0);
  assert.equal(app.toasts.length, 1, "undo does not offer another undo");
});

test("undo of a removal restores the same record once", async () => {
  const record = { id: "a9", ...target, status: "Absent" };
  const app = harness({ attendance: [record] });
  await app.save({}, target, false);
  const undo = app.toasts[0].action.run;
  await undo({});
  await undo({});
  assert.deepEqual(app.calls, [["delete", "a9"], ["insert", "a9"]]);
  assert.equal(app.data.attendance.length, 1);
});

test("undo leaves a newer record alone, and a failed save offers no undo", async () => {
  const app = harness();
  await app.save({}, target, true);
  app.data.attendance = [{ id: "other", ...target, status: "Absent" }];
  await app.toasts[0].action.run({});
  assert.deepEqual(app.calls, [["insert", "a1"]]);
  assert.equal(app.toasts[1].type, "error");

  const failing = harness({ fail: true });
  await failing.save({}, target, true);
  assert.equal(failing.toasts.length, 0);
});

test("a second request while the first is saving writes nothing", async () => {
  const app = harness();
  await Promise.all([app.save({}, target, true), app.save({}, target, true)]);
  assert.deepEqual(app.calls, [["insert", "a1"]]);
});
