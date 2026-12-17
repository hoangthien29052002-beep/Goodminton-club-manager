const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateMonthlyFee,
  calculatePeriodBalance,
  buildFeePreviews,
  countScheduledSessions,
  confirmFeePayment,
  deleteFeeRecord,
  fetchClassFeePolicies,
  fetchFeeRecords,
  fetchClassSchedules,
  fetchClassStudentIds,
  fetchFeeCreditSettlements,
  filterFees,
  FEE_TYPES,
  findLatestAutomaticRates,
  getPendingFeePreviewRows,
  getFeeMutationBlockers,
  getPreviousPeriod,
  saveFeePreviewRows,
  summarizeFeeTotals,
  updateFeeRecord,
  validateCreditChain
} = require("../fees-utils.js");

function schedulesFor(weekdays) {
  return weekdays.map(weekday => ({ class_id: "c1", weekday }));
}

function createFeeClient(rows, options = {}) {
  const requestedRanges = [];
  return {
    requestedRanges,
    from(tableName) {
      return {
        select(columns, selectOptions) {
          const filters = [];
          const query = {
            eq(column, value) {
              filters.push([column, value, "eq"]);
              return query;
            },
            gte(column, value) {
              filters.push([column, value, "gte"]);
              return query;
            },
            order(column, orderOptions) {
              query.orderColumn = column;
              query.ascending = orderOptions.ascending;
              return query;
            },
            async range(from, to) {
              const matchingRows = rows.filter(row =>
                filters.every(([column, value, operator]) =>
                  operator === "gte" ? row[column] >= value : row[column] === value
                )
              );
              requestedRanges.push({
                tableName,
                columns,
                count: selectOptions.count,
                column: query.orderColumn,
                ascending: query.ascending,
                filters,
                from,
                to
              });
              if (options.error) return { data: null, error: options.error, count: null };
              if (options.networkError) throw new Error("Failed to fetch");
              if (options.incomplete && from > 0) return { data: [], error: null, count: matchingRows.length };
              return {
                data: matchingRows.slice(from, to + 1),
                error: null,
                count: options.invalidCount ? null : matchingRows.length
              };
            }
          };
          return query;
        }
      };
    }
  };
}

function createFeeSaveClient(options = {}) {
  const calls = { rpc: [], insert: [], update: [] };
  return {
    calls,
    async rpc(name, args) {
      calls.rpc.push({ name, args });
      if (options.rpcBehavior) return options.rpcBehavior(name, args, calls.rpc.length);
      return {
        data: {
          id: args.p_fee_id,
          studentId: args.p_student_id,
          period: args.p_period,
          amount: args.p_amount
        },
        error: null
      };
    },
    from(tableName) {
      assert.equal(tableName, "fees");
      return {
        insert(record) {
          calls.insert.push(record);
          return {
            select() {
              return {
                async single() {
                  if (options.insertBehavior) return options.insertBehavior(record, calls.insert.length);
                  return { data: record, error: null };
                }
              };
            }
          };
        },
        update(record) {
          calls.update.push({ record, filters: [] });
          const call = calls.update[calls.update.length - 1];
          const query = {
            eq(column, value) {
              call.filters.push(["eq", column, value]);
              return query;
            },
            neq(column, value) {
              call.filters.push(["neq", column, value]);
              return query;
            },
            in(column, values) {
              call.filters.push(["in", column, values]);
              return query;
            },
            is(column, value) {
              call.filters.push(["is", column, value]);
              return query;
            },
            select() {
              return query;
            },
            async maybeSingle() {
              if (options.updateBehavior) return options.updateBehavior(record, call);
              return { data: record, error: null };
            }
          };
          return query;
        },
        delete() {
          calls.delete = calls.delete || [];
          const call = { filters: [] };
          calls.delete.push(call);
          const query = {
            eq(column, value) {
              call.filters.push(["eq", column, value]);
              return query;
            },
            is(column, value) {
              call.filters.push(["is", column, value]);
              return query;
            },
            select() {
              return query;
            },
            async maybeSingle() {
              if (options.deleteBehavior) return options.deleteBehavior(call);
              const id = call.filters.find(filter => filter[1] === "id")?.[2];
              return { data: { id }, error: null };
            }
          };
          return query;
        }
      };
    }
  };
}

function automaticPreviewRow(overrides = {}) {
  return {
    studentId: "s1",
    mode: "automatic",
    feeType: "monthly_fixed",
    sessionCount: 4,
    baseAmount: 120000,
    creditBroughtForward: 0,
    creditApplied: 0,
    creditGenerated: 0,
    creditCarriedForward: 0,
    amountDue: 120000,
    status: "Due",
    calculationDetails: {
      feeType: "monthly_fixed",
      sessionCount: 4,
      absenceDates: []
    },
    ...overrides
  };
}

const feeSaveOptions = overrides => ({
  classId: "c1",
  period: "2026-03",
  feeType: "monthly_fixed",
  coachRate: "",
  courtRate: "",
  createFeeId: () => "fee-new",
  ...overrides
});

test("counts scheduled weekdays over 28, 29, 30, and 31 day months", () => {
  assert.equal(countScheduledSessions(schedulesFor([1]), "c1", "2026-02"), 4);
  assert.equal(countScheduledSessions(schedulesFor([1]), "c1", "2024-02"), 4);
  assert.equal(countScheduledSessions(schedulesFor([1, 3]), "c1", "2026-04"), 9);
  assert.equal(countScheduledSessions(schedulesFor([1, 3]), "c1", "2026-03"), 9);
  assert.equal(countScheduledSessions(schedulesFor([1]), "c1", "0001-01"), 5);
  assert.throws(
    () => countScheduledSessions(schedulesFor([1, 1]), "c1", "2026-03"),
    /more than one schedule/
  );
});

