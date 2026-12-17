(function (root, factory) {
  const utilities = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = utilities;
  else root.GoodmintonCalendarData = utilities;
})(typeof window !== "undefined" ? window : globalThis, function () {
  async function fetchCalendarData(supabaseClient, calendarUtils) {
    if (!supabaseClient || typeof supabaseClient.from !== "function" ||
        !calendarUtils || typeof calendarUtils.validateSeries !== "function") {
      throw new Error("Calendar data dependencies are invalid.");
    }
    const [schedulesResult, exceptionsResult] = await Promise.all([
      supabaseClient.from("personal_schedules").select("*"),
      supabaseClient.from("personal_schedule_exceptions").select("*")
    ]);
    if (schedulesResult.error) throw new Error(`personal_schedules: ${schedulesResult.error.message}`);
    if (exceptionsResult.error) throw new Error(`personal_schedule_exceptions: ${exceptionsResult.error.message}`);
    if (!Array.isArray(schedulesResult.data) || !Array.isArray(exceptionsResult.data)) {
      throw new Error("Supabase returned an unexpected calendar response.");
    }
    for (const series of schedulesResult.data) calendarUtils.validateSeries(series);
    for (const exception of exceptionsResult.data) calendarUtils.validateException(exception);
    return {
      schedules: schedulesResult.data,
      exceptions: exceptionsResult.data
    };
  }

  async function stopSchedule(supabaseClient, seriesId, fromDate, deleteFutureExceptions) {
    if (!supabaseClient || typeof supabaseClient.rpc !== "function" ||
        typeof seriesId !== "string" || !seriesId ||
        typeof fromDate !== "string" || !fromDate) {
      throw new Error("Stop schedule arguments are invalid.");
    }
    const { error } = await supabaseClient.rpc("stop_personal_schedule", {
      p_series_id: seriesId,
      p_from_date: fromDate,
      p_delete_future_exceptions: Boolean(deleteFutureExceptions)
    });
    if (error) throw new Error(error.message || String(error));
  }

  return { fetchCalendarData, stopSchedule };
});
