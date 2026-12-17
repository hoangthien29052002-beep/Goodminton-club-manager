const assert = require("node:assert/strict");
const test = require("node:test");
const {
  addDays,
  generateOccurrences,
  getFreeSlots,
  getWeekDates,
  layoutOverlapEvents,
  normalizeTime,
  splitSeries,
  stopSeries,
  validateSeries,
  validateExceptionsForSeries,
  todayInTimeZone
} = require("../calendar-utils.js");

const weekly = {
  id: "series-a",
  title: "Đi làm",
  event_type: "work",
  start_date: "2026-12-21",
  start_time: "08:00",
  end_time: "17:00",
  recurrence_rule: "weekly",
  recurrence_weekdays: [1, 2, 3, 4, 5],
  recurrence_end_date: null
};

test("generates Monday-to-Friday occurrences only in the requested range", () => {
  const occurrences = generateOccurrences(weekly, "2026-12-21", "2026-12-27");
  assert.deepEqual(occurrences.map(item => item.date), [
    "2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25"
  ]);
});

test("accepts HH:mm and Supabase HH:mm:ss time formats", () => {
  assert.equal(normalizeTime("08:00"), "08:00");
  assert.equal(normalizeTime("08:00:00"), "08:00");
  assert.equal(normalizeTime("17:30:30"), "17:30");
  assert.doesNotThrow(() => validateSeries({
    ...weekly,
    start_time: "08:00:00",
    end_time: "17:00:00"
  }));
  assert.doesNotThrow(() => validateSeries({
    ...weekly,
    start_time: "17:30",
    end_time: "19:00"
  }));
});

test("accepts weekly schedules with no end date and a specific end date", () => {
  assert.doesNotThrow(() => validateSeries({
    ...weekly,
    recurrence_end_date: null
  }));
  assert.doesNotThrow(() => validateSeries({
    ...weekly,
    recurrence_end_date: "2027-01-31"
  }));
});

test("rejects missing or reversed time ranges", () => {
  assert.throws(() => validateSeries({
    ...weekly,
    start_time: "",
    end_time: "17:00"
  }), /invalid time range/);
  assert.throws(() => validateSeries({
    ...weekly,
    start_time: "17:00",
    end_time: "08:00"
  }), /invalid time range/);
  assert.throws(() => validateSeries({
    ...weekly,
    start_time: "08:00",
    end_time: "08:00"
  }), /invalid time range/);
});

test("cancels only one occurrence and keeps later occurrences", () => {
  const exceptions = [{
    id: "ex-1", series_id: "series-a", original_date: "2026-12-23",
    exception_type: "cancel"
  }];
  const occurrences = generateOccurrences(weekly, "2026-12-21", "2026-12-30", exceptions);
  assert.equal(occurrences.some(item => item.date === "2026-12-23"), false);
  assert.equal(occurrences.some(item => item.date === "2026-12-30"), true);
});

test("includes cancelled occurrences only when requested for undo UI", () => {
  const exceptions = [{
    id: "ex-1", series_id: "series-a", original_date: "2026-12-23",
    exception_type: "cancel"
  }];
  const cancelled = generateOccurrences(weekly, "2026-12-23", "2026-12-23", exceptions, true)[0];
  assert.equal(cancelled.cancelled, true);
  assert.equal(generateOccurrences(weekly, "2026-12-23", "2026-12-23", exceptions).length, 0);
});

test("modifies one occurrence and restores it when the exception is removed", () => {
  const exception = {
    id: "ex-2", series_id: "series-a", original_date: "2026-12-23",
    exception_type: "modify", replacement_title: "Nghỉ phép",
    replacement_start_time: "09:00", replacement_end_time: "12:00",
    replacement_note: "Nghỉ phép", is_leave: true
  };
  const modified = generateOccurrences(weekly, "2026-12-23", "2026-12-23", [exception])[0];
  assert.equal(modified.title, "Nghỉ phép");
  assert.equal(modified.startTime, "09:00");
  assert.equal(modified.isLeave, true);
  assert.equal(generateOccurrences(weekly, "2026-12-23", "2026-12-23", []).length, 1);
});

test("splits a weekly series without changing history", () => {
  const split = splitSeries(
    weekly,
    "2027-01-01",
    { start_time: "09:00", end_time: "18:00" },
    "series-b"
  );
  assert.equal(split.oldSeriesUpdate.recurrence_end_date, "2026-12-31");
  assert.equal(split.newSeries.start_date, "2027-01-01");
  assert.equal(split.newSeries.start_time, "09:00");
  assert.equal(weekly.start_date, "2026-12-21");
});