test("monthly fixed fees never generate absence refunds", () => {
  const result = calculateMonthlyFee({
    classId: "c1",
    studentId: "s1",
    period: "2026-02",
    schedules: schedulesFor([1]),
    schedulesComplete: true,
    feeType: "monthly_fixed",
    monthlyAmount: 100002,
    attendance: [
      { classId: "c1", studentId: "s1", date: "2026-02-02", status: "Absent" }
    ]
  });
  assert.equal(result.scheduledSessions, 4);
  assert.deepEqual(result.absenceDates, []);
  assert.equal(result.baseAmount, 100002);
  assert.equal(result.creditGenerated, 0);
  assert.equal(result.refundAmount, 0);
});

test("monthly fixed fees work without attendance data or scheduled sessions", () => {
  const result = calculateMonthlyFee({
    classId: "c1",
    studentId: "s1",
    period: "2026-02",
    schedules: [],
    schedulesComplete: true,
    feeType: "monthly_fixed",
    monthlyAmount: 500000
  });
  assert.equal(result.scheduledSessions, 0);
  assert.equal(result.refundAmount, 0);
});

test("per-session fees count schedules and refund only coach cost for absences", () => {
  const input = {
    classId: "c1",
    studentId: "s1",
    period: "2026-03",
    schedules: schedulesFor([1, 3]),
    schedulesComplete: true,
    attendance: [
      { classId: "c1", studentId: "s1", date: "2026-03-02", status: "Absent" },
      { classId: "c1", studentId: "s1", date: "2026-03-04", status: "Absent" }
    ],
    coachRate: 30000,
    courtRate: 10000,
    feeType: "per_session",
    attendanceComplete: true
  };
  const result = calculateMonthlyFee(input);
  assert.equal(result.scheduledSessions, 9);
  assert.equal(result.baseAmount, 360000);
  assert.equal(result.refundAmount, 60000);
  assert.equal(result.creditGenerated, 60000);
  assert.deepEqual(result.absenceDates, ["2026-03-02", "2026-03-04"]);
});

test("rejects unsupported historical package calculations and invalid per-session prices", () => {
  const input = {
    classId: "c1",
    studentId: "s1",
    period: "2026-03",
    schedules: schedulesFor([1]),
    schedulesComplete: true,
    attendance: [],
    attendanceComplete: true,
    feeType: "package",
    coachRate: -1,
    courtRate: 10000
  };
  assert.throws(() => calculateMonthlyFee(input), /fee type is not supported/);
  assert.throws(
    () => calculateMonthlyFee({ ...input, feeType: "per_session" }),
    /Coach rate/
  );
  assert.throws(() => calculateMonthlyFee({
    ...input,
    feeType: "per_session",
    coachRate: 30000,
    courtRate: 10000,
    attendance: [{ classId: "c1", studentId: "s1", date: "2026-03-03", status: "Absent" }]
  }), /no scheduled class/);
});

test("refuses per-session calculations when schedule or attendance reads are incomplete", () => {
  const input = {
    classId: "c1",
    studentId: "s1",
    period: "2026-03",
    schedules: schedulesFor([1]),
    attendance: [],
    feeType: "per_session",
    coachRate: 30000,
    courtRate: 10000
  };
  assert.throws(
    () => calculateMonthlyFee({ ...input, schedulesComplete: true }),
    /Attendance data must be confirmed complete/
  );
  assert.throws(
    () => calculateMonthlyFee({
      ...input,
      schedulesComplete: false,
      attendanceComplete: true
    }),
    /Class schedules must be confirmed complete/
  );
});

test("exposes only the two class fee types", () => {
  assert.deepEqual(FEE_TYPES, ["monthly_fixed", "per_session"]);
});

test("suggests the latest prior Automatic monthly-fixed amount only", () => {
  const suggestion = findLatestAutomaticRates([
    {
      class_id: "c1", period: "2026-01", calculation_mode: "automatic",
      fee_type: "monthly_fixed", base_amount: 180000
    },
    {
      class_id: "c1", period: "2026-03", calculation_mode: "automatic",
      fee_type: "monthly_fixed", base_amount: 220000
    },
    {
      class_id: "c1", period: "2026-03", calculation_mode: "manual",
      fee_type: "monthly_fixed", base_amount: 300000
    },
    {
      class_id: "c1", period: "2026-05", calculation_mode: "automatic",
      fee_type: "monthly_fixed", base_amount: 400000
    },
    {
      class_id: "c2", period: "2026-03", calculation_mode: "automatic",
      fee_type: "monthly_fixed", base_amount: 500000
    }
  ], "c1", "monthly_fixed", "2026-04");

  assert.deepEqual(suggestion, {
    status: "suggested",
    period: "2026-03",
    monthlyAmount: 220000
  });
});

test("suggests the nearest older per-session rates when the immediate prior month is empty", () => {
  const suggestion = findLatestAutomaticRates([
    {
      class_id: "c1", period: "2026-01", calculation_mode: "automatic",
      fee_type: "per_session", coach_rate: 30000, court_rate: 15000
    },
    {
      class_id: "c1", period: "2026-05", calculation_mode: "automatic",
      fee_type: "per_session", coach_rate: 50000, court_rate: 25000
    },
    {
      class_id: "c1", period: "2025-12", calculation_mode: "manual",
      fee_type: "per_session", coach_rate: 20000, court_rate: 10000
    }
  ], "c1", "per_session", "2026-03");

  assert.deepEqual(suggestion, {
    status: "suggested",
    period: "2026-01",
    coachRate: 30000,
    courtRate: 15000
  });
});

