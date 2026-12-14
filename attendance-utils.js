(function (root, factory) {
  const utilities = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = utilities;
  else root.GoodmintonAttendance = utilities;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const DEFAULT_PAGE_SIZE = 1000;

  function findAttendanceRecord(records, classId, date, studentId) {
    if (!Array.isArray(records)) return undefined;
    const matches = records.filter(record =>
      record.classId === classId &&
      record.date === date &&
      record.studentId === studentId
    );
    return matches.find(record => record.status === "Absent") || matches[0];
  }

  function validateMatchingRecord(record, expected, status) {
    return record &&
      record.id === expected.id &&
      record.classId === expected.classId &&
      record.date === expected.date &&
      record.studentId === expected.studentId &&
      record.status === status;
  }

  function getMonthDateBounds(year, month) {
    if (!Number.isInteger(year) || year < 1 || year > 9999 ||
        !Number.isInteger(month) || month < 1 || month > 12) {
      throw new Error("A valid month and year are required.");
    }

    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const daysByMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const monthValue = String(month).padStart(2, "0");
    const yearValue = String(year).padStart(4, "0");
    return {
      startDate: `${yearValue}-${monthValue}-01`,
      endDate: `${yearValue}-${monthValue}-${daysByMonth[month - 1]}`
    };
  }

  async function fetchMonthlyAbsences(client, filters, pageSize = DEFAULT_PAGE_SIZE) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (!Number.isSafeInteger(pageSize) || pageSize < 1) {
      throw new Error("Absence report page size must be a positive safe integer.");
    }

    const { year, month, classId = "" } = filters || {};
    const { startDate, endDate } = getMonthDateBounds(year, month);
    let records = [];
    let expectedCount;

    while (expectedCount === undefined || records.length < expectedCount) {
      let query = client
        .from("attendance")
        .select("id,classId,studentId,date,status", { count: "exact" })
        .eq("status", "Absent")
        .gte("date", startDate)
        .lte("date", endDate);
      if (classId !== "") query = query.eq("classId", classId);

      const offset = records.length;
      const result = await query
        .order("date", { ascending: true })
        .order("classId", { ascending: true })
        .order("id", { ascending: true })
        .range(offset, offset + pageSize - 1);
      const { data, error, count } = result || {};
      if (error) throw error;
      if (!Array.isArray(data)) {
        throw new Error("Supabase returned an unexpected absence report response.");
      }
      if (!Number.isSafeInteger(count) || count < 0) {
        throw new Error("Supabase did not return an exact absence count.");
      }
      if (expectedCount !== undefined && count !== expectedCount) {
        throw new Error("The absence count changed while the report was being read.");
      }
      expectedCount = count;

      if (records.length + data.length > expectedCount) {
        throw new Error("Supabase returned more absences than its exact count.");
      }
      if (data.length === 0 && records.length < expectedCount) {
        throw new Error("Supabase returned an incomplete absence report page.");
      }
      records = records.concat(data);
    }

    if (records.length !== expectedCount) {
      throw new Error("The absence report does not match the exact row count.");
    }
    return records;
  }

  function isValidISODate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }

  function summarizeAbsences(records, students, classes) {
    if (!Array.isArray(records) || !Array.isArray(students) || !Array.isArray(classes)) {
      throw new Error("Absence records, students, and classes must be arrays.");
    }

    const sortedAbsences = records
      .filter(record => record && record.status === "Absent")
      .slice()
      .sort((left, right) =>
        String(left.date).localeCompare(String(right.date)) ||
        String(left.classId).localeCompare(String(right.classId)) ||
        String(left.id).localeCompare(String(right.id))
      );
    const studentsById = new Map(students.map(student => [student.id, student]));
    const classesById = new Map(classes.map(classItem => [classItem.id, classItem]));
    const seenStudentDates = new Set();
    const distinctStudents = new Set();
    const groups = new Map();
    let totalAbsences = 0;

    for (const record of sortedAbsences) {
      if (record.studentId === undefined || record.studentId === null ||
          record.classId === undefined || record.classId === null ||
          !isValidISODate(record.date)) {
        throw new Error("Supabase returned an invalid absence record.");
      }

      const studentDateKey = JSON.stringify([record.studentId, record.date]);
      if (seenStudentDates.has(studentDateKey)) continue;
      seenStudentDates.add(studentDateKey);
      totalAbsences += 1;
      distinctStudents.add(JSON.stringify([typeof record.studentId, record.studentId]));

      const groupKey = JSON.stringify([record.classId, record.studentId]);
      let group = groups.get(groupKey);
      if (!group) {
        const student = studentsById.get(record.studentId);
        const classItem = classesById.get(record.classId);
        group = {
          classId: record.classId,
          className: classItem?.name || null,
          studentId: record.studentId,
          studentName: student?.name || null,
          dates: []
        };
        groups.set(groupKey, group);
      }
      group.dates.push(record.date);
    }

    return {
      groups: Array.from(groups.values()),
      totalStudents: distinctStudents.size,
      totalAbsences
    };
  }

  function formatAbsenceDate(value) {
    if (!isValidISODate(value)) throw new Error("A valid absence date is required.");
    const [year, month, day] = value.split("-");
    return `${day}/${month}/${year}`;
  }

  async function insertAbsence(client, record) {
    if (record.status !== "Absent") {
      throw new Error("Only absence records can be created here.");
    }

    const { data: existingRows, error: queryError } = await client
      .from("attendance")
      .select("id,status")
      .eq("classId", record.classId)
      .eq("date", record.date)
      .eq("studentId", record.studentId);
    if (queryError) throw queryError;
    if (!Array.isArray(existingRows)) {
      throw new Error("Supabase returned an unexpected attendance response.");
    }
    if (existingRows.length) {
      throw new Error("An attendance record already exists for this student, class, and date.");
    }

    const { data, error } = await client
      .from("attendance")
      .insert(record)
      .select("*")
      .single();
    if (error) throw error;
    if (!validateMatchingRecord(data, record, "Absent")) {
      throw new Error("Supabase did not confirm the saved absence record.");
    }
    return data;
  }

  async function deleteAbsence(client, record) {
    const { data, error } = await client
      .from("attendance")
      .delete()
      .eq("id", record.id)
      .eq("classId", record.classId)
      .eq("date", record.date)
      .eq("studentId", record.studentId)
      .eq("status", "Absent")
      .select("*")
      .single();
    if (error) throw error;
    if (!validateMatchingRecord(data, record, "Absent")) {
      throw new Error("The absence record was not found or has changed.");
    }
    return data;
  }

  return {
    deleteAbsence,
    fetchMonthlyAbsences,
    formatAbsenceDate,
    findAttendanceRecord,
    getMonthDateBounds,
    insertAbsence,
    summarizeAbsences
  };
});
