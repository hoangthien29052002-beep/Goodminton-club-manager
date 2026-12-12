(function (root, factory) {
  const backup = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = backup;
  else root.GoodmintonBackup = backup;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const TABLE_NAMES = ["students", "classes", "class_schedules", "attendance", "fees"];

  function backupError(tableName, operation, code, source, message, category = "validation") {
    const error = new Error(`${tableName}: ${message}`);
    error.backupDiagnostics = { tableName, operation, code, source, category };
    return error;
  }

  async function fetchTable(client, tableName, pageSize) {
    const records = [];
    let expectedCount;

    while (expectedCount === undefined || records.length < expectedCount) {
      const offset = records.length;
      let result;
      try {
        result = await client
          .from(tableName)
          .select("*", { count: "exact" })
          .order("id", { ascending: true })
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
      records.push(...data);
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
    for (const tableName of TABLE_NAMES) {
      const result = await fetchTable(client, tableName, pageSize);
      tables[tableName] = result.records;
      counts[tableName] = result.count;
    }

    for (const tableName of TABLE_NAMES) {
      if (tables[tableName].length !== counts[tableName]) {
        throw new Error(`${tableName}: exported row count does not match the exact count.`);
      }
    }

    const classIds = new Set(tables.classes.map(classRecord => classRecord.id));
    for (const schedule of tables.class_schedules) {
      if (!schedule || typeof schedule.class_id !== "string" || !classIds.has(schedule.class_id)) {
        throw backupError(
          "class_schedules",
          "VERIFY_RELATIONSHIP",
          "ORPHAN_CLASS_REFERENCE",
          "validation",
          "A class schedule references a class that was not included in the backup.",
          "integrity"
        );
      }
    }

    return {
      format: "goodminton-club-manager-backup",
      formatVersion: 2,
      backedUpAt: backedUpAt.toISOString(),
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