test("does not suggest manual-only, missing, or conflicting class rates", () => {
  const manualOnly = [{
    class_id: "c1", period: "2026-02", calculation_mode: "manual",
    fee_type: "monthly_fixed", base_amount: 100000
  }];
  assert.deepEqual(
    findLatestAutomaticRates(manualOnly, "c1", "monthly_fixed", "2026-03"),
    { status: "none" }
  );
  assert.deepEqual(
    findLatestAutomaticRates([], "c1", "monthly_fixed", "2026-03"),
    { status: "none" }
  );

  const conflicting = [
    {
      class_id: "c1", period: "2026-02", calculation_mode: "automatic",
      fee_type: "monthly_fixed", base_amount: 100000
    },
    {
      class_id: "c1", period: "2026-02", calculation_mode: "automatic",
      fee_type: "monthly_fixed", base_amount: 120000
    }
  ];
  assert.deepEqual(
    findLatestAutomaticRates(conflicting, "c1", "monthly_fixed", "2026-03"),
    { status: "ambiguous", period: "2026-02" }
  );
});

test("calculates carry-forward credit without applying current-month refunds", () => {
  assert.deepEqual(calculatePeriodBalance(300000, 400000, 50000), {
    amountDue: 0,
    creditApplied: 300000,
    creditCarriedForward: 150000
  });
  assert.deepEqual(calculatePeriodBalance(300000, 100000, 50000), {
    amountDue: 200000,
    creditApplied: 100000,
    creditCarriedForward: 50000
  });
  assert.deepEqual(calculatePeriodBalance(300000, 0, 40000), {
    amountDue: 300000,
    creditApplied: 0,
    creditCarriedForward: 40000
  });
  assert.throws(() => calculatePeriodBalance(300000, null, 0), /required/);
});

test("carries generated credit over multiple months and recalculation is idempotent", () => {
  const firstCalculation = calculatePeriodBalance(300000, 0, 400000);
  const secondCalculation = calculatePeriodBalance(
    300000,
    firstCalculation.creditCarriedForward,
    0
  );
  const thirdCalculation = calculatePeriodBalance(
    300000,
    secondCalculation.creditCarriedForward,
    0
  );
  assert.deepEqual(firstCalculation, calculatePeriodBalance(300000, 0, 400000));
  assert.deepEqual(firstCalculation, {
    amountDue: 300000,
    creditApplied: 0,
    creditCarriedForward: 400000
  });
  assert.deepEqual(secondCalculation, {
    amountDue: 0,
    creditApplied: 300000,
    creditCarriedForward: 100000
  });
  assert.deepEqual(thirdCalculation, {
    amountDue: 200000,
    creditApplied: 100000,
    creditCarriedForward: 0
  });
});

test("builds whole-class automatic previews, applies prior credit, and locks Paid fees", () => {
  const previews = buildFeePreviews({
    classId: "c1",
    calculationMode: "automatic",
    feeType: "monthly_fixed",
    monthlyAmount: 250000,
    period: "2026-03",
    schedules: schedulesFor([1]),
    schedulesComplete: true,
    feeRecords: [
      {
        id: "previous",
        studentId: "s1",
        period: "2026-02",
        calculation_mode: "automatic",
        base_amount: 300000,
        credit_brought_forward: 0,
        credit_applied: 0,
        credit_generated: 100000,
        credit_carried_forward: 100000,
        amount: 300000
      },
      {
        id: "paid",
        studentId: "s2",
        period: "2026-03",
        calculation_mode: "manual",
        status: "Paid",
        amount: 200000
      }
    ],
    studentIds: ["s1", "s2", "s3"]
  });

  assert.equal(previews.length, 3);
  assert.equal(previews[0].creditBroughtForward, 100000);
  assert.equal(previews[0].amountDue, 150000);
  assert.equal(previews[1].locked, true);
  assert.equal(previews[1].amountDue, 200000);
  assert.equal(previews[2].amountDue, 250000);
});

test("builds per-session and manual previews without deducting credit in Manual", () => {
  const common = {
    classId: "c1",
    period: "2026-03",
    schedules: schedulesFor([1, 3]),
    schedulesComplete: true,
    feeRecords: [
      {
        id: "previous",
        studentId: "s1",
        period: "2026-02",
        calculation_mode: "automatic",
        base_amount: 0,
        credit_brought_forward: 0,
        credit_applied: 0,
        credit_generated: 50000,
        credit_carried_forward: 50000,
        amount: 0
      }
    ],
    studentIds: ["s1"]
  };
  const automatic = buildFeePreviews({
    ...common,
    calculationMode: "automatic",
    feeType: "per_session",
    coachRate: 30000,
    courtRate: 10000,
    attendanceComplete: true,
    attendance: [
      { classId: "c1", studentId: "s1", date: "2026-03-02", status: "Absent" }
    ]
  })[0];
  assert.equal(automatic.sessionCount, 9);
  assert.equal(automatic.baseAmount, 360000);
  assert.equal(automatic.creditApplied, 50000);
  assert.equal(automatic.creditGenerated, 30000);
  assert.equal(automatic.amountDue, 310000);
  assert.equal(automatic.creditCarriedForward, 30000);

  const manual = buildFeePreviews({
    ...common,
    calculationMode: "manual",
    feeType: "per_session",
    manualAmounts: { s1: 275000 }
  })[0];
  assert.equal(manual.mode, "manual");
  assert.equal(manual.amountDue, 275000);
  assert.equal(manual.creditApplied, 0);
  assert.equal(manual.creditBroughtForward, null);
});

