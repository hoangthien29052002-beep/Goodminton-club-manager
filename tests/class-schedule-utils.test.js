const assert = require("node:assert/strict");
const test = require("node:test");
const {
  formatStoredTime,
  filterClasses,
  getDailySchedule,
  getClassesScheduledOnDate,
  getWeekDays,
  isScheduledOnDate,
  normalizeSearchText,
  normalizeScheduleList,
  shiftWeek,
  sortSchedules,
  validateStoredSchedules
} = require("../class-schedule-utils.js");

test("normalizes a single session for the RPC", () => {
  assert.deepEqual(normalizeScheduleList([
    { weekday: "1", start_time: "18:00", duration_minutes: "60" }
  ]), [
    { weekday: 1, start_time: "18:00", duration_minutes: 60 }
  ]);
});

test("normalizes three sessions with distinct weekdays", () => {
  assert.deepEqual(normalizeScheduleList([
    { weekday: "5", start_time: "19:30", duration_minutes: "90" },
    { weekday: "1", start_time: "18:00", duration_minutes: "60" },
    { weekday: "3", start_time: "17:15", duration_minutes: "120" }
  ]).map(session => session.weekday), [5, 1, 3]);
});

test("rejects an empty schedule list and duplicate weekdays", () => {
  assert.throws(() => normalizeScheduleList([]), /At least one session/);
  assert.throws(() => normalizeScheduleList([
    { weekday: "2", start_time: "18:00", duration_minutes: "60" },
    { weekday: "2", start_time: "19:00", duration_minutes: "90" }
  ]), /one session per weekday/);
});

test("rejects invalid time and duration values", () => {
  assert.throws(() => normalizeScheduleList([
    { weekday: "1", start_time: "24:00", duration_minutes: "60" }
  ]), /invalid weekday, time, or duration/);
  assert.throws(() => normalizeScheduleList([
    { weekday: "1", start_time: "18:00", duration_minutes: "75" }
  ]), /invalid weekday, time, or duration/);
});

test("sorts saved schedules by weekday without mutating the input", () => {
  const schedules = [
    { class_id: "class-a", weekday: 6, start_time: "09:00:00", duration_minutes: 60 },
    { class_id: "class-a", weekday: 2, start_time: "18:00:00", duration_minutes: 90 },
    { class_id: "class-a", weekday: 1, start_time: "17:00:00", duration_minutes: 120 }
  ];

  assert.deepEqual(
    sortSchedules(schedules).map(schedule => schedule.weekday),
    [1, 2, 6]
  );
  assert.equal(schedules[0].weekday, 6);
});

test("validates linked class IDs, saved time format, and unique class weekdays", () => {
  const classIds = new Set(["class-a"]);
  assert.equal(validateStoredSchedules([
    { class_id: "class-a", weekday: 1, start_time: "18:00:00", duration_minutes: 60 }
  ], classIds).length, 1);
  assert.equal(formatStoredTime("18:00:00"), "18:00");

  assert.throws(() => validateStoredSchedules([
    { class_id: "unknown", weekday: 1, start_time: "18:00:00", duration_minutes: 60 }
  ], classIds), /invalid class schedule/);
  assert.throws(() => validateStoredSchedules([
    { class_id: "class-a", weekday: 1, start_time: "18:00:00", duration_minutes: 60 },
    { class_id: "class-a", weekday: 1, start_time: "19:00:00", duration_minutes: 90 }
  ], classIds), /duplicate class schedules/);
});

test("normalizes Vietnamese accents and searches class names and coaches", () => {
  const classes = [
    { id: "class-a", name: "Lớp Cầu lông", coach: "Đặng Thị Ánh" },
    { id: "class-b", name: "Thiếu niên", coach: "Trần Minh" }
  ];

  assert.equal(normalizeSearchText("Đặng Thị Ánh"), "dang thi anh");
  assert.deepEqual(filterClasses(classes, [], "dang"), [classes[0]]);
  assert.deepEqual(filterClasses(classes, [], "Đặng Thị Ánh"), [classes[0]]);
  assert.deepEqual(filterClasses(classes, [], "lop cau long"), [classes[0]]);
});

test("filters classes by class_schedules weekday and combines with search", () => {
  const classes = [
    { id: "class-a", name: "Cầu lông căn bản", coach: "Huấn luyện viên Mai", day: "Mon" },
    { id: "class-b", name: "Thiếu niên", coach: "Huấn luyện viên An", day: "Wed" }
  ];
  const schedules = [
    { class_id: "class-a", weekday: 1 },
    { class_id: "class-a", weekday: 4 },
    { class_id: "class-b", weekday: 3 }
  ];

  assert.deepEqual(filterClasses(classes, schedules, "", "4"), [classes[0]]);
  assert.deepEqual(filterClasses(classes, schedules, "mai", "4"), [classes[0]]);
  assert.deepEqual(filterClasses(classes, schedules, "mai", "3"), []);
});

test("checks exact dates against every scheduled weekday", () => {
  const schedules = [
    { class_id: "class-a", weekday: 1 },
    { class_id: "class-a", weekday: 4 },
    { class_id: "class-b", weekday: 2 }
  ];

  assert.equal(isScheduledOnDate(schedules, "class-a", "2026-12-07"), true);
  assert.equal(isScheduledOnDate(schedules, "class-a", "2026-12-10"), true);
  assert.equal(isScheduledOnDate(schedules, "class-a", "2026-12-08"), false);
  assert.equal(isScheduledOnDate(schedules, "class-b", "2026-12-08"), true);
  assert.equal(isScheduledOnDate(schedules, "class-a", "2026-02-30"), false);
  assert.equal(isScheduledOnDate(schedules, "class-a", ""), false);
});

