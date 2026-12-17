(function (root, factory) {
  const utilities = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = utilities;
  else root.GoodmintonCalendar = utilities;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
  const TIME_PATTERN = /^([01][0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9])(?:\.[0-9]+)?)?$/;
  const WEEKDAY_CODES = Object.freeze(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);

  function parseDate(dateValue) {
    if (typeof dateValue !== "string" || !DATE_PATTERN.test(dateValue)) return null;
    const date = new Date(`${dateValue}T00:00:00.000Z`);
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== dateValue) return null;
    return date;
  }

  function dateToISO(date) {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) return "";
    return date.toISOString().slice(0, 10);
  }

  function addDays(dateValue, dayOffset) {
    const date = parseDate(dateValue);
    if (!date || !Number.isInteger(dayOffset)) throw new Error("A valid date and integer day offset are required.");
    date.setUTCDate(date.getUTCDate() + dayOffset);
    return dateToISO(date);
  }

  function weekdayForDate(dateValue) {
    const date = parseDate(dateValue);
    return date ? (date.getUTCDay() || 7) : null;
  }

  function getWeekDates(dateValue) {
    const date = parseDate(dateValue);
    if (!date) throw new Error("A valid date is required.");
    const weekday = date.getUTCDay() || 7;
    const monday = new Date(date);
    monday.setUTCDate(monday.getUTCDate() - weekday + 1);
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(monday);
      day.setUTCDate(monday.getUTCDate() + index);
      return { date: dateToISO(day), weekday: index + 1 };
    });
  }

  function todayInTimeZone(timeZone = "Asia/Ho_Chi_Minh", now = new Date()) {
    if (!(now instanceof Date) || !Number.isFinite(now.getTime())) throw new Error("A valid current date is required.");
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(now);
    const values = Object.fromEntries(parts.filter(part => part.type !== "literal").map(part => [part.type, part.value]));
    return `${values.year}-${values.month}-${values.day}`;
  }

  function timeToMinutes(timeValue) {
    if (typeof timeValue !== "string" || !TIME_PATTERN.test(timeValue)) return null;
    const [hour, minute] = timeValue.slice(0, 5).split(":").map(Number);
    return hour * 60 + minute;
  }

  function normalizeTime(timeValue) {
    if (typeof timeValue !== "string" || !TIME_PATTERN.test(timeValue)) return "";
    return timeValue.slice(0, 5);
  }

  function minutesToTime(minutes) {
    if (!Number.isInteger(minutes) || minutes < 0 || minutes >= 1440) return "";
    return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  }

  function validateTimeRange(startTime, endTime) {
    const start = timeToSeconds(startTime);
    const end = timeToSeconds(endTime);
    return start !== null && end !== null && end > start;
  }

  function timeToSeconds(timeValue) {
    if (typeof timeValue !== "string" || !TIME_PATTERN.test(timeValue)) return null;
    const match = timeValue.match(TIME_PATTERN);
    return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3] || 0);
  }

  function normalizeWeekdays(weekdays) {
    if (!Array.isArray(weekdays)) throw new Error("Weekly weekdays are required.");
    const normalized = weekdays.map(Number);
    if (!normalized.length || normalized.some(value => !Number.isInteger(value) || value < 1 || value > 7)) {
      throw new Error("A weekly weekday is invalid.");
    }
    const unique = [...new Set(normalized)].sort((left, right) => left - right);
    if (unique.length !== normalized.length) throw new Error("Weekly weekdays must be unique.");
    return unique;
  }

  function validateSeries(series) {
    if (!series || typeof series !== "object") throw new Error("A schedule series is required.");
    if (typeof series.id !== "string" || !series.id) throw new Error("A schedule series has an invalid ID.");
    if (typeof series.title !== "string" || !series.title.trim()) throw new Error("A schedule series has an invalid title.");
    if (!parseDate(series.start_date)) throw new Error("A schedule series has an invalid start date.");
    if (!validateTimeRange(series.start_time, series.end_time)) throw new Error("A schedule series has an invalid time range.");
    if (series.recurrence_rule !== "none" && series.recurrence_rule !== "weekly") {
      throw new Error("A schedule series has an invalid recurrence rule.");
    }
    if (series.recurrence_rule === "weekly") {
      normalizeWeekdays(series.recurrence_weekdays);
    } else if (!Array.isArray(series.recurrence_weekdays) || series.recurrence_weekdays.length) {
      throw new Error("A non-repeating series cannot have weekly weekdays.");
    }
    if (series.recurrence_end_date && !parseDate(series.recurrence_end_date)) {
      throw new Error("A schedule series has an invalid recurrence end date.");
    }
    if (series.recurrence_end_date && series.recurrence_end_date < series.start_date) {
      throw new Error("A schedule series ends before it starts.");
    }
  }

  function validateException(exception) {
    if (!exception || typeof exception !== "object") throw new Error("A schedule exception is required.");
    if (typeof exception.series_id !== "string" || !exception.series_id) throw new Error("A schedule exception has an invalid series ID.");
    if (!parseDate(exception.original_date)) throw new Error("A schedule exception has an invalid original date.");
    if (exception.exception_type !== "cancel" && exception.exception_type !== "modify") {
      throw new Error("A schedule exception has an invalid type.");
    }

    if (exception.exception_type === "modify") {
      if (typeof exception.replacement_title !== "string" || !exception.replacement_title.trim()) {
        throw new Error("A modified schedule has an invalid title.");
      }
      if (!validateTimeRange(exception.replacement_start_time, exception.replacement_end_time)) {
        throw new Error("A modified schedule has an invalid time range.");
      }
    }

  }

  function validateExceptionsForSeries(series, exceptions) {
    validateSeries(series);
    if (!Array.isArray(exceptions)) throw new Error("Schedule exceptions are required.");
    for (const exception of exceptions) {
      validateException(exception);
      if (exception.series_id !== series.id) continue;
      if (exception.original_date < series.start_date ||
          (series.recurrence_end_date && exception.original_date > series.recurrence_end_date)) {
        throw new Error("An existing exception falls outside the changed series.");
      }
      if (series.recurrence_rule === "weekly" &&
          !normalizeWeekdays(series.recurrence_weekdays).includes(weekdayForDate(exception.original_date))) {
        throw new Error("An existing exception no longer matches the changed recurrence rule.");
      }
      if (series.recurrence_rule === "none" && exception.original_date !== series.start_date) {
        throw new Error("An existing exception no longer matches the changed series.");
      }
    }
  }

  function generateOccurrences(series, rangeStart, rangeEnd, exceptions = [], includeCancelled = false) {
    validateSeries(series);
    const start = parseDate(rangeStart);
    const end = parseDate(rangeEnd);
    if (!start || !end || start > end) throw new Error("A valid occurrence range is required.");

    const exceptionMap = new Map();
    for (const exception of exceptions) {
      validateException(exception);
      if (exception.series_id === series.id) exceptionMap.set(exception.original_date, exception);
    }

    const occurrenceStart = series.start_date > rangeStart ? series.start_date : rangeStart;
    const occurrenceEnd = series.recurrence_end_date && series.recurrence_end_date < rangeEnd
      ? series.recurrence_end_date
      : rangeEnd;
    const occurrences = [];
    let cursor = occurrenceStart;

    while (cursor <= occurrenceEnd) {
      const isOccurrence = series.recurrence_rule === "none"
        ? cursor === series.start_date
        : normalizeWeekdays(series.recurrence_weekdays).includes(weekdayForDate(cursor));
      if (isOccurrence) {
        const exception = exceptionMap.get(cursor);
        if (!exception || exception.exception_type === "modify") {
          const replacement = exception && exception.exception_type === "modify";
          occurrences.push({
            seriesId: series.id,
            date: cursor,
            title: replacement ? exception.replacement_title : series.title,
            startTime: normalizeTime(replacement ? exception.replacement_start_time : series.start_time),
            endTime: normalizeTime(replacement ? exception.replacement_end_time : series.end_time),
            note: replacement ? exception.replacement_note || "" : series.note || "",
            eventType: series.event_type,
            isLeave: replacement ? Boolean(exception.is_leave) : false,
            isException: replacement,
            exceptionId: replacement ? exception.id : ""
          });
        } else if (includeCancelled) {
          occurrences.push({
            seriesId: series.id,
            date: cursor,
            title: series.title,
            startTime: normalizeTime(series.start_time),
            endTime: normalizeTime(series.end_time),
            note: series.note || "",
            eventType: series.event_type,
            isLeave: false,
            isException: true,
            exceptionId: exception.id,
            cancelled: true
          });
        }
      }
      cursor = addDays(cursor, 1);
    }
    return occurrences;
  }

  function splitSeries(series, fromDate, changes, newId) {
    validateSeries(series);
    if (!parseDate(fromDate) || fromDate < series.start_date) throw new Error("The split date is invalid.");
    if (series.recurrence_end_date && fromDate > series.recurrence_end_date) {
      throw new Error("The split date is after the series end.");
    }

    if (series.recurrence_rule !== "weekly") throw new Error("Only weekly series can be split.");
    if (typeof newId !== "string" || !newId) throw new Error("A new series ID is required.");
    const oldEnd = addDays(fromDate, -1);
    if (oldEnd < series.start_date) throw new Error("The split date is before the first occurrence.");
    const replacement = {
      ...series,
      id: newId,
      start_date: fromDate,
      ...changes
    };
    validateSeries(replacement);
    return {
      oldSeriesUpdate: { recurrence_end_date: oldEnd },
      newSeries: replacement
    };
  }

  function stopSeries(series, stopDate) {
    validateSeries(series);
    if (series.recurrence_rule !== "weekly") throw new Error("Only weekly series can be stopped.");
    if (!parseDate(stopDate) || stopDate < series.start_date) {
      throw new Error("The stop date is invalid.");
    }
    if (series.recurrence_end_date && stopDate > series.recurrence_end_date) {
      throw new Error("The stop date is after the series end.");
    }
    if (stopDate === series.start_date) {
      return { deleteSeries: true, recurrence_end_date: null };
    }
    if (!normalizeWeekdays(series.recurrence_weekdays).includes(weekdayForDate(stopDate))) {
      throw new Error("The stop date is not a scheduled occurrence.");
    }
    return {
      deleteSeries: false,
      recurrence_end_date: addDays(stopDate, -1)
    };
  }

  function mergeIntervals(intervals) {
    const normalized = intervals
      .map(interval => ({
        start: timeToMinutes(interval.startTime),
        end: timeToMinutes(interval.endTime)
      }))
      .filter(interval => interval.start !== null && interval.end !== null && interval.end > interval.start)
      .sort((left, right) => left.start - right.start || left.end - right.end);
    const merged = [];
    for (const interval of normalized) {
      const previous = merged[merged.length - 1];
      if (!previous || interval.start > previous.end) merged.push({ ...interval });
      else previous.end = Math.max(previous.end, interval.end);
    }
    return merged;
  }

  function getFreeSlots(intervals, dayStart = "05:00", dayEnd = "23:00", minimumMinutes = 30) {
    const start = timeToMinutes(dayStart);
    const end = timeToMinutes(dayEnd);
    if (start === null || end === null || end <= start || !Number.isInteger(minimumMinutes) || minimumMinutes < 0) {
      throw new Error("A valid free-slot range is required.");
    }
    const merged = mergeIntervals(intervals);
    const slots = [];
    let cursor = start;
    for (const interval of merged) {
      const clippedStart = Math.max(cursor, interval.start);
      const clippedEnd = Math.min(end, interval.end);
      if (clippedStart > cursor && clippedStart - cursor >= minimumMinutes) {
        slots.push({ start: cursor, end: clippedStart });
      }
      cursor = Math.max(cursor, clippedEnd);
    }
    if (end - cursor >= minimumMinutes) slots.push({ start: cursor, end });
    return slots.map(slot => ({ startTime: minutesToTime(slot.start), endTime: minutesToTime(slot.end) }));
  }

  function layoutOverlapEvents(events) {
    const sorted = events
      .map(event => ({
        ...event,
        start: timeToMinutes(event.startTime),
        end: timeToMinutes(event.endTime)
      }))
      .filter(event => event.start !== null && event.end !== null && event.end > event.start)
      .sort((left, right) => left.start - right.start || left.end - right.end);
    const clusters = [];
    let cluster = [];
    let clusterEnd = -1;
    for (const event of sorted) {
      if (cluster.length && event.start >= clusterEnd) {
        clusters.push(cluster);
        cluster = [];
        clusterEnd = -1;
      }
      cluster.push(event);
      clusterEnd = Math.max(clusterEnd, event.end);
    }
    if (cluster.length) clusters.push(cluster);

    const laidOut = [];
    for (const currentCluster of clusters) {
      const columns = [];
      for (const event of currentCluster) {
        let column = columns.findIndex(end => end <= event.start);
        if (column === -1) column = columns.length;
        columns[column] = event.end;
        event.column = column;
      }
      const columnCount = columns.length;
      for (const event of currentCluster) {
        laidOut.push({
          ...event,
          column: event.column,
          columns: columnCount,
          leftPercent: (event.column / columnCount) * 100,
          widthPercent: 100 / columnCount
        });
      }
    }
    return laidOut;
  }

  return {
    WEEKDAY_CODES,
    addDays,
    dateToISO,
    generateOccurrences,
    getFreeSlots,
    getWeekDates,
    layoutOverlapEvents,
    mergeIntervals,
    minutesToTime,
    normalizeTime,
    normalizeWeekdays,
    parseDate,
    splitSeries,
    stopSeries,
    timeToMinutes,
    todayInTimeZone,
    validateException,
    validateExceptionsForSeries,
    validateSeries,
    validateTimeRange,
    weekdayForDate
  };
});