test("previews only the selected student's manual override without applying credits", () => {
  const previews = buildFeePreviews({
    classId: "c1",
    calculationMode: "automatic",
    feeType: "monthly_fixed",
    monthlyAmount: 250000,
    period: "2026-03",
    schedules: schedulesFor([1]),
    schedulesComplete: true,
    feeRecords: [{
      id: "previous",
      studentId: "s2",
      period: "2026-02",
      calculation_mode: "automatic",
      base_amount: 300000,
      credit_brought_forward: 0,
      credit_applied: 0,
      credit_generated: 100000,
      credit_carried_forward: 100000,
      amount: 300000
    }],
    studentIds: ["s2"],
    modeOverrides: { s2: "manual" },
    manualAmounts: { s2: 125000 }
  });

  assert.equal(previews.length, 1);
  assert.equal(previews[0].studentId, "s2");
  assert.equal(previews[0].mode, "manual");
  assert.equal(previews[0].amountDue, 125000);
  assert.equal(previews[0].creditApplied, 0);
  assert.equal(previews[0].creditBroughtForward, null);
});

test("manual previews accept zero and whole-class amounts without calculating sessions", () => {
  const singleStudent = buildFeePreviews({
    classId: "c1",
    calculationMode: "manual",
    feeType: "per_session",
    period: "2026-03",
    schedules: null,
    schedulesComplete: false,
    feeRecords: [],
    studentIds: ["s1"],
    manualAmounts: { s1: "0" }
  })[0];
  assert.equal(singleStudent.amountDue, 0);
  assert.equal(singleStudent.sessionCount, null);
  assert.equal(singleStudent.baseAmount, null);
  assert.equal(singleStudent.creditGenerated, 0);

  const wholeClass = buildFeePreviews({
    classId: "c1",
    calculationMode: "manual",
    feeType: "per_session",
    period: "2026-03",
    schedules: null,
    schedulesComplete: false,
    feeRecords: [],
    studentIds: ["s1", "s2"],
    manualAmounts: { s1: "125000", s2: "125000" }
  });
  assert.deepEqual(wholeClass.map(row => row.amountDue), [125000, 125000]);
  assert.deepEqual(wholeClass.map(row => row.sessionCount), [null, null]);
});

test("manual previews reject negative and fractional final amounts", () => {
  for (const amount of [-1, 99.5]) {
    const preview = buildFeePreviews({
      classId: "c1",
      calculationMode: "manual",
      feeType: "monthly_fixed",
      period: "2026-03",
      schedules: null,
      schedulesComplete: false,
      feeRecords: [],
      studentIds: ["s1"],
      manualAmounts: { s1: amount }
    })[0];
    assert.equal(preview.status, "error");
    assert.match(preview.error, /Manual fee amount/);
    assert.equal(preview.sessionCount, null);
  }
});

test("saves monthly Automatic previews through the complete 18-argument RPC", async () => {
  const client = createFeeSaveClient();
  const result = await saveFeePreviewRows(
    client,
    [automaticPreviewRow()],
    feeSaveOptions()
  );

  assert.deepEqual(result, [{ studentId: "s1", status: "saved" }]);
  assert.equal(client.calls.rpc.length, 1);
  assert.equal(client.calls.rpc[0].name, "save_fee_with_credits");
  assert.deepEqual(Object.keys(client.calls.rpc[0].args), [
    "p_fee_id", "p_student_id", "p_period", "p_class_id", "p_amount", "p_status",
    "p_fee_type", "p_session_count", "p_coach_rate", "p_court_rate", "p_base_amount",
    "p_credit_brought_forward", "p_credit_applied", "p_credit_generated",
    "p_credit_carried_forward", "p_calculation_details", "p_confirm_existing",
    "p_confirm_credit_reset"
  ]);
  assert.equal(client.calls.rpc[0].args.p_coach_rate, 0);
  assert.equal(client.calls.rpc[0].args.p_court_rate, 0);
});

test("Automatic replacement and unsettled-credit resets require explicit confirmations", async () => {
  const existingFee = { id: "fee-current", amount: 120000, status: "Due" };
  const row = automaticPreviewRow({
    existingFee,
    unsettledCredit: { period: "2025-12", amount: 30000 }
  });
  const client = createFeeSaveClient();
  const denied = await saveFeePreviewRows(client, [row], feeSaveOptions());
  assert.equal(denied[0].status, "failed");
  assert.equal(client.calls.rpc.length, 0);

  const saved = await saveFeePreviewRows(client, [row], feeSaveOptions({
    confirmExisting: true,
    confirmCreditReset: true
  }));
  assert.deepEqual(saved, [{ studentId: "s1", status: "saved" }]);
  const args = client.calls.rpc[0].args;
  assert.equal(args.p_fee_id, "fee-current");
  assert.equal(args.p_confirm_existing, true);
  assert.equal(args.p_confirm_credit_reset, true);
});

test("saves per-session Automatic previews with carried credit and absence refund", async () => {
  const previousFee = {
    id: "fee-feb",
    studentId: "s1",
    period: "2026-02",
    amount: 270000,
    status: "Due",
    class_id: "c1",
    calculation_mode: "automatic",
    fee_type: "per_session",
    session_count: 8,
    coach_rate: 20000,
    court_rate: 10000,
    base_amount: 240000,
    credit_brought_forward: 0,
    credit_applied: 0,
    credit_generated: 40000,
    credit_carried_forward: 40000
  };
  const preview = buildFeePreviews({
    attendance: [{ classId: "c1", studentId: "s1", date: "2026-03-02", status: "Absent" }],
    attendanceComplete: true,
    classId: "c1",
    calculationMode: "automatic",
    coachRate: 20000,
    courtRate: 10000,
    feeRecords: [previousFee],
    feeType: "per_session",
    period: "2026-03",
    schedules: schedulesFor([1, 3]),
    schedulesComplete: true,
    studentIds: ["s1"]
  });
  const client = createFeeSaveClient();
  const result = await saveFeePreviewRows(client, preview, feeSaveOptions({
    feeType: "per_session",
    coachRate: 20000,
    courtRate: 10000
  }));
  const args = client.calls.rpc[0].args;

  assert.deepEqual(result, [{ studentId: "s1", status: "saved" }]);
  assert.equal(args.p_base_amount, 270000);
  assert.equal(args.p_credit_brought_forward, 40000);
  assert.equal(args.p_credit_applied, 40000);
  assert.equal(args.p_credit_generated, 20000);
  assert.equal(args.p_credit_carried_forward, 20000);
  assert.deepEqual(args.p_calculation_details.absenceDates, ["2026-03-02"]);
});

