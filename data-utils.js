(function (root, factory) {
  const utilities = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = utilities;
  else root.GoodmintonData = utilities;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const DEFAULT_PAGE_SIZE = 1000;

  function readError(tableName, message, source) {
    const error = new Error(`${tableName}: ${message}`);
    if (source && source.code) error.code = source.code;
    if (source && source.status) error.status = source.status;
    return error;
  }

  // Reads every row visible to the signed-in account, or throws. Never returns a partial list.
  // createQuery() must return a new query selected with { count: "exact" } and ordered by a unique key.
  async function fetchAllRows(createQuery, tableName, options = {}) {
    const { pageSize = DEFAULT_PAGE_SIZE, key = "id" } = options;
    if (!Number.isSafeInteger(pageSize) || pageSize < 1) {
      throw new Error(`${tableName}: Page size must be a positive safe integer.`);
    }
    const records = [];
    const seenKeys = new Set();
    let expectedCount;

    while (expectedCount === undefined || records.length < expectedCount) {
      const offset = records.length;
      let result;
      try {
        result = await createQuery().range(offset, offset + pageSize - 1);
      } catch (error) {
        throw readError(tableName, error.message || String(error), error);
      }
      const { data, error, count } = result || {};
      if (error) throw readError(tableName, error.message || String(error), error);
      if (!Array.isArray(data)) throw readError(tableName, "Supabase returned an unexpected response.");
      if (!Number.isSafeInteger(count) || count < 0) {
        throw readError(tableName, "Supabase did not return an exact row count.");
      }
      if (expectedCount !== undefined && count !== expectedCount) {
        throw readError(tableName, "The row count changed while records were being read.");
      }
      expectedCount = count;
      if (records.length + data.length > expectedCount) {
        throw readError(tableName, "Supabase returned more records than its exact row count.");
      }
      if (data.length === 0 && records.length < expectedCount) {
        throw readError(tableName, "Supabase returned an incomplete page.");
      }
      for (const record of data) {
        const value = record ? record[key] : undefined;
        if (value !== undefined && value !== null) {
          if (seenKeys.has(value)) {
            throw readError(tableName, "A record was returned twice. The data changed while it was being read.");
          }
          seenKeys.add(value);
        }
        records.push(record);
      }
    }
    return records;
  }

  function fetchTableRows(client, tableName, columns = "*", options = {}) {
    if (!client || typeof client.from !== "function") {
      return Promise.reject(new Error("A signed-in Supabase client is required."));
    }
    const key = options.key || "id";
    return fetchAllRows(
      () => client.from(tableName).select(columns, { count: "exact" }).order(key, { ascending: true }),
      tableName,
      options
    );
  }

  return { fetchAllRows, fetchTableRows };
});