test("does not create duplicate occurrences for a split series", () => {
  const split = splitSeries(weekly, "2027-01-01", { start_time: "09:00", end_time: "18:00" }, "series-b");
  const oldDates = generateOccurrences(weekly, "2026-12-21", "2026-12-31").map(item => item.date);
  const newSeries = { ...split.newSeries, recurrence_end_date: "2027-01-08" };
  const newDates = generateOccurrences(newSeries, "2027-01-01", "2027-01-08").map(item => item.date);
  assert.equal(oldDates.some(date => date >= "2027-01-01"), false);
  assert.equal(newDates.some(date => date < "2027-01-01"), false);
});

test("stops a weekly series from a future occurrence and keeps history", () => {
  const stopped = stopSeries(weekly, "2027-01-01");
  assert.equal(stopped.deleteSeries, false);
  assert.equal(stopped.recurrence_end_date, "2026-12-31");
  const oldOccurrences = generateOccurrences(
    { ...weekly, recurrence_end_date: stopped.recurrence_end_date },
    "2026-12-21",
    "2027-01-08"
  );
  assert.equal(oldOccurrences.some(item => item.date >= "2027-01-01"), false);
  assert.equal(oldOccurrences.some(item => item.date === "2026-12-31"), true);
  const historicalException = [{
    id: "ex-history",
    series_id: weekly.id,
    original_date: "2026-12-23",
    exception_type: "cancel"
  }];
  const withException = generateOccurrences(
    { ...weekly, recurrence_end_date: stopped.recurrence_end_date },
    "2026-12-21",
    "2026-12-31",
    historicalException
  );
  assert.equal(withException.some(item => item.date === "2026-12-23"), false);
  assert.equal(withException.some(item => item.date === "2026-12-24"), true);
});

test("stops from the first day only by deleting the whole series", () => {
  assert.deepEqual(stopSeries(weekly, weekly.start_date), {
    deleteSeries: true,
    recurrence_end_date: null
  });
});

test("rejects stopping from a non-occurrence date", () => {
  assert.throws(() => stopSeries(weekly, "2027-01-02"), /not a scheduled occurrence/);
});

test("merges overlapping busy intervals and returns only free slots of 30 minutes or more", () => {
  const slots = getFreeSlots([
    { startTime: "08:00", endTime: "10:00" },
    { startTime: "09:30", endTime: "12:00" },
    { startTime: "13:00", endTime: "14:00" }
  ]);
  assert.deepEqual(slots, [
    { startTime: "05:00", endTime: "08:00" },
    { startTime: "12:00", endTime: "13:00" },
    { startTime: "14:00", endTime: "23:00" }
  ]);
});

test("lays overlapping events out in side-by-side columns", () => {
  const layout = layoutOverlapEvents([
    { id: "a", startTime: "08:00", endTime: "10:00" },
    { id: "b", startTime: "09:00", endTime: "11:00" },
    { id: "c", startTime: "11:00", endTime: "12:00" }
  ]);
  assert.equal(layout.find(item => item.id === "a").columns, 2);
  assert.equal(layout.find(item => item.id === "b").columns, 2);
  assert.equal(layout.find(item => item.id === "c").columns, 1);
});

test("builds a Monday-to-Sunday week across a year boundary", () => {
  assert.deepEqual(getWeekDates("2026-12-31").map(item => item.date), [
    "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31",
    "2027-01-01", "2027-01-02", "2027-01-03"
  ]);
});

test("uses Asia/Ho_Chi_Minh for the current date", () => {
  assert.equal(todayInTimeZone("Asia/Ho_Chi_Minh", new Date("2026-12-31T17:30:00Z")), "2027-01-01");
});

test("rejects invalid recurrence and exception values", () => {
  assert.throws(() => generateOccurrences({ ...weekly, recurrence_weekdays: [1, 1] }, "2026-12-21", "2026-12-23"), /unique/);
  assert.throws(() => splitSeries(weekly, "2026-12-20", {}, "series-b"), /invalid/);
  assert.throws(() => addDays("2026-02-30", 1), /valid date/);
});

test("rejects existing exceptions that no longer match a changed series", () => {
  const exception = {
    id: "ex-1", series_id: "series-a", original_date: "2026-12-23",
    exception_type: "cancel"
  };
  assert.throws(() => validateExceptionsForSeries(
    { ...weekly, recurrence_weekdays: [1, 2, 4, 5] },
    [exception]
  ), /no longer matches/);
});