test("saves mixed class previews with each student's selected mode", async () => {
  const client = createFeeSaveClient();
  const manualRow = {
    studentId: "s2",
    mode: "manual",
    feeType: "per_session",
    amountDue: 85000,
    status: "Due"
  };
  const result = await saveFeePreviewRows(
    client,
    [automaticPreviewRow({
      feeType: "per_session",
      calculationDetails: {
        feeType: "per_session",
        sessionCount: 4,
        absenceDates: []
      }
    }), manualRow],
    feeSaveOptions({ feeType: "per_session", coachRate: 20000, courtRate: 10000 })
  );

  assert.deepEqual(result, [
    { studentId: "s1", status: "saved" },
    { studentId: "s2", status: "saved" }
  ]);
  assert.equal(client.calls.rpc.length, 1);
  assert.equal(client.calls.insert.length, 1);
  assert.equal(client.calls.insert[0].amount, 85000);
  assert.equal(client.calls.insert[0].calculation_mode, "manual");
  assert.equal(client.calls.insert[0].credit_applied, 0);
  assert.equal(client.calls.insert[0].session_count, null);
});

test("Manual overwrite requires confirmation and protects Paid rows", async () => {
  const existingFee = { id: "fee-existing", amount: 125000, status: "Due" };
  const row = {
    studentId: "s1",
    mode: "manual",
    feeType: "monthly_fixed",
    amountDue: 125000,
    status: "Due",
    existingFee
  };
  const client = createFeeSaveClient();
  const denied = await saveFeePreviewRows(client, [row], feeSaveOptions());
  assert.equal(denied[0].status, "failed");
  assert.equal(client.calls.update.length, 0);

  const saved = await saveFeePreviewRows(client, [row], feeSaveOptions({
    confirmExisting: true,
    createFeeId: () => "unused"
  }));
  assert.equal(saved[0].status, "saved");
  assert.equal(client.calls.update[0].filters.some(
    filter => filter[0] === "neq" && filter[1] === "status" && filter[2] === "Paid"
  ), true);
  assert.equal(client.calls.update[0].filters.some(
    filter => filter[0] === "eq" && filter[1] === "amount" && filter[2] === 125000
  ), true);

  const paidClient = createFeeSaveClient();
  const paid = await saveFeePreviewRows(paidClient, [{
    ...row,
    status: "Paid",
    locked: true,
    existingFee: { ...existingFee, status: "Paid" }
  }], feeSaveOptions());
  assert.deepEqual(paid, [{ studentId: "s1", status: "paid" }]);
  assert.equal(paidClient.calls.update.length, 0);
  assert.equal(paidClient.calls.insert.length, 0);
});

test("records network, RLS, and RPC failures per student without retrying successes", async () => {
  const client = createFeeSaveClient({
    rpcBehavior: async (_name, args, index) => {
      if (index === 1) throw new Error("Failed to fetch");
      if (index === 2) return { data: null, error: { message: "permission denied" } };
      return {
        data: {
          id: args.p_fee_id,
          studentId: args.p_student_id,
          period: args.p_period,
          amount: args.p_amount
        },
        error: null
      };
    }
  });
  const result = await saveFeePreviewRows(client, [
    automaticPreviewRow({ studentId: "s1" }),
    automaticPreviewRow({ studentId: "s2" }),
    automaticPreviewRow({ studentId: "s3" })
  ], feeSaveOptions({ createFeeId: () => "fee-generated" }));

  assert.deepEqual(result.map(row => row.status), ["failed", "failed", "saved"]);
  assert.match(result[0].error, /Failed to fetch/);
  assert.match(result[1].error, /permission denied/);
  assert.equal(client.calls.rpc.length, 3);
  assert.deepEqual(getPendingFeePreviewRows([
    automaticPreviewRow({ studentId: "s1" }),
    automaticPreviewRow({ studentId: "s2" }),
    automaticPreviewRow({ studentId: "s3" })
  ], {
    s1: result[0],
    s2: result[1],
    s3: result[2]
  }).map(row => row.studentId), ["s1", "s2"]);
});

test("Manual insert does not upsert a duplicate student-period fee", async () => {
  const client = createFeeSaveClient({
    insertBehavior: async () => ({
      data: null,
      error: { code: "23505", message: "duplicate key value violates unique constraint" }
    })
  });
  const result = await saveFeePreviewRows(client, [{
    studentId: "s1",
    mode: "manual",
    feeType: "monthly_fixed",
    amountDue: 125000,
    status: "Due"
  }], feeSaveOptions());

  assert.equal(result[0].status, "failed");
  assert.match(result[0].error, /duplicate key/);
  assert.equal(client.calls.insert.length, 1);
});

