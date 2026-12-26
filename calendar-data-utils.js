(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory(require("./data-utils.js"));
  else root.GoodmintonCalendarData = factory(root.GoodmintonData);
})(typeof window !== "undefined" ? window : globalThis, function (dataUtils) {
  const SERIES_TABLE = "personal_schedules";
  const EXCEPTION_TABLE = "personal_schedule_exceptions";
  const NOTHING_CHANGED =
    "Nothing was changed. The schedule may have been deleted or you do not have permission.";

  async function fetchCalendarData(supabaseClient, calendarUtils) {
    if (!supabaseClient || typeof supabaseClient.from !== "function" ||
        !calendarUtils || typeof calendarUtils.validateSeries !== "function") {
      throw new Error("Calendar data dependencies are invalid.");
    }
    const [schedules, exceptions] = await Promise.all([
      dataUtils.fetchTableRows(supabaseClient, SERIES_TABLE),
      dataUtils.fetchTableRows(supabaseClient, EXCEPTION_TABLE)
    ]);
    for (const series of schedules) calendarUtils.validateSeries(series);
    for (const exception of exceptions) calendarUtils.validateException(exception);
    return { schedules, exceptions };
  }

  function requestError(error) {
    const failure = new Error(error.message || String(error));
    if (error.code) failure.code = error.code;
    if (error.status) failure.status = error.status;
    return failure;
  }

  // RLS and stale IDs make Supabase report success with no rows, so every write must return its row.
  function confirmRow(result, expected) {
    if (result?.error) throw requestError(result.error);
    const rows = result?.data;
    if (!Array.isArray(rows) || rows.length !== 1 ||
        Object.entries(expected).some(([column, value]) => rows[0][column] !== value)) {
      const failure = new Error(NOTHING_CHANGED);
      failure.code = "NO_ROWS";
      throw failure;
    }
    return rows[0];
  }

  function requireClient(supabaseClient) {
    if (!supabaseClient || typeof supabaseClient.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
  }

  function requireId(id) {
    if (typeof id !== "string" || !id) throw new Error("A schedule ID is required.");
  }

  async function insertSeries(supabaseClient, row) {
    requireClient(supabaseClient);
    requireId(row?.id);
    return confirmRow(
      await supabaseClient.from(SERIES_TABLE).insert(row).select("id"),
      { id: row.id }
    );
  }

  async function updateSeries(supabaseClient, id, changes) {
    requireClient(supabaseClient);
    requireId(id);
    return confirmRow(
      await supabaseClient.from(SERIES_TABLE).update(changes).eq("id", id).select("id"),
      { id }
    );
  }

  async function deleteSeries(supabaseClient, id) {
    requireClient(supabaseClient);
    requireId(id);
    return confirmRow(
      await supabaseClient.from(SERIES_TABLE).delete().eq("id", id).select("id"),
      { id }
    );
  }

  async function saveException(supabaseClient, row) {
    requireClient(supabaseClient);
    requireId(row?.series_id);
    return confirmRow(
      await supabaseClient.from(EXCEPTION_TABLE)
        .upsert(row, { onConflict: "series_id,original_date" })
        .select("id,series_id,original_date,exception_type"),
      { series_id: row.series_id, original_date: row.original_date, exception_type: row.exception_type }
    );
  }

  async function deleteException(supabaseClient, id) {
    requireClient(supabaseClient);
    requireId(id);
    return confirmRow(
      await supabaseClient.from(EXCEPTION_TABLE).delete().eq("id", id).select("id"),
      { id }
    );
  }

  // The split and stop RPCs return nothing; they raise inside the transaction when no series matches.
  async function callScheduleRpc(supabaseClient, name, args) {
    if (!supabaseClient || typeof supabaseClient.rpc !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    const result = await supabaseClient.rpc(name, args);
    if (!result || result.error) throw requestError(result?.error || { message: NOTHING_CHANGED });
  }

  function splitSchedule(supabaseClient, seriesId, fromDate, series) {
    requireId(seriesId);
    return callScheduleRpc(supabaseClient, "split_personal_schedule", {
      p_series_id: seriesId,
      p_from_date: fromDate,
      p_new_id: series.id,
      p_title: series.title,
      p_event_type: series.event_type,
      p_start_time: series.start_time,
      p_end_time: series.end_time,
      p_recurrence_rule: series.recurrence_rule,
      p_recurrence_weekdays: series.recurrence_weekdays,
      p_recurrence_end_date: series.recurrence_end_date,
      p_note: series.note
    });
  }

  async function stopSchedule(supabaseClient, seriesId, fromDate, deleteFutureExceptions) {
    if (typeof seriesId !== "string" || !seriesId || typeof fromDate !== "string" || !fromDate) {
      throw new Error("Stop schedule arguments are invalid.");
    }
    await callScheduleRpc(supabaseClient, "stop_personal_schedule", {
      p_series_id: seriesId,
      p_from_date: fromDate,
      p_delete_future_exceptions: Boolean(deleteFutureExceptions)
    });
  }

  return {
    deleteException,
    deleteSeries,
    fetchCalendarData,
    insertSeries,
    saveException,
    splitSchedule,
    stopSchedule,
    updateSeries
  };
});
