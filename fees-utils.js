(function (root, factory) {
  const utilities = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = utilities;
  else root.GoodmintonFees = utilities;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const PERIOD_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;
  const CREDIT_FIELDS = [
    "base_amount",
    "credit_brought_forward",
    "credit_applied",
    "credit_generated",
    "credit_carried_forward"
  ];
  const FEE_TYPES = Object.freeze(["monthly_fixed", "per_session"]);

  function parsePeriod(period) {
    const match = typeof period === "string" ? PERIOD_PATTERN.exec(period) : null;
    if (!match) throw new Error("A valid fee period in YYYY-MM format is required.");
    const year = Number(match[1]);
    if (year < 1) throw new Error("Fee period year must be between 1 and 9999.");
    return { year, month: Number(match[2]) };
  }

  function getPreviousPeriod(period) {
    const { year, month } = parsePeriod(period);
    if (year === 1 && month === 1) throw new Error("No earlier fee period is supported.");
    if (month === 1) return `${String(year - 1).padStart(4, "0")}-12`;
    return `${String(year).padStart(4, "0")}-${String(month - 1).padStart(2, "0")}`;
  }

  function findLatestAutomaticRates(feeRecords, classId, feeType, targetPeriod) {
    if (!Array.isArray(feeRecords)) throw new Error("Fee records must be an array.");
    if (classId === undefined || classId === null || classId === "") {
      throw new Error("A class ID is required to find automatic rates.");
    }
    if (!FEE_TYPES.includes(feeType)) throw new Error("A supported fee type is required.");
    parsePeriod(targetPeriod);

    const candidates = feeRecords.filter(fee =>
      String(fee.class_id) === String(classId) &&
      fee.calculation_mode === "automatic" &&
      fee.fee_type === feeType &&
      typeof fee.period === "string" &&
      PERIOD_PATTERN.test(fee.period) &&
      fee.period < targetPeriod
    );
    if (!candidates.length) return { status: "none" };

    const latestPeriod = candidates.reduce(
      (latest, fee) => fee.period > latest ? fee.period : latest,
      candidates[0].period
    );
    const latestRates = candidates.filter(fee => fee.period === latestPeriod)
      .map(fee => feeType === "monthly_fixed"
        ? [fee.base_amount]
        : [fee.coach_rate, fee.court_rate]);
    const normalizedRates = latestRates.map(values => values.map(value => {
      if (value === null || value === undefined ||
          (typeof value === "string" && !value.trim())) return null;
      const amount = Number(value);
      return Number.isSafeInteger(amount) && amount >= 0 ? amount : null;
    }));

    if (normalizedRates.some(values => values.some(value => value === null))) {
      return { status: "invalid", period: latestPeriod };
    }

    const uniqueRates = new Map(
      normalizedRates.map(values => [JSON.stringify(values), values])
    );
    if (uniqueRates.size > 1) return { status: "ambiguous", period: latestPeriod };

    const [values] = uniqueRates.values();
    return feeType === "monthly_fixed"
      ? { status: "suggested", period: latestPeriod, monthlyAmount: values[0] }
      : {
          status: "suggested",
          period: latestPeriod,
          coachRate: values[0],
          courtRate: values[1]
        };
  }

  function getDaysInMonth(year, month) {
    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    return [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  }

  function getWeekday(year, month, day) {
    const date = new Date(0);
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCFullYear(year, month - 1, day);
    return date.getUTCDay() || 7;
  }

  function countScheduledSessions(schedules, classId, period) {
    const { year, month } = parsePeriod(period);
    if (!Array.isArray(schedules) || classId === undefined || classId === null || classId === "") {
      throw new Error("Class schedules and a class ID are required.");
    }

    const weekdays = new Set();
    for (const schedule of schedules.filter(item => item.class_id === classId)) {
      if (!Number.isInteger(schedule.weekday) || schedule.weekday < 1 || schedule.weekday > 7) {
        throw new Error("A class schedule has an invalid weekday.");
      }
      if (weekdays.has(schedule.weekday)) {
        throw new Error("A class has more than one schedule on the same weekday.");
      }
      weekdays.add(schedule.weekday);
    }

    let count = 0;
    const daysInMonth = getDaysInMonth(year, month);
    for (let day = 1; day <= daysInMonth; day += 1) {
      if (weekdays.has(getWeekday(year, month, day))) count += 1;
    }
    return count;
  }

  function requireVndAmount(value, label) {
    if (value === undefined || value === null ||
        (typeof value === "string" && !value.trim())) {
      throw new Error(`${label} is required.`);
    }
    const amount = Number(value);
    if (!Number.isSafeInteger(amount) || amount < 0) {
      throw new Error(`${label} must be a non-negative whole number of VND.`);
    }
    return amount;
  }

  function getAbsentDates(records, classId, studentId, period, scheduledWeekdays) {
    if (!Array.isArray(records)) throw new Error("Attendance records must be an array.");
    const { year, month } = parsePeriod(period);
    const daysInMonth = getDaysInMonth(year, month);
    const start = `${period}-01`;
    const end = `${period}-${String(daysInMonth).padStart(2, "0")}`;
    const dates = new Set();

    for (const record of records) {
      if (!record || record.status !== "Absent" ||
          record.classId !== classId || record.studentId !== studentId ||
          record.date < start || record.date > end) continue;
      if (typeof record.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(record.date)) {
        throw new Error("Supabase returned an invalid absence date.");
      }

      const date = new Date(`${record.date}T00:00:00.000Z`);
      if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== record.date) {
        throw new Error("Supabase returned an invalid absence date.");
      }
      const weekday = date.getUTCDay() || 7;
      if (!scheduledWeekdays.has(weekday)) {
        throw new Error("An absence is recorded on a date with no scheduled class.");
      }
      dates.add(record.date);
    }
    return Array.from(dates).sort();
  }

  function calculateMonthlyFee(input) {
    const {
      attendance,
      attendanceComplete,
      classId,
      coachRate,
      courtRate,
      feeType,
      monthlyAmount,
      period,
      schedules,
      schedulesComplete,
      studentId
    } = input || {};
    if (schedulesComplete !== true) {
      throw new Error("Class schedules must be confirmed complete before calculating fees.");
    }
    const scheduledSessions = countScheduledSessions(schedules, classId, period);

    if (feeType === "monthly_fixed") {
      const baseAmount = requireVndAmount(monthlyAmount, "Monthly fee");
      return {
        baseAmount,
        creditGenerated: 0,
        absenceDates: [],
        scheduledSessions,
        refundAmount: 0
      };
    }

    if (feeType !== "per_session") {
      throw new Error("The class fee type is not supported.");
    }
    if (attendanceComplete !== true) {
      throw new Error("Attendance data must be confirmed complete before calculating fees.");
    }
    const scheduledWeekdays = new Set(schedules
      .filter(schedule => schedule.class_id === classId)
      .map(schedule => schedule.weekday));
    const absenceDates = getAbsentDates(attendance, classId, studentId, period, scheduledWeekdays);
    if (absenceDates.length > scheduledSessions) {
      throw new Error("Absence days exceed the scheduled sessions for this month.");
    }

    const coach = requireVndAmount(coachRate, "Coach rate");
    const court = requireVndAmount(courtRate, "Court rate");
    const unitRate = coach + court;
    const baseAmount = scheduledSessions * unitRate;
    if (!Number.isSafeInteger(unitRate) || !Number.isSafeInteger(baseAmount)) {
      throw new Error("The calculated monthly fee exceeds the supported VND range.");
    }

    const refundAmount = absenceDates.length * coach;

    if (!Number.isSafeInteger(refundAmount)) {
      throw new Error("The calculated refund exceeds the supported VND range.");
    }
    return {
      baseAmount,
      creditGenerated: refundAmount,
      absenceDates,
      scheduledSessions,
      refundAmount
    };
  }

  function calculatePeriodBalance(baseAmount, creditBroughtForward, creditGenerated) {
    const base = requireVndAmount(baseAmount, "Base fee");
    const broughtForward = requireVndAmount(creditBroughtForward, "Brought-forward credit");
    const generated = requireVndAmount(creditGenerated, "Generated credit");
    const creditApplied = Math.min(base, broughtForward);
    const creditCarriedForward = broughtForward - creditApplied + generated;
    const amountDue = base - creditApplied;
    if (![creditApplied, creditCarriedForward, amountDue].every(Number.isSafeInteger)) {
      throw new Error("The calculated credit exceeds the supported VND range.");
    }
    return { amountDue, creditApplied, creditCarriedForward };
  }

  function buildFeePreviews(input) {
    const {
      attendance = [],
      attendanceComplete = false,
      calculationMode = "automatic",
      classId,
      feeRecords,
      feeType,
      manualAmounts = {},
      modeOverrides = {},
      monthlyAmount,
      coachRate,
      courtRate,
      period,
      schedules,
      schedulesComplete = false,
      studentIds
    } = input || {};

    if (!Array.isArray(studentIds) || !studentIds.length) {
      throw new Error("At least one student is required for a fee preview.");
    }
    if (!Array.isArray(feeRecords)) throw new Error("Fee records must be an array.");
    if (calculationMode !== "automatic" && calculationMode !== "manual") {
      throw new Error("A valid calculation mode is required.");
    }
    const uniqueStudentIds = Array.from(new Set(studentIds));
    if (uniqueStudentIds.some(id => typeof id !== "string" || !id)) {
      throw new Error("Fee preview student IDs must be valid strings.");
    }

    const hasAutomaticPreview = calculationMode === "automatic" ||
      uniqueStudentIds.some(studentId => modeOverrides[studentId] === "automatic");
    if (hasAutomaticPreview && schedulesComplete !== true) {
      throw new Error("Class schedules must be confirmed complete before previewing fees.");
    }
    const scheduledSessions = hasAutomaticPreview
      ? countScheduledSessions(schedules, classId, period)
      : null;
    return uniqueStudentIds.map(studentId => {
      const existingFee = feeRecords.find(fee =>
        fee.studentId === studentId && fee.period === period
      ) || null;
      const mode = modeOverrides[studentId] || calculationMode;
      if (mode !== "automatic" && mode !== "manual") {
        return {
          studentId,
          existingFee,
          mode,
          status: "error",
          error: "A valid calculation mode is required."
        };
      }

      if (existingFee?.status === "Paid") {
        const existingSessionCount = existingFee.session_count ?? scheduledSessions;
        return {
          studentId,
          existingFee,
          mode: existingFee.calculation_mode === "automatic" ? "automatic" : "manual",
          feeType: existingFee.fee_type || feeType,
          sessionCount: existingSessionCount === null ? null : Number(existingSessionCount),
          baseAmount: existingFee.base_amount ?? Number(existingFee.amount),
          creditBroughtForward: existingFee.credit_brought_forward,
          creditApplied: existingFee.credit_applied,
          creditGenerated: existingFee.credit_generated,
          creditCarriedForward: existingFee.credit_carried_forward,
          amountDue: Number(existingFee.amount),
          status: "Paid",
          locked: true
        };
      }

      if (mode === "manual") {
        const rawAmount = manualAmounts[studentId];
        let amountDue = null;
        if (rawAmount !== undefined && rawAmount !== null &&
            !(typeof rawAmount === "string" && !rawAmount.trim())) {
          try {
            amountDue = requireVndAmount(rawAmount, "Manual fee amount");
          } catch (error) {
            return {
              studentId,
              existingFee,
              mode,
              sessionCount: null,
              status: "error",
              error: error.message
            };
          }
        }
        return {
          studentId,
          existingFee,
          mode,
          feeType,
          sessionCount: null,
          baseAmount: null,
          creditBroughtForward: null,
          creditApplied: 0,
          creditGenerated: 0,
          creditCarriedForward: null,
          amountDue,
          needsManualAmount: amountDue === null,
          status: existingFee?.status || "Due"
        };
      }

      try {
        const calculation = calculateMonthlyFee({
          attendance,
          attendanceComplete,
          classId,
          coachRate,
          courtRate,
          feeType,
          monthlyAmount,
          period,
          schedules,
          schedulesComplete,
          studentId
        });
        const previousBalance = validateCreditChain(feeRecords, studentId, period);
        const balance = calculatePeriodBalance(
          calculation.baseAmount,
          previousBalance.creditBroughtForward,
          calculation.creditGenerated
        );
        return {
          studentId,
          existingFee,
          mode,
          feeType,
          sessionCount: calculation.scheduledSessions,
          baseAmount: calculation.baseAmount,
          creditBroughtForward: previousBalance.creditBroughtForward,
          creditApplied: balance.creditApplied,
          creditGenerated: calculation.creditGenerated,
          creditCarriedForward: balance.creditCarriedForward,
          amountDue: balance.amountDue,
          unsettledCredit: previousBalance.unsettledCredit,
          calculationDetails: {
            feeType,
            sessionCount: calculation.scheduledSessions,
            absenceDates: calculation.absenceDates
          },
          status: existingFee?.status || "Due"
        };
      } catch (error) {
        return {
          studentId,
          existingFee,
          mode,
          feeType,
          sessionCount: scheduledSessions,
          status: "error",
          error: error.message || String(error)
        };
      }
    });
  }

  function getPendingFeePreviewRows(rows, saveResults = {}) {
    if (!Array.isArray(rows)) throw new Error("Fee preview rows must be an array.");
    return rows.filter(row => {
      const result = saveResults[row.studentId];
      return !result || (result.status !== "saved" && result.status !== "paid");
    });
  }

  async function saveFeePreviewRows(client, rows, options = {}) {
    if (!client || typeof client.from !== "function" || typeof client.rpc !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (!Array.isArray(rows)) throw new Error("Fee preview rows must be an array.");
    const {
      classId,
      period,
      feeType,
      coachRate,
      courtRate,
      confirmExisting = false,
      confirmCreditReset = false,
      createFeeId
    } = options;
    if (typeof classId !== "string" || !classId) throw new Error("A class ID is required.");
    parsePeriod(period);
    if (typeof createFeeId !== "function") throw new Error("A fee ID generator is required.");

    const results = [];
    for (const row of rows) {
      const studentId = row?.studentId;
      if (row?.locked || row?.status === "Paid" || row?.existingFee?.status === "Paid") {
        results.push({ studentId, status: "paid" });
        continue;
      }

      try {
        if (typeof studentId !== "string" || !studentId) {
          throw new Error("Fee preview student ID is invalid.");
        }
        if (row.status === "error" || row.needsManualAmount) {
          throw new Error(row.error || "A valid fee amount is required.");
        }
        if (row.existingFee && !confirmExisting) {
          throw new Error("Confirmation is required to replace an existing unpaid fee.");
        }
        if (row.mode === "automatic" && row.unsettledCredit?.amount > 0 &&
            !confirmCreditReset) {
          throw new Error("Confirmation is required to reset an unsettled carried credit.");
        }
        const amount = requireVndAmount(row.amountDue, "Fee amount");
        const existingFee = row.existingFee || null;
        const feeId = existingFee?.id || createFeeId();
        if (typeof feeId !== "string" || !feeId) throw new Error("A fee ID is required.");
        let response;

        if (row.mode === "automatic") {
          const rowFeeType = row.feeType || feeType;
          if (!FEE_TYPES.includes(rowFeeType)) throw new Error("A supported fee type is required.");
          if (!Number.isSafeInteger(row.sessionCount) || row.sessionCount < 0) {
            throw new Error("Scheduled session count is invalid.");
          }
          if (!row.calculationDetails ||
              row.calculationDetails.feeType !== rowFeeType ||
              row.calculationDetails.sessionCount !== row.sessionCount ||
              !Array.isArray(row.calculationDetails.absenceDates)) {
            throw new Error("Automatic fee calculation details are invalid.");
          }
          const isPerSession = rowFeeType === "per_session";
          const rpcArgs = {
            p_fee_id: feeId,
            p_student_id: studentId,
            p_period: period,
            p_class_id: classId,
            p_amount: amount,
            p_status: row.status === "Overdue" ? "Overdue" : "Due",
            p_fee_type: rowFeeType,
            p_session_count: row.sessionCount,
            p_coach_rate: isPerSession ? requireVndAmount(coachRate, "Coach rate") : 0,
            p_court_rate: isPerSession ? requireVndAmount(courtRate, "Court rate") : 0,
            p_base_amount: requireVndAmount(row.baseAmount, "Base fee"),
            p_credit_brought_forward: requireVndAmount(
              row.creditBroughtForward,
              "Brought-forward credit"
            ),
            p_credit_applied: requireVndAmount(row.creditApplied, "Applied credit"),
            p_credit_generated: requireVndAmount(row.creditGenerated, "Generated credit"),
            p_credit_carried_forward: requireVndAmount(
              row.creditCarriedForward,
              "Carried-forward credit"
            ),
            p_calculation_details: row.calculationDetails,
            p_confirm_existing: Boolean(existingFee && confirmExisting),
            p_confirm_credit_reset: Boolean(
              row.unsettledCredit?.amount > 0 && confirmCreditReset
            )
          };
          response = await client.rpc("save_fee_with_credits", rpcArgs);
        } else if (row.mode === "manual") {
          const rowFeeType = row.feeType || feeType;
          if (!FEE_TYPES.includes(rowFeeType)) throw new Error("A supported fee type is required.");
          const record = {
            id: feeId,
            studentId,
            period,
            amount,
            status: row.status === "Overdue" ? "Overdue" : "Due",
            class_id: classId,
            calculation_mode: "manual",
            fee_type: rowFeeType,
            session_count: null,
            coach_rate: null,
            court_rate: null,
            base_amount: null,
            credit_brought_forward: null,
            credit_applied: 0,
            credit_generated: 0,
            credit_carried_forward: null,
            calculation_details: null
          };
          if (existingFee) {
            response = await client.from("fees")
              .update(record)
              .eq("id", existingFee.id)
              .eq("amount", existingFee.amount)
              .eq("status", existingFee.status)
              .neq("status", "Paid")
              .select("*")
              .maybeSingle();
            if (!response?.data && !response?.error) {
              throw new Error("Fee was not updated; it may already be Paid or no longer exist.");
            }
          } else {
            response = await client.from("fees")
              .insert(record)
              .select("*")
              .single();
          }
        } else {
          throw new Error("A valid calculation mode is required.");
        }

        if (response?.error) throw new Error(response.error.message || String(response.error));
        const savedFee = response?.data;
        if (!savedFee || typeof savedFee !== "object" || Array.isArray(savedFee) ||
            savedFee.id !== feeId || savedFee.studentId !== studentId ||
            savedFee.period !== period || Number(savedFee.amount) !== amount) {
          throw new Error("Supabase returned an invalid fee response.");
        }
        results.push({ studentId, status: "saved" });
      } catch (error) {
        results.push({
          studentId,
          status: "failed",
          error: error.message || String(error)
        });
      }
    }
    return results;
  }

  function filterFees(fees, filters) {
    if (!Array.isArray(fees)) throw new Error("Fee records must be an array.");
    const { period = "", classId = "", status = "" } = filters || {};
    if (status !== "" && status !== "paid" && status !== "unpaid") {
      throw new Error("The selected fee status filter is invalid.");
    }
    return fees.filter(fee =>
      (!period || fee.period === period) &&
      (!classId || String(fee.class_id || "") === String(classId)) &&
      (!status || (status === "paid" ? fee.status === "Paid" : fee.status !== "Paid"))
    );
  }

  function summarizeFeeTotals(fees, filters) {
    const matchingFees = filterFees(fees, filters);
    const feeIds = new Set();
    const periods = new Set();
    const totals = { total: 0, paid: 0, unpaid: 0 };
    for (const fee of matchingFees) {
      if (typeof fee.id !== "string" || !fee.id) {
        throw new Error("Fee records must have valid IDs before totals can be calculated.");
      }
      if (feeIds.has(fee.id)) throw new Error(`Duplicate fee record ID: ${fee.id}.`);
      feeIds.add(fee.id);
      const periodKey = JSON.stringify([fee.studentId, fee.period]);
      if (periods.has(periodKey)) {
        throw new Error(`Duplicate fee record for student ${fee.studentId}, period ${fee.period}.`);
      }
      periods.add(periodKey);

      const amount = Number(fee.amount);
      if (!Number.isFinite(amount) || amount < 0) {
        throw new Error(`Fee record ${fee.id} has an invalid amount.`);
      }
      totals.total += amount;
      if (fee.status === "Paid") totals.paid += amount;
      else if (fee.status === "Due" || fee.status === "Overdue") totals.unpaid += amount;
      else throw new Error(`Fee record ${fee.id} has an unsupported status.`);
    }
    if (![totals.total, totals.paid, totals.unpaid].every(Number.isFinite)) {
      throw new Error("Fee totals exceed the supported numeric range.");
    }
    return totals;
  }

  async function confirmFeePayment(client, fee, confirmPayment) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (!fee || typeof fee.id !== "string" || !fee.id) {
      throw new Error("A valid fee record is required.");
    }
    if (fee.status === "Paid") return { status: "already-paid" };
    if (fee.status !== "Due" && fee.status !== "Overdue") {
      throw new Error("Only Due or Overdue fees can be marked Paid.");
    }
    if (typeof confirmPayment !== "function") {
      throw new Error("A payment confirmation callback is required.");
    }
    if (!confirmPayment()) return { status: "cancelled" };

    const response = await client.from("fees")
      .update({ status: "Paid" })
      .eq("id", fee.id)
      .in("status", ["Due", "Overdue"])
      .select("id,status")
      .maybeSingle();
    if (response?.error) {
      throw new Error(response.error.message || String(response.error));
    }
    if (!response?.data || response.data.id !== fee.id || response.data.status !== "Paid") {
      throw new Error("Fee status could not be updated; it may already be Paid.");
    }
    return { status: "paid" };
  }

  function getFeeMutationBlockers(fees, settlements, fee) {
    if (!Array.isArray(fees) || !Array.isArray(settlements)) {
      throw new Error("Complete fee and credit-settlement records are required.");
    }
    if (!fee || typeof fee.studentId !== "string" || !fee.studentId ||
        typeof fee.period !== "string" || !PERIOD_PATTERN.test(fee.period)) {
      throw new Error("A valid fee record is required.");
    }
    const blockers = [];
    const laterFees = fees.filter(candidate =>
      candidate.id !== fee.id &&
      candidate.studentId === fee.studentId &&
      typeof candidate.period === "string" &&
      candidate.period > fee.period
    );
    if (fee.calculation_mode === "automatic" && laterFees.length > 0) {
      blockers.push("A later fee exists for this student; changing this Automatic fee could affect its carried credit.");
    } else if (fee.calculation_mode !== "automatic" &&
        laterFees.some(candidate => candidate.calculation_mode === "automatic")) {
      blockers.push("A later Automatic fee could depend on this fee period's credit history.");
    }

    const carriedForward = Number(fee.credit_carried_forward);
    if (fee.calculation_mode === "automatic" &&
        Number.isFinite(carriedForward) && carriedForward > 0) {
      blockers.push("This Automatic fee has an unsettled carried credit.");
    }

    if (settlements.some(settlement =>
      settlement.student_id === fee.studentId &&
      (settlement.source_period === fee.period ||
        settlement.settlement_period === fee.period)
    )) {
      blockers.push("This fee period has a recorded credit settlement.");
    }
    return blockers;
  }

  function applyFeeMutationGuards(query, fee) {
    const fields = [
      ["studentId", fee.studentId],
      ["period", fee.period],
      ["class_id", fee.class_id],
      ["fee_type", fee.fee_type],
      ["session_count", fee.session_count],
      ["coach_rate", fee.coach_rate],
      ["court_rate", fee.court_rate],
      ["base_amount", fee.base_amount],
      ["credit_brought_forward", fee.credit_brought_forward],
      ["credit_applied", fee.credit_applied],
      ["credit_generated", fee.credit_generated],
      ["credit_carried_forward", fee.credit_carried_forward]
    ];
    return fields.reduce((current, [column, value]) =>
      value === null || value === undefined
        ? current.is(column, null)
        : current.eq(column, value), query);
  }

  async function updateFeeRecord(client, fee, changes) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (!fee || typeof fee.id !== "string" || !fee.id) {
      throw new Error("A valid fee record is required.");
    }
    if (!changes || typeof changes !== "object") throw new Error("Fee changes are required.");
    const amount = requireVndAmount(changes.amount, "Fee amount");
    if (!["Due", "Overdue", "Paid"].includes(changes.status)) {
      throw new Error("A valid fee status is required.");
    }

    const update = { amount, status: changes.status };
    if (changes.calculation_mode !== undefined) {
      if (changes.calculation_mode !== "automatic" && changes.calculation_mode !== "manual") {
        throw new Error("A valid calculation mode is required.");
      }
      update.calculation_mode = changes.calculation_mode;
    }
    if (changes.clearAutomaticDetails === true) {
      if (update.calculation_mode !== "manual") {
        throw new Error("Automatic details can only be cleared when switching to Manual.");
      }
      Object.assign(update, {
        session_count: null,
        coach_rate: null,
        court_rate: null,
        base_amount: null,
        credit_brought_forward: null,
        credit_applied: null,
        credit_generated: null,
        credit_carried_forward: null,
        calculation_details: null
      });
    }

    let query = client.from("fees")
      .update(update)
      .eq("id", fee.id)
      .eq("amount", fee.amount)
      .eq("status", fee.status);
    query = fee.calculation_mode === undefined || fee.calculation_mode === null
      ? query.is("calculation_mode", null)
      : query.eq("calculation_mode", fee.calculation_mode);
    query = applyFeeMutationGuards(query, fee);
    const response = await query.select("*").maybeSingle();
    if (response?.error) throw new Error(response.error.message || String(response.error));
    if (!response?.data || response.data.id !== fee.id ||
        Number(response.data.amount) !== amount || response.data.status !== changes.status) {
      throw new Error("Fee was not updated; it may have changed or been deleted.");
    }
    return response.data;
  }

  async function deleteFeeRecord(client, fee) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (!fee || typeof fee.id !== "string" || !fee.id) {
      throw new Error("A valid fee record is required.");
    }
    let query = client.from("fees")
      .delete()
      .eq("id", fee.id)
      .eq("amount", fee.amount)
      .eq("status", fee.status);
    query = fee.calculation_mode === undefined || fee.calculation_mode === null
      ? query.is("calculation_mode", null)
      : query.eq("calculation_mode", fee.calculation_mode);
    query = applyFeeMutationGuards(query, fee);
    const response = await query.select("id").maybeSingle();
    if (response?.error) throw new Error(response.error.message || String(response.error));
    if (!response?.data || response.data.id !== fee.id) {
      throw new Error("Fee was not deleted; it may have changed or already been deleted.");
    }
    return response.data;
  }

  async function fetchClassFeePolicies(client, pageSize = 1000) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    return fetchExactPages((from, to) => client
      .from("class_fee_policies")
      .select("class_id,fee_type", { count: "exact" })
      .order("class_id", { ascending: true })
      .range(from, to), pageSize, "class_fee_policies");
  }

  async function fetchFeeCreditSettlements(client, studentId, period, pageSize = 1000) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (typeof studentId !== "string" || !studentId) {
      throw new Error("A valid student ID is required.");
    }
    parsePeriod(period);
    return fetchExactPages((from, to) => client
      .from("fee_credit_settlements")
      .select("id,student_id,source_period,settlement_period,amount", { count: "exact" })
      .eq("student_id", studentId)
      .or(`source_period.eq.${period},settlement_period.eq.${period}`)
      .order("id", { ascending: true })
      .range(from, to), pageSize, "fee_credit_settlements");
  }

  async function fetchFeeRecords(client, pageSize = 1000, fromPeriod = "") {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (fromPeriod) parsePeriod(fromPeriod);
    return fetchExactPages((from, to) => {
      let query = client
        .from("fees")
        .select("*", { count: "exact" });
      if (fromPeriod) query = query.gte("period", fromPeriod);
      return query
        .order("id", { ascending: true })
        .range(from, to);
    }, pageSize, "fees");
  }

  async function fetchClassSchedules(client, classId, pageSize = 1000) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (typeof classId !== "string" || !classId) {
      throw new Error("A valid class ID is required.");
    }
    return fetchExactPages((from, to) => client
      .from("class_schedules")
      .select("id,class_id,weekday,start_time,duration_minutes", { count: "exact" })
      .eq("class_id", classId)
      .order("weekday", { ascending: true })
      .order("id", { ascending: true })
      .range(from, to), pageSize, "class_schedules");
  }

  async function fetchClassStudentIds(client, classId, pageSize = 1000) {
    if (!client || typeof client.from !== "function") {
      throw new Error("A signed-in Supabase client is required.");
    }
    if (typeof classId !== "string" || !classId) {
      throw new Error("A valid class ID is required.");
    }
    const students = await fetchExactPages((from, to) => client
      .from("students")
      .select("id,classId,learningStatus", { count: "exact" })
      .eq("classId", classId)
      .eq("learningStatus", "Active")
      .order("id", { ascending: true })
      .range(from, to), pageSize, "students");
    for (const student of students) {
      if (!student || typeof student.id !== "string" ||
          student.classId !== classId || student.learningStatus !== "Active") {
        throw new Error("students: Supabase returned an invalid class roster.");
      }
    }
    return students.map(student => student.id);
  }

  async function fetchExactPages(createQuery, pageSize, tableName) {
    if (!Number.isSafeInteger(pageSize) || pageSize < 1) {
      throw new Error(`${tableName}: Page size must be a positive safe integer.`);
    }
    const records = [];
    let expectedCount;
    while (expectedCount === undefined || records.length < expectedCount) {
      const offset = records.length;
      const result = await createQuery(offset, offset + pageSize - 1);
      const { data, error, count } = result || {};
      if (error) throw new Error(`${tableName}: ${error.message || String(error)}`);
      if (!Array.isArray(data)) throw new Error(`${tableName}: Supabase returned an unexpected response.`);
      if (!Number.isSafeInteger(count) || count < 0) {
        throw new Error(`${tableName}: Supabase did not return an exact row count.`);
      }
      if (expectedCount !== undefined && count !== expectedCount) {
        throw new Error(`${tableName}: The row count changed while records were being read.`);
      }
      expectedCount = count;
      if (records.length + data.length > expectedCount) {
        throw new Error(`${tableName}: Supabase returned more records than its exact row count.`);
      }
      if (data.length === 0 && records.length < expectedCount) {
        throw new Error(`${tableName}: Supabase returned an incomplete page.`);
      }
      records.push(...data);
    }
    if (records.length !== expectedCount) {
      throw new Error(`${tableName}: The records do not match the exact row count.`);
    }
    return records;
  }

  function validateCreditChain(fees, studentId, targetPeriod) {
    parsePeriod(targetPeriod);
    if (!Array.isArray(fees)) throw new Error("Fee records must be an array.");

    const previousPeriod = getPreviousPeriod(targetPeriod);
    const previousFee = fees.find(fee =>
      fee.studentId === studentId && fee.period === previousPeriod
    );

    if (previousFee && previousFee.calculation_mode === "automatic") {
      const values = {};
      for (const field of CREDIT_FIELDS) values[field] = requireVndAmount(previousFee[field], field);
      const balance = calculatePeriodBalance(
        values.base_amount,
        values.credit_brought_forward,
        values.credit_generated
      );
      if (values.credit_applied !== balance.creditApplied ||
          values.credit_carried_forward !== balance.creditCarriedForward) {
        throw new Error(`The saved fee balance is inconsistent for ${previousFee.period}.`);
      }
      requireVndAmount(previousFee.amount, "Fee amount");
      return {
        creditBroughtForward: values.credit_carried_forward,
        previousFeeId: previousFee.id,
        unsettledCredit: null
      };
    }

    const lastAuto = fees
      .filter(fee =>
        fee.studentId === studentId &&
        fee.period < targetPeriod &&
        fee.calculation_mode === "automatic"
      )
      .slice()
      .sort((left, right) => right.period.localeCompare(left.period))[0];

    const unsettledAmount = lastAuto ? Number(lastAuto.credit_carried_forward || 0) : 0;
    return {
      creditBroughtForward: 0,
      previousFeeId: null,
      unsettledCredit: unsettledAmount > 0
        ? { period: lastAuto.period, amount: unsettledAmount }
        : null
    };
  }

  return {
    calculateMonthlyFee,
    calculatePeriodBalance,
    buildFeePreviews,
    countScheduledSessions,
    FEE_TYPES,
    getPendingFeePreviewRows,
    fetchClassFeePolicies,
    fetchFeeCreditSettlements,
    fetchFeeRecords,
    findLatestAutomaticRates,
    fetchClassSchedules,
    fetchClassStudentIds,
    filterFees,
    getPreviousPeriod,
    confirmFeePayment,
    deleteFeeRecord,
    getFeeMutationBlockers,
    saveFeePreviewRows,
    summarizeFeeTotals,
    updateFeeRecord,
    validateCreditChain
  };
});