test("combines period, class, and paid/unpaid filters without excluding legacy classless fees", () => {
  const fees = [
    { id: "a", period: "2026-12", class_id: "c1", status: "Paid" },
    { id: "b", period: "2026-12", class_id: "c2", status: "Due" },
    { id: "c", period: "2026-12", status: "Overdue" },
    { id: "d", period: "2026-11", class_id: "c1", status: "Due" }
  ];
  assert.deepEqual(filterFees(fees, { period: "2026-12" }), fees.slice(0, 3));
  assert.deepEqual(filterFees(fees, { classId: "c1" }), [fees[0], fees[3]]);
  assert.deepEqual(filterFees(fees, { status: "unpaid" }), [fees[1], fees[2], fees[3]]);
  assert.deepEqual(filterFees(fees, {
    period: "2026-12",
    classId: "c2",
    status: "unpaid"
  }), [fees[1]]);
});

test("summarizes all-time, monthly, class, and status filters without double-counting", () => {
  const fees = [
    { id: "a", studentId: "s1", period: "2026-12", class_id: "c1", amount: 100, status: "Due" },
    { id: "b", studentId: "s2", period: "2026-12", class_id: "c1", amount: 50, status: "Paid" },
    { id: "c", studentId: "s3", period: "2026-12", class_id: "c2", amount: 70, status: "Overdue" },
    { id: "d", studentId: "s1", period: "2026-11", class_id: "c1", amount: 20, status: "Paid" }
  ];

  assert.deepEqual(summarizeFeeTotals(fees, { period: "" }), {
    total: 240,
    paid: 70,
    unpaid: 170
  });
  assert.deepEqual(summarizeFeeTotals(fees, { period: "2026-12" }), {
    total: 220,
    paid: 50,
    unpaid: 170
  });
  assert.deepEqual(summarizeFeeTotals(fees, { classId: "c1" }), {
    total: 170,
    paid: 70,
    unpaid: 100
  });
  assert.deepEqual(summarizeFeeTotals(fees, { status: "unpaid" }), {
    total: 170,
    paid: 0,
    unpaid: 170
  });
  assert.throws(
    () => summarizeFeeTotals([fees[0], fees[0]], {}),
    /Duplicate fee record ID/
  );
  assert.throws(
    () => summarizeFeeTotals([fees[0], { ...fees[0], id: "duplicate" }], {}),
    /Duplicate fee record for student/
  );
});

test("payment confirmation writes only Paid, handles cancel and preserves old state on errors", async () => {
  const fee = { id: "fee-1", status: "Due", amount: 125000 };
  const client = createFeeSaveClient({
    updateBehavior: async () => ({
      data: { id: "fee-1", status: "Paid" },
      error: null
    })
  });
  const paid = await confirmFeePayment(client, fee, () => true);

  assert.deepEqual(paid, { status: "paid" });
  assert.deepEqual(client.calls.update[0].record, { status: "Paid" });
  assert.deepEqual(client.calls.update[0].filters, [
    ["eq", "id", "fee-1"],
    ["in", "status", ["Due", "Overdue"]]
  ]);
  assert.equal(fee.status, "Due");

  const cancelledClient = createFeeSaveClient();
  const cancelled = await confirmFeePayment(cancelledClient, fee, () => false);
  assert.deepEqual(cancelled, { status: "cancelled" });
  assert.equal(cancelledClient.calls.update.length, 0);

  const rlsClient = createFeeSaveClient({
    updateBehavior: async () => ({
      data: null,
      error: { code: "42501", message: "permission denied" }
    })
  });
  await assert.rejects(confirmFeePayment(rlsClient, fee, () => true), /permission denied/);
  assert.equal(fee.status, "Due");

  const networkClient = createFeeSaveClient({
    updateBehavior: async () => {
      throw new Error("Failed to fetch");
    }
  });
  await assert.rejects(confirmFeePayment(networkClient, fee, () => true), /Failed to fetch/);
  assert.equal(fee.status, "Due");

  const paidClient = createFeeSaveClient();
  assert.deepEqual(
    await confirmFeePayment(paidClient, { id: "fee-paid", status: "Paid" }, () => true),
    { status: "already-paid" }
  );
  assert.equal(paidClient.calls.update.length, 0);
});

test("blocks Automatic fee changes when later fees, unsettled credits, or settlements exist", () => {
  const fee = {
    id: "fee-1",
    studentId: "s1",
    period: "2026-01",
    calculation_mode: "automatic",
    credit_carried_forward: 0
  };
  assert.deepEqual(getFeeMutationBlockers([fee], [], fee), []);
  assert.match(
    getFeeMutationBlockers([
      fee,
      { id: "fee-2", studentId: "s1", period: "2026-02", calculation_mode: "manual" }
    ], [], fee).join(" "),
    /later fee/
  );
  assert.match(
    getFeeMutationBlockers([{ ...fee, credit_carried_forward: 100 }], [], {
      ...fee,
      credit_carried_forward: 100
    }).join(" "),
    /unsettled carried credit/
  );
  assert.match(
    getFeeMutationBlockers([fee], [{
      student_id: "s1",
      source_period: "2026-01",
      settlement_period: "2026-02",
      amount: 100
    }], fee).join(" "),
    /recorded credit settlement/
  );
  assert.match(
    getFeeMutationBlockers([fee], [{
      student_id: "s1",
      source_period: "2025-12",
      settlement_period: "2026-01",
      amount: 100
    }], fee).join(" "),
    /recorded credit settlement/
  );
  assert.deepEqual(getFeeMutationBlockers([
    fee,
    { id: "fee-other", studentId: "s2", period: "2026-02", calculation_mode: "automatic" }
  ], [], fee), []);
  assert.deepEqual(getFeeMutationBlockers([{
    ...fee,
    calculation_mode: "manual",
    credit_carried_forward: 500
  }], [], {
    ...fee,
    calculation_mode: "manual",
    credit_carried_forward: 500
  }), []);
  assert.match(getFeeMutationBlockers([
    { ...fee, calculation_mode: "manual" },
    { id: "fee-next", studentId: "s1", period: "2026-02", calculation_mode: "automatic" }
  ], [], { ...fee, calculation_mode: "manual" }).join(" "), /later Automatic fee/);
});

