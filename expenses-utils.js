(function (root, factory) {
  const utilities = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = utilities;
  else root.GoodmintonExpenses = utilities;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const PERIOD_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;
  const CATEGORIES = Object.freeze(["court", "shuttle", "equipment", "other"]);
  const MAX_VND = Number.MAX_SAFE_INTEGER;

  function validatePeriod(period) {
    if (typeof period !== "string" || !PERIOD_PATTERN.test(period) ||
        Number(period.slice(0, 4)) < 1) {
      throw new Error("A valid expense period in YYYY-MM format is required.");
    }
  }

  function validateAmount(value) {
    if (value === undefined || value === null ||
        (typeof value === "string" && !value.trim())) {
      throw new Error("Expense amount is required.");
    }
    const amount = Number(value);
    if (!Number.isSafeInteger(amount) || amount < 0 || amount > MAX_VND) {
      throw new Error("Expense amount must be a non-negative whole number of VND.");
    }
    return amount;
  }

  function normalizeExpense(input) {
    if (!input || typeof input !== "object") throw new Error("An expense record is required.");
    if (typeof input.id !== "string" || !input.id.trim()) {
      throw new Error("Expense ID is required.");
    }
    validatePeriod(input.period);
    if (!CATEGORIES.includes(input.category)) throw new Error("A valid expense category is required.");
    const note = input.note === undefined || input.note === null ? "" : String(input.note);
    return {
      id: input.id,
      period: input.period,
      category: input.category,
      amount: validateAmount(input.amount),
      note: note.trim() || null
    };
  }

  function summarizeMonth(fees, expenses, period) {
    validatePeriod(period);
    if (!Array.isArray(fees) || !Array.isArray(expenses)) {
      throw new Error("Fee and expense records must be arrays.");
    }
    const seenFeeIds = new Set();
    let income = 0;
    for (const fee of fees) {
      if (fee.period !== period || fee.status !== "Paid") continue;
      if (typeof fee.id !== "string" || !fee.id) throw new Error("A Paid fee has an invalid ID.");
      if (seenFeeIds.has(fee.id)) throw new Error(`Duplicate fee record ID: ${fee.id}.`);
      seenFeeIds.add(fee.id);
      income += validateAmount(fee.amount);
    }

    const seenExpenseIds = new Set();
    let expenseTotal = 0;
    for (const item of expenses) {
      const expense = normalizeExpense(item);
      if (expense.period !== period) throw new Error("Expense records must match the selected period.");
      if (seenExpenseIds.has(expense.id)) throw new Error(`Duplicate expense record ID: ${expense.id}.`);
      seenExpenseIds.add(expense.id);
      expenseTotal += expense.amount;
    }
    if (!Number.isSafeInteger(income) || !Number.isSafeInteger(expenseTotal)) {
      throw new Error("Monthly totals exceed the supported VND range.");
    }
    return {
      income,
      expenses: expenseTotal,
      difference: expenses.length ? income - expenseTotal : null,
      hasExpenses: expenses.length > 0
    };
  }

  async function fetchExpenses(client, period, pageSize = 1000) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    validatePeriod(period);
    if (!Number.isSafeInteger(pageSize) || pageSize < 1) {
      throw new Error("Expense page size must be a positive safe integer.");
    }

    const records = [];
    let expectedCount;
    while (expectedCount === undefined || records.length < expectedCount) {
      const offset = records.length;
      const response = await client.from("expenses")
        .select("id,period,category,amount,note", { count: "exact" })
        .eq("period", period)
        .order("id", { ascending: true })
        .range(offset, offset + pageSize - 1);
      const { data, error, count } = response || {};
      if (error) throw new Error(`expenses: ${error.message || String(error)}`);
      if (!Array.isArray(data)) throw new Error("expenses: Supabase returned an unexpected response.");
      if (!Number.isSafeInteger(count) || count < 0) {
        throw new Error("expenses: Supabase did not return an exact row count.");
      }
      if (expectedCount !== undefined && count !== expectedCount) {
        throw new Error("expenses: The row count changed while records were being read.");
      }
      expectedCount = count;
      if (records.length + data.length > expectedCount ||
          (data.length === 0 && records.length < expectedCount)) {
        throw new Error("expenses: Supabase returned an incomplete or oversized page.");
      }
      records.push(...data);
    }
    return records.map(record => {
      const normalized = normalizeExpense(record);
      if (normalized.period !== period) {
        throw new Error("expenses: Supabase returned a record from another period.");
      }
      return normalized;
    });
  }

  async function insertExpense(client, input) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    const expense = normalizeExpense(input);
    const response = await client.from("expenses")
      .insert(expense)
      .select("id,period,category,amount,note")
      .single();
    if (response?.error) throw new Error(`expenses: ${response.error.message || String(response.error)}`);
    const saved = normalizeExpense(response?.data);
    if (saved.id !== expense.id) throw new Error("expenses: Supabase returned a different record.");
    return saved;
  }

  async function updateExpense(client, input) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    const expense = normalizeExpense(input);
    const { id, ...changes } = expense;
    const response = await client.from("expenses")
      .update(changes)
      .eq("id", id)
      .select("id,period,category,amount,note")
      .maybeSingle();
    if (response?.error) throw new Error(`expenses: ${response.error.message || String(response.error)}`);
    if (!response?.data) throw new Error("Expense was not updated; it may have changed or been deleted.");
    const saved = normalizeExpense(response.data);
    if (saved.id !== id) throw new Error("expenses: Supabase returned a different record.");
    return saved;
  }

  async function deleteExpense(client, id) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (typeof id !== "string" || !id.trim()) throw new Error("Expense ID is required.");
    const response = await client.from("expenses")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();
    if (response?.error) throw new Error(`expenses: ${response.error.message || String(response.error)}`);
    if (response?.data?.id !== id) throw new Error("Expense was not deleted; it may have changed or been deleted.");
    return response.data;
  }

  return {
    CATEGORIES,
    deleteExpense,
    fetchExpenses,
    insertExpense,
    normalizeExpense,
    summarizeMonth,
    updateExpense
  };
});
