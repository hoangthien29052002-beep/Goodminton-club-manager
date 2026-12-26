(function (root, factory) {
  const backup = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = backup;
  else root.GoodmintonBackup = backup;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const TABLE_NAMES = [
    "students",
    "classes",
    "class_schedules",
    "attendance",
    "fees",
    "class_fee_policies",
    "fee_credit_settlements",
    "expenses",
    "personal_schedules",
    "personal_schedule_exceptions"
  ];
  // Added by later SQL migrations. A project without them has no such data to lose,
  // so they are reported in missingTables instead of blocking the whole backup.
  const OPTIONAL_TABLES = TABLE_NAMES.slice(5);
  const KEY_COLUMNS = { class_fee_policies: "class_id" };
  const RELATIONSHIPS = [
    { table: "class_schedules", column: "class_id", parent: "classes", code: "ORPHAN_CLASS_REFERENCE",
      message: "A class schedule references a class that was not included in the backup." },
    { table: "class_fee_policies", column: "class_id", parent: "classes", code: "ORPHAN_CLASS_REFERENCE",
      message: "A fee policy references a class that was not included in the backup." },
    { table: "fee_credit_settlements", column: "student_id", parent: "students", code: "ORPHAN_STUDENT_REFERENCE",
      message: "A credit settlement references a student that was not included in the backup." },
    { table: "personal_schedule_exceptions", column: "series_id", parent: "personal_schedules", code: "ORPHAN_SERIES_REFERENCE",
      message: "A schedule exception references a series that was not included in the backup." }
  ];

  function backupError(tableName, operation, code, source, message, category = "validation") {
    const error = new Error(`${tableName}: ${message}`);
    error.backupDiagnostics = { tableName, operation, code, source, category };
    return error;
  }

  async function fetchTable(client, tableName, pageSize) {
    const records = [];
    let expectedCount;
    const keyColumn = KEY_COLUMNS[tableName] || "id";
    const seenKeys = new Set();

    while (expectedCount === undefined || records.length < expectedCount) {
      const offset = records.length;
      let result;
      try {
        result = await client
          .from(tableName)
          .select("*", { count: "exact" })
          .order(keyColumn, { ascending: true })
          .range(offset, offset + pageSize - 1);
      } catch (error) {
        const isNetworkError = /network|fetch/i.test(error.message || "");
        throw backupError(
          tableName,
          "SELECT with exact count and pagination",
          isNetworkError ? "NETWORK_ERROR" : error.name || "REQUEST_FAILED",
          "supabase",
          isNetworkError
            ? "Supabase could not be reached."
            : "Supabase request failed.",
          isNetworkError ? "network" : "query"
        );
      }

      const { data, error, count } = result || {};
      if (error && offset === 0 && OPTIONAL_TABLES.includes(tableName) &&
          (error.code === "PGRST205" || error.code === "42P01")) {
        return null;
      }
      if (error) {
        const isPermissionError = error.code === "42501" || /permission denied/i.test(error.message || "");
        const isNetworkError = /network|fetch/i.test(error.message || "");
        throw backupError(
          tableName,
          "SELECT with exact count and pagination",
          error.code || (isNetworkError ? "NETWORK_ERROR" : "UNKNOWN"),
          "supabase",
          isPermissionError
            ? "Supabase denied access to this table."
            : isNetworkError
              ? "Supabase could not be reached."
              : "Supabase request failed.",
          isPermissionError ? "permission" : isNetworkError ? "network" : "query"
        );
      }
      if (!Array.isArray(data)) {
        throw backupError(
          tableName,
          "VERIFY_PAGE",
          "INVALID_RESPONSE",
          "validation",
          "Supabase returned an unexpected response."
        );
      }
      if (!Number.isSafeInteger(count) || count < 0) {
        throw backupError(
          tableName,
          "VERIFY_COUNT",
          "INVALID_COUNT",
          "validation",
          "Supabase did not return a valid exact row count."
        );
      }
      if (expectedCount !== undefined && count !== expectedCount) {
        throw backupError(
          tableName,
          "VERIFY_COUNT",
          "COUNT_CHANGED",
          "validation",
          "The row count changed while the backup was being read."
        );
      }
      expectedCount = count;

      if (records.length + data.length > expectedCount) {
        throw backupError(
          tableName,
          "VERIFY_PAGE",
          "COUNT_EXCEEDED",
          "validation",
          "Supabase returned more rows than its exact row count."
        );
      }
      if (data.length === 0 && records.length < expectedCount) {
        throw backupError(
          tableName,
          "VERIFY_PAGE",
          "INCOMPLETE_PAGE",
          "validation",
          "Supabase returned an incomplete page."
        );
      }
      for (const record of data) {
        const key = record ? record[keyColumn] : undefined;
        if (key !== undefined && key !== null) {
          if (seenKeys.has(key)) {
            throw backupError(
              tableName,
              "VERIFY_PAGE",
              "DUPLICATE_ROW",
              "validation",
              "A record was returned twice while the backup was being read."
            );
          }
          seenKeys.add(key);
        }
        records.push(record);
      }
    }

    if (records.length !== expectedCount) {
      throw backupError(
        tableName,
        "VERIFY_COUNT",
        "COUNT_MISMATCH",
        "validation",
        "The exported row count does not match the exact count."
      );
    }
    return { records, count: expectedCount };
  }

  async function createBackup(client, backedUpAt = new Date(), pageSize = 1000) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (!Number.isSafeInteger(pageSize) || pageSize < 1) {
      throw new Error("Backup page size must be a positive safe integer.");
    }

    const tables = {};
    const counts = {};
    const missingTables = [];
    for (const tableName of TABLE_NAMES) {
      const result = await fetchTable(client, tableName, pageSize);
      if (!result) {
        missingTables.push(tableName);
        continue;
      }
      tables[tableName] = result.records;
      counts[tableName] = result.count;
    }

    for (const tableName of Object.keys(tables)) {
      if (tables[tableName].length !== counts[tableName]) {
        throw new Error(`${tableName}: exported row count does not match the exact count.`);
      }
    }

    for (const { table, column, parent, code, message } of RELATIONSHIPS) {
      if (!tables[table]) continue;
      const parentIds = new Set((tables[parent] || []).map(record => record.id));
      for (const record of tables[table]) {
        if (!record || typeof record[column] !== "string" || !parentIds.has(record[column])) {
          throw backupError(table, "VERIFY_RELATIONSHIP", code, "validation", message, "integrity");
        }
      }
    }

    return {
      format: "goodminton-club-manager-backup",
      formatVersion: 3,
      backedUpAt: backedUpAt.toISOString(),
      missingTables,
      counts,
      tables
    };
  }

  function getBackupFileName(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `goodminton-backup-${year}-${month}-${day}.json`;
  }

  return { TABLE_NAMES, createBackup, getBackupFileName };
});