test("updates only editable fields and clears stale Automatic calculation details", async () => {
  const fee = {
    id: "fee-1",
    amount: 100000,
    status: "Paid",
    calculation_mode: "automatic"
  };
  const client = createFeeSaveClient({
    updateBehavior: async (record, call) => ({
      data: { ...fee, ...record, id: call.filters.find(filter => filter[1] === "id")[2] },
      error: null
    })
  });
  const updated = await updateFeeRecord(client, fee, {
    amount: 125000,
    status: "Due",
    calculation_mode: "manual",
    clearAutomaticDetails: true
  });

  assert.equal(updated.amount, 125000);
  assert.equal(updated.status, "Due");
  assert.equal(updated.calculation_mode, "manual");
  assert.equal(client.calls.update.length, 1);
  const update = client.calls.update[0].record;
  assert.equal(update.calculation_mode, "manual");
  assert.equal(update.calculation_details, null);
  assert.equal(update.credit_carried_forward, null);
  assert.deepEqual(Object.keys(update).sort(), [
    "amount", "base_amount", "calculation_details", "calculation_mode",
    "coach_rate", "court_rate", "credit_applied", "credit_brought_forward",
    "credit_carried_forward", "credit_generated", "session_count", "status"
  ].sort());
  assert.deepEqual(client.calls.update[0].filters.slice(0, 3), [
    ["eq", "id", "fee-1"],
    ["eq", "amount", 100000],
    ["eq", "status", "Paid"]
  ]);

  const statusOnlyClient = createFeeSaveClient({
    updateBehavior: async (record, call) => ({
      data: { ...fee, ...record, id: call.filters.find(filter => filter[1] === "id")[2] },
      error: null
    })
  });
  await updateFeeRecord(statusOnlyClient, fee, {
    amount: 100000,
    status: "Due"
  });
  assert.deepEqual(statusOnlyClient.calls.update[0].record, {
    amount: 100000,
    status: "Due"
  });

  const rlsClient = createFeeSaveClient({
    updateBehavior: async () => ({
      data: null,
      error: { code: "42501", message: "permission denied" }
    })
  });
  await assert.rejects(updateFeeRecord(rlsClient, fee, {
    amount: 120000,
    status: "Due"
  }), /permission denied/);
  assert.equal(fee.amount, 100000);
  assert.equal(fee.status, "Paid");

  const networkClient = createFeeSaveClient({
    updateBehavior: async () => {
      throw new Error("Failed to fetch");
    }
  });
  await assert.rejects(updateFeeRecord(networkClient, fee, {
    amount: 120000,
    status: "Due"
  }), /Failed to fetch/);
});

test("deletes only the selected fee ID and surfaces RLS/network failures", async () => {
  const fee = {
    id: "fee-delete",
    studentId: "s1",
    period: "2026-03",
    amount: 90000,
    status: "Due",
    calculation_mode: "manual"
  };
  const client = createFeeSaveClient();
  assert.deepEqual(await deleteFeeRecord(client, fee), { id: "fee-delete" });
  assert.equal(client.calls.delete.length, 1);
  assert.deepEqual(client.calls.delete[0].filters.slice(0, 4), [
    ["eq", "id", "fee-delete"],
    ["eq", "amount", 90000],
    ["eq", "status", "Due"],
    ["eq", "calculation_mode", "manual"]
  ]);
  assert.equal(client.calls.delete[0].filters.some(
    filter => filter[0] === "eq" && filter[1] === "studentId" && filter[2] === "s1"
  ), true);
  const paidFee = { ...fee, id: "fee-paid", status: "Paid" };
  assert.deepEqual(await deleteFeeRecord(createFeeSaveClient(), paidFee), { id: "fee-paid" });

  const rlsClient = createFeeSaveClient({
    deleteBehavior: async () => ({
      data: null,
      error: { code: "42501", message: "permission denied" }
    })
  });
  await assert.rejects(deleteFeeRecord(rlsClient, fee), /permission denied/);

  const networkClient = createFeeSaveClient({
    deleteBehavior: async () => {
      throw new Error("Failed to fetch");
    }
  });
  await assert.rejects(deleteFeeRecord(networkClient, fee), /Failed to fetch/);
});

test("fetches fee records in exact-count pages and surfaces incomplete or denied reads", async () => {
  const rows = Array.from({ length: 1002 }, (_, id) => ({ id: `fee-${id}` }));
  const client = createFeeClient(rows);
  const result = await fetchFeeRecords(client);
  assert.equal(result.length, rows.length);
  assert.deepEqual(client.requestedRanges.map(range => [range.from, range.to]), [
    [0, 999],
    [1000, 1999]
  ]);
  assert.equal(client.requestedRanges[0].tableName, "fees");
  assert.equal(client.requestedRanges[0].count, "exact");
  await assert.rejects(
    fetchFeeRecords(createFeeClient(rows, { incomplete: true })),
    /incomplete page/
  );
  await assert.rejects(
    fetchFeeRecords(createFeeClient(rows, { error: { code: "42501", message: "permission denied" } })),
    /fees: permission denied/
  );
  await assert.rejects(
    fetchFeeRecords(createFeeClient(rows, { networkError: true })),
    /Failed to fetch/
  );
});

