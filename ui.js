// Presentational pieces shared by the screens. Display only: nothing here reads or writes Supabase.
// Loaded before app.js; the functions use app.js globals (t, escapeHtml, data) when they are called.

const DAY_START = 300; // 05:00
const DAY_END = 1380; // 23:00

// Vietnamese given names come last, so "Nguyễn Thị An" reads as NA.
function initials(name) {
  const words = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "?";
  const first = Array.from(words[0])[0];
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] : "";
  return `${first}${last}`.toLocaleUpperCase("vi");
}

// One mark per place on court; large classes fall back to a bar.
function renderCapacity(count, capacity) {
  const size = Number.isFinite(capacity) && capacity > 0 ? Math.floor(capacity) : 0;
  const full = size > 0 && count >= size;
  if (size && size <= 24) {
    const places = Array.from({ length: size }, (_, index) => `<i${index < count ? ' class="taken"' : ""}></i>`).join("");
    return `<div class="capacity-places${full ? " full" : ""}" aria-hidden="true">${places}</div>`;
  }
  const percent = size ? Math.min(100, count / size * 100) : 0;
  return `<div class="capacity-bar${full ? " full" : ""}" aria-hidden="true"><span style="width:${percent}%"></span></div>`;
}

// Court drawn to badminton proportions: outer lines, singles lines, net, service lines.
const COURT_LINES = '<svg class="court-lines" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M1 1H199V99H1zM1 9H199M1 91H199M14 1V99M186 1V99M70 1V99M130 1V99M100 1V99M1 50H70M130 50H199"/></svg>';

function courtClock(startTime, endTime) {
  const now = calendarUtils.timeToMinutes(currentTimeInTimeZone());
  const start = calendarUtils.timeToMinutes(startTime);
  const end = calendarUtils.timeToMinutes(endTime) ?? 1439;
  const live = now >= start && now < end;
  return {
    live,
    progress: live ? Math.round(((now - start) / (end - start)) * 100) : 0,
    label: live
      ? `${t("Currently on court")}, ${end - now} ${t("min left")}`
      : now < start && start - now <= 180
        ? `${t("Next class")}. ${t("Starts in")} ${start - now} ${t("min")}`
        : t("Next class")
  };
}

function renderCourtHero(session, followingSession, sessionCount) {
  if (!session) {
    const message = sessionCount ? t("All classes are done for today.") : t("No classes scheduled for today.");
    return `<div class="court-hero is-idle">${COURT_LINES}
      <strong class="court-title">${message}</strong>
      <p class="court-meta">${t("Take a breather or plan your next session.")}</p>
      <a class="court-action" href="#calendar">${t("Open My Calendar")}</a>
    </div>`;
  }
  const { classItem, startTime, endTime } = session;
  const clock = courtClock(startTime, endTime);
  const details = [classItem.coach, `${enrolledCount(classItem.id)} / ${classItem.capacity} ${t("students")}`].filter(Boolean).join(", ");
  return `<div class="court-hero${clock.live ? " is-live" : ""}" data-court-start="${startTime}" data-court-end="${endTime}">${COURT_LINES}
    <span class="court-state">${clock.label}</span>
    <strong class="court-title">${escapeHtml(t(classItem.name))}</strong>
    <p class="court-meta">${escapeHtml(details)}</p>
    <div class="court-rally" style="--progress:${clock.progress}%">
      <span>${startTime}</span>
      <span class="court-flight" aria-hidden="true"><i></i><svg viewBox="0 0 24 24"><path d="M3 3l4.5 2L12 2.5 16.5 5 21 3l-6 12.5H9zM9 17h6a3 3.5 0 0 1-6 0z"/></svg></span>
      <span>${endTime}</span>
    </div>
    <a class="court-action" href="#attendance">${t("Manage absences")}</a>
    ${followingSession ? `<p class="court-following">${t("Next class")}: ${escapeHtml(t(followingSession.classItem.name))}, ${followingSession.startTime}</p>` : ""}
  </div>`;
}

function dayPosition(minutes) {
  return Math.max(0, Math.min(100, (minutes - DAY_START) / (DAY_END - DAY_START) * 100));
}

// The whole teaching day on one line: where the classes sit and where "now" is.
function renderDayLine(sessions) {
  if (!sessions.length) return "";
  const blocks = sessions.map(session => {
    const left = dayPosition(session.startMinutes);
    return `<i class="day-line-class is-${session.status}" style="left:${left}%;width:${Math.max(1, dayPosition(session.endMinutes) - left)}%"></i>`;
  }).join("");
  const now = calendarUtils.timeToMinutes(currentTimeInTimeZone());
  return `<div class="day-line" aria-hidden="true">
    <div class="day-line-track">${blocks}<b class="day-line-now" style="left:${dayPosition(now)}%"></b></div>
    <div class="day-line-hours"><span style="left:0">05</span><span style="left:${dayPosition(720)}%">12</span><span style="left:${dayPosition(1080)}%">18</span><span style="left:100%">23</span></div>
  </div>`;
}