test("lists the selected day's classes by session time then class name", () => {
  const classes = [
    { id: "class-late", name: "Evening" },
    { id: "class-z", name: "Zeta" },
    { id: "class-a", name: "Alpha" },
    { id: "class-c", name: "Charlie" },
    { id: "class-other-day", name: "Monday only" }
  ];
  const schedules = [
    { class_id: "class-late", weekday: 4, start_time: "19:00:00" },
    { class_id: "class-z", weekday: 4, start_time: "18:00:00" },
    { class_id: "class-a", weekday: 4, start_time: "18:00:00" },
    { class_id: "class-a", weekday: 5, start_time: "19:00:00" },
    { class_id: "class-c", weekday: 5, start_time: "18:00:00" },
    { class_id: "class-other-day", weekday: 1, start_time: "17:00:00" }
  ];

  assert.deepEqual(
    getClassesScheduledOnDate(classes, schedules, "2026-12-10").map(item => item.id),
    ["class-a", "class-z", "class-late"]
  );
  assert.deepEqual(
    getClassesScheduledOnDate(classes, schedules, "2026-12-11").map(item => item.id),
    ["class-c", "class-a"]
  );
  assert.deepEqual(getClassesScheduledOnDate(classes, schedules, "2026-12-12"), []);
});

test("builds today's schedule with completed, in-progress, and upcoming sessions", () => {
  const classes = [
    { id: "class-evening", name: "Evening" },
    { id: "class-current", name: "Current" },
    { id: "class-finished", name: "Finished" },
    { id: "class-other-day", name: "Other day" }
  ];
  const schedules = [
    { class_id: "class-evening", weekday: 5, start_time: "19:00:00", duration_minutes: 60 },
    { class_id: "class-current", weekday: 5, start_time: "18:00:00", duration_minutes: 120 },
    { class_id: "class-finished", weekday: 5, start_time: "16:00:00", duration_minutes: 60 },
    { class_id: "class-other-day", weekday: 6, start_time: "09:00:00", duration_minutes: 60 }
  ];

  const result = getDailySchedule(classes, schedules, "2026-12-18", "18:30");
  assert.deepEqual(result.sessions.map(session => [session.classItem.id, session.status]), [
    ["class-finished", "completed"],
    ["class-current", "in-progress"],
    ["class-evening", "upcoming"]
  ]);
  assert.equal(result.sessions[1].endTime, "20:00");
  assert.equal(result.remainingCount, 2);
  assert.equal(result.currentSession.classItem.id, "class-current");
  assert.equal(result.nextSession.classItem.id, "class-evening");

  const afterAllClasses = getDailySchedule(classes, schedules, "2026-12-18", "20:00");
  assert.equal(afterAllClasses.remainingCount, 0);
  assert.equal(afterAllClasses.currentSession, null);
  assert.equal(afterAllClasses.nextSession, null);

  const onlyCurrent = getDailySchedule(classes, [schedules[1]], "2026-12-18", "18:30");
  assert.equal(onlyCurrent.currentSession.classItem.id, "class-current");
  assert.equal(onlyCurrent.nextSession, null);
});

test("returns a clean empty schedule and validates dashboard date/time inputs", () => {
  assert.deepEqual(getDailySchedule([], [], "2026-12-18", "10:00"), {
    sessions: [],
    remainingCount: 0,
    currentSession: null,
    nextSession: null
  });
  assert.throws(() => getDailySchedule([], [], "2026-02-30", "10:00"), /valid date and current time/);
  assert.throws(() => getDailySchedule([], [], "2026-12-18", "25:00"), /valid date and current time/);
});

test("supports each weekday from Monday through Sunday", () => {
  const classes = Array.from({ length: 7 }, (_, index) => ({
    id: `class-${index + 1}`,
    name: `Class ${index + 1}`,
    day: "Mon"
  }));
  const schedules = classes.map((item, index) => ({
    class_id: item.id,
    weekday: index + 1
  }));

  for (let weekday = 1; weekday <= 7; weekday += 1) {
    assert.deepEqual(
      filterClasses(classes, schedules, "", String(weekday)),
      [classes[weekday - 1]]
    );
  }
});

test("builds a Monday-to-Sunday week across month boundaries", () => {
  const days = getWeekDays(new Date(2026, 11, 12, 9));

  assert.deepEqual(days.map(day => day.weekday), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(
    days.map(day => [day.date.getFullYear(), day.date.getMonth(), day.date.getDate()]),
    [
      [2026, 11, 7],
      [2026, 11, 8],
      [2026, 11, 9],
      [2026, 11, 10],
      [2026, 11, 11],
      [2026, 11, 12],
      [2026, 11, 13]
    ]
  );
});

test("shifts to previous and next weeks without mutating its input", () => {
  const saturday = new Date(2026, 11, 12, 9);
  const previousMonday = shiftWeek(saturday, -1);
  const nextMonday = shiftWeek(saturday, 1);

  assert.deepEqual(
    [previousMonday.getFullYear(), previousMonday.getMonth(), previousMonday.getDate()],
    [2026, 10, 30]
  );
  assert.deepEqual(
    [nextMonday.getFullYear(), nextMonday.getMonth(), nextMonday.getDate()],
    [2026, 11, 14]
  );
  assert.equal(saturday.getDate(), 12);
});
