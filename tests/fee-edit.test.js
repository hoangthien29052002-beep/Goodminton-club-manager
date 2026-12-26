// Regression tests for editing a saved fee. saveFeeEdit lives in app.js, which needs a browser,
// so the two functions under test are taken from its source and run with stubs.
const assert = require("node:assert/strict");
const test = require("node:test");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");
const feeUtils = require("../fees-utils.js");

const source = readFileSync(join(__dirname, "..", "app.js"), "utf8").replace(/\r\n/g, "\n");

function extract(name) {
  const match = source.match(new RegExp(`(?:async )?function ${name}\\([^)]*\\) \\{[\\s\\S]*?\\n\\}`));
  assert.ok(match, `${name} not found in app.js`);
  return match[0];
}

function fakeButton(tag) {
  const attributes = new Map([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
  return {
    disabled: false,
    attributes,
    setAttribute(name, value) { attributes.set(name, value); },
    removeAttribute(name) { attributes.delete(name); }
  };
}

function setup({ fee: overrides = {}, response, confirmAnswer = true } = {}) {
  const fee = {
    id: "f1", studentId: "s1", period: "2026-11", amount: 100000, status: "Due",
    calculation_mode: "manual", ...overrides
  };
  const updates = [];
  const toasts = [];
  const confirms = [];
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const client = {
    from() {
      let changes;
      const query = {
        update(value) { changes = value; updates.push(value); return query; },
        eq: () => query,
        is: () => query,
        select: () => query,
        async maybeSingle() {
          await gate;
          return response ? response(changes) : { data: { ...fee, ...changes }, error: null };
        }
      };
      return query;
    }
  };
  const details = { innerHTML: "" };
  const context = vm.createContext({
    data: { fees: [fee] },
    supabaseClient: client,
    feeUtils,
    t: text => text,
    escapeHtml: value => String(value),
    window: { confirm: message => (confirms.push(message), confirmAnswer) },
    document: { getElementById: () => details },
    showToast: (message, type) => toasts.push({ message, type }),
    loadCurrentFeeForMutation: async () => ({ fee: { ...fee }, feeRecords: [fee], settlements: [] }),
    assertFeeMutationSafe: () => {},
    updateFeeRecordRows: () => {},
    renderFeeDetailContent: () => "details"
  });
  vm.runInContext(`${extract("renderFeeEditForm")}\n${extract("saveFeeEdit")}`, context);

  // The form only contains the buttons that renderFeeEditForm really renders.
  const buttons = [...context.renderFeeEditForm(fee).matchAll(/<button[^>]*>/g)].map(m => fakeButton(m[0]));
  const form = {
    dataset: { feeEditForm: fee.id },
    elements: { amount: { value: String(fee.amount) }, status: { value: fee.status } },
    querySelector(selector) {
      const [, attribute, value] = selector.match(/\[([\w-]+)(?:="([^"]*)")?\]/);
      return buttons.find(button => button.attributes.has(attribute) &&
        (value === undefined || button.attributes.get(attribute) === value)) || null;
    }
  };
  const saveButton = buttons.find(button => button.attributes.has("data-fee-edit-save"));
  return { context, form, saveButton, updates, toasts, confirms, details, release };
}

test("saves an edited fee, shows loading state and restores the button", async () => {
  const run = setup();
  run.form.elements.amount.value = "120000";
  const saving = run.context.saveFeeEdit(run.form);

  // The click handler ignores a disabled button, which blocks a double click.
  assert.equal(run.saveButton.disabled, true);
  assert.equal(run.saveButton.attributes.get("aria-busy"), "true");
  assert.deepEqual(run.toasts, []);

  run.release();
  await saving;
  assert.equal(run.updates.length, 1);
  assert.deepEqual({ ...run.updates[0] }, { amount: 120000, status: "Due" });
  assert.equal(run.context.data.fees[0].amount, 120000);
  assert.deepEqual(run.toasts, [{ message: "Fee updated.", type: "success" }]);
  assert.equal(run.saveButton.disabled, false);
  assert.equal(run.saveButton.attributes.has("aria-busy"), false);
});

test("a failed save reports no success, keeps the old fee and restores the button", async () => {
  for (const response of [
    () => ({ data: null, error: { message: "row-level security" } }),
    () => ({ data: null, error: null })
  ]) {
    const run = setup({ response });
    run.form.elements.amount.value = "120000";
    run.release();
    await assert.rejects(run.context.saveFeeEdit(run.form), /row-level security|was not updated/);
    assert.deepEqual(run.toasts, []);
    assert.equal(run.context.data.fees[0].amount, 100000);
    assert.equal(run.details.innerHTML, "");
    assert.equal(run.saveButton.disabled, false);
    assert.equal(run.saveButton.attributes.has("aria-busy"), false);
  }
});

test("keeps Paid confirmation and Due/Paid transitions", async () => {
  const declined = setup({ fee: { status: "Paid" }, confirmAnswer: false });
  declined.form.elements.status.value = "Due";
  await declined.context.saveFeeEdit(declined.form);
  assert.equal(declined.updates.length, 0);
  assert.equal(declined.confirms.length, 1);

  for (const [from, to] of [["Due", "Paid"], ["Paid", "Due"], ["Due", "Overdue"]]) {
    const run = setup({ fee: { status: from } });
    run.form.elements.status.value = to;
    run.release();
    await run.context.saveFeeEdit(run.form);
    assert.equal(run.updates[0].status, to);
    assert.equal(run.confirms.length, from === "Paid" ? 1 : 0);
  }
});

test("editing an Automatic amount still converts it to Manual", async () => {
  const run = setup({ fee: { calculation_mode: "automatic" } });
  run.form.elements.amount.value = "90000";
  run.release();
  await run.context.saveFeeEdit(run.form);
  assert.equal(run.updates[0].calculation_mode, "manual");
  assert.equal(run.updates[0].calculation_details, null);
});

test("does nothing when nothing changed", async () => {
  const run = setup();
  await run.context.saveFeeEdit(run.form);
  assert.equal(run.updates.length, 0);
});
