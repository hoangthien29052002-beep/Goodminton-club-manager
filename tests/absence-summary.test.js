const assert = require("node:assert/strict");
const test = require("node:test");
const {
  fetchMonthlyAbsences,
  formatAbsenceDate,
  getMonthDateBounds,
  summarizeAbsences
} = require("../attendance-utils.js");

function createReadClient(records, options = {}) {
  const requests = [];
  return {
    requests,
    from(table) {
      assert.equal(table, "attendance");
      const filters = [];
      const orderings = [];
      let pageRange = [0, 999];
      let exactCount = false;
      const query = {
        select(columns, selectOptions) {
          assert.equal(columns, "id,classId,studentId,date,status");
          exactCount = selectOptions?.count === "exact";
          return query;
        },
        eq(column, value) {
          filters.push(record => record[column] === value);
          return query;
        },
        gte(column, value) {
          filters.push(record => record[column] >= value);
          return query;
        },
        lte(column, value) {
          filters.push(record => record[column] <= value);
          return query;
        },
        order(column, orderOptions) {
          orderings.push([column, orderOptions.ascending]);
          return query;
        },
        range(from, to) {
          pageRange = [from, to];
          return query;
        },
        then(resolve, reject) {
          requests.push({ filters: filters.slice(), orderings: orderings.slice(), pageRange, exactCount });
          if (options.networkError) return Promise.reject(options.networkError).then(resolve, reject);

          const matching = records.filter(record => filters.every(filter => filter(record)));
          matching.sort((left, right) => {
            for (const [column, ascending] of orderings) {
              const comparison = String(left[column]).localeCompare(String(right[column]));
              if (comparison) return ascending ? comparison : -comparison;
            }
            return 0;
          });
          const [from, to] = pageRange;
          const page = matching.slice(from, to + 1);
          const count = options.countOverride === undefined ? matching.length : options.countOverride;
          return Promise.resolve(options.readError
            ? { data: null, error: options.readError, count }
            : { data: page, error: null, count }).then(resolve, reject);
        }
      };
      return query;
    }
  };
}

function absence(id, studentId, classId, date, status = "Absent") {
  return { id, studentId, classId, date, status };
}

test("fetches every matching absence across pages without including other months or Present rows", async () => {
  const records = Array.from({ length: 1002 }, (_, index) =>
    absence(`absence-${String(index).padStart(4, "0")}`, `student-${index}`, "class-1", "2026-03-14")
  );
  records.push(
    absence("present-1", "student-present", "class-1", "2026-03-14", "Present"),
    absence("old-1", "student-old", "class-1", "2026-02-28")
  );
  const client = createReadClient(records);

  const result = await fetchMonthlyAbsences(client, { year: 2026, month: 3 });

  assert.equal(result.length, 1002);
  assert.deepEqual(client.requests.map(request => request.pageRange), [[0, 999], [1000, 1999]]);
  assert.ok(client.requests.every(request => request.exactCount));
  assert.ok(client.requests.every(request => request.orderings.map(order => order[0]).join(",") === "date,classId,id"));
});

test("limits the query to the selected class and correct month/year boundary", async () => {
  const records = [
    absence("a", "s1", "class-a", "2026-03-01"),
    absence("b", "s2", "class-b", "2026-03-31"),
    absence("c", "s3", "class-a", "2026-04-01"),
    absence("d", "s4", "class-a", "2025-03-31")
  ];
  const client = createReadClient(records);

  const result = await fetchMonthlyAbsences(client, { year: 2026, month: 3, classId: "class-a" });
  const summary = summarizeAbsences(
    result,
    [{ id: "s1", name: "Student one" }],
    [{ id: "class-a", name: "Class A" }]
  );

  assert.deepEqual(result.map(record => record.id), ["a"]);
  assert.equal(summary.totalStudents, 1);
  assert.equal(summary.totalAbsences, 1);
  assert.deepEqual(getMonthDateBounds(2026, 3), {
    startDate: "2026-03-01",
    endDate: "2026-03-31"
  });
  assert.deepEqual(getMonthDateBounds(2024, 2), {
    startDate: "2024-02-01",
    endDate: "2024-02-29"
  });
  assert.throws(() => getMonthDateBounds(2026, 13), /valid month and year/);
});

test("summarizes by linked IDs, sorts dates, and counts a student only once per day", () => {
  const records = [
    absence("a2", "student-1", "class-a", "2026-03-05"),
    absence("a1", "student-1", "class-a", "2026-03-02"),
    absence("duplicate", "student-1", "class-a", "2026-03-02"),
    absence("same-day-other-class", "student-1", "class-b", "2026-03-02"),
    absence("present", "student-1", "class-a", "2026-03-06", "Present"),
    absence("b1", "student-2", "class-b", "2026-03-03")
  ];
  const students = [
    { id: "student-1", name: "Linh Nguyen" },
    { id: "student-2", name: "An Tran" }
  ];
  const classes = [
    { id: "class-a", name: "Morning class" },
    { id: "class-b", name: "Evening class" }
  ];

  const summary = summarizeAbsences(records, students, classes);

  assert.equal(summary.totalStudents, 2);
  assert.equal(summary.totalAbsences, 3);
  assert.deepEqual(summary.groups.map(group => [
    group.className,
    group.studentName,
    group.dates
  ]), [
    ["Morning class", "Linh Nguyen", ["2026-03-02", "2026-03-05"]],
    ["Evening class", "An Tran", ["2026-03-03"]]
  ]);
  assert.equal(formatAbsenceDate("2026-03-05"), "05/03/2026");
  assert.throws(() => formatAbsenceDate("2026-02-30"), /valid absence date/);
});

test("returns zero counts for a month with no absences", () => {
  assert.deepEqual(summarizeAbsences([
    absence("present", "student-1", "class-1", "2026-03-06", "Present")
  ], [{ id: "student-1", name: "Linh" }], [{ id: "class-1", name: "Class" }]), {
    groups: [],
    totalStudents: 0,
    totalAbsences: 0
  });
});

test("surfaces Supabase permission and network failures", async () => {
  const row = absence("a", "s1", "class-a", "2026-03-01");
  const permissionClient = createReadClient([row], {
    readError: { code: "42501", message: "permission denied" }
  });
  const networkClient = createReadClient([row], {
    networkError: new Error("network unavailable")
  });

  await assert.rejects(
    fetchMonthlyAbsences(permissionClient, { year: 2026, month: 3 }),
    error => error.message === "permission denied"
  );
  await assert.rejects(
    fetchMonthlyAbsences(networkClient, { year: 2026, month: 3 }),
    /network unavailable/
  );
});
