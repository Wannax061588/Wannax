// ============================================================
// BARFORGE — COMPETITOR INTEGRATION LAYER (features16.js)
// Every item from the Nov 20, 2026 competitor research report
// (Barbri, Kaplan, Quimbee, UWorld, JD Advising, Studicata,
// Helix, Themis, GOAT), built as one purely additive layer
// (bfGo16 views). Nothing existing is changed or removed, and
// the design and colors are untouched.
//  P0-1 Today page + customizable calendar — EXTENDS the
//       Adaptive Planner (features14): reads its plan, settings
//       and task store; the calendar adds your own events on top.
//  P0-2 Readiness / Pass Predictor + analytics by subject and
//       topic, with BarForge REFERENCE BANDS. Honest limit,
//       labeled in-app: there is no server and no other
//       students' data in this app, so the bands are BarForge's
//       own on-track targets — never real peer data. Scores are
//       practice estimates, as elsewhere in the app.
//  P0-3 Graded-Essay Set — a defined offer of 8 essay slots on
//       the existing Rubric Essay Grader (Issue / Rule /
//       Analysis / Conclusion / Organization vs. the official
//       point sheet and the published sample answers). Labeled
//       in-app: rubric + model-answer grading — not AI grading
//       and not attorney grading; neither exists in this app.
//  P0-4 NextGen Depth — NEW integrated question sets,
//       performance tasks, and short-answer items, each one
//       individually hand-written for this layer (never
//       template-generated). Original BarForge practice
//       material — not NCBE-licensed content, labeled in-app.
//  P0-5 Free Preview — one free sample module per subject plus
//       the free MPRE crash course, open with no sign-in (the
//       whole app is already free and public).
//  P1-6 Skills Scenarios — practical lawyering simulations
//       with branching decisions and feedback.
//  P1-7 Confidence-based flashcards + MyDeck — rate your
//       confidence on every card; the deck re-orders itself
//       around low confidence; build your own deck.
//  P1-8 Micro-Lessons — 5–7-minute whiteboard-style lessons,
//       each ending in a quiz. Honest label: these are
//       whiteboard-style study lessons in text; BarForge's
//       video lectures live in each subject's Lectures tab.
//  P1-9 Support — honest page: live seminars, 1:1 tutoring and
//       a human adviser team are NOT part of this app and are
//       not faked; the page links the real substitutes in-app.
//  P1-10 Full-Length Mocks — mock-exam presets and session
//       plans that run on the existing 3×3-hour NextGen
//       simulator (extended, not rebuilt).
//  P2-11 One-Sheets, flowcharts & QuickCharts.
//  P2-12 Game Center (XP, levels, badges), wellbeing moments,
//       and a Peak Week final-week plan.
//  P2-13 Community — honest page: no live community exists
//       inside this app; real public communities are linked,
//       plus the app's own study-partner file exchange.
//  P2-14 Test Frequency — what was tested and when, computed
//       from the app's own archive of 117 published essays
//       (July 2016 – February 2026), outlines annotated by it.
//  P2-15 Trust & pricing mechanics — NOT BUILT, by instruction:
//       guarantees, financing and pass rates are business
//       decisions; nothing is invented here.
//  P2-16 Free entry points — the standalone Custom QBank and
//       the free MPRE content surfaced as entry points.
//       Pricing tiers are a business decision; none invented.
//  P2-17 Tricks & Mnemonics — an exam-tactics module and a
//       humor/mnemonic card library.
//  P2-18 Handouts — downloadable per-subject study guides,
//       extending the existing notebooks (not rebuilding them).
//  P2-19 Segment Tracks — a Repeat-Taker track and an
//       LL.M. / International track built from real content.
// ============================================================
(function () {
  "use strict";

  /* ---------------- helpers (same conventions as features14/15) ---------------- */
  function b16Get(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function b16Set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function main() { return document.getElementById("main-center-container"); }
  function head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">' + esc(t) + '</div>' + (sub ? '<div style="opacity:.78;font-size:13px;margin-top:3px;line-height:1.55;">' + sub + '</div>' : '') + '</div>'; }
  function card(inner) { return '<div class="bf16-card">' + inner + '</div>'; }
  function btn(label, fn, extra) { return '<button onclick="' + fn + '" class="bf16-btn"' + (extra ? ' style="' + extra + '"' : '') + '>' + esc(label) + '</button>'; }
  function toast(msg) { if (window.b12Toast) { window.b12Toast(msg); return; } var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:100060;font-size:14px;max-width:92vw;text-align:center;"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
  function dayKey(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function todayKey() { return dayKey(new Date()); }
  function dlFile(name, content, type) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/html;charset=utf-8" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }
  function slug(s) { return String(s || "barforge").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "barforge"; }
  function subjData() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }
  function doctrines() { try { return window.LECTURE_DOCTRINES || []; } catch (e) { return []; } }
  function fullEssays() { try { return window.BF_FULL_ESSAYS || []; } catch (e) { return []; } }
  function firstSentences(text, n) { var parts = String(text || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).filter(Boolean); return parts.slice(0, n || 2).join(" "); }
  function markActivity() { try { var days = b16Get("barforge-activity-v1", []); if (days.indexOf(todayKey()) === -1) { days.push(todayKey()); b16Set("barforge-activity-v1", days); } } catch (e) {} }
  function logQStats(sid, sname, label, nQ, nWrong) {
    try {
      var stats = b16Get("barforge-qstats-v1", {});
      var key = "bf16:" + sid + ":" + label;
      var st = stats[key] || { sid: sid, sname: sname, chNum: 0, chIdx: 0, label: label, attempts: 0, wrong: 0, last: 0 };
      st.attempts += nQ; st.wrong += nWrong; st.last = Date.now(); stats[key] = st; b16Set("barforge-qstats-v1", stats);
    } catch (e) {}
    markActivity();
  }

  var SUBJ_IDS = ["civpro", "contracts", "torts", "crim", "evidence", "conlaw", "busassoc", "property", "family"];
  function subjName(id) { var s = subjData().filter(function (x) { return x.id === id; })[0]; if (s) return s.name; try { return QB_SUBJECT_NAMES[id] || id; } catch (e) { return id; } }
  var S16 = { view: null, calOff: 0, ng: null, prevSid: "civpro", prevQ: null, scen: null, conf: null, micro: null, sheetSid: "civpro", freqSid: "", trackTab: "repeat" };
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  /* ---------------- shared score model (this browser's real data) ---------------- */
  function statsBySubject() {
    var stats = b16Get("barforge-qstats-v1", {}), by = {};
    Object.keys(stats).forEach(function (k) {
      var s = stats[k]; if (!s || !s.sid) return;
      by[s.sid] = by[s.sid] || { sid: s.sid, name: s.sname || subjName(s.sid), att: 0, wrong: 0, topics: {} };
      by[s.sid].att += s.attempts || 0; by[s.sid].wrong += s.wrong || 0;
      var lab = s.label || "Mixed practice";
      by[s.sid].topics[lab] = by[s.sid].topics[lab] || { att: 0, wrong: 0 };
      by[s.sid].topics[lab].att += s.attempts || 0; by[s.sid].topics[lab].wrong += s.wrong || 0;
    });
    Object.keys(by).forEach(function (k) { var b = by[k]; b.acc = b.att ? Math.round(((b.att - b.wrong) / b.att) * 100) : null; });
    return by;
  }
  function readiness() {
    var by = statsBySubject();
    var att = 0, wrong = 0, covered = 0;
    SUBJ_IDS.forEach(function (id) { if (by[id] && by[id].att > 0) { covered++; att += by[id].att; wrong += by[id].wrong; } });
    var acc = att ? ((att - wrong) / att) * 100 : 0;
    var actDays = b16Get("barforge-activity-v1", []);
    var last14 = 0; for (var i = 0; i < 14; i++) { var d = new Date(); d.setDate(d.getDate() - i); if (actDays.indexOf(dayKey(d)) !== -1) last14++; }
    var consistency = Math.round((last14 / 14) * 100);
    var coverage = Math.round((covered / SUBJ_IDS.length) * 100);
    var score = att ? Math.round(acc * 0.55 + coverage * 0.25 + consistency * 0.20) : 0;
    return { score: score, acc: Math.round(acc), att: att, covered: covered, coverage: coverage, consistency: consistency, by: by };
  }
  /* BarForge reference bands — the app's own on-track targets by accuracy.
     NOT peer data: no other students' results exist in this app. */
  function bandFor(acc) {
    if (acc == null) return { name: "No data yet", cls: "" };
    if (acc < 50) return { name: "Reference band: Foundations — below the on-track range", cls: "bad" };
    if (acc < 65) return { name: "Reference band: Building — approaching the on-track range (65–75%)", cls: "warn" };
    if (acc <= 75) return { name: "Reference band: On Track (65–75%)", cls: "good" };
    return { name: "Reference band: Strong — above the on-track range", cls: "good" };
  }

  /* ==========================================================================
     P0-1 · TODAY — the day page on top of the Adaptive Planner, plus the
     customizable calendar (your planner tasks + your own events + exam date).
     ========================================================================== */
  function planToday() {
    var plan = b16Get("bf14-plan", null);
    if (!plan || !plan.tasks) return [];
    return plan.tasks.filter(function (t) { return t.date === todayKey(); });
  }
  function streak() {
    var days = b16Get("barforge-activity-v1", []), n = 0, d = new Date();
    if (days.indexOf(dayKey(d)) === -1) d.setDate(d.getDate() - 1);
    while (days.indexOf(dayKey(d)) !== -1) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function vToday() {
    var now = new Date();
    var h = head("Today — " + DOW[now.getDay()] + ", " + MON[now.getMonth()] + " " + now.getDate() + ", " + now.getFullYear(), "Your day page, built on the Adaptive Planner: today's tasks, your weakest subject right now, and the fastest way back into studying. Everything here comes from your activity in this browser.");
    var tasks = planToday();
    var done = tasks.filter(function (t) { return t.done; }).length;
    var r = readiness();
    var weak = SUBJ_IDS.map(function (id) { return r.by[id]; }).filter(function (b) { return b && b.att >= 3; }).sort(function (a, b) { return a.acc - b.acc; })[0];
    h += '<div class="bf16-grid">'
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">TODAY\'S PLAN</div><div style="font-size:26px;font-weight:800;margin-top:4px;">' + done + ' of ' + tasks.length + ' tasks done</div>'
        + (tasks.length ? tasks.map(function (t) { return '<div style="font-size:13.5px;padding:5px 0;border-bottom:1px solid var(--border-color);' + (t.done ? 'opacity:.6;text-decoration:line-through;' : '') + '"><b>' + esc(t.title) + '</b> · ' + t.mins + ' min' + (t.moved ? ' · <span class="bf16-chip warn">moved</span>' : '') + '</div>'; }).join("") : '<div style="font-size:13.5px;line-height:1.6;margin-top:6px;">No plan tasks land on today. Open the Adaptive Planner to set your study days and hours — today\'s page fills itself from that plan.</div>')
        + '<div style="margin-top:10px;">' + btn("Open the Adaptive Planner", "bfGo14('planner14')") + btn("Check tasks off in the Planner", "bfGo14('planner14')") + '</div>')
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">READINESS (PRACTICE ESTIMATE)</div><div style="font-size:26px;font-weight:800;margin-top:4px;">' + (r.att ? r.score + ' / 100' : 'No data yet') + '</div>'
        + '<div class="bf16-bar"><div style="width:' + r.score + '%;"></div></div>'
        + '<div style="font-size:13.5px;line-height:1.6;">' + (r.att ? 'Accuracy ' + r.acc + '% over ' + r.att + ' scored questions · ' + r.covered + ' of 9 subjects started · studied ' + streak() + ' day' + (streak() === 1 ? '' : 's') + ' in a row.' : 'Answer questions anywhere in BarForge and your readiness estimate starts building here.') + '</div>'
        + '<div style="margin-top:10px;">' + btn("Full analytics & reference bands", "bfGo16('analytics16')") + '</div>')
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">FOCUS FIRST</div><div style="font-size:17px;font-weight:800;margin-top:4px;line-height:1.4;">' + (weak ? esc(weak.name) + ' — ' + weak.acc + '% accuracy' : 'Nothing scored yet') + '</div>'
        + '<div style="font-size:13.5px;line-height:1.6;margin-top:4px;">' + (weak ? 'Your lowest-accuracy subject with at least 3 attempts. A short targeted set moves this number fastest.' : 'Start anywhere — the first scored set tells the planner and this page where to aim.') + '</div>'
        + '<div style="margin-top:10px;">' + btn("Run a Custom QBank set", "bfGo14('qbank14')") + btn("Review missed questions", "bfGo('missed')") + btn("Mistakes Outline", "bfGo15('mistakes15')") + '</div>')
      + '</div>';
    h += card('<div style="font-weight:700;margin-bottom:6px;">Jump back in</div><div style="display:flex;gap:6px;flex-wrap:wrap;">'
      + btn("Study Calendar", "bfGo16('calendar16')") + btn("Free Preview modules", "bfGo16('preview16')") + btn("NextGen Depth sets", "bfGo16('nextgen16')") + btn("Micro-Lesson of the day", "bfGo16('micro16')") + btn("Game Center & XP", "bfGo16('game16')") + btn("Daily Mixed Review", "bfGo3('mixed')") + '</div>'
      + '<div style="font-size:12.5px;opacity:.75;margin-top:8px;">NextGen UBE · New York — July 25–26, 2028 (the date shown in the app header). The calendar below carries the full countdown and your own events.</div>');
    return h;
  }

  function calEvents() { return b16Get("bf16-events", []); }
  function vCalendar() {
    var base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + (S16.calOff || 0));
    var y = base.getFullYear(), mo = base.getMonth();
    var firstDow = new Date(y, mo, 1).getDay();
    var daysIn = new Date(y, mo + 1, 0).getDate();
    var plan = b16Get("bf14-plan", null);
    var planByDate = {};
    if (plan && plan.tasks) plan.tasks.forEach(function (t) { (planByDate[t.date] = planByDate[t.date] || []).push(t); });
    var evByDate = {};
    calEvents().forEach(function (e) { (evByDate[e.date] = evByDate[e.date] || []).push(e); });
    var actDays = b16Get("barforge-activity-v1", []);
    var cells = "";
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(function (d) { cells += '<div class="bf16-cal-h">' + d + '</div>'; });
    for (var i = 0; i < firstDow; i++) cells += '<div class="bf16-cal-d dim"></div>';
    for (var dnum = 1; dnum <= daysIn; dnum++) {
      var dt = new Date(y, mo, dnum), k = dayKey(dt), isToday = k === todayKey();
      var isExam = (y === 2028 && mo === 6 && (dnum === 25 || dnum === 26));
      var evs = (planByDate[k] || []).map(function (t) { return '<span class="ev">' + (t.done ? "✓ " : "") + esc(t.title) + '</span>'; }).join("")
        + (evByDate[k] || []).map(function (e) { return '<span class="ev"><b>' + esc(e.title) + '</b></span>'; }).join("")
        + (isExam ? '<span class="ev"><b>NextGen Bar Exam — Day ' + (dnum - 24) + '</b></span>' : '')
        + (actDays.indexOf(k) !== -1 ? '<span class="dot" title="Study activity recorded">● studied</span>' : '');
      cells += '<div class="bf16-cal-d' + (isToday ? " today" : "") + '"><b>' + dnum + '</b>' + (isToday ? ' · Today' : '') + evs + '</div>';
    }
    var h = head("Study Calendar", "Your Adaptive Planner tasks, your study-activity days, the exam dates, and your own events — one calendar. Customize it: planner tasks come from your planner settings (change them in the Adaptive Planner); your own events are added here and saved in this browser.");
    h += '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' + btn("← Previous month", "bf16CalMove(-1)") + '<b style="font-size:16px;">' + MON[mo] + " " + y + '</b>' + btn("Next month →", "bf16CalMove(1)") + btn("Back to this month", "bf16CalMove(0)") + '</div>';
    h += '<div class="bf16-cal">' + cells + '</div>';
    h += card('<div style="font-weight:700;margin-bottom:6px;">Add your own event</div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><input type="date" class="bf16-inp" id="bf16-ev-date"><input class="bf16-inp" id="bf16-ev-title" placeholder="Event — e.g. MPRE registration deadline" style="flex:1;min-width:200px;">' + btn("Add event", "bf16EvAdd()") + '</div>'
      + (calEvents().length ? '<div style="margin-top:10px;">' + calEvents().slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).map(function (e, i) { return '<div style="font-size:13.5px;padding:5px 0;border-bottom:1px solid var(--border-color);display:flex;justify-content:space-between;gap:8px;"><span><b>' + esc(e.date) + '</b> — ' + esc(e.title) + '</span><button class="bf16-btn" onclick="bf16EvDel(' + i + ')">Delete</button></div>'; }).join("") + '</div>' : '<div style="font-size:13px;opacity:.75;margin-top:8px;">No personal events yet.</div>'));
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Open the Adaptive Planner (days, hours, tasks)", "bfGo14('planner14')") + btn("Today page", "bfGo16('today16')") + '</div>';
    return h;
  }
  window.bf16CalMove = function (d) { S16.calOff = d === 0 ? 0 : (S16.calOff || 0) + d; window.bfGo16("calendar16"); };
  window.bf16EvAdd = function () {
    var date = val("bf16-ev-date"), title = val("bf16-ev-title").trim();
    if (!date || !title) { toast("Pick a date and write the event."); return; }
    var evs = calEvents(); evs.push({ date: date, title: title }); b16Set("bf16-events", evs); markActivity(); toast("Event added to your calendar."); window.bfGo16("calendar16");
  };
  window.bf16EvDel = function (sortedIdx) {
    var evs = calEvents().slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var target = evs[sortedIdx]; if (!target) return;
    b16Set("bf16-events", calEvents().filter(function (e) { return !(e.date === target.date && e.title === target.title); }));
    window.bfGo16("calendar16");
  };

  /* ==========================================================================
     P0-2 · ANALYTICS — readiness, pass predictor (practice estimate), and
     accuracy + pace by subject and topic against BarForge reference bands.
     ========================================================================== */
  function vAnalytics() {
    var r = readiness();
    var h = head("Readiness & Analytics", "Your accuracy and pace by subject and topic, updated from every scored question in this browser. <b>Honest labels:</b> the readiness score and pass predictor are <b>practice estimates</b>, and the comparison bands are <b>BarForge reference bands</b> — the on-track ranges BarForge sets for each stage. This app has no server and holds no other students' data, so nothing here is real peer or class data, and it is never labeled that way.");
    var scaled = r.att ? bfScaleFromPercent(r.score) : null;
    h += '<div class="bf16-grid">'
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">READINESS SCORE</div><div style="font-size:30px;font-weight:800;margin-top:4px;">' + (r.att ? r.score + " / 100" : "—") + '</div><div class="bf16-bar"><div style="width:' + r.score + '%;"></div></div><div style="font-size:13px;line-height:1.6;">Built from accuracy (55%), subject coverage (25%), and 14-day study consistency (20%) — all from this browser.</div>')
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">PRACTICE ESTIMATE · 500–750</div><div style="font-size:30px;font-weight:800;margin-top:4px;">' + (scaled ? "≈ " + scaled : "—") + '</div><div style="font-size:13px;line-height:1.6;">' + (scaled ? bfStudyTargetNote(scaled) + " The fastest lever is your lowest reference band below." : "No scored questions yet — the estimate appears with your first scored set.") + '</div>')
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">YOUR PACE & VOLUME</div><div style="font-size:30px;font-weight:800;margin-top:4px;">' + r.att + ' questions</div><div style="font-size:13px;line-height:1.6;">Overall accuracy ' + (r.att ? r.acc + "%" : "—") + ' · ' + r.covered + ' of 9 subjects started · study consistency (last 14 days) ' + r.consistency + '%. Exam pace target: 1.8 minutes per scored question — drill it in the Test Timer Studio.</div><div style="margin-top:8px;">' + btn("Test Timer Studio", "bfGo10('timer10')") + '</div>')
      + '</div>';
    h += card('<div style="font-weight:700;margin-bottom:4px;">Accuracy by subject — you vs. the BarForge reference band</div>'
      + '<div style="font-size:12.5px;opacity:.78;line-height:1.55;margin-bottom:8px;">The shaded band on each bar is the BarForge on-track reference range, 65–75% accuracy. It is a target BarForge sets — it is not an average of other students.</div>'
      + SUBJ_IDS.map(function (id) {
        var b = r.by[id], acc = b ? b.acc : null, band = bandFor(acc);
        return '<div style="padding:7px 0;border-bottom:1px solid var(--border-color);"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><b>' + esc(subjName(id)) + '</b><span style="font-size:13px;">' + (acc == null ? "No scored questions yet" : acc + "% over " + b.att + " attempts") + '</span></div>'
          + '<div class="bf16-bar"><span class="bf16-band" style="left:65%;width:10%;"></span><div style="width:' + (acc || 0) + '%;"></div></div>'
          + '<span class="bf16-chip ' + band.cls + '">' + esc(band.name) + '</span></div>';
      }).join(""));
    var topicRows = [];
    Object.keys(r.by).forEach(function (sid) {
      var b = r.by[sid];
      Object.keys(b.topics).forEach(function (lab) { var t = b.topics[lab]; if (t.att >= 2) topicRows.push({ subj: b.name, lab: lab, att: t.att, acc: Math.round(((t.att - t.wrong) / t.att) * 100) }); });
    });
    topicRows.sort(function (a, b) { return a.acc - b.acc; });
    h += card('<div style="font-weight:700;margin-bottom:4px;">Accuracy by topic (weakest first, 2+ attempts)</div>'
      + (topicRows.length ? '<div class="bf16-tablewrap"><table class="bf16-table"><tr><th>Subject</th><th>Topic / source</th><th>Attempts</th><th>Accuracy</th><th>Reference band</th></tr>' + topicRows.slice(0, 20).map(function (t) { return '<tr><td>' + esc(t.subj) + '</td><td>' + esc(t.lab) + '</td><td>' + t.att + '</td><td><b>' + t.acc + '%</b></td><td>' + esc(bandFor(t.acc).name) + '</td></tr>'; }).join("") + '</table></div>' : '<div style="font-size:13.5px;line-height:1.6;">No topic has 2+ scored attempts yet. Run a Custom QBank set on one subtopic, or a chapter test, and it appears here.</div>')
      + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Custom QBank", "bfGo14('qbank14')") + btn("Weak Areas", "bfGo('weak')") + btn("Score Lab (estimators)", "bfGo11('score11')") + '</div>');
    return h;
  }

  /* ==========================================================================
     P0-3 · GRADED-ESSAY SET — the defined offer: 8 essay slots, graded with
     the existing Rubric Essay Grader against the official point sheet and
     the published sample answers. Not AI grading, not attorney grading.
     ========================================================================== */
  function essaySlots() { return b16Get("bf16-essayslots", [null, null, null, null, null, null, null, null]); }
  function vGrading() {
    var slots = essaySlots();
    var essays = fullEssays();
    var gradedCount = slots.filter(function (s) { return s && s.status === "graded"; }).length;
    var h = head("The Graded-Essay Set — 8 Essays", "BarForge's defined essay-grading offer: <b>8 essay slots</b>. Pick any published essay from the archive for a slot, write it timed, then grade it in the Rubric Essay Grader — Issue, Rule, Analysis, Conclusion, and Organization, measured against the essay's official calls and its two published sample answers. <b>Honest label:</b> this is <b>rubric + model-answer grading</b>. This app has no AI backend reading your text and no human attorneys — there is no automatic AI grading and no attorney grading here, and nothing in this app claims otherwise.");
    h += card('<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><span class="bf16-chip ' + (gradedCount >= 8 ? "good" : "") + '">' + gradedCount + ' of 8 slots graded</span><span class="bf16-chip">Unlimited extra self-grading in the Rubric Grader</span></div>'
      + '<div style="font-size:13.5px;line-height:1.65;margin-top:8px;">How a slot works: 1) Claim a slot with an essay. 2) Write it — 30 minutes, in the grader or the Timed Essay Practice view. 3) Grade it in the Rubric Essay Grader and mark the slot graded here. Slots are tracked in this browser. When all 8 are graded, keep going — the grader itself has no limit; the set of 8 is the defined core offer, the way other courses define theirs.</div>');
    slots.forEach(function (s, i) {
      h += '<div class="bf16-card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;"><b>Slot ' + (i + 1) + '</b>'
        + (s ? '<span class="bf16-chip ' + (s.status === "graded" ? "good" : "warn") + '">' + (s.status === "graded" ? "Graded" : "Claimed — not yet graded") + '</span>' : '<span class="bf16-chip">Open</span>') + '</div>'
        + (s ? '<div style="font-size:14px;line-height:1.6;margin-top:6px;"><b>' + esc(s.exam) + ' · Essay ' + s.n + ' — ' + esc(s.subj) + '</b><br><span style="opacity:.85;">' + esc(firstSentences(s.hook, 2)) + '</span></div>'
          + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">' + btn("Grade it in the Rubric Essay Grader", "bfGo14('grader14')") + (s.status !== "graded" ? btn("Mark this slot graded", "bf16SlotGraded(" + i + ")") : "") + btn("Release the slot", "bf16SlotClear(" + i + ")") + '</div>'
        : '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center;"><select class="bf16-sel" id="bf16-slot-' + i + '" style="flex:1;min-width:220px;">' + essays.slice(0, 117).map(function (e, ei) { return '<option value="' + ei + '">' + esc(e.exam) + ' · Essay ' + e.n + ' — ' + esc(e.subj) + '</option>'; }).join("") + '</select>' + btn("Claim this slot", "bf16SlotClaim(" + i + ")") + '</div>')
        + '</div>';
    });
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Open the Rubric Essay Grader", "bfGo14('grader14')") + btn("Essay Archive — all 117 essays", "bfGo13('arch13')") + btn("Timed Essay Practice", "bfGo2('essays')") + '</div>';
    return h;
  }
  window.bf16SlotClaim = function (i) {
    var essays = fullEssays(); var ei = parseInt(val("bf16-slot-" + i), 10) || 0; var e = essays[ei]; if (!e) return;
    var slots = essaySlots(); slots[i] = { exam: e.exam, n: e.n, subj: e.subj, hook: e.hook || "", status: "claimed", ts: Date.now() };
    b16Set("bf16-essayslots", slots); markActivity(); toast("Slot " + (i + 1) + " claimed — " + e.exam + " Essay " + e.n + "."); window.bfGo16("grading16");
  };
  window.bf16SlotGraded = function (i) { var slots = essaySlots(); if (slots[i]) { slots[i].status = "graded"; slots[i].gradedTs = Date.now(); } b16Set("bf16-essayslots", slots); markActivity(); toast("Slot " + (i + 1) + " marked graded."); window.bfGo16("grading16"); };
  window.bf16SlotClear = function (i) { var slots = essaySlots(); slots[i] = null; b16Set("bf16-essayslots", slots); window.bfGo16("grading16"); };

  /* ==========================================================================
     P0-4 · NEXTGEN DEPTH — hand-written integrated sets, performance tasks,
     and short-answer items. Every set below was written individually for
     this layer: its own fact pattern, its own questions, its own answers.
     Original BarForge practice material — not NCBE-licensed content.
     ========================================================================== */
  var NG_SETS = [
    { id: "ng1", title: "The Midnight Traffic Stop", subjects: "Criminal Procedure · Evidence",
      facts: "At 1:40 a.m., Trooper Ruiz sees a sedan cross the fog line twice on an interstate and stops it. The driver, Osei, produces a valid license; a records check comes back clean. Ruiz asks Osei to step out, then asks, 'Mind if I look in the trunk?' Osei says, 'I would rather you didn't.' Ruiz calls a drug dog, which arrives 25 minutes later — the stop has now lasted 40 minutes — and alerts on the trunk. Inside are two kilos of cocaine in a duffel. At the station, after Miranda warnings and a signed waiver, Osei says, 'Maybe I should talk to a lawyer before I say more.' The detective keeps questioning and Osei admits he was paid to drive the car. At trial the State also offers a text from Osei's phone, obtained without a warrant from the phone seized at arrest: 'package delivered friday, same spot.'",
      items: [
        { kind: "mcq", prompt: "The extension of the stop for the dog sniff was:", options: ["Lawful, because a dog sniff is not a search and may always be added to a traffic stop", "Unlawful, unless the trooper had reasonable suspicion of drug activity or the sniff did not extend the stop beyond its mission", "Lawful, because crossing the fog line supplied probable cause for the entire investigation", "Unlawful, because a dog sniff always requires a warrant"], correct: 1, expl: "Under Rodriguez v. United States, a stop may not be extended beyond the time reasonably required for its mission (license, inspection, records) absent reasonable suspicion or consent. A dog sniff is not part of the ordinary mission. The fog-line violation justified the stop, not an open-ended detention; nothing before the dog arrived suggested drugs." },
        { kind: "mcq", prompt: "Osei's statement 'Maybe I should talk to a lawyer before I say more' — under Davis v. United States, the detective:", options: ["Had to stop questioning, because any mention of a lawyer invokes Miranda", "Could continue, because the statement was not an unambiguous invocation of the right to counsel", "Had to stop, but could resume after a 14-day break", "Could continue only after re-administering Miranda warnings"], correct: 1, expl: "Davis requires an unambiguous, unequivocal invocation of the Miranda right to counsel. 'Maybe I should talk to a lawyer' is ambiguous, so officers may continue (they may, but need not, ask clarifying questions). A clear statement — 'I want a lawyer' — would cut off questioning until counsel is provided or the suspect reinitiates." },
        { kind: "mcq", prompt: "The warrantless search of the text messages on the seized phone was:", options: ["Lawful as a search incident to arrest", "Lawful because Osei had no expectation of privacy in texts he sent", "Unlawful under Riley v. California, which requires a warrant to search digital information on a cell phone seized at arrest", "Unlawful only because the phone was passcode-protected"], correct: 2, expl: "Riley v. California holds that police generally may not search digital information on a cell phone seized from an arrestee without a warrant — the search-incident rationale (officer safety, evidence destruction) does not extend to digital data, and the privacy interests are immense. The State needed a warrant for the phone's contents." },
        { kind: "sa", prompt: "Short answer: Osei refused consent to search the trunk. The State argues the refusal itself gave the trooper reasonable suspicion to extend the stop. Is that right? Answer in 2–3 sentences.", model: "No. Exercising a constitutional right — refusing consent — cannot itself supply reasonable suspicion; if refusal justified detention, the right would be hollow. Reasonable suspicion must rest on specific, articulable facts about criminal activity (here, none existed before the dog arrived), though nervousness, travel plans, and similar facts may contribute when they exist." },
        { kind: "sa", prompt: "Short answer: The cocaine is the fruit of the unlawful extension. The State argues it would inevitably have been discovered because an inventory search of the impounded car was scheduled. What must the State show, and who bears the burden?", model: "The State bears the burden of proving inevitable discovery by a preponderance: that lawful means (here, a lawful impoundment plus an inventory search conducted under standardized procedures) would in fact have led to the same evidence. A merely speculative or unscheduled inventory is not enough — the impoundment decision itself must be lawful and non-investigative, and the inventory must follow standardized criteria (Nix v. Williams; Florida v. Wells)." }
      ] },
    { id: "ng2", title: "The Lake House, the Lease, and the Split", subjects: "Real Property · Family Law",
      facts: "Marta and Dev married in 2015 in New York. In 2018 Marta inherited a lake house from her aunt and kept title in her name alone; the couple spent most summers there, and in 2020 they used $60,000 from their joint savings account to replace its roof and add a dock. In 2023, without telling Dev, Marta signed a three-year lease of the lake house to a tenant at fair market rent and has kept the rent in a new account in her name. In 2026 Dev files for divorce. Marta argues the lake house, the rent, and the new account are all her separate property. Dev argues the $60,000 of marital funds 'transmuted' the whole house into marital property.",
      items: [
        { kind: "mcq", prompt: "The lake house itself is best classified as:", options: ["Marital property, because the couple used it as a family home", "Separate property, because it was acquired by inheritance and kept in Marta's name — but the appreciation attributable to marital funds and efforts is a marital claim", "Marital property, because marital funds paid for improvements", "Separate property including all appreciation, because title never changed"], correct: 1, expl: "Under DRL § 236B(1)(d), property acquired by inheritance is separate property, and separate property does not become marital merely because the couple used it or because title stayed put. But where marital funds or a spouse's efforts increase a separate asset's value, the marital estate acquires a claim to that share of the appreciation — the asset itself remains separate; the increase is what is divided." },
        { kind: "mcq", prompt: "Dev's transmutation argument — that spending $60,000 of marital funds converted the entire house — should:", options: ["Succeed, because commingling any marital funds transmutes the whole asset", "Fail as to the whole house; transmutation requires conduct showing intent to make the asset marital (such as retitling jointly), while the marital funds support a reimbursement or appreciation claim instead", "Succeed, because the lease shows Marta treated the house as an investment of the marriage", "Fail entirely, and Dev recovers nothing for the $60,000"], correct: 1, expl: "Transmutation turns on conduct evidencing an intent to convert separate property into marital property — classically, transferring title into joint names. Spending marital money on a separate asset, without more, does not convert the asset; it gives the marital estate an equitable claim (reimbursement or a share of appreciation), which is exactly the remedy that fits the $60,000 roof and dock." },
        { kind: "mcq", prompt: "The rent Marta collected during the marriage and saved is:", options: ["Her separate property, because it flows from a separate asset", "Marital property to the extent it is income earned and accumulated during the marriage and before commencement of the action, subject to equitable distribution", "Dev's property, because Marta concealed it", "Outside the divorce entirely, because the lease was Marta's contract alone"], correct: 1, expl: "Income produced during the marriage — including rents collected and saved before the action was commenced — is generally marital property subject to equitable distribution, even when the underlying asset is separate; concealment affects credibility and the distribution factors, not the classification. The lease being in Marta's name alone does not remove marital-period income from the marital estate." },
        { kind: "sa", prompt: "Short answer: The lease runs two years beyond the divorce judgment. Does the tenant's lease survive the divorce, and can Dev force the tenant out as part of the judgment? Answer in 2–3 sentences.", model: "The lease survives: Marta owned the house and had full power to lease her separate property, and a bona fide tenant's leasehold is not extinguished by the owner's divorce. Dev's remedy runs against Marta and the marital estate (classification and distribution of the rent), not against the tenant, who took a valid three-year leasehold at fair rent and keeps possession for its term." },
        { kind: "sa", prompt: "Short answer: Name the distribution framework the court applies to the marital share here, and two statutory factors that cut in opposite directions on these facts.", model: "Equitable distribution under DRL § 236B(5): the court classifies property, values the marital share, then distributes it equitably — not necessarily equally — under the § 236B(5)(d) factors. Cutting for Dev: his indirect contributions as a spouse to the marriage and the marital funds spent improving Marta's asset. Cutting for Marta: the property's source in her inheritance and her separate ownership, plus the parties' respective economic circumstances; her concealment of the rent cuts back the other way on credibility and dissipation." }
      ] },
    { id: "ng3", title: "The Permit, the Park, and the Parade", subjects: "Constitutional Law · Civil Procedure",
      facts: "The City of Alden requires a permit for any 'parade or assembly of 25 or more persons' on city streets, granted or denied 'as the Parks Director deems consistent with public order,' with no deadline for a decision and a $300 fee the Director may waive 'for worthy causes.' A student group, River City Readers, applied to march downtown supporting public libraries. Six weeks passed with no answer; the fee was not waived, though it had been waived the month before for a veterans' parade. The Readers marched anyway — 60 people, peacefully, on the sidewalk, obeying traffic signals. Their leader was cited under the ordinance. The Readers also sue in federal court: their complaint names the City and asks the court to 'order the City to respect the First Amendment.' No member alleges any plan to march again.",
      items: [
        { kind: "mcq", prompt: "The ordinance's deepest constitutional defect is:", options: ["It charges any fee at all for a parade", "It gives the Director standardless discretion to grant, deny, delay, and price speech — a classic unbridled-discretion prior restraint", "It applies to assemblies of 25 or more, which is too low a threshold", "It regulates the sidewalk, which is not a public forum"], correct: 1, expl: "Permit schemes for speech in traditional public forums must use narrow, objective, definite standards; discretion to decide what is 'consistent with public order' or 'worthy,' with no decision deadline, is the unbridled discretion condemned from Lovell and Hague through Forsyth County. A reasonable, content-neutral fee tied to administrative cost can be lawful — discretion is the poison, not the fee itself. Sidewalks are the archetypal traditional public forum." },
        { kind: "mcq", prompt: "The federal complaint, as pleaded, is most vulnerable on:", options: ["Subject-matter jurisdiction, because constitutional claims belong in state court", "Standing / justiciability: a bare request to 'respect the First Amendment,' with no alleged plan to march again, pleads no concrete, redressable injury for prospective relief", "The Eleventh Amendment, because a city is an arm of the state", "Venue, because the march happened downtown"], correct: 1, expl: "Federal-question jurisdiction exists, and municipalities are not arms of the state for Eleventh Amendment purposes. The pleading problem is Article III: prospective relief requires a real and immediate threat of repeated injury (City of Los Angeles v. Lyons) — a past citation plus no intent to march again, and a prayer that asks for an attitude rather than relief against enforcement, invites dismissal. The citation itself, if challenged, would supply a concrete controversy." },
        { kind: "mcq", prompt: "The unequal fee waiver — waived for the veterans' parade, not for the Readers — matters because:", options: ["Any difference in fees is automatically a denial of equal protection and irrelevant to the First Amendment claim", "It is evidence the scheme operates with content-based discretion: fees and waivers that turn on the message are subject to strict scrutiny and support the prior-restraint attack", "It proves the Readers were entitled to march without any permit", "It converts the ordinance into a bill of attainder"], correct: 1, expl: "Forsyth County v. Nationalist Movement struck down a fee that varied with the administrator's estimate of listener reaction — cost and waiver decisions may not turn on content. A waiver granted to one message and denied to another, under a 'worthy causes' standard, shows the discretion in operation and strengthens both the facial prior-restraint claim and an as-applied content-discrimination claim." },
        { kind: "sa", prompt: "Short answer: Could Alden lawfully require a permit at all for a 60-person sidewalk march? State the governing framework in 2–3 sentences.", model: "Yes, if the scheme is constitutional: content-neutral time, place, and manner rules in a traditional public forum are valid if narrowly tailored to significant government interests (traffic flow, competing uses, public safety) and they leave open ample alternative channels. The permit law itself must also cabin discretion with objective standards, a prompt decision deadline, and prompt judicial review — the procedural safeguards a licensing scheme for speech requires." },
        { kind: "sa", prompt: "Short answer: The leader argues she cannot be punished because the ordinance is unconstitutional on its face. When may a person who never obtained a permit — and here, never received an answer — still be punished under a licensing scheme? Answer in 2–3 sentences.", model: "A person may generally be punished for violating a valid, constitutionally applied licensing law even without applying, but not for violating a law that is unconstitutional on its face for unbridled discretion — a speaker may ignore an invalid licensing scheme and assert its invalidity as a defense (Shuttlesworth; Lovell). The exception is a scheme that is merely applied in an unconstitutional way or that carries adequate standards: then the speaker must ordinarily apply and challenge the denial. Here the standardless scheme, plus six weeks of official silence, supports the facial defense." }
      ] },
    { id: "ng4", title: "The Brewery, the Bottles, and the Bylaws", subjects: "Business Associations · Contracts",
      facts: "Three friends form Harbor Brewing LLC in New York and sign an operating agreement providing: profits split equally; 'no member may bind the LLC on any contract over $25,000 without a majority vote'; and disputes 'resolved by the members in good faith.' Member Ana, without any vote, signs a two-year contract with a supplier for $90,000 of custom bottles labeled with the LLC's logo. The supplier knows nothing about the operating agreement. The bottles arrive, are unusable because Ana approved the wrong size, and the LLC refuses to pay. Meanwhile Member Ben has been quietly diverting LLC catering clients to his own separate company. The third member, Cara, wants the LLC dissolved.",
      items: [
        { kind: "mcq", prompt: "As between the LLC and the supplier, the bottle contract is most likely:", options: ["Void, because Ana exceeded her authority under the operating agreement", "Enforceable against the LLC: a member of a member-managed LLC is its agent for apparently carrying on the business, and the supplier had no knowledge of the internal limit", "Enforceable only up to $25,000", "Voidable at the supplier's election because the bottles were the wrong size"], correct: 1, expl: "In a member-managed LLC, each member is an agent of the LLC for the purpose of its business, and acts in the ordinary course bind the LLC unless the member had no authority AND the third party knew it. Buying labeled bottles is ordinary-course for a brewery; the $25,000 cap is an internal limit the supplier did not know about. The cap matters internally — Ana may answer to the LLC — not against the innocent supplier. The wrong size is a performance/revocation-of-acceptance issue between the parties, not a voidness rule." },
        { kind: "mcq", prompt: "Ben's diversion of catering clients is best analyzed as:", options: ["Lawful competition, because LLC members owe no duties to each other", "A breach of the duty of loyalty (usurping an LLC opportunity and competing with the LLC), exposing Ben to disgorgement of his profits from the diverted clients", "A breach of the duty of care only, because he acted quietly", "A criminal usurpation, because the clients 'belonged' to the LLC"], correct: 1, expl: "Members of a member-managed LLC owe fiduciary duties of loyalty and care. Secretly diverting the LLC's clients to a wholly owned side company is the paradigm loyalty breach — self-dealing and usurpation of company opportunity — and the standard remedy includes disgorgement of the diverted profits. That the diversion was quiet goes to concealment, not to reducing it to a care claim." },
        { kind: "mcq", prompt: "Cara's path to dissolution is strongest as:", options: ["An automatic right: any member may dissolve an LLC at will on notice", "A judicial dissolution petition on the ground that it is not reasonably practicable to carry on the business in conformity with the operating agreement, supported by the deadlock-level misconduct and breaches shown", "A vote she can win alone, because she is the only non-breaching member", "A claim in federal court under diversity, because the LLC is a citizen of every member's state and she prefers that forum"], correct: 1, expl: "New York LLC Law § 702 judicial dissolution asks whether it is not reasonably practicable to carry on the business in conformity with the articles or operating agreement — the standard applied in cases of deadlock, internal dissension, and fiduciary breakdown. There is no at-will unilateral dissolution for a term/operating-agreement LLC, and Cara alone is not a majority. (The citizenship point is real for LLCs, but it answers a forum question, not a dissolution ground.)" },
        { kind: "sa", prompt: "Short answer: Internally, what is Ana's exposure for signing the $90,000 contract, and what must the LLC show? Answer in 2–3 sentences.", model: "Ana breached the operating agreement's express $25,000 authority limit and, with it, her duty to act within her authority and in good faith toward the LLC. The LLC must show the limit, the absence of a majority vote, and its loss — the amount it must pay the supplier for bottles it cannot use — and Ana's recovery exposure is that loss (with any salvage value of the bottles credited). Her good-faith belief that the deal was wise is no defense to exceeding a clear contractual cap." },
        { kind: "sa", prompt: "Short answer: The supplier, having delivered nonconforming bottles (wrong size), faces the LLC's rejection two weeks after delivery — the LLC used 200 bottles at a launch party before noticing. Can the LLC still revoke acceptance? Answer in 2–3 sentences.", model: "Possibly, under UCC 2-608: revocation of acceptance requires a nonconformity that substantially impairs the lot's value to the buyer, acceptance without discovery (or induced by the seller's assurances), and revocation within a reasonable time after discovery and before any substantial change in the goods' condition not caused by their defects. Using 200 bottles cuts both ways — it may show the impairment was not substantial for those bottles, and post-discovery use can waive revocation as to them — but if the wrong size genuinely impaired the custom-labeled lot and the LLC acted promptly on discovering it, revocation as to the unused balance remains available." }
      ] }
  ];
  var NG_PTS = [
    { id: "pt1", title: "Performance Task — The Eviction File (Civil Procedure / Property)", mins: 90,
      file: "FILE: Your client, landlord Priya Nair, owns a Brooklyn two-family house. Her tenant in Unit 2, Mr. Okafor, is four months behind on rent ($2,400/month). The lease expired two months ago; Mr. Okafor remains in possession and pays nothing. Last week Ms. Nair changed the locks while he was at work; he slept at a friend's home for two nights, then a housing court judge ordered her to restore access. She now asks: (1) how she lawfully recovers possession and the arrears; (2) whether the lockout exposes her to damages; (3) whether she may apply his $2,400 security deposit to the arrears now. A statute excerpt in the file provides: RPAPL 711–749 (summary proceedings), RPAPL 768 (unlawful eviction; treble damages for forcible or unlawful entry), General Obligations Law 7-108 (security deposits held in trust; commingling prohibited; deposit may not exceed one month's rent).",
      task: "Write a client advice memorandum (outline form is acceptable in this practice task): (1) the correct proceeding, predicate notices, and forum; (2) the lockout's consequences and how to mitigate them; (3) the deposit answer. Cite the file's authorities for every proposition.",
      rubric: ["Names a summary nonpayment/holdover proceeding in Housing Court as the only lawful route to possession — self-help is barred", "Identifies the predicate rent demand (RPAPL 711(2), 14 days) and, for the expired lease, a termination notice before a holdover petition", "Lockout analysis: unlawful eviction under RPAPL 768, exposure to treble damages and restoration — advises immediate documented restoration and no repetition", "Deposit: held in trust under GOL 7-108; may not be applied to arrears during the tenancy at the landlord's unilateral election; applied/accounted at surrender with an itemized statement within 14 days", "Flags the arrears arithmetic: 4 × $2,400 = $9,600, and separates possession relief from the money judgment"] },
    { id: "pt2", title: "Performance Task — The Noncompete Letter (Contracts / Business Associations)", mins: 90,
      file: "FILE: Your firm represents Dana Cole, a senior sales engineer who just resigned from Vertex Systems, a New York software company, to join a rival. Her Vertex employment agreement contains: a 24-month, nationwide covenant not to 'work in any capacity for any competitor of Vertex'; a 12-month customer non-solicitation clause limited to customers she personally served; and a confidentiality clause covering Vertex's source code and pricing algorithms, which she never accessed in her role. Vertex's lawyer writes that it will 'enforce the agreement in full.' Dana asks what she may lawfully do on day one at the rival, and what a court would likely do with each clause. File authorities: BDO Seidman v. Hirshberg (legitimate interests: trade secrets, confidential information, unique services; reasonableness of time/area); the rule that New York courts may partially enforce ('blue pencil') an overbroad covenant when the employer has not engaged in overreaching.",
      task: "Draft the advice section of a response memorandum: analyze each of the three clauses separately — enforceability, likely judicial treatment, and Dana's practical day-one rules. Close with the two settlement postures you recommend she authorize.",
      rubric: ["Noncompete: 24 months + nationwide + 'any capacity' is overbroad for a sales role; legitimate interest is thin where she held no trade secrets; likely unenforceable as written or partially enforced down", "Partial enforcement: explains blue-penciling under BDO Seidman and that it is discretionary — not a rescue the employer is entitled to", "Non-solicit: 12 months, limited to customers she personally served, is the clause most likely enforced as written — advises strict compliance", "Confidentiality: valid as to genuine confidential information, but she cannot be barred from using general skills and knowledge; notes she never accessed code or algorithms, narrowing Vertex's real claim", "Day-one rules are concrete (no soliciting listed customers, no Vertex documents or data, document independent work) and the memo separates legal risk from practical risk"] }
  ];
  var NG_SA = [
    { sid: "evidence", prompt: "Short answer (Evidence): A witness testifies she does not remember whether the light was red. Counsel shows her a signed statement she gave police an hour after the crash, and she says, 'Now I remember — it was red.' The statement is then offered into evidence by the proponent as an exhibit. Admissible as substantive evidence? Why or why not?", model: "No — not as substantive evidence on these facts. Refreshing recollection (FRE 612) lets a witness use a writing to revive memory; the writing itself is not thereby admitted, and the adverse party may inspect and cross-examine on it. The statement could come in substantively only under a hearsay route — recorded recollection (FRE 803(5)) requires that the witness now have insufficient recollection to testify fully and accurately, the opposite of what she just said; if admitted under 803(5) it may be read to the jury but not received as an exhibit unless offered by the adverse party." },
    { sid: "crim", prompt: "Short answer (Criminal Law): Dan decides to kill Vic, buys a rifle, drives to Vic's house, and waits in the bushes. A patrol car passes; Dan panics, drives home, and sells the rifle the next day. Vic is never harmed. Dan is charged with attempted murder. Result?", model: "Guilty of attempt in most jurisdictions if the fact-finder credits the steps: attempt requires intent to commit the target crime plus a substantial step (Model Penal Code) or conduct beyond mere preparation / dangerously close (common law). Buying the rifle alone is preparation, but lying in wait at the victim's home, armed, is the classic substantial step that corroborates the intent. His later abandonment is no defense once the attempt is complete — renunciation under the MPC must be complete, voluntary, and occur before the attempt is consummated; here the attempt was already complete when he waited, armed, and the 'renunciation' was prompted by the patrol car, which also undercuts voluntariness." },
    { sid: "torts", prompt: "Short answer (Torts): A surgeon operates on the wrong knee despite the patient's signed consent for the other knee, causing harm. The patient sues only for negligence, pleading no battery. The surgeon moves to dismiss because 'this is really a battery case.' Result and reasoning?", model: "The motion fails. Lack of consent to the procedure actually performed can sound in battery (no consent at all to that touching), but where a patient consented to treatment and the claim is that the physician performed it badly or on the wrong site through carelessness, courts routinely allow the claim in negligence — and the plaintiff may elect the theory that fits the proof. Pleading negligence only also matters practically: negligence brings the medical standard of care, expert proof, and usually insurance coverage, while intentional-tort framing can defeat coverage. The court looks at the substance — a consent-scope error by a treating physician is litigated as malpractice in most jurisdictions." },
    { sid: "contracts", prompt: "Short answer (Contracts): A homeowner orally hires a contractor to renovate a kitchen for $40,000, work to take four months. The contractor finishes in full; the homeowner refuses to pay anything, citing the Statute of Frauds. Must the homeowner pay?", model: "Yes. Two independent reasons: first, the one-year provision of the Statute of Frauds is measured by whether performance within a year is possible by the contract's terms — a four-month job is performable within a year, so the oral contract is outside the one-year rule (and a services contract is not a sale of goods under UCC Article 2 in any event). Second, even where a writing is required, full performance by one party takes the contract out of the one-year provision under the majority rule, and restitution would in any event prevent the homeowner from keeping a finished kitchen for free." }
  ];

  function ngItems() { var out = []; NG_SETS.forEach(function (s) { s.items.forEach(function (it, ii) { out.push({ set: s, idx: ii, it: it }); }); }); return out; }
  function vNextGen() {
    var h = head("NextGen Depth — Integrated Sets, Performance Tasks & Short Answers", "New NextGen-format practice, hand-written for BarForge: 4 integrated question sets (each one fact pattern, mixed multiple-choice and short-answer items), 2 performance tasks with grading rubrics, and a short-answer bank. <b>Honest label:</b> this is original BarForge practice material written for this app — it is not NCBE-licensed content and no real exam questions are used. The simulator's original 25 integrated sets remain in NextGen QSets.");
    var N = S16.ng;
    if (N && N.mode === "set") {
      var s = NG_SETS.filter(function (x) { return x.id === N.id; })[0];
      h = head(s.title, esc(s.subjects) + " · Integrated set — read the facts, then work every item. Multiple-choice items check instantly; short answers reveal a model answer for self-grading.");
      h += card('<div style="font-weight:700;margin-bottom:6px;">Fact pattern</div><div style="font-size:14.5px;line-height:1.75;">' + esc(s.facts) + '</div>');
      s.items.forEach(function (it, ii) {
        var st = (N.state || {})[ii] || {};
        if (it.kind === "mcq") {
          h += '<div class="bf16-card"><b>Item ' + (ii + 1) + '.</b> <span style="font-size:14.5px;line-height:1.6;">' + esc(it.prompt) + '</span>'
            + it.options.map(function (o, oi) {
              var cls = "bf16-opt"; if (st.checked) { if (oi === it.correct) cls += " right"; else if (st.pick === oi) cls += " wrong"; } else if (st.pick === oi) cls += " sel";
              return '<button class="' + cls + '" onclick="bf16NgPick(' + ii + ',' + oi + ')">' + "ABCD"[oi] + '. ' + esc(o) + '</button>';
            }).join("")
            + (st.checked ? '<div class="bf16-why"><b>' + (st.pick === it.correct ? "Correct." : "Not quite.") + '</b> ' + esc(it.expl) + '</div>' : '<div style="margin-top:8px;">' + btn("Check this item", "bf16NgCheck(" + ii + ")") + '</div>')
            + '</div>';
        } else {
          h += '<div class="bf16-card"><b>Item ' + (ii + 1) + ' — short answer.</b> <span style="font-size:14.5px;line-height:1.6;">' + esc(it.prompt) + '</span>'
            + '<textarea class="bf16-ta" rows="4" placeholder="Write your answer here before revealing the model answer…" oninput="bf16NgText(' + ii + ',this.value)">' + esc(st.text || "") + '</textarea>'
            + (st.revealed ? '<div class="bf16-why"><b>Model answer:</b> ' + esc(it.model) + '<div style="margin-top:8px;">Self-grade: ' + [0, 1, 2].map(function (g) { return '<button class="bf16-btn' + (st.self === g ? " on" : "") + '" onclick="bf16NgSelf(' + ii + ',' + g + ')">' + ["Missed it", "Partly there", "Got it"][g] + '</button>'; }).join(" ") + '</div></div>' : '<div style="margin-top:8px;">' + btn("Reveal the model answer", "bf16NgReveal(" + ii + ")") + '</div>')
            + '</div>';
        }
      });
      h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Finish — score this set", "bf16NgFinish()") + btn("Back to all NextGen Depth", "bf16NgExit()") + '</div>';
      if (N.done) h += card('<b>Set scored.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Multiple choice: ' + N.mcRight + ' of ' + N.mcTotal + ' correct. Short answers self-graded: ' + N.saText + '. Your result was added to your analytics for these subjects.</div>');
      return h;
    }
    if (N && N.mode === "pt") {
      var p = NG_PTS.filter(function (x) { return x.id === N.id; })[0];
      var pst = N.state || {};
      h = head(p.title, "A performance task in the NextGen / MPT style — work from the file, produce the deliverable, then grade yourself against the rubric. Suggested time: " + p.mins + " minutes.");
      h += card('<div style="font-weight:700;margin-bottom:6px;">The file</div><div style="font-size:14px;line-height:1.75;">' + esc(p.file) + '</div>');
      h += card('<div style="font-weight:700;margin-bottom:6px;">Your task</div><div style="font-size:14px;line-height:1.7;">' + esc(p.task) + '</div>'
        + '<textarea class="bf16-ta" rows="12" placeholder="Write your deliverable here…" oninput="bf16PtText(this.value)">' + esc(pst.text || "") + '</textarea>'
        + '<div style="margin-top:10px;">' + (pst.revealed ? "" : btn("Reveal the grading rubric", "bf16PtReveal()")) + '</div>'
        + (pst.revealed ? '<div class="bf16-why"><b>Grade yourself against each point:</b>' + p.rubric.map(function (r, ri) { return '<label style="display:flex;gap:9px;align-items:flex-start;padding:6px 0;border-bottom:1px solid var(--border-color);cursor:pointer;"><input type="checkbox" ' + ((pst.marks || {})[ri] ? "checked" : "") + ' onchange="bf16PtMark(' + ri + ')" style="margin-top:3px;width:17px;height:17px;"><span style="font-size:13.5px;line-height:1.55;">' + esc(r) + '</span></label>'; }).join("") + '<div style="margin-top:8px;font-size:13.5px;">Checked: ' + Object.keys(pst.marks || {}).filter(function (k) { return pst.marks[k]; }).length + ' of ' + p.rubric.length + '</div></div>' : '')
        + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Finish this task", "bf16PtFinish()") + btn("Back to all NextGen Depth", "bf16NgExit()") + '</div>');
      return h;
    }
    h += '<div style="font-size:16px;font-weight:800;margin:14px 0 4px;">Integrated question sets</div><div class="bf16-grid">'
      + NG_SETS.map(function (s) { return card('<b>' + esc(s.title) + '</b><div style="font-size:13px;opacity:.8;margin:3px 0;">' + esc(s.subjects) + ' · ' + s.items.length + ' items (' + s.items.filter(function (i) { return i.kind === "mcq"; }).length + ' MCQ · ' + s.items.filter(function (i) { return i.kind === "sa"; }).length + ' short answer)</div><div style="font-size:13.5px;line-height:1.6;">' + esc(firstSentences(s.facts, 2)) + '</div><div style="margin-top:8px;">' + btn("Start this set", "bf16NgStart('" + s.id + "')") + '</div>'); }).join("") + '</div>';
    h += '<div style="font-size:16px;font-weight:800;margin:16px 0 4px;">Performance tasks</div><div class="bf16-grid">'
      + NG_PTS.map(function (p) { return card('<b>' + esc(p.title) + '</b><div style="font-size:13px;opacity:.8;margin:3px 0;">' + p.mins + ' minutes · rubric-graded</div><div style="font-size:13.5px;line-height:1.6;">' + esc(firstSentences(p.task, 2)) + '</div><div style="margin-top:8px;">' + btn("Start this task", "bf16PtStart('" + p.id + "')") + '</div>'); }).join("") + '</div>';
    h += '<div style="font-size:16px;font-weight:800;margin:16px 0 4px;">Short-answer bank</div>'
      + NG_SA.map(function (q, qi) {
        var st = (S16.saState || {})[qi] || {};
        return '<div class="bf16-card"><div style="font-size:14.5px;line-height:1.65;">' + esc(q.prompt) + '</div>'
          + '<textarea class="bf16-ta" rows="3" placeholder="Write your answer, then reveal the model…" oninput="bf16SaText(' + qi + ',this.value)">' + esc(st.text || "") + '</textarea>'
          + (st.revealed ? '<div class="bf16-why"><b>Model answer:</b> ' + esc(q.model) + '</div>' : '<div style="margin-top:8px;">' + btn("Reveal the model answer", "bf16SaReveal(" + qi + ")") + '</div>') + '</div>';
      }).join("");
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("The original 25 integrated sets", "bfGo14('qsets14')") + btn("Full simulator", "bfGo10('sim10')") + '</div>';
    return h;
  }
  function ngState(ii) { var N = S16.ng; N.state = N.state || {}; N.state[ii] = N.state[ii] || {}; return N.state[ii]; }
  window.bf16NgStart = function (id) { S16.ng = { mode: "set", id: id, state: {}, done: false }; markActivity(); window.bfGo16("nextgen16"); };
  window.bf16NgExit = function () { S16.ng = null; window.bfGo16("nextgen16"); };
  window.bf16NgPick = function (ii, oi) { var st = ngState(ii); if (st.checked) return; st.pick = oi; window.bfGo16("nextgen16"); };
  window.bf16NgText = function (ii, v) { ngState(ii).text = v; };
  window.bf16NgCheck = function (ii) { var st = ngState(ii); if (st.pick == null) { toast("Pick an answer first."); return; } st.checked = true; window.bfGo16("nextgen16"); };
  window.bf16NgReveal = function (ii) { ngState(ii).revealed = true; window.bfGo16("nextgen16"); };
  window.bf16NgSelf = function (ii, g) { ngState(ii).self = g; window.bfGo16("nextgen16"); };
  window.bf16NgFinish = function () {
    var N = S16.ng; var s = NG_SETS.filter(function (x) { return x.id === N.id; })[0]; if (!s) return;
    var mcT = 0, mcR = 0, sa = [];
    s.items.forEach(function (it, ii) { var st = (N.state || {})[ii] || {}; if (it.kind === "mcq") { mcT++; st.checked = true; if (st.pick === it.correct) mcR++; } else { sa.push(st.self === 2 ? "got it" : st.self === 1 ? "partly there" : st.self === 0 ? "missed" : "not graded"); } });
    N.done = true; N.mcRight = mcR; N.mcTotal = mcT; N.saText = sa.length ? sa.join(", ") : "none";
    s.subjects.split("·").forEach(function (nm) { nm = nm.trim(); var sd = subjData().filter(function (x) { return x.name === nm; })[0]; if (sd && mcT) logQStats(sd.id, sd.name, "NextGen Depth — " + s.title, Math.ceil(mcT / s.subjects.split("·").length), Math.ceil((mcT - mcR) / s.subjects.split("·").length)); });
    window.bfGo16("nextgen16");
  };
  window.bf16PtStart = function (id) { S16.ng = { mode: "pt", id: id, state: { text: "", marks: {} } }; markActivity(); window.bfGo16("nextgen16"); };
  window.bf16PtText = function (v) { if (S16.ng) S16.ng.state.text = v; };
  window.bf16PtReveal = function () { if (S16.ng) { S16.ng.state.revealed = true; window.bfGo16("nextgen16"); } };
  window.bf16PtMark = function (ri) { if (S16.ng) { S16.ng.state.marks = S16.ng.state.marks || {}; S16.ng.state.marks[ri] = !S16.ng.state.marks[ri]; window.bfGo16("nextgen16"); } };
  window.bf16PtFinish = function () { markActivity(); toast("Performance task finished — your rubric marks are on screen. The draft text stays in the box if you leave and return during this session."); S16.ng = null; window.bfGo16("nextgen16"); };
  window.bf16SaText = function (qi, v) { S16.saState = S16.saState || {}; (S16.saState[qi] = S16.saState[qi] || {}).text = v; };
  window.bf16SaReveal = function (qi) { S16.saState = S16.saState || {}; (S16.saState[qi] = S16.saState[qi] || {}).revealed = true; markActivity(); window.bfGo16("nextgen16"); };

  /* ==========================================================================
     P0-5 · FREE PREVIEW — one free sample module per subject + free MPRE.
     The whole app is free and public; these modules are the no-commitment
     front door: a real mini-lesson and real questions from each subject.
     ========================================================================== */
  function previewQuestions(sid) {
    var sd = subjData().filter(function (x) { return x.id === sid; })[0];
    if (!sd || !sd.chapters || !sd.chapters.length) return [];
    try { var bank = getLectureQuestionBank(sid, sd.chapters[0].num, sd.chapters[0].title); return bank.slice(0, 3); } catch (e) { return []; }
  }
  function vPreview() {
    var sid = S16.prevSid || "civpro";
    var sd = subjData().filter(function (x) { return x.id === sid; })[0];
    var docs = doctrines().filter(function (d) { return d.s === sid; }).slice(0, 3);
    var qs = previewQuestions(sid);
    var h = head("Free Preview — Sample Modules", "No sign-in, no commitment: one free sample module for each of the 9 NextGen subjects, plus the free MPRE crash course. Every module is real BarForge content — a mini-lesson from the subject's own doctrine library and real practice questions from its first chapter. The full app is free and public; the preview is simply the fastest way to sample it the way the big courses let you sample theirs.");
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + SUBJ_IDS.map(function (id) { return '<button class="bf16-btn' + (id === sid ? " on" : "") + '" onclick="bf16PrevSet(\'' + id + '\')">' + esc(subjName(id)) + '</button>'; }).join("") + '</div>';
    if (sd) {
      h += card('<div style="font-size:18px;font-weight:800;">' + esc(sd.name) + ' — free sample module</div>'
        + '<div style="font-size:13px;opacity:.8;margin:3px 0 8px;">The full subject in BarForge: ' + (sd.chapters || []).length + ' chapters, lectures, resources, briefs, tests and flashcards. This module samples Chapter ' + (sd.chapters[0] ? sd.chapters[0].num : 1) + ' — ' + esc(sd.chapters[0] ? sd.chapters[0].title : "") + '.</div>'
        + '<div style="font-weight:700;margin:10px 0 4px;">Mini-lesson — three rules this subject lives on</div>'
        + docs.map(function (d) { return '<div style="padding:8px 0;border-bottom:1px solid var(--border-color);"><b>' + esc(d.t) + '</b><div style="font-size:14px;line-height:1.65;margin-top:2px;">' + esc(firstSentences(d.r, 2)) + '</div><div style="font-size:13.5px;line-height:1.6;opacity:.88;margin-top:3px;"><i>Example:</i> ' + esc(d.cx) + '</div></div>'; }).join("")
        + '<div style="font-weight:700;margin:12px 0 4px;">Try it — real questions from Chapter ' + (sd.chapters[0] ? sd.chapters[0].num : 1) + '</div>'
        + (qs.length ? qs.map(function (q, qi) {
          var st = (S16.prevQ || {})[sid + ":" + qi] || {};
          return '<div style="padding:8px 0;border-bottom:1px solid var(--border-color);"><div style="font-size:14px;line-height:1.6;">' + esc(String(q.stem).replace(/^\d+\.\s*/, "")) + '</div>'
            + q.options.map(function (o, oi) { var cls = "bf16-opt"; if (st.checked) { if ((q.correctIndices || []).indexOf(oi) !== -1) cls += " right"; else if (st.pick === oi) cls += " wrong"; } else if (st.pick === oi) cls += " sel"; return '<button class="' + cls + '" onclick="bf16PrevPick(' + qi + ',' + oi + ')">' + "ABCDEF"[oi] + '. ' + esc(o) + '</button>'; }).join("")
            + (st.checked ? '<div class="bf16-why">' + esc(q.explanation) + '</div>' : '<div style="margin-top:6px;">' + btn("Check", "bf16PrevCheck(" + qi + ")") + '</div>') + '</div>';
        }).join("") : '<div style="font-size:13.5px;">Questions for this chapter load inside the subject — open it below.</div>')
        + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;"><button class="bf16-btn primary" onclick="bf16OpenSubject(\'' + sid + '\')">Open the full ' + esc(sd.name) + ' subject — free</button>' + btn("One-Sheet for this subject", "bf16SheetGo('" + sid + "')") + btn("Micro-Lesson for this subject", "bfGo16('micro16')") + '</div>');
    }
    h += card('<div style="font-weight:700;">Free MPRE crash course</div><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">The MPRE section — hub, timed 60-question exam, Ethics Lab, and the Model Rules library with official full text — is free in BarForge, the way the big courses bundle a free MPRE course. Start here:</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("MPRE Hub", "bfGo12('mpre12')") + btn("MPRE Timed Exam", "bfGo12('mpreexam12')") + btn("Model Rules Library", "bfGo12('rules12')") + '</div>');
    return h;
  }
  window.bf16PrevSet = function (sid) { S16.prevSid = sid; window.bfGo16("preview16"); };
  window.bf16PrevPick = function (qi, oi) { S16.prevQ = S16.prevQ || {}; var k = (S16.prevSid || "civpro") + ":" + qi; (S16.prevQ[k] = S16.prevQ[k] || {}).pick = oi; window.bfGo16("preview16"); };
  window.bf16PrevCheck = function (qi) { S16.prevQ = S16.prevQ || {}; var k = (S16.prevSid || "civpro") + ":" + qi; var st = S16.prevQ[k] || {}; if (st.pick == null) { toast("Pick an answer first."); return; } st.checked = true; S16.prevQ[k] = st; markActivity(); window.bfGo16("preview16"); };
  window.bf16OpenSubject = function (sid) { try { openSubject(sid, 0, "lectures"); } catch (e) {} };
  window.bf16SheetGo = function (sid) { S16.sheetSid = sid; window.bfGo16("onesheet16"); };

  /* ==========================================================================
     P1-6 · SKILLS SCENARIOS — practical lawyering simulations. Each one is
     a hand-written client matter with three decision points; every choice
     gets immediate feedback tied to the governing rule.
     ========================================================================== */
  var SCEN = [
    { title: "The Angry Client and the Settlement Offer", skill: "Client counseling · Negotiation",
      setup: "You represent Rosa, injured when a delivery van ran a stop sign. Liability is clear; her medical bills are $38,000 and she missed two months of work. The insurer offers $95,000, expiring Friday. Rosa, furious at the insurer's adjuster, tells you: 'Reject it. I want my day in court.' Trial is realistically 14 months away, and a jury could award more — or less, if it discounts her soft-tissue claims.",
      steps: [
        { q: "Your first move is:", opts: ["Reject the offer immediately, as instructed — the client decides", "Counsel Rosa fully first: the offer's value against trial risk, timing, costs, and the chance of a lower verdict — then let her decide with that picture complete", "Accept the offer before it expires, because it is objectively fair"], correct: 1, fb: "The client sets the objectives and decides whether to settle (Model Rule 1.2(a)) — but only after the lawyer's duty of communication and candid advice (Rules 1.4, 2.1) is discharged. Rejecting on raw instruction without counseling abandons the adviser's role; accepting over her objection violates her authority. Counsel first, completely — including the advice she may not want to hear — then her decision controls." },
        { q: "Rosa asks: 'What would you do?' The best response:", opts: ["'I would take it' — a straight answer, nothing more", "Give your honest assessment with its reasons and uncertainties, in plain terms — including what trial would cost her in time, stress, and risk — and make clear the decision stays hers", "Refuse to say; a lawyer must never express a view on settlement"], correct: 1, fb: "Rule 2.1 expressly permits — and clients deserve — candid advice drawing on moral, economic, and practical factors, not just law. A bare 'take it' gives a conclusion without the reasoning she needs; refusing to advise at all misstates the rule. The craft is a recommendation she can test, delivered without pressure." },
        { q: "After full counseling Rosa still says reject. You:", opts: ["Reject the offer in writing before the deadline, confirm her decision and the advice given in a follow-up letter, and calendar the suit limitations date", "Tell her you cannot in conscience reject a fair offer and withdraw on the spot", "Let the offer lapse silently so she 'learns' the market"], correct: 0, fb: "Her informed decision controls. Professional practice protects both of you: communicate the rejection before expiry, memorialize the advice and her instruction in writing, and protect the limitations period. Withdrawal over a lawful client decision is not justified by disagreement, and letting an offer lapse by silence is a communication failure that can become a malpractice fact." }
      ] },
    { title: "The Document Dump", skill: "Discovery · E-Discovery judgment",
      setup: "Your client, a mid-size contractor, is sued for $1.2M over a failed project. The opponent demands 'all documents relating to the project.' Your client's project files span 40,000 emails, texts on personal phones, and a shared drive. A junior associate proposes producing everything unreviewed 'to show good faith,' and mentions that the client's project manager 'cleaned up his mailbox last month, before the suit.'",
      steps: [
        { q: "The mailbox cleanup is your first concern because:", opts: ["It is irrelevant — the duty to preserve starts when the complaint is filed", "The duty to preserve attaches when litigation is reasonably anticipated; deleting relevant email after that point risks spoliation sanctions up to adverse-inference instructions", "It only matters if the opponent can prove bad intent beyond a reasonable doubt"], correct: 1, fb: "The preservation duty arises when litigation is reasonably anticipated — often before suit. Under FRCP 37(e), loss of ESI that should have been preserved supports curative measures on prejudice, and adverse-inference or default sanctions on a finding of intent to deprive. Your immediate job: a litigation hold, in writing, today, and a quiet factual inquiry into what was deleted and whether it is recoverable." },
        { q: "On producing 'everything unreviewed,' you decide:", opts: ["Produce it all — volume is the opponent's problem", "Review for responsiveness, privilege, and confidentiality first; use search terms and sampling with the opponent's agreement where possible, and log withheld privileged material", "Withhold anything embarrassing, since 'relating to' is vague"], correct: 1, fb: "Unreviewed production waives privilege the hard way and buries your own case's story; blanket withholding invites a motion to compel and sanctions. The professional course is a defensible review protocol: responsiveness and privilege review, agreed search methodology, a privilege log, and a clawback agreement under FRE 502 where the court will enter one." },
        { q: "The texts on personal phones:", opts: ["Are outside discovery because the phones are personal", "Are discoverable if the client possesses or controls them and they are relevant — work texts on a BYOD phone are routinely ordered produced, proportionate to the case", "Must be imaged in full, including family photos, before anyone may object"], correct: 1, fb: "Control, not ownership, is the test: relevant work communications within the client's practical control are producible, subject to proportionality under Rule 26(b)(1). Full-device imaging of a personal phone is the disproportionate extreme courts usually reject; targeted collection of work threads is the norm." }
      ] },
    { title: "The Witness Who Wants to 'Help'", skill: "Interviewing · Ethics boundaries",
      setup: "In a fraud case, your client's former bookkeeper, now a key adverse witness, calls you directly and says she 'wants to set the record straight' and is willing to meet. She is represented by the opposing party's counsel in the same matter. Your client urges you to meet her 'before she changes her mind.'",
      steps: [
        { q: "The meeting:", opts: ["Take it — a willing witness may always be interviewed", "Must not happen: she is a represented person in this matter, and Rule 4.2 bars communicating about the matter without her counsel's consent or court order", "May happen if you do not take notes"], correct: 1, fb: "Model Rule 4.2 (and NY Rule 4.2) prohibits communicating about the subject of the representation with a person known to be represented, absent counsel's consent or legal authorization — her willingness does not cure it. Notes or no notes is irrelevant. The lawful routes: contact her counsel, or seek a court order." },
        { q: "Your client insists and says, 'Then I'll call her myself.' You:", opts: ["Say nothing — the client is not bound by the Rules", "Advise the client that you cannot use him to do what you may not do yourself (Rule 8.4(a)), and that the contact could taint the case and expose the testimony", "Give him a list of questions to ask"], correct: 1, fb: "Rule 8.4(a) bars violating the Rules through another's acts; scripting the client's call is the same violation with an extra step. Counsel the client on the rule and the practical fallout — exclusion, sanctions, credibility — and document the advice." },
        { q: "What you may lawfully do instead:", opts: ["Serve a subpoena / notice her deposition through counsel, and prepare to lock in her account under oath", "Hire an investigator to befriend her socially", "Send her an anonymous summary of your theory"], correct: 0, fb: "The deposition channel exists precisely for this: sworn testimony, on notice through her counsel, with cross-examination preserved. Investigator 'befriending' schemes and anonymous outreach are the same Rule 4.2/8.4 problem in costume." }
      ] },
    { title: "The Fee Fight Before It Starts", skill: "Engagement · Fees & scope",
      setup: "A restaurateur asks you to 'handle everything' for opening her second location: lease negotiation, liquor license, contractor dispute already simmering, and 'whatever comes up.' She wants to pay a single flat fee of $7,500 and start tomorrow. She is sophisticated but has never hired counsel.",
      steps: [
        { q: "The professional response to 'everything, flat fee, start tomorrow':", opts: ["Accept verbally and start — speed builds trust", "Slow down for a written engagement that defines scope matter by matter, prices each phase (or states a true flat scope), sets what is excluded, and covers retainer, billing, and termination", "Quote hourly for everything without any writing, since she is sophisticated"], correct: 1, fb: "Most fee disputes are scope disputes born at intake. NY practice (22 NYCRR 1215) requires a written engagement for most matters; beyond compliance, the letter is the counseling tool: it converts 'everything' into defined work, prices uncertainty honestly (phases, caps, or hourly within scope), and records the exclusions she will otherwise assume are included." },
        { q: "The contractor dispute is already 'simmering.' In the engagement you should:", opts: ["Fold it into the flat fee silently — it is probably small", "Treat it as its own matter with its own scope and fee basis, because litigation risk cannot be priced inside a transactional flat fee", "Promise to 'take care of it' and revisit later"], correct: 1, fb: "A live dispute carries open-ended cost and different duties (preservation, deadlines). Blending it into a flat transactional fee sets up either an uncompensated practice or an under-served client. Separate scope, separate pricing, and an immediate deadlines check are the competent moves." },
        { q: "She asks you to hold the $7,500 'in your account and use it as needed for all matters.' You:", opts: ["Agree — one pot is simpler", "Explain trust-account rules: unearned fees are client funds held in trust, earned fees are drawn as work is done, and funds for different matters are accounted separately", "Deposit it to the operating account since she consented"], correct: 1, fb: "Consent does not convert client funds into firm funds. Unearned retainers are trust property (Rule 1.15); commingling is a discipline classic. The explanation itself, given warmly at intake, is client counseling — it teaches her how the money is protected." }
      ] },
    { title: "The 4:45 p.m. Filing", skill: "Deadlines · Candor to the tribunal",
      setup: "At 4:45 p.m. on the last day to oppose a summary-judgment motion, you discover your brief cites a Court of Appeals case for a proposition the case actually rejected — your research memo inverted the holding. The correct law still supports a narrower argument, but the brief as drafted overstates your position. The partner says, 'File it; we'll fix it in the reply.'",
      steps: [
        { q: "The governing duty is:", opts: ["Zealous advocacy — file as drafted", "Candor to the tribunal (Rule 3.3): you may not knowingly offer a false statement of law; the citation must be corrected before filing, even at the cost of a weaker brief", "Confidentiality — the error is work product and need not be disclosed"], correct: 1, fb: "Rule 3.3(a)(2) bars knowingly making a false statement of law to a tribunal and requires disclosing directly adverse controlling authority the opponent has not disclosed. The fix is immediate: correct the citation, reframe to the narrower honest argument, and if the partner's instruction stands, the subordinate-lawyer rules (5.2) still do not excuse a clear violation." },
        { q: "The brief was already e-filed at 4:52 by a paralegal before you could stop it. Now you must:", opts: ["Say nothing unless the opponent notices", "Take prompt remedial measures: notify the court and opponent and file a corrected brief / errata, disclosing the error to the extent necessary to remedy it", "Blame the research memo in a letter to the judge"], correct: 1, fb: "Rule 3.3's duty continues to the conclusion of the proceeding and requires remedial disclosure when a false statement has been made. A prompt, plain correction protects the client's credibility — judges forgive errata; they remember concealment. Scapegoating staff in the filing adds nothing the rule requires." },
        { q: "The narrower honest argument still available should be:", opts: ["Abandoned — a corrected brief looks weak", "Made cleanly and confidently: accurate statement of the holding, then the factual and doctrinal distinctions that keep your client within it", "Buried in a footnote hoping the court skips it"], correct: 1, fb: "Candor and advocacy are not opposites: the strongest honest brief concedes the holding, then wins on scope and facts. Courts reward the lawyer whose citations they can trust — that credibility is a client asset across the whole case." }
      ] },
    { title: "Two Clients, One Closing", skill: "Conflicts · Joint representation",
      setup: "Brother and sister, the Patels, ask you to represent both in buying out their late father's business partner. Their interests look aligned — until the sister privately tells you she plans, after the buyout, to sell her share to an outside investor the brother distrusts, and asks you to keep that from him 'until the papers are signed.'",
      steps: [
        { q: "The joint representation now faces:", opts: ["Nothing new — siblings' plans are their own business", "A material conflict and a confidentiality collision: you cannot keep one joint client's material secret from the other while serving both; the engagement should have set — and now needs — a no-secrets rule between joint clients", "A problem only if the sale actually happens"], correct: 1, fb: "In joint representation, information material to the representation generally cannot be kept confidential between the joint clients — the standard engagement term is that confidences are shared within the joint representation. A secret that changes the brother's bargaining position makes loyal service to both impossible as structured; waiting for the sale makes it worse, not better." },
        { q: "Your next step is:", opts: ["Tell the brother immediately, breaking the sister's confidence", "Tell the sister you cannot hold the secret inside a joint representation; if she will not authorize disclosure, you likely must withdraw from representing both, explaining the limits of what you can say", "Keep the secret and finish the buyout quickly"], correct: 1, fb: "The textbook sequence: confront the confidence-holder with the terms of joint representation, seek consent to disclose, and if it is refused, withdraw — because you cannot un-know the fact while advising the brother. Withdrawal explanations are kept minimal to protect confidences (the 'noisy withdrawal' is the narrow exception, chiefly for fraud on the tribunal or in opinions)." },
        { q: "The lesson for the next joint engagement is:", opts: ["Never represent family members", "Paper the joint representation at intake: shared-confidences rule, what happens on conflict, and advance consent limits — agreed before the first secret exists", "Charge double"], correct: 1, fb: "Rule 1.7's informed consent, confirmed in writing, is where joint representations are won or lost. The intake conversation — 'anything one of you tells me about this matter, I must be free to share with the other; if a conflict matures, I may have to withdraw from both' — prevents exactly this trap." }
      ] }
  ];
  function vScenarios() {
    var h = head("Skills Scenarios — Practical Lawyering Simulations", "Six client matters, each with three decision points. Choose at each step and read the feedback before moving on — the skill is the judgment, not the doctrine recall. These are BarForge's practical-lawyering simulations, in the same family as the Lawyering Skills Drills.");
    var S = S16.scen;
    if (S) {
      var sc = SCEN[S.i], st = S.answers || {};
      h = head(sc.title, esc(sc.skill) + " — work the matter decision by decision.");
      h += card('<div style="font-weight:700;margin-bottom:6px;">The matter</div><div style="font-size:14.5px;line-height:1.75;">' + esc(sc.setup) + '</div>');
      sc.steps.forEach(function (step, si) {
        var a = st[si];
        h += '<div class="bf16-card"><b>Decision ' + (si + 1) + '.</b> <span style="font-size:14.5px;line-height:1.6;">' + esc(step.q) + '</span>'
          + step.opts.map(function (o, oi) { var cls = "bf16-opt"; if (a != null) { if (oi === step.correct) cls += " right"; else if (a === oi) cls += " wrong"; } else if (a === oi) cls += " sel"; return '<button class="' + cls + '" onclick="bf16ScenPick(' + si + ',' + oi + ')">' + "ABC"[oi] + '. ' + esc(o) + '</button>'; }).join("")
          + (a != null ? '<div class="bf16-why"><b>' + (a === step.correct ? "Sound judgment." : "Not the professional move — here is why.") + '</b> ' + esc(step.fb) + '</div>' : '')
          + '</div>';
      });
      var doneAll = sc.steps.every(function (_, si) { return st[si] != null; });
      var score = sc.steps.filter(function (step, si) { return st[si] === step.correct; }).length;
      if (doneAll) h += card('<b>Matter complete: ' + score + ' of ' + sc.steps.length + ' decisions matched the model.</b><div style="font-size:13.5px;margin-top:4px;">Re-run it any time — the feedback is the lesson.</div>');
      h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Restart this scenario", "bf16ScenStart(" + S.i + ")") + btn("All scenarios", "bf16ScenExit()") + '</div>';
      return h;
    }
    h += '<div class="bf16-grid">' + SCEN.map(function (sc, i) { return card('<b>' + esc(sc.title) + '</b><div style="font-size:13px;opacity:.8;margin:3px 0;">' + esc(sc.skill) + ' · 3 decisions</div><div style="font-size:13.5px;line-height:1.6;">' + esc(firstSentences(sc.setup, 2)) + '</div><div style="margin-top:8px;">' + btn("Work this matter", "bf16ScenStart(" + i + ")") + '</div>'); }).join("") + '</div>';
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Lawyering Skills Drills", "bfGo12('skills12')") + btn("Practical Lawyering", "bfGo13('prac13')") + '</div>';
    return h;
  }
  window.bf16ScenStart = function (i) { S16.scen = { i: i, answers: {} }; markActivity(); window.bfGo16("scenarios16"); };
  window.bf16ScenExit = function () { S16.scen = null; window.bfGo16("scenarios16"); };
  window.bf16ScenPick = function (si, oi) { if (!S16.scen) return; S16.scen.answers = S16.scen.answers || {}; if (S16.scen.answers[si] != null) return; S16.scen.answers[si] = oi; markActivity(); window.bfGo16("scenarios16"); };

  /* ==========================================================================
     P1-7 · CONFIDENCE CARDS & MYDECK — rate confidence on every card; the
     study order adapts (lowest confidence first); build your own deck.
     Confidence and MyDeck are saved in this browser.
     ========================================================================== */
  function coreCards16() { try { return CORE_FLASHCARDS || []; } catch (e) { return []; } }
  function confStore() { return b16Get("bf16-confidence", {}); }
  function myDeck() { return b16Get("bf16-mydeck", []); }
  function confDeck() {
    var cards = [];
    coreCards16().slice(0, 120).forEach(function (c, i) { cards.push({ key: "core:" + i, q: c.q, a: c.a, src: "Chapter deck" }); });
    b16Get("bf14-cards", []).forEach(function (c, i) { cards.push({ key: "qb:" + (c.id || i), q: c.q, a: c.a, src: "QBank Notebook" }); });
    myDeck().forEach(function (c) { cards.push({ key: "my:" + c.id, q: c.q, a: c.a, src: "MyDeck" }); });
    var conf = confStore();
    cards.forEach(function (c) { c.conf = conf[c.key] || 0; });
    cards.sort(function (a, b) { return a.conf - b.conf; });
    return cards;
  }
  function vConfidence() {
    var h = head("Confidence Cards & MyDeck", "Confidence-based learning: every time you flip a card, rate how sure you were — 1 (guessed) to 5 (could teach it). The deck re-orders itself so your lowest-confidence cards come back first, and cards you rate 5 twice retire to the back. Plus MyDeck: build your own deck, card by card. Confidence ratings and MyDeck are saved in this browser.");
    var C = S16.conf;
    if (C && C.active) {
      var deck = confDeck();
      if (!deck.length) { h += card('<p style="font-size:14px;line-height:1.7;">No cards available yet.</p>'); return h; }
      var idx = Math.min(C.idx || 0, deck.length - 1), c = deck[idx];
      h += card('<div style="font-size:12.5px;opacity:.78;">Adaptive order — lowest confidence first · Card ' + (idx + 1) + ' of ' + deck.length + ' · From: ' + esc(c.src) + (c.conf ? ' · Your confidence: ' + c.conf + '/5' : ' · Not rated yet') + '</div>'
        + '<div class="bf16-flip" onclick="bf16ConfFlip()"><div style="font-size:11px;font-weight:700;letter-spacing:.5px;opacity:.7;">' + (C.flip ? "ANSWER" : "QUESTION — TAP TO FLIP") + '</div><div style="font-size:16.5px;line-height:1.6;margin-top:10px;white-space:pre-wrap;">' + esc(C.flip ? c.a : c.q) + '</div></div>'
        + (C.flip ? '<div style="margin-top:12px;"><b style="font-size:13.5px;">How sure were you, honestly?</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="bf16-btn" onclick="bf16ConfRate(' + n + ')">' + n + (n === 1 ? " — guessed" : n === 5 ? " — could teach it" : "") + '</button>'; }).join("") + '</div></div>' : '')
        + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">' + btn("← Previous", "bf16ConfMove(-1)") + btn("Next →", "bf16ConfMove(1)") + btn("End session", "bf16ConfEnd()") + '</div>');
      return h;
    }
    var conf = confStore();
    var rated = Object.keys(conf).length;
    var low = Object.keys(conf).filter(function (k) { return conf[k] <= 2; }).length;
    h += card('<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><span class="bf16-chip">' + rated + ' cards rated</span><span class="bf16-chip ' + (low ? "bad" : "good") + '">' + low + ' at confidence 1–2 (your front of deck)</span><span class="bf16-chip">Deck: chapter cards + QBank cards + MyDeck</span></div>'
      + '<div style="margin-top:12px;">' + btn("Start confidence session", "bf16ConfStart()", "font-weight:700;") + '</div>'
      + '<div style="font-size:13px;opacity:.8;line-height:1.6;margin-top:8px;">Why it works: a card you got right while guessing is a false friend — it feels learned and is not. Rating confidence catches it, and the adaptive order spends your time where the doubt is.</div>');
    var md = myDeck();
    h += card('<div style="font-weight:700;margin-bottom:6px;">MyDeck — your own cards (' + md.length + ')</div>'
      + '<input class="bf16-inp" id="bf16-md-q" placeholder="Front — question or prompt" style="width:100%;box-sizing:border-box;margin-bottom:6px;">'
      + '<textarea class="bf16-ta" id="bf16-md-a" rows="3" placeholder="Back — the answer, in your own words"></textarea>'
      + '<div style="margin-top:8px;">' + btn("Add to MyDeck", "bf16MdAdd()") + '</div>'
      + (md.length ? md.map(function (c) { return '<div style="font-size:13.5px;padding:7px 0;border-bottom:1px solid var(--border-color);display:flex;justify-content:space-between;gap:8px;"><span><b>' + esc(firstSentences(c.q, 1)) + '</b><br><span style="opacity:.8;">' + esc(firstSentences(c.a, 1)) + '</span></span><button class="bf16-btn" onclick="bf16MdDel(\'' + c.id + '\')">Delete</button></div>'; }).join("") : '<div style="font-size:13px;opacity:.75;margin-top:8px;">No MyDeck cards yet — the first one takes twenty seconds.</div>'));
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Advanced Flashcards", "bfGo12('cards12')") + btn("Leitner Boxes", "bfGo13('leit13')") + btn("QBank Notebook", "bfGo14('notebook14')") + btn("Print Studio", "bfGo14('print14')") + '</div>';
    return h;
  }
  window.bf16ConfStart = function () { S16.conf = { active: true, idx: 0, flip: false }; markActivity(); window.bfGo16("confidence16"); };
  window.bf16ConfEnd = function () { S16.conf = null; window.bfGo16("confidence16"); };
  window.bf16ConfFlip = function () { if (S16.conf) { S16.conf.flip = true; window.bfGo16("confidence16"); } };
  window.bf16ConfMove = function (d) { if (!S16.conf) return; var n = confDeck().length; S16.conf.idx = Math.max(0, Math.min(n - 1, (S16.conf.idx || 0) + d)); S16.conf.flip = false; window.bfGo16("confidence16"); };
  window.bf16ConfRate = function (n) {
    if (!S16.conf) return; var deck = confDeck(); var c = deck[Math.min(S16.conf.idx || 0, deck.length - 1)]; if (!c) return;
    var conf = confStore(); conf[c.key] = n; b16Set("bf16-confidence", conf); markActivity();
    S16.conf.idx = 0; S16.conf.flip = false; window.bfGo16("confidence16");
  };
  window.bf16MdAdd = function () {
    var q = val("bf16-md-q").trim(), a = val("bf16-md-a").trim();
    if (!q || !a) { toast("Write both the front and the back."); return; }
    var md = myDeck(); md.unshift({ id: "m" + Date.now().toString(36), q: q, a: a, ts: Date.now() }); b16Set("bf16-mydeck", md); markActivity(); toast("Card added to MyDeck."); window.bfGo16("confidence16");
  };
  window.bf16MdDel = function (id) { b16Set("bf16-mydeck", myDeck().filter(function (c) { return c.id !== id; })); window.bfGo16("confidence16"); };

  /* ==========================================================================
     P1-8 · MICRO-LESSONS — 5–7-minute whiteboard-style lessons, one per
     subject, each a sequence of whiteboard panels and a closing quiz.
     Honest label: whiteboard-style study lessons in text form; BarForge's
     filmed video lectures live in each subject's Lectures tab.
     ========================================================================== */
  var MICRO = [
    { sid: "civpro", title: "Personal Jurisdiction in Five Boards", mins: 6, boards: [
      ["Board 1 — The only question", "Can THIS court, in THIS state, force THIS defendant to defend HERE? Two gates, both must open: (1) a state long-arm statute reaches the defendant; (2) due process is satisfied. Skip gate 1 and the analysis is incomplete even when gate 2 is easy."],
      ["Board 2 — Two kinds of jurisdiction", "GENERAL: the defendant is 'at home' (person: domicile; corporation: incorporation + principal place of business) — any claim, even unrelated. SPECIFIC: the claim arises out of the defendant's own forum contacts — the claim and the contact must be related."],
      ["Board 3 — The specific-jurisdiction recipe", "1) Purposeful availment / direction at the forum (the defendant's act, not the plaintiff's). 2) The claim arises out of or relates to that contact (Ford Motor Co. relaxed 'arises out of' to 'relates to'). 3) Reasonableness (the Burger King factors) — rarely defeats jurisdiction once 1 and 2 are strong."],
      ["Board 4 — The traps", "Stream of commerce: mere foreseeability is not enough (J. McIntyre plurality) — look for targeting the forum. Effects test: Walden — the defendant's conduct must aim at the forum, not just at a plaintiff who happens to live there. Internet sales: sliding-scale purposeful direction."],
      ["Board 5 — Say it in exam order", "Long-arm → contacts → purposeful direction → relatedness → reasonableness. Write the defendant's contact in one sentence first; if you cannot, jurisdiction probably fails."]
    ], quiz: [
      { q: "A Nevada defendant's only New York contact is selling one machine to a New York buyer who sought him out. The machine injures a worker in Ohio, who sues the defendant in New York. Specific jurisdiction?", opts: ["Yes — there is a New York contact", "No — the claim does not arise out of or relate to the New York contact, and the contact itself was plaintiff-driven", "Yes — general jurisdiction covers it"], correct: 1, expl: "Relatedness fails (the Ohio injury has nothing to do with the New York sale), and a single sale the plaintiff solicited is weak purposeful availment. One contact cannot do general-jurisdiction work." },
      { q: "A corporation incorporated in Delaware with its principal place of business in Texas is sued in Texas on a claim from Alaska. Jurisdiction type?", opts: ["Specific", "General — Texas is a home state", "None"], correct: 1, expl: "General jurisdiction: at home in Texas (PPB) and Delaware (incorporation), suable there on any claim." }
    ] },
    { sid: "contracts", title: "Consideration Without Tears", mins: 5, boards: [
      ["Board 1 — The bargain is the point", "Consideration = a bargained-for exchange: a legal detriment (or benefit) given in exchange for the promise. The court's question is not 'was it fair?' but 'was it bargained for?'"],
      ["Board 2 — What counts", "Doing what you had no duty to do; refraining from what you had a right to do (forbearance of a good-faith claim counts); a return promise. Peppercorns count — adequacy is not reviewed (with narrow exceptions: sham recitals, fraud, unconscionability)."],
      ["Board 3 — What never counts", "Past consideration (done before the promise — moral obligation alone is not enough, with narrow statutory/promissory-restitution exceptions); pre-existing duty (already bound by contract or law — modification needs new consideration at common law; UCC 2-209 drops the requirement for goods); illusory promises ('I'll buy if I feel like it' commits to nothing)."],
      ["Board 4 — The substitutes", "Promissory estoppel (Restatement 90): a promise + foreseeable, actual, detrimental reliance can be enforced as justice requires — reliance is the substitute for the missing bargain. Watch for it whenever consideration fails by one beat."],
      ["Board 5 — Exam order", "Identify the promise → find the detriment given FOR it → check the killers (past? pre-existing? illusory?) → if dead, plead estoppel."]
    ], quiz: [
      { q: "Uncle promises Nephew $5,000 'for the car you bought yourself last year.' Nephew sues on the promise. Result?", opts: ["Enforceable — the car was a real detriment", "Unenforceable — past consideration; the purchase was not bargained for in exchange for the promise", "Enforceable as a gift promise"], correct: 1, expl: "The purchase preceded and was not induced by the promise — classic past consideration. (A signed writing or material benefit to the promisor can change the analysis under narrow exceptions; neither is present.)" },
      { q: "A contractor already bound to build by June agrees, for an extra $10,000, to build by June. At common law the modification is:", opts: ["Enforceable — signed deals bind", "Unenforceable — pre-existing duty: the same performance cannot be consideration twice (absent unforeseen circumstances or a genuine new term)", "Enforceable under UCC 2-209"], correct: 1, expl: "Common law requires new consideration for modification; unforeseen circumstances (Restatement 89) can save it. UCC 2-209's no-consideration rule is for goods, not construction services." }
    ] },
    { sid: "torts", title: "Negligence: The Four Gates", mins: 6, boards: [
      ["Board 1 — The checklist", "Duty → Breach → Causation (actual + proximate) → Damages. An essay that analyzes three and forgets the fourth loses the claim: no damages, no negligence — nominal damages do not exist here."],
      ["Board 2 — Duty and its special rooms", "General duty of reasonable care to foreseeable plaintiffs (the Cardozo/Andrews debate is about scope). Special rooms: land possessors (status-based or unitary reasonableness by jurisdiction), rescuers, common carriers, no general duty to act — until a special relationship or an undertaking begins."],
      ["Board 3 — Breach in one formula", "Would a reasonable person have done more? The Hand formula (B < P×L) is the vocabulary: burden of precaution against probability times magnitude of loss. Statutes can set the standard (negligence per se: protected class, protected harm, violation, causation). Res ipsa lets the thing speak when the event ordinarily requires negligence and the instrumentality was the defendant's."],
      ["Board 4 — Causation, twice", "Actual cause: but-for, or substantial factor when causes overdetermine. Proximate cause: the harm must be within the scope of the risk that made the act negligent — intervening acts that are foreseeable (including medical complications and rescue) do not cut the chain; unforeseeable, abnormal interventions can."],
      ["Board 5 — Defenses ride last", "Comparative fault (pure vs. modified — know your jurisdiction's bar), assumption of risk (express survives; implied mostly merges into comparative fault), and the eggshell plaintiff on damages: take your victim as you find him."]
    ], quiz: [
      { q: "A driver texts, runs a stop sign, and hits a cyclist; en route to hospital the ambulance is struck by lightning, worsening the injuries. The driver's proximate-cause exposure:", opts: ["Ends at the ambulance door", "Extends to the worsened injuries — medical transport and its ordinary risks are within the scope of the risk; lightning is freakish, but negligent medical care in transport would plainly be covered, and most courts treat the transport chain as foreseeable", "Covers everything forever"], correct: 1, expl: "The scope-of-risk test asks whether the intervening event is a foreseeable realization of the risks created. Emergency transport after a crash is the paradigm foreseeable consequence; truly abnormal interventions are the superseding exception, and the burden of that argument is the defendant's." },
      { q: "A store's wet floor has no warning sign; a customer who saw the puddle, was warned by an employee, and walked through anyway slips. The strongest defense theme:", opts: ["No duty", "Comparative fault / implied assumption of risk on an open and obvious danger knowingly encountered", "No causation"], correct: 1, expl: "Duty and breach may exist, but the plaintiff's knowing encounter with an obvious risk drives comparative fault (and in some jurisdictions an open-and-obvious limit on the duty to warn). It reduces or, in modified systems past the bar, defeats recovery." }
    ] },
    { sid: "crim", title: "Mens Rea: Four Minds", mins: 5, boards: [
      ["Board 1 — The ladder", "Purpose (conscious object) → Knowledge (practically certain) → Recklessness (conscious disregard of a substantial, unjustifiable risk) → Negligence (should have been aware). Every element of the offense gets its own rung — act, result, and circumstance can each carry a different mens rea."],
      ["Board 2 — The MPC defaults", "If the statute is silent, recklessness is the floor (MPC 2.02(3)). If one mens rea is stated, it presumptively travels to all material elements (2.02(4)) unless a contrary purpose plainly appears. Strict liability is disfavored and, under the MPC, mostly confined to violations."],
      ["Board 3 — Mistake, the great sorting machine", "Mistake of fact: negates the mens rea if it makes the honest belief inconsistent with the required culpability (for negligence crimes, the mistake must also be reasonable). Mistake of law: almost never a defense — except when the statute makes knowledge of law an element, or official reliance traps the defendant."],
      ["Board 4 — Transferred intent and its limits", "Intent transfers between victims and between harms of the same kind (aim at A, hit B: liable as if B was the target). It does not transfer across different harms (aim to frighten, property breaks) and never supplies intent for strict-liability or negligence offenses."],
      ["Board 5 — Exam order", "Name the offense → list its elements → assign each element its mens rea → then run mistake, intoxication, and transfer through that grid."]
    ], quiz: [
      { q: "A statute punishes 'knowingly receiving stolen property.' Dan receives a laptop honestly believing — unreasonably — that it was a gift. Knowledge?", opts: ["Yes — unreasonable belief is knowledge", "No — an honest belief, even unreasonable, negates knowledge; the state picked a knowledge element and must prove it", "Yes — receiving is strict liability"], correct: 1, expl: "Mistake of fact negates the culpability actually required. Had the element been recklessness or negligence, the unreasonableness of the belief would convict; against knowledge, honesty alone defeats it." },
      { q: "A silent statute criminalizes selling alcohol to a minor; the MPC default mens rea is:", opts: ["Strict liability", "Recklessness", "Purpose"], correct: 1, expl: "MPC 2.02(3): culpability is required for each material element, and recklessness is the minimum read in when the statute prescribes none (outside the narrow violation category)." }
    ] },
    { sid: "evidence", title: "Hearsay in One Breath", mins: 7, boards: [
      ["Board 1 — The definition that does the work", "Hearsay = an out-of-court STATEMENT, offered to prove the TRUTH of the matter asserted. Three moving parts: statement (oral, written, or assertive conduct), out of court, and the purpose of the offer. Change the purpose and the same words stop being hearsay."],
      ["Board 2 — Not hearsay at all", "Offered for effect on the listener, notice, impeachment, or as legally operative words (the contract, the defamatory publication, the threat). Prior statements by a testifying witness under 801(d)(1) — prior inconsistent (under oath at a proceeding), prior consistent (to rebut fabrication), prior identification. Exemptions: opposing-party statements under 801(d)(2), including adoptive, authorized, agent, and co-conspirator statements."],
      ["Board 3 — The exceptions you will actually meet", "Availability irrelevant (803): present sense impression, excited utterance, state of mind, medical diagnosis, recorded recollection, business records, public records. Availability required (804): former testimony, dying declaration (homicide / civil), statement against interest, forfeiture by wrongdoing."],
      ["Board 4 — Hearsay within hearsay", "Every layer needs its own route in (805). A business record quoting a bystander fails at the bystander layer unless that layer has its own exception."],
      ["Board 5 — The constitutional overlay", "In criminal cases, testimonial hearsay from an unavailable declarant is barred by the Confrontation Clause unless the defendant had a prior chance to cross-examine (Crawford) — an evidence answer that forgets Crawford is half an answer."]
    ], quiz: [
      { q: "'The bridge is out!' shouted by a bystander to a driver, offered to prove the driver was warned — hearsay?", opts: ["Yes — out-of-court statement", "No — offered for its effect on the listener (notice), not for the truth of whether the bridge was out", "Yes, but an excited utterance saves it"], correct: 1, expl: "Purpose controls. Offered to show warning/notice, the statement is non-hearsay; the excited-utterance route is unnecessary — reach for definitions before exceptions." },
      { q: "A hospital record states: 'Patient says a blue truck hit her.' Offered against the truck's owner to prove a blue truck hit her. Layers?", opts: ["One — business records covers all of it", "Two — the record (business records) and the patient's statement inside it (needs its own route: e.g., statements for medical diagnosis/treatment as to the mechanism of injury, or a party-opponent problem in reverse — the patient is not the opponent here)", "Zero — medical records are exempt"], correct: 1, expl: "FRE 805: each layer needs an exception or exemption. The record qualifies as a business record; the embedded statement needs 803(4) (pertinent to treatment) or another route — and it is not an opposing-party statement when offered against the truck owner." }
    ] },
    { sid: "conlaw", title: "Levels of Scrutiny, Drawn Once", mins: 5, boards: [
      ["Board 1 — The three gears", "RATIONAL BASIS: legitimate interest + rationally related means — the challenger bears the burden; the law almost always survives. INTERMEDIATE: important interest + substantially related means (sex-based classifications; also the frame for much speech regulation). STRICT: compelling interest + narrow tailoring (least restrictive means) — the government bears the burden; the law usually fails, but not always."],
      ["Board 2 — What selects the gear", "Fundamental right (deeply rooted / implicit in ordered liberty — and know the modern list) or suspect / quasi-suspect class (race, national origin, alienage → strict; sex, legitimacy → intermediate; everything else → rational basis). Facially neutral laws need discriminatory purpose (Washington v. Davis) to change gears."],
      ["Board 3 — Speech runs on its own track", "Content-based → strict. Content-neutral → intermediate time/place/manner (narrowly tailored to a significant interest, ample alternatives). Then the categorical exclusions and the special forums analysis — do not force speech into the equal-protection gears."],
      ["Board 4 — The sentence that earns points", "'Because the law classifies by ___, ___ scrutiny applies, under which the government must show ___.' Write that sentence before analyzing; half of con-law grading is gear selection."],
      ["Board 5 — Traps", "Rational basis 'with bite' (animus cases: Romer, Cleburne); strict scrutiny surviving (affirmative action's shifting ground, campaign and security cases); fundamental-rights analysis after Dobbs (history-and-tradition framing for unenumerated rights)."]
    ], quiz: [
      { q: "A city bans all residential signs for 30 days before elections except signs supporting ballot measures. Scrutiny?", opts: ["Intermediate — signs are a place/manner issue", "Strict — the ban turns on the sign's content (Reed v. Town of Gilbert)", "Rational basis — elections are administrative"], correct: 1, expl: "A law that applies differently based on the message conveyed is content-based on its face and draws strict scrutiny under Reed, whatever the benign motive." },
      { q: "A state law sets different drinking ages by sex. The gear and the test:", opts: ["Strict; compelling + narrow tailoring", "Intermediate; important interest + substantially related means (Craig v. Boren)", "Rational basis; legitimate + rational"], correct: 1, expl: "Sex classifications get intermediate scrutiny: an important governmental objective and means substantially related to it — the traffic-safety statistics in Craig failed the fit requirement." }
    ] },
    { sid: "busassoc", title: "Who Can Bind the Company?", mins: 6, boards: [
      ["Board 1 — Start with the form", "Corporation: the board acts; officers bind as agents. LLC: member-managed (every member is an agent for ordinary-course business) vs. manager-managed (only managers bind as agents). Partnership: every partner is an agent for apparently ordinary business. The form picks the default; the documents can move it."],
      ["Board 2 — Authority comes in flavors", "Actual (express or implied from the role), apparent (the principal's manifestations to the third party), and ratification after the fact. Internal limits unknown to the third party usually do not defeat apparent authority in ordinary-course deals."],
      ["Board 3 — Fiduciary gravity", "Directors and managing members owe loyalty and care. Loyalty breaches (self-dealing, usurpation) get entire-fairness / disgorgement treatment; care claims meet the business judgment rule and exculpation clauses. The standard of review is the analysis."],
      ["Board 4 — Veil and its exceptions", "Limited liability is the deal of the form — lost on alter-ego facts: commingling, undercapitalization, ignoring formalities, domination used to work injustice. Close corporations and single-member LLCs live closest to the line."],
      ["Board 5 — Exam order", "Form → who acted → authority flavor → internal document limits (and who knew them) → fiduciary overlay → remedy (enforcement vs. the entity, personal liability, internal indemnity)."]
    ], quiz: [
      { q: "In a manager-managed LLC, a non-manager member signs a routine supply contract; the supplier knows the LLC is manager-managed. The LLC is:", opts: ["Bound — members are always agents", "Not bound by that act as agent — in manager-managed form, members as such have no agency power, and the supplier knew the structure", "Bound unless the operating agreement says otherwise"], correct: 1, expl: "Agency follows the management form the statute and the third party's knowledge establish. Manager-managed: management — and default agency — sits with the managers." },
      { q: "A director votes to sell company land to her own firm at a price she set, without disclosure. Standard of review?", opts: ["Business judgment rule — decisions are protected", "Entire fairness — an interested-director transaction reviewed for fair dealing and fair price unless cleansed by disinterested approval after disclosure", "Rational basis"], correct: 1, expl: "Self-dealing removes the business-judgment presumption. Disclosure plus disinterested-director or shareholder approval can cleanse; silence plus self-pricing is the entire-fairness paradigm." }
    ] },
    { sid: "property", title: "Future Interests Without Panic", mins: 7, boards: [
      ["Board 1 — Name the present estate first", "Every future-interests problem is two questions: what does the grantee have NOW, and what COULD they have later? Fee simple, life estate, term of years — the present estate tells you which futures are possible behind it."],
      ["Board 2 — Futures in the grantor", "Reversion (behind a life estate or term), possibility of reverter (behind a fee simple determinable), right of entry (behind a fee simple subject to condition subsequent). Grantor futures are vested the moment they are created — no RAP problem, ever."],
      ["Board 3 — Futures in grantees", "Remainders: vested (ascertained taker, no condition precedent) vs. contingent (unascertained taker or condition precedent). Executory interests: divest someone — shifting (grantee to grantee) or springing (grantor to grantee). The divesting shape is the tell."],
      ["Board 4 — RAP in one sentence", "An interest is void at creation unless it MUST vest or fail, if at all, no later than 21 years after some life in being at creation. Apply it only to contingent remainders, executory interests, and class gifts — and hunt for the validating life before you kill an interest."],
      ["Board 5 — The classic conveyances", "'To A for life, then to B' — B: vested remainder. 'To A for life, then to B if B survives A' — contingent. 'To A, but if liquor is sold, to B' — B: executory; A: fee simple subject to executory limitation. Drill these shapes until naming them is reflex."]
    ], quiz: [
      { q: "'To A for life, then to A's children.' A is alive with one child, B. B's interest is:", opts: ["Contingent remainder — more children may come", "Vested remainder subject to open (partial divestment as more children are born)", "Executory interest"], correct: 1, expl: "B is ascertained and no condition precedent stands in the way — vested — but the class can still grow, so B's share is subject to open. Vested subject to open is not contingent." },
      { q: "'To A and his heirs, but if the land is ever used for a tavern, then to B and his heirs.' B's interest faces which validity rule?", opts: ["None — B is named", "The Rule Against Perpetuities — an executory interest that could vest centuries later on tavern use, beyond any life in being + 21, is void at creation under the common-law rule", "The Rule in Shelley's Case"], correct: 1, expl: "Executory interests are RAP's main target. A condition that might first occur far beyond the perpetuities period voids the interest from the start (classic common-law RAP; note modern wait-and-see / USRAP reforms where adopted)." }
    ] },
    { sid: "family", title: "Dividing a Marriage on Paper", mins: 6, boards: [
      ["Board 1 — Classify before you divide", "New York equitable distribution runs in order: (1) classify each asset marital or separate; (2) value the marital property; (3) distribute equitably under the DRL § 236B factors — equitably means fairly, not automatically equally. Skipping classification is the classic lost point."],
      ["Board 2 — Separate property's borders", "Premarital property, inheritances, third-party gifts, personal-injury compensation for personal injuries — separate, if kept separate. Commingling and transmutation blur borders; appreciation of separate property can be marital to the extent marital funds or efforts produced it."],
      ["Board 3 — The hard assets", "Professional practices and careers built during marriage: value the practice as a business; enhanced earning capacity from a degree or license is no longer valued as an asset after the 2015 reform — it is addressed through maintenance and distribution factors instead. Pensions are marital to the extent earned during marriage (Majauskas formula)."],
      ["Board 4 — Support is its own analysis", "Maintenance: statutory guidelines on income up to the cap, then factors; duration scales with the marriage's length. Child support: the CSSA formula on combined income to the cap, pro rata shares, plus add-ons (health, childcare, education) — and custody (best-interests factors) is decided before support arithmetic."],
      ["Board 5 — Exam order", "Classify → value → distribute with named factors → maintenance → custody on best interests → child support by formula. Never let one analysis borrow another's factors."]
    ], quiz: [
      { q: "During the marriage, Wife's premarital brokerage account grew by $200,000 purely from market gains; no marital funds were added and neither spouse managed it. The growth is:", opts: ["Marital — everything during marriage is marital", "Separate — passive appreciation of separate property, untouched by marital funds or efforts, remains separate", "Half marital"], correct: 1, expl: "Classification follows source and contribution: passive market appreciation of a segregated separate asset stays separate. Active appreciation from marital effort or funds is where the marital claim attaches." },
      { q: "A 22-year marriage, one spouse a surgeon, the other a homemaker throughout. On distribution, the homemaker's contributions:", opts: ["Count for nothing — no income was earned", "Are an express statutory factor — direct and indirect contributions, including homemaking and child-rearing, to the acquisition of marital property and to the other spouse's career", "Convert all property to a 50/50 split automatically"], correct: 1, expl: "DRL § 236B(5)(d) credits homemaking and indirect contributions explicitly. They influence the equitable share; they do not impose a mechanical equal split." }
    ] }
  ];
  function vMicro() {
    var h = head("Micro-Lessons — Whiteboard Style, With a Quiz After Each", "Short-form study lessons: one per subject, each built to take 5–7 minutes, drawn on whiteboards the way a tutor would — one idea per board — and each ending in a quiz, because watching (or reading) without answering is how false confidence is made. <b>Honest label:</b> these are whiteboard-style lessons in text form, written for this app. BarForge's filmed video lectures are in each subject's Lectures tab, and its audio lectures are on the Case Files channel.");
    var M = S16.micro;
    if (M) {
      var L = MICRO.filter(function (x) { return x.sid === M.sid; })[0];
      h = head(L.title, esc(subjName(L.sid)) + " · About " + L.mins + " minutes · Read the boards in order, then take the quiz without scrolling back.");
      h += L.boards.map(function (b) { return '<div class="bf16-board"><div class="wb-t">' + esc(b[0].toUpperCase()) + '</div><div style="margin-top:4px;">' + esc(b[1]) + '</div></div>'; }).join("");
      h += '<div style="font-size:16px;font-weight:800;margin:16px 0 4px;">Quiz — close the boards in your head</div>'
        + L.quiz.map(function (q, qi) {
          var st = (M.state || {})[qi] || {};
          return '<div class="bf16-card"><div style="font-size:14.5px;line-height:1.6;">' + esc(q.q) + '</div>'
            + q.opts.map(function (o, oi) { var cls = "bf16-opt"; if (st.checked) { if (oi === q.correct) cls += " right"; else if (st.pick === oi) cls += " wrong"; } else if (st.pick === oi) cls += " sel"; return '<button class="' + cls + '" onclick="bf16MicroPick(' + qi + ',' + oi + ')">' + "ABC"[oi] + '. ' + esc(o) + '</button>'; }).join("")
            + (st.checked ? '<div class="bf16-why"><b>' + (st.pick === q.correct ? "Correct." : "Not quite.") + '</b> ' + esc(q.expl) + '</div>' : '<div style="margin-top:6px;">' + btn("Check", "bf16MicroCheck(" + qi + ")") + '</div>') + '</div>';
        }).join("")
        + '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("All micro-lessons", "bf16MicroExit()") + '<button class="bf16-btn" onclick="bf16OpenSubject(\'' + L.sid + '\')">Open the full ' + esc(subjName(L.sid)) + ' lectures</button></div>';
      return h;
    }
    h += '<div class="bf16-grid">' + MICRO.map(function (L) { return card('<b>' + esc(L.title) + '</b><div style="font-size:13px;opacity:.8;margin:3px 0;">' + esc(subjName(L.sid)) + ' · ~' + L.mins + ' min · ' + L.boards.length + ' boards · ' + L.quiz.length + '-question quiz</div><div style="margin-top:8px;">' + btn("Start the lesson", "bf16MicroStart('" + L.sid + "')") + '</div>'); }).join("") + '</div>';
    return h;
  }
  window.bf16MicroStart = function (sid) { S16.micro = { sid: sid, state: {} }; markActivity(); window.bfGo16("micro16"); };
  window.bf16MicroExit = function () { S16.micro = null; window.bfGo16("micro16"); };
  window.bf16MicroPick = function (qi, oi) { if (!S16.micro) return; S16.micro.state = S16.micro.state || {}; var st = S16.micro.state[qi] || {}; if (st.checked) return; st.pick = oi; S16.micro.state[qi] = st; window.bfGo16("micro16"); };
  window.bf16MicroCheck = function (qi) {
    if (!S16.micro) return; var L = MICRO.filter(function (x) { return x.sid === S16.micro.sid; })[0]; var st = (S16.micro.state || {})[qi] || {};
    if (st.pick == null) { toast("Pick an answer first."); return; }
    st.checked = true; S16.micro.state[qi] = st;
    logQStats(L.sid, subjName(L.sid), "Micro-Lesson — " + L.title, 1, st.pick === L.quiz[qi].correct ? 0 : 1);
    window.bfGo16("micro16");
  };

  /* ==========================================================================
     P1-9 · SUPPORT — honest page. No live humans exist in this app.
     ========================================================================== */
  function vSupport() {
    var h = head("Support — What Exists Here, Honestly", "The big courses sell live seminars, 1:1 tutoring, and a dedicated adviser or success team. <b>BarForge has none of those, and this page will not pretend otherwise:</b> this app is a static study app with no staff, no tutors, no seminars, and no one who can answer you live. What it has instead are tools built to do the same jobs a coach would assign — here they are, linked directly.");
    h += card('<div style="font-weight:700;">What a tutor would do — and the tool here that does that job</div>'
      + '<div class="bf16-tablewrap"><table class="bf16-table"><tr><th>A human would…</th><th>In BarForge, use…</th><th></th></tr>'
      + [["Tell you what to study today", "The Adaptive Planner + the Today page — a plan that re-plans itself from your scores", "bfGo16('today16')"], ["Grade your essays and show you the gap", "The Rubric Essay Grader + the 8-slot Graded-Essay Set — rubric + model-answer grading (not AI, not attorney grading)", "bfGo16('grading16')"], ["Find your weak spots", "Readiness & Analytics with BarForge reference bands, Weak Areas, and the Mistakes Outline in simple English", "bfGo16('analytics16')"], ["Drill you until a rule sticks", "Custom QBank, Confidence Cards, Micro-Lessons with quizzes, and the Memory Book system in every lecture", "bfGo14('qbank14')"], ["Keep you going on a bad week", "Game Center wellbeing moments and the Peak Week plan", "bfGo16('game16')"]].map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td><button class="bf16-btn" onclick="' + r[2] + '">Open</button></td></tr>'; }).join("")
      + '</table></div>');
    h += card('<div style="font-weight:700;">Official answers live with the officials</div><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">For exam rules, dates, and admission questions, the authorities are the NCBE and the New York State Board of Law Examiners — both linked in the All Sections panel and the Exam Day HQ. For your law school\'s own support (academic advising, accommodations, emergency help), your school\'s student-affairs office is the real channel — no app replaces it.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Exam Day HQ", "bfGo7('examday7')") + btn("Exam Strategy — pacing, anxiety, exam day", "bfGo12('strategy12')") + btn("Focus & Wellness", "bfGo11('focus11')") + '</div>');
    return h;
  }

  /* ==========================================================================
     P1-10 · FULL-LENGTH MOCKS — presets + session plans on the existing
     3×3-hour simulator. Extended, not rebuilt.
     ========================================================================== */
  var MOCKS = [
    { id: "mockA", name: "Mock A — First Full Run", when: "Best taken: 6–8 weeks before the exam", focus: "Baseline. Take it cold, under full timing, to get your first honest readiness read. Expect it to hurt; that is its job.", sessions: [["Session 1 (3 hrs)", "Integrated question sets + multiple choice, exam pace (1.8 min/question)"], ["Session 2 (3 hrs)", "Performance task + short-answer block"], ["Session 3 (3 hrs)", "Mixed sets under fatigue — this session is the point of the exercise"]] },
    { id: "mockB", name: "Mock B — The Repair Run", when: "Best taken: 3–4 weeks before the exam", focus: "Targeted. Weight the sets toward the two subjects your analytics flag lowest, then grade every miss into the Mistakes Outline the same day.", sessions: [["Session 1 (3 hrs)", "Weakest-subject integrated sets, timed"], ["Session 2 (3 hrs)", "Second-weakest subject + performance task"], ["Session 3 (3 hrs)", "Full mixed sets, exam pace"]] },
    { id: "mockC", name: "Mock C — Dress Rehearsal", when: "Best taken: 7–10 days before the exam", focus: "Simulation in full: same start time as the real exam, same breaks, no phone, no pausing. After this one, Peak Week takes over — no new material.", sessions: [["Session 1 (3 hrs)", "Full mixed block, exam conditions"], ["Session 2 (3 hrs)", "Performance tasks, exam conditions"], ["Session 3 (3 hrs)", "Full mixed block, exam conditions"]] }
  ];
  function vMock() {
    var log = b16Get("bf16-mocklog", []);
    var h = head("Full-Length NextGen Mocks — Exam Timing", "Three full-length mock exams, each a full 3 × 3-hour day on BarForge's existing NextGen simulator — the same simulator, extended with mock presets, session plans, and a completion log. Nothing here is a rebuilt simulator; the presets tell you what to run inside it and how to grade the result.");
    h += MOCKS.map(function (m) {
      var done = log.filter(function (l) { return l.id === m.id; })[0];
      return card('<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;"><b style="font-size:16px;">' + esc(m.name) + '</b>' + (done ? '<span class="bf16-chip good">Completed ' + esc(done.date) + (done.score ? " · " + esc(done.score) : "") + '</span>' : '<span class="bf16-chip">Not yet taken</span>') + '</div>'
        + '<div style="font-size:13px;opacity:.8;margin:3px 0;">' + esc(m.when) + '</div><div style="font-size:14px;line-height:1.65;">' + esc(m.focus) + '</div>'
        + '<div class="bf16-tablewrap"><table class="bf16-table"><tr><th>Block</th><th>Contents</th></tr>' + m.sessions.map(function (s) { return '<tr><td><b>' + esc(s[0]) + '</b></td><td>' + esc(s[1]) + '</td></tr>'; }).join("") + '</table></div>'
        + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;"><button class="bf16-btn primary" onclick="bfGo10(\'sim10\')">Open the simulator, fully configured</button>' + btn("Bar Exam Simulator", "switchDeskView('simulator')") + (done ? "" : btn("Log this mock as completed", "bf16MockLog('" + m.id + "')")) + '</div>');
    }).join("");
    h += card('<div style="font-weight:700;">Exam-day rules for every mock</div><div style="font-size:13.5px;line-height:1.7;margin-top:4px;">Start on time and do not pause the clock. Breaks only between sessions. Phone in another room. Grade the same day: every miss goes to the Mistakes Outline or a QBank flashcard while the reasoning is still warm. A mock you do not grade is entertainment, not training.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Mistakes Outline", "bfGo15('mistakes15')") + btn("Peak Week plan", "bfGo16('game16')") + btn("Readiness & Analytics", "bfGo16('analytics16')") + '</div>');
    return h;
  }
  window.bf16MockLog = function (id) {
    var log = b16Get("bf16-mocklog", []); var r = readiness();
    log.unshift({ id: id, date: todayKey(), score: r.att ? "readiness " + r.score + "/100" : "" }); b16Set("bf16-mocklog", log); markActivity(); toast("Mock logged. Now grade every miss — that is where the points are."); window.bfGo16("mock16");
  };

  /* ==========================================================================
     P2-11 · ONE-SHEETS, FLOWCHARTS & QUICKCHARTS
     ========================================================================== */
  var FLOWS = [
    { title: "Flowchart — Personal Jurisdiction", steps: [["Is there a long-arm statute that reaches this defendant?", "dec", "No → no jurisdiction. Stop."], ["General jurisdiction? Defendant at home in the forum?", "dec", "Yes → jurisdiction over any claim. Done."], ["Specific: did the defendant purposefully direct activity at the forum?", "dec", "No → no jurisdiction (Walden: aim at the forum, not the plaintiff)."], ["Does the claim arise out of or relate to that contact?", "dec", "No → this claim cannot ride that contact (Ford: 'relate to' is broader than 'caused by')."], ["Reasonableness: would jurisdiction offend fair play and substantial justice?", "", "Weigh the Burger King factors — burden, forum interest, plaintiff's interest, judicial economy, social policies. Strong contacts usually survive."]] },
    { title: "Flowchart — Hearsay", steps: [["Is it a statement (words or assertive conduct) made out of court?", "dec", "No → not hearsay. Analyze relevance and 403 instead."], ["Is it offered to prove the truth of what it asserts?", "dec", "No → not hearsay (notice, effect on listener, operative words, impeachment)."], ["Is it exempt under 801(d)?", "dec", "Opposing-party statement, or a qualifying prior statement by a testifying witness → not hearsay."], ["Does an 803 exception apply (availability irrelevant)?", "dec", "Present sense, excited utterance, state of mind, business records…"], ["Declarant unavailable? Try 804.", "dec", "Former testimony, dying declaration, against interest, forfeiture. Still nothing → excluded, subject to the 807 residual exception and, in criminal cases, Crawford."]] },
    { title: "Flowchart — Negligence", steps: [["Duty: was the plaintiff within the foreseeable scope of the defendant's obligation?", "dec", "Check special rooms: land possessors, undertakings, special relationships, statutes."], ["Breach: did the defendant fail reasonable care (B < P×L)?", "dec", "Consider negligence per se and res ipsa as breach shortcuts."], ["Actual cause: but for the breach, would the harm have happened?", "dec", "If causes overdetermine, switch to substantial-factor."], ["Proximate cause: is the harm within the scope of the risk?", "dec", "Intervening acts: foreseeable ones (rescue, medical care) keep the chain; abnormal ones can break it."], ["Damages and defenses", "", "Real, proved damages — then comparative fault and assumption of risk adjust the number."]] },
    { title: "Flowchart — Is There a Contract?", steps: [["Offer: a manifestation of willingness to bargain, with definite enough terms?", "dec", "Common law wants parties, subject, price, quantity, time; UCC goods mainly need quantity."], ["Acceptance: mirror (common law) or 2-207 (goods)?", "dec", "Mailbox rule for timing; counteroffer kills the original offer."], ["Consideration: a bargained-for exchange?", "dec", "Run the killers: past, pre-existing duty, illusory. Then estoppel as the fallback."], ["Defenses to formation?", "dec", "Statute of Frauds, capacity, duress, undue influence, misrepresentation, mistake, unconscionability."], ["Then: interpretation, performance, breach, remedies", "", "Parol evidence and conditions first; material breach decides excuse; expectation is the default remedy."]] }
  ];
  var CHARTS = [
    { title: "QuickChart — Subject-Matter Jurisdiction", rows: [["Diversity (§1332)", "Complete diversity (every plaintiff vs. every defendant) + amount in controversy over $75,000", "Citizenship at filing; corporations: incorporation + PPB; LLCs: every member's citizenship"], ["Federal question (§1331)", "Claim arises under federal law on the face of the well-pleaded complaint", "Counterclaims and defenses never count (Mottley)"], ["Supplemental (§1367)", "Same case or controversy / common nucleus of operative fact", "§1367(b) limits plaintiff-side joinder in diversity-only cases; §1367(c) discretion"], ["Removal (§1441/1446)", "Case could have been filed in federal court; 30 days from service", "Forum-defendant rule bars diversity removal if a defendant is a forum citizen"]] },
    { title: "QuickChart — Mens Rea at a Glance", rows: [["Purposely", "Conscious object to cause the result", "Highest culpability; result crimes with purpose are the most serious grade"], ["Knowingly", "Practically certain the result / aware of the circumstance", "Willful blindness counts as knowledge in most formulations"], ["Recklessly", "Conscious disregard of a substantial, unjustifiable risk", "MPC default floor when a statute is silent"], ["Negligently", "Should have been aware of the risk", "Objective standard; gross deviation for criminal negligence"], ["Strict liability", "No mens rea as to an element", "Disfavored; public-welfare offenses and statutory text decide"]] },
    { title: "QuickChart — Hearsay Exceptions Most Tested", rows: [["Present sense impression (803(1))", "Describes event while perceiving it or immediately after", "No excitement needed; timing is the whole test"], ["Excited utterance (803(2))", "Statement under the stress of a startling event, relating to it", "Time can stretch if stress persists"], ["State of mind (803(3))", "Then-existing emotion, sensation, condition, intent", "Hillmon: intent can prove another's later act; memory/belief about past facts excluded"], ["Business records (803(6))", "Regular practice, made at/near the time, by someone with knowledge", "Embedded statements need their own layer (805)"], ["Former testimony (804(b)(1))", "Unavailable declarant; prior testimony with similar motive to develop it", "The criminal-case Crawford-friendly exception"], ["Statement against interest (804(b)(3))", "Unavailable; a reasonable person would not have said it unless true", "Penal-interest statements against others need corroboration in criminal cases"]] }
  ];
  function vOneSheet() {
    var sid = S16.sheetSid || "civpro";
    var docs = doctrines().filter(function (d) { return d.s === sid; });
    var h = head("One-Sheets, Flowcharts & QuickCharts", "The attack-outline layer: every subject compressed to one sheet of rules — built live from BarForge's own doctrine library, so it always matches what the lectures teach — plus doctrine flowcharts and QuickChart-style tables for the tests that decide whole subjects. Download any sheet as a file and keep it at the front of your binder.");
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + SUBJ_IDS.map(function (id) { return '<button class="bf16-btn' + (id === sid ? " on" : "") + '" onclick="bf16SheetSet(\'' + id + '\')">' + esc(subjName(id)) + '</button>'; }).join("") + '</div>';
    h += card('<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;"><b style="font-size:17px;">' + esc(subjName(sid)) + ' — One-Sheet</b>' + btn("Download this One-Sheet", "bf16SheetDownload()") + '</div>'
      + docs.map(function (d, i) { return '<div style="padding:7px 0;border-bottom:1px solid var(--border-color);font-size:13.5px;line-height:1.6;"><b>' + (i + 1) + '. ' + esc(d.t) + '.</b> ' + esc(firstSentences(d.r, 1)) + '</div>'; }).join("")
      + '<div style="font-size:12.5px;opacity:.75;margin-top:8px;">Test-frequency note for this subject: see the Test Frequency view — it annotates subjects by how often they appeared across the 117 published essays in the archive.</div>');
    h += '<div style="font-size:17px;font-weight:800;margin:18px 0 4px;">Doctrine flowcharts</div>'
      + FLOWS.map(function (f) { return card('<b>' + esc(f.title) + '</b><div class="bf16-flow">' + f.steps.map(function (s, si) { return (si ? '<div class="bf16-farrow">↓</div>' : '') + '<div class="bf16-fstep' + (s[1] === "dec" ? " dec" : "") + '"><b>' + esc(s[0]) + '</b>' + esc(s[2]) + '</div>'; }).join("") + '</div>'); }).join("");
    h += '<div style="font-size:17px;font-weight:800;margin:18px 0 4px;">QuickCharts</div>'
      + CHARTS.map(function (c) { return card('<b>' + esc(c.title) + '</b><div class="bf16-tablewrap"><table class="bf16-table">' + c.rows.map(function (r) { return '<tr><td style="min-width:150px;"><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join("") + '</table></div>'); }).join("");
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Test Frequency — what was tested, when", "bfGo16('frequency16')") + btn("Doctrine Flowcharts (Deep Study)", "bfGo3('flowcharts')") + btn("Visual Diagrams", "bfGo3('diagrams')") + '</div>';
    return h;
  }
  window.bf16SheetSet = function (sid) { S16.sheetSid = sid; window.bfGo16("onesheet16"); };
  window.bf16SheetDownload = function () {
    var sid = S16.sheetSid || "civpro"; var docs = doctrines().filter(function (d) { return d.s === sid; });
    var body = docs.map(function (d, i) { return '<p><b>' + (i + 1) + '. ' + esc(d.t) + '.</b> ' + esc(firstSentences(d.r, 2)) + '<br><i>Example:</i> ' + esc(d.cx) + '</p>'; }).join("");
    dlFile("barforge-one-sheet-" + slug(subjName(sid)) + ".html", '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge One-Sheet — ' + esc(subjName(sid)) + '</title></head><body style="font-family:Georgia,serif;padding:36px;line-height:1.6;color:#111;max-width:800px;"><h1>' + esc(subjName(sid)) + ' — One-Sheet</h1><p>BarForge attack outline · built ' + new Date().toLocaleDateString() + '</p>' + body + '</body></html>');
    toast("One-Sheet downloaded.");
  };

  /* ==========================================================================
     P2-12 · GAME CENTER — XP, levels, badges (from real local activity),
     wellbeing moments, and the Peak Week final-week plan.
     ========================================================================== */
  function xpModel() {
    var r = readiness();
    var actDays = b16Get("barforge-activity-v1", []).length;
    var plan = b16Get("bf14-plan", null); var tasksDone = plan && plan.tasks ? plan.tasks.filter(function (t) { return t.done; }).length : 0;
    var essays = b16Get("bf14-essaygrades", []).length;
    var slots = essaySlots().filter(function (s) { return s && s.status === "graded"; }).length;
    var conf = Object.keys(confStore()).length;
    var sources = [["Scored questions", r.att, 2], ["Study days recorded", actDays, 20], ["Planner tasks completed", tasksDone, 10], ["Essays graded (rubric)", essays + slots, 30], ["Flashcards confidence-rated", conf, 3]];
    var xp = sources.reduce(function (a, s) { return a + s[1] * s[2]; }, 0);
    var levels = [[0, "Starter"], [150, "Apprentice"], [400, "Advocate"], [900, "Counselor"], [1600, "Litigator"], [2600, "Trial Attorney"], [4000, "Bar Ready"]];
    var lvl = levels[0], next = null;
    for (var i = 0; i < levels.length; i++) { if (xp >= levels[i][0]) { lvl = levels[i]; next = levels[i + 1] || null; } }
    var badges = [
      ["First Steps", r.att >= 1, "Answer your first scored question"], ["Century Club", r.att >= 100, "100 scored questions"], ["Seven-Day Streak", streak() >= 7 || actDays >= 7, "Study on 7 different days"], ["All Nine", r.covered >= 9, "Score questions in all 9 subjects"], ["Essayist", essays + slots >= 1, "Grade an essay with the rubric grader"], ["Eight-Slot Finisher", slots >= 8, "Complete the Graded-Essay Set"], ["Self-Aware", conf >= 20, "Confidence-rate 20 flashcards"], ["Mock Finisher", b16Get("bf16-mocklog", []).length >= 1, "Complete a full-length mock"]
    ];
    return { xp: xp, sources: sources, lvl: lvl, next: next, badges: badges };
  }
  var PEAK = [
    ["Day 7 out", "One-Sheets only, all 9 subjects, out loud. Mark every rule you cannot say cold — that list is tomorrow's study plan."],
    ["Day 6 out", "Repair day: Mistakes Outline, top to bottom. Nothing new enters the brain today; only fixes."],
    ["Day 5 out", "One timed performance task + one integrated set, exam pace. Grade both the same hour."],
    ["Day 4 out", "Weakest subject, half day: micro-lesson, QBank set, confidence cards. Second half off."],
    ["Day 3 out", "Logistics day: Exam Day HQ checklist, travel, documents, sleep schedule locked. Light review only after 6 p.m."],
    ["Day 2 out", "Final pass over One-Sheets and your own MyDeck. Stop studying by early evening — the last night is for sleep, which is a memory tool, not a reward."],
    ["Exam eve / Day 1", "Lay out everything. Eat normally. You are not cramming; you are arriving. Between sessions: water, walk, no post-mortems with other candidates."]
  ];
  function vGame() {
    var g = xpModel();
    var h = head("Game Center — XP, Badges, Wellbeing & Peak Week", "Points for real work only: XP is computed from your scored questions, study days, finished planner tasks, graded essays, and confidence-rated cards in this browser. No points exist anywhere else, and none can be bought or faked by clicking.");
    h += '<div class="bf16-grid">'
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">YOUR LEVEL</div><div style="font-size:26px;font-weight:800;margin-top:4px;">' + esc(g.lvl[1]) + ' · ' + g.xp + ' XP</div>'
        + (g.next ? '<div class="bf16-bar"><div style="width:' + Math.min(100, Math.round(((g.xp - g.lvl[0]) / (g.next[0] - g.lvl[0])) * 100)) + '%;"></div></div><div style="font-size:13px;">' + (g.next[0] - g.xp) + ' XP to ' + esc(g.next[1]) + '.</div>' : '<div style="font-size:13px;">Top level reached.</div>')
        + '<div style="font-size:13px;line-height:1.7;margin-top:8px;">' + g.sources.map(function (s) { return esc(s[0]) + ': ' + s[1] + ' × ' + s[2] + ' XP'; }).join("<br>") + '</div>')
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">BADGES</div>' + g.badges.map(function (b) { return '<div style="padding:6px 0;border-bottom:1px solid var(--border-color);font-size:13.5px;"><span class="bf16-chip ' + (b[1] ? "good" : "") + '">' + (b[1] ? "Earned" : "Locked") + '</span> <b>' + esc(b[0]) + '</b> — ' + esc(b[2]) + '</div>'; }).join(""))
      + card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.7;">WELLBEING MOMENTS</div><div style="font-size:14px;line-height:1.7;margin-top:4px;">Sixty seconds of box breathing before a timed set measurably steadies pace. A ten-minute walk after a study block is when consolidation happens. Sleep is when the Memory Book\'s links set — an all-nighter spends tomorrow\'s recall to buy tonight\'s rereading.</div><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Focus & Wellness studio", "bfGo11('focus11')") + btn("Exam Strategy — anxiety & sleep", "bfGo12('strategy12')") + '</div>')
      + '</div>';
    h += card('<div style="font-weight:700;font-size:16px;">Peak Week — the final-week plan</div><div style="font-size:13.5px;opacity:.85;line-height:1.6;margin-top:3px;">The last seven days are a taper, not a sprint: no new material after Day 5 out, repair and recall only, logistics early, sleep defended.</div>'
      + PEAK.map(function (p) { return '<div style="padding:8px 0;border-bottom:1px solid var(--border-color);"><b>' + esc(p[0]) + '.</b> <span style="font-size:14px;line-height:1.65;">' + esc(p[1]) + '</span></div>'; }).join("")
      + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("One-Sheets", "bfGo16('onesheet16')") + btn("Exam Day HQ", "bfGo7('examday7')") + btn("Full-Length Mocks", "bfGo16('mock16')") + '</div>');
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Quests, Challenges & Badges", "bfGo13('quest13')") + btn("Achievements", "bfGo9('achieve9')") + '</div>';
    return h;
  }

  /* ==========================================================================
     P2-13 · COMMUNITY — honest page: no live community inside this app.
     ========================================================================== */
  function vCommunity() {
    var h = head("Community — The Real Options, Honestly", "<b>BarForge has no live community inside the app</b> — no server, no accounts, no feed, and this page will not fake one with a pretend forum. What actually exists: public bar-prep communities run by others, and BarForge's own study-partner file exchange, which moves real decks, notes, and plans between two real people as files.");
    h += card('<div style="font-weight:700;">Public communities (external, run by their own moderators)</div>'
      + '<div style="font-size:14px;line-height:1.7;margin-top:6px;display:flex;flex-direction:column;gap:8px;">'
      + '<span><a href="https://www.reddit.com/r/barexam/" target="_blank" rel="noopener">r/barexam on Reddit ↗</a> — the largest open bar-exam community: score-release threads, jurisdiction questions, retaker support.</span>'
      + '<span><a href="https://www.reddit.com/r/BarExam/" target="_blank" rel="noopener">r/BarExam on Reddit ↗</a> — study tactics, subject threads, and exam-day reports.</span>'
      + '<span><a href="https://www.reddit.com/r/LawSchool/" target="_blank" rel="noopener">r/LawSchool on Reddit ↗</a> — the broader law-student community many bar takers stay in through the exam.</span>'
      + '<span style="opacity:.85;">Discord study servers are invite-based and change constantly; the subreddits above pin current server lists — that is the reliable way in. Read each community\'s rules before posting, and never share real exam content: the NCBE and BOLE treat post-exam disclosure seriously.</span></div>');
    h += card('<div style="font-weight:700;">Study together, BarForge-style (real, in-app)</div><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">The Shared Studio and Group & Partner Export Studio move your actual decks, notes, quizzes, and plans to a real study partner as export files — no account, no server, nothing public. The Study Buddy Mode does the same for progress files.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Shared Studio", "bfGo11('shared11')") + btn("Group & Partner Export Studio", "bfGo10('group10')") + btn("Study Buddy Mode", "bfGo4('buddy')") + btn("Study Together", "bfGo6('community6')") + '</div>');
    return h;
  }

  /* ==========================================================================
     P2-14 · TEST FREQUENCY — computed from the app's own essay archive:
     all 117 published essays, July 2016 – February 2026.
     ========================================================================== */
  function freqModel() {
    var essays = fullEssays(), by = {}, exams = {};
    essays.forEach(function (e) { by[e.subj] = (by[e.subj] || 0) + 1; (exams[e.subj] = exams[e.subj] || []).push(e.exam + " #" + e.n); });
    return { total: essays.length, by: by, exams: exams };
  }
  function vFrequency() {
    var f = freqModel();
    var rows = Object.keys(f.by).map(function (s) { return { s: s, n: f.by[s], pct: Math.round((f.by[s] / Math.max(1, f.total)) * 100) }; }).sort(function (a, b) { return b.n - a.n; });
    var h = head("Test Frequency — What Was Tested, and When", "Counted from BarForge's own archive of all " + f.total + " published New York essays (July 2016 – February 2026) — the same archive you study in the Essay Archive view. This is the published record, not a prediction: past frequency tells you where the examiners have lived, and the outline views annotate subjects with it.");
    h += card('<div class="bf16-tablewrap"><table class="bf16-table"><tr><th>Subject (as tagged in the archive)</th><th>Essays</th><th>Share</th><th>Frequency note</th></tr>'
      + rows.map(function (r) { return '<tr><td><b>' + esc(r.s) + '</b></td><td>' + r.n + '</td><td>' + r.pct + '%</td><td>' + (r.pct >= 10 ? "Core rotation — appears constantly; never skip it." : r.pct >= 6 ? "Regular rotation — expect it across any two administrations." : "Occasional — tested, but not every cycle; cover it after the core is cold.") + '</td></tr>'; }).join("") + '</table></div>'
      + '<div style="font-size:12.5px;opacity:.78;margin-top:8px;">Counts use the archive\'s own per-essay subject tags (one tag per essay, verified against each essay\'s question and published answers). Mixed essays are counted under their primary tag.</div>');
    var sid = S16.freqSid;
    h += card('<div style="font-weight:700;margin-bottom:6px;">When was a subject tested? Pick one</div><div style="display:flex;gap:6px;flex-wrap:wrap;">'
      + rows.map(function (r) { return '<button class="bf16-btn' + (sid === r.s ? " on" : "") + '" onclick="bf16FreqSet(\'' + esc(r.s).replace(/'/g, "\\'") + '\')">' + esc(r.s) + ' (' + r.n + ')</button>'; }).join("") + '</div>'
      + (sid && f.exams[sid] ? '<div style="font-size:13.5px;line-height:1.8;margin-top:10px;">' + f.exams[sid].map(function (x) { return '<span class="bf16-chip">' + esc(x) + '</span>'; }).join(" ") + '</div>' : '<div style="font-size:13px;opacity:.75;margin-top:8px;">Pick a subject to see every administration in the archive that tested it.</div>'));
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Essay Archive — all 117 essays", "bfGo13('arch13')") + btn("One-Sheets (annotated by doctrine)", "bfGo16('onesheet16')") + btn("Graded-Essay Set", "bfGo16('grading16')") + '</div>';
    return h;
  }
  window.bf16FreqSet = function (s) { S16.freqSid = s; window.bfGo16("frequency16"); };

  /* ==========================================================================
     P2-16 · FREE ENTRY POINTS — standalone QBank + free MPRE, surfaced.
     (Pricing tiers are a business decision; none are invented here.)
     ========================================================================== */
  function vEntry() {
    var h = head("Start Free — Entry Points", "BarForge is free and public, so its entry points are simply its strongest free doors, gathered in one place — the way other courses surface a standalone QBank and a free MPRE course. No tiers, no checkout, no sign-in: pick a door and start.");
    h += '<div class="bf16-grid">'
      + card('<b style="font-size:16px;">Standalone QBank</b><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">The Custom QBank on its own: build a quiz by subject and subtopic — timed, untimed, or tutor mode — with a rationale on every question and one-click flashcards from your misses.</div><div style="margin-top:10px;">' + btn("Open the Custom QBank", "bfGo14('qbank14')") + '</div>')
      + card('<b style="font-size:16px;">Free MPRE</b><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">The complete MPRE section, free: hub, a timed 60-question exam with a score estimate, the Ethics Lab, and the Model Rules library with the official full text.</div><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("MPRE Hub", "bfGo12('mpre12')") + btn("MPRE Timed Exam", "bfGo12('mpreexam12')") + '</div>')
      + card('<b style="font-size:16px;">Free Preview Modules</b><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">One sample module per subject — a real mini-lesson and real questions — before you commit an hour to anything.</div><div style="margin-top:10px;">' + btn("Open the Free Preview", "bfGo16('preview16')") + '</div>')
      + card('<b style="font-size:16px;">Free NYLE Door</b><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">None of the nine big competitors prominently offers NYLE prep. BarForge does: the NYLE Hub, a timed 50-question exam, and the NY Differences outlines.</div><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("NYLE Hub", "bfGo12('nyle12')") + btn("NYLE Timed Exam", "bfGo12('nyleexam12')") + '</div>')
      + '</div>';
    return h;
  }

  /* ==========================================================================
     P2-17 · TRICKS & MNEMONICS — exam tactics + memorable teaching.
     ========================================================================== */
  var TRICKS = [
    ["The Rule-Restating Distractor", "The wrong answer that perfectly restates the rule but ignores the one fact that triggers an exception. When an option sounds like a textbook paragraph, ask: 'True law — but does it decide THESE facts?' The credited answer usually engages the ugly fact; the distractor pretends it is not there."],
    ["Absolutes Confess", "'Always,' 'never,' 'automatically,' 'in every case' — in law, absolutes are usually the tell of a wrong answer, because doctrine is built from exceptions. Treat every absolute as a claim you must verify, not a gift."],
    ["The Jurisdiction Two-Step", "On any court-power question, the exam hides one missing step: long-arm OR due process, state court OR removal timing, SMJ OR supplemental limits. If your analysis only climbed one step, the other step is where the points are buried."],
    ["Who Bears the Burden Wins", "A remarkable share of close questions are decided by burden allocation: who had to plead it, prove it, object to it, or raise it. When two answers both state good law, pick the one that puts the burden on the right party."],
    ["The Second-Best Rule Trap", "Options often pair the right rule for the wrong doctrine (negligence per se standards inside a strict-liability question). Name the doctrine out loud before reading options — the name is a filter."],
    ["Dates Are Never Decoration", "A date in a fact pattern is a statute of limitations, a recording race, a perpetuities clock, or a notice deadline asking to be computed. Circle every date and ask what it starts or kills."],
    ["The Quiet Party", "When a necessary person is conspicuously absent from the options' reasoning — the unserved defendant, the unjoined indispensable party, the witness who never testified — the question is probably about that absence."],
    ["Answer the Call, Only the Call", "Essay calls are surgical: 'Discuss the claim under the First Amendment' is not an invitation to the Commerce Clause. Every paragraph outside the call earns zero and spends the clock. Underline the call's verbs before writing."],
    ["Process Before Substance in Procedure", "In Civ Pro, sequence is substance: service → jurisdiction → venue → pleading → joinder → discovery → judgment. An answer that reaches discovery while service was defective has skipped the question being asked."],
    ["The 90-Second Outline Rule", "Ninety seconds outlining an essay before writing beats nine minutes of beautiful prose on the wrong issue. Graders pay for issues spotted; the outline is where spotting happens."]
  ];
  var MNEM = [
    ["Negligence elements", "Dogs Bite Children Daily", "Duty · Breach · Causation · Damages — the dog does all four, in order."],
    ["Personal jurisdiction fairness (Burger King)", "Bears Find Cubs Playing Daily", "Burden on defendant · Forum's interest · Plaintiff's Convenience/interest · interstate judicial system's efficiency (Playing) · social policies (Daily) — five factors, five words."],
    ["Hearsay exclusions that feel unfair", "The parrot rule", "If a parrot could repeat it without thinking, it is probably a statement; the law then asks who is really testifying. Picture the parrot on the stand whenever 801 feels abstract."],
    ["Contract damages trio", "The three promises", "Expectation puts you where the promise pointed; Reliance puts you back where you started; Restitution takes back what the other side kept. Three doors out of the same broken room."],
    ["Mens rea ladder", "PKR-N: the poker night", "Purpose calls, Knowledge sees the cards, Recklessness bets anyway, Negligence never looked at his hand."],
    ["Erie in one breath", "Substance travels, procedure stays home", "Federal court applies state substantive law and federal procedural law — and when a rule is bound up with the claim, it travels."],
    ["RAP survival kit", "Kill it only if you must", "Find a life in being whose death + 21 years saves the interest before you void it. The validating life is usually hiding in the family tree."],
    ["Discovery scope chant", "Relevant, proportional, not privileged", "Say the chant at every discovery question; one of the three words is always the answer's hinge."]
  ];
  function vTricks() {
    var h = head("Tricks & Mnemonics — Exam Tactics and Memory Hooks", "The memorable-teaching layer: a tactics module of the patterns examiners use to build wrong answers, and a library of mnemonics and images in the spirit of the Memory Book — ridiculous on purpose, because ridiculous is what survives to exam day.");
    h += '<div style="font-size:16px;font-weight:800;margin:12px 0 4px;">The Tactics Module — how wrong answers are built</div>'
      + TRICKS.map(function (t, i) { return card('<b>' + (i + 1) + '. ' + esc(t[0]) + '</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">' + esc(t[1]) + '</div>'); }).join("");
    h += '<div style="font-size:16px;font-weight:800;margin:18px 0 4px;">Mnemonics & images</div><div class="bf16-grid">'
      + MNEM.map(function (m) { return card('<b>' + esc(m[0]) + '</b><div style="font-size:17px;font-weight:800;margin:6px 0;">' + esc(m[1]) + '</div><div style="font-size:13.5px;line-height:1.65;">' + esc(m[2]) + '</div>'); }).join("") + '</div>';
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Mnemonic Library (Deep Study)", "bfGo3('mnemonics')") + btn("The Memory Book systems", "bfGo15('memory15')") + btn("Trap Analysis", "bfGo2('traps')") + '</div>';
    return h;
  }

  /* ==========================================================================
     P2-18 · HANDOUTS — downloadable per-subject study guides, extending the
     existing notebooks (QBank Notebook, Highlights Notebook, Sticky-Note
     Notebook) rather than rebuilding them.
     ========================================================================== */
  function vHandouts() {
    var h = head("Handouts & Study Guides — Downloads", "Printable study guides generated from BarForge's doctrine library — one per subject, with each rule, a worked example, and the exam-form statement — plus direct doors into the notebooks already in the app. This view extends those notebooks; it does not replace any of them.");
    h += card('<div style="font-weight:700;margin-bottom:6px;">Per-subject study guides (downloadable files)</div><div style="display:flex;gap:6px;flex-wrap:wrap;">'
      + SUBJ_IDS.map(function (id) { return '<button class="bf16-btn" onclick="bf16Handout(\'' + id + '\')">' + esc(subjName(id)) + ' guide</button>'; }).join("") + '</div>'
      + '<div style="font-size:13px;opacity:.8;line-height:1.6;margin-top:8px;">Each guide is a clean print-ready file: open it in a browser and print, or save as PDF. The One-Sheets view carries the compressed version of the same material.</div>');
    h += card('<div style="font-weight:700;margin-bottom:6px;">Your notebooks, extended</div><div style="display:flex;gap:6px;flex-wrap:wrap;">'
      + btn("QBank Notebook — missed-question cards & notes", "bfGo14('notebook14')") + btn("Highlights Notebook", "bfGo4('notebook')") + btn("Highlights — subject PDFs (B&W)", "bfGo15('hlbooks15')") + btn("Sticky-Note Notebook (handwriting)", "bfGo15('snotebook15')") + btn("Print Studio — every note & card kind", "bfGo14('print14')") + '</div>'
      + '<div style="margin-top:12px;"><div style="font-size:13.5px;font-weight:600;margin-bottom:5px;">Add a handout note (saved in this browser, prints with the Print Studio\'s notebook notes door)</div>'
      + '<input class="bf16-inp" id="bf16-hn-title" placeholder="Title — e.g. Erie flow, from the Alden seminar" style="width:100%;box-sizing:border-box;margin-bottom:6px;"><textarea class="bf16-ta" id="bf16-hn-body" rows="3" placeholder="The note itself"></textarea><div style="margin-top:6px;">' + btn("Save handout note", "bf16HnAdd()") + '</div>'
      + (b16Get("bf16-handnotes", []).length ? b16Get("bf16-handnotes", []).map(function (n, i) { return '<div style="font-size:13.5px;padding:7px 0;border-bottom:1px solid var(--border-color);display:flex;justify-content:space-between;gap:8px;"><span><b>' + esc(n.title) + '</b><br><span style="opacity:.85;">' + esc(firstSentences(n.body, 2)) + '</span></span><button class="bf16-btn" onclick="bf16HnDel(' + i + ')">Delete</button></div>'; }).join("") : '') + '</div>');
    return h;
  }
  window.bf16Handout = function (sid) {
    var docs = doctrines().filter(function (d) { return d.s === sid; });
    var body = docs.map(function (d) { return '<h2>' + esc(d.t) + '</h2><p><b>Rule:</b> ' + esc(d.r) + '</p><p><b>Worked example:</b> ' + esc(d.cx) + '</p><p><b>Exam form:</b> ' + esc(firstSentences(d.c, 2)) + '</p>'; }).join("");
    dlFile("barforge-study-guide-" + slug(subjName(sid)) + ".html", '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge Study Guide — ' + esc(subjName(sid)) + '</title></head><body style="font-family:Georgia,serif;padding:36px;line-height:1.65;color:#111;max-width:820px;"><h1>' + esc(subjName(sid)) + ' — Study Guide</h1><p>BarForge handout · ' + docs.length + ' doctrines · built ' + new Date().toLocaleDateString() + '</p>' + body + '</body></html>');
    toast(subjName(sid) + " study guide downloaded.");
  };
  window.bf16HnAdd = function () {
    var t = val("bf16-hn-title").trim(), b = val("bf16-hn-body").trim();
    if (!t || !b) { toast("Write a title and the note."); return; }
    var notes = b16Get("bf14-notes", []); notes.unshift({ id: "n" + Date.now(), title: t, text: b, collection: "unfiled", ts: Date.now() }); b16Set("bf14-notes", notes);
    var mine = b16Get("bf16-handnotes", []); mine.unshift({ title: t, body: b, ts: Date.now() }); b16Set("bf16-handnotes", mine);
    markActivity(); toast("Handout note saved — it also lives in your QBank Notebook."); window.bfGo16("handouts16");
  };
  window.bf16HnDel = function (i) { var mine = b16Get("bf16-handnotes", []); mine.splice(i, 1); b16Set("bf16-handnotes", mine); window.bfGo16("handouts16"); };

  /* ==========================================================================
     P2-19 · SEGMENT TRACKS — Repeat-Taker track + LL.M./International track.
     ========================================================================== */
  var REPEAT_PLAN = [
    ["Weeks 1–2 — Diagnose, don't restart", "Take Mock A cold. Build the Mistakes Outline from it. Your enemy is not ignorance — it is the specific 10–15 doctrines that keep taxing you. Name them in writing."],
    ["Weeks 3–5 — Repair the named doctrines", "For each named doctrine: micro-lesson → Resources → QBank set on that subtopic → confidence cards until rated 4+. No new subjects until the named list shrinks."],
    ["Weeks 6–7 — Volume under timing", "Two timed sets a week plus one essay slot a week. Repeat takers lose more points to pace and panic than to doctrine — train the clock explicitly (Test Timer Studio)."],
    ["Weeks 8–9 — Mock B + essay set finish", "Mock B weighted to repaired doctrines. Finish all 8 Graded-Essay slots. Compare analytics to Mock A: the delta is your evidence the plan worked."],
    ["Final 10 days — Peak Week", "Mock C as dress rehearsal, then the Peak Week taper. Nothing new after Day 5 out."]
  ];
  var LLM_POINTS = [
    ["The New York path (Rule 520.6)", "Foreign-trained lawyers qualify for the NY bar through an ABA-approved LL.M. meeting Rule 520.6's requirements: at least 24 semester hours in an ABA-approved program, including the prescribed subjects (professional responsibility, legal research/writing/analysis, American legal studies, and subjects tested on the bar exam). Verify your program's compliance with BOLE before enrolling — the rule, not the brochure, controls."],
    ["Sequence honestly", "LL.M. coursework → bar exam (NextGen UBE) → MPRE → NYLC/NYLE → character & fitness. The MPRE and NYLE have their own calendars; missing a registration window costs a full cycle."],
    ["Where foreign training is an asset here", "Civil-law formation makes Civil Procedure and Contracts doctrine feel familiar in structure and foreign in detail — the NY distinctions (CPLR practice, UCC Article 2) are where your points hide. The NY Differences view is your highest-yield page in the app."],
    ["Language load is real — plan for it", "Timed English writing is the international candidate's tax. The Rubric Essay Grader's Organization component and the timed essay drills are your counter-training: one timed essay a week from the first month, not the last."]
  ];
  function vTracks() {
    var tab = S16.trackTab || "repeat";
    var h = head("Segment Tracks — Repeat Takers & LL.M./International", "Two tracks for the two journeys the one-size course serves worst. Both tracks run on the same BarForge content — what changes is the order, the diagnosis, and the emphasis.");
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="bf16-btn' + (tab === "repeat" ? " on" : "") + '" onclick="bf16TrackSet(\'repeat\')">Repeat-Taker Track</button><button class="bf16-btn' + (tab === "llm" ? " on" : "") + '" onclick="bf16TrackSet(\'llm\')">LL.M. / International Track</button></div>';
    if (tab === "repeat") {
      var diag = b16Get("bf16-repeat-diag", []);
      var diagItems = ["I ran out of time on at least one section", "My essays lost points on organization, not law", "The same 3–5 doctrines keep costing me questions", "Anxiety, not knowledge, was my worst section", "I studied passively (watched/read) more than I practiced", "My practice scores were fine — exam day itself went wrong"];
      h += card('<div style="font-weight:700;">Start with the honest diagnosis — check what was true last time</div>'
        + diagItems.map(function (d, i) { return '<label style="display:flex;gap:9px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--border-color);cursor:pointer;"><input type="checkbox" ' + (diag.indexOf(i) !== -1 ? "checked" : "") + ' onchange="bf16DiagToggle(' + i + ')" style="margin-top:3px;width:17px;height:17px;"><span style="font-size:14px;line-height:1.55;">' + esc(d) + '</span></label>'; }).join("")
        + '<div style="font-size:13px;opacity:.8;line-height:1.6;margin-top:8px;">Saved in this browser. Every checked line maps to a phase below — time problems to the timer work, doctrine problems to the repair phase, exam-day problems to Mock C and Peak Week.</div>');
      h += REPEAT_PLAN.map(function (p) { return card('<b>' + esc(p[0]) + '</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">' + esc(p[1]) + '</div>'); }).join("");
      h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Full-Length Mocks", "bfGo16('mock16')") + btn("Mistakes Outline", "bfGo15('mistakes15')") + btn("Test Timer Studio", "bfGo10('timer10')") + btn("Readiness & Analytics", "bfGo16('analytics16')") + '</div>';
    } else {
      h += LLM_POINTS.map(function (p) { return card('<b>' + esc(p[0]) + '</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">' + esc(p[1]) + '</div>'); }).join("");
      var chk = b16Get("bf16-llm-check", []);
      var chkItems = ["Confirm my LL.M. program's Rule 520.6 compliance with BOLE", "Calendar the MPRE registration window", "Calendar the NYLC/NYLE sequence", "One timed essay per week, starting now", "Work the NY Differences outlines for every subject"];
      h += card('<div style="font-weight:700;">LL.M. track checklist</div>' + chkItems.map(function (c, i) { return '<label style="display:flex;gap:9px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--border-color);cursor:pointer;"><input type="checkbox" ' + (chk.indexOf(i) !== -1 ? "checked" : "") + ' onchange="bf16LlmToggle(' + i + ')" style="margin-top:3px;width:17px;height:17px;"><span style="font-size:14px;line-height:1.55;">' + esc(c) + '</span></label>'; }).join(""));
      h += '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("NY Differences — CPLR & comparisons", "bfGo12('nydiff12')") + btn("NY Admission checklists", "bfGo12('nyadmit12')") + btn("NYLE Hub", "bfGo12('nyle12')") + btn("Rubric Essay Grader", "bfGo14('grader14')") + '</div>';
    }
    return h;
  }
  window.bf16TrackSet = function (t) { S16.trackTab = t; window.bfGo16("tracks16"); };
  window.bf16DiagToggle = function (i) { var d = b16Get("bf16-repeat-diag", []); var j = d.indexOf(i); if (j !== -1) d.splice(j, 1); else d.push(i); b16Set("bf16-repeat-diag", d); markActivity(); window.bfGo16("tracks16"); };
  window.bf16LlmToggle = function (i) { var d = b16Get("bf16-llm-check", []); var j = d.indexOf(i); if (j !== -1) d.splice(j, 1); else d.push(i); b16Set("bf16-llm-check", d); markActivity(); window.bfGo16("tracks16"); };

  /* ==========================================================================
     INJECTION — none. This layer deliberately adds nothing to the
     Dashboard or any existing view: every new view lives behind the
     Competitor Integration group in the All Sections panel, so the
     front page and all existing pages stay exactly as they were.
     ========================================================================== */
  function inject16() { /* intentionally empty — see note above */ }

  /* ==========================================================================
     ROUTER — same pattern as features14/15: bfGo16 + renderAll wrap (last layer).
     ========================================================================== */
  var BF16_VIEWS = { today16: 1, calendar16: 1, analytics16: 1, grading16: 1, nextgen16: 1, preview16: 1, scenarios16: 1, confidence16: 1, micro16: 1, support16: 1, mock16: 1, onesheet16: 1, game16: 1, community16: 1, frequency16: 1, entry16: 1, tricks16: 1, handouts16: 1, tracks16: 1 };
  window.BF16_VIEWS = BF16_VIEWS;
  function render16(view) {
    if (view === "today16") return vToday();
    if (view === "calendar16") return vCalendar();
    if (view === "analytics16") return vAnalytics();
    if (view === "grading16") return vGrading();
    if (view === "nextgen16") return vNextGen();
    if (view === "preview16") return vPreview();
    if (view === "scenarios16") return vScenarios();
    if (view === "confidence16") return vConfidence();
    if (view === "micro16") return vMicro();
    if (view === "support16") return vSupport();
    if (view === "mock16") return vMock();
    if (view === "onesheet16") return vOneSheet();
    if (view === "game16") return vGame();
    if (view === "community16") return vCommunity();
    if (view === "frequency16") return vFrequency();
    if (view === "entry16") return vEntry();
    if (view === "tricks16") return vTricks();
    if (view === "handouts16") return vHandouts();
    if (view === "tracks16") return vTracks();
    return "";
  }
  window.bfGo16 = function (view) {
    S16.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };
  var __b16OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __b16OrigRenderAll();
    try {
      if (BF16_VIEWS[S16.view] && STATE.deskView === S16.view) {
        var m = main(); if (m) m.innerHTML = render16(S16.view);
      } else if (!BF16_VIEWS[STATE.deskView]) {
        S16.view = null;
      }
      Object.keys(BF16_VIEWS).forEach(function (v) {
        var el = document.getElementById("desk16-" + v);
        if (el) el.classList.toggle("active", STATE.deskView === v);
      });
    } catch (e) {}
    try { inject16(); } catch (e) {}
  };
})();
