const assert = require("node:assert/strict");
const test = require("node:test");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { initials, renderCapacity, dayPosition } = require("../ui.js");

const html = readFileSync(join(__dirname, "..", "index.html"), "utf8");

test("initials use the first and last word of a Vietnamese name", () => {
  assert.equal(initials("Nguyễn Thị An"), "NA");
  assert.equal(initials("  đặng   ân "), "ĐÂ");
  assert.equal(initials("Minh"), "M");
  assert.equal(initials(""), "?");
  assert.equal(initials(undefined), "?");
});

test("capacity draws one place per slot, marking the taken ones", () => {
  const markup = renderCapacity(3, 10);
  assert.equal(markup.match(/<i[ >]/g).length, 10);
  assert.equal(markup.match(/class="taken"/g).length, 3);
  assert.doesNotMatch(markup, /full/);
  assert.match(renderCapacity(12, 10), /capacity-places full/);
});

test("capacity falls back to a bar for large or missing sizes", () => {
  assert.match(renderCapacity(20, 40), /capacity-bar[\s\S]*width:50%/);
  assert.match(renderCapacity(50, 40), /capacity-bar full[\s\S]*width:100%/);
  assert.match(renderCapacity(4, 0), /width:0%/);
});

test("the day line clamps times to 05:00-23:00", () => {
  assert.equal(dayPosition(300), 0);
  assert.equal(dayPosition(1380), 100);
  assert.equal(dayPosition(840), 50);
  assert.equal(dayPosition(0), 0);
  assert.equal(dayPosition(1439), 100);
});

test("every screen stays reachable from the desktop and mobile navigation", () => {
  const routes = id => {
    const start = html.indexOf(`id="${id}"`);
    assert.ok(start >= 0, `${id} not found`);
    const block = html.slice(start, html.indexOf("</nav>", start));
    return Array.from(block.matchAll(/data-route="([\w-]+)"/g), match => match[1]);
  };
  const screens = ["overview", "calendar", "attendance", "students", "classes", "fees", "expenses"];
  for (const route of screens) assert.ok(routes("app-nav").includes(route), `desktop: ${route}`);
  const mobile = [...routes("mobile-nav"), ...routes("mobile-more-menu")];
  for (const route of [...screens, "backup"]) assert.ok(mobile.includes(route), `mobile: ${route}`);
});

test("ui.js is loaded before app.js", () => {
  const ui = html.indexOf('src="ui.js?v=');
  assert.ok(ui >= 0 && ui < html.indexOf('src="app.js?v='));
});
