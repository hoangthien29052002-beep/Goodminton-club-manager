(function (root, factory) {
  const utilities = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = utilities;
  else root.GoodmintonClassSchedules = utilities;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const WEEKDAY_CODES = Object.freeze(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
  const VALID_DURATIONS = Object.freeze([60, 90, 120]);
  const TIME_PATTERN = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;
  const STORED_TIME_PATTERN = /^([01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]+)?)?$/;

  function normalizeScheduleList(schedules) {
    if (!Array.isArray(schedules) || schedules.length === 0) {
      throw new Error("At least one session is required.");
    }

    const weekdays = new Set();
    return schedules.map(schedule => {
      const weekday = Number(schedule.weekday);
      const startTime = String(schedule.start_time || "");
      const duration = Number(schedule.duration_minutes);

      if (!Number.isInteger(weekday) || weekday < 1 || weekday > 7 ||
          !TIME_PATTERN.test(startTime) || !VALID_DURATIONS.includes(duration)) {
        throw new Error("A session has an invalid weekday, time, or duration.");
      }
      if (weekdays.has(weekday)) {
        throw new Error("A class can only have one session per weekday.");
      }

      weekdays.add(weekday);
      return {
        weekday,
        start_time: startTime,
        duration_minutes: duration
      };
    });
  }

  function formatStoredTime(value) {
    const time = String(value || "");
    if (!STORED_TIME_PATTERN.test(time)) {
      throw new Error("A saved class schedule has an invalid start time.");
    }
    return time.slice(0, 5);
  }

  function validateStoredSchedules(schedules, classIds) {
    if (!Array.isArray(schedules) || !(classIds instanceof Set)) {
      throw new Error("Supabase returned an unexpected class schedule response.");
    }

    const weekdays = new Set();
    for (const schedule of schedules) {
      if (!schedule || typeof schedule.class_id !== "string" ||
          !classIds.has(schedule.class_id) ||
          !Number.isInteger(schedule.weekday) ||
          schedule.weekday < 1 || schedule.weekday > 7 ||
          !VALID_DURATIONS.includes(Number(schedule.duration_minutes))) {
        throw new Error("Supabase returned an invalid class schedule.");
      }

      formatStoredTime(schedule.start_time);
      const key = `${schedule.class_id}\u0000${schedule.weekday}`;
      if (weekdays.has(key)) {
        throw new Error("Supabase returned duplicate class schedules for a weekday.");
      }
      weekdays.add(key);
    }

    return schedules;
  }

  function sortSchedules(schedules) {
    return schedules.slice().sort((left, right) =>
      left.weekday - right.weekday ||
      formatStoredTime(left.start_time).localeCompare(formatStoredTime(right.start_time))
    );
  }

  function getWeekdayForDate(dateValue) {
    if (typeof dateValue !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) return null;
    const date = new Date(`${dateValue}T00:00:00.000Z`);
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== dateValue) {
      return null;
    }
    return date.getUTCDay() || 7;
  }

  function isScheduledOnDate(schedules, classId, dateValue) {
    if (!Array.isArray(schedules) || typeof classId !== "string") return false;
    const weekday = getWeekdayForDate(dateValue);
    if (weekday === null) return false;
    return schedules.some(schedule =>
      schedule.class_id === classId && schedule.weekday === weekday
    );
  }

  function getDailySchedule(classes, schedules, dateValue, currentTime) {
    if (!Array.isArray(classes) || !Array.isArray(schedules)) {
      throw new Error("Class and schedule lists are required.");
    }
    const weekday = getWeekdayForDate(dateValue);
    if (weekday === null || !TIME_PATTERN.test(currentTime)) {
      throw new Error("A valid date and current time are required.");
    }

    const classesById = new Map(classes.map(classItem => [classItem.id, classItem]));
    const [currentHour, currentMinute] = currentTime.split(":").map(Number);
    const currentMinutes = currentHour * 60 + currentMinute;
    const sessions = schedules
      .filter(schedule => schedule.weekday === weekday)
      .flatMap(schedule => {
        const classItem = classesById.get(schedule.class_id);
        if (!classItem) return [];
        const startTime = formatStoredTime(schedule.start_time);
        const [hour, minute] = startTime.split(":").map(Number);
        const startMinutes = hour * 60 + minute;
        const duration = Number(schedule.duration_minutes);
        if (!VALID_DURATIONS.includes(duration)) {
          throw new Error("A saved class schedule has an invalid duration.");
        }
        const endMinutes = startMinutes + duration;
        const endTime = `${String(Math.floor(endMinutes / 60) % 24).padStart(2, "0")}:${String(endMinutes % 60).padStart(2, "0")}`;
        return [{
          classItem,
          schedule,
          startTime,
          endTime,
          startMinutes,
          endMinutes,
          status: currentMinutes < startMinutes
            ? "upcoming"
            : currentMinutes < endMinutes
              ? "in-progress"
              : "completed"
        }];
      })
      .sort((left, right) =>
        left.startMinutes - right.startMinutes ||
        String(left.classItem.name || "").localeCompare(String(right.classItem.name || "")) ||
        String(left.classItem.id).localeCompare(String(right.classItem.id))
      );
    const remainingSessions = sessions.filter(session => session.endMinutes > currentMinutes);
    const currentSessions = sessions.filter(session => session.status === "in-progress");
    const upcomingSessions = sessions.filter(session => session.status === "upcoming");

    return {
      sessions,
      remainingCount: remainingSessions.length,
      currentSession: currentSessions[0] || null,
      nextSession: upcomingSessions[0] || null
    };
  }

  function getClassesScheduledOnDate(classes, schedules, dateValue) {
    if (!Array.isArray(classes) || !Array.isArray(schedules)) return [];
    const weekday = getWeekdayForDate(dateValue);
    if (weekday === null) return [];

    const schedulesByClass = new Map(schedules
      .filter(schedule => schedule.weekday === weekday)
      .map(schedule => [schedule.class_id, schedule]));

    return classes
      .filter(classItem => schedulesByClass.has(classItem.id))
      .slice()
      .sort((left, right) => {
        const leftSchedule = schedulesByClass.get(left.id);
        const rightSchedule = schedulesByClass.get(right.id);
        return formatStoredTime(leftSchedule.start_time).localeCompare(formatStoredTime(rightSchedule.start_time)) ||
          String(left.name || "").localeCompare(String(right.name || "")) ||
          String(left.id).localeCompare(String(right.id));
      });
  }

  function normalizeSearchText(value) {
    return String(value || "")
      .toLocaleLowerCase("vi")
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function filterClasses(classes, schedules, searchTerm = "", weekdayFilter = "", getSearchText) {
    const terms = normalizeSearchText(searchTerm).trim().split(/\s+/).filter(Boolean);
    const weekday = weekdayFilter === "" ? null : Number(weekdayFilter);
    if (weekday !== null && (!Number.isInteger(weekday) || weekday < 1 || weekday > 7)) {
      throw new Error("The selected weekday is invalid.");
    }

    return classes.filter(classItem => {
      const searchText = getSearchText
        ? getSearchText(classItem)
        : `${classItem.name || ""} ${classItem.coach || ""}`;
      const normalizedText = normalizeSearchText(searchText);
      const matchesSearch = terms.every(term => normalizedText.includes(term));
      const matchesWeekday = weekday === null || schedules.some(schedule =>
        schedule.class_id === classItem.id && schedule.weekday === weekday
      );
      return matchesSearch && matchesWeekday;
    });
  }

  function getWeekDays(date = new Date()) {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new Error("A valid date is required to calculate the calendar week.");
    }

    const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(monday);
      day.setDate(monday.getDate() + index);
      return { date: day, weekday: index + 1 };
    });
  }

  function shiftWeek(date, weekOffset) {
    if (!Number.isInteger(weekOffset)) {
      throw new Error("The number of weeks must be an integer.");
    }
    const monday = getWeekDays(date)[0].date;
    monday.setDate(monday.getDate() + weekOffset * 7);
    return monday;
  }

  return {
    filterClasses,
    getDailySchedule,
    getClassesScheduledOnDate,
    getWeekDays,
    isScheduledOnDate,
    WEEKDAY_CODES,
    formatStoredTime,
    normalizeSearchText,
    normalizeScheduleList,
    shiftWeek,
    sortSchedules,
    validateStoredSchedules
  };
});