test("fetches all settlements linked to the fee period with exact-count pagination", async () => {
  const rows = Array.from({ length: 1002 }, (_, index) => ({
    id: index + 1,
    student_id: "s1",
    source_period: index === 0 ? "2026-01" : "2025-12",
    settlement_period: index === 0 ? "2025-12" : "2026-01",
    amount: 100
  }));
  const calls = [];
  const client = {
    from(tableName) {
      assert.equal(tableName, "fee_credit_settlements");
      return {
        select(columns, options) {
          assert.equal(columns, "id,student_id,source_period,settlement_period,amount");
          assert.equal(options.count, "exact");
          const query = {
            eq(column, value) {
              query.studentId = [column, value];
              return query;
            },
            or(filter) {
              query.orFilter = filter;
              return query;
            },
            order(column, options) {
              query.orderBy = [column, options.ascending];
              return query;
            },
            async range(from, to) {
              calls.push({ from, to, studentId: query.studentId, orFilter: query.orFilter });
              return { data: rows.slice(from, to + 1), error: null, count: rows.length };
            }
          };
          return query;
        }
      };
    }
  };
  const result = await fetchFeeCreditSettlements(client, "s1", "2026-01");
  assert.equal(result.length, 1002);
  assert.deepEqual(calls.map(call => [call.from, call.to]), [[0, 999], [1000, 1999]]);
  assert.deepEqual(calls[0].studentId, ["student_id", "s1"]);
  assert.equal(
    calls[0].orFilter,
    "source_period.eq.2026-01,settlement_period.eq.2026-01"
  );
});

test("can limit automatic fee history reads to the opening period", async () => {
  const rows = [
    { id: "legacy", period: "2026-11" },
    { id: "opening", period: "2026-12" },
    { id: "next", period: "2027-01" }
  ];
  const client = createFeeClient(rows);
  assert.deepEqual(await fetchFeeRecords(client, 1, "2026-12"), rows.slice(1));
  assert.equal(client.requestedRanges[0].filters[0][0], "period");
  assert.equal(client.requestedRanges[0].filters[0][1], "2026-12");
  assert.equal(client.requestedRanges[0].filters[0][2], "gte");
  await assert.rejects(
    fetchFeeRecords(createFeeClient(rows), 1000, "2026-13"),
    /valid fee period/
  );
});

test("fetches complete class schedules and enrolled student IDs with exact counts", async () => {
  const schedules = [
    { id: 1, class_id: "c1", weekday: 1, start_time: "18:00:00", duration_minutes: 60 },
    { id: 2, class_id: "c1", weekday: 3, start_time: "18:00:00", duration_minutes: 60 },
    { id: 3, class_id: "c2", weekday: 5, start_time: "18:00:00", duration_minutes: 60 }
  ];
  const scheduleClient = createFeeClient(schedules);
  assert.deepEqual(await fetchClassSchedules(scheduleClient, "c1", 1), schedules.slice(0, 2));
  assert.deepEqual(scheduleClient.requestedRanges.map(range => [range.from, range.to]), [
    [0, 0],
    [1, 1]
  ]);
  assert.equal(scheduleClient.requestedRanges[0].filters[0][0], "class_id");

  const rosterClient = createFeeClient([
    { id: "s1", classId: "c1", learningStatus: "Active" },
    { id: "s2", classId: "c1", learningStatus: "Active" },
    { id: "s3", classId: "c2", learningStatus: "Active" },
    { id: "s4", classId: "c1", learningStatus: "Paused" },
    { id: "s5", classId: "c1", learningStatus: "Inactive" }
  ]);
  assert.deepEqual(await fetchClassStudentIds(rosterClient, "c1", 1), ["s1", "s2"]);
  assert.equal(rosterClient.requestedRanges[0].columns, "id,classId,learningStatus");
  assert.deepEqual(rosterClient.requestedRanges[0].filters, [
    ["classId", "c1", "eq"],
    ["learningStatus", "Active", "eq"]
  ]);
  assert.deepEqual(
    await fetchClassStudentIds(createFeeClient([
      { id: "paused", classId: "c1", learningStatus: "Paused" },
      { id: "inactive", classId: "c1", learningStatus: "Inactive" }
    ]), "c1"),
    []
  );
  await assert.rejects(
    fetchClassSchedules(createFeeClient(schedules, {
      error: { code: "42501", message: "permission denied" }
    }), "c1"),
    /class_schedules: permission denied/
  );
});

test("supports non-contiguous credit chains, unsettled credit detection, and class_fee_policies", async () => {
  const fees = [
    {
      id: "f1",
      studentId: "s1",
      period: "2026-11",
      calculation_mode: "manual",
      base_amount: null,
      credit_brought_forward: null,
      credit_applied: null,
      credit_generated: null,
      credit_carried_forward: null,
      amount: 300000
    },
    {
      id: "f2",
      studentId: "s1",
      period: "2026-12",
      calculation_mode: "automatic",
      base_amount: 300000,
      credit_brought_forward: 0,
      credit_applied: 0,
      credit_generated: 400000,
      credit_carried_forward: 400000,
      amount: 300000
    }
  ];
  assert.deepEqual(validateCreditChain(fees, "s1", "2026-12"), {
    creditBroughtForward: 0,
    previousFeeId: null,
    unsettledCredit: null
  });
  assert.deepEqual(validateCreditChain(fees, "s1", "2027-01"), {
    creditBroughtForward: 400000,
    previousFeeId: "f2",
    unsettledCredit: null
  });
  assert.deepEqual(validateCreditChain(fees, "s1", "2027-02"), {
    creditBroughtForward: 0,
    previousFeeId: null,
    unsettledCredit: { period: "2026-12", amount: 400000 }
  });
  assert.equal(getPreviousPeriod("2027-01"), "2026-12");

  const policyClient = createFeeClient([
    { class_id: "c1", fee_type: "monthly_fixed" }
  ]);
  const policies = await fetchClassFeePolicies(policyClient);
  assert.equal(policies.length, 1);
  assert.equal(policies[0].fee_type, "monthly_fixed");
  assert.equal(policyClient.requestedRanges[0].columns, "class_id,fee_type");
});