// Seven days of the selected week, for one-tap jumping in day view.
function renderWeekStrip(anchorDate) {
  const locale = language === "vi" ? "vi-VN" : "en-GB";
  const today = calendarUtils.todayInTimeZone();
  const days = calendarUtils.getWeekDates(anchorDate).map(({ date }) => {
    const parsed = calendarUtils.parseDate(date);
    const weekday = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" }).format(parsed);
    const classes = `${date === anchorDate ? " is-selected" : ""}${date === today ? " is-today" : ""}`;
    return `<button type="button" class="week-strip-day${classes}" data-calendar-jump="${date}" aria-pressed="${date === anchorDate}"><small>${escapeHtml(weekday)}</small><strong>${parsed.getUTCDate()}</strong></button>`;
  }).join("");
  return `<div class="week-strip">${days}</div>`;
}

// Start the time grid near the first thing that matters instead of at 05:00.
function focusCalendar(shell) {
  const marks = Array.from(shell.querySelectorAll(".calendar-time-event"), element => element.offsetTop);
  const line = shell.querySelector(".calendar-current-line");
  if (line) marks.push(line.offsetTop);
  const first = line ? Math.max(0, line.offsetTop - 120) : marks.length ? Math.min(...marks) : 120;
  shell.scrollTop = Math.max(0, first - 24);
  const todayColumn = shell.querySelector(".calendar-week .calendar-day-column.is-today");
  if (todayColumn) shell.scrollLeft = todayColumn.offsetLeft - shell.firstElementChild.offsetWidth;
}

// Keeps the "now" markers honest while a screen stays open.
function refreshNowMarkers() {
  const current = currentTimeInTimeZone();
  const minutes = calendarUtils.timeToMinutes(current);
  const line = document.querySelector(".calendar-current-line");
  if (line) {
    line.style.top = `${minutes - DAY_START}px`;
    line.hidden = minutes < DAY_START || minutes > DAY_END;
    line.firstElementChild.textContent = current;
  }
  const dayNow = document.querySelector(".day-line-now");
  if (dayNow) dayNow.style.left = `${dayPosition(minutes)}%`;
  const hero = document.querySelector(".court-hero[data-court-start]");
  if (!hero) return;
  const clock = courtClock(hero.dataset.courtStart, hero.dataset.courtEnd);
  const over = minutes >= calendarUtils.timeToMinutes(hero.dataset.courtEnd);
  if (over || clock.live !== hero.classList.contains("is-live")) {
    if (!document.querySelector("dialog[open]") && !hero.contains(document.activeElement)) renderOverviewContent();
    return;
  }
  hero.querySelector(".court-state").textContent = clock.label;
  hero.querySelector(".court-rally").style.setProperty("--progress", `${clock.progress}%`);
}

// Money fields the fee module names in its errors, in the words the fee screens use.
const MONEY_FIELDS = {
  base_amount: "Base fee",
  credit_brought_forward: "Brought-forward credit",
  credit_applied: "Applied credit",
  credit_generated: "Generated credit",
  credit_carried_forward: "Carried-forward credit",
  "Base fee": "Base fee",
  "Monthly fee": "Monthly fee",
  "Coach rate": "Coach rate",
  "Court rate": "Court rate",
  "Brought-forward credit": "Brought-forward credit",
  "Generated credit": "Generated credit",
  "Applied credit": "Applied credit",
  "Carried-forward credit": "Carried-forward credit",
  "Fee amount": "Fee amount",
  "Manual fee amount": "Fee amount"
};

// Turns an error message into words for the person using the app. It only rewords: the caller keeps
// the original for the console, and anything unrecognised is still shown with its technical detail.
function describeErrorText(raw, translate, lang, isKnown) {
  const fill = (key, values) => Object.entries(values)
    .reduce((text, [name, value]) => text.split(`{${name}}`).join(value), translate(key));
  // Already worded by the app in Vietnamese.
  if (/[À-ỹĐđ]/.test(raw)) return raw;
  if (isKnown(raw)) return translate(raw);
  if (/failed to fetch|networkerror|load failed|network request failed/i.test(raw)) {
    return translate("Could not reach the server. Check your internet connection and try again.");
  }
  const money = raw.match(/^(.+?) (is required|must be a non-negative whole number of VND)\.$/);
  if (money && MONEY_FIELDS[money[1]]) {
    const field = translate(MONEY_FIELDS[money[1]]);
    if (money[1].includes("_")) {
      return fill("A saved fee is missing or has invalid calculation data: {field} ({code}). Check the earlier fee record before calculating.", { field, code: money[1] });
    }
    return fill(money[2] === "is required" ? "{field} is required." : "{field} must be a whole number of VND, zero or more.", { field });
  }
  const balance = raw.match(/^The saved fee balance is inconsistent for (.+)\.$/);
  if (balance) return fill("The saved fee balance is inconsistent for {period}.", { period: balance[1] });
  return lang !== "vi" ? raw : fill("Something went wrong with the data or the connection. Technical detail: {detail}", { detail: raw });
}

if (typeof module !== "undefined" && module.exports) module.exports = { initials, renderCapacity, dayPosition, describeErrorText };
else setInterval(refreshNowMarkers, 30000);
