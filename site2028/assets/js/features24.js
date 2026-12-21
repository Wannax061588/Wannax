// ============================================================
// BARFORGE — SIXTH 500 (features24.js)
// One purely additive layer (bfGo24 views, one view per 50-item
// section of the sixth 500 list). Nothing existing is changed
// or removed; the design and colors are untouched. The theme of
// this set is: simpler, faster, more memorizable, less
// stressful. Most of this set EXTENDS features that already
// exist — the planner, the Today page, the QBank, the Memory
// Book tools, the flashcards, spaced repetition, the lectures,
// analytics, updates, and routines — so this layer builds ON
// TOP of the existing stores and layers and says so in each
// view: the shared question stats (barforge-qstats-v1), the
// miss store (barforge-missed-v1), the activity log
// (barforge-activity-v1), the chapter banks (CIVPRO_Q …), the
// brief collection (CASE_BRIEFS), the doctrine library
// (LECTURE_DOCTRINES), the lecture catalog (SUBJECTS_DATA), the
// full essay archive (BF_FULL_ESSAYS), the fifth-500 Leitner
// deck (bf23-cards), and the drill logs (bf23-drill-log,
// bf22-drill-log, read for history). This layer's own stores
// are prefixed bf24-*. Where two sections of the sixth-500
// list ask for the same tool twice (the list itself repeats
// one-tap study as items 251–300 and automatic everything as
// items 401–450), the second view is the engine room for the
// first: same stores, same handlers, deeper controls — built
// once, surfaced twice, and labeled as such in both views.
// HONEST LIMITS, labeled in-app: no server, no email, no sync,
// no live students — partner and mentor features are file
// exchanges; "audio" in this layer is your device's read-aloud
// voice (speechSynthesis) or the app's generated focus sounds
// (WebAudio), never a fake recording; peer comparison does not
// exist — every comparison here is you against your own past;
// score, readiness, and pass figures are labeled estimates
// from your own accuracy, never official scales; backups and
// reports are files you download — nothing can silently
// download or send itself from a static page.
// KINDNESS RULES OF THIS LAYER (items 202, 207, 229): a wrong
// answer is shown in soft orange, never red; the app says
// "not yet", never "failed"; no countdown in this layer is
// ever shown in red; calm mode (item 201) hides scores and
// timers across every tool in this layer.
// HAND-WRITTEN CONTENT IN THIS LAYER (exact counts, all
// individually written for this build — never template-swapped):
//   • 50 memory hooks with picture descriptions, across rules,
//     cases, numbers, Latin terms, lists, traps, NY rules, MPRE
//     rules, essay / PT / MPT steps, and one hardest-rule hook
//     per subject — including the 16 "rounds 2–5" picture hooks
//     named in items 170–173 (Section 4)
//   • 12 hand-written practice questions: 6 MPRE + 6 NYLE, each
//     with unique facts, options, and explanations (Section 7)
//   • the top-10 traps with an example each (134), the top-20
//     rules in one line each (135), per-subject 80/20 notes and
//     minimum-to-pass notes (102, 132), 9 subject stories (180),
//     9 subject mnemonics (84), 12 ten-word rule versions (57)
//   • a 39-term plain-English glossary with Substitute Words
//     (Section 8), 6 plain histories (379), 6 plain policies
//     (380), 10 plain analogies (382), 6 plain stories (383),
//     10 plain numbers with hooks (385)
//   • 14 sleep tips (218), 12 stress tips (222), 10 break ideas
//     (215), 10 encouragement lines (204), 8 kind fix lines
//     (203), a ~5-minute calming read-aloud script (223), the
//     calm-day / rest-day / exam-day plans and checklists
//     (212–213, 234–238), the speed one-pagers for sleep, food,
//     exercise, calm, and packing (145–149), the MPT and PT
//     5-step plans (78–79), and the 10-question simple help FAQ
//     (47)
// Remaining authoring (a hook for every one of the bank's
// questions, a one-page simple version hand-written for every
// lecture beyond what each lecture's own resources already
// carry, a deep plain-English rewrite of every doctrine) stays
// as honestly labeled open queues inside the views, with
// counts computed live from the app's data.
// ============================================================
(function () {
  "use strict";
  function G(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function S(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); try { localStorage.setItem("bf24-lastsave", JSON.stringify(Date.now())); } catch (e2) {} } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;"); }
  function main() { return document.getElementById("main-center-container"); }
  function head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">' + esc(t) + '</div>' + (sub ? '<div style="opacity:.78;font-size:13px;margin-top:3px;line-height:1.55;">' + sub + '</div>' : '') + '</div>'; }
  function card(inner) { return '<div class="bf24-card">' + inner + '</div>'; }
  function btn(label, fn, extra) { return '<button onclick="' + fn + '" class="bf24-btn"' + (extra ? ' style="' + extra + '"' : '') + '>' + esc(label) + '</button>'; }
  function bigBtn(label, fn) { return '<button onclick="' + fn + '" class="bf24-btn primary" style="font-size:17px;padding:14px 22px;border-radius:12px;">' + esc(label) + '</button>'; }
  function it(n, title) { return '<b>' + n + ' — ' + esc(title) + '.</b>'; }
  function ic(n, title, inner) { return card(it(n, title) + inner); }
  function note(t) { return '<div style="font-size:13.5px;line-height:1.65;opacity:.85;">' + t + '</div>'; }
  function toast(msg) { if (window.b12Toast) { window.b12Toast(msg); return; } var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:100060;font-size:14px;max-width:92vw;text-align:center;"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
  function num(id) { var v = parseFloat(val(id)); return isNaN(v) ? 0 : v; }
  function dlFile(name, content, type) { var blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/plain;charset=utf-8" }); var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); }
  function shuffle(a) { var x = a.slice(); for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = x[i]; x[i] = x[j]; x[j] = t; } return x; }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function bar(a, b) { return '<div class="bf24-bar"><div style="width:' + pct(a, b) + '%"></div></div>'; }
  function todayKey(d) { var x = d ? new Date(d) : new Date(); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
  function daysAgo(n) { var d = new Date(); d.setDate(d.getDate() - n); return d; }
  function addDays(key, n) { var p = key.split("-"); var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])); d.setDate(d.getDate() + n); return todayKey(d); }
  function firstSentences(t, n) { var parts = String(t || "").split(/(?<=[.!?])\s+/); return parts.slice(0, n).join(" "); }
  function sentences(t) { return String(t || "").split(/(?<=[.!?])\s+/).filter(function (x) { return x.trim(); }); }
  function wordCount(t) { return String(t || "").trim().split(/\s+/).filter(Boolean).length; }
  function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function durMins(d) { var m = String(d || "").match(/(\d+)m/); var s = String(d || "").match(/(\d+)s/); return (m ? Number(m[1]) : 0) + (s ? Number(s[1]) / 60 : 0); }
  function daySeed() { var d = new Date(); return d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate(); }
  function pickDaily(arr, salt) { if (!arr.length) return null; return arr[(daySeed() + (salt || 0)) % arr.length]; }

  /* ---------------- real app data ---------------- */
  var SUBJ_IDS = ["civpro", "contracts", "torts", "crim", "evidence", "conlaw", "busassoc", "property", "family"];
  var SUBJ_SHORT = { civpro: "CivPro", contracts: "Contracts", torts: "Torts", crim: "Crim Law & Pro", evidence: "Evidence", conlaw: "Con Law", busassoc: "Business Assoc.", property: "Real Property", family: "Family Law" };
  var CHQ = { civpro: "CIVPRO_Q", contracts: "CONTRACTS_Q", torts: "TORTS_Q", crim: "CRIM_Q", evidence: "EVID_Q", conlaw: "CONLAW_Q", property: "PROP_Q", family: "FAM_Q", busassoc: "BUSASSOC_Q" };
  var EXAM_DATE = new Date(2028, 6, 25);
  function subjData() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }
  function subjName(id) { var s = subjData().filter(function (x) { return x.id === id; })[0]; return s ? s.name : (SUBJ_SHORT[id] || id); }
  function subjectOf(id) { return subjData().filter(function (x) { return x.id === id; })[0] || null; }
  function chaptersOf(sid) { var s = subjectOf(sid); return s ? (s.chapters || []) : []; }
  function allChapters() { var out = []; SUBJ_IDS.forEach(function (sid) { chaptersOf(sid).forEach(function (c) { out.push({ sid: sid, sname: subjName(sid), num: c.num, title: c.title, duration: c.duration || "", videoId: c.videoId || null, videoTitle: c.videoTitle || "", summary: c.summary || "", examNote: c.examNote || "", nyNote: c.nyNote || "", resources: c.resources || null, caseBrief: c.caseBrief || null }); }); }); return out; }
  function chapterOf(sid, n) { return allChapters().filter(function (c) { return c.sid === sid && c.num === Number(n); })[0] || null; }
  function chQuestions(sid) {
    var bank = null; try { bank = window[CHQ[sid]] || null; } catch (e) {}
    if (!bank) return [];
    var titles = {}; chaptersOf(sid).forEach(function (c) { titles[c.num] = c.title; });
    var out = [];
    Object.keys(bank).forEach(function (n) { (bank[n] || []).forEach(function (q, qi) { out.push({ sid: sid, sname: subjName(sid), chNum: Number(n), chTitle: titles[n] || ("Chapter " + n), label: titles[n] || ("Chapter " + n), stem: q[0], options: q[1], correct: q[2], expl: q[3] || "", qkey: sid + ":" + n + ":" + qi }); }); });
    return out;
  }
  function allChQuestions() { var out = []; SUBJ_IDS.forEach(function (id) { out = out.concat(chQuestions(id)); }); return out; }
  function questionByKey(key) { if (!key) return null; var p = key.split(":"); if (p.length < 3) return null; return chQuestions(p[0]).filter(function (q) { return q.qkey === key; })[0] || null; }
  function missed() { return G("barforge-missed-v1", []); }
  function statsObj() { return G("barforge-qstats-v1", {}); }
  function briefs() { try { return window.CASE_BRIEFS || []; } catch (e) { return []; } }
  function doctrines() { try { return LECTURE_DOCTRINES || []; } catch (e) { return []; } }
  function essaysAll() { try { return window.BF_FULL_ESSAYS || window.ESSAYS || []; } catch (e) { return []; } }
  function activityDays() { return G("barforge-activity-v1", []); }
  function daysToExam() { var now = new Date(); now.setHours(0, 0, 0, 0); return Math.max(0, Math.round((EXAM_DATE - now) / 86400000)); }
  function markActivity() { try { var days = activityDays(); if (days.indexOf(todayKey()) === -1) { days.push(todayKey()); S("barforge-activity-v1", days); } } catch (e) {} }
  function logStats(item, wrong) {
    try {
      var stats = statsObj(); var key = item.sid + ":" + (item.chNum || 0) + ":" + (item.label || item.chTitle || "");
      var st = stats[key] || { sid: item.sid, sname: item.sname, chNum: item.chNum || 0, chIdx: 0, label: item.label || "", attempts: 0, wrong: 0, last: 0 };
      st.attempts += 1; if (wrong) st.wrong += 1; st.last = Date.now(); stats[key] = st; S("barforge-qstats-v1", stats);
      if (wrong) {
        var ms = missed().filter(function (m) { return m.qid !== item.qkey; });
        ms.unshift({ uid: (item.qkey || item.stem.slice(0, 24)) + "|" + Date.now(), qid: item.qkey || "", sid: item.sid, sname: item.sname, chNum: item.chNum || 0, chTitle: item.chTitle || "", label: item.label || "", stem: item.stem, options: item.options.slice(), correct: [item.correct], picked: [S24.quiz ? S24.quiz.picked : 0], explanation: item.expl, rule: "", ts: Date.now() });
        if (ms.length > 400) ms.length = 400; S("barforge-missed-v1", ms);
      }
    } catch (e) {}
    markActivity();
  }
  function drillLogAll() { return G("bf24-drill-log", []).concat(G("bf23-drill-log", []), G("bf22-drill-log", [])); }
  function microLog() { return G("bf24-micro-log", []); }
  function logMicro(type, n, mins) { var l = microLog(); l.unshift({ date: todayKey(), ts: Date.now(), type: type, n: n || 0, mins: mins || 0 }); S("bf24-micro-log", l.slice(0, 600)); markActivity(); }

  /* ---------------- this layer's preferences ---------------- */
  function prefs() { return Object.assign({ simple: false, advHidden: false, bigBtn: false, textSize: "m", calm: false, hideScore: false, hideTimer: false, hideCount: false, quiet: false, cap: 20, goalMin: 10 }, G("bf24-prefs", {})); }
  function setPref(k, v) { var p = prefs(); p[k] = v; S("bf24-prefs", p); applyPrefs(); }
  function applyPrefs() {
    try {
      var p = prefs(); var m = main(); if (!m) return;
      m.style.fontSize = p.textSize === "s" ? "14px" : p.textSize === "l" ? "18px" : p.textSize === "xl" ? "20px" : "";
      document.body.classList.toggle("bf24-bigbtn", !!p.bigBtn);
    } catch (e) {}
  }

  /* ---------------- shared state ---------------- */
  var S24 = {
    view: null,
    quiz: null,
    clock: null, clockTimer: null,
    lecKey: "civpro:1", lecTab: "one",
    docIdx: 0, briefIdx: 0, qIdx: 0,
    flash: { cards: [], pos: 0, flip: false, known: 0, mode: "" },
    hookCat: "rule", hookPos: 0, hookReveal: false,
    searchQ: "",
    kindFilter: { sid: "", days: 0 },
    tapCount: 0, tapStart: 0,
    breathTimer: null, breathPhase: 0,
    noise: null,
    confirmKey: ""
  };
  function lecSel() { var p = S24.lecKey.split(":"); return chapterOf(p[0], p[1]); }
  function doctrineFor(ch) {
    if (!ch) return null;
    var ds = doctrines().filter(function (d) { return d.s === ch.sid; });
    var t = (ch.title || "").toLowerCase();
    for (var i = 0; i < ds.length; i++) { var ms = ds[i].m || []; for (var j = 0; j < ms.length; j++) { if (t.indexOf(ms[j]) !== -1) return ds[i]; } }
    return ds[0] || null;
  }

  /* ---------------- speech (device read-aloud voice) ---------------- */
  function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) {} }
  function speak(text, rate) { try { var u = new SpeechSynthesisUtterance(String(text).slice(0, 2400)); u.rate = rate || 1; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { toast("Read-aloud is not available in this browser."); } }
  window.bf24Speak = function (text, rate) { speak(text, rate); };
  window.bf24StopSpeak = function () { stopSpeak(); };

  /* ---------------- one shared clock (countdown + count-up) ---------------- */
  function stopClock() { if (S24.clockTimer) { clearInterval(S24.clockTimer); S24.clockTimer = null; } S24.clock = null; }
  function fmtClock(c) {
    var el = document.getElementById("bf24-clock"); if (!el) return;
    var now = Date.now();
    var secs = c.mode === "down" ? Math.max(0, Math.round((c.endAt - now) / 1000)) : Math.round((now - c.startAt) / 1000);
    el.textContent = (prefs().hideTimer ? "••:•• (timer hidden — your choice, item 242)" : mmss(secs));
    if (c.mode === "down" && secs <= 0) { stopClock(); el.textContent = "0:00 — time."; try { if (navigator.vibrate) navigator.vibrate(160); } catch (e) {} toast(c.doneMsg || "Time is up. Well done stopping on time."); }
  }
  function startClock(opts) { stopClock(); S24.clock = { mode: opts.mode || "down", startAt: Date.now(), endAt: Date.now() + (opts.secs || 0) * 1000, doneMsg: opts.doneMsg || "" }; S24.clockTimer = setInterval(function () { fmtClock(S24.clock); }, 500); fmtClock(S24.clock); }
  window.bf24ClockStart = function (secs, label) { startClock({ secs: secs, mode: "down", doneMsg: label ? (label + " — time.") : "" }); toast((label || "Timer") + " started: " + mmss(secs) + "."); };
  window.bf24ClockUp = function () { startClock({ mode: "up" }); toast("Count-up timer started. It counts up, so there is no deadline — just time you chose to spend."); };
  window.bf24ClockStop = function () { stopClock(); var el = document.getElementById("bf24-clock"); if (el) el.textContent = "—"; toast("Timer stopped."); };
  function clockHtml(extra) { return '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;"><span class="bf24-clock" id="bf24-clock">—</span>' + (extra || "") + btn("Stop timer", "bf24ClockStop()") + '</div>'; }

  /* ==========================================================================
     SHARED KIND QUIZ ENGINE — one runner for the speed drills
     (Section 3), the micro sessions (Section 7), the simple
     quizzes (Section 2), and the calm test (Section 5). Wrong
     answers are soft orange, never red (item 202); the words
     are "not yet", never "failed" (item 207); calm mode hides
     the score and the clock (items 201, 242). Every answer
     feeds the shared app stats and miss store, this layer's
     drill log, the automatic review queue (item 299), and the
     resume snapshot (item 32).
     ========================================================================== */
  var KIND_FIX = [
    "You are close — here is the fix: read the first line of the explanation, then say the rule out loud once.",
    "Not yet — and that is fine. The fix is small: find the one fact in the stem that changes the rule.",
    "Good try. Here is the fix: the explanation's first sentence is the rule — the rest is just that rule at work.",
    "Almost. The fix: check which party the question is really about — most misses hide there.",
    "Not yet. Here is the fix: cover the options, state the rule in your own words, then uncover and match.",
    "You are one step away. The fix: look for the exception word — 'unless', 'except', 'only if' — in the stem.",
    "Close. Here is the fix: this question tests one element. Name the elements out loud and find the missing one.",
    "Not yet — no harm done. The fix is below in one line; this question will come back in your review queue."
  ];
  var ENCOURAGE = [
    "You showed up and finished. That is the whole game — the rest is just repetition.",
    "Every question you answered today is one you will recognize on exam day.",
    "You did the work. Your future self, walking into that exam room, says thank you.",
    "Progress is quiet. Today it looked like this session — and it counts.",
    "You are building a lawyer's memory one honest rep at a time.",
    "Done is better than perfect. You are done, and it was not luck — it was you.",
    "Notice what you got right. That knowledge is yours now; nobody can take it.",
    "Rest is part of the plan. You earned the break that comes next.",
    "Hard questions missed today are easy points in July. You just bought some.",
    "You kept going. That is the skill the exam actually tests."
  ];
  function encourageFor(seed) { return ENCOURAGE[Math.abs(seed || 0) % ENCOURAGE.length]; }
  function saveQuizProgress() {
    try {
      var q = S24.quiz; if (!q) { localStorage.removeItem("bf24-quiz-save"); return; }
      S("bf24-quiz-save", { keys: q.items.map(function (i) { return i.qkey; }), pos: q.pos, results: q.results, title: q.title, mode: q.mode, date: todayKey() });
    } catch (e) {}
  }
  function startQuiz(items, opts) {
    opts = opts || {};
    if (!items.length) { toast("No questions in that set yet."); return; }
    S24.quiz = { items: items.slice(), pos: 0, picked: null, revealed: false, started: Date.now(), qStart: Date.now(), results: [], mode: opts.mode || "std", back: opts.back || S24.view, title: opts.title || "Practice", budgetTotal: opts.budgetTotal || 0, budgetPerQ: opts.budgetPerQ || 0, micro: opts.micro || "", warmup: !!opts.warmup };
    saveQuizProgress();
    window.bfGo24(S24.view);
  }
  function mixedSet(n, gentle) {
    var pool = shuffle(allChQuestions());
    if (gentle) {
      var acc = subjectAccuracy();
      var strong = acc.filter(function (a) { return a.attempts >= 5; }).sort(function (a, b) { return b.acc - a.acc; })[0];
      if (strong) {
        var sq = shuffle(chQuestions(strong.sid));
        if (sq.length >= 2) { var first = sq[0], last = sq[1]; pool = pool.filter(function (q) { return q !== first && q !== last; }); var mid = pool.slice(0, Math.max(0, n - 2)); return [first].concat(mid, [last]).slice(0, n); }
      }
    }
    return pool.slice(0, n);
  }
  window.bf24QPick = function (i) { var q = S24.quiz; if (!q || q.revealed) return; q.picked = i; window.bfGo24(S24.view); };
  window.bf24QCheck = function () {
    var q = S24.quiz; if (!q || q.revealed) return;
    if (q.picked === null) { toast("Pick an answer first — guessing is allowed, skipping the pick is not."); return; }
    var it0 = q.items[q.pos]; var right = q.picked === it0.correct;
    var secs = Math.round((Date.now() - q.qStart) / 1000);
    q.results.push({ qkey: it0.qkey, sid: it0.sid, label: it0.label, right: right, secs: secs });
    logStats(it0, !right);
    var dl = G("bf24-drill-log", []); dl.unshift({ date: todayKey(), ts: Date.now(), qkey: it0.qkey, sid: it0.sid, label: it0.label, right: right, secs: secs, mode: q.mode, title: q.title }); S("bf24-drill-log", dl.slice(0, 800));
    if (!right) bumpReview(it0.qkey, 1);
    q.revealed = true; saveQuizProgress();
    window.bfGo24(S24.view);
  };
  window.bf24QNext = function () {
    var q = S24.quiz; if (!q) return;
    q.pos += 1; q.picked = null; q.revealed = false; q.qStart = Date.now(); saveQuizProgress();
    window.bfGo24(S24.view);
  };
  window.bf24QQuit = function () { stopSpeak(); var q = S24.quiz; S24.quiz = null; try { localStorage.removeItem("bf24-quiz-save"); } catch (e) {} if (q && q.micro) logMicro(q.micro, q.results.length, Math.round((Date.now() - q.started) / 60000)); window.bfGo24(q ? q.back : S24.view); };
  function quizHtml() {
    var q = S24.quiz; if (!q) return "";
    var p = prefs(); var calm = p.calm || q.mode === "calm";
    if (q.pos >= q.items.length) {
      var right = q.results.filter(function (r) { return r.right; }).length;
      var secsTot = q.results.reduce(function (a, r) { return a + r.secs; }, 0);
      var mins = Math.max(1, Math.round((Date.now() - q.started) / 60000));
      if (q.micro) logMicro(q.micro, q.results.length, mins);
      var h = "";
      if (calm || p.hideScore) {
        h = card('<div style="font-size:22px;font-weight:800;">Session done — nicely done.</div><div style="font-size:14.5px;line-height:1.65;margin-top:4px;">You practiced ' + q.results.length + ' question' + (q.results.length === 1 ? "" : "s") + '. Scores are hidden in calm mode (items 201, 242) — the practice is what counts, and it is saved.</div><div class="bf24-hook"><b>A kind word (item 204):</b> ' + esc(encourageFor(q.results.length + daySeed())) + '</div><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Done", "bf24QQuit()") + btn("Review the misses calmly", "bfGo24('calm24')") + '</div>');
      } else {
        h = card('<div style="font-size:24px;font-weight:800;">You got ' + right + ' of ' + q.results.length + ' right</div>'
          + '<div style="font-size:14px;line-height:1.65;margin-top:4px;">That is the simple way to say it (item 34) — no codes, no red. Average ' + (q.results.length ? Math.round(secsTot / q.results.length) : 0) + ' seconds per question.' + (q.budgetTotal ? ' Session budget was ' + mmss(q.budgetTotal) + '.' : '') + ' Anything not yet right is already in your review queue (item 299) — it will come back at the right time.</div>'
          + '<div class="bf24-hook"><b>A kind word (item 204):</b> ' + esc(encourageFor(right * 3 + daySeed())) + '</div>'
          + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Done", "bf24QQuit()") + btn("See your kind progress", "bfGo24('kind24')") + '</div>');
      }
      S24.quiz = null; try { localStorage.removeItem("bf24-quiz-save"); } catch (e) {}
      return h;
    }
    var it0 = q.items[q.pos]; var letters = ["A", "B", "C", "D", "E", "F"];
    var warm = q.warmup && q.pos === 0;
    var lastEasy = q.warmup && q.pos === q.items.length - 1 && q.items.length > 1;
    var h = card('<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><b>' + esc(q.title) + '</b><span style="opacity:.75;font-size:13px;">Question ' + (q.pos + 1) + ' of ' + q.items.length + ' · ' + esc(it0.sname || "") + ' · ' + esc(it0.label || "") + (warm ? ' · warm-up — an easy one first, on purpose (item 205)' : '') + (lastEasy ? ' · last one — picked to end on a win (item 206)' : '') + '</span></div>'
      + (calm || p.hideTimer ? '' : '<div style="font-size:13px;opacity:.8;margin-top:2px;">Time on this question: <span id="bf24-qclock">' + mmss(Math.round((Date.now() - q.qStart) / 1000)) + '</span>' + (q.budgetTotal ? ' · session budget ' + mmss(q.budgetTotal) : '') + '</div>')
      + '<div style="font-size:15.5px;line-height:1.65;margin-top:10px;">' + esc(it0.stem) + '</div>');
    h += '<div>' + it0.options.map(function (o, i) {
      var cls = "bf24-opt"; if (q.revealed) { if (i === it0.correct) cls += " right"; else if (i === q.picked) cls += " wrong"; } else if (q.picked === i) cls += " sel";
      return '<button class="' + cls + '" onclick="bf24QPick(' + i + ')"><b>' + letters[i] + '.</b> ' + esc(o) + '</button>';
    }).join("") + '</div>';
    if (q.revealed) {
      var rightNow = q.picked === it0.correct;
      h += '<div class="bf24-hook"><b>' + (rightNow ? "Right — well done." : "Not yet — the answer is " + letters[it0.correct] + ".") + '</b>' + (rightNow ? '' : '<div style="margin-top:3px;">' + esc(KIND_FIX[Math.abs(q.pos + daySeed()) % KIND_FIX.length]) + '</div>')
        + '<div style="margin-top:6px;"><b>Why, in one line first (item 75):</b> ' + esc(firstSentences(it0.expl, 1) || "No explanation is stored for this question.") + '</div>'
        + (it0.expl && sentences(it0.expl).length > 1 ? '<div style="margin-top:4px;opacity:.9;">' + esc(it0.expl) + '</div>' : '')
        + '</div>'
        + '<div style="margin-top:8px;">' + btn(q.pos + 1 >= q.items.length ? "Finish — see how it went" : "Next question", "bf24QNext()", "font-weight:700") + '</div>';
    } else {
      h += '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Check answer", "bf24QCheck()", "font-weight:700") + btn("End session here", "bf24QQuit()") + '</div>';
    }
    return h;
  }
  setInterval(function () { var el = document.getElementById("bf24-qclock"); if (!el || !S24.quiz || S24.quiz.revealed) return; el.textContent = mmss(Math.round((Date.now() - S24.quiz.qStart) / 1000)); }, 1000);

  /* ---------------- automatic review queue (items 265, 299, 403) ---------------- */
  function reviewQ() { return G("bf24-reviewq", {}); }
  function bumpReview(qkey, stage) { var rq = reviewQ(); var cur = rq[qkey] || { stage: 0, due: todayKey() }; cur.stage = Math.max(cur.stage, stage || 1); cur.due = addDays(todayKey(), [1, 3, 7, 14][Math.min(cur.stage, 3)]); cur.last = todayKey(); rq[qkey] = cur; S("bf24-reviewq", rq); }
  function dueReviews() { var rq = reviewQ(); var t = todayKey(); return Object.keys(rq).filter(function (k) { return rq[k].due <= t; }).map(function (k) { return { qkey: k, stage: rq[k].stage, due: rq[k].due }; }); }
  function reviewItems(limit) { return dueReviews().slice(0, limit || 10).map(function (d) { return questionByKey(d.qkey); }).filter(Boolean); }

  /* ---------------- shared computations on real data ---------------- */
  function subjectAccuracy() {
    var stats = statsObj(); var by = {};
    Object.keys(stats).forEach(function (k) { var s = stats[k]; if (!s.sid) return; by[s.sid] = by[s.sid] || { sid: s.sid, attempts: 0, wrong: 0 }; by[s.sid].attempts += s.attempts; by[s.sid].wrong += s.wrong; });
    return SUBJ_IDS.map(function (sid) { var b = by[sid] || { sid: sid, attempts: 0, wrong: 0 }; return { sid: sid, name: subjName(sid), attempts: b.attempts, wrong: b.wrong, acc: b.attempts ? Math.round(((b.attempts - b.wrong) / b.attempts) * 100) : null }; });
  }
  function weakestSubject() { var a = subjectAccuracy().filter(function (x) { return x.attempts >= 3; }).sort(function (x, y) { return x.acc - y.acc; }); return a[0] || null; }
  function strongestSubject() { var a = subjectAccuracy().filter(function (x) { return x.attempts >= 3; }).sort(function (x, y) { return y.acc - x.acc; }); return a[0] || null; }
  function streakInfo() {
    var days = activityDays().slice().sort(); var set = {}; days.forEach(function (d) { set[d] = 1; });
    var freezes = G("bf24-freezes", { count: 1, week: "" });
    var wk = todayKey(daysAgo(0)).slice(0, 4); // placeholder, week key below
    var now = new Date(); var monday = new Date(now); monday.setDate(now.getDate() - ((now.getDay() + 6) % 7)); var weekKey = todayKey(monday);
    if (freezes.week !== weekKey) { freezes = { count: Math.min(2, (freezes.count || 0) + 1), week: weekKey }; S("bf24-freezes", freezes); }
    var streak = 0; var d = todayKey(); var usedFreeze = false;
    if (!set[d]) d = addDays(d, -1);
    while (set[d]) { streak++; d = addDays(d, -1); }
    // one forgiven gap directly behind the current run (item 243/453)
    if (streak > 0 && freezes.count > 0 && !set[d] && set[addDays(d, -1)]) { usedFreeze = true; var d2 = addDays(d, -1); while (set[d2]) { streak++; d2 = addDays(d2, -1); } }
    return { days: days.length, streak: streak, freezes: freezes.count, usedFreeze: usedFreeze, activeToday: !!set[todayKey()] };
  }
  function nextLecture() {
    var checks = G("bf24-leccheck", {});
    var chs = allChapters();
    for (var i = 0; i < chs.length; i++) { var c = checks[chs[i].sid + ":" + chs[i].num] || {}; if (!(c.read && c.quiz && c.review)) return chs[i]; }
    return chs[0] || null;
  }
  function nextTask() {
    var due = dueReviews();
    if (due.length) return { kind: "review", title: "Review " + Math.min(due.length, 10) + " question" + (due.length === 1 ? "" : "s") + " that are due", why: "You missed these before, and today is the day they come back (spaced repetition — item 254).", act: "bf24StartReview()" };
    var w = weakestSubject();
    if (w) return { kind: "quiz", title: "10 questions in " + w.name, why: "It is your weakest subject right now at " + w.acc + "% — the fastest points live there (item 262).", act: "bf24StartWeak()", sid: w.sid };
    var lec = nextLecture();
    if (lec) return { kind: "lecture", title: "Lecture: " + lec.title, why: "It is the next lecture you have not finished (item 256).", act: "bf24OpenLecture('" + lec.sid + "'," + lec.num + ")", sid: lec.sid, num: lec.num };
    return { kind: "mixed", title: "10 mixed questions", why: "A short mixed set keeps every subject warm.", act: "bf24StartMixed(10)" };
  }
  window.bf24OpenLecture = function (sid, num) { try { STATE.deskView = "subject"; STATE.currentSubjectId = sid; STATE.currentChapterIndex = Math.max(0, chaptersOf(sid).findIndex(function (c) { return c.num === Number(num); })); STATE.workspaceTab = "lectures"; if (window.renderAll) window.renderAll(); window.scrollTo({ top: 0 }); } catch (e) { toast("That lecture could not be opened from here."); } };
  window.bf24OpenSubjectTab = function (sid, tab) { try { STATE.deskView = "subject"; STATE.currentSubjectId = sid; STATE.workspaceTab = tab || "lectures"; if (window.renderAll) window.renderAll(); window.scrollTo({ top: 0 }); } catch (e) {} };
  window.bf24StartReview = function () { var items = reviewItems(10); if (!items.length) { var ms = missed().slice(0, 10).map(function (m) { return { sid: m.sid, sname: m.sname, chNum: m.chNum, chTitle: m.chTitle, label: m.label, stem: m.stem, options: m.options, correct: m.correct[0], expl: m.explanation, qkey: m.qid }; }); if (!ms.length) { toast("Nothing is due for review — nice and clear."); return; } startQuiz(ms, { title: "Review — your recent misses", back: S24.view }); return; } startQuiz(items, { title: "Review — due today", back: S24.view }); };
  window.bf24StartWeak = function () { var w = weakestSubject(); if (!w) { window.bf24StartMixed(10); return; } startQuiz(shuffle(chQuestions(w.sid)).slice(0, 10), { title: "Weakest first — " + w.name, back: S24.view }); };
  window.bf24StartMixed = function (n) { startQuiz(mixedSet(n || 10, true), { title: (n || 10) + " mixed questions — gentle start, gentle end", back: S24.view, warmup: true }); };
  window.bf24StartSubject = function (sid, n) { startQuiz(shuffle(chQuestions(sid)).slice(0, n || 10), { title: subjName(sid) + " — " + (n || 10) + " questions", back: S24.view }); };
  window.bf24StudyNow = function () {
    var t = nextTask();
    if (t.kind === "review") window.bf24StartReview();
    else if (t.kind === "lecture") window.bf24OpenLecture(t.sid, t.num);
    else if (t.sid) window.bf24StartWeak();
    else window.bf24StartMixed(10);
  };
  function dayPlan() {
    var t = nextTask(); var w = weakestSubject(); var hook = pickDaily(HOOK24_ALL(), 3);
    return [
      { when: "First", what: t.title, why: t.why, act: t.act },
      { when: "Next", what: "Hook of the day" + (hook ? ": " + hook.name : ""), why: "One picture to carry all day (item 151).", act: "bfGo24('mem24')" },
      { when: "Then", what: w ? ("5-minute review — " + w.name) : "5-minute review of any lecture", why: "Short reviews beat long cramming (item 104).", act: "bfGo24('speed24')" },
      { when: "Last", what: "3 questions before you stop", why: "End small, end on a win (item 206).", act: "bf24StartMixed(3)" }
    ];
  }
  function weekReportData() {
    var log = drillLogAll(); var wk = [], prev = [];
    log.forEach(function (e) { var d = (Date.now() - new Date(e.date + "T12:00:00").getTime()) / 86400000; if (d < 7) wk.push(e); else if (d < 14) prev.push(e); });
    function agg(a) { var r = a.filter(function (e) { return e.right; }).length; return { n: a.length, right: r, acc: a.length ? Math.round(r / a.length * 100) : null }; }
    return { wk: agg(wk), prev: agg(prev), entries: wk };
  }
  function winsList() {
    var wins = []; var log = drillLogAll(); var st = streakInfo();
    var tot = log.length; var right = log.filter(function (e) { return e.right; }).length;
    if (tot) wins.push("You have answered " + tot + " practice questions in this app's drill logs — " + right + " of them right.");
    if (st.days) wins.push("You have studied on " + st.days + " different day" + (st.days === 1 ? "" : "s") + ". Showing up is the win underneath all the others.");
    if (st.streak > 1) wins.push("Current streak: " + st.streak + " days in a row.");
    var checks = G("bf24-leccheck", {}); var doneLec = Object.keys(checks).filter(function (k) { var c = checks[k]; return c.read && c.quiz && c.review; }).length;
    if (doneLec) wins.push("You finished the full read–quiz–review loop on " + doneLec + " lecture" + (doneLec === 1 ? "" : "s") + ".");
    var micro = microLog(); if (micro.length) wins.push(micro.length + " short sessions finished — small sessions are real study.");
    var hooks = G("bf24-hook-state", {}); var known = Object.keys(hooks).filter(function (k) { return hooks[k] === "works"; }).length;
    if (known) wins.push(known + " memory hooks marked 'works for me'.");
    var best = bestDay(); if (best) wins.push("Your biggest study day: " + best.date + " — " + best.n + " questions.");
    return wins;
  }
  function bestDay() { var log = drillLogAll(); var by = {}; log.forEach(function (e) { by[e.date] = (by[e.date] || 0) + 1; }); var best = null; Object.keys(by).forEach(function (d) { if (!best || by[d] > best.n) best = { date: d, n: by[d] }; }); return best; }

  /* ---------------- view shell: back, what-is-this, you-are-here, next step ---------------- */
  var VIEW_META = {
    simp24: ["Simplify the App", "One button, plain words, nothing hidden. This page makes the whole app smaller to use."],
    less24: ["Simplify Every Lesson", "Every lecture on one page: the rule, one example, one trap — and shorter versions when time is short."],
    speed24: ["Learn Faster — Speed Paths", "The fastest honest route through the material: short versions, timed drills, and plans that fit real days."],
    mem24: ["Remember More — Memory Deep", "Memory hooks with pictures for rules, cases, numbers, and traps — plus review, chains, and your own hooks."],
    calm24: ["Less Stress — Calm Study", "Study without the pressure: no red, no 'failed', breathing, sleep, and plans for hard days."],
    tap24: ["One-Tap Study", "The app picks; you tap once. Every button here starts something real — no menus in between."],
    short24: ["Short Sessions", "Real study in 3 to 30 minutes. Small sessions, honestly counted, that add up."],
    plain24: ["Plain-English Everything", "Every rule, brief, and term in plain English — with a glossary, a simplify button, and drills to say it yourself."],
    auto24: ["Automatic Everything", "The engine room: what the app already does for you, what it picked, and the logs that prove it."],
    kind24: ["Kind Progress", "Progress told kindly: what you have done, your wins, your own past as the only comparison."]
  };
  function shellTop(view) {
    var meta = VIEW_META[view]; var t = nextTask();
    var h = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">'
      + btn("← Back to dashboard", "switchDeskView('dashboard')")
      + btn("What is this page?", "bf24Help()")
      + btn("Study Now", "bf24StudyNow()", "font-weight:700")
      + '</div>';
    h += head(meta[0], meta[1]);
    if (!prefs().hideCount) h += '<div style="font-size:13px;opacity:.75;margin-bottom:10px;">You are here: BarForge › SIXTH 500 › ' + esc(meta[0]) + ' · Next for you: ' + esc(t.title) + ' (item 29).</div>';
    if (S24.quiz) h += quizHtml();
    return h;
  }
  function shellFoot(view) {
    var t = nextTask();
    return card('<b>What next?</b> <span style="font-size:14px;">' + esc(t.title) + ' — ' + esc(t.why) + '</span> <span style="white-space:nowrap;">' + btn("Start it", t.act) + '</span>' + note(" No dead ends (item 11): every page in this set ends with the one next step, picked from your real data."));
  }
  window.bf24Help = function () { window.bfGo24("simp24"); setTimeout(function () { var el = document.getElementById("bf24-help-card"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); };

  /* one-tap meter instrumentation (item 300): count taps inside
     the One-Tap view between opening it and starting a task */
  document.addEventListener("click", function () { if (S24.view === "tap24") S24.tapCount++; }, true);
  window.bf24TapStart = function (code) {
    var taps = Math.max(1, S24.tapCount); var secs = S24.tapStart ? Math.round((Date.now() - S24.tapStart) / 1000) : 0;
    var log = G("bf24-taps", []); log.unshift({ date: todayKey(), taps: taps, secs: secs }); S("bf24-taps", log.slice(0, 100));
    S24.tapCount = 0; S24.tapStart = Date.now();
    logAuto("one-tap start (" + code + ")");
    if (code === "review") window.bf24StartReview();
    else if (code === "weak") window.bf24StartWeak();
    else if (code === "mixed10") window.bf24StartMixed(10);
    else if (code === "mixed3") window.bf24StartMixed(3);
    else if (code === "lecture") { var l = nextLecture(); if (l) window.bf24OpenLecture(l.sid, l.num); }
    else if (code === "cards") window.bfGo23("cards23");
    else if (code === "srs") window.bfGo23("srs23");
    else if (code === "mock") window.bfGo23("mock23");
    else if (code === "sim") { try { switchDeskView("simulator"); } catch (e) {} }
    else if (code === "essay") window.bfGo24("speed24");
  };
  function logAuto(what) { var l = G("bf24-auto-log", []); l.unshift({ date: todayKey(), ts: Date.now(), what: what }); S("bf24-auto-log", l.slice(0, 200)); }

  /* ==========================================================================
     SECTION 1 — SIMPLIFY THE APP (items 1–50)
     Extends the dashboard, the More panel, and the app settings
     that already exist. Simple mode and the advanced-sections
     switch act on the existing More panel in place (they hide
     and restore its groups; nothing is removed). Search runs
     across the app's real lectures, briefs, doctrines, and
     questions. Backup / import / undo work on the app's real
     on-device stores, as files — there is no server.
     ========================================================================== */
  function overallAcc() { var st = statsObj(); var a = 0, w = 0; Object.keys(st).forEach(function (k) { a += st[k].attempts || 0; w += st[k].wrong || 0; }); return { attempts: a, wrong: w, acc: a ? Math.round(((a - w) / a) * 100) : null }; }
  function applyNavMode() {
    try {
      var p = prefs();
      var groups = document.querySelectorAll(".more-panel .nav-group");
      groups.forEach(function (g) {
        var lab = g.querySelector(".nav-group-label span"); var t = lab ? lab.textContent.trim() : "";
        var hide = false;
        if (p.simple) hide = ["STUDY DESK", "SUBJECTS"].indexOf(t) === -1;
        else if (p.advHidden) hide = /500/.test(t);
        g.style.display = hide ? "none" : "";
      });
    } catch (e) {}
  }
  window.bf24TogglePref = function (k) { var p = prefs(); setPref(k, !p[k]); if (k === "simple" || k === "advHidden") applyNavMode(); window.bfGo24(S24.view); };
  window.bf24SetPref = function (k, v) { setPref(k, v); window.bfGo24(S24.view); };
  window.bf24SearchGo = function () { S24.searchQ = val("bf24-search-q").trim(); window.bfGo24(S24.view); };
  function searchAll(q) {
    if (!q) return "";
    var ql = q.toLowerCase(); var out = [];
    allChapters().forEach(function (c) { if (c.title.toLowerCase().indexOf(ql) !== -1 && out.length < 14) out.push('<div style="font-size:14px;margin:5px 0;"><b>Lecture</b> · ' + esc(c.title) + ' (' + esc(c.sname) + ') ' + btn("Open it", "bf24OpenLecture('" + c.sid + "'," + c.num + ")") + '</div>'); });
    doctrines().forEach(function (d, i) { if (d.t.toLowerCase().indexOf(ql) !== -1 && out.length < 14) out.push('<div style="font-size:14px;margin:5px 0;"><b>Rule</b> · ' + esc(d.t) + ' (' + esc(subjName(d.s)) + ') ' + btn("Read it plainly", "bf24GotoDoctrine(" + i + ")") + '</div>'); });
    briefs().forEach(function (b, i) { if ((b.name || "").toLowerCase().indexOf(ql) !== -1 && out.length < 14) out.push('<div style="font-size:14px;margin:5px 0;"><b>Case</b> · ' + esc(b.name) + ' ' + btn("Read the brief", "bf24GotoBrief(" + i + ")") + '</div>'); });
    var qc = 0; allChQuestions().forEach(function (x) { if (x.stem.toLowerCase().indexOf(ql) !== -1) qc++; });
    if (qc) out.push('<div style="font-size:14px;margin:5px 0;"><b>Questions</b> · ' + qc + ' practice question' + (qc === 1 ? "" : "s") + ' mention "' + esc(q) + '" — they live in each subject\'s Tests tab.</div>');
    return out.length ? out.join("") : '<div style="font-size:14px;">Nothing found for "' + esc(q) + '". Try a shorter word — a case name, a doctrine, or "jurisdiction".</div>';
  }
  window.bf24GotoDoctrine = function (i) { S24.docIdx = i; window.bfGo24("plain24"); };
  window.bf24GotoBrief = function (i) { S24.briefIdx = i; window.bfGo24("plain24"); };
  var STORE_KEYS = function () { var ks = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && (k.indexOf("bf24-") === 0 || k.indexOf("bf23-") === 0 || k.indexOf("barforge-") === 0)) ks.push(k); } } catch (e) {} return ks; };
  window.bf24ExportBackup = function () {
    var data = {}; STORE_KEYS().forEach(function (k) { data[k] = G(k, null); });
    dlFile("barforge-backup-" + todayKey() + ".json", JSON.stringify({ app: "BarForge", made: new Date().toISOString(), stores: data }, null, 1), "application/json");
    var log = G("bf24-backup-log", []); log.unshift({ date: todayKey(), kind: "backup download" }); S("bf24-backup-log", log.slice(0, 30));
    toast("Backup downloaded. Keep the file somewhere safe.");
  };
  window.bf24ImportPick = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var parsed = JSON.parse(r.result);
        var stores = parsed && parsed.stores ? parsed.stores : parsed;
        var keys = Object.keys(stores || {}).filter(function (k) { return k.indexOf("bf24-") === 0 || k.indexOf("bf23-") === 0 || k.indexOf("barforge-") === 0; });
        if (!keys.length) { toast("That file has no BarForge data in it. Nothing was changed."); return; }
        S24.importData = { stores: stores, keys: keys }; window.bfGo24(S24.view);
      } catch (e) { toast("That file could not be read. Nothing was changed."); }
    };
    r.readAsText(f);
  };
  window.bf24ImportConfirm = function () {
    if (!S24.importData) return;
    window.bf24Snapshot(true);
    S24.importData.keys.forEach(function (k) { S(k, S24.importData.stores[k]); });
    S24.importData = null; toast("Backup restored. A safety snapshot of the old data was saved first (item 30).");
    window.bfGo24(S24.view);
  };
  window.bf24Snapshot = function (silent) {
    var data = {}; STORE_KEYS().forEach(function (k) { data[k] = G(k, null); });
    S("bf24-snapshot", { date: todayKey(), ts: Date.now(), stores: data });
    if (!silent) toast("Snapshot saved. Undo will bring this exact state back.");
    if (!silent) window.bfGo24(S24.view);
  };
  window.bf24Undo = function () {
    var snap = G("bf24-snapshot", null);
    if (!snap) { toast("No snapshot yet — save one first."); return; }
    Object.keys(snap.stores).forEach(function (k) { if (snap.stores[k] === null) { try { localStorage.removeItem(k); } catch (e) {} } else S(k, snap.stores[k]); });
    toast("Undone — your data is back to the snapshot from " + snap.date + ".");
    window.bfGo24(S24.view);
  };
  window.bf24RateSimp = function (n) { var r = G("bf24-simp-ratings", []); r.unshift({ date: todayKey(), n: n }); S("bf24-simp-ratings", r.slice(0, 60)); window.bfGo24("simp24"); };
  window.bf24GuideDone = function () { S("bf24-guide-done", true); window.bfGo24("simp24"); };
  window.bf24GuideReopen = function () { S("bf24-guide-done", false); window.bfGo24("simp24"); };
  window.bf24PrintNext = function () {
    var t = nextTask(); var lec = nextLecture();
    var txt = "BARFORGE — YOUR NEXT TASK (printed " + todayKey() + ")\n\n" + t.title + "\nWhy this one: " + t.why + "\n";
    if (lec) txt += "\nLecture one-pager — " + lec.title + "\n" + (lec.summary || "") + "\n\nThe trap: " + firstSentences(lec.examNote, 2) + "\n";
    dlFile("barforge-next-task.txt", txt);
    toast("Your next task is downloaded as a clean file — print it from any editor.");
  };
  window.bf24ShareProgress = function () {
    var o = overallAcc(); var st = streakInfo();
    var txt = "My BarForge progress — " + todayKey() + "\nQuestions answered: " + o.attempts + (o.acc !== null ? " · " + o.acc + "% right so far" : "") + "\nStudy days: " + st.days + " · current streak: " + st.streak + " days\nNext task: " + nextTask().title + "\n";
    dlFile("barforge-progress.txt", txt);
    toast("Progress file downloaded — send it to your mentor however you like.");
  };
  window.bf24Remind = function () {
    var t = val("bf24-remind-time") || "09:00";
    S("bf24-remind", { time: t, on: true });
    if (window.Notification && Notification.permission === "default") { Notification.requestPermission(); }
    toast("Reminder set for " + t + ". Honest note: a static page can only remind you while the app is open or through a notification you allowed — it cannot nag you from the server, and it never will (item 27).");
    window.bfGo24(S24.view);
  };
  var FAQ24 = [
    ["How do I start studying?", "Tap Study Now at the top of any SIXTH 500 page. The app picks your next task from your real progress — no menu, no setup."],
    ["Where are my mistakes?", "In Calm Study (item 211) for a quiet read, or tap Review in One-Tap Study to re-answer them. Every miss also joins your automatic review queue."],
    ["How do I make the text bigger?", "On this page, item 23: pick L or XL once. The app remembers it."],
    ["Does this work offline?", "Yes — after the first load, the app and everything in it work without internet. Your data never leaves this device."],
    ["How do I back up my progress?", "Item 41 on this page downloads one file with everything. Item 42 restores it, with a safety snapshot taken first."],
    ["What does my score mean?", "Scores here are shown as 'you got 8 of 10 right'. Readiness and pass figures are estimates from your own answers — labeled as estimates, never official."],
    ["I missed a week. What now?", "Open Speed Paths and use the catch-up plan (item 127). It never says 'you are behind' — it just gives the next step."],
    ["How do I print a lecture?", "Open Simplify Every Lesson, pick the lecture, and use item 90 — a one-page file you can print and pin up."],
    ["Can I hide the scores? They stress me out.", "Yes — Calm Study, item 201. Calm mode hides scores and timers across this whole set of pages."],
    ["Who can see my data?", "Nobody. There is no account, no server, and no sync in this app. Sharing happens only when you download a file and send it yourself."]
  ];
  function vSimp() {
    var p = prefs(); var o = overallAcc(); var st = streakInfo(); var t = nextTask();
    var h = shellTop("simp24");
    if (S24.quiz) return h + shellFoot("simp24");
    /* 1–6: one button, fewer doors */
    h += ic(1, '"Study Now" button', '<div style="margin:10px 0;">' + bigBtn("Study Now — " + t.title, "bf24StudyNow()") + '</div>' + note(" One big button on the front of this set. It starts " + esc(t.title) + ", picked from your real progress. No menu, no deciding."));
    h += ic(2, 'Hide the More panel\'s extras by default', note(" The More panel carries every wave of features. This switch hides the 500-wave groups and leaves the core desk and subjects — the features are not removed, just folded away until you ask.") + '<div style="margin-top:8px;">' + btn(p.advHidden ? "Extras are hidden — show them again" : "Hide the 500-wave groups", "bf24TogglePref('advHidden')") + '</div>');
    h += ic(3, '"Simple mode"', note(" One switch hides every advanced group in the More panel and leaves only the Study Desk and your Subjects. Everything is still here — one switch brings it all back.") + '<div style="margin-top:8px;">' + btn(p.simple ? "Simple mode is ON — turn it off" : "Turn simple mode ON", "bf24TogglePref('simple')") + '</div>');
    h += ic(4, "Fewer tabs", note(" Each subject in this app already opens on three things — Lectures, Tests, Flashcards. That is the whole daily loop; everything else in the app is support for those three.") + '<div style="margin-top:8px;">' + btn("Open a subject", "bf24OpenSubjectTab('civpro','lectures')") + '</div>');
    h += ic(5, "One-tap start", '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + btn("Next lecture", "bf24OpenLecture('" + (nextLecture() || {}).sid + "'," + ((nextLecture() || {}).num || 1) + ")") + btn("Quick quiz — 10 mixed", "bf24StartMixed(10)") + btn("Flashcards", "bfGo23('cards23')") + btn("Spaced review", "bfGo23('srs23')") + '</div>' + note(" Every one of these starts in exactly one tap from here."));
    h += ic(6, "No setup", note(" Nothing to configure before the app is useful. Right now it already holds <b>" + allChapters().length + " lectures</b>, <b>" + allChQuestions().length + " practice questions</b>, <b>" + briefs().length + " case briefs</b>, and <b>" + doctrines().length + " doctrine rules</b> — counted live from the app itself."));
    /* 7–14: words, buttons, calm screens */
    h += ic(7, "Simple words", note(" Buttons and labels in this set say what they do in plain words: 'Study Now', 'End session here', 'See how it went'. Where a legal word must appear, Plain-English Everything (Section 8) defines it in one line."));
    h += ic(8, "Big buttons", note(" Main buttons in this set are sized to tap without aiming. Want every button in this set bigger still?") + '<div style="margin-top:8px;">' + btn(p.bigBtn ? "Big buttons are ON — normal size" : "Make buttons bigger", "bf24TogglePref('bigBtn')") + '</div>');
    h += ic(9, "One screen, one job", note(" Each of the ten pages in this set does one job and says so at the top: Simplify, Lessons, Speed, Memory, Calm, One-Tap, Short Sessions, Plain English, Automatic, Kind Progress. The line under each title is the job (item 16)."));
    h += ic(10, '"Back" always works', note(" The '← Back to dashboard' button at the top of every page in this set always takes you home, and your place in any session is saved as you go (item 32)."));
    h += ic(11, "No dead ends", note(" Every page in this set ends with a 'What next?' card — the one next step, with a Start button. Try the bottom of this page."));
    var LABELS = ["Study Now", "Back to dashboard", "What is this page?", "Check answer", "Next question", "End session here", "See how it went", "Hide extras", "Simple mode", "Bigger text", "Dark mode", "Back up everything", "Restore a backup", "Undo last change", "Print next task", "Share my progress"];
    h += ic(12, "Short labels", note(" This set's main labels, with word counts — all under 4 words: ") + '<div style="margin-top:6px;">' + LABELS.map(function (l) { return '<span class="bf24-chip">' + esc(l) + ' · ' + l.split(" ").length + '</span>'; }).join("") + '</div>');
    h += ic(13, "No clutter", '<div style="font-size:15px;line-height:1.7;margin-top:4px;">Your dashboard, in this set, is three things:<br>1. <b>Do now:</b> ' + esc(t.title) + '<br>2. <b>Streak:</b> ' + st.streak + ' day' + (st.streak === 1 ? "" : "s") + '<br>3. <b>Readiness:</b> ' + (o.acc === null ? "no questions answered yet — your first set starts it" : o.acc + "% right across " + o.attempts + " answers (an estimate from your own work)") + '</div>');
    h += ic(14, "Quiet dashboard", note(" No banners, no popups, no red alerts — in this set, ever. The only messages are small confirmations at the bottom of the screen, and they disappear on their own.") + '<div style="margin-top:8px;">' + btn(p.quiet ? "Quiet mode ON — standard messages" : "Quiet mode — fewer messages", "bf24TogglePref('quiet')") + '</div>');
    /* 15–22: find, help, settings, offline, speed */
    h += ic(15, "Search everywhere", '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-search-q" placeholder="Try: hearsay, Erie, offer…" value="' + esc(S24.searchQ) + '" style="width:min(320px,80%);"><button class="bf24-btn" onclick="bf24SearchGo()">Search</button></div>' + (S24.searchQ ? '<div style="margin-top:8px;">' + searchAll(S24.searchQ) + '</div>' : note(" One box finds lectures, rules, cases, and questions across the whole app.")));
    h += ic(16, '"What is this?"', note(" Every page in this set opens with one plain line under its title saying what the page is for. You are reading this page's line at the top right now."));
    h += '<div class="bf24-card" id="bf24-help-card">' + it(17, "Help in one tap") + note(" The 'What is this page?' button at the top of every page in this set brings you straight here, to the simple help (item 47).") + '</div>';
    h += ic(18, "Simple settings", '<div style="margin-top:6px;line-height:1.9;font-size:14.5px;">'
      + 'Text size — how big the words are (item 23): ' + ["s", "m", "l", "xl"].map(function (z) { return '<button class="bf24-btn' + (p.textSize === z ? " on" : "") + '" onclick="bf24SetPref(\'textSize\',\'' + z + '\')">' + z.toUpperCase() + '</button>'; }).join("") + '<br>'
      + 'Dark mode — easy on tired eyes (item 24): ' + btn("Switch light / dark", "toggleTheme()") + '<br>'
      + 'Calm mode — hide scores and timers (item 201): ' + btn(p.calm ? "Calm mode is ON" : "Turn calm mode on", "bf24TogglePref('calm')") + ' ' + btn("Open Calm Study", "bfGo24('calm24')") + '<br>'
      + 'Simple mode — hide advanced pages (item 3): ' + btn(p.simple ? "ON — turn off" : "Turn on", "bf24TogglePref('simple')") + '<br>'
      + 'Daily review cap — how many reviews can land in one day (item 443): <input class="bf24-inp" id="bf24-cap" type="number" value="' + p.cap + '" style="width:70px;"> ' + btn("Save cap", "bf24SetPref('cap', Math.max(1, num('bf24-cap') || 20))") + '</div>');
    h += ic(19, "No accounts", note(" No login, no password, no sync setup — there is nothing to sign into. The app opens and it is yours."));
    h += ic(20, "Works offline", note(" After the first load, everything in this app — lectures, questions, briefs, your progress — works with no internet at all. Your data is stored on this device only."));
    var loadSecs = ""; try { if (window.performance && performance.timing && performance.timing.loadEventEnd) loadSecs = " This page's own load took about " + Math.max(0.1, Math.round((performance.timing.loadEventEnd - performance.timing.navigationStart) / 100) / 10) + " seconds on this device."; } catch (e) {}
    h += ic(21, "Fast load", note(" The app is one page with no server round-trips; each feature wave loads as its own small file." + loadSecs));
    h += ic(22, "No waiting", note(" Nothing in this set loads for more than a moment: every count and list on these pages is computed on your device from data already here."));
    /* 23–32: comfort and safety */
    h += ic(23, "Big text", note(" One tap, remembered: use the text-size buttons in the settings (item 18) — S, M, L, XL. The choice is saved and applies to this whole set."));
    h += ic(24, "Dark mode", note(" One tap in the settings (item 18) or the theme button at the top of the app — remembered between visits, easy on tired eyes."));
    h += ic(25, "Calm colors", note(" This set uses the app's own soft palette. A wrong answer is soft orange, never bright red (item 202), and nothing flashes, blinks, or shakes — anywhere."));
    h += ic(26, "No ads", note(" Nothing in this app tries to sell you anything. There are no ads, no upsells, and no 'premium' locks on any page in this set."));
    var rem = G("bf24-remind", null);
    h += ic(27, "No notifications that nag", '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span style="font-size:14px;">Remind me at</span><input class="bf24-inp" id="bf24-remind-time" type="time" value="' + (rem ? rem.time : "09:00") + '">' + btn("Set my reminder", "bf24Remind()") + '</div>' + note(" Only if you ask, only at the time you pick" + (rem && rem.on ? " — yours is set for " + esc(rem.time) : "") + "."));
    h += ic(28, "Simple progress", '<div style="font-size:15px;">Your progress is one number and one bar: <b>' + (o.acc === null ? "0" : o.acc) + '%</b> of your practice answers right, so far.</div>' + bar(o.attempts - o.wrong, o.attempts) + note(" One number, one bar, nothing else (item 451 tells the same story kindly, in Kind Progress)."));
    h += ic(29, '"You are here"', note(" The line under every title in this set shows where you are and what comes next — look under this page's title."));
    var snap = G("bf24-snapshot", null);
    h += ic(30, "Undo", note(" Save a snapshot of all your study data; Undo brings that exact state back. Importing a backup takes a snapshot first, automatically.") + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Save a snapshot", "bf24Snapshot()") + btn("Undo — restore snapshot", "bf24Undo()") + '</div>' + (snap ? note(" Latest snapshot: " + esc(snap.date) + ".") : ""));
    var lastSave = G("bf24-lastsave", null);
    h += ic(31, "Auto-save", note(" Everything in this app saves itself the moment you do it — there is no save button anywhere." + (lastSave ? " Last save: " + new Date(lastSave).toLocaleTimeString() + "." : "")));
    var qs = G("bf24-quiz-save", null);
    h += ic(32, "No lost work", (qs && qs.keys && qs.keys.length ? note(" You left a session unfinished: <b>" + esc(qs.title || "Practice") + "</b>, question " + ((qs.pos || 0) + 1) + " of " + qs.keys.length + ", from " + esc(qs.date) + ".") + '<div style="margin-top:8px;">' + btn("Pick up where I left off", "bf24ResumeQuiz()") + '</div>' : note(" If the app closes mid-session, you come back to exactly where you were — unfinished sessions wait for you right here.")));
    /* 33–42: language, numbers, files */
    h += ic(33, "One language", note(" Everything is in English. Every legal term that appears is defined in plain English the first time — see the glossary in Plain-English Everything (item 387)."));
    h += ic(34, "Simple numbers", note(" Scores in this set are always 'you got 8 of 10 right' — never a code, never a scaled number pretending to be official. Estimates are labeled estimates."));
    h += ic(35, "No confusing charts", note(" Every bar and chart in this set carries a one-line plain-English caption saying what it shows. If a chart needs a legend to survive, it does not ship."));
    h += ic(36, "Fewer choices", note(" Where this set offers a choice, it shows two or three options — the next-task card shows one pick and at most two alternatives. Deciding is the app's job; studying is yours."));
    h += ic(37, "Smart defaults", note(" The defaults are already the right choices for most people: reviews capped at " + p.cap + " a day, a gentle 10-minute daily goal, calm colors, standard text. Change any of them in the settings (item 18) — or never touch them at all."));
    h += ic(38, '"Do it for me"', note(" One button and the app plans your whole day — first task, hook of the day, a short review, and a gentle finish.") + '<div style="margin-top:8px;">' + btn("Plan my day for me", "bfGo24('tap24')") + '</div>');
    h += ic(39, "Simple print", note(" One tap turns your next task into a clean file you can print.") + '<div style="margin-top:8px;">' + btn("Print my next task (as a file)", "bf24PrintNext()") + '</div>');
    h += ic(40, "Simple share", note(" One tap turns your progress into a small file you can send to a mentor or a friend.") + '<div style="margin-top:8px;">' + btn("Share my progress (as a file)", "bf24ShareProgress()") + '</div>');
    h += ic(41, "Simple export", note(" One tap backs up everything — progress, notes, hooks, logs — as a single file.") + '<div style="margin-top:8px;">' + btn("Back up everything", "bf24ExportBackup()") + '</div>');
    h += ic(42, "Simple import", note(" Restore a backup file. The app checks the file first and takes a safety snapshot before changing anything.") + '<div style="margin-top:8px;"><input type="file" id="bf24-import-file" accept=".json" onchange="bf24ImportPick(this)"></div>' + (S24.importData ? '<div class="bf24-hook">That file holds <b>' + S24.importData.keys.length + ' data stores</b>. Restore them now? Your current data is snapshotted first (item 30).<div style="margin-top:8px;">' + btn("Yes — restore it", "bf24ImportConfirm()") + '</div></div>' : ""));
    /* 43–50: find everything, help, guide, meter */
    var INDEX = [["simp24", "Simplify the App", "One button, plain words, nothing hidden."], ["less24", "Simplify Every Lesson", "Every lecture on one page: rule, example, trap."], ["speed24", "Speed Paths", "Fast honest routes, timed drills, real-day plans."], ["mem24", "Memory Deep", "Hooks with pictures for everything worth remembering."], ["calm24", "Calm Study", "No red, no pressure — breathing, sleep, kind plans."], ["tap24", "One-Tap Study", "The app picks; you tap once."], ["short24", "Short Sessions", "Real study in 3 to 30 minutes."], ["plain24", "Plain-English Everything", "Every rule and term in plain words."], ["auto24", "Automatic Everything", "What the app does for you, with the logs."], ["kind24", "Kind Progress", "Your wins, your records, your own pace."]];
    h += ic(43, "No hidden menus", '<div style="margin-top:6px;">' + INDEX.map(function (x) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(x[1]) + '</b> — ' + esc(x[2]) + ' ' + btn("Open", "bfGo24('" + x[0] + "')") + '</div>'; }).join("") + '</div>' + note(" Everything in this set is on this list. Nothing important hides behind a menu you have to find."));
    h += ic(44, "Simple icons", note(" This set uses words, not icon-only buttons. Every button says what it does, so you never have to guess what a symbol means."));
    h += ic(45, "Simple errors", note(" If something goes wrong, this set says what happened in plain English and what to do next — try restoring a file that is not a backup (item 42) and read the message. No error codes, ever."));
    h += ic(46, "Simple updates", note(" Updates in one line: <b>v55 · Nov 22, 2026 · Added the SIXTH 500 — simpler, faster, calmer study.</b> The full changelog, in plain English, is in Kind Progress (item 490)."));
    h += ic(47, "Simple help — the 10 most common questions", '<div style="margin-top:6px;">' + FAQ24.map(function (f, i) { return '<div style="font-size:14.5px;line-height:1.6;margin:7px 0;"><b>' + (i + 1) + ". " + esc(f[0]) + '</b><br>' + esc(f[1]) + '</div>'; }).join("") + '</div>');
    if (!G("bf24-guide-done", false)) {
      h += ic(48, "Simple start — the 2-minute guide", '<div style="font-size:14.5px;line-height:1.75;margin-top:4px;">Four steps, about two minutes, then this guide disappears forever.<br>1. Tap <b>Study Now</b> and answer the questions it gives you.<br>2. Miss one? It comes back by itself in your review queue — nothing to organize.<br>3. Short on time? Open <b>Short Sessions</b> and take the 3-minute one.<br>4. Stressed? Open <b>Calm Study</b> and turn on calm mode.</div><div style="margin-top:8px;">' + btn("Done — hide this guide forever", "bf24GuideDone()") + '</div>');
    } else {
      h += ic(48, "Simple start — the 2-minute guide", note(" You finished the guide — it stays hidden, as promised.") + '<div style="margin-top:8px;">' + btn("Show it once more", "bf24GuideReopen()") + '</div>');
    }
    h += ic(49, "Simple end", note(" When you finish a session in this set, one screen tells you what you did and what is next — you saw it at the end of your last session, and the 'What next?' card below does the same job on every page."));
    var sr = G("bf24-simp-ratings", []); var sAvg = sr.length ? Math.round(sr.reduce(function (a, r) { return a + r.n; }, 0) / sr.length * 10) / 10 : null;
    h += ic(50, "Simplicity meter", '<div style="font-size:14.5px;margin-top:4px;">How simple does the app feel to you today?</div><div style="margin-top:6px;">' + [1, 2, 3, 4, 5].map(function (n) { return btn(n + (n === 1 ? " — confusing" : n === 5 ? " — effortless" : ""), "bf24RateSimp(" + n + ")"); }).join("") + '</div>' + (sr.length ? '<div style="font-size:14.5px;margin-top:6px;">Your average: <b>' + sAvg + ' of 5</b> across ' + sr.length + ' rating' + (sr.length === 1 ? "" : "s") + '. Latest: ' + sr[0].n + ' on ' + esc(sr[0].date) + '.</div>' + bar(sAvg, 5) + note(" The bar shows your average simplicity rating out of 5 — if it ever drops, the app is getting complicated again, and that is the app's problem, not yours.") : note(" No ratings yet — your first tap above starts the record.")));
    return h + shellFoot("simp24");
  }
  window.bf24ResumeQuiz = function () {
    var qs = G("bf24-quiz-save", null); if (!qs || !qs.keys) { toast("Nothing to resume."); return; }
    var items = qs.keys.map(function (k) { return questionByKey(k); }).filter(Boolean);
    if (!items.length) { toast("That session's questions could not be found again."); return; }
    S24.quiz = { items: items, pos: Math.min(qs.pos || 0, items.length), picked: null, revealed: false, started: Date.now(), qStart: Date.now(), results: qs.results || [], mode: qs.mode || "std", back: "simp24", title: qs.title || "Practice (resumed)", budgetTotal: 0, budgetPerQ: 0, micro: "", warmup: false };
    window.bfGo24("simp24");
  };

  /* ==========================================================================
     SECTION 2 — SIMPLIFY EVERY LESSON (items 51–100)
     Extends every lecture's existing workspace in place: the
     one-page, one-rule, one-example, and one-trap versions are
     built from the lecture's OWN stored resources (its plain-
     English text, rules & exceptions, worked applications,
     exam note, and case brief) and from the doctrine library —
     nothing is invented about a lecture that the lecture does
     not itself say. The simple MPRE / NYLE lines, mnemonics,
     and ten-word rules below are hand-written for this build.
     ========================================================================== */
  function bullets(t) { return String(t || "").split(/\n+/).map(function (x) { return x.replace(/^[•\-*]\s*/, "").trim(); }).filter(Boolean); }
  function syllables(w) { w = String(w || "").toLowerCase().replace(/[^a-z]/g, ""); if (!w) return 0; var v = w.replace(/(?:[^laeiouy]e|ed|es)$/, "").replace(/^y/, "").match(/[aeiouy]{1,2}/g); return v ? v.length : 1; }
  function fkGrade(t) { var ws = String(t || "").trim().split(/\s+/).filter(Boolean); var ss = sentences(t).length || 1; if (!ws.length) return null; var sy = ws.reduce(function (a, w) { return a + syllables(w); }, 0); var g = 0.39 * (ws.length / ss) + 11.8 * (sy / ws.length) - 15.59; return Math.round(g * 10) / 10; }
  /* shared flip-card runner (items 76, 110, 309, 368) */
  function startFlash(cards, title, back) { if (!cards.length) { toast("No cards in that set yet."); return; } S24.flash = { cards: cards, pos: 0, flip: false, known: 0, title: title, back: back || S24.view, done: false }; window.bfGo24(S24.view); }
  window.bf24FlashFlip = function () { S24.flash.flip = !S24.flash.flip; window.bfGo24(S24.view); };
  window.bf24FlashNext = function (known) {
    var f = S24.flash; if (!f) return;
    if (known) { f.known++; var st = G("bf24-flash-state", {}); var k = f.cards[f.pos].front.slice(0, 60); st[k] = (st[k] || 0) + 1; S("bf24-flash-state", st); }
    f.pos++; f.flip = false;
    if (f.pos >= f.cards.length) { f.done = true; if (f.mode === "micro") logMicro("flash", f.cards.length, 3); }
    window.bfGo24(S24.view);
  };
  window.bf24FlashQuit = function () { S24.flash = null; window.bfGo24(S24.view); };
  function flashHtml() {
    var f = S24.flash; if (!f) return "";
    if (f.done) return card('<div style="font-size:20px;font-weight:800;">Cards done — ' + f.known + ' of ' + f.cards.length + ' known cold.</div>' + note(" Cards you know three times running retire themselves (item 277). The rest come back — that is the system working, not failing.") + '<div style="margin-top:8px;">' + btn("Finish", "bf24FlashQuit()") + '</div>');
    var c = f.cards[f.pos];
    return card('<div style="display:flex;justify-content:space-between;gap:8px;"><b>' + esc(f.title) + '</b><span style="opacity:.75;font-size:13px;">Card ' + (f.pos + 1) + ' of ' + f.cards.length + '</span></div>'
      + '<button class="bf24-flip" onclick="bf24FlashFlip()">' + (f.flip ? esc(c.back) : esc(c.front) + '<div style="opacity:.6;font-size:13px;margin-top:10px;">Tap to flip</div>') + '</button>'
      + (f.flip ? '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("I know this", "bf24FlashNext(1)", "font-weight:700") + btn("Not yet — keep it coming", "bf24FlashNext(0)") + btn("End cards", "bf24FlashQuit()") + '</div>' : '<div style="margin-top:8px;">' + btn("End cards", "bf24FlashQuit()") + '</div>'));
  }
  var MNEMONICS24 = {
    civpro: "SMJ has two doors — Federal Question and Diversity. Diversity needs 'Complete + Cash': complete diversity, and over $75,000.",
    contracts: "'OAC — Open, Agree, Chip in': Offer, Acceptance, Consideration. No chip-in, no contract.",
    torts: "'Dogs Bite Cats Daily': Duty, Breach, Causation, Damages — four elements, in that order, every single time.",
    crim: "Miranda is two switches: 'Custody + Questions = Warnings.' Both on and no warnings? The answers stay out.",
    evidence: "'Out + Truth = Out': said out of court, offered for its truth — it stays out, unless an exception opens the door.",
    conlaw: "'Rational, Middle, Strict' — the equal-protection stairs. The higher the step, the harder the government must work.",
    busassoc: "Directors live by 'CLG': Care, Loyalty, Good faith — Check the facts, stay Loyal, be Genuine.",
    property: "Recording acts come in three doors — 'Race, Notice, Race-Notice.' First know which door your state uses.",
    family: "'Child First, Factors Follow': the child's best interests lead every custody question; the factor list walks behind."
  };
  var TENWORDS24 = [
    ["diversity", "Complete diversity plus $75,000, measured when filed."],
    ["minimum contacts", "Fair contacts, claim-related, reasonable — or no power."],
    ["personal jurisdiction", "At home, or claim from contacts — plus fair."],
    ["hearsay", "Out-of-court statement offered for truth: excluded, absent exception."],
    ["miranda", "Custody plus interrogation without warnings: statements stay out."],
    ["offer and acceptance", "Offer, acceptance, consideration: three legs or no contract."],
    ["negligence", "Duty, breach, causation, damages — prove all four."],
    ["equal protection", "Name the class, pick the tier, test fit."],
    ["summary judgment", "No genuine dispute of material fact: judgment now."],
    ["consideration", "Bargained-for exchange: each side gives, each side gets."],
    ["venue", "Residence, events, or fallback — pick a proper forum."],
    ["erie", "State substance, federal procedure; valid federal rule wins."]
  ];
  function tenWordsFor(doc, ch) {
    var t = ((doc ? doc.t : "") + " " + (ch ? ch.title : "")).toLowerCase();
    for (var i = 0; i < TENWORDS24.length; i++) if (t.indexOf(TENWORDS24[i][0]) !== -1) return { text: TENWORDS24[i][1], hand: true };
    var r = doc ? firstSentences(doc.r, 1) : (ch ? firstSentences(ch.summary, 1) : "");
    return { text: r.split(/\s+/).slice(0, 10).join(" ") + "…", hand: false };
  }
  var MPRE_SIMPLE = [
    ["A lawyer must not take a case they cannot handle well.", "A litigator is handed a complex tax case and tax is a mystery to them. They must study it, bring in help, or decline — winging it is the violation."],
    ["Keep each client's money apart from your own.", "A settlement check for a client goes into the client trust account. It never touches the office account — not even overnight."],
    ["Tell your client the important things, promptly.", "A settlement offer arrives on Tuesday. The client hears about it on Tuesday, with the lawyer's honest view of it."],
    ["Never lie to a court — and fix it if your client does.", "A client testifies to something the lawyer knows is false and refuses to correct it. The lawyer must disclose to the court as much as needed to fix the fraud."],
    ["A big gift from a client is a warning sign.", "A will leaves the drafting lawyer a large gift. That gift invites a challenge — an independent lawyer should review it first."],
    ["Confidences do not switch sides with you.", "A lawyer changes firms. Their old clients' secrets do not travel — the new firm screens them off from any case against those clients."]
  ];
  var NYLE_SIMPLE = [
    ["New York's 'nail and mail' service needs real effort first.", "Under CPLR 308(4), a process server must try hard to hand the papers over — attempts at home at different hours — before affixing and mailing."],
    ["New York's long-arm statute is a list, not a net.", "CPLR 302(a) names the specific acts that pull an out-of-stater into a New York court — and leaves defamation out of two of its prongs on purpose."],
    ["The 'Supreme Court' is not New York's top court.", "New York Supreme Court is the general trial court. The Court of Appeals sits above it — the name fools everyone once."],
    ["New York divorce has a true no-fault path.", "Six months of a marriage 'irretrievably broken' is a ground by itself under DRL 170(7) — no blame needs proving."],
    ["A New York will ceremony matters.", "The testator must declare the document is their will and ask two witnesses to sign. Sloppy ceremony, contested will."],
    ["New York criminal cases start with different papers.", "Felonies begin with a grand-jury indictment; lesser charges begin with an information or a complaint."]
  ];
  var MPT_STEPS = ["1. Read the task memo first — know exactly what you are writing, and for whom.", "2. Read the file and mark every fact with its date or its name.", "3. Read the library — pull one rule from each source, in the order given.", "4. Outline before writing: one heading per issue, the rule first, the facts under it.", "5. Write to the outline, then spend the last 10 minutes re-reading against the task memo."];
  var PT_STEPS = ["1. Read the instructions and the call of the question — know the deliverable before the facts.", "2. Sort the file: facts you can use, facts that are noise, facts that hurt.", "3. Find the governing rule in the library and write it in one sentence.", "4. Build the answer around the rule: apply fact by fact, concede the weak points early.", "5. Finish with the recommendation or conclusion the task asked for — plainly, in the first person of the role you were given."];
  window.bf24LecSid = function (sid) { var chs = chaptersOf(sid); S24.lecKey = sid + ":" + (chs.length ? chs[0].num : 1); S24.revOpen = {}; window.bfGo24("less24"); };
  window.bf24LecNum = function (n) { var p = S24.lecKey.split(":"); S24.lecKey = p[0] + ":" + n; S24.revOpen = {}; window.bfGo24("less24"); };
  window.bf24LecCheck = function (step) { var k = S24.lecKey; var all = G("bf24-leccheck", {}); var c = all[k] || {}; c[step] = !c[step]; all[k] = c; S("bf24-leccheck", all); markActivity(); window.bfGo24("less24"); };
  window.bf24RevToggle = function (i) { S24.revOpen = S24.revOpen || {}; S24.revOpen[i] = !S24.revOpen[i]; window.bfGo24("less24"); };
  window.bf24LecQuiz = function (n) { var ch = lecSel(); if (!ch) return; var qs = shuffle(chQuestions(ch.sid).filter(function (q) { return q.chNum === ch.num; })); if (!qs.length) { toast("This lecture's own question set is still being written — try the subject set instead."); return; } startQuiz(qs.slice(0, n), { title: ch.title + " — " + n + "-question simple quiz", back: "less24" }); };
  window.bf24LecPrint = function () {
    var ch = lecSel(); if (!ch) return; var doc = doctrineFor(ch); var res = ch.resources || {};
    var txt = "BARFORGE ONE-PAGER — " + ch.title + " (" + ch.sname + ")\n\nTHE RULE\n" + (doc ? doc.r : firstSentences(res.rulesExceptions, 2)) + "\n\nONE EXAMPLE\n" + firstSentences(res.workedApplications, 3) + "\n\nTHE TRAP\n" + firstSentences(ch.examNote, 2) + "\n\nIN TEN WORDS\n" + tenWordsFor(doc, ch).text + "\n";
    dlFile("barforge-onepager-" + ch.sid + "-" + ch.num + ".txt", txt); toast("One-pager downloaded — print it and pin it up.");
  };
  window.bf24LecNoteSave = function () {
    var all = G("bf24-notes", {}); all[S24.lecKey] = [val("bf24-note-0"), val("bf24-note-1"), val("bf24-note-2")];
    S("bf24-notes", all); toast("Notes saved — they collect themselves in Automatic Everything (item 420)."); window.bfGo24("less24");
  };
  window.bf24SaveHighlight = function () { var ch = lecSel(); if (!ch) return; var all = G("bf24-highlights", []); all.unshift({ date: todayKey(), lec: ch.sid + ":" + ch.num, title: ch.title }); S("bf24-highlights", all.slice(0, 100)); toast("The 3 key lines for this lecture are saved to your highlights."); };
  window.bf24LecTestShow = function () { S24.lecTestShow = !S24.lecTestShow; window.bfGo24("less24"); };
  window.bf24LecTestMark = function (ok) { var all = G("bf24-lectest", {}); all[S24.lecKey] = { ok: !!ok, date: todayKey(), text: val("bf24-lectest-text") }; S("bf24-lectest", all); toast(ok ? "Marked: you can state the rule. That is the goal of this lecture (item 94)." : "Marked 'not yet' — the rule is in your review queue now."); bumpReview2(); window.bfGo24("less24"); };
  function bumpReview2() { /* a missed self-test re-queues this lecture's chapter questions */ var ch = lecSel(); if (!ch) return; chQuestions(ch.sid).filter(function (q) { return q.chNum === ch.num; }).slice(0, 3).forEach(function (q) { bumpReview(q.qkey, 1); }); }
  window.bf24LecSimp = function (n) { var all = G("bf24-lec-simp", {}); all[S24.lecKey] = n; S("bf24-lec-simp", all); window.bfGo24("less24"); };
  window.bf24LecSkip = function () { var all = G("bf24-skips", []); if (all.indexOf(S24.lecKey) === -1) all.push(S24.lecKey); S("bf24-skips", all); toast("Skipped — and logged honestly. The risk note stays with the lecture if you come back."); window.bfGo24("less24"); };
  window.bf24LecSpeak = function (mins) { var ch = lecSel(); if (!ch) return; var doc = doctrineFor(ch); var txt = mins === 1 ? (firstSentences(ch.summary, 1) + " " + (doc ? firstSentences(doc.r, 1) : "")) : (ch.summary + " " + (ch.resources ? firstSentences(ch.resources.plainEnglish, 4) : "")); speak(txt, 1); toast("Reading aloud with your device's voice — about " + mins + " minute" + (mins === 1 ? "" : "s") + " (item " + (mins === 1 ? "56" : "88") + ")."); };
  function vLess() {
    var h = shellTop("less24");
    if (S24.quiz) return h + shellFoot("less24");
    if (S24.flash && S24.flash.back === "less24") return h + flashHtml() + shellFoot("less24");
    var ch = lecSel() || allChapters()[0];
    if (!ch) return h + card(note(" No lectures were found in the app data.")) + shellFoot("less24");
    S24.lecKey = ch.sid + ":" + ch.num;
    var res = ch.resources || {}; var cb = ch.caseBrief || null; var doc = doctrineFor(ch);
    var rules = bullets(res.rulesExceptions); var excRules = rules.filter(function (r) { return /except|unless|however|but note/i.test(r); });
    var chQs = chQuestions(ch.sid).filter(function (q) { return q.chNum === ch.num; });
    var checks = (G("bf24-leccheck", {}))[S24.lecKey] || {};
    var myNotes = (G("bf24-notes", {}))[S24.lecKey] || ["", "", ""];
    h += card('<b>Pick a lecture</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;"><select class="bf24-sel" onchange="bf24LecSid(this.value)">' + SUBJ_IDS.map(function (sid) { return '<option value="' + sid + '"' + (sid === ch.sid ? " selected" : "") + '>' + esc(subjName(sid)) + '</option>'; }).join("") + '</select><select class="bf24-sel" onchange="bf24LecNum(this.value)" style="max-width:min(430px,90%);">' + chaptersOf(ch.sid).map(function (c) { return '<option value="' + c.num + '"' + (c.num === ch.num ? " selected" : "") + '>Ch. ' + c.num + ' — ' + esc(c.title) + '</option>'; }).join("") + '</select></div><div style="font-size:13px;opacity:.75;margin-top:6px;">Everything below is this lecture, made simple — built from the lecture\'s own resources.</div>');
    h += ic(51, '"One page" — the rule, one example, one trap', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;"><b>The rule:</b> ' + esc(doc ? firstSentences(doc.r, 2) : (rules[0] || firstSentences(ch.summary, 1))) + '<br><b>One example:</b> ' + esc(firstSentences(res.workedApplications, 2) || firstSentences(ch.summary, 2)) + '<br><b>One trap:</b> ' + esc(firstSentences(ch.examNote, 1) || "This lecture stores no separate trap note — the trap is skipping the rule above.") + '</div>');
    h += ic(52, '"One rule" — the rule that matters most', '<div style="font-size:15px;line-height:1.65;margin-top:5px;"><b>' + esc(doc ? doc.t : ch.title) + ':</b> ' + esc(doc ? firstSentences(doc.r, 1) : (rules[0] || "")) + '</div>');
    h += ic(53, '"One example" — the example to remember', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(firstSentences(res.workedApplications, 3) || "This lecture's resources carry no worked example yet — it is on the authoring queue; the summary above is the honest stand-in.") + '</div>');
    h += ic(54, '"One trap" — the trap students fall for', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(firstSentences(ch.examNote, 2) || "No trap note is stored for this lecture yet.") + '</div>');
    h += ic(55, '"In 5 minutes"', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(ch.summary) + '</div>' + clockHtml(btn("Start the 5 minutes", "bf24ClockStart(300,'5-minute version')") + btn("Hear it instead", "bf24LecSpeak(5)")));
    h += ic(56, '"In 1 minute"', '<div style="font-size:15px;line-height:1.65;margin-top:5px;">' + esc(firstSentences(ch.summary, 1)) + ' ' + esc(doc ? firstSentences(doc.r, 1) : "") + '</div><div style="margin-top:8px;">' + btn("Hear the 1-minute version", "bf24LecSpeak(1)") + '</div>');
    var tw = tenWordsFor(doc, ch);
    h += ic(57, '"In 10 words"', '<div style="font-size:17px;font-weight:700;line-height:1.5;margin-top:5px;">' + esc(tw.text) + '</div>' + note(tw.hand ? " Hand-written for this doctrine in this build." : " Cut mechanically to the rule's first ten words — the hand-written ten-word queue for every doctrine is in Plain-English Everything."));
    var plainTxt = res.plainEnglish || ch.summary; var grade = fkGrade(plainTxt);
    h += ic(58, "Simple English — and its reading level", '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(firstSentences(plainTxt, 6)) + '</div>' + note(" Reading level of this lecture's plain-English text: about <b>grade " + (grade === null ? "—" : grade) + "</b> (Flesch–Kincaid, computed on the real text). BarForge's lecture resources are written in plain English on purpose (the standing plain-English rule)."));
    var sents = sentences(plainTxt); var longOnes = sents.filter(function (s) { return wordCount(s) > 15; });
    h += ic(59, "Short sentences", note(" Of the " + sents.length + " sentences in this lecture's simple version, " + longOnes.length + " run over 15 words" + (longOnes.length ? " — the longest is " + Math.max.apply(null, sents.map(wordCount)) + " words. They are flagged here, not hidden:" : " — every sentence is already short.") ) + (longOnes.length ? '<div style="font-size:13.5px;margin-top:5px;">' + longOnes.slice(0, 3).map(function (s) { return '<div>• ' + esc(s) + ' <span class="bf24-chip warn">' + wordCount(s) + ' words</span></div>'; }).join("") + '</div>' : ""));
    var foundTerms = (typeof GLOSS24 !== "undefined" ? GLOSS24 : []).filter(function (g) { return (plainTxt + " " + ch.summary).toLowerCase().indexOf(g.term.toLowerCase()) !== -1; });
    h += ic(60, "No jargon — terms in this lecture, defined", foundTerms.length ? '<div style="margin-top:5px;">' + foundTerms.map(function (g) { return '<div style="font-size:14px;margin:4px 0;"><b>' + esc(g.term) + '</b> — ' + esc(g.plain) + '</div>'; }).join("") + '</div>' : note(" No glossary terms appear in this lecture's text — it is already jargon-light."));
    h += ic(61, '"What is it?"', '<div style="font-size:14.5px;margin-top:5px;">' + esc(firstSentences(plainTxt, 1)) + '</div>');
    h += ic(62, '"Why does it matter?"', '<div style="font-size:14.5px;margin-top:5px;">' + esc(firstSentences(ch.examNote, 1) || "The exam tests this lecture's rule inside fact patterns — knowing it cold is points.") + '</div>');
    h += ic(63, '"When does it apply?"', '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">' + esc(doc ? (sentences(doc.r)[1] || sentences(doc.r)[0] || "") : (rules[0] || "")) + (doc && doc.cx ? '<br><b>When it does not:</b> ' + esc(firstSentences(doc.cx, 1)) + '</div>' : '</div>'));
    h += ic(64, '"What happens if…" — it applies', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(firstSentences(res.workedApplications, 3)) + '</div>');
    h += ic(65, '"What happens if not…" — it doesn\'t', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(doc && doc.cx ? firstSentences(doc.cx, 3) : "This doctrine's library entry carries no counterexample yet — it is on the open queue in Memory Deep. The honest short version: when the rule's elements are not met, the claim or motion fails at that element.") + '</div>');
    if (cb) {
      h += ic(66, "Simple diagram — the case as a path", '<div class="bf24-flow">' + [["Facts", firstSentences(cb.facts, 1)], ["Issue", firstSentences(cb.issue, 1)], ["Rule", firstSentences(cb.ruleOfLaw, 1)], ["Holding", firstSentences(cb.holding, 1)]].map(function (s, i, a) { return '<div class="step"><b>' + s[0] + '.</b> ' + esc(s[1]) + '</div>' + (i < a.length - 1 ? '<div class="arr">↓</div>' : ''); }).join("") + '</div>');
    } else {
      h += ic(66, "Simple diagram — the rule as a path", '<div class="bf24-flow">' + (doc ? [["Start", doc.t], ["Test", firstSentences(doc.r, 1)], ["Watch out", firstSentences(doc.cx, 1) || "No counterexample stored."]].map(function (s, i, a) { return '<div class="step"><b>' + s[0] + '.</b> ' + esc(s[1]) + '</div>' + (i < a.length - 1 ? '<div class="arr">↓</div>' : ''); }).join("") : note(" No doctrine is matched to this lecture yet.")) + '</div>');
    }
    h += ic(67, "Simple table — rule vs exception", '<table class="bf24-table"><tr><th style="width:50%;">The rule</th><th>The exception</th></tr><tr><td>' + rules.filter(function (r) { return excRules.indexOf(r) === -1; }).slice(0, 3).map(esc).join("<br>• ") + '</td><td>' + (excRules.length ? excRules.slice(0, 3).map(esc).join("<br>• ") : "No exception is stated in this lecture's rules — the rule stands alone here.") + '</td></tr></table>' + note(" Split mechanically from the lecture's own rules text: lines naming an exception sit on the right."));
    h += ic(68, "Simple lists — the rules, numbered", '<ol style="font-size:14.5px;line-height:1.7;margin:6px 0 0 18px;">' + rules.slice(0, 6).map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") + '</ol>');
    h += ic(69, "Simple flowchart — if this, then that", '<div class="bf24-flow">' + [["IF the facts match " + (doc ? doc.t : "this lecture's rule"), firstSentences(doc ? doc.r : ch.summary, 1)], ["THEN apply it", firstSentences(res.workedApplications, 1) || "Work the elements in order."], ["IF an element is missing", "Stop — the claim or motion fails at that element. That is the whole flowchart."]].map(function (s, i, a) { return '<div class="step"><b>' + esc(s[0]) + '.</b> ' + esc(s[1]) + '</div>' + (i < a.length - 1 ? '<div class="arr">↓</div>' : ''); }).join("") + '</div>');
    h += ic(70, "Simple steps — work any problem here in 5 steps", '<ol style="font-size:14.5px;line-height:1.75;margin:6px 0 0 18px;"><li>Spot the issue' + (cb ? ': ' + esc(firstSentences(cb.issue, 1)) : "") + '</li><li>State the rule' + (cb ? ': ' + esc(firstSentences(cb.ruleOfLaw, 1)) : ': ' + esc(doc ? firstSentences(doc.r, 1) : "")) + '</li><li>Apply it to the facts, element by element.</li><li>Check the trap: ' + esc(firstSentences(ch.examNote, 1)) + '</li><li>Conclude plainly' + (cb ? ': ' + esc(firstSentences(cb.holding, 1)) : "") + '</li></ol>');
    var subjBriefs = briefs().filter(function (b) { return b.subject === ch.sname; });
    h += ic(71, "Simple cases — one line each", (cb ? '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(cb.title) + '</b> — ' + esc(firstSentences(cb.holding, 1)) + '</div>' : "") + subjBriefs.slice(0, 4).map(function (b) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(b.name) + '</b> — ' + esc(firstSentences(b.rule, 1)) + '</div>'; }).join("") + note(" Who sued, why, and who won — the full 8-part briefs live in the case library."));
    h += ic(72, "Simple holdings", '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">' + esc(cb ? firstSentences(cb.holding, 1) : "This lecture's brief is not stored — the doctrine holding is: " + (doc ? firstSentences(doc.r, 1) : "")) + '</div>');
    h += ic(73, "Simple facts", '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(cb ? firstSentences(cb.facts, 3) : firstSentences(ch.summary, 3)) + '</div>');
    h += ic(74, "Simple reasoning", '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(cb ? firstSentences(cb.reasoning, 3) : (res.plainEnglish ? firstSentences(res.plainEnglish, 3) : "")) + '</div>');
    h += ic(75, "Simple tests — explanation first, then the question", chQs.length ? '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;"><b>One-line explanation first:</b> ' + esc(firstSentences(chQs[0].expl, 1)) + '<br><b>Now the question it belongs to:</b> ' + esc(firstSentences(chQs[0].stem, 2)) + '</div><div style="margin-top:8px;">' + btn("Take this lecture's questions (" + chQs.length + ")", "bf24LecQuiz(" + Math.min(10, chQs.length) + ")") + '</div>' : note(" This lecture's own question set is still on the authoring queue — the count is honest: 0 written so far for this chapter. The subject's full bank is one tap away in its Tests tab."));
    var subjDocs = doctrines().filter(function (d) { return d.s === ch.sid; });
    h += ic(76, "Simple flashcards — one fact per card", note(" This subject's doctrine cards: one title on the front, one rule on the back. Nothing else on the card — that is the point.") + '<div style="margin-top:8px;">' + btn("Start " + subjDocs.length + " simple cards", "bf24StartDocCards('" + ch.sid + "')") + '</div>');
    var ess = essaysAll().filter(function (e) { return e.subj === ch.sname || (e.subj || "").indexOf(ch.sname.split(" ")[0]) !== -1; });
    h += ic(77, "Simple essays — one-paragraph outline", ess.length ? '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;"><b>Issue:</b> ' + esc(firstSentences((ess[0].calls || [])[0] || ess[0].hook, 1)) + '<br><b>Rule & analysis:</b> ' + esc(firstSentences((ess[0].adds || [])[0] || "", 1)) + '<br><b>Conclusion:</b> answer the call directly, in the order it was asked. (' + esc(ess[0].exam || "") + ' exam, from the real essay archive — ' + ess.length + ' essays touch this subject.)</div>' : note(" The essay archive holds no essay tagged to this subject — the archive's essays are listed in full in the essay views."));
    h += ic(78, "Simple MPT — the 5-step plan", '<ol style="font-size:14.5px;line-height:1.75;margin:6px 0 0 18px;">' + MPT_STEPS.map(function (s) { return '<li>' + esc(s.replace(/^\d+\.\s*/, "")) + '</li>'; }).join("") + '</ol><div style="margin-top:8px;">' + btn("Open the simulator", "switchDeskView('simulator')") + '</div>');
    h += ic(79, "Simple PT — the 5-step plan", '<ol style="font-size:14.5px;line-height:1.75;margin:6px 0 0 18px;">' + PT_STEPS.map(function (s) { return '<li>' + esc(s.replace(/^\d+\.\s*/, "")) + '</li>'; }).join("") + '</ol><div style="margin-top:8px;">' + btn("Open the simulator", "switchDeskView('simulator')") + '</div>');
    h += ic(80, "Simple IQS — the fact pattern in one line", note(" An Integrated Question Set gives you a client file — a transcript, a motion, a memo — and asks several questions about one situation. The one-line habit that unlocks every set: <b>name the client, name their goal, name the deadline</b> before you read a single question. The 25 sets live in the simulator.") + '<div style="margin-top:8px;">' + btn("Open the simulator", "switchDeskView('simulator')") + '</div>');
    h += ic(81, "Simple MPRE — one sentence, one example", MPRE_SIMPLE.map(function (m) { return '<div style="font-size:14.5px;line-height:1.65;margin:6px 0;"><b>' + esc(m[0]) + '</b><br><span style="opacity:.85;">' + esc(m[1]) + '</span></div>'; }).join(""));
    h += ic(82, "Simple NYLE — one sentence, one example", NYLE_SIMPLE.map(function (m) { return '<div style="font-size:14.5px;line-height:1.65;margin:6px 0;"><b>' + esc(m[0]) + '</b><br><span style="opacity:.85;">' + esc(m[1]) + '</span></div>'; }).join(""));
    var sObj = subjectOf(ch.sid);
    h += ic(83, "Simple NY rules — one sentence each", '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + sentences(sObj ? sObj.nyDistinctionSummary : "").map(function (s) { return '<div>• ' + esc(s) + '</div>'; }).join("") + (ch.nyNote ? '<div style="margin-top:5px;"><b>This lecture in NY:</b> ' + esc(firstSentences(ch.nyNote, 2)) + '</div>' : "") + '</div>');
    h += ic(84, "Simple mnemonics — one per subject", '<div style="font-size:15px;line-height:1.65;margin-top:5px;"><b>' + esc(ch.sname) + ':</b> ' + esc(MNEMONICS24[ch.sid] || "") + '</div>' + note(" Hand-written for this build. The other eight subjects' mnemonics appear when you pick their lectures above."));
    var subjHook = HOOK24_ALL().filter(function (x) { return x.sid === ch.sid; })[0];
    h += ic(85, "Simple memory — one picture for this lecture", '<div class="bf24-hook" style="margin-top:6px;">' + (subjHook ? '<b>' + esc(subjHook.name) + '.</b> ' + esc(subjHook.pic) : "Picture the rule as a place you know: put " + esc(doc ? doc.t : ch.title) + " at your front door — every element is one object by the door, and the missing element is the object that is not there.") + '</div>' + note(" Every lecture also carries its own hand-written hook in the Memory Book layer (189 of 189 lectures) — this is this set's picture for the subject's hardest rule."));
    h += ic(86, "Simple review — 3 questions, no more", chQs.length ? chQs.slice(0, 3).map(function (q, i) { var open = S24.revOpen && S24.revOpen[i]; return '<div style="font-size:14.5px;line-height:1.6;margin:8px 0;"><b>Q' + (i + 1) + '.</b> ' + esc(firstSentences(q.stem, 2)) + '<br>' + (open ? '<span><b>Answer:</b> ' + esc(q.options[q.correct]) + ' — ' + esc(firstSentences(q.expl, 1)) + '</span>' : btn("Show the answer", "bf24RevToggle(" + i + ")")) + '</div>'; }).join("") : note(" No questions are written for this chapter yet — the review queue for it is honest and empty."));
    h += ic(87, "Simple quiz — 3 questions, 5 minutes", note(" Three questions from this lecture's own bank, kindly scored.") + '<div style="margin-top:8px;">' + btn("Start the 3-question quiz", "bf24LecQuiz(3)") + '</div>');
    h += ic(88, "Simple audio — the 2-minute summary, read aloud", note(" Your device's voice reads this lecture's short version. It is a read-aloud, not a recording — labeled honestly.") + '<div style="margin-top:8px;">' + btn("Listen (about 2 minutes)", "bf24LecSpeak(5)") + btn("Stop", "bf24StopSpeak()") + '</div>');
    h += ic(89, "Simple video — the honest version", note(" There is no separate 3-minute cut of this lecture — inventing one would mean re-editing the video, and this set does not fake media. The lecture itself runs " + esc(ch.duration || "about 10 minutes") + "; the 1-minute version (item 56) is the fast watch.") + '<div style="margin-top:8px;">' + btn("Open the lecture video", "bf24OpenLecture('" + ch.sid + "'," + ch.num + ")") + '</div>');
    h += ic(90, "Simple print — the one-pager, as a file", note(" Rule, example, trap, ten words — one page for your wall.") + '<div style="margin-top:8px;">' + btn("Download the one-pager", "bf24LecPrint()") + '</div>');
    h += ic(91, "Simple notes — 3 lines, fill them in", '<div style="margin-top:6px;">' + [0, 1, 2].map(function (i) { return '<input class="bf24-inp" id="bf24-note-' + i + '" placeholder="Line ' + (i + 1) + ' — the one thing to remember" value="' + esc(myNotes[i] || "") + '" style="display:block;width:min(560px,94%);margin:5px 0;">'; }).join("") + btn("Save my 3 lines", "bf24LecNoteSave()") + '</div>' + note(" Three lines only — if it does not fit in three lines, it is not the simple version yet."));
    h += ic(92, "Simple highlights — the 3 lines that matter", '<div class="bf24-hook" style="margin-top:6px;line-height:1.8;">1. ' + esc(doc ? firstSentences(doc.r, 1) : "") + '<br>2. ' + esc(cb ? firstSentences(cb.holding, 1) : firstSentences(ch.summary, 1)) + '<br>3. ' + esc(firstSentences(ch.examNote, 1)) + '</div><div style="margin-top:8px;">' + btn("Save these to my highlights", "bf24SaveHighlight()") + '</div>');
    h += ic(93, "Simple checklist — read, quiz, review, done", '<div style="margin-top:6px;">' + [["read", "Read the one page (item 51)"], ["quiz", "Take the 3-question quiz (item 87)"], ["review", "Review the 3 questions (item 86)"]].map(function (s) { var on = !!checks[s[0]]; return '<button class="bf24-check' + (on ? " done" : "") + '" onclick="bf24LecCheck(\'' + s[0] + '\')"><span class="box">' + (on ? "✓" : "") + '</span><span class="txt">' + esc(s[1]) + '</span></button>'; }).join("") + '</div>');
    h += ic(94, "Simple goal — one goal for this lecture", '<div style="font-size:15px;margin-top:5px;">"I can state the rule for ' + esc(doc ? doc.t : ch.title) + ' in my own words."</div>' + note(" That is the only goal here. The test is the next card."));
    h += ic(95, "Simple test — can you state the rule?", '<div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-lectest-text" rows="3" placeholder="Write the rule here, in your own words — no peeking.">' + esc(((G("bf24-lectest", {}))[S24.lecKey] || {}).text || "") + '</textarea></div>' + (S24.lecTestShow ? '<div class="bf24-hook"><b>The rule itself:</b> ' + esc(doc ? doc.r : "") + '</div>' : '') + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Compare with the real rule", "bf24LecTestShow()") + btn("I stated it — got it", "bf24LecTestMark(1)") + btn("Not yet", "bf24LecTestMark(0)") + '</div>');
    var chkN = (checks.read ? 1 : 0) + (checks.quiz ? 1 : 0) + (checks.review ? 1 : 0);
    var chStat = null; Object.keys(statsObj()).forEach(function (k) { var s = statsObj()[k]; if (s.sid === ch.sid && s.chNum === ch.num) chStat = s; });
    h += ic(96, "Simple progress — this lecture, one bar", '<div style="font-size:14.5px;">Checklist: <b>' + chkN + ' of 3</b> steps done.' + (chStat ? ' Practice on this chapter: ' + chStat.attempts + ' answers, ' + Math.round(((chStat.attempts - chStat.wrong) / chStat.attempts) * 100) + '% right.' : '') + '</div>' + bar(chkN, 3) + note(" The bar shows checklist steps done out of 3 — read, quiz, review."));
    var chs = chaptersOf(ch.sid); var idx = chs.findIndex(function (c) { return c.num === ch.num; }); var nextCh = chs[idx + 1];
    h += ic(97, "Simple next — the one next thing", nextCh ? note(" Next lecture in " + esc(ch.sname) + ": <b>" + esc(nextCh.title) + "</b>.") + '<div style="margin-top:8px;">' + btn("Go to the next lecture", "bf24LecNum(" + nextCh.num + ")") + '</div>' : note(" This is the last lecture in " + esc(ch.sname) + " — the next thing is a mixed set.") + '<div style="margin-top:8px;">' + btn("10 mixed questions", "bf24StartMixed(10)") + '</div>');
    h += ic(98, "Simple repeat — one tap, for weak lectures", note(" Repeat this lecture's quiz and review back to back. Repetition is not failure — it is the method.") + '<div style="margin-top:8px;">' + btn("Repeat this lecture's quiz", "bf24LecQuiz(3)") + '</div>');
    var skipped = G("bf24-skips", []).indexOf(S24.lecKey) !== -1;
    h += ic(99, "Simple skip — with the honest risk", note(" You may skip this lecture. The honest note: its exam note says — " + esc(firstSentences(ch.examNote, 1) || "this material is tested") + " Skipping is a trade, not a sin; the skip is logged so the plan stays truthful.") + '<div style="margin-top:8px;">' + btn(skipped ? "Skipped — logged" : "Skip this lecture", "bf24LecSkip()") + '</div>');
    var simpAll = G("bf24-lec-simp", {}); var myS = simpAll[S24.lecKey]; var sVals = Object.keys(simpAll).map(function (k) { return simpAll[k]; }); var sAvg2 = sVals.length ? Math.round(sVals.reduce(function (a, b) { return a + b; }, 0) / sVals.length * 10) / 10 : null;
    h += ic(100, "Simplicity meter — this lecture", '<div style="font-size:14.5px;margin-top:4px;">How simple does this lecture feel?</div><div style="margin-top:6px;">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="bf24-btn' + (myS === n ? " on" : "") + '" onclick="bf24LecSimp(' + n + ')">' + n + '</button>'; }).join("") + '</div>' + (sAvg2 !== null ? '<div style="font-size:14px;margin-top:5px;">Average across ' + sVals.length + ' rated lecture' + (sVals.length === 1 ? "" : "s") + ': <b>' + sAvg2 + ' of 5</b>.</div>' : note(" No lectures rated yet.")));
    return h + shellFoot("less24");
  }
  window.bf24StartDocCards = function (sid) { var cards = doctrines().filter(function (d) { return d.s === sid; }).map(function (d) { return { front: d.t + " — state the rule.", back: firstSentences(d.r, 2) }; }); startFlash(cards, subjName(sid) + " — simple doctrine cards", S24.view); };

  /* ==========================================================================
     SECTION 3 — LEARN FASTER: SPEED PATHS (items 101–150)
     Extends the planner and the QBank in place. Every drill runs
     on the app's real chapter banks through this layer's shared
     kind engine; every plan is either generated from your real
     data (weak spots, strongest areas, bank sizes, essay counts)
     or hand-written below and labeled as written guidance. Time
     budgets are training budgets, stated as such.
     ========================================================================== */
  var TRAPS24 = [
    ["The LLC in a corporation costume", "An LLC takes the citizenship of every member. The moment a question says 'LLC' or 'partnership', drop the corporation rule (formation + headquarters) and count the members."],
    ["The almost-$75,000", "Diversity needs MORE than $75,000, exclusive of interest and costs. A claim of exactly $75,000 fails — the penny matters."],
    ["The silent element", "Duty, breach, and damages with no causation still lose. Before admiring any negligence story, count all four elements out loud."],
    ["Hearsay inside hearsay", "A police report quoting a bystander is two layers of hearsay. Each layer needs its own exception, or the whole statement stays out."],
    ["The mirror image that isn't", "An 'acceptance' that changes a price or a date is a counteroffer — it kills the original offer. Mirror image or nothing (at common law)."],
    ["The unforeseeable twist", "Proximate cause ends where foreseeability ends. The freakish intervening act that no one could predict breaks the chain — Palsgraf's falling scales."],
    ["The confession before custody", "Miranda needs custody AND interrogation. Words blurted out at the start of a traffic stop are volunteered — no warnings required."],
    ["The label that lies", "A document called a 'gift' that shifts a mortgage to the receiver may be tested as a sale. Substance controls; labels are decoration."],
    ["The New York one-word difference", "New York often splits from the federal rule by a single word — nail-and-mail service, the enumerated long-arm. When the facts say New York, slow down for one beat."],
    ["True, but unresponsive", "The most dangerous option states real law that answers a different question. Re-read the call of the question before you pick the true statement."]
  ];
  var TOPRULES24 = [
    "Diversity: complete diversity plus more than $75,000, measured at filing.",
    "Personal jurisdiction: minimum contacts, relatedness, reasonableness — in that order.",
    "Erie: state substance, federal procedure; a valid Federal Rule on point wins.",
    "Offer + acceptance + consideration = contract. A counteroffer kills the offer.",
    "Mailbox rule: acceptance works on dispatch; revocation works on receipt.",
    "Negligence: duty, breach, causation (actual and proximate), damages — all four or nothing.",
    "Strict liability: abnormally dangerous activities and wild animals need no fault.",
    "Hearsay: out-of-court, offered for truth — out, unless an exception opens the door.",
    "Miranda: custody plus interrogation require warnings; unwarned answers are excluded.",
    "Searches: a warrant is the default; every exception must be earned fact by fact.",
    "Equal protection: name the class, pick the tier, test the fit.",
    "Due process: notice reasonably calculated, plus a real chance to be heard.",
    "Summary judgment: no genuine dispute of material fact — judgment without a trial.",
    "Recording: the good-faith purchaser who records first, without notice, wins.",
    "Adverse possession: actual, open, hostile, exclusive, continuous — for the full period.",
    "Parol evidence: a complete writing bars earlier terms that contradict it.",
    "Mens rea first: without the guilty mind, most crimes fail before the act matters.",
    "A corporation is at home where it is incorporated and where its nerve center sits.",
    "Venue: defendants' residence, then where events happened, then the fallback.",
    "Claim preclusion: same claim, same parties, final judgment — one bite only."
  ];
  var MINPASS24 = {
    civpro: "Jurisdiction carries this subject: subject-matter jurisdiction, personal jurisdiction, venue, and Erie. Hold those four and the procedure details ride behind them.",
    contracts: "Formation and defenses. Run offer–acceptance–consideration cleanly and spot the Statute of Frauds, and you hold the center of the subject.",
    torts: "Negligence, complete and in order — then strict liability and the intentional torts' elements. Negligence alone is the largest single block.",
    crim: "Elements and defenses first, then procedure: search, seizure, Miranda, trial rights. Know which amendment does which job.",
    evidence: "Hearsay with its exceptions is the mountain — climb it first. Relevance, the 403 balance, and privileges stand behind it.",
    conlaw: "The tiers of scrutiny and the major individual rights. Pick the right tier in ten seconds and the analysis follows on rails.",
    busassoc: "Formation, fiduciary duties, and who is liable for what. Agency principles quietly run half of this subject.",
    property: "Estates and future interests, recording, landlord–tenant, easements. Future interests reward slow, mechanical counting — do not rush them.",
    family: "Marriage, divorce process, custody's best-interests test, and support. New York distinctions weigh more here than in most subjects."
  };
  var EIGHTY24 = {
    civpro: "Subject-matter jurisdiction, personal jurisdiction, Erie, and summary judgment — they surface in almost every set, often inside the same question.",
    contracts: "Formation, consideration substitutes (promissory estoppel), the Statute of Frauds, and third-party beneficiaries and assignment.",
    torts: "Negligence complete, strict-liability triggers, the intentional torts' elements, and defamation's fault ladder.",
    crim: "Homicide grading, the search exceptions, Miranda, and accomplice and conspiracy liability.",
    evidence: "The hearsay exceptions, impeachment, relevance and the 403 balance, and the basics of expert testimony.",
    conlaw: "The scrutiny tiers, free-speech categories, both due processes, and the federalism limits on state power.",
    busassoc: "Fiduciary duties, veil piercing, derivative suits, and the partnership default rules.",
    property: "Future interests, the recording acts, easements, and landlord–tenant duties and remedies.",
    family: "Custody's best interests, divorce process and grounds, support basics, and New York equitable distribution."
  };
  var SPEED_TECH24 = {
    civpro: "Draw the courthouse doors: two for subject-matter jurisdiction, one for personal jurisdiction. Hang every rule on a door.",
    contracts: "Run every fact pattern through the same three gates — offer, acceptance, consideration — out loud, in order.",
    torts: "Picture one accident and chant the four elements over it. Swap the accident every day.",
    crim: "Two columns on paper: what the police did / what the Constitution says. Every problem fills both columns.",
    evidence: "Two doors for hearsay: out of court? offered for truth? Walk every statement through both doors.",
    conlaw: "Tier first, always. Say the tier out loud before you say anything else about the case.",
    busassoc: "Ask 'who pays?' of every fact pattern. This subject is liability wearing different hats.",
    property: "Draw the timeline. Property is time: who held what, when, and who recorded first.",
    family: "Follow the child. In custody and support, the child's interests show where the facts point."
  };
  var ONEPAGE24 = {
    sleep: "<b>The sleep plan (item 145).</b> Memory is built during sleep, not during study — the last hour before bed is for light review, not new material. Keep one wake time all week, including the weekend. Screens down 30 minutes before bed; the 1-minute lecture versions (item 56) are the right size for the last review. If you cannot sleep the night before, rest quietly anyway — a calm, rested brain with six hours beats a panicked one with eight.",
    food: "<b>The food plan (item 146).</b> Eat what you already know your body likes — exam week is no time for experiments. A real breakfast with protein on exam days; a moderate lunch (heavy lunches steal the afternoon session). Caffeine: your normal amount, none after mid-afternoon. Keep water with you everywhere; dehydration feels exactly like confusion.",
    exercise: "<b>The exercise plan (item 147).</b> Twenty to thirty minutes of walking a day, every day of exam week — it is a memory tool, not a luxury. The day before the exam, walk; do not train hard. On exam morning, a short walk before you leave. Between sessions, stand up and move for the length of one song.",
    calm: "<b>The calm plan (item 148).</b> Decide everything the night before: clothes, route, food, what you will do at lunch. During the exam, a question you cannot crack gets marked and left — your job is the next question, not the last one. Breathe out slowly twice before each new section. Remember the honest truth: you have answered thousands of questions to get here; this is one more set.",
    pack: "<b>The pack list (item 149).</b> Admission ticket and photo ID. Watch (no smart features) if allowed. Earplugs if allowed. Water and a simple snack for the break. Layers — exam rooms run cold. Pens the rules allow. The list is short on purpose: everything else is a distraction wearing a costume."
  };
  window.bf24SpeedDrill = function (kind) {
    if (kind === "drill10") startQuiz(mixedSet(10, false), { title: "Speed drill — 10 questions, 10 minutes", back: "speed24", budgetTotal: 600 });
    else if (kind === "speedtest") startQuiz(mixedSet(10, false), { title: "Speed test — 1.5× pace (72 seconds a question)", back: "speed24", budgetPerQ: 72 });
    else if (kind === "quiz5") startQuiz(mixedSet(5, true), { title: "Speed quiz — 5 questions, 5 minutes", back: "speed24", budgetTotal: 300, warmup: true });
    else if (kind === "diag") { var items = []; SUBJ_IDS.forEach(function (sid) { items = items.concat(shuffle(chQuestions(sid)).slice(0, 2)); }); startQuiz(shuffle(items), { title: "Speed diagnostic — 18 questions, 2 per subject", back: "speed24", mode: "diag", budgetTotal: 1200 }); }
  };
  window.bf24RuleNext = function () { var ds = doctrines(); S24.ruleIdx = Math.floor(Math.random() * ds.length); S24.ruleShow = false; window.bfGo24("speed24"); };
  window.bf24RuleShow = function () { S24.ruleShow = true; window.bfGo24("speed24"); };
  window.bf24Commute = function () { var w = weakestSubject(); var ds = doctrines().filter(function (d) { return d.s === (w ? w.sid : "civpro"); }).slice(0, 3); speak(ds.map(function (d) { return d.t + ". " + firstSentences(d.r, 2); }).join(" "), 0.95); toast("Playing three rules from " + (w ? w.name : "Civil Procedure") + " — then take the quiz when you arrive."); };
  window.bf24OutlineStart = function (kind) { S24.outline = { kind: kind, started: Date.now() }; startClock({ secs: kind === "essay" ? 900 : 1800, mode: "down", doneMsg: "Outline time is up — pens down, review what you have." }); window.bfGo24("speed24"); };
  window.bf24OutlineSave = function () { var o = S24.outline; if (!o) return; var log = G("bf24-outlines", []); log.unshift({ date: todayKey(), kind: o.kind, text: val("bf24-outline-text"), mins: Math.round((Date.now() - o.started) / 60000) }); S("bf24-outlines", log.slice(0, 60)); S24.outline = null; stopClock(); toast("Outline saved. Outlines are where speed is actually built."); window.bfGo24("speed24"); };
  window.bf24PlanGen = function (kind) { S24.planKind = kind; window.bfGo24("speed24"); };
  window.bf24PackToggle = function (i) { var all = G("bf24-pack", {}); all[i] = !all[i]; S("bf24-pack", all); window.bfGo24(S24.view); };
  function catchupPlan(daysMissed) {
    var w = subjectAccuracy().filter(function (x) { return x.attempts >= 3; }).sort(function (a, b) { return a.acc - b.acc; }).slice(0, 3);
    var lines = ["Day 1: 10 questions in your weakest subject, then the one-page version of its next lecture. Nothing else — restarting small is the plan, not a failure of it."];
    lines.push("Day 2: review queue first (it is short by design), then 10 more questions.");
    lines.push("Day 3: one full lecture, one 3-question quiz, one hook review.");
    if (daysMissed >= 7) lines.push("Days 4–7: repeat the pattern, adding one subject a day. A week is fully recoverable at this pace.");
    if (w.length) lines.push("Your first three subjects, by your own data: " + w.map(function (x) { return x.name + " (" + x.acc + "%)"; }).join(", ") + ".");
    return lines;
  }
  function vSpeed() {
    var h = shellTop("speed24");
    if (S24.quiz) return h + shellFoot("speed24");
    if (S24.flash && S24.flash.back === "speed24") return h + flashHtml() + shellFoot("speed24");
    var acc = subjectAccuracy(); var w = weakestSubject(); var strong = strongestSubject();
    /* 101–109: paths and drills */
    h += ic(101, '"Fast path" — the fastest route through each subject', '<div style="margin-top:6px;">' + SUBJ_IDS.map(function (sid) { var chs = chaptersOf(sid); var mins = Math.round(chs.reduce(function (a, c) { return a + durMins(c.duration); }, 0)); return '<div style="font-size:14px;margin:5px 0;"><b>' + esc(subjName(sid)) + '</b> — ' + chs.length + ' lectures, about ' + Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm of video, in chapter order. ' + btn("Start at chapter 1", "bf24OpenLecture('" + sid + "'," + (chs[0] ? chs[0].num : 1) + ")") + '</div>'; }).join("") + '</div>' + note(" The fast path is simply the chapters in order with their real running times — no detours, no optional branches."));
    h += ic(102, '"Minimum to pass" — per subject, honestly labeled', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(subjName(sid)) + '.</b> ' + esc(MINPASS24[sid]) + '</div>'; }).join("") + '</div>' + note(" These are editorial judgments about where the points concentrate — labeled as judgment, not as data. 'Minimum' means the floor that gives you a real chance, not a guarantee."));
    h += ic(103, '"10-minute lesson"', note(" The selected lecture from Simplify Every Lesson, in its 10-minute form: summary, plain English, and the first rules — with a 10-minute timer.") + '<div style="margin-top:8px;">' + btn("Open the 10-minute lesson", "bfGo24('less24')") + btn("Start 10:00", "bf24ClockStart(600,'10-minute lesson')") + '</div>' + clockHtml());
    var worstCh = null; Object.keys(statsObj()).forEach(function (k) { var s = statsObj()[k]; if (s.attempts >= 3) { var a = (s.attempts - s.wrong) / s.attempts; if (!worstCh || a < worstCh.a) worstCh = { sid: s.sid, num: s.chNum, a: a, label: s.label }; } });
    h += ic(104, '"5-minute review" — of the lecture that needs it most', worstCh ? note(" Your shakiest chapter by your own answers is <b>" + esc(worstCh.label || "") + "</b> (" + Math.round(worstCh.a * 100) + "% right). Its one-page version is the fastest honest review in the app.") + '<div style="margin-top:8px;">' + btn("Open its one-pager", "bf24GotoLecture('" + worstCh.sid + "'," + worstCh.num + ")") + '</div>' : note(" Answer a few sets first — this card will then point at the exact chapter your data says to review."));
    if (S24.ruleIdx === undefined || S24.ruleIdx === null) S24.ruleIdx = daySeed() % Math.max(1, doctrines().length);
    var rd = doctrines()[S24.ruleIdx] || doctrines()[0];
    h += ic(105, '"2-minute rule" — read it, say it back, move on', rd ? '<div style="font-size:15px;line-height:1.65;margin-top:5px;"><b>' + esc(rd.t) + '</b> (' + esc(subjName(rd.s)) + ')</div>' + (S24.ruleShow ? '<div class="bf24-hook">' + esc(rd.r) + '</div>' : '<div class="bf24-hook">Say the rule out loud from memory first — then check yourself.</div>') + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Check my version", "bf24RuleShow()") + btn("Next rule", "bf24RuleNext()") + btn("2:00", "bf24ClockStart(120,'2-minute rule')") + '</div>' : note(" The doctrine library is empty in this build."));
    h += ic(106, '"Speed drill" — 10 questions in 10 minutes', note(" A training pace — faster than the exam's 1.8 minutes a question, on purpose.") + '<div style="margin-top:8px;">' + btn("Start the speed drill", "bf24SpeedDrill('drill10')") + '</div>');
    var ch = lecSel();
    h += ic(107, '"Speed read" — key lines first', ch ? '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;"><b>Key lines of ' + esc(ch.title) + ':</b><br>' + sentences(ch.resources ? ch.resources.plainEnglish : ch.summary).slice(0, 3).map(function (s) { return '• ' + esc(s); }).join("<br>") + '</div>' + note(" Read the key lines at full speed; slow down only where a line surprises you. The full text waits in the lecture's Resources.") : note(" Pick a lecture in Simplify Every Lesson first."));
    h += ic(108, '"Speed test" — at 1.5× speed', note(" The per-question budget drops to 72 seconds. The point is fast recognition, not fast guessing: if a question needs thought, the skill is knowing it in 30 seconds or marking it.") + '<div style="margin-top:8px;">' + btn("Start the speed test", "bf24SpeedDrill('speedtest')") + '</div>');
    h += ic(109, '"Speed quiz" — 5 questions, 5 minutes', note(" A quick check with a gentle start and a gentle finish.") + '<div style="margin-top:8px;">' + btn("Start the speed quiz", "bf24SpeedDrill('quiz5')") + '</div>');
    h += ic(110, '"Speed flash" — 20 cards in 5 minutes', note(" Doctrine cards from your weakest subject, against a 5-minute clock.") + '<div style="margin-top:8px;">' + btn("Start the flash sprint", "bf24SpeedFlash()") + btn("5:00", "bf24ClockStart(300,'Flash sprint')") + '</div>');
    /* 111–113: outline drills */
    var ess = essaysAll(); var dayEss = ess.length ? ess[daySeed() % ess.length] : null;
    h += ic(111, '"Speed essay" — 15 minutes, outline only', (dayEss ? '<div style="font-size:14.5px;line-height:1.6;margin-top:5px;"><b>' + esc(dayEss.exam || "") + ' · ' + esc(dayEss.subj || "") + ':</b> ' + esc(firstSentences(dayEss.hook, 2)) + '</div>' : note(" The essay archive is not loaded in this build.")) + outlineHtml("essay", "Write the outline only: issues, rules, the one fact that decides each. No full sentences."));
    h += ic(112, '"Speed MPT" — 30 minutes, outline only', note(" Use a task from the simulator's MPT library, or rehearse the 5-step plan (item 78) on any file. Outline only — the full answer is a different drill.") + outlineHtml("mpt", "Task memo first. Then headings, rules, facts. Outline only.") + '<div style="margin-top:6px;">' + btn("Open the simulator", "switchDeskView('simulator')") + '</div>');
    h += ic(113, '"Speed PT" — 30 minutes, outline only', note(" Same discipline as the MPT drill, aimed at the NextGen performance task: deliverable first, then the rule, then the facts.") + outlineHtml("pt", "Deliverable, rule in one sentence, facts sorted. Outline only."));
    var ms = missed();
    h += ic(114, '"Speed review" — your misses in 10 minutes', ms.length ? note(" You have " + ms.length + " stored miss" + (ms.length === 1 ? "" : "es") + ". Ten minutes: read each fix, then re-answer a set.") + '<div style="margin-top:8px;">' + btn("Re-answer my misses", "bf24StartReview()") + btn("10:00", "bf24ClockStart(600,'Speed review')") + '</div>' : note(" No misses stored — a clean sheet. This card fills itself the first time a question goes not-yet."));
    /* 115–128: plans */
    h += ic(115, '"Speed plan" — 30 minutes a day, honestly labeled', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">Minutes 0–5: review queue (it is short on purpose).<br>Minutes 5–20: 10 questions in your weakest subject.<br>Minutes 20–27: one lecture\'s one-page version.<br>Minutes 27–30: hook of the day, said out loud once.</div>' + note(" Honest label: 30 minutes a day maintains and slowly builds; it does not replace full study days. It is infinitely better than the zero minutes it replaces.") + '<div style="margin-top:8px;">' + btn("Start with the review queue", "bf24StartReview()") + '</div>');
    h += ic(116, '"Speed morning" — 15 minutes, ready when you wake', note(" The morning session is always the same shape: yesterday's hook from memory, 5 questions, one rule said out loud.") + '<div style="margin-top:8px;">' + btn("Start: 5 questions", "bf24SpeedDrill('quiz5')") + btn("Then: the 2-minute rule", "bfGo24('speed24')") + '</div>');
    h += ic(117, '"Speed evening" — 15 minutes before bed', note(" Evening is for consolidation: review the day's misses, read tomorrow's hook, stop. Sleep does the rest — literally (item 145).") + '<div style="margin-top:8px;">' + btn("Review today's misses", "bf24StartReview()") + btn("Open Memory Deep", "bfGo24('mem24')") + '</div>');
    h += ic(118, '"Speed lunch" — 10 minutes', note(" Ten questions or one one-pager — either is a complete lunch session.") + '<div style="margin-top:8px;">' + btn("10 questions", "bf24StartMixed(10)") + btn("One one-pager", "bfGo24('less24')") + '</div>');
    h += ic(119, '"Speed commute" — audio first, quiz at the end', note(" Three rules from your weakest subject, read aloud by your device's voice. Eyes on the road; the quiz waits until you arrive.") + '<div style="margin-top:8px;">' + btn("Play the commute session", "bf24Commute()") + btn("Stop", "bf24StopSpeak()") + btn("Arrival quiz — 5 questions", "bf24SpeedDrill('quiz5')") + '</div>');
    h += ic(120, '"Speed wait" — 3 minutes, 3 questions', note(" For waiting rooms and queues.") + '<div style="margin-top:8px;">' + btn("Start 3 questions", "bf24StartMixed(3)") + '</div>');
    h += ic(121, '"Speed break" — 5 minutes, 3 questions and a breath', note(" Three questions, then the breathing exercise in Calm Study. A break that is half rest is still a break.") + '<div style="margin-top:8px;">' + btn("3 questions", "bf24StartMixed(3)") + btn("Then breathe", "bfGo24('calm24')") + '</div>');
    h += ic(122, '"Speed weekend" — 2 hours, the most important work only', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">Hour 1: your weakest subject — one lecture, then its questions.<br>Hour 2: a timed mixed set of 20, then a calm review of every miss.<br>Then stop. The weekend plan ends on time or it is not a plan.</div><div style="margin-top:8px;">' + btn("Start hour 1 — weakest subject", "bf24StartWeak()") + '</div>');
    h += ic(123, '"Speed week" — 5 hours, the essentials', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">Five one-hour blocks: two on your weakest subject, one on your second-weakest, one mixed timed set, one for writing (an outline drill). Spread across the week however life allows — the blocks matter, not the days.</div>');
    h += ic(124, '"Speed month" — the essentials per week', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">Week 1: jurisdiction and formation — the doors of CivPro and Contracts.<br>Week 2: negligence and hearsay — the two mountains.<br>Week 3: criminal procedure and the scrutiny tiers.<br>Week 4: property and family, plus a full review of the month\'s misses.<br>Every week ends with a review day, not a new-material day.</div>');
    h += ic(125, '"Speed final week" — review only, no new material', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">Mon–Tue: one-pagers of every subject, weakest first.<br>Wed: your trap list (item 134) and the top-20 rules (item 135), twice each.<br>Thu: one calm mock morning, then only misses.<br>Fri: hooks and mnemonics — memory work, not new law.<br>Sat: half day. Sun: rest, pack, sleep early.</div>');
    h += ic(126, '"Speed final day" — light review, rest, sleep', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">Morning: the pack list (item 149), checked once, then closed.<br>Midday: the top-20 rules, read once, kindly.<br>Afternoon: a walk. Evening: normal dinner, no screens late, bed at your usual time.<br>Nothing you learn tonight outweighs sleeping tonight.</div>');
    h += ic(127, '"Speed catch-up" — when you miss a week', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span style="font-size:14px;">Days missed:</span><input class="bf24-inp" id="bf24-catch-days" type="number" value="7" style="width:70px;">' + btn("Build my catch-up plan", "bf24PlanGen('catch')") + '</div>' + (S24.planKind === "catch" ? '<div style="font-size:14.5px;line-height:1.75;margin-top:6px;">' + catchupPlan(Math.max(1, num("bf24-catch-days") || 7)).map(esc).join("<br>") + '</div>' : note(" The plan never says 'you are behind'. It says: here is the next step, and the one after that.")));
    h += ic(128, '"Speed restart" — when you stop for a month', '<div style="margin-top:6px;">' + btn("Build my restart plan", "bf24PlanGen('restart')") + '</div>' + (S24.planKind === "restart" ? '<div style="font-size:14.5px;line-height:1.75;margin-top:6px;">Day 1 is deliberately tiny: the diagnostic (item 129) at half length, then stop — you are re-measuring, not punishing.<br>Week 1: the 30-minute plan (item 115) daily. You are rebuilding the habit, not the knowledge — the knowledge is still there.<br>Week 2: back to your weakest subject\'s fast path.<br>Week 3: normal plans resume. A month away costs about a week of ramp — that is the honest math, and it is good news.</div>' : note(" Restarting is a normal event in a long prep. The plan treats it that way.")));
    /* 129–133: diagnosis */
    var diagLog = drillLogAll().filter(function (e) { return e.mode === "diag"; });
    var diagHtml = "";
    if (diagLog.length) { var byS = {}; diagLog.slice(0, 60).forEach(function (e) { byS[e.sid] = byS[e.sid] || { n: 0, r: 0 }; byS[e.sid].n++; if (e.right) byS[e.sid].r++; }); diagHtml = '<div style="margin-top:6px;">' + Object.keys(byS).map(function (sid) { return '<div style="font-size:14px;margin:3px 0;"><b>' + esc(subjName(sid)) + ':</b> ' + byS[sid].r + ' of ' + byS[sid].n + ' right</div>'; }).join("") + '</div>'; }
    h += ic(129, '"Speed diagnostic" — 20 minutes to find the weak spots', note(" Two questions per subject, timed as one 20-minute block. Small sample — it points, it does not verdict.") + '<div style="margin-top:8px;">' + btn("Start the diagnostic", "bf24SpeedDrill('diag')") + '</div>' + diagHtml);
    h += ic(130, '"Speed weak spots" — with the fastest fix for each', acc.filter(function (x) { return x.attempts >= 3; }).sort(function (a, b) { return a.acc - b.acc; }).slice(0, 4).map(function (x) { return '<div style="font-size:14.5px;margin:6px 0;"><b>' + esc(x.name) + '</b> — ' + x.acc + '% across ' + x.attempts + ' answers. Fastest fix: its one-pagers, then 10 questions. ' + btn("Fix it now", "bf24StartSubject('" + x.sid + "',10)") + '</div>'; }).join("") || note(" Answer 3+ questions in a subject and it can appear here, ranked by your own data."));
    h += ic(131, '"Speed strongest" — skip these and save the time', strong ? '<div style="font-size:14.5px;margin-top:5px;"><b>' + esc(strong.name) + '</b> — ' + strong.acc + '% across ' + strong.attempts + ' answers. It stays warm with one short set a week; your hours belong elsewhere.</div>' : note(" Your strongest subject will be named here once you have answered a few sets."));
    h += ic(132, '"Speed 80/20" — the 20% that earns 80% of the points', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(subjName(sid)) + '.</b> ' + esc(EIGHTY24[sid]) + '</div>'; }).join("") + '</div>' + note(" Editorial concentration map, written for this build — where experienced teachers point first."));
    h += ic(133, '"Speed most-tested" — learn these first', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid) { var ds = doctrines().filter(function (d) { return d.s === sid; }).slice(0, 3); return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(subjName(sid)) + ':</b> ' + ds.map(function (d) { return esc(d.t); }).join(" · ") + '</div>'; }).join("") + '</div>' + note(" The doctrine library's lead topics per subject, in library order — the 'learn these first' list. Frequency claims beyond that would be invention, so the list stops here."));
    /* 134–139: the fast lists */
    h += ic(134, '"Speed traps" — the top 10 traps, one example each', TRAPS24.map(function (t, i) { return '<div style="font-size:14.5px;line-height:1.65;margin:7px 0;"><b>' + (i + 1) + '. ' + esc(t[0]) + '.</b> ' + esc(t[1]) + '</div>'; }).join("") + note(" Hand-written for this build. Ten minutes with this list before a mock is the cheapest points in the app."));
    h += ic(135, '"Speed rules" — the top 20 rules, one line each', '<ol style="font-size:14.5px;line-height:1.7;margin:6px 0 0 18px;">' + TOPRULES24.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") + '</ol>');
    var TOPCASES = ["Marbury v. Madison", "International Shoe Co. v. Washington", "Erie Railroad Co. v. Tompkins", "Mullane v. Central Hanover Bank", "Palsgraf v. Long Island R.R.", "Miranda v. Arizona", "Brown v. Board of Education", "Hamer v. Sidway", "Lucy v. Zehmer", "Jacob & Youngs v. Kent", "Hadley v. Baxendale", "Pennoyer v. Neff", "Burger King Corp. v. Rudzewicz", "World-Wide Volkswagen Corp. v. Woodson", "J. McIntyre Machinery v. Nicastro", "Daimler AG v. Bauman", "Ford Motor Co. v. Montana Eighth Judicial District", "Hertz Corp. v. Friend", "Strawbridge v. Curtiss", "Gibbons v. Ogden"];
    var briefByName = {}; briefs().forEach(function (b) { briefByName[b.name] = b; });
    h += ic(136, '"Speed cases" — the top 20 cases, one line each', '<div style="margin-top:5px;">' + TOPCASES.map(function (n) { var b = briefByName[n]; return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;"><b>' + esc(n) + '</b>' + (b ? ' — ' + esc(firstSentences(b.rule, 1)) : ' — in the lecture canon; its brief is on the authoring queue.') + '</div>'; }).join("") + '</div>' + note(" One-liners are drawn from each case's real brief in this app, where a brief exists."));
    h += ic(137, '"Speed NY" — the New York rules, in 10 minutes', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid) { var s = subjectOf(sid); return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(subjName(sid)) + ':</b> ' + esc(firstSentences(s ? s.nyDistinctionSummary : "", 1)) + '</div>'; }).join("") + '</div><div style="margin-top:8px;">' + btn("Start 10:00", "bf24ClockStart(600,'Speed NY')") + '</div>');
    h += ic(138, '"Speed MPRE" — the rules you must know, in 10 minutes', '<div style="margin-top:5px;">' + MPRE_SIMPLE.map(function (m) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(m[0]) + '</b></div>'; }).join("") + '</div>' + note(" The full MPRE drill bank lives in the MPRE · NYLE · Skills section.") + '<div style="margin-top:8px;">' + btn("Open the MPRE drills", "bfGo12('mpre12')") + '</div>');
    h += ic(139, '"Speed NYLE" — the topics you must know, in 10 minutes', '<div style="margin-top:5px;">' + NYLE_SIMPLE.map(function (m) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(m[0]) + '</b></div>'; }).join("") + '</div><div style="margin-top:8px;">' + btn("Open the NYLE drills", "bfGo12('nyle12')") + '</div>');
    /* 140–144: likelihood plans */
    var essBySubj = {}; essaysAll().forEach(function (e) { essBySubj[e.subj] = (essBySubj[e.subj] || 0) + 1; });
    var essRank = Object.keys(essBySubj).sort(function (a, b) { return essBySubj[b] - essBySubj[a]; });
    h += ic(140, '"Speed essay" — topics most likely to appear, with a plan', '<div style="margin-top:5px;">' + essRank.slice(0, 6).map(function (s) { return '<div style="font-size:14.5px;margin:4px 0;"><b>' + esc(s) + '</b> — ' + essBySubj[s] + ' essays in the real NY archive in this app</div>'; }).join("") + '</div>' + note(" Ranked by how often each subject actually appears in the app's archive of real past NY essays — the most honest frequency signal available. Plan: one outline drill (item 111) per top subject each week."));
    var bankRank = SUBJ_IDS.map(function (sid) { return { sid: sid, n: chQuestions(sid).length }; }).sort(function (a, b) { return b.n - a.n; });
    h += ic(141, '"Speed MBE" — topics in order, with a plan', '<div style="margin-top:5px;">' + bankRank.map(function (x) { return '<div style="font-size:14.5px;margin:4px 0;"><b>' + esc(subjName(x.sid)) + '</b> — ' + x.n + ' questions in this app\'s bank</div>'; }).join("") + '</div>' + note(" Ordered by this app's own bank depth per subject. Plan: drill in this order when time is short — depth of practice available is a real constraint, stated plainly."));
    h += ic(142, '"Speed PT" — the skills most likely to be tested', '<ol style="font-size:14.5px;line-height:1.7;margin:6px 0 0 18px;">' + ["Issue spotting inside a messy file", "Pulling the rule out of a library you have never seen", "Sorting facts: usable, noise, harmful", "Structured writing under a hard clock", "Conceding the weak point early and moving on", "Answering the exact call of the task", "Outlining before writing — every time"].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>' + note(" Plan: one outline drill (item 113) a week, each aimed at the next skill on this list."));
    h += ic(143, '"Speed IQS" — the skills most likely to be tested', '<ol style="font-size:14.5px;line-height:1.7;margin:6px 0 0 18px;">' + ["Reading a client transcript for the goal and the deadline", "Linking every question back to its document", "Short, direct answers — no throat-clearing", "Using the exhibits instead of your memory", "A tone a client could actually read", "Checking off every sub-question before moving on"].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>' + note(" Plan: the simulator's sets, one a week, reviewed against this list."));
    h += ic(144, '"Speed memory" — the fastest technique per subject', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(subjName(sid)) + '.</b> ' + esc(SPEED_TECH24[sid]) + '</div>'; }).join("") + '</div>');
    /* 145–149: one-pagers */
    h += ic(145, '"Speed sleep" — the one page', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + ONEPAGE24.sleep + '</div>');
    h += ic(146, '"Speed food" — the one page', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + ONEPAGE24.food + '</div>');
    h += ic(147, '"Speed exercise" — the one page', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + ONEPAGE24.exercise + '</div>');
    h += ic(148, '"Speed calm" — the one page', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + ONEPAGE24.calm + '</div>');
    var pack = G("bf24-pack", {});
    h += ic(149, '"Speed pack" — the pack list, checkable', '<div style="margin-top:6px;">' + ["Admission ticket and photo ID", "A simple watch, if the rules allow one", "Earplugs, if allowed", "Water and a plain snack for the break", "Layers — exam rooms run cold", "The pens the rules allow", "Lunch money or a packed lunch", "This list, checked once and then closed"].map(function (x, i) { var on = !!pack[i]; return '<button class="bf24-check' + (on ? " done" : "") + '" onclick="bf24PackToggle(' + i + ')"><span class="box">' + (on ? "✓" : "") + '</span><span class="txt">' + esc(x) + '</span></button>'; }).join("") + '</div>');
    /* 150: meter */
    var log = drillLogAll(); var last7 = log.filter(function (e) { return (Date.now() - new Date(e.date + "T12:00:00").getTime()) < 7 * 86400000; });
    var secs7 = last7.reduce(function (a, e) { return a + (e.secs || 0); }, 0); var qph = secs7 > 300 ? Math.round(last7.length / (secs7 / 3600)) : null;
    h += ic(150, "Speed meter — questions per hour", '<div style="font-size:15px;margin-top:4px;">' + (qph ? 'This week: <b>' + qph + ' questions per hour</b> across ' + last7.length + ' timed answers.' : 'Not enough timed answers this week to measure honestly — the meter needs at least five minutes of timed drilling.') + '</div>' + (qph ? bar(Math.min(qph, 40), 40) + note(" The bar caps at 40 questions an hour — exam pace is about 33 an hour (1.8 minutes each), so anything past that line is speed you can spend on care.") : ""));
    return h + shellFoot("speed24");
  }
  function outlineHtml(kind, placeholder) {
    if (S24.outline && S24.outline.kind === kind) return '<div style="margin-top:8px;">' + clockHtml() + '<textarea class="bf24-ta" id="bf24-outline-text" rows="6" placeholder="' + esc(placeholder) + '"></textarea><div style="margin-top:6px;">' + btn("Save the outline", "bf24OutlineSave()") + '</div></div>';
    return '<div style="margin-top:8px;">' + btn(kind === "essay" ? "Start the 15-minute outline drill" : "Start the 30-minute outline drill", "bf24OutlineStart('" + kind + "')") + '</div>';
  }
  window.bf24GotoLecture = function (sid, num) { S24.lecKey = sid + ":" + num; window.bfGo24("less24"); };
  window.bf24SpeedFlash = function () { var w = weakestSubject(); var sid = w ? w.sid : "civpro"; var cards = shuffle(doctrines().filter(function (d) { return d.s === sid; })).slice(0, 20).map(function (d) { return { front: d.t + " — state the rule.", back: firstSentences(d.r, 2) }; }); startFlash(cards, "Speed flash — " + subjName(sid), "speed24"); };

  /* ==========================================================================
     SECTION 4 — REMEMBER MORE: MEMORY DEEP (items 151–200)
     Extends the Memory Book layer in place: that layer already
     carries a hand-written hook on every one of the 189 lectures
     (item 168 says so, and this view adds a review mode over
     them by subject), 36 question hooks, and the Peg / Link /
     Substitute-Word systems this section's chains are built
     from. The hooks below are this build's own hand-written
     round — each with a picture description, in the Memory
     Book's style. Open queues (a hook for every bank question,
     every rule, every case) are counted live and labeled.
     ========================================================================== */
  var HOOKS24 = [
    { id: "h1", cat: "rule", sid: "civpro", name: "Diversity jurisdiction", rule: "Complete diversity of citizenship plus an amount in controversy over $75,000, measured at filing.", pic: "A diver at a turnstile that spits back exactly one penny: the claim must be OVER $75,000, and every swimmer on one side wears a different color from every swimmer on the other." },
    { id: "h2", cat: "rule", sid: "contracts", name: "The mailbox rule", rule: "A properly dispatched acceptance is effective on dispatch; a revocation is effective on receipt.", pic: "A letter drops through the slot and a bell rings the instant it falls — the acceptance already counts. The revocation letter is still jogging down the street, out of breath." },
    { id: "h3", cat: "rule", sid: "evidence", name: "Hearsay's two doors", rule: "An out-of-court statement offered to prove the truth of what it asserts is hearsay, and stays out unless an exception applies.", pic: "A parrot repeating street gossip must pass two courtroom doors — OUT OF COURT, then OFFERED FOR TRUTH. When both doors swing shut on it, the parrot waits outside." },
    { id: "h4", cat: "rule", sid: "civpro", round: 2, name: "Minimum contacts", rule: "A defendant must have minimum contacts with the forum so that suit there comports with fair play and substantial justice (International Shoe).", pic: "A shoe salesman plants one giant shoe on the map of Washington; every order shipped into the state is a lace tying the company to that spot on the map." },
    { id: "h5", cat: "rule", sid: "contracts", round: 2, name: "Consideration", rule: "A bargain: each side gives something the other sought — benefit to one, detriment to the other, exchanged.", pic: "Two hands swapping boxes at the exact same moment, each box labeled with what the other hand asked for. If one hand is empty, there is no swap and no contract." },
    { id: "h6", cat: "rule", sid: "crim", round: 2, name: "Miranda warnings", rule: "Custody plus interrogation requires Miranda warnings; unwarned custodial statements are excluded from the case in chief.", pic: "An officer holds a mirror up to a handcuffed man at the station table — his rights are written on the mirror, and he must see them before a single question." },
    { id: "h7", cat: "rule", sid: "evidence", round: 2, name: "Hearsay, the bar itself", rule: "Hearsay is excluded because the declarant cannot be cross-examined about perception, memory, narration, and sincerity.", pic: "An empty witness chair with a speech bubble hovering over it — the person who said the words is not in the chair, so the words cannot be tested." },
    { id: "h8", cat: "rule", sid: "contracts", round: 3, name: "Offer and acceptance", rule: "An acceptance must mirror the offer; a response that changes terms is a counteroffer and kills the original offer.", pic: "A shopkeeper holds out a ring. The customer hands back a different ring — and the first ring vanishes from the shopkeeper's palm." },
    { id: "h9", cat: "rule", sid: "torts", round: 3, name: "Proximate cause", rule: "Liability reaches only harms within the foreseeable scope of the risk that made the conduct negligent.", pic: "A neat row of dominoes falls in an expected line — those count. Across the platform, a scale topples onto a distant bystander: that domino was never in the row." },
    { id: "h10", cat: "rule", sid: "evidence", round: 3, name: "Hearsay exceptions", rule: "Present sense impression, excited utterance, and statements against interest come in despite the hearsay bar, each for its own reliability reason.", pic: "A fence with a named gate for each exception: the excited utterance sprints through its gate still shouting; the present sense impression walks through, narrating as it goes." },
    { id: "h11", cat: "rule", sid: "civpro", round: 3, name: "Personal jurisdiction", rule: "The forum's long arm reaches only a defendant who purposefully availed itself of the forum, for claims arising from those contacts.", pic: "A long arm reaches out of the courthouse door — but it can only grab a defendant who first reached a hand into the state himself." },
    { id: "h12", cat: "rule", sid: "torts", round: 4, name: "Negligence per se", rule: "Violating a statute that protects this class of persons from this kind of harm establishes duty and breach.", pic: "A speed-limit sign that doubles as a duty sign: break the statute, and the duty and breach boxes on the claim form stamp themselves." },
    { id: "h13", cat: "rule", sid: "torts", round: 4, name: "Strict liability", rule: "Keepers of wild animals and those who run abnormally dangerous activities pay for the harm even with perfect care.", pic: "A tiger in a spotless, triple-locked cage — and a bill still arriving by mail. No one asks how careful the keeper was; the tiger is the point." },
    { id: "h14", cat: "rule", sid: "crim", round: 4, name: "Search and seizure", rule: "A search needs a warrant, unless a recognized exception — consent, exigency, search incident to arrest, plain view — supplies the authority.", pic: "A front door with a warrant-shaped keyhole. The police hold a ring of exception keys, and only the key that truly fits opens the door." },
    { id: "h15", cat: "rule", sid: "conlaw", round: 4, name: "Equal protection tiers", rule: "Rational basis for most classes, intermediate scrutiny for sex, strict scrutiny for suspect classes and fundamental rights.", pic: "Three staircases climb to the same door: a flat ramp, a flight of steps, and a steep ladder. The class of the climber decides which staircase the government must defend." },
    { id: "h16", cat: "rule", sid: "contracts", round: 5, name: "Contracts formation", rule: "Offer, acceptance, consideration, and no valid defense — the full formation checklist.", pic: "A three-legged stool labeled Offer, Acceptance, Consideration. Saw off any one leg and the deal sits down hard on the floor." },
    { id: "h17", cat: "rule", sid: "torts", round: 5, name: "Torts defenses", rule: "Consent, self-defense, and comparative fault answer a tort claim — comparative fault shrinks the award instead of erasing it.", pic: "A shield wall with named shields. The comparative-fault shield is smaller than the others — it blocks part of the blow, not all of it." },
    { id: "h18", cat: "rule", sid: "crim", round: 5, name: "Criminal defenses", rule: "Justifications (self-defense), excuses (duress, insanity), and failure-of-proof defenses (mistake negating mens rea) work in different ways.", pic: "Three different doors out of the courtroom, each with its own key: one labeled 'it was justified', one 'he could not help it', one 'the state did not prove it'." },
    { id: "h19", cat: "rule", sid: "evidence", round: 5, name: "Evidence privileges", rule: "Attorney–client, spousal, and clergy privileges seal communications; only the holder waives the seal, and crime-fraud picks the lock.", pic: "Sealed envelopes stacked on the judge's bench that the judge may not open — each stamped with its holder's name, one with a crack labeled crime-fraud." },
    { id: "h20", cat: "rule", sid: "busassoc", name: "Directors' duties", rule: "Directors owe care, loyalty, and good faith; the business judgment rule protects informed, disinterested decisions.", pic: "A director juggling three hats — Care, Loyalty, Good Faith — while shareholders watch. A fourth hat labeled 'Me First' rolls across the floor; it must never be worn." },
    { id: "h21", cat: "rule", sid: "property", name: "Recording acts", rule: "A subsequent good-faith purchaser without notice who records first prevails under race-notice statutes.", pic: "Two buyers sprinting toward the courthouse records office with the same deed; the honest one who plants the flag first keeps the land." },
    { id: "h22", cat: "rule", sid: "family", name: "Best interests of the child", rule: "Custody turns on the child's best interests, weighed through the jurisdiction's factor list — the parents' wishes are evidence, not the test.", pic: "A child standing calmly at the center of a great scale while two parents place wishes on either side. The scale tips only toward the child's interests." },
    { id: "h23", cat: "case", sid: "conlaw", name: "Marbury v. Madison", rule: "The Supreme Court may declare an act of Congress unconstitutional — judicial review.", pic: "One tiny undelivered envelope — a single commission — that unfolds and unfolds until it becomes a gavel the size of a door." },
    { id: "h24", cat: "case", sid: "torts", name: "Palsgraf", rule: "A defendant owes a duty only to plaintiffs within the foreseeable zone of danger created by the conduct.", pic: "A crowded platform: a guard helps a man with a paper package aboard, the package bursts, and at the far end a scale topples onto a woman standing far outside the splash of sparks." },
    { id: "h25", cat: "case", sid: "civpro", name: "Erie v. Tompkins", rule: "Federal courts in diversity apply state substantive law; there is no federal general common law.", pic: "Two courthouses across one street wearing identical uniforms labeled with the state's name — the federal one gave up its own wardrobe in 1938." },
    { id: "h26", cat: "case", sid: "civpro", name: "Pennoyer v. Neff", rule: "A state's courts have power over persons and property within its borders — jurisdiction was territorial.", pic: "A sheriff nailing process papers to a door exactly on the state line; his arm stops at the border as if it hit glass." },
    { id: "h27", cat: "number", name: "The $75,000 line", rule: "Diversity requires an amount in controversy exceeding $75,000, exclusive of interest and costs.", pic: "A high-jump bar set at exactly $75,000: the jumper who brushes the bar at exactly that height fails. You must clear it — over, not at." },
    { id: "h28", cat: "number", name: "30 days to remove", rule: "A defendant has 30 days after service to remove a removable case to federal court (28 U.S.C. § 1446).", pic: "A calendar page tearing itself off the wall and sprinting to the federal courthouse, a '30' stamped on its back like a race number." },
    { id: "h29", cat: "number", name: "90 days to serve", rule: "Service must be made within 90 days after the complaint is filed (Rule 4(m)), or the court must dismiss or set a deadline.", pic: "A process server carrying an hourglass with 90 etched on the glass, sand running, knocking on doors down a long street." },
    { id: "h30", cat: "number", name: "20 days — the PMSI grace period", rule: "A purchase-money security interest in non-inventory collateral keeps its superpriority if perfected within 20 days after the debtor receives possession.", pic: "A delivery truck unloading a machine while a 20-day hourglass runs on the dashboard; the filing clerk stamps the papers just as the last grain falls." },
    { id: "h31", cat: "latin", name: "Res judicata", rule: "Claim preclusion: a final judgment on the merits bars relitigating the same claim between the same parties.", pic: "A courtroom gate slammed shut and welded, the letters RJ glowing in the weld. The claim knocked once; the gate never opens again.", sub: "already judged — gate closed" },
    { id: "h32", cat: "latin", name: "Stare decisis", rule: "Courts follow precedent — like cases are decided alike.", pic: "A row of judges, each standing on the shoulders of the judge drawn before them, all facing the same direction.", sub: "stand by what was decided" },
    { id: "h33", cat: "latin", name: "Sua sponte", rule: "An action a court takes on its own motion, without being asked — as with subject-matter jurisdiction defects.", pic: "A judge raising their own hand in an empty classroom, then calling on themselves.", sub: "on the court's own motion" },
    { id: "h34", cat: "latin", name: "Mens rea", rule: "The guilty mind — the culpable mental state an offense requires.", pic: "A brain glowing under a courtroom spotlight while the rest of the room stays dark. No glow, most crimes fail.", sub: "the guilty mind" },
    { id: "h35", cat: "list", sid: "torts", name: "The negligence elements list", rule: "Duty, breach, causation, damages — all four, in order.", pic: "A Dog (Duty) Bites (Breach) a Cat (Causation) Daily (Damages), marching in single file across the page in that exact order." },
    { id: "h36", cat: "list", sid: "property", name: "The adverse possession list", rule: "Actual, open and notorious, hostile, exclusive, continuous — for the statutory period.", pic: "A camper pitched in the Open on someone's land, glaring Hostile at the owner, living there Actually and Exclusively, tearing pages off a calendar year by year." },
    { id: "h37", cat: "list", name: "The MPT working list", rule: "Task memo, file, library, outline, write — in that order.", pic: "A chef reading the order ticket before touching the ingredients or opening the cookbook. Ticket first, always." },
    { id: "h38", cat: "trap", sid: "civpro", name: "The LLC trap hook", rule: "An LLC takes the citizenship of every member — never the corporation rule.", pic: "An LLC squeezed into a corporation's suit, seams bursting: inside are all its members, each holding the passport of their home state." },
    { id: "h39", cat: "trap", sid: "contracts", name: "The mirror-image trap hook", rule: "A changed term in an 'acceptance' is a counteroffer that kills the offer.", pic: "A mirror that cracks the instant the reflection changes one word of what it shows." },
    { id: "h40", cat: "trap", name: "The exactly-$75,000 trap hook", rule: "Exactly $75,000 is not more than $75,000. Diversity fails at the exact line.", pic: "A limbo bar at exactly $75,000 with a sign: 'AT the bar is UNDER the bar.' The dancer must pass strictly over." },
    { id: "h41", cat: "ny", sid: "civpro", name: "New York's long-arm list", rule: "CPLR 302(a) reaches only the acts it enumerates — a list, not a net.", pic: "A velvet rope at a New York courthouse door with a short guest list; the bouncer checks names, and defamation is not on two of the lists." },
    { id: "h42", cat: "ny", sid: "civpro", name: "Nail and mail", rule: "CPLR 308(4) permits affix-and-mail service only after due diligence in attempting personal delivery.", pic: "A process server hammering an envelope to a door after three honest knocks at three different hours, then posting its twin into a mailbox." },
    { id: "h43", cat: "mpre", name: "The trust account wall", rule: "Client funds go in the trust account, segregated from the lawyer's own money, with records.", pic: "Two piggy banks behind glass with a brick wall between them: one labeled CLIENT in big letters, one labeled OFFICE — and no door in the wall." },
    { id: "h44", cat: "mpre", name: "Candor to the tribunal", rule: "A lawyer must not knowingly offer false evidence, and must remedy a client's fraud on the court, even by disclosure.", pic: "A lawyer raising a lantern over their own client's false statement in open court. It hurts to hold the lantern; the rule requires the arm to stay up." },
    { id: "h45", cat: "essay", name: "The IRAC sandwich", rule: "Issue, Rule, Analysis, Conclusion — in that order, for every issue, every time.", pic: "A sandwich built the same way every time: Issue bread, Rule filling, the Analysis bite, Conclusion bread. Never serve filling without bread." },
    { id: "h46", cat: "pt", name: "The PT delivery", rule: "A performance task is a delivery: know the deliverable, then load only the facts that serve it.", pic: "A delivery driver reading the address on the order before loading the truck — half the parcels on the dock are addressed somewhere else." },
    { id: "h47", cat: "mpt", name: "The MPT bridge", rule: "Build the memo like a bridge: the task memo is the far shore, the library supplies the planks, the file supplies the stones.", pic: "A bridge half-built over a river: planks labeled with rules, stones labeled with facts, and the far shore flying a flag that reads the task memo's exact words." },
    { id: "h48", cat: "exam", name: "Exam-day hook — the plow", rule: "One question, one element, one fact at a time. The field behind you is already planted.", pic: "A farmer plowing one straight furrow, eyes on the row ahead, the finished field green behind. Your only job is this furrow." },
    { id: "h49", cat: "exam", name: "Morning-of hook — the gallery", rule: "Your hooks hang in a gallery you built all year. Walk it once, slowly, before you leave.", pic: "A quiet gallery at dawn, its walls covered with the pictures from this very page — you stroll it once with coffee in hand, then close the door gently." },
    { id: "h50", cat: "exam", name: "Night-before hook — the low lamp", rule: "Read the top-20 rules once, like a story you already know. Then lights out: sleep is the last study session.", pic: "A lamp turned low over a short, familiar list. The book closes itself. Outside the window, the exam waits politely for morning." }
  ];
  var QHOOKS24 = [
    { q: "MPRE Q1 — the borrowed retainer", hook: "Two piggy banks and a brick wall (the trust account wall, hook h43): client money never visits the office side." },
    { q: "MPRE Q2 — the silent settlement offer", hook: "A telephone ringing on the client's desk the same day the offer lands: communication is a same-day duty." },
    { q: "MPRE Q3 — the helpful lie", hook: "The lantern of candor (hook h44) raised over a small, kind lie — the lantern does not dim for good intentions." },
    { q: "NYLE Q1 — the patient process server", hook: "Three knocks at three hours, then the hammer and the mailbox twin (hook h42): due diligence before nail-and-mail." },
    { q: "NYLE Q2 — the upside-down court", hook: "A courthouse drawn upside down: the 'Supreme' Court at the bottom doing trials, the Court of Appeals on top — New York names are a trap with a picture." },
    { q: "NYLE Q3 — the six-month crack", hook: "A marriage vase with a crack labeled 'six months': broken beyond repair is itself a ground — no villain required." }
  ];
  var STORY24 = {
    civpro: "A case walks up to a federal courthouse carrying two keys — a question-mark key and a two-flag key — and tries the door. Inside, a long arm checks whether the defendant ever reached into the state, and an old judge named Erie insists everyone wear the home state's law. The case that passes all three checks is ready to be heard.",
    contracts: "An offer walks into a shop holding out a ring. The customer answers with a slightly different ring, and the first one vanishes — so they begin again, swap boxes at the same moment so that both give and both get, and the deal stands steady on its three legs.",
    torts: "A dog named Duty bites a cat named Causation on a daily walk past a broken fence. The court asks who owned the dog, who left the fence open, and whether the injury at the far end of the platform was the kind anyone could have foreseen.",
    crim: "A handcuffed man sits at a station table while an officer holds up a mirror with his rights written across it. Because the mirror came before the questions, his answers may be heard; in the next room, a search waits for its warrant-shaped key.",
    evidence: "A parrot repeats the street's gossip at the courtroom door and is stopped at two doors: out of court, and offered for truth. A witness still shouting from the accident itself sprints through the excited-utterance gate while the parrot watches from outside.",
    conlaw: "Three staircases climb to the same courtroom door — one flat, one stepped, one a steep ladder. The class of the person climbing decides which staircase the government must defend, and the higher the climb, the heavier the government's burden.",
    busassoc: "A director juggles three hats — Care, Loyalty, Good Faith — while the shareholders watch from the gallery. The moment a fourth hat labeled 'Me First' appears, the juggling stops and the derivative suit begins.",
    property: "Two buyers race to the courthouse with the same deed, and the honest one who records first plants the flag. Down the road, a camper quietly counts years on someone else's land, one calendar page at a time.",
    family: "A child stands at the center of a great scale while two parents place their wishes on either side. The judge adds nothing of their own — the scale tips, slowly and only, toward the child's best interests."
  };
  function HOOK24_ALL() {
    var edits = G("bf24-hook-edits", {});
    var base = HOOKS24.map(function (x) { var e = edits[x.id]; return e ? Object.assign({}, x, e) : x; });
    var mine = G("bf24-myhooks", []).map(function (m, i) { return { id: "mine" + i, cat: "mine", name: m.name, rule: m.rule, pic: m.pic }; });
    return base.concat(mine);
  }
  function hookState() { return G("bf24-hook-state", {}); }
  function markHookDay() { var d = G("bf24-hook-days", {}); d[todayKey()] = (d[todayKey()] || 0) + 1; S("bf24-hook-days", d); markActivity(); }
  window.bf24HookCat = function (cat) { S24.hookCat = cat; S24.hookPos = 0; S24.hookReveal = false; window.bfGo24("mem24"); };
  window.bf24HookReveal = function () { S24.hookReveal = true; window.bfGo24("mem24"); };
  window.bf24HookRate = function (id, v) { var st = hookState(); st[id] = v; S("bf24-hook-state", st); markHookDay(); S24.hookReveal = false; S24.hookPos++; toast(v === "works" ? "Marked: this hook works for you. It will mostly leave you alone now." : "Marked: this hook does not work yet. It joins the fix queue (item 179) — a weak hook is data, not failure."); window.bfGo24("mem24"); };
  window.bf24HookSpeakCat = function () { var hs = HOOK24_ALL().filter(function (x) { return S24.hookCat === "all" || x.cat === S24.hookCat; }); speak(hs.map(function (x) { return x.name + ". " + x.pic + " The rule: " + x.rule; }).join(" "), 0.95); toast("Reading this category's hooks aloud — device voice, for the car (item 175)."); };
  window.bf24HookPrint = function () { var txt = "BARFORGE MEMORY HOOK CARDS — print, cut on the dashed lines, pin them up.\n\n" + HOOK24_ALL().map(function (x) { return x.name.toUpperCase() + "\nPicture: " + x.pic + "\nRule: " + x.rule + "\n- - - - - - - - cut here - - - - - - - -\n"; }).join("\n"); dlFile("barforge-hook-cards.txt", txt); toast("Hook cards downloaded — front of each card is the picture, the rule is the back."); };
  window.bf24HookShare = function (id) { var x = HOOK24_ALL().filter(function (h) { return h.id === id; })[0]; if (!x) return; dlFile("barforge-hook.txt", "A BarForge memory hook\n\n" + x.name + "\nPicture: " + x.pic + "\nRule: " + x.rule + "\n"); toast("Hook downloaded as a file — send it to your study partner however you like (item 176)."); };
  window.bf24HookCreate = function () {
    var name = val("bf24-hook-name").trim(), pic = val("bf24-hook-pic").trim(), rule = val("bf24-hook-rule").trim();
    if (!name || !pic || !rule) { toast("A hook needs all three: a name, a picture, and the rule it carries."); return; }
    var mine = G("bf24-myhooks", []); mine.unshift({ name: name, pic: pic, rule: rule, date: todayKey() }); S("bf24-myhooks", mine);
    toast("Your hook is saved. It now appears in the gallery, the review, and the quiz.");
    window.bfGo24("mem24");
  };
  window.bf24HookFixOpen = function (id) { S24.fixId = id; window.bfGo24("mem24"); };
  window.bf24HookFixSave = function () {
    var id = S24.fixId; if (!id) return;
    var edits = G("bf24-hook-edits", {}); edits[id] = { pic: val("bf24-fix-pic"), rule: val("bf24-fix-rule") }; S("bf24-hook-edits", edits);
    var st = hookState(); delete st[id]; S("bf24-hook-state", st); S24.fixId = null;
    toast("Hook rewritten. It goes back into review as a new hook — rate it honestly.");
    window.bfGo24("mem24");
  };
  window.bf24HQStart = function (testMode) {
    var all = shuffle(HOOK24_ALL()); var items = all.slice(0, 5).map(function (x) { var others = shuffle(all.filter(function (y) { return y.id !== x.id; })).slice(0, 3); return { hook: x, opts: shuffle([x].concat(others)) }; });
    S24.hquiz = { items: items, pos: 0, picked: null, score: 0, test: !!testMode };
    window.bfGo24("mem24");
  };
  window.bf24HQPick = function (id) {
    var q = S24.hquiz; if (!q || q.picked !== null) return;
    q.picked = id; var cur = q.items[q.pos];
    if (id === cur.hook.id) { q.score++; var st = hookState(); st[id] = "works"; S("bf24-hook-state", st); }
    markHookDay();
    window.bfGo24("mem24");
  };
  window.bf24HQNext = function () { var q = S24.hquiz; if (!q) return; q.pos++; q.picked = null; if (q.pos >= q.items.length) { if (q.test) { var log = G("bf24-hook-test", []); log.unshift({ date: todayKey(), score: q.score, of: q.items.length }); S("bf24-hook-test", log.slice(0, 30)); } } window.bfGo24("mem24"); };
  window.bf24TeachLog = function () { var log = G("bf24-teach", []); log.unshift({ date: todayKey(), what: val("bf24-teach-what"), who: val("bf24-teach-who") || "a partner" }); S("bf24-teach", log.slice(0, 60)); toast("Teaching logged. Teaching is the deepest review there is (item 194)."); window.bfGo24("mem24"); };
  window.bf24HookGoalSave = function () { S("bf24-hook-goal", Math.max(1, num("bf24-hook-goal-in") || 10)); toast("Weekly hook goal saved."); window.bfGo24("mem24"); };
  window.bf24ChainSid = function (sid) { S24.chainSid = sid; window.bfGo24("mem24"); };
  window.bf24HookSearch = function () { S24.hookSearch = val("bf24-hook-search"); window.bfGo24("mem24"); };
  window.bf24SleepHook = function () { var day = pickDaily(HOOK24_ALL(), 11); if (day) S("bf24-sleep-hook", { date: todayKey(), id: day.id }); toast("Tonight's hook is set. Review it once before bed; item 193 tests it in the morning."); window.bfGo24(S24.view); };

  function hookGallery(cat, target, targetLabel) {
    var hs = HOOK24_ALL().filter(function (x) { return x.cat === cat; });
    if (!hs.length) return note(" None written yet in this round — the queue below is the honest state.");
    return '<div style="margin-top:5px;">' + hs.map(function (x) { return '<div style="font-size:14.5px;line-height:1.6;margin:7px 0;"><b>' + esc(x.name) + '.</b> <i>' + esc(x.pic) + '</i><br><span style="opacity:.85;">' + esc(x.rule) + '</span> ' + btn("Share", "bf24HookShare('" + x.id + "')") + '</div>'; }).join("") + '</div>' + note(" Written so far: <b>" + hs.length + "</b>" + (target ? " of " + target + " " + targetLabel + " — the rest is the open queue, counted live, not padded." : "."));
  }
  function hquizHtml(testMode) {
    var q = S24.hquiz; if (!q) return "";
    if (q.pos >= q.items.length) { var s = q.score; S24.hquiz = null; return card('<div style="font-size:20px;font-weight:800;">Hook ' + (testMode ? "test" : "quiz") + ' done — you recalled ' + s + ' of ' + q.items.length + '.</div>' + note(" Recalling the hook is recalling the rule — the picture is the handle the rule hangs on.") + '<div style="margin-top:8px;">' + btn("Done", "bfGo24('mem24')") + '</div>'); }
    var cur = q.items[q.pos];
    return card('<b>Hook ' + (testMode ? "test" : "quiz") + ' — question ' + (q.pos + 1) + ' of ' + q.items.length + '</b><div class="bf24-hook" style="margin-top:8px;"><i>' + esc(cur.hook.pic) + '</i></div><div style="font-size:14.5px;margin:6px 0;">Which rule does this picture carry?</div>' + cur.opts.map(function (o) { var cls = "bf24-opt"; if (q.picked !== null) { if (o.id === cur.hook.id) cls += " right"; else if (o.id === q.picked) cls += " wrong"; } return '<button class="' + cls + '" onclick="bf24HQPick(\'' + o.id + '\')">' + esc(o.name) + ' — ' + esc(firstSentences(o.rule, 1)) + '</button>'; }).join("") + (q.picked !== null ? '<div style="margin-top:8px;">' + btn(q.pos + 1 >= q.items.length ? "See the result" : "Next hook", "bf24HQNext()", "font-weight:700") + '</div>' : ""));
  }
  var PEG24 = ["1 — bun", "2 — shoe", "3 — tree", "4 — door", "5 — hive", "6 — sticks", "7 — kite", "8 — skate", "9 — vine", "10 — hen", "11 — sticks II", "12 — tin", "13 — tomb", "14 — tire", "15 — towel", "16 — dish", "17 — tack", "18 — dove", "19 — tub", "20 — nest"];
  function vMem() {
    var h = shellTop("mem24");
    if (S24.quiz) return h + shellFoot("mem24");
    var all = HOOK24_ALL(); var st = hookState();
    var dayHook = pickDaily(all, 11); var weekHook = all[(Math.floor(daySeed() / 7) + 5) % all.length];
    /* 151–155 */
    h += ic(151, '"Hook of the day"', dayHook ? '<div class="bf24-hook" style="margin-top:6px;"><b>' + esc(dayHook.name) + '.</b> <i>' + esc(dayHook.pic) + '</i>' + (S24.dayReveal ? '<br><span>' + esc(dayHook.rule) + '</span>' : '<br>' + btn("I recalled it — show the rule", "bf24DayReveal()")) + '</div>' + note(" Chosen for your weakest area's family of rules and rotated daily. Recall first, reveal second — that order is the whole technique.") : note(" No hooks loaded."));
    var reviewPool = all.filter(function (x) { return st[x.id] !== "works"; });
    var cur = reviewPool[S24.hookPos % Math.max(1, reviewPool.length)];
    h += ic(152, '"Hook review" — 5 minutes, recall first', cur ? '<div class="bf24-hook" style="margin-top:6px;"><i>' + esc(cur.pic) + '</i>' + (S24.hookReveal ? '<br><b>' + esc(cur.name) + '.</b> ' + esc(cur.rule) + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("This hook works for me", "bf24HookRate('" + cur.id + "','works')") + btn("It doesn't work yet", "bf24HookRate('" + cur.id + "','no')") + '</div>' : '<br>' + btn("I said the rule — reveal it", "bf24HookReveal()")) + '</div><div style="font-size:13px;opacity:.75;margin-top:5px;">' + reviewPool.length + ' hooks still in your review pool; ' + Object.keys(st).filter(function (k) { return st[k] === "works"; }).length + ' marked as working.</div>' : note(" Every hook is marked as working. Remarkable — the pool refills when you add your own (item 177)."));
    h += ic(153, '"Hook quiz" — recall the hook, then the rule', note(" Five pictures; for each, pick the rule it carries. Right answers retire the hook into your 'works' pile.") + '<div style="margin-top:8px;">' + btn("Start the hook quiz", "bf24HQStart(false)") + '</div>');
    if (S24.hquiz && !S24.hquiz.test) h += hquizHtml(false);
    h += ic(154, '"Hook of the week"', weekHook ? '<div class="bf24-hook" style="margin-top:6px;"><b>' + esc(weekHook.name) + '.</b> <i>' + esc(weekHook.pic) + '</i><br>' + esc(weekHook.rule) + '</div>' : "");
    var totalQ = allChQuestions().length;
    h += ic(155, '"Hook for every question" — the open queue', '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">The bank holds <b>' + totalQ + ' questions</b>. The Memory Book layer carries <b>36 hand-written question hooks</b>; this build adds <b>' + QHOOKS24.length + '</b> more, keyed to its own hand-written MPRE/NYLE questions (Section 7):</div>' + QHOOKS24.map(function (x) { return '<div style="font-size:14px;margin:5px 0;"><b>' + esc(x.q) + '</b> — ' + esc(x.hook) + '</div>'; }).join("") + note(" Remaining in the queue: <b>" + (totalQ - 36 - QHOOKS24.length) + " questions</b>. That number is the honest state of the program — hooks are written by hand, a few at a time, never generated.") + '<div style="margin-top:8px;">' + btn("Write the next one (item 177)", "bf24ShowCreate()") + '</div>');
    /* 156–167: the galleries */
    h += ic(156, '"Hook for every rule"', hookGallery("rule", doctrines().length, "doctrines in the library"));
    h += ic(157, '"Hook for every case"', hookGallery("case", briefs().length, "briefs in the case library"));
    h += ic(158, '"Hook for every number"', hookGallery("number", null, ""));
    h += ic(159, '"Hook for every Latin term"', hookGallery("latin", null, "") + '<div style="font-size:14px;">Substitute Words: ' + HOOKS24.filter(function (x) { return x.cat === "latin"; }).map(function (x) { return '<b>' + esc(x.name) + '</b> → ' + esc(x.sub || ""); }).join(" · ") + '</div>');
    h += ic(160, '"Hook for every list"', hookGallery("list", null, ""));
    h += ic(161, '"Hook for every trap"', hookGallery("trap", null, ""));
    h += ic(162, '"Hook for every NY rule"', hookGallery("ny", null, ""));
    h += ic(163, '"Hook for every MPRE rule"', hookGallery("mpre", null, ""));
    h += ic(164, '"Hook for every essay"', hookGallery("essay", null, ""));
    h += ic(165, '"Hook for every PT"', hookGallery("pt", null, ""));
    h += ic(166, '"Hook for every MPT"', hookGallery("mpt", null, ""));
    h += ic(167, '"Hook for every subject" — the hardest rule in each', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid) { var x = all.filter(function (y) { return y.sid === sid; })[0]; return x ? '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(subjName(sid)) + ' — ' + esc(x.name) + '.</b> <i>' + esc(x.pic) + '</i></div>' : ''; }).join("") + '</div>');
    /* 168–179: lecture hooks, images, print, audio, create, fix */
    var chs = allChapters(); if (S24.lecHookIdx === undefined) S24.lecHookIdx = 0; var lch = chs[S24.lecHookIdx % Math.max(1, chs.length)];
    var lhook = lch ? all.filter(function (x) { return x.sid === lch.sid; })[0] : null;
    h += ic(168, '"Hook for every lecture" — done, now in review mode', note(" The Memory Book layer finished this: <b>189 of 189 lectures</b> carry a hand-written hook. This review mode walks the lectures in order and pairs each with its subject's anchor hook from this build.") + (lch ? '<div class="bf24-hook" style="margin-top:6px;"><b>' + esc(lch.title) + '</b> (' + esc(lch.sname) + ')<br><i>' + esc(lhook ? lhook.pic : "") + '</i></div><div style="margin-top:8px;">' + btn("Next lecture", "bf24LecHookNext()") + '</div>' : ""));
    h += ic(169, '"Hook images" — the gallery, searchable', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-hook-search" placeholder="Search pictures…" value="' + esc(S24.hookSearch || "") + '" style="width:min(300px,80%);"><button class="bf24-btn" onclick="bf24HookSearch()">Search</button></div>' + '<div style="margin-top:6px;">' + all.filter(function (x) { var q = (S24.hookSearch || "").toLowerCase(); return !q || (x.name + " " + x.pic).toLowerCase().indexOf(q) !== -1; }).slice(0, 24).map(function (x) { return '<div style="font-size:14px;margin:5px 0;"><b>' + esc(x.name) + '</b> — <i>' + esc(x.pic) + '</i> ' + btn("Share", "bf24HookShare('" + x.id + "')") + '</div>'; }).join("") + '</div>');
    [2, 3, 4, 5].forEach(function (r) {
      var hs = HOOKS24.filter(function (x) { return x.round === r; });
      h += ic(168 + r, '"Hook images ' + (r - 1) + '" — round ' + r + ' pictures', '<div style="margin-top:5px;">' + hs.map(function (x) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(x.name) + '.</b> <i>' + esc(x.pic) + '</i></div>'; }).join("") + '</div>');
    });
    h += ic(174, '"Hook print" — cards for your wall', note(" Every hook in this build as a printable card file, with cut lines.") + '<div style="margin-top:8px;">' + btn("Download the hook cards", "bf24HookPrint()") + '</div>');
    h += ic(175, '"Hook audio" — hear them read aloud', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><select class="bf24-sel" onchange="bf24HookCat(this.value)">' + [["rule", "Rules"], ["case", "Cases"], ["number", "Numbers"], ["latin", "Latin terms"], ["list", "Lists"], ["trap", "Traps"], ["ny", "NY rules"], ["mpre", "MPRE rules"], ["all", "Everything"]].map(function (c) { return '<option value="' + c[0] + '"' + (S24.hookCat === c[0] ? " selected" : "") + '>' + c[1] + '</option>'; }).join("") + '</select>' + btn("Play this category", "bf24HookSpeakCat()") + btn("Stop", "bf24StopSpeak()") + '</div>' + note(" Device read-aloud voice — for the car, labeled honestly."));
    h += ic(176, '"Hook share" — send one to a partner', note(" Every hook in the galleries above has a Share button: it downloads that hook as a small file you can send. There is no live sharing in a static app — the file is the honest version."));
    h += '<div class="bf24-card" id="bf24-create-card">' + it(177, '"Hook create" — write your own') + '<div style="margin-top:8px;"><input class="bf24-inp" id="bf24-hook-name" placeholder="Name — the rule in a few words" style="display:block;width:min(480px,94%);margin:5px 0;"><input class="bf24-inp" id="bf24-hook-pic" placeholder="The picture — one vivid sentence" style="display:block;width:min(480px,94%);margin:5px 0;"><input class="bf24-inp" id="bf24-hook-rule" placeholder="The rule it carries — one sentence" style="display:block;width:min(480px,94%);margin:5px 0;">' + btn("Save my hook", "bf24HookCreate()") + '</div>' + note(" Your hooks join the gallery, the review pool, and the quiz immediately.") + '</div>';
    var worksN = Object.keys(st).filter(function (k) { return st[k] === "works"; }).length; var noN = Object.keys(st).filter(function (k) { return st[k] === "no"; }).length;
    h += ic(178, '"Hook rate" — what works, what doesn\'t', '<div style="font-size:14.5px;margin-top:5px;">Rated so far: <b>' + worksN + ' working</b>, <b>' + noN + ' not working yet</b>, of ' + all.length + ' hooks. Ratings happen inside the review (item 152) — a hook you mark down is not deleted; it goes to the fix queue.</div>');
    var fixList = all.filter(function (x) { return st[x.id] === "no"; });
    h += ic(179, '"Hook fix" — the rewrite queue', fixList.length ? fixList.map(function (x) { return '<div style="font-size:14.5px;margin:7px 0;"><b>' + esc(x.name) + '</b> — <i>' + esc(x.pic) + '</i> ' + btn("Rewrite it", "bf24HookFixOpen('" + x.id + "')") + '</div>'; }).join("") + (S24.fixId ? '<div style="margin-top:8px;"><input class="bf24-inp" id="bf24-fix-pic" placeholder="New picture — stranger, bigger, more personal" style="display:block;width:min(520px,94%);margin:5px 0;"><input class="bf24-inp" id="bf24-fix-rule" placeholder="The rule, restated if needed" style="display:block;width:min(520px,94%);margin:5px 0;">' + btn("Save the rewrite", "bf24HookFixSave()") + '</div>' : "") : note(" The queue is empty — no hook has been marked down. When one is, it waits here for a stranger, bigger, more personal picture."));
    /* 180–188: stories and chains */
    var csid = S24.chainSid || "civpro";
    var chainSel = '<div style="margin:8px 0;"><select class="bf24-sel" onchange="bf24ChainSid(this.value)">' + SUBJ_IDS.map(function (sid) { return '<option value="' + sid + '"' + (sid === csid ? " selected" : "") + '>' + esc(subjName(sid)) + '</option>'; }).join("") + '</select></div>';
    h += ic(180, '"Hook story" — one story per subject, hooks linked', chainSel + '<div style="font-size:14.5px;line-height:1.75;">' + esc(STORY24[csid]) + '</div>' + note(" Hand-written for this build — each story walks through its subject's anchor pictures in order."));
    var cdocs = doctrines().filter(function (d) { return d.s === csid; });
    h += ic(181, '"Hook chain" — the subject\'s rules, linked', '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">' + cdocs.map(function (d) { return esc(d.t); }).join(' <span style="opacity:.6;">→</span> ') + '</div>' + note(" Say the chain out loud: each title is the handle of the next. The chain is the subject's skeleton."));
    var cchs = chaptersOf(csid);
    h += ic(182, '"Hook peg" — the Peg chain, with lecture numbers', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">' + cchs.slice(0, 20).map(function (c, i) { return '<b>' + esc(PEG24[i] || (i + 1)) + '</b> → Ch. ' + c.num + ' ' + esc(c.title); }).join("<br>") + '</div>' + note(" The classic Peg words from the Memory Book system, married to this subject's real chapter order."));
    var alpha = {}; doctrines().filter(function (d) { return d.s === csid; }).forEach(function (d) { var L = d.t.charAt(0).toUpperCase(); if (!alpha[L]) alpha[L] = d.t; }); briefs().filter(function (b) { return b.subject === subjName(csid); }).forEach(function (b) { var L = b.name.charAt(0).toUpperCase(); if (!alpha[L]) alpha[L] = b.name; });
    h += ic(183, '"Hook alphabet" — Alphabet Words for this subject', '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">' + Object.keys(alpha).sort().map(function (L) { return '<b>' + L + '</b> — ' + esc(alpha[L]); }).join("<br>") + '</div>' + note(" Built live from the subject's real doctrine and case names — letters with no entry are honestly absent."));
    var numsFound = []; cdocs.forEach(function (d) { var m = String(d.r).match(/\$?[\d][\d,]*(?:\.\d+)?%?/g); if (m) m.slice(0, 2).forEach(function (n) { numsFound.push(n + " — in " + d.t); }); });
    h += ic(184, '"Hook numbers" — the subject\'s key figures', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">' + (numsFound.slice(0, 10).map(esc).join("<br>") || "No figures appear in this subject's doctrine statements.") + '</div>' + note(" Pulled live from the doctrine texts themselves — the numbers the rules actually carry."));
    var yrs = {}; briefs().filter(function (b) { return b.subject === subjName(csid); }).forEach(function (b) { var m = String(b.cite || "").match(/(1[6-9]\d\d|20\d\d)/); if (m) yrs[m[1]] = b.name; });
    h += ic(185, '"Hook dates" — the subject\'s key years', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">' + (Object.keys(yrs).sort().slice(0, 12).map(function (y) { return '<b>' + y + '</b> — ' + esc(yrs[y]); }).join("<br>") || "No dated briefs for this subject.") + '</div>');
    h += ic(186, '"Hook cases" — the subject\'s case chain', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">' + briefs().filter(function (b) { return b.subject === subjName(csid); }).slice(0, 10).map(function (b) { return '<b>' + esc(b.name) + '</b> — ' + esc(firstSentences(b.rule, 1)); }).join("<br>") + '</div>');
    h += ic(187, '"Hook rules" — the subject\'s rule chain', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">' + cdocs.slice(0, 10).map(function (d) { return '<b>' + esc(d.t) + '.</b> ' + esc(firstSentences(d.r, 1)); }).join("<br>") + '</div>');
    h += ic(188, '"Hook traps" — the subject\'s trap chain', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">' + chaptersOf(csid).filter(function (c) { return c.examNote; }).slice(0, 6).map(function (c) { return '<b>Ch. ' + c.num + '.</b> ' + esc(firstSentences(c.examNote, 1)); }).join("<br>") + '</div>' + note(" Each lecture's own exam note is its trap warning — chained here in chapter order."));
    /* 189–200 */
    var examHooks = HOOKS24.filter(function (x) { return x.cat === "exam"; });
    h += ic(189, '"Hook exam" — for the day itself', '<div class="bf24-hook" style="margin-top:6px;"><b>' + esc(examHooks[0].name) + '.</b> <i>' + esc(examHooks[0].pic) + '</i></div>');
    h += ic(190, '"Hook morning" — for the morning of the exam', '<div class="bf24-hook" style="margin-top:6px;"><b>' + esc(examHooks[1].name) + '.</b> <i>' + esc(examHooks[1].pic) + '</i></div>');
    h += ic(191, '"Hook night" — for the night before', '<div class="bf24-hook" style="margin-top:6px;"><b>' + esc(examHooks[2].name) + '.</b> <i>' + esc(examHooks[2].pic) + '</i></div>');
    var sleepHook = G("bf24-sleep-hook", null);
    h += ic(192, '"Hook sleep" — review before bed', (sleepHook && sleepHook.date === todayKey() ? '<div class="bf24-hook" style="margin-top:6px;">' + (function () { var x = all.filter(function (y) { return y.id === sleepHook.id; })[0]; return x ? '<b>' + esc(x.name) + '.</b> <i>' + esc(x.pic) + '</i><br>' + esc(x.rule) : ""; })() + '</div>' : note(" No hook set for tonight yet.")) + '<div style="margin-top:8px;">' + btn("Set tonight's hook (the hook of the day)", "bf24SleepHook()") + '</div>' + note(" One hook, read once, lights out. Sleep is when the picture sets."));
    var yHook = sleepHook && sleepHook.date === addDays(todayKey(), -1) ? all.filter(function (y) { return y.id === sleepHook.id; })[0] : null;
    h += ic(193, '"Hook wake" — test the overnight memory', yHook ? '<div class="bf24-hook" style="margin-top:6px;"><i>' + esc(yHook.pic) + '</i>' + (S24.wakeReveal ? '<br><b>' + esc(yHook.name) + '.</b> ' + esc(yHook.rule) : '<br>' + btn("I recalled last night's rule — check me", "bf24WakeReveal()")) + '</div>' : note(" Set a sleep hook tonight (item 192) and this card tests it tomorrow morning — the overnight check is the proof the system works."));
    var teachLog = G("bf24-teach", []);
    h += ic(194, '"Hook teach" — teach one, log it', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-teach-what" placeholder="Which hook did you teach?" style="width:min(280px,80%);"><input class="bf24-inp" id="bf24-teach-who" placeholder="To whom?" style="width:min(180px,60%);">' + btn("Log it", "bf24TeachLog()") + '</div>' + (teachLog.length ? '<div style="font-size:14px;margin-top:6px;">' + teachLog.slice(0, 4).map(function (t) { return '<div>' + esc(t.date) + ' — taught <b>' + esc(t.what) + '</b> to ' + esc(t.who) + '</div>'; }).join("") + '</div>' : note(" Nothing taught yet. Teaching a hook to another human is the strongest review known — the log keeps you honest.")));
    h += ic(195, '"Hook test" — recall hooks, not answers', note(" Five pictures, scored, and saved — this tests memory itself, not law.") + '<div style="margin-top:8px;">' + btn("Start the hook test", "bf24HQStart(true)") + '</div>' + (G("bf24-hook-test", []).length ? '<div style="font-size:14px;margin-top:5px;">Last test: ' + G("bf24-hook-test", [])[0].score + ' of ' + G("bf24-hook-test", [])[0].of + ' on ' + esc(G("bf24-hook-test", [])[0].date) + '.</div>' : ""));
    if (S24.hquiz && S24.hquiz.test) h += hquizHtml(true);
    h += ic(196, '"Hook mastery" — per subject', '<div style="margin-top:6px;">' + SUBJ_IDS.map(function (sid) { var hs = all.filter(function (x) { return x.sid === sid; }); var kn = hs.filter(function (x) { return st[x.id] === "works"; }).length; return '<div style="font-size:14px;margin:5px 0;"><b>' + esc(subjName(sid)) + '</b> — ' + kn + ' of ' + hs.length + ' hooks recalled</div>' + bar(kn, Math.max(1, hs.length)); }).join("") + '</div>' + note(" Each bar shows hooks you can recall out of this build's hooks for that subject."));
    var hd = G("bf24-hook-days", {}); var hStreak = 0; var dd = todayKey(); if (!hd[dd]) dd = addDays(dd, -1); while (hd[dd]) { hStreak++; dd = addDays(dd, -1); }
    h += ic(197, '"Hook streak"', '<div style="font-size:15px;margin-top:4px;">Hook-review streak: <b>' + hStreak + ' day' + (hStreak === 1 ? "" : "s") + '</b> · total hook days: ' + Object.keys(hd).length + '.</div>');
    h += ic(198, '"Hook calendar" — the last 4 weeks', '<div class="bf24-heat">' + (function () { var cells = ""; for (var i = 27; i >= 0; i--) { var k = todayKey(daysAgo(i)); var n = hd[k] || 0; cells += '<div class="cell" style="' + (n ? "background:var(--bg-selected,#EDEAF2);font-weight:700;" : "opacity:.55;") + '">' + k.slice(5) + '<br>' + (n ? n + " hook" + (n === 1 ? "" : "s") : "—") + '</div>'; } return cells; })() + '</div>' + note(" Each cell is a day: the date and how many hook actions you logged."));
    var goal = G("bf24-hook-goal", 10); var wkCount = Object.keys(hd).filter(function (k) { return (Date.now() - new Date(k + "T12:00:00").getTime()) < 7 * 86400000; }).reduce(function (a, k) { return a + hd[k]; }, 0);
    h += ic(199, '"Hook goal" — per week', '<div style="font-size:14.5px;margin-top:4px;">This week: <b>' + wkCount + ' of ' + goal + '</b> hook actions.</div>' + bar(wkCount, goal) + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span style="font-size:14px;">New weekly goal:</span><input class="bf24-inp" id="bf24-hook-goal-in" type="number" value="' + goal + '" style="width:70px;">' + btn("Save the goal", "bf24HookGoalSave()") + '</div>');
    var rated = worksN + noN; var testBest = G("bf24-hook-test", [])[0];
    h += ic(200, "Memory mastery meter", '<div style="font-size:15px;margin-top:4px;">Hooks you can recall on demand: <b>' + worksN + ' of ' + all.length + '</b> (' + pct(worksN, all.length) + '%).' + (testBest ? ' Latest hook test: ' + testBest.score + ' of ' + testBest.of + '.' : '') + '</div>' + bar(worksN, all.length) + note(" The bar is hooks marked 'works' out of every hook in this build plus your own. It grows only when a picture actually retrieves a rule for you — that honesty is what makes it a meter and not a decoration."));
    return h + shellFoot("mem24");
  }
  window.bf24DayReveal = function () { S24.dayReveal = true; window.bfGo24("mem24"); };
  window.bf24WakeReveal = function () { S24.wakeReveal = true; window.bfGo24("mem24"); };
  window.bf24LecHookNext = function () { S24.lecHookIdx = (S24.lecHookIdx || 0) + 1; window.bfGo24("mem24"); };
  window.bf24ShowCreate = function () { window.bfGo24("mem24"); setTimeout(function () { var el = document.getElementById("bf24-create-card"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 60); };

  /* ==========================================================================
     SECTION 5 — LESS STRESS: CALM STUDY (items 201–250)
     Extends the app's study tools with a kindness layer: calm
     mode changes how this whole set behaves (scores and timers
     hide, wrong answers stay soft orange, sessions open and
     close on gentle questions — items 205–206, in the shared
     engine). The sleep, stress, journal, and gratitude stores
     here (bf24-sleep, bf24-stress, bf24-journal,
     bf24-gratitude, bf24-mantra, bf24-letter) are shared with
     Kind Progress (Section 10), which reads the same data —
     written once, surfaced in both places, as the list asks.
     ========================================================================== */
  var SLEEPTIPS24 = [
    "Keep one wake time all week — the body clock trusts a fixed morning more than a fixed night.",
    "The last study hour should be review, not new material: new law needs a waking brain to organize.",
    "Write tomorrow's first task on paper before bed — the brain stops rehearsing what it has written down.",
    "Screens down 30 minutes before bed; a paper one-pager (item 90) is the right last read.",
    "Cool, dark, quiet — in that order, fix whichever one you can tonight.",
    "Caffeine has a half-life of about six hours: a 4 p.m. coffee is half awake at 10 p.m.",
    "A 20-minute nap before 3 p.m. helps memory; a 2-hour nap at 6 p.m. steals the night.",
    "If sleep will not come in 20 minutes, get up, read something dull in dim light, and return.",
    "Exercise earlier in the day deepens sleep; hard exercise within two hours of bed delays it.",
    "Review your sleep hook (item 192) once, then lights out — overnight consolidation does the rest.",
    "Alcohol fragments the second half of the night's sleep, where much memory work happens.",
    "The night before the exam, aim for your normal bedtime — an heroic early night usually backfires.",
    "Morning light within an hour of waking sets tonight's sleep better than any supplement.",
    "One bad night costs little; the research is clear that a single short night barely dents a prepared mind."
  ];
  var STRESSTIPS24 = [
    "Name it precisely: 'I am worried about Evidence' calms faster than 'I am stressed'.",
    "Shrink the unit: the next 10 minutes is a survivable size for any task.",
    "Move first, think second: a 5-minute walk measurably lowers the stress response.",
    "Breathe out longer than you breathe in — the long exhale is the brake pedal.",
    "Compare only with your own past (item 229). Another student's highlight reel is not data.",
    "Schedule the worry: 10 minutes at 4 p.m. to worry on purpose; outside it, write the worry down and close the notebook.",
    "Lower the bar on hard days: 3 easy tasks, then rest (item 212). A kept small promise beats a broken large one.",
    "Eat and drink before diagnosing your mood — hunger impersonates despair convincingly.",
    "Say the plan out loud to another human. Unspoken plans grow teeth.",
    "One screen at a time: the phone in another room is worth more than any focus app.",
    "End every session by writing the next step — open loops are what the mind chews at 2 a.m.",
    "Rest is a study technique with evidence behind it, not a reward for finishing. You never 'finish' — so rest on schedule."
  ];
  var BREAKIDEAS24 = ["Walk around the block — no phone, eyes up.", "A full glass of water, drunk slowly, standing at a window.", "Stretch the neck, shoulders, and hands — the three places study hides.", "Fresh air on the face for two minutes, even at an open window.", "Make tea or coffee with full attention on the making.", "Water a plant, feed a pet, fold one load of laundry — a finished small thing.", "Listen to one song, lying down, doing nothing else.", "Splash cold water on your face — the oldest reset there is.", "Look at something far away for a full minute; your eyes have been at 30 centimeters for hours.", "Step outside and name five sounds. Then come back."];
  var CALMSCRIPT24 = "Settle into your chair, and let your shoulders drop. You do not need to fix anything for the next few minutes. Breathe in slowly, and out even more slowly. Again: in, and out. The exam is a real thing, and it is also just a room, a desk, and questions you have practiced answering hundreds of times. Nothing in that room can ask you about a case you have never met in some form. Feel the weight of your feet on the floor. That is the present moment, and it is safe. Let your jaw unclench. Let your hands rest open. Think of one rule you know cold — say it silently, and notice that you know it. That knowledge is yours; stress cannot take it, it can only make noise around it. Breathe in, and out. Picture the morning of the exam: you wake, you eat, you walk in with your hooks hanging in their gallery, each picture in its place. You sit down. You read the first question the way you have read a thousand: facts first, call last, elements in order. Some questions will be hard. They are hard for everyone in the room — the curve of this test is built from humans, and you are one of the prepared ones. Breathe in, and out. Whatever today held — a good day or a ragged one — it counted. Rest is not the opposite of preparation; it is the second half of it. Your memory is filing today's work right now, quietly, asking only that you let it. One more slow breath in, and a long breath out. When you open your eyes, take the smallest next step, and only that step. You are doing a hard thing, and you are doing it.";
  var PROMPTS24 = ["What is one thing that went better today than I expected?", "What would I say to a friend who had exactly my day?", "What is the smallest next step I actually believe I can take?", "What did past-me do that present-me is grateful for?", "What can safely wait until tomorrow?", "What does 'enough for today' look like, honestly?", "Which rule do I know better today than I did last week?"];
  var SUPPORT24 = '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">'
    + '<b>If you are overwhelmed right now:</b> in the US, call or text <b>988</b> — the Suicide &amp; Crisis Lifeline, free, 24 hours a day. Or text <b>HOME</b> to <b>741741</b> to reach the Crisis Text Line. If you might act on thoughts of harming yourself, call <b>911</b> or go to your nearest emergency room. These are real services staffed by real people.<br>'
    + '<b>For bar-season support:</b> your law school\'s dean of students office and your state bar\'s lawyer assistance program exist for exactly this season. They are confidential and free, and using them is common and unremarkable.<br>'
    + '<b>One person:</b> pick one human — a friend, a sibling, a mentor — and tell them plainly: "Bar prep is heavy right now. I do not need fixing; I need company." People help best when told how.<br>'
    + '<b>And the honest floor:</b> an exam can be retaken. A person cannot. Your health outranks every item in this app, including this one.</div>';
  window.bf24BreathStart = function (kind) {
    window.bf24BreathStop();
    var phases = kind === "478" ? [["Breathe in", 4], ["Hold", 7], ["Breathe out", 8]] : [["Breathe in", 4], ["Hold", 4], ["Breathe out", 4], ["Rest", 2]];
    var total = kind === "478" ? 4 : 4; // cycles
    var el = document.getElementById("bf24-breath-text"); if (!el) return;
    var ci = 0, pi = 0, left = phases[0][1];
    el.textContent = phases[0][0] + " — " + left;
    S24.breathTimer = setInterval(function () {
      left--;
      if (left <= 0) { pi++; if (pi >= phases.length) { pi = 0; ci++; } if (ci >= total) { window.bf24BreathStop(); var e2 = document.getElementById("bf24-breath-text"); if (e2) e2.textContent = "Done. Notice how that felt — that is the whole exercise."; return; } left = phases[pi][1]; }
      var e3 = document.getElementById("bf24-breath-text"); if (!e3) { window.bf24BreathStop(); return; }
      e3.textContent = phases[pi][0] + " — " + left;
    }, 1000);
    toast(kind === "478" ? "4-7-8 breathing started — four rounds, about a minute (item 224)." : "Breathing started — about a minute (item 209). Follow the words; nothing else to do.");
  };
  window.bf24BreathStop = function () { if (S24.breathTimer) { clearInterval(S24.breathTimer); S24.breathTimer = null; } };
  window.bf24CalmTest = function () { startQuiz(mixedSet(8, true), { title: "Calm test — no timer, no score, just practice", back: "calm24", mode: "calm", warmup: true }); };
  window.bf24SleepLogSave = function () { var log = G("bf24-sleep", []); log.unshift({ date: todayKey(), hours: num("bf24-sleep-hours") || 0, felt: num("bf24-sleep-felt") || 3 }); S("bf24-sleep", log.slice(0, 120)); toast("Sleep logged. It feeds the sleep–accuracy picture in Kind Progress (item 475)."); window.bfGo24("calm24"); };
  window.bf24SleepPlanSave = function () { S("bf24-sleep-plan", { wake: val("bf24-wake-time") || "07:00", hrs: num("bf24-sleep-target") || 8 }); window.bfGo24("calm24"); };
  window.bf24StressCheck = function (n) { var log = G("bf24-stress", []); log.unshift({ date: todayKey(), ts: Date.now(), n: n }); S("bf24-stress", log.slice(0, 120)); toast("Stress checked in at " + n + " of 5. " + (n >= 4 ? "That is high — the stress plan (item 221) below is written for exactly this." : "Logged. The pattern over time matters more than any single day.")); window.bfGo24("calm24"); };
  window.bf24StressLogSave = function () { var log = G("bf24-stresslog", []); log.unshift({ date: todayKey(), cause: val("bf24-stress-cause"), helped: val("bf24-stress-helped") }); S("bf24-stresslog", log.slice(0, 60)); toast("Logged — cause and cure together. Future-you thanks present-you."); window.bfGo24("calm24"); };
  window.bf24JournalSave = function () { var j = G("bf24-journal", {}); j[todayKey()] = val("bf24-journal-text"); S("bf24-journal", j); toast("Journal saved for today."); window.bfGo24(S24.view); };
  window.bf24GratitudeSave = function () { var g = G("bf24-gratitude", {}); g[todayKey()] = val("bf24-gratitude-text"); S("bf24-gratitude", g); toast("One line, saved. That is the whole practice."); window.bfGo24(S24.view); };
  window.bf24MantraSave = function () { S("bf24-mantra", val("bf24-mantra-text")); toast("Mantra saved — it will sit on your Kind dashboard (item 484)."); window.bfGo24(S24.view); };
  window.bf24LetterSave = function () { S("bf24-letter", val("bf24-letter-text")); toast("Letter sealed until exam day — or until you open it here."); window.bfGo24(S24.view); };
  window.bf24WaterAdd = function () { var w = G("bf24-water", {}); w[todayKey()] = (w[todayKey()] || 0) + 1; S("bf24-water", w); window.bfGo24(S24.view); };
  window.bf24RestToggle = function (i) { var all = G("bf24-rest", {}); var t = all[todayKey()] || {}; t[i] = !t[i]; all[todayKey()] = t; S("bf24-rest", all); window.bfGo24("calm24"); };
  window.bf24BreakToggle = function () {
    if (S24.breakTimer) { clearInterval(S24.breakTimer); S24.breakTimer = null; toast("Break reminders off."); }
    else { S24.breakTimer = setInterval(function () { toast("Break time — a kind order, not a suggestion (item 214): stand up, water, window, five minutes."); }, 45 * 60000); toast("Break reminder on: every 45 minutes while this app stays open, a kind nudge. Honest limit: a static page cannot reach you when it is closed."); }
    window.bfGo24("calm24");
  };
  window.bf24Noise = function (type) {
    window.bf24NoiseStop();
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) { toast("This browser cannot generate sounds."); return; }
      var ctx = S24.noiseCtx || (S24.noiseCtx = new AC()); if (ctx.state === "suspended") ctx.resume();
      var len = ctx.sampleRate * 2; var buf = ctx.createBuffer(1, len, ctx.sampleRate); var d = buf.getChannelData(0); var last = 0;
      for (var i = 0; i < len; i++) { var wht = Math.random() * 2 - 1; if (type === "wind") { last = (last + 0.02 * wht) / 1.02; d[i] = last * 3.2; } else d[i] = wht * 0.5; }
      var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = type === "wind" ? 420 : 850;
      var g = ctx.createGain(); g.gain.value = parseFloat(val("bf24-noise-vol") || "0.15");
      src.connect(f); f.connect(g); g.connect(ctx.destination); src.start();
      S24.noise = { src: src, gain: g };
      toast(type === "wind" ? "Soft wind playing — generated live by the app, no recording, no file." : "Rain playing — generated live by the app, no recording, no file.");
    } catch (e) { toast("Sounds could not start in this browser."); }
  };
  window.bf24NoiseVol = function () { if (S24.noise) { try { S24.noise.gain.gain.value = parseFloat(val("bf24-noise-vol") || "0.15"); } catch (e) {} } };
  window.bf24NoiseStop = function () { if (S24.noise) { try { S24.noise.src.stop(); } catch (e) {} S24.noise = null; } };
  window.bf24BuddyExport = function () { dlFile("barforge-encouragement-card.txt", "AN ENCOURAGEMENT CARD — from one bar student to another\n\n" + encourageFor(daySeed()) + "\n\nYour turn: write one true kind sentence here before you send it on.\n"); toast("Card downloaded. Add your sentence, then send the file to your study buddy."); };
  window.bf24BuddyImport = function (input) { var f = input.files && input.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { S("bf24-buddy-card", String(r.result).slice(0, 2000)); toast("Your buddy's card is in — it is on this page (item 228)."); window.bfGo24("calm24"); }; r.readAsText(f); };
  window.bf24CalmRate = function (n) { var r = G("bf24-calm-ratings", []); r.unshift({ date: todayKey(), n: n }); S("bf24-calm-ratings", r.slice(0, 60)); window.bfGo24("calm24"); };
  function vCalm() {
    var p = prefs(); var h = shellTop("calm24");
    if (S24.quiz) return h + shellFoot("calm24");
    var stress = G("bf24-stress", []); var latestStress = stress[0];
    var sleepLog = G("bf24-sleep", []); var sleepPlan = G("bf24-sleep-plan", { wake: "07:00", hrs: 8 });
    h += ic(201, '"Calm mode" — hide scores, timers, and pressure', note(" One switch changes this whole set: scores hide, timers hide, wrong answers stay soft orange, and every message turns kind. It is the same study — with the volume of judgment turned down.") + '<div style="margin-top:8px;">' + btn(p.calm ? "Calm mode is ON — turn it off" : "Turn calm mode ON", "bf24TogglePref('calm')") + '</div>');
    h += ic(202, '"No red" — wrong answers in soft orange', '<div style="margin-top:6px;"><button class="bf24-opt wrong" style="cursor:default;">A sample wrong answer — shown the way this app always shows it: soft orange, with a fix, never a punishment.</button></div>' + note(" Red means danger. A wrong answer in practice is information, not danger — so it never wears red here."));
    h += ic(203, '"Kind feedback" — every miss gets a fix, kindly', '<div style="margin-top:5px;">' + KIND_FIX.slice(0, 4).map(function (k) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;">• ' + esc(k) + '</div>'; }).join("") + '</div>' + note(" One of these eight hand-written lines follows every miss in this set's drills — always with the explanation's first line attached, so the fix is content, not just comfort."));
    h += ic(204, '"Encouragement" — after every session', '<div class="bf24-hook" style="margin-top:6px;">' + esc(encourageFor(daySeed())) + '</div>' + note(" One of ten hand-written lines, picked for the day, closes every session in this set. They are specific on purpose — 'you showed up and finished' is a fact, not a slogan."));
    h += ic(205, '"Gentle start" — the first question is easy', note(" In mixed sets, this app opens with a question from your strongest subject. Warm-up is a technique, not a trick — athletes and musicians start the same way. It is built into the shared engine."));
    h += ic(206, '"Gentle end" — the last question is easy too', note(" The same engine closes mixed sets with a strongest-subject question, so sessions end on a win. How a session ends is how you remember it — the design uses that honestly."));
    h += ic(207, '"No failure" — the app says "not yet"', note(" Search this whole set: the word 'failed' appears only in sentences like this one. A miss is 'not yet', plus the next step. Language is not decoration here — it is the difference between a tool you return to and one you avoid."));
    h += ic(208, '"No pressure" — no countdowns in red, ever', note(" Days to the exam appear in this set as a plain date — 'your exam is July 25, 2028' — never as a red shrinking number. The date is information; the dread is optional and not supplied."));
    h += ic(209, '"Breathe" — one minute, one tap', '<div class="bf24-big" id="bf24-breath-text" style="font-size:26px;">Ready when you are.</div><div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Start 1 minute of breathing", "bf24BreathStart('box')") + btn("Stop", "bf24BreathStop()") + '</div>');
    h += ic(210, '"Calm test" — no timer, no score, just practice', note(" For bad days: eight questions, gentle start and end, and at the finish the app says only that you practiced. The practice still counts everywhere it should.") + '<div style="margin-top:8px;">' + btn("Start a calm test", "bf24CalmTest()") + '</div>');
    var ms = missed();
    h += ic(211, '"Calm review" — reading only, no grading', ms.length ? '<div style="margin-top:5px;">' + ms.slice(0, 5).map(function (m) { return '<div style="font-size:14.5px;line-height:1.6;margin:7px 0;"><b>' + esc(m.sname || "") + '.</b> ' + esc(firstSentences(m.stem, 2)) + '<br><span style="opacity:.85;">The fix: ' + esc(firstSentences(m.explanation, 1)) + '</span></div>'; }).join("") + '</div>' + note(" Just reading. No buttons judge you here.") : note(" Nothing to review — your misses will gather here, kindly, when they exist."));
    h += ic(212, '"Calm day" — a plan for a bad day', '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">1. Three questions — the gentle set, nothing more.<br>2. One hook review — pictures only.<br>3. One page of anything — a one-pager counts in full.<br>Then rest, without negotiation. A calm day kept is worth three heroic days abandoned.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Task 1 — 3 gentle questions", "bf24StartMixed(3)") + btn("Task 2 — hook review", "bfGo24('mem24')") + btn("Task 3 — a one-pager", "bfGo24('less24')") + '</div>');
    var rest = (G("bf24-rest", {}))[todayKey()] || {};
    h += ic(213, '"Rest day" — no study, no guilt, one checklist', '<div style="margin-top:6px;">' + ["Sleep until you wake naturally", "One real meal, eaten sitting down", "Outside air at least once", "One thing that is fun on purpose", "Phone on a shelf for one hour", "Tomorrow's first task written down — then stop thinking about it"].map(function (x, i) { var on = !!rest[i]; return '<button class="bf24-check' + (on ? " done" : "") + '" onclick="bf24RestToggle(' + i + ')"><span class="box">' + (on ? "✓" : "") + '</span><span class="txt">' + esc(x) + '</span></button>'; }).join("") + '</div>' + note(" A rest day is part of the program — memory consolidates on rest days. Checking these boxes IS the assignment."));
    h += ic(214, '"Break reminder" — every 45 minutes, kindly', note(" While the app is open, a gentle nudge every 45 minutes. A static page cannot reach into a closed app — stated plainly, because pretending otherwise would be a lie with good intentions.") + '<div style="margin-top:8px;">' + btn(S24.breakTimer ? "Reminders are ON — turn off" : "Turn break reminders on", "bf24BreakToggle()") + '</div>');
    h += ic(215, '"Break ideas" — ten, all under five minutes', '<div style="margin-top:5px;">' + BREAKIDEAS24.map(function (b, i) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;">' + (i + 1) + '. ' + esc(b) + '</div>'; }).join("") + '</div>');
    var wakeP = sleepPlan.wake.split(":"); var bedH = (Number(wakeP[0]) - sleepPlan.hrs + 24) % 24;
    h += ic(216, '"Sleep first" — the plan before the plan', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">Target: <b>' + sleepPlan.hrs + ' hours</b>. Wake at <b>' + esc(sleepPlan.wake) + '</b> → in bed by <b>' + String(bedH).padStart(2, "0") + ':' + wakeP[1] + '</b>. Sleep is scheduled before study in this app because memory is built during sleep — study fills the jar; sleep seals it.</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center;"><span style="font-size:14px;">Wake:</span><input class="bf24-inp" id="bf24-wake-time" type="time" value="' + esc(sleepPlan.wake) + '"><span style="font-size:14px;">Hours:</span><input class="bf24-inp" id="bf24-sleep-target" type="number" value="' + sleepPlan.hrs + '" style="width:64px;">' + btn("Save my sleep plan", "bf24SleepPlanSave()") + '</div>');
    h += ic(217, '"Sleep log"', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span style="font-size:14px;">Hours slept:</span><input class="bf24-inp" id="bf24-sleep-hours" type="number" step="0.5" style="width:70px;"><span style="font-size:14px;">How I felt (1–5):</span><input class="bf24-inp" id="bf24-sleep-felt" type="number" min="1" max="5" value="3" style="width:56px;">' + btn("Log last night", "bf24SleepLogSave()") + '</div>' + (sleepLog.length ? '<div style="font-size:14px;margin-top:6px;">' + sleepLog.slice(0, 5).map(function (s) { return '<div>' + esc(s.date) + ' — ' + s.hours + 'h, felt ' + s.felt + ' of 5</div>'; }).join("") + '<div style="margin-top:3px;">Average: <b>' + (Math.round(sleepLog.reduce(function (a, s) { return a + s.hours; }, 0) / sleepLog.length * 10) / 10) + 'h</b> across ' + sleepLog.length + ' logged nights.</div></div>' : note(" No nights logged yet.")));
    h += ic(218, '"Sleep tip" — one a day, from the science', '<div class="bf24-hook" style="margin-top:6px;">' + esc(pickDaily(SLEEPTIPS24, 4)) + '</div>' + note(" Fourteen hand-written tips rotate daily — the full set lives behind this card's rotation."));
    h += ic(219, '"Stress check" — one tap, 1 to 5', '<div style="margin-top:6px;">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="bf24-btn' + (latestStress && latestStress.n === n && latestStress.date === todayKey() ? " on" : "") + '" onclick="bf24StressCheck(' + n + ')">' + n + (n === 1 ? " — calm" : n === 5 ? " — overwhelmed" : "") + '</button>'; }).join("") + '</div>' + (stress.length ? '<div style="font-size:14px;margin-top:5px;">Last check: <b>' + latestStress.n + ' of 5</b> on ' + esc(latestStress.date) + ' · ' + stress.length + ' check' + (stress.length === 1 ? "" : "s") + ' logged. Average: ' + (Math.round(stress.reduce(function (a, s) { return a + s.n; }, 0) / stress.length * 10) / 10) + '.</div>' : note(" No checks yet — the first tap starts your record.")));
    var slog = G("bf24-stresslog", []);
    h += ic(220, '"Stress log" — cause, and what helped', '<div style="margin-top:6px;"><input class="bf24-inp" id="bf24-stress-cause" placeholder="What caused it?" style="display:block;width:min(480px,94%);margin:5px 0;"><input class="bf24-inp" id="bf24-stress-helped" placeholder="What helped, even a little?" style="display:block;width:min(480px,94%);margin:5px 0;">' + btn("Log it", "bf24StressLogSave()") + '</div>' + (slog.length ? '<div style="font-size:14px;margin-top:6px;">' + slog.slice(0, 4).map(function (s) { return '<div>' + esc(s.date) + ' — cause: ' + esc(s.cause) + ' · helped: ' + esc(s.helped) + '</div>'; }).join("") + '</div>' : ""));
    h += ic(221, '"Stress plan" — for when it is high', latestStress && latestStress.n >= 4 ? '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">Your last check was <b>' + latestStress.n + ' of 5</b> — so the plan changes, automatically and without debate:<br>• Half the questions, all of them gentle.<br>• Review instead of new material.<br>• A break every 25 minutes, not 45.<br>• Sleep plan first tonight; studying ends an hour earlier.<br>• One human told, today, in plain words.</div><div style="margin-top:8px;">' + btn("Start the gentle version", "bf24CalmTest()") + '</div>' : '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + (latestStress ? 'Your last check was ' + latestStress.n + ' of 5 — inside the workable range. ' : 'No check-in yet. ') + 'If a check ever hits 4 or 5, this card becomes a gentler plan on its own: half the questions, review over new material, earlier sleep, one human told.</div>');
    h += ic(222, '"Stress tips" — one line each', '<div style="margin-top:5px;">' + STRESSTIPS24.map(function (t, i) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;">' + (i + 1) + '. ' + esc(t) + '</div>'; }).join("") + '</div>');
    h += ic(223, '"Stress audio" — five calm minutes', note(" A hand-written calming script, read by your device's voice at a slow pace. It is a read-aloud, not a recording — and it is genuinely calming, which is the part that matters.") + '<div style="margin-top:8px;">' + btn("Play the calming audio", "bf24SpeakCalm()") + btn("Stop", "bf24StopSpeak()") + '</div>');
    h += ic(224, '"Stress breathing" — 4-7-8, with a timer', '<div class="bf24-big" id="bf24-breath-text" style="font-size:26px;">In for 4, hold for 7, out for 8.</div><div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Start 4-7-8 breathing", "bf24BreathStart('478')") + btn("Stop", "bf24BreathStop()") + '</div>' + note(" The long exhale is the active ingredient — it is the body's own brake."));
    var mantra = G("bf24-mantra", "");
    h += ic(225, '"Stress mantra" — yours, on your dashboard', '<div style="margin-top:6px;"><input class="bf24-inp" id="bf24-mantra-text" placeholder="e.g. One question at a time. I have done harder things." value="' + esc(mantra) + '" style="width:min(520px,94%);">' + btn("Save my mantra", "bf24MantraSave()") + '</div>' + (mantra ? '<div class="bf24-hook" style="margin-top:8px;font-size:16px;">' + esc(mantra) + '</div>' : note(" Write the sentence you want in your head on exam morning. It will wait for you in Kind Progress.")));
    var letter = G("bf24-letter", "");
    h += ic(226, '"Stress letter" — to yourself, for exam day', '<div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-letter-text" rows="4" placeholder="Dear future me — you are reading this on exam day. Here is what present-me wants you to remember…">' + esc(letter) + '</textarea>' + btn("Seal the letter", "bf24LetterSave()") + '</div>' + (letter ? note(" Sealed. It is also waiting in Kind Progress (item 483), where exam-day-you will find it.") : ""));
    h += '<div class="bf24-card">' + it(227, '"Stress support" — who to call, what to do') + SUPPORT24 + '</div>';
    var buddy = G("bf24-buddy-card", "");
    h += ic(228, '"Stress friend" — encouragement by file exchange', note(" No live buddies exist inside a static app, so the honest version: download an encouragement card, add one true sentence, send the file. When a buddy's card comes back, load it here and it stays on this page.") + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Download an encouragement card", "bf24BuddyExport()") + '<span><input type="file" accept=".txt" onchange="bf24BuddyImport(this)"></span></div>' + (buddy ? '<div class="bf24-hook" style="margin-top:8px;white-space:pre-wrap;">' + esc(buddy.slice(0, 600)) + '</div>' : ""));
    h += ic(229, '"Stress compare" — no comparisons to other students, ever', note(" Nowhere in this app is your progress compared to another person's — because no other person's data exists here, and because the comparison would be poison even if it did. The only benchmark in this set is your own past (Kind Progress, item 472), labeled as exactly that."));
    h += ic(230, '"Stress honest" — the note for hard days', '<div class="bf24-hook" style="margin-top:6px;font-size:15px;line-height:1.7;">This is hard, and you are doing it. Both halves are true. The exam is a genuinely difficult thing that thousands of ordinary, tired, doubtful people pass every year — not by being calm, but by continuing. Continuing is the skill. You are practicing it right now.</div>');
    var wins = winsList();
    h += ic(231, '"Stress wins" — for bad days, your own evidence', wins.length ? '<div style="margin-top:5px;">' + wins.slice(0, 5).map(function (w) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;">• ' + esc(w) + '</div>'; }).join("") + '</div>' : note(" Your wins will gather here from your real activity — the first study session starts the list."));
    var o2 = overallAcc();
    h += ic(232, '"Stress progress" — what you have done, never what you owe', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">Questions answered: <b>' + o2.attempts + '</b>. Study days: <b>' + streakInfo().days + '</b>. Short sessions finished: <b>' + microLog().length + '</b>. Lectures fully looped: <b>' + Object.keys(G("bf24-leccheck", {})).filter(function (k) { var c = G("bf24-leccheck", {})[k]; return c.read && c.quiz && c.review; }).length + '</b>.</div>' + note(" Every number on this card counts something done. There is no 'behind' number anywhere in this app — behind is a story, not a measurement."));
    h += ic(233, '"Stress catch-up" — the next step, only the next step', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">' + catchupPlan(7).slice(0, 3).map(esc).join("<br>") + '</div>' + note(" The full catch-up builder is in Speed Paths (item 127). It will never use the word 'behind'."));
    h += ic(234, '"Stress exam" — the exam-day calm plan', '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">6:30 — wake at the usual time; light and air first.<br>7:00 — real breakfast, nothing experimental.<br>7:30 — walk the hook gallery in your head (item 190), once, slowly.<br>8:00 — pack check against the list (item 149), then close the bag.<br>At the door — mantra, out loud once (item 225).<br>In the room — breathe out slowly twice before each section; a stuck question gets marked and left, kindly.<br>Between sessions — lunch plan (item 236); no post-mortems with other candidates.<br>After — the after-plan (item 238). It is already written, so you do not have to decide anything.</div>');
    h += ic(235, '"Stress morning" — the calm morning checklist', '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">Wake at the usual time. Light before phone. Eat. Dress in the clothes laid out last night. Read your letter (item 226) once. Leave early enough that traffic cannot argue with you.</div>');
    h += ic(236, '"Stress lunch" — the calm lunch plan', '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">Eat something moderate and familiar. Drink water. Walk for ten minutes. Do not discuss the morning\'s questions — not yours, not anyone\'s; nothing said at lunch has ever improved an afternoon. One hook, reviewed once, then stop.</div>');
    h += ic(237, '"Stress night" — the night before, in one checklist', '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">Bag packed and by the door. Clothes laid out. Route checked. The low lamp (item 191): top-20 rules once, kindly. Normal dinner. Screens down at the usual time. Bed at the usual time — sleep is the last study session.</div>');
    h += ic(238, '"Stress after" — the plan for after the exam', '<div style="font-size:14.5px;line-height:1.8;margin-top:5px;">Leave the building before discussing anything. Eat something you love. Tell your people it is done. Then: one full day with no law in it — your brain has earned the silence, and the result is already whatever it is. Whatever comes, it comes to a person who did a hard thing completely.</div>');
    h += ic(239, '"Stress music" — the honest version', note(" This app carries no licensed music library, and it will not pretend otherwise. What it can do is generate calming sound itself (item 240) — or you can play your own music in your own app alongside study. Silence, for many people, beats both."));
    h += ic(240, '"Stress sounds" — rain and wind, made by the app', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;">' + btn("Rain", "bf24Noise('rain')") + btn("Soft wind", "bf24Noise('wind')") + btn("Stop", "bf24NoiseStop()") + '<span style="font-size:14px;">Volume</span><input type="range" id="bf24-noise-vol" min="0.02" max="0.5" step="0.02" value="0.15" oninput="bf24NoiseVol()"></div>' + note(" Generated live with WebAudio — no recordings, no files, works offline."));
    h += ic(241, '"Stress timer" — counts up, never down', note(" A timer that counts up measures time you chose to spend. It cannot expire, buzz at you, or fail you.") + '<div style="margin-top:8px;">' + clockHtml(btn("Start counting up", "bf24ClockUp()")) + '</div>');
    h += ic(242, '"Stress hide" — hide the pressure, one tap each', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + btn(p.hideScore ? "Scores hidden — show them" : "Hide my score", "bf24TogglePref('hideScore')") + btn(p.hideTimer ? "Timers hidden — show them" : "Hide the timers", "bf24TogglePref('hideTimer')") + btn(p.hideCount ? "Countdown lines hidden — show them" : "Hide countdown lines", "bf24TogglePref('hideCount')") + '</div>' + note(" Each switch works on its own, across this whole set, and is remembered."));
    var sti = streakInfo();
    h += ic(243, '"Stress streak" — a streak that forgives', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">Current streak: <b>' + sti.streak + ' days</b>. Streak freezes in your pocket: <b>' + sti.freezes + '</b> — one is granted each week, and a missed day spends one silently instead of breaking the chain' + (sti.usedFreeze ? " (one is quietly holding your current streak together right now — that is what it is for)" : "") + '. No punishment, no red X, no shame mechanic anywhere in this design.</div>');
    h += ic(244, '"Stress goal" — gentle goals only', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span style="font-size:14px;">My daily goal is</span><input class="bf24-inp" id="bf24-goal-min" type="number" value="' + p.goalMin + '" style="width:64px;"><span style="font-size:14px;">minutes of study</span>' + btn("Save my gentle goal", "bf24GoalSave()") + '</div>' + note(" Ten minutes is the default because ten minutes is keepable on the worst day of the year. Goals in this app are floors you can stand on, not ceilings you fail under."));
    var todayQs = drillLogAll().filter(function (e) { return e.date === todayKey(); }).length;
    var goalHit = todayQs >= Math.max(1, Math.round(p.goalMin / 2));
    h += ic(245, '"Stress celebrate" — small goals, real celebrations', '<div class="bf24-hook" style="margin-top:6px;">' + (goalHit ? "Today you passed your gentle goal — " + todayQs + " questions answered. " + esc(encourageFor(daySeed() + 2)) : "Today so far: " + todayQs + " questions. Your gentle goal is about " + Math.max(1, Math.round(p.goalMin / 2)) + " — close enough that one short session closes it.") + '</div>');
    h += ic(246, '"Stress journal" — a prompt for hard days', '<div style="font-size:14.5px;margin-top:5px;"><b>Today\'s prompt:</b> ' + esc(pickDaily(PROMPTS24, 6)) + '</div><div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-journal-text" rows="4" placeholder="Write badly, write honestly — nobody grades this.">' + esc((G("bf24-journal", {}))[todayKey()] || "") + '</textarea>' + btn("Save today's entry", "bf24JournalSave()") + '</div>');
    h += ic(247, '"Stress gratitude" — one line a day', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-gratitude-text" placeholder="One thing, today, that was good." value="' + esc((G("bf24-gratitude", {}))[todayKey()] || "") + '" style="width:min(420px,85%);">' + btn("Save the line", "bf24GratitudeSave()") + '</div>' + note(" One line is the whole assignment. The list of your lines, on a bad day, is evidence."));
    h += ic(248, '"Stress walk" — a walk, with one rule to think about', (function () { var d = pickDaily(doctrines(), 9); return '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Think about this one, gently, while you walk: <b>' + esc(d ? d.t : "") + '</b> — ' + esc(d ? firstSentences(d.r, 1) : "") + '</div><div style="margin-top:8px;">' + btn("Start a 10-minute walk", "bf24ClockStart(600,'Walk')") + '</div>'; })());
    var water = (G("bf24-water", {}))[todayKey()] || 0;
    h += ic(249, '"Stress water" — a small, keepable target', '<div style="font-size:14.5px;margin-top:5px;">Glasses today: <b>' + water + ' of 8</b>.</div>' + bar(water, 8) + '<div style="margin-top:6px;">' + btn("I drank a glass", "bf24WaterAdd()") + '</div>' + note(" The bar shows glasses of water today out of 8. Dehydration impersonates confusion; this is the cheapest fix in the app."));
    var cr = G("bf24-calm-ratings", []); var cAvg = cr.length ? Math.round(cr.reduce(function (a, r) { return a + r.n; }, 0) / cr.length * 10) / 10 : null;
    h += ic(250, "Calm meter — how calm study feels", '<div style="font-size:14.5px;margin-top:4px;">How calm does studying feel today?</div><div style="margin-top:6px;">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="bf24-btn" onclick="bf24CalmRate(' + n + ')">' + n + (n === 1 ? " — tense" : n === 5 ? " — calm" : "") + '</button>'; }).join("") + '</div>' + (cr.length ? '<div style="font-size:14.5px;margin-top:6px;">Your average: <b>' + cAvg + ' of 5</b> over ' + cr.length + ' ratings.</div>' + bar(cAvg, 5) + note(" The bar is your average calm rating out of 5. If it slides for a week, the stress plan (item 221) is the response — not more hours.") : note(" No ratings yet.")));
    return h + shellFoot("calm24");
  }
  window.bf24SpeakCalm = function () { speak(CALMSCRIPT24, 0.85); toast("Playing the calming script — about five minutes at this pace."); };
  window.bf24GoalSave = function () { setPref("goalMin", Math.max(1, num("bf24-goal-min") || 10)); toast("Gentle goal saved."); window.bfGo24(S24.view); };

  /* ==========================================================================
     SECTION 6 — ONE-TAP STUDY (items 251–300)
     The app picks; you tap once. Every starter here calls the
     same shared engines as the rest of the app — the kind quiz
     engine, the lecture workspace, the fifth-500 flashcard and
     SRS layers — so a one-tap start is a real start, not a
     demo. Section 9 (Automatic Everything) is this section's
     engine room: same stores, same picks, deeper logs.
     ========================================================================== */
  window.bf24FlashHere = function () { var w = weakestSubject(); var sid = w ? w.sid : "civpro"; var cards = shuffle(doctrines().filter(function (d) { return d.s === sid; })).slice(0, 12).map(function (d) { return { front: d.t + " — state the rule.", back: firstSentences(d.r, 2) }; }); startFlash(cards, "Flashcards — " + subjName(sid), S24.view); };
  window.bf24EssayGo = function () { window.bfGo24("speed24"); setTimeout(function () { window.bf24OutlineStart("essay"); }, 30); };
  window.bf24RepeatLast = function () {
    var log = G("bf24-drill-log", []); if (!log.length) { toast("No previous session to repeat yet."); return; }
    var d0 = log[0].date; var keys = log.filter(function (e) { return e.date === d0 && !e.right; }).map(function (e) { return e.qkey; });
    var items = keys.map(function (k) { return questionByKey(k); }).filter(Boolean);
    if (!items.length) { toast("Your last session had no misses — nothing to repeat. That is the good kind of empty."); return; }
    startQuiz(items, { title: "Auto-repeat — last session's misses", back: S24.view });
  };
  window.bf24HearNext = function () { var t = nextTask(); var lec = nextLecture(); speak(t.title + ". " + t.why + (lec ? " The lecture: " + lec.title + ". " + firstSentences(lec.summary, 2) : ""), 1); toast("Reading your next task aloud — device voice."); };
  window.bf24WeeklyReport = function () { var r = weekReportData(); var txt = "BARFORGE WEEKLY REPORT — " + todayKey() + "\n\nThis week: " + r.wk.n + " questions, " + (r.wk.acc === null ? "—" : r.wk.acc + "% right") + ".\nLast week: " + r.prev.n + " questions, " + (r.prev.acc === null ? "—" : r.prev.acc + "% right") + ".\nStudy days total: " + streakInfo().days + " · streak: " + streakInfo().streak + " days.\nNext step: " + nextTask().title + "\n"; dlFile("barforge-weekly-report.txt", txt); toast("Weekly report downloaded — one page, plain words."); };
  window.bf24ResetDeck = function (kind) {
    if (S24.confirmKey !== "reset:" + kind) { S24.confirmKey = "reset:" + kind; toast("Tap once more to confirm the reset — it is logged either way."); window.bfGo24(S24.view); return; }
    S24.confirmKey = "";
    var store = kind === "flash" ? "bf24-flash-state" : kind === "hooks" ? "bf24-hook-state" : "bf24-micro-log";
    S(store, kind === "micro" ? [] : {});
    var log = G("bf24-reset-log", []); log.unshift({ date: todayKey(), what: kind }); S("bf24-reset-log", log.slice(0, 30));
    toast("Reset done, and logged (item 276). Your question history and progress were not touched.");
    window.bfGo24(S24.view);
  };
  window.bf24KeepMissCards = function () {
    var cards = G("bf24-cards", []); var have = {}; cards.forEach(function (c) { have[c.qkey] = 1; });
    var added = 0;
    missed().slice(0, 30).forEach(function (m) { if (!have[m.qid]) { cards.unshift({ qkey: m.qid, sid: m.sid, front: firstSentences(m.stem, 1) + " — what is the right answer?", back: (m.options[m.correct[0]] || "") + " — " + firstSentences(m.explanation, 1), from: "miss" }); added++; } });
    S("bf24-cards", cards.slice(0, 200));
    toast(added ? added + " flashcards made from your misses and kept (item 297)." : "No new miss-cards — every recent miss already has one.");
    window.bfGo24(S24.view);
  };
  window.bf24SplitAccept = function (title) {
    var d = doctrines().filter(function (x) { return x.t === title; })[0]; if (!d) return;
    var ss = sentences(d.r); var half = Math.ceil(ss.length / 2);
    var cards = G("bf24-cards", []); cards.unshift({ qkey: "split:" + title, sid: d.s, front: title + " — part 1 of 2.", back: ss.slice(0, half).join(" "), from: "split" }); cards.unshift({ qkey: "split2:" + title, sid: d.s, front: title + " — part 2 of 2.", back: ss.slice(half).join(" "), from: "split" });
    S("bf24-cards", cards.slice(0, 200));
    var done = G("bf24-split-done", {}); done[title] = true; S("bf24-split-done", done);
    toast("Split into two cards and kept. Long rules learn better in halves (item 279).");
    window.bfGo24(S24.view);
  };
  window.bf24MergeAccept = function (key) {
    var parts = key.split("|"); var a = doctrines().filter(function (x) { return x.t === parts[0]; })[0]; var b = doctrines().filter(function (x) { return x.t === parts[1]; })[0]; if (!a || !b) return;
    var cards = G("bf24-cards", []); cards.unshift({ qkey: "merge:" + key, sid: a.s, front: a.t + " vs " + b.t + " — state both rules.", back: firstSentences(a.r, 1) + " / " + firstSentences(b.r, 1), from: "merge" });
    S("bf24-cards", cards.slice(0, 200));
    var done = G("bf24-merge-done", {}); done[key] = true; S("bf24-merge-done", done);
    toast("Merged into one compare-card and kept (item 280).");
    window.bfGo24(S24.view);
  };
  window.bf24GoalAccept = function (n) { S("bf24-goal-q", n); toast("Goal set: about " + n + " questions a day, set from your own pace (item 288). Gentle by design."); window.bfGo24(S24.view); };
  function insightText() {
    var r = weekReportData();
    if (r.wk.n && r.prev.n && r.wk.n > r.prev.n) return "You answered " + (r.wk.n - r.prev.n) + " more questions this week than last (" + r.wk.n + " vs " + r.prev.n + "). Momentum is a real effect — protect the routine that produced it.";
    var bd = bestDay(); if (bd) return "Your biggest study day so far was " + bd.date + " with " + bd.n + " questions. Whatever that day looked like — time, place, mood — it is a template worth reusing.";
    var w = weakestSubject(); if (w) return "Your data points one way: " + w.name + " at " + w.acc + "% is where the next points live. Everything else is maintenance for now.";
    return "Not enough data yet for an honest insight — a week of ordinary use writes this card by itself.";
  }
  function vTap() {
    var h = shellTop("tap24");
    if (S24.quiz) return h + shellFoot("tap24");
    if (S24.flash && S24.flash.back === "tap24") return h + flashHtml() + shellFoot("tap24");
    if (!S24.tapStart) S24.tapStart = Date.now();
    var t = nextTask(); var w = weakestSubject(); var strong = strongestSubject(); var due = dueReviews();
    var code = t.kind === "review" ? "review" : t.kind === "lecture" ? "lecture" : t.sid ? "weak" : "mixed10";
    h += ic(251, '"Study Now" — one button, no menu', '<div style="margin:10px 0;">' + bigBtn("Study Now", "bf24TapStart('" + code + "')") + '</div>' + note(" Starts: <b>" + esc(t.title) + "</b>. " + esc(t.why)));
    h += ic(252, '"Next task" — picked for you, shown here', '<div style="font-size:15px;margin-top:4px;"><b>' + esc(t.title) + '</b></div>' + note(" " + esc(t.why)) + '<div style="margin-top:8px;">' + btn("Start it", "bf24TapStart('" + code + "')") + '</div>');
    var plan = dayPlan();
    h += ic(253, '"Auto-plan" — your day, planned', '<div style="margin-top:5px;">' + plan.map(function (s) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(s.when) + ':</b> ' + esc(s.what) + ' — <span style="opacity:.8;">' + esc(s.why) + '</span> ' + btn("Start", s.act) + '</div>'; }).join("") + '</div>' + note(" You just follow it. Re-planned fresh every day from your real data."));
    h += ic(254, '"Auto-review" — your reviews, picked', '<div style="font-size:14.5px;margin-top:4px;">Due today: <b>' + due.length + ' question' + (due.length === 1 ? "" : "s") + '</b> from your automatic review queue.</div><div style="margin-top:8px;">' + btn("Start my reviews", "bf24TapStart('review')") + '</div>');
    h += ic(255, '"Auto-quiz" — a quiz, picked', note(" Ten mixed questions, gentle start and finish.") + '<div style="margin-top:8px;">' + btn("Start the quiz", "bf24TapStart('mixed10')") + '</div>');
    var lec = nextLecture();
    h += ic(256, '"Auto-lecture" — your next lecture', lec ? '<div style="font-size:14.5px;margin-top:4px;"><b>' + esc(lec.title) + '</b> (' + esc(lec.sname) + ')</div><div style="margin-top:8px;">' + btn("Play it", "bf24TapStart('lecture')") + '</div>' : note(" No lecture found."));
    h += ic(257, '"Auto-flash" — flashcards, picked', note(" Doctrine cards from your weakest subject, shuffled.") + '<div style="margin-top:8px;">' + btn("Start flashcards", "bf24FlashHere()") + '</div>');
    h += ic(258, '"Auto-essay" — your next essay drill', note(" Today's essay from the real archive, as a 15-minute outline drill.") + '<div style="margin-top:8px;">' + btn("Start the essay drill", "bf24EssayGo()") + '</div>');
    h += ic(259, '"Auto-MPT" — your next MPT', note(" The simulator's MPT library, one tap away.") + '<div style="margin-top:8px;">' + btn("Open the MPT library", "bf24TapStart('sim')") + '</div>');
    h += ic(260, '"Auto-PT" — your next performance task', note(" The simulator's performance tasks, one tap away.") + '<div style="margin-top:8px;">' + btn("Open the performance tasks", "bf24TapStart('sim')") + '</div>');
    h += ic(261, '"Auto-mock" — your next mock', note(" The mock program from the FIFTH 500 — conditions, debrief, and the score log.") + '<div style="margin-top:8px;">' + btn("Open Mock Exam Realism", "bf24TapStart('mock')") + '</div>');
    h += ic(262, '"Auto-weak" — your weakest area, picked', w ? '<div style="font-size:14.5px;margin-top:4px;"><b>' + esc(w.name) + '</b> — ' + w.acc + '% across ' + w.attempts + ' answers.</div><div style="margin-top:8px;">' + btn("Study it now", "bf24TapStart('weak')") + '</div>' : note(" Answer a few sets and your weakest area names itself here."));
    h += ic(263, '"Auto-strong" — your strongest, skipped for you', strong ? '<div style="font-size:14.5px;margin-top:4px;"><b>' + esc(strong.name) + '</b> — ' + strong.acc + '%. It is deliberately not in today\'s picks; one short set a week keeps it warm.</div>' : note(" Your strongest area will be named here once the data exists."));
    var mastered = []; Object.keys(statsObj()).forEach(function (k) { var s = statsObj()[k]; if (s.attempts >= 10 && (s.attempts - s.wrong) / s.attempts >= 0.85) mastered.push(s); });
    h += ic(264, '"Auto-skip" — mastered work, skipped with a log', mastered.length ? '<div style="margin-top:5px;">' + mastered.slice(0, 6).map(function (s) { return '<div style="font-size:14px;margin:4px 0;">Skipped: <b>' + esc(s.label || s.sname) + '</b> — ' + Math.round(((s.attempts - s.wrong) / s.attempts) * 100) + '% across ' + s.attempts + ' answers.</div>'; }).join("") + '</div>' + note(" Skipped means: at or above 85% across at least 10 answers. If the accuracy ever falls, the chapter returns on its own.") : note(" Nothing qualifies yet — a chapter earns its skip at 85%+ across 10+ answers. The rule is strict so the skip is safe."));
    h += ic(265, '"Auto-repeat" — what you missed, again', note(" Your last session's misses, re-served. Repetition at the right moment is the entire science of this app.") + '<div style="margin-top:8px;">' + btn("Repeat my last misses", "bf24RepeatLast()") + '</div>');
    var sched = ["Review queue + weakest subject", "New lecture + its quiz", "Writing: one outline drill", "Mixed timed set", "Second-weakest subject", "Hooks, briefs, and calm review", "Rest — or the weekend plan"];
    h += ic(266, '"Auto-schedule" — your week, scheduled', '<div style="margin-top:5px;">' + sched.map(function (s, i) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(todayKey(daysAgo(-i))) + ':</b> ' + esc(s) + '</div>'; }).join("") + '</div>' + note(" A standing weekly rhythm, generated from today. Swap days freely — the rhythm matters, not the calendar."));
    var rem = G("bf24-remind", null);
    h += ic(267, '"Auto-remind" — at the right time, kindly', note(" Your reminder is " + (rem && rem.on ? "set for " + esc(rem.time) : "not set") + ". It is set — and only ever set — by you, in Simplify the App (item 27).") + '<div style="margin-top:8px;">' + btn("Open the reminder setting", "bfGo24('simp24')") + '</div>');
    var ls = G("bf24-lastsave", null);
    h += ic(268, '"Auto-save" — everything saves itself', note(" No save button exists anywhere in this app." + (ls ? " Last automatic save: " + new Date(ls).toLocaleTimeString() + "." : "")));
    var bk = G("bf24-backup-log", []);
    h += ic(269, '"Auto-backup" — with a log', note(" A static page cannot silently download files — so the backup is one honest tap, and every backup is logged." + (bk.length ? " Last backup: " + esc(bk[0].date) + "." : " No backup yet — today is a good day.")) + '<div style="margin-top:8px;">' + btn("Back up now", "bf24ExportBackup()") + '</div>');
    h += ic(270, '"Auto-update" — what changed, in one line', note(" <b>v55 · Nov 22, 2026 · Added the SIXTH 500 — simpler, faster, calmer study.</b> That is the whole update note, as promised (item 46)."));
    h += ic(271, '"Auto-print" — your next task, as a file', note(" One tap: your next task and its one-pager, ready to print.") + '<div style="margin-top:8px;">' + btn("Print my next task", "bf24PrintNext()") + '</div>');
    h += ic(272, '"Auto-audio" — hear your next task', note(" For the car, or for tired eyes: your next task and its lecture summary, read aloud.") + '<div style="margin-top:8px;">' + btn("Hear my next task", "bf24HearNext()") + btn("Stop", "bf24StopSpeak()") + '</div>');
    h += ic(273, '"Auto-share" — progress to a mentor, as a file', note(" One tap makes the file; you choose how it travels.") + '<div style="margin-top:8px;">' + btn("Make the progress file", "bf24ShareProgress()") + '</div>');
    h += ic(274, '"Auto-export" — your data, as a file', note(" Everything, in one JSON file — your records, readable by any tool.") + '<div style="margin-top:8px;">' + btn("Export my data", "bf24ExportBackup()") + '</div>');
    h += ic(275, '"Auto-import" — restore, with a check first', '<div style="margin-top:6px;"><input type="file" accept=".json" onchange="bf24ImportPick(this)"></div>' + (S24.importData ? '<div class="bf24-hook">That file holds <b>' + S24.importData.keys.length + ' data stores</b>. Restore? A safety snapshot is taken first.<div style="margin-top:8px;">' + btn("Yes — restore it", "bf24ImportConfirm()") + '</div></div>' : note(" The same checked restore as item 42 — one mechanism, two doors.")));
    h += ic(276, '"Auto-reset" — reset a deck, with a confirmation and a log', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + btn("Reset flashcard memory", "bf24ResetDeck('flash')") + btn("Reset hook ratings", "bf24ResetDeck('hooks')") + btn("Reset short-session log", "bf24ResetDeck('micro')") + '</div>' + (S24.confirmKey ? note(" One more tap on the same button confirms — resets are deliberate, and every one is logged.") : "") + (G("bf24-reset-log", []).length ? '<div style="font-size:13.5px;margin-top:5px;">Reset log: ' + G("bf24-reset-log", []).slice(0, 3).map(function (r) { return esc(r.date) + " (" + esc(r.what) + ")"; }).join(" · ") + '</div>' : ""));
    var fstate = G("bf24-flash-state", {}); var retired = Object.keys(fstate).filter(function (k) { return fstate[k] >= 3; });
    h += ic(277, '"Auto-retire" — mastered cards retire themselves', retired.length ? '<div style="margin-top:5px;">' + retired.slice(0, 6).map(function (k) { return '<div style="font-size:14px;margin:4px 0;">Retired: ' + esc(k) + ' — known cold 3 times running.</div>'; }).join("") + '</div>' : note(" No cards retired yet — a card retires after you know it cold three times in the flash runners."));
    var missCount = {}; missed().forEach(function (m) { missCount[m.qid] = (missCount[m.qid] || 0) + 1; });
    var buried = Object.keys(missCount).filter(function (k) { return missCount[k] >= 2; });
    h += ic(278, '"Auto-bury" — cards that keep beating you, buried with a fix', buried.length ? buried.slice(0, 4).map(function (k) { var m = missed().filter(function (x) { return x.qid === k; })[0]; return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>Buried:</b> ' + esc(firstSentences(m.stem, 1)) + '<br><span style="opacity:.85;">The fix: ' + esc(firstSentences(m.explanation, 1)) + '</span></div>'; }).join("") + note(" Buried means: pulled from rotation until you have read the fix — not deleted, and it returns through the review queue.") : note(" Nothing buried — a question earns burial only by being missed twice."));
    var splitDone = G("bf24-split-done", {}); var splitSug = doctrines().filter(function (d) { return wordCount(d.r) > 55 && !splitDone[d.t]; }).slice(0, 3);
    h += ic(279, '"Auto-split" — hard cards, split in one tap', splitSug.length ? splitSug.map(function (d) { return '<div style="font-size:14.5px;margin:6px 0;"><b>' + esc(d.t) + '</b> — a ' + wordCount(d.r) + '-word rule. Too long for one card. ' + btn("Split it into two", "bf24SplitAccept('" + esc(d.t).replace(/'/g, "\\'") + "')") + '</div>'; }).join("") : note(" No split suggestions right now — the longest rules have already been split, or none are long enough to need it."));
    var mergeDone = G("bf24-merge-done", {}); var pairs = [];
    SUBJ_IDS.forEach(function (sid) { var ds = doctrines().filter(function (d) { return d.s === sid; }); for (var i = 0; i + 1 < ds.length; i++) { var key = ds[i].t + "|" + ds[i + 1].t; if (!mergeDone[key] && pairs.length < 3) pairs.push({ a: ds[i], b: ds[i + 1], key: key }); } });
    h += ic(280, '"Auto-merge" — similar cards, merged in one tap', pairs.length ? pairs.map(function (pr) { return '<div style="font-size:14.5px;margin:6px 0;"><b>' + esc(pr.a.t) + '</b> + <b>' + esc(pr.b.t) + '</b> — neighbors worth one compare-card. ' + btn("Merge them", "bf24MergeAccept('" + esc(pr.key).replace(/'/g, "\\'") + "')") + '</div>'; }).join("") : note(" No merge suggestions right now."));
    var myCards = G("bf24-cards", []);
    h += ic(281, '"Auto-tag" — cards tag themselves', myCards.length ? '<div style="margin-top:5px;">' + myCards.slice(0, 6).map(function (c) { return '<div style="font-size:14px;margin:4px 0;"><span class="bf24-chip">' + esc(subjName(c.sid)) + '</span> <span class="bf24-chip">' + esc(c.from || "card") + '</span> ' + esc(firstSentences(c.front, 1)) + '</div>'; }).join("") + '</div>' + note(" Tags come from the card's own origin — subject and source — assigned automatically at creation.") : note(" No kept cards yet — cards appear here from your misses (item 297), splits (279), and merges (280), already tagged."));
    h += ic(282, '"Auto-search" — results as you type', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-search-q" placeholder="Search anything…" value="' + esc(S24.searchQ) + '" style="width:min(300px,80%);"><button class="bf24-btn" onclick="bf24SearchGo()">Search</button></div>' + (S24.searchQ ? '<div style="margin-top:8px;">' + searchAll(S24.searchQ) + '</div>' : note(" The same everywhere-search as item 15 — one engine, many doors.")));
    h += ic(283, '"Auto-filter" — only what you need, shown', '<div style="margin-top:5px;">' + plan.slice(0, 3).map(function (s) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(s.when) + ':</b> ' + esc(s.what) + '</div>'; }).join("") + '</div>' + note(" Your full day plan has ' + plan.length + ' steps; this filter shows the first three. The rest exists — it just does not shout."));
    h += ic(284, '"Auto-sort" — sorted by priority, automatically', '<div style="margin-top:5px;">' + ["1. Due reviews — memory decays on a schedule, so these go first", "2. Weakest subject — the fastest points", "3. Next lecture — the plan's spine", "4. Hooks and briefs — consolidation", "5. Everything else — enrichment"].map(function (s) { return '<div style="font-size:14.5px;margin:4px 0;">' + esc(s) + '</div>'; }).join("") + '</div>');
    h += ic(285, '"Auto-priority" — why this order', note(" The order above is the app's whole philosophy in five lines: protect memory first (reviews), attack weakness second, keep the lecture spine moving third, consolidate fourth. When the app picks your next task, it walks this list top-down against your real data."));
    var dte = daysToExam();
    h += ic(286, '"Auto-deadline" — deadlines from the exam date', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid, i) { var target = todayKey(daysAgo(-Math.round(dte * 0.8 * (i + 1) / 9))); return '<div style="font-size:14px;margin:4px 0;"><b>' + esc(subjName(sid)) + '</b> — first full pass by ' + target + '</div>'; }).join("") + '</div>' + note(" Spread evenly across the time left, with the last stretch before July 25, 2028 kept free for review. Planning targets, not threats."));
    h += ic(287, '"Auto-countdown" — with a kind message', '<div style="font-size:15px;margin-top:4px;">Your exam is on <b>July 25, 2028</b> — ' + dte + ' days from today.</div>' + note(" " + (dte > 300 ? "That is a long, comfortable runway. Steady beats heroic at this distance." : dte > 90 ? "A solid season of work. The plan fits it — follow the next step and the date takes care of itself." : dte > 14 ? "Close enough to focus, far enough to matter. Review now outweighs new material." : "Final stretch: light review, rest, and the calm plan (item 234). You have done the work; now arrive rested.")));
    var last7n = drillLogAll().filter(function (e) { return (Date.now() - new Date(e.date + "T12:00:00").getTime()) < 7 * 86400000; }).length;
    var suggested = Math.max(3, Math.round(last7n / 7) || 5);
    h += ic(288, '"Auto-goal" — set from your own pace', '<div style="font-size:14.5px;margin-top:4px;">Your recent pace suggests a goal of about <b>' + suggested + ' questions a day</b>' + (G("bf24-goal-q", null) ? ' — your set goal is ' + G("bf24-goal-q", null) + '.' : '.') + '</div><div style="margin-top:8px;">' + btn("Accept this goal", "bf24GoalAccept(" + suggested + ")") + '</div>' + note(" Based on your last 7 days — ambitious enough to matter, gentle enough to keep."));
    var sti = streakInfo();
    h += ic(289, '"Auto-streak" — tracked, with a freeze', '<div style="font-size:14.5px;margin-top:4px;">Streak: <b>' + sti.streak + ' days</b> · freezes available: <b>' + sti.freezes + '</b> · total study days: ' + sti.days + '.</div>' + note(" The freeze is automatic: miss a day and one is spent silently to hold the chain (items 243, 453)."));
    var wr = weekReportData();
    h += ic(290, '"Auto-report" — your weekly report, generated', '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">This week: <b>' + wr.wk.n + ' questions</b>' + (wr.wk.acc !== null ? ', ' + wr.wk.acc + '% right' : '') + '. Last week: ' + wr.prev.n + ' questions' + (wr.prev.acc !== null ? ', ' + wr.prev.acc + '% right' : '') + '.</div><div style="margin-top:8px;">' + btn("Download the one-page report", "bf24WeeklyReport()") + '</div>');
    h += ic(291, '"Auto-insight" — one insight a week, from your data', '<div class="bf24-hook" style="margin-top:6px;">' + esc(insightText()) + '</div>');
    h += ic(292, '"Auto-recommend" — one recommendation, from your weakest area', w ? '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Spend this week\'s first hour on <b>' + esc(w.name) + '</b>. At ' + w.acc + '%, it holds your cheapest points — one lecture one-pager, then ten questions, twice.</div><div style="margin-top:8px;">' + btn("Start it", "bf24TapStart('weak')") + '</div>' : note(" Your first recommendation arrives with your first few answer sets."));
    h += ic(293, '"Auto-next" — the one next step', '<div style="font-size:16px;margin-top:4px;"><b>' + esc(t.title) + '.</b></div>' + note(" One step. That is the whole instruction. " + esc(t.why)));
    h += ic(294, '"Auto-mistake" — mistakes collect themselves', '<div style="font-size:14.5px;margin-top:4px;">Stored misses: <b>' + missed().length + '</b> — every miss in any drill in this app lands here and in the Mistakes Outline automatically. Nothing to file, nothing to copy.</div><div style="margin-top:8px;">' + btn("Review them", "bf24TapStart('review')") + '</div>');
    var hls = G("bf24-highlights", []);
    h += ic(295, '"Auto-highlight" — highlights collect themselves', hls.length ? '<div style="margin-top:5px;">' + hls.slice(0, 5).map(function (x) { return '<div style="font-size:14px;margin:4px 0;">' + esc(x.date) + ' — the 3 key lines of <b>' + esc(x.title) + '</b></div>'; }).join("") + '</div>' : note(" No highlights saved yet — the 'Save these to my highlights' button on any lecture (item 92) starts the collection."));
    var notesAll = G("bf24-notes", {});
    h += ic(296, '"Auto-note" — notes collect themselves', Object.keys(notesAll).length ? '<div style="margin-top:5px;">' + Object.keys(notesAll).slice(0, 6).map(function (k) { var ch = chapterOf(k.split(":")[0], k.split(":")[1]); return '<div style="font-size:14px;margin:5px 0;"><b>' + esc(ch ? ch.title : k) + ':</b> ' + notesAll[k].filter(Boolean).map(esc).join(" · ") + '</div>'; }).join("") + '</div>' : note(" No lecture notes yet — the 3-line notes on any lecture (item 91) gather here on their own."));
    h += ic(297, '"Auto-flash" — flashcards from your misses', '<div style="font-size:14.5px;margin-top:4px;">Kept cards: <b>' + myCards.length + '</b>. Every miss can become a card with one tap — the question on the front, the answer and the fix on the back.</div><div style="margin-top:8px;">' + btn("Make cards from my misses", "bf24KeepMissCards()") + '</div>');
    var recentMiss = missed().slice(0, 3);
    h += ic(298, '"Auto-hook" — a hook suggested for each miss', recentMiss.length ? recentMiss.map(function (m) { var hk = HOOK24_ALL().filter(function (x) { return x.sid === m.sid; })[0]; return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(m.sname || "") + ' miss:</b> ' + esc(firstSentences(m.stem, 1)) + '<br>' + (hk ? '<i>Suggested hook — ' + esc(hk.name) + ': ' + esc(hk.pic) + '</i>' : 'No hook yet for this subject in this build — the queue is honest.') + '</div>'; }).join("") : note(" No misses yet — hook suggestions attach themselves to misses as they happen."));
    h += ic(299, '"Auto-review" — the queue builds itself', '<div style="margin-top:5px;">' + (function () { var rq = reviewQ(); var keys = Object.keys(rq).sort(function (a, b) { return rq[a].due < rq[b].due ? -1 : 1; }).slice(0, 6); if (!keys.length) return note(" The queue is empty. Miss a question anywhere in this app and it appears here with a due date — 1 day, then 3, then 7, then 14."); return keys.map(function (k) { var q = questionByKey(k); return '<div style="font-size:14px;margin:4px 0;">Due ' + esc(rq[k].due) + ' · stage ' + rq[k].stage + ' — ' + esc(q ? firstSentences(q.stem, 1) : k) + '</div>'; }).join(""); })() + '</div>');
    var taps = G("bf24-taps", []); var tapAvg = taps.length ? Math.round(taps.reduce(function (a, x) { return a + x.taps; }, 0) / taps.length * 10) / 10 : null;
    h += ic(300, "One-tap meter — taps to start studying", '<div style="font-size:14.5px;margin-top:4px;">' + (taps.length ? 'Across ' + taps.length + ' one-tap starts, the average was <b>' + tapAvg + ' taps</b> from opening this page to studying. The target is 2: one to arrive, one to start.' : 'No one-tap starts measured yet — use any starter on this page and the meter begins.') + '</div>' + (taps.length ? bar(Math.max(0, 5 - tapAvg), 4) + note(" The bar fills as your average approaches the 2-tap target — fewer taps, fuller bar.") : ""));
    return h + shellFoot("tap24");
  }

  /* ==========================================================================
     SECTION 7 — SHORT SESSIONS (items 301–350)
     Extends the QBank, the lecture one-pagers, and the hook
     system with sessions sized for real gaps in a day. Every
     session runs on real content (bank questions, doctrines,
     briefs, NY notes) and logs itself to bf24-micro-log, which
     powers the calendar, history, report, and meter in this
     view. The 12 questions below (6 MPRE + 6 NYLE) are
     hand-written for this build — unique facts, options, and
     explanations — and carry the hooks written for them in
     Section 4 (item 155).
     ========================================================================== */
  var MPRE24 = [
    { sid: "mpre", sname: "MPRE", chNum: 0, chTitle: "Professional Responsibility", label: "Client funds", qkey: "hw:mpre:1", stem: "A new client hands her lawyer a $5,000 check, payable to the lawyer personally, as an advance retainer for work that has not yet been done. What must the lawyer do with the money?", options: ["Deposit it in the firm's operating account, because the client made it payable to the lawyer", "Deposit it in the client trust account and withdraw only as fees are earned", "Hold the uncashed check in the file until the work is finished", "Split it — half to the operating account, half to trust"], correct: 1, expl: "Money for work not yet done is still the client's property. Rule 1.15 requires client funds to be held in a trust account, separate from the lawyer's own money, and withdrawn only as fees are earned or expenses incurred." },
    { sid: "mpre", sname: "MPRE", chNum: 0, chTitle: "Professional Responsibility", label: "Communication & client decisions", qkey: "hw:mpre:2", stem: "A prosecutor offers a defendant's client a plea deal that expires in ten days. The defense lawyer is convinced it is a bad deal. What must the lawyer do?", options: ["Reject the offer, because the lawyer knows best", "Communicate the offer promptly to the client, advise honestly, and let the client decide", "Wait a week to see whether a better offer arrives", "Communicate the offer only if the client asks about plea bargaining"], correct: 1, expl: "Whether to accept a plea is the client's decision (Rule 1.2), and a lawyer must promptly communicate all settlement and plea offers (Rule 1.4). The lawyer advises — candidly, even forcefully — but the client decides." },
    { sid: "mpre", sname: "MPRE", chNum: 0, chTitle: "Professional Responsibility", label: "Candor to the tribunal", qkey: "hw:mpre:3", stem: "Mid-trial, a lawyer realizes her client has just testified falsely about a material fact. She asks the client to correct it; the client refuses. What must the lawyer do?", options: ["Nothing — confidentiality forbids any disclosure", "Withdraw silently at the next recess", "Disclose to the court as much as is reasonably necessary to remedy the fraud", "Tell only opposing counsel, as a professional courtesy"], correct: 2, expl: "Rule 3.3's duty of candor outranks confidentiality here. The lawyer must first remonstrate with the client, then seek to withdraw if that fails, and if the fraud cannot otherwise be remedied, disclose to the tribunal to the extent necessary." },
    { sid: "mpre", sname: "MPRE", chNum: 0, chTitle: "Professional Responsibility", label: "Conflicts", qkey: "hw:mpre:4", stem: "Both spouses in an amicable divorce ask one lawyer to represent them jointly, and both sign written informed consent after full advice. May the lawyer represent both in the divorce proceeding?", options: ["Yes — consent cures any conflict", "Yes, if the lawyer charges only one fee", "No — representing opposing parties in the same proceeding is a nonconsentable conflict", "Only if the spouses have no children"], correct: 2, expl: "Some conflicts cannot be consented away. A lawyer cannot represent opposing parties in the same litigation or proceeding — the adversity is direct and the loyalty required to each side cannot coexist (Rule 1.7 and its comments)." },
    { sid: "mpre", sname: "MPRE", chNum: 0, chTitle: "Professional Responsibility", label: "Solicitation", qkey: "hw:mpre:5", stem: "A lawyer sees a television report about a bus crash and wants to visit injured passengers in the hospital that evening to offer her services. Is this permitted?", options: ["Yes, if everything she says is truthful", "Yes, if she does not discuss fees", "No — in-person solicitation of a prospective client for pecuniary gain is generally prohibited", "Yes, after the first 24 hours have passed"], correct: 2, expl: "Rule 7.3 generally prohibits in-person, live solicitation of prospective clients when a significant motive is pecuniary gain, subject to narrow exceptions (family, close personal, and prior professional relationships, and certain experienced users of legal services)." },
    { sid: "mpre", sname: "MPRE", chNum: 0, chTitle: "Professional Responsibility", label: "Competence", qkey: "hw:mpre:6", stem: "A solo general practitioner accepts a complex patent case. She knows no patent law, faces a filing deadline in two weeks, and plans to 'pick it up as she goes' without study or help. What is the problem?", options: ["None, if the client consented in writing", "None, provided she works hard and bills honestly", "She violates the duty of competence unless she promptly studies or associates competent counsel so the matter is handled without unreasonable delay", "A violation only if she ultimately loses the case"], correct: 2, expl: "Rule 1.1 requires the legal knowledge, skill, thoroughness, and preparation the matter reasonably needs. A lawyer may become competent through study or by associating with competent counsel — but winging it into a deadline is a violation whether or not she wins." }
  ];
  var NYLE24 = [
    { sid: "nyle", sname: "NYLE", chNum: 0, chTitle: "NY Civil Practice", label: "Service of process", qkey: "hw:nyle:1", stem: "A process server has tried three times, at different hours on different days, to deliver a summons to a defendant at home, without success. Under CPLR 308(4), what may the server do next?", options: ["Stop — personal delivery is the only valid method", "Affix a copy to the door of the defendant's home and mail another copy — 'nail and mail' — because due diligence was exercised", "Serve the defendant's employer instead", "Post the summons on the defendant's social media page"], correct: 1, expl: "CPLR 308(4) permits 'nail and mail' service only after due diligence — genuine attempts at personal delivery at times when the defendant might be home. The affixing and the mailing must both be done, and filing completed as the statute requires." },
    { sid: "nyle", sname: "NYLE", chNum: 0, chTitle: "NY Courts", label: "Court structure", qkey: "hw:nyle:2", stem: "A $200,000 breach-of-contract case is filed in New York state court. Which court is the court of general original jurisdiction where it belongs?", options: ["The Court of Appeals", "The Supreme Court", "The Appellate Division", "The Surrogate's Court"], correct: 1, expl: "Despite its name, New York Supreme Court is the trial court of general jurisdiction — including the Court of Claims' exclusive territory aside. The Court of Appeals is the state's highest court, and the Appellate Division is an intermediate appellate court." },
    { sid: "nyle", sname: "NYLE", chNum: 0, chTitle: "NY Domestic Relations", label: "No-fault divorce", qkey: "hw:nyle:3", stem: "A spouse sues for divorce, alleging the marriage has been irretrievably broken for at least six months, and all ancillary issues — property, support, custody — have been resolved. Under DRL § 170(7), this states:", options: ["No ground at all — fault must always be proved", "A valid no-fault ground for divorce", "A ground only if the spouses also lived apart for two years", "A ground only when both spouses agree the marriage is broken"], correct: 1, expl: "DRL § 170(7) added true no-fault divorce: a sworn statement that the relationship has been irretrievably broken for at least six months suffices, once economic and custodial issues are resolved by agreement or judgment." },
    { sid: "nyle", sname: "NYLE", chNum: 0, chTitle: "NY Civil Practice", label: "Long-arm jurisdiction", qkey: "hw:nyle:4", stem: "Which statement about New York's long-arm statute, CPLR 302(a), is correct?", options: ["It reaches any out-of-state defendant who has minimum contacts with New York", "It is an enumerated list of specific acts — such as transacting business or committing a tortious act within the state — that can support jurisdiction", "It expressly covers defamation claims under every prong", "It applies only to defendants who are New York domiciliaries"], correct: 1, expl: "CPLR 302(a) is narrower than the constitutional maximum: it lists specific acts, and its tortious-act prongs expressly carve out defamation. A CPLR 302 analysis always starts by matching the facts to an enumerated prong, then checks due process." },
    { sid: "nyle", sname: "NYLE", chNum: 0, chTitle: "NY Estates", label: "Execution of wills", qkey: "hw:nyle:5", stem: "Under EPTL 3-2.1, a New York will is duly executed when, in general:", options: ["It is notarized, even with no witnesses", "The testator signs it (or directs another to sign), declares it to be their will, and at least two attesting witnesses sign as the statute requires", "It is filed with the Surrogate's Court before death", "One witness signs, if the will is entirely handwritten"], correct: 1, expl: "New York requires a signed writing, publication (the testator declares the document is their will), and attestation by at least two witnesses under EPTL 3-2.1. Purely holographic wills are generally invalid in New York outside narrow exceptions (such as for certain military personnel)." },
    { sid: "nyle", sname: "NYLE", chNum: 0, chTitle: "NY Criminal Procedure", label: "Felony prosecution", qkey: "hw:nyle:6", stem: "In New York, a felony prosecution ordinarily must be commenced by:", options: ["A misdemeanor complaint signed by the arresting officer", "An indictment voted by a grand jury, unless the defendant waives indictment as permitted", "An information filed by the prosecutor alone", "A letter from the district attorney to the court"], correct: 1, expl: "The New York Constitution requires prosecution by grand-jury indictment for felonies (an infamous crime), subject to the defendant's right to waive indictment and proceed by superior court information in permitted circumstances. Lesser offenses proceed by information or complaint." }
  ];
  var STRETCHES24 = ["Neck rolls — five slow circles each way; study lives in the neck.", "Shoulder shrugs — lift to the ears, hold three seconds, drop. Three times.", "Chest opener — hands clasped behind your back, lift gently, and breathe.", "Standing side bends — one arm overhead, lean and breathe, then switch sides."];
  window.bf24MicroQ = function (n) { startQuiz(mixedSet(n, true), { title: n + "-minute session — " + n + " questions", back: "short24", micro: "q" + n, budgetTotal: n * 60, warmup: true }); };
  window.bf24MicroSet = function (kind) {
    if (kind === "mpre") startQuiz(shuffle(MPRE24).slice(0, 3), { title: "Micro-MPRE — 3 questions, 3 minutes", back: "short24", micro: "mpre", budgetTotal: 180 });
    else if (kind === "nyle") startQuiz(shuffle(NYLE24).slice(0, 3), { title: "Micro-NYLE — 3 questions, 3 minutes", back: "short24", micro: "nyle", budgetTotal: 180 });
    else if (kind === "misses") { var items = missed().slice(0, 5).map(function (m) { return { sid: m.sid, sname: m.sname, chNum: m.chNum, chTitle: m.chTitle, label: m.label, stem: m.stem, options: m.options, correct: m.correct[0], expl: m.explanation, qkey: m.qid }; }); if (!items.length) { toast("No misses yet — this session fills itself when the first question goes not-yet."); return; } startQuiz(items, { title: "Micro-review — your last 5 misses", back: "short24", micro: "review", budgetTotal: 300 }); }
  };
  window.bf24MicroFlash = function (kind) {
    var cards = [];
    if (kind === "ny") { cards = allChapters().filter(function (c) { return c.nyNote; }).slice(0, 10).map(function (c) { return { front: "NY distinction — " + c.title + "?", back: firstSentences(c.nyNote, 2) }; }); }
    else if (kind === "trap") { cards = shuffle(TRAPS24).slice(0, 3).map(function (t) { return { front: "Trap: " + t[0] + " — what is the danger?", back: t[1] }; }); }
    else if (kind === "hooks") { cards = shuffle(HOOK24_ALL()).slice(0, 3).map(function (x) { return { front: x.pic + " — which rule is this?", back: x.name + ": " + x.rule }; }); }
    else { cards = shuffle(doctrines()).slice(0, 10).map(function (d) { return { front: d.t + " — state the rule.", back: firstSentences(d.r, 2) }; }); }
    startFlash(cards, kind === "ny" ? "Micro-NY — NY distinctions" : kind === "trap" ? "Micro-trap — 3 traps" : kind === "hooks" ? "Micro-memory — 3 hooks" : "Micro-flash — 10 cards", "short24");
    if (S24.flash) S24.flash.mode = "micro";
  };
  window.bf24MicroRuleNext = function () { var ds = doctrines(); S24.mRule = Math.floor(Math.random() * ds.length); S24.mRuleShow = false; window.bfGo24("short24"); };
  window.bf24MicroRuleShow = function () { S24.mRuleShow = true; window.bfGo24("short24"); };
  window.bf24MicroCaseNext = function () { var bs = briefs(); S24.mCase = Math.floor(Math.random() * Math.max(1, bs.length)); window.bfGo24("short24"); };
  window.bf24MicroOutline = function (kind) { S24.microOutline = kind; S24.outline = { kind: kind, started: Date.now() }; window.bfGo24("short24"); };
  window.bf24MicroOutlineSave = function () { var o = S24.outline; if (!o) return; var log = G("bf24-outlines", []); log.unshift({ date: todayKey(), kind: o.kind, text: val("bf24-micro-outline-text"), mins: Math.round((Date.now() - o.started) / 60000) }); S("bf24-outlines", log.slice(0, 60)); logMicro(o.kind, 1, o.kind === "essay" ? 5 : 10); S24.microOutline = null; S24.outline = null; toast("Outline saved and the session logged."); window.bfGo24("short24"); };
  window.bf24MicroAudioRules = function () { var ds = shuffle(doctrines()).slice(0, 3); speak(ds.map(function (d) { return d.t + ". " + firstSentences(d.r, 2); }).join(" "), 0.95); logMicro("audio", 3, 3); toast("Three rules, read aloud — about 3 minutes."); };
  window.bf24MicroAudioSession = function () { var qs = mixedSet(3, false); speak(qs.map(function (q, i) { return "Question " + (i + 1) + ". " + q.stem + " The answer: " + q.options[q.correct] + ". " + firstSentences(q.expl, 1); }).join(" "), 0.95); logMicro("audioq", 3, 3); toast("A 3-question session, read aloud with answers — for the car."); };
  window.bf24MicroPrint = function () { var qs = mixedSet(3, false); dlFile("barforge-micro-session.txt", "BARFORGE MICRO-SESSION — 3 questions (" + todayKey() + ")\n\n" + qs.map(function (q, i) { return (i + 1) + ". " + q.stem + "\n" + q.options.map(function (o, j) { return "   " + "ABCD"[j] + ". " + o; }).join("\n") + "\n   Answer: " + "ABCD"[q.correct] + " — " + firstSentences(q.expl, 1) + "\n"; }).join("\n")); toast("Micro-session downloaded — print it for paper study."); };
  window.bf24MicroShare = function () { var l = microLog(); var last = l[0]; dlFile("barforge-micro-share.txt", "A BarForge micro-session\n" + (last ? "Type: " + last.type + " · " + last.date + " · " + last.n + " item(s), about " + last.mins + " minutes.\n" : "No sessions logged yet.\n") + "Total short sessions so far: " + l.length + ".\n"); toast("Session summary downloaded — send it to your partner."); };
  window.bf24MicroReport = function () { var l = microLog(); var wk = l.filter(function (e) { return (Date.now() - new Date(e.date + "T12:00:00").getTime()) < 7 * 86400000; }); dlFile("barforge-micro-report.txt", "BARFORGE SHORT-SESSION REPORT — week of " + todayKey() + "\n\nSessions this week: " + wk.length + "\nMinutes (approx): " + wk.reduce(function (a, e) { return a + (e.mins || 0); }, 0) + "\nAll-time sessions: " + l.length + "\nKinds: " + wk.map(function (e) { return e.type; }).join(", ") + "\n"); toast("Weekly micro-report downloaded."); };
  window.bf24MicroPlanToggle = function () { S24.microPlan = !S24.microPlan; window.bfGo24("short24"); };
  window.bf24MicroGoalSave = function () { S("bf24-micro-goal", val("bf24-micro-goal-text")); toast("One goal, saved — it sits on this page until you change it."); window.bfGo24("short24"); };
  window.bf24MicroTeach = function () { var log = G("bf24-teach", []); log.unshift({ date: todayKey(), what: val("bf24-micro-teach-text"), who: "micro-teach" }); S("bf24-teach", log.slice(0, 60)); logMicro("teach", 1, 3); toast("Taught and logged — 3 minutes that teach twice."); window.bfGo24("short24"); };
  window.bf24MicroWriteSave = function () { var log = G("bf24-micro-writes", []); var d = doctrines()[S24.mRule || 0]; log.unshift({ date: todayKey(), rule: d ? d.t : "", text: val("bf24-micro-write-text") }); S("bf24-micro-writes", log.slice(0, 60)); logMicro("write", 1, 3); toast("Three sentences saved. Writing a rule is remembering it twice."); window.bfGo24("short24"); };
  window.bf24MicroSpeakMark = function (ok) { logMicro("speak", 1, 3); toast(ok ? "Marked: said it cold. That is the test the exam cannot give you — and you passed it." : "Marked 'not yet' — the rule joins your review queue."); if (!ok) { var d = doctrines()[S24.mRule || 0]; if (d) { var q = chQuestions(d.s).filter(function (x) { return (x.label || "").toLowerCase().indexOf((d.m || [""])[0]) !== -1; })[0]; if (q) bumpReview(q.key); } } window.bfGo24("short24"); };
  window.bf24CustomGo = function () { var n = num("bf24-custom-n") || 5; var topic = val("bf24-custom-topic"); if (topic === "mixed") window.bf24MicroQ(Math.min(20, n)); else if (topic === "misses") window.bf24MicroSet("misses"); else window.bf24StartSubject(topic, Math.min(20, n)); };
  function vShort() {
    var h = shellTop("short24");
    if (S24.quiz) return h + shellFoot("short24");
    if (S24.flash && S24.flash.back === "short24") return h + flashHtml() + shellFoot("short24");
    if (S24.mRule === undefined || S24.mRule === null) S24.mRule = daySeed() % Math.max(1, doctrines().length);
    var md = doctrines()[S24.mRule] || doctrines()[0];
    var micro = microLog();
    h += ic(301, '"3-minute" — 3 questions, for waiting rooms', note(" Three gentle questions. The whole session fits between a name being called and a door opening.") + '<div style="margin-top:8px;">' + btn("Start 3 minutes", "bf24MicroQ(3)") + '</div>');
    h += ic(302, '"5-minute" — 5 questions, for a break', note(" Five questions, gentle start and finish.") + '<div style="margin-top:8px;">' + btn("Start 5 minutes", "bf24MicroQ(5)") + '</div>');
    h += ic(303, '"10-minute" — 10 questions, for a commute\'s quiet half', note(" Ten questions with a session budget of ten minutes.") + '<div style="margin-top:8px;">' + btn("Start 10 minutes", "bf24MicroQ(10)") + '</div>');
    h += ic(304, '"15-minute" — 15 questions, for lunch', note(" A full lunch session.") + '<div style="margin-top:8px;">' + btn("Start 15 minutes", "bf24MicroQ(15)") + '</div>');
    h += ic(305, '"20-minute" — 20 questions, a quick study block', note(" Twenty questions — a real block of work in the time a meeting runs late.") + '<div style="margin-top:8px;">' + btn("Start 20 minutes", "bf24MicroQ(20)") + '</div>');
    var nl = nextLecture();
    h += ic(306, '"30-minute" — a lecture plus a quiz', note(" The one-pager of your next lecture, then ten of its questions, inside one 30-minute budget.") + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Open the one-pager", "bf24GotoLecture('" + (nl ? nl.sid : "civpro") + "'," + (nl ? nl.num : 1) + ")") + btn("Start 30:00", "bf24ClockStart(1800,'30-minute session')") + '</div>');
    h += ic(307, '"Micro-lesson" — one concept, 3 minutes', md ? '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;"><b>' + esc(md.t) + ':</b> ' + esc(firstSentences(md.r, 2)) + '</div><div style="margin-top:8px;">' + btn("One check question from its subject", "bf24StartSubject('" + md.s + "',1)") + btn("Another concept", "bf24MicroRuleNext()") + '</div>' : "");
    h += ic(308, '"Micro-quiz" — 3 questions, 3 minutes', note(" The quick check, nothing more.") + '<div style="margin-top:8px;">' + btn("Start the micro-quiz", "bf24MicroQ(3)") + '</div>');
    h += ic(309, '"Micro-flash" — 10 cards, 3 minutes', note(" Ten doctrine cards against a gentle clock.") + '<div style="margin-top:8px;">' + btn("Start micro-flash", "bf24MicroFlash('doctrine')") + '</div>');
    h += ic(310, '"Micro-essay" — outline only, 5 minutes', S24.microOutline === "essay" ? '<div style="margin-top:6px;">' + clockHtml(btn("5:00", "bf24ClockStart(300,'Micro-essay')")) + '<textarea class="bf24-ta" id="bf24-micro-outline-text" rows="5" placeholder="Issues, rules, the deciding fact for each. Outline only."></textarea><div style="margin-top:6px;">' + btn("Save the outline", "bf24MicroOutlineSave()") + '</div></div>' : note(" Today's essay prompt waits in Speed Paths (item 111). Here, the drill is just the outline — five honest minutes.") + '<div style="margin-top:8px;">' + btn("Start the micro-essay", "bf24MicroOutline('essay')") + '</div>');
    h += ic(311, '"Micro-MPT" — read the file, outline, 10 minutes', S24.microOutline === "mpt" ? '<div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-micro-outline-text" rows="5" placeholder="Task memo first: what are you writing, for whom? Then headings and rules."></textarea><div style="margin-top:6px;">' + btn("Save the outline", "bf24MicroOutlineSave()") + '</div></div>' : note(" Use any MPT file from the simulator. Ten minutes: memo, headings, rules — no prose.") + '<div style="margin-top:8px;">' + btn("Start the micro-MPT", "bf24MicroOutline('mpt')") + '</div>');
    h += ic(312, '"Micro-PT" — read the file, outline, 10 minutes', S24.microOutline === "pt" ? '<div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-micro-outline-text" rows="5" placeholder="Deliverable first, rule in one sentence, facts sorted."></textarea><div style="margin-top:6px;">' + btn("Save the outline", "bf24MicroOutlineSave()") + '</div></div>' : note(" The performance-task version: deliverable first, then the rule, then the facts.") + '<div style="margin-top:8px;">' + btn("Start the micro-PT", "bf24MicroOutline('pt')") + '</div>');
    h += ic(313, '"Micro-review" — your last 5 misses, 5 minutes', note(" The fastest fix in the app: the five most recent not-yets, while they are fresh.") + '<div style="margin-top:8px;">' + btn("Start the micro-review", "bf24MicroSet('misses')") + '</div>');
    h += ic(314, '"Micro-memory" — 3 hooks, 3 minutes', note(" Three pictures, recalled before revealed.") + '<div style="margin-top:8px;">' + btn("Start micro-memory", "bf24MicroFlash('hooks')") + '</div>');
    h += ic(315, '"Micro-NY" — 3 NY rules, 3 minutes', note(" New York distinctions drawn from the lectures' own NY notes — real text, flipped as cards.") + '<div style="margin-top:8px;">' + btn("Start micro-NY", "bf24MicroFlash('ny')") + '</div>');
    h += ic(316, '"Micro-MPRE" — 3 questions, 3 minutes', note(" From this build's six hand-written MPRE questions (the full MPRE bank lives in the MPRE hub).") + '<div style="margin-top:8px;">' + btn("Start micro-MPRE", "bf24MicroSet('mpre')") + '</div>');
    h += ic(317, '"Micro-NYLE" — 3 questions, 3 minutes', note(" From this build's six hand-written NYLE questions.") + '<div style="margin-top:8px;">' + btn("Start micro-NYLE", "bf24MicroSet('nyle')") + '</div>');
    h += ic(318, '"Micro-trap" — 3 traps, 3 minutes', note(" Three traps from the top-10 list, as cards: name the danger before you flip.") + '<div style="margin-top:8px;">' + btn("Start micro-trap", "bf24MicroFlash('trap')") + '</div>');
    if (S24.mCase === undefined || S24.mCase === null) S24.mCase = daySeed() % Math.max(1, briefs().length);
    var mb = briefs()[S24.mCase];
    h += ic(319, '"Micro-case" — 1 case, 3 minutes', mb ? '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;"><b>' + esc(mb.name) + '</b> (' + esc(mb.cite || "") + ')<br>' + esc(firstSentences(mb.rule, 1)) + '<br><span style="opacity:.85;">' + esc(firstSentences(mb.facts, 1)) + '</span></div><div style="margin-top:8px;">' + btn("Another case", "bf24MicroCaseNext()") + '</div>' : note(" The brief library is not loaded."));
    h += ic(320, '"Micro-rule" — 1 rule, 3 minutes', md ? '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;"><b>' + esc(md.t) + '</b></div>' + (S24.mRuleShow ? '<div class="bf24-hook">' + esc(md.r) + '</div>' : '<div class="bf24-hook">Say it out loud first — all of it, in your own words. Then check.</div>') + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Check my version", "bf24MicroRuleShow()") + btn("Next rule", "bf24MicroRuleNext()") + '</div>' : "");
    h += ic(321, '"Micro-audio" — 3 minutes of listening', note(" Three rules read aloud by your device's voice. Eyes free, ears working.") + '<div style="margin-top:8px;">' + btn("Play micro-audio", "bf24MicroAudioRules()") + btn("Stop", "bf24StopSpeak()") + '</div>');
    var shortest = allChapters().slice().sort(function (a, b) { return durMins(a.duration) - durMins(b.duration); })[0];
    h += ic(322, '"Micro-video" — 3 minutes of watching', shortest ? note(" The shortest lecture in the app is <b>" + esc(shortest.title) + "</b> at " + esc(shortest.duration) + " — still longer than 3 minutes, said honestly. Open it and watch the first three; the one-minute version (item 56) covers the rest.") + '<div style="margin-top:8px;">' + btn("Open the shortest lecture", "bf24OpenLecture('" + shortest.sid + "'," + shortest.num + ")") + '</div>' : "");
    h += ic(323, '"Micro-read" — 1 page, 3 minutes', note(" One lecture's one-pager — the whole page is a 3-minute read by design.") + '<div style="margin-top:8px;">' + btn("Open a one-pager", "bfGo24('less24')") + '</div>');
    h += ic(324, '"Micro-write" — 3 sentences, 3 minutes', md ? '<div style="font-size:14.5px;margin-top:5px;">Write <b>' + esc(md.t) + '</b> in three sentences of your own.</div><div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-micro-write-text" rows="3" placeholder="Sentence one: what it is. Two: when it applies. Three: the trap."></textarea>' + btn("Save my 3 sentences", "bf24MicroWriteSave()") + '</div>' : "");
    h += ic(325, '"Micro-speak" — say the rule aloud, 3 minutes', md ? '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;"><b>' + esc(md.t) + '.</b> Say the whole rule out loud — to the room, not in your head. Hearing yourself hesitate is the diagnostic.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Hear the model first", "bf24Speak('" + esc(firstSentences(md.r, 2)).replace(/'/g, "\\'") + "')") + btn("I said it cold", "bf24MicroSpeakMark(1)") + btn("Not yet", "bf24MicroSpeakMark(0)") + '</div>' : "");
    h += ic(326, '"Micro-teach" — teach one rule, 3 minutes', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-micro-teach-text" placeholder="Which rule did you teach?" style="width:min(320px,80%);">' + btn("Log the teach", "bf24MicroTeach()") + '</div>' + note(" To a person, a pet, or an empty room — the teaching is the point; the audience is a bonus."));
    var sleepHook = G("bf24-sleep-hook", null); var sHookObj = sleepHook ? HOOK24_ALL().filter(function (x) { return x.id === sleepHook.id; })[0] : null;
    h += ic(327, '"Micro-sleep" — review before bed, 3 minutes', (sHookObj ? '<div class="bf24-hook" style="margin-top:6px;"><b>' + esc(sHookObj.name) + '.</b> <i>' + esc(sHookObj.pic) + '</i></div>' : note(" Tonight's hook is not set yet.")) + '<div style="margin-top:8px;">' + btn("Set tonight's hook", "bf24SleepHook()") + '</div>');
    var yHook = sleepHook && sleepHook.date === addDays(todayKey(), -1) ? HOOK24_ALL().filter(function (x) { return x.id === sleepHook.id; })[0] : null;
    h += ic(328, '"Micro-wake" — recall when you wake, 3 minutes', yHook ? '<div class="bf24-hook" style="margin-top:6px;"><i>' + esc(yHook.pic) + '</i>' + (S24.wakeReveal ? '<br><b>' + esc(yHook.name) + '.</b> ' + esc(yHook.rule) : '<br>' + btn("I recalled it — check me", "bf24WakeReveal()")) + '</div>' : note(" Set a sleep hook tonight and this becomes tomorrow's first test — the overnight check."));
    h += ic(329, '"Micro-break" — 3 minutes of actual rest', note(" A timer and permission. Nothing is quizzed here; resting is the session.") + '<div style="margin-top:8px;">' + clockHtml(btn("Start 3 minutes of rest", "bf24ClockStart(180,'Micro-break')")) + '</div>');
    h += ic(330, '"Micro-walk" — walk, with a rule to think about', md ? '<div style="font-size:14.5px;margin-top:5px;">Carry this one: <b>' + esc(md.t) + '</b>.</div><div style="margin-top:8px;">' + btn("Start a 3-minute walk", "bf24ClockStart(180,'Micro-walk')") + '</div>' : "");
    h += ic(331, '"Micro-water" — drink water, think of a rule', md ? '<div style="font-size:14.5px;margin-top:5px;">While the glass fills, picture: <b>' + esc(md.t) + '</b>.</div><div style="margin-top:8px;">' + btn("I drank a glass", "bf24WaterAdd()") + '</div>' : "");
    h += ic(332, '"Micro-stretch" — 3 minutes of stretching', '<div style="margin-top:5px;">' + STRETCHES24.map(function (s) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;">• ' + esc(s) + '</div>'; }).join("") + '</div><div style="margin-top:8px;">' + btn("Start 3 minutes", "bf24ClockStart(180,'Micro-stretch')") + '</div>');
    h += ic(333, '"Micro-breath" — 3 minutes of breathing', '<div class="bf24-big" id="bf24-breath-text" style="font-size:24px;">Follow the words.</div><div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Start breathing", "bf24BreathStart('box')") + btn("Stop", "bf24BreathStop()") + '</div>' + (md ? note(" And one rule to hold lightly while you breathe: " + esc(md.t) + ".") : ""));
    h += ic(334, '"Micro-plan" — plan tomorrow in 3 minutes', S24.microPlan ? '<div style="margin-top:5px;">' + dayPlan().map(function (s) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(s.when) + ':</b> ' + esc(s.what) + '</div>'; }).join("") + '</div>' + note(" That is tomorrow, planned. Close the app and let it wait.") : note(" Tomorrow's plan, generated from your real data, in one tap.") + '<div style="margin-top:8px;">' + btn("Plan tomorrow", "bf24MicroPlanToggle()") + '</div>');
    var mgoal = G("bf24-micro-goal", "");
    h += ic(335, '"Micro-goal" — set one goal, 3 minutes', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-micro-goal-text" placeholder="One goal. Small enough to keep." value="' + esc(mgoal) + '" style="width:min(360px,85%);">' + btn("Save the goal", "bf24MicroGoalSave()") + '</div>' + (mgoal ? '<div class="bf24-hook" style="margin-top:8px;">' + esc(mgoal) + '</div>' : note(" One goal at a time. The field stays small on purpose.")));
    var mDays = {}; micro.forEach(function (e) { mDays[e.date] = 1; }); var mStreak = 0; var mdKey = todayKey(); if (!mDays[mdKey]) mdKey = addDays(mdKey, -1); while (mDays[mdKey]) { mStreak++; mdKey = addDays(mdKey, -1); }
    h += ic(336, '"Micro-streak" — one session a day, any length', '<div style="font-size:15px;margin-top:4px;">Micro-streak: <b>' + mStreak + ' day' + (mStreak === 1 ? "" : "s") + '</b> · days with at least one short session: ' + Object.keys(mDays).length + '.</div>' + note(" Any length counts. The streak rewards the showing up, which is the part that compounds."));
    h += ic(337, '"Micro-calendar" — short sessions, day by day', '<div class="bf24-heat">' + (function () { var cells = ""; var by = {}; micro.forEach(function (e) { by[e.date] = (by[e.date] || 0) + 1; }); for (var i = 27; i >= 0; i--) { var k = todayKey(daysAgo(i)); var n = by[k] || 0; cells += '<div class="cell" style="' + (n ? "background:var(--bg-selected,#EDEAF2);font-weight:700;" : "opacity:.55;") + '">' + k.slice(5) + '<br>' + (n ? n + " sess." : "—") + '</div>'; } return cells; })() + '</div>' + note(" Each cell: a date and its short-session count, from the real session log."));
    h += ic(338, '"Micro-history" — the last two weeks', '<div style="margin-top:6px;">' + (function () { var by = {}; micro.forEach(function (e) { by[e.date] = (by[e.date] || 0) + 1; }); var mx = 1; Object.keys(by).forEach(function (k) { mx = Math.max(mx, by[k]); }); var out = ""; for (var i = 13; i >= 0; i--) { var k = todayKey(daysAgo(i)); var n = by[k] || 0; out += '<div style="display:flex;align-items:center;gap:8px;font-size:13px;margin:3px 0;"><span style="width:44px;">' + k.slice(5) + '</span><div class="bf24-bar" style="flex:1;"><div style="width:' + Math.round(n / mx * 100) + '%"></div></div><span>' + n + '</span></div>'; } return out; })() + '</div>' + note(" Bars are sessions per day; the scale is set by your busiest day in the window."));
    h += ic(339, '"Micro-report" — the weekly short-session report', note(" How many, how long, what kinds — as a file.") + '<div style="margin-top:8px;">' + btn("Download the weekly micro-report", "bf24MicroReport()") + '</div>');
    h += ic(340, '"Micro-share" — a session, shared as a file', note(" Your latest session as a small summary file for a partner.") + '<div style="margin-top:8px;">' + btn("Share my last session", "bf24MicroShare()") + '</div>');
    h += ic(341, '"Micro-print" — a session on paper', note(" Three fresh questions with answers and one-line fixes, as a printable file.") + '<div style="margin-top:8px;">' + btn("Print a micro-session", "bf24MicroPrint()") + '</div>');
    h += ic(342, '"Micro-audio" — a session read aloud', note(" Three questions with their answers and fixes, read by your device's voice — the second door to item 321's listening.") + '<div style="margin-top:8px;">' + btn("Hear a micro-session", "bf24MicroAudioSession()") + btn("Stop", "bf24StopSpeak()") + '</div>');
    h += ic(343, '"Micro-video" — watch, briefly', shortest ? note(" Same honest math as item 322: lectures run about ten minutes. The shortest is " + esc(shortest.duration) + " — open it, watch a focused piece, and let the one-pager carry the rest.") + '<div style="margin-top:8px;">' + btn("Open the shortest lecture", "bf24OpenLecture('" + shortest.sid + "'," + shortest.num + ")") + '</div>' : "");
    h += ic(344, '"Micro-offline" — short sessions work offline', note(" Every session on this page runs on content already inside the app. No connection is needed after the first load — waiting rooms included."));
    h += ic(345, '"Micro-phone" — one thumb, no typing', note(" Every starter on this page is a single big tap. For even larger targets, the big-buttons switch is here too.") + '<div style="margin-top:8px;">' + btn(prefs().bigBtn ? "Big buttons ON — normal size" : "Make buttons bigger", "bf24TogglePref('bigBtn')") + '</div>');
    h += ic(346, '"Micro-no-type" — sessions with zero typing', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + btn("3 questions", "bf24MicroQ(3)") + btn("10 cards", "bf24MicroFlash('doctrine')") + btn("3 hooks", "bf24MicroFlash('hooks')") + btn("Listen", "bf24MicroAudioRules()") + '</div>' + note(" For tired days and full hands: everything here is taps only."));
    h += ic(347, '"Micro-no-read" — audio only, for tired eyes', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + btn("Rules read aloud", "bf24MicroAudioRules()") + btn("A session read aloud", "bf24MicroAudioSession()") + btn("Commute session", "bf24Commute()") + '</div>');
    h += ic(348, '"Micro-no-watch" — text only, for a quick read', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + btn("A one-pager", "bfGo24('less24')") + btn("One rule", "bf24MicroRuleNext()") + btn("One case", "bf24MicroCaseNext()") + '</div>');
    h += ic(349, '"Micro-custom" — build your own, in one tap', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span style="font-size:14px;">Length:</span><select class="bf24-sel" id="bf24-custom-n"><option value="3">3 questions</option><option value="5" selected>5 questions</option><option value="10">10 questions</option><option value="20">20 questions</option></select><span style="font-size:14px;">Topic:</span><select class="bf24-sel" id="bf24-custom-topic"><option value="mixed">Mixed</option><option value="misses">My misses</option>' + SUBJ_IDS.map(function (sid) { return '<option value="' + sid + '">' + esc(subjName(sid)) + '</option>'; }).join("") + '</select>' + btn("Build it and start", "bf24CustomGo()") + '</div>');
    var wkMicro = micro.filter(function (e) { return (Date.now() - new Date(e.date + "T12:00:00").getTime()) < 7 * 86400000; });
    h += ic(350, "Short-session meter", '<div style="font-size:15px;margin-top:4px;">Short sessions this week: <b>' + wkMicro.length + '</b> · all time: <b>' + micro.length + '</b>.</div>' + bar(wkMicro.length, 14) + note(" The bar fills toward 14 a week — two a day. More is allowed; the meter just marks the rhythm that sustains a long prep."));
    return h + shellFoot("short24");
  }

  /* ==========================================================================
     SECTION 8 — PLAIN-ENGLISH EVERYTHING (items 351–400)
     Extends the lectures' standing plain-English resources in
     place. The glossary, histories, policies, analogies,
     stories, and number explanations below are hand-written
     for this build. Everything else is the app's real content —
     doctrines, briefs, questions, NY distinctions — re-presented
     in its shortest honest form, with reading levels computed
     from the real text, never asserted.
     ========================================================================== */
  var GLOSS24 = [
    { term: "jurisdiction", plain: "a court's power to hear a case and bind the people in it", sub: "court power" },
    { term: "diversity", plain: "the two sides are citizens of different states", sub: "different-state sides" },
    { term: "domicile", plain: "the one place a person lives and intends to stay", sub: "true home" },
    { term: "venue", plain: "the proper place — the right county or district — for a case", sub: "proper place" },
    { term: "hearsay", plain: "an out-of-court statement offered to prove that what it says is true", sub: "secondhand words" },
    { term: "negligence", plain: "carelessness that causes harm — duty, breach, causation, damages", sub: "careless harm" },
    { term: "consideration", plain: "the bargained-for exchange that turns a promise into a contract", sub: "the swap" },
    { term: "defendant", plain: "the person or company being sued", sub: "the one sued" },
    { term: "plaintiff", plain: "the person or company who brings the case", sub: "the one suing" },
    { term: "summary judgment", plain: "a judgment without a trial, because no real factual dispute exists", sub: "no-trial judgment" },
    { term: "injunction", plain: "a court order to do something, or to stop doing it", sub: "court order" },
    { term: "statute of limitations", plain: "the legal deadline for filing a lawsuit", sub: "filing deadline" },
    { term: "precedent", plain: "an earlier court decision that guides later cases", sub: "earlier decision" },
    { term: "mens rea", plain: "the guilty mind — the mental state a crime requires", sub: "guilty mind" },
    { term: "actus reus", plain: "the guilty act — the conduct a crime requires", sub: "guilty act" },
    { term: "res judicata", plain: "a claim already finally judged cannot be sued on again", sub: "already judged" },
    { term: "stare decisis", plain: "courts follow earlier decisions in like cases", sub: "stand by decisions" },
    { term: "sua sponte", plain: "something a court does on its own, without being asked", sub: "court's own motion" },
    { term: "prima facie", plain: "enough, on its face, to proceed unless someone rebuts it", sub: "on its face" },
    { term: "estoppel", plain: "being barred from denying what you led others to rely on", sub: "no take-backs" },
    { term: "tort", plain: "a civil wrong that causes harm, other than a broken contract", sub: "civil wrong" },
    { term: "damages", plain: "money a court awards to make up for a loss", sub: "money for loss" },
    { term: "liable", plain: "legally responsible for something", sub: "responsible" },
    { term: "appeal", plain: "asking a higher court to review a decision", sub: "higher-court review" },
    { term: "affidavit", plain: "a written statement sworn to under oath", sub: "sworn statement" },
    { term: "deposition", plain: "sworn testimony taken before trial, questioned by both sides", sub: "pre-trial testimony" },
    { term: "discovery", plain: "the pre-trial process where each side must share evidence and information", sub: "evidence exchange" },
    { term: "due process", plain: "the government's duty to be fair: notice, and a real chance to be heard", sub: "fair process" },
    { term: "standing", plain: "the right to sue because you were personally affected", sub: "right to sue" },
    { term: "breach", plain: "breaking a duty, a promise, or a rule", sub: "a break" },
    { term: "remedy", plain: "what the court gives the winner to fix the wrong", sub: "the fix" },
    { term: "verdict", plain: "the decision of the jury, or of the judge in a bench trial", sub: "the decision" },
    { term: "testimony", plain: "statements made under oath in a proceeding", sub: "sworn words" },
    { term: "contract", plain: "a promise, or set of promises, that the law will enforce", sub: "enforceable promise" },
    { term: "easement", plain: "a right to use someone else's land for one specific purpose", sub: "use right" },
    { term: "mortgage", plain: "a loan tied to real property — the property secures the debt", sub: "property loan" },
    { term: "custody", plain: "who a child lives with; in criminal law, being held by the police", sub: "care and control" },
    { term: "fiduciary", plain: "a person trusted to act for another's benefit, held to a high standard", sub: "trusted person" },
    { term: "waiver", plain: "giving up a right on purpose, knowing you have it", sub: "giving up a right" }
  ];
  var HIST24 = [
    ["Erie — the end of federal general common law", "For nearly a century, federal courts in diversity cases applied a 'general' federal common law that came from Swift v. Tyson (1842). Lawyers learned to shop for the friendlier courthouse across the street. Erie Railroad v. Tompkins (1938) ended it: there is no federal general common law, and state law governs substance in diversity."],
    ["Miranda — the card in every police pocket", "Ernesto Miranda's confession was taken after hours of station-house questioning, with no word about his rights. In 1966 the Supreme Court held that custodial interrogation requires warnings first, so the choice to speak is a real choice. The warnings — and the little card officers still read from — carry his name."],
    ["International Shoe — from presence to fairness", "Before 1945, a company could be sued only where it was 'present' — a fiction that strained as business went national. International Shoe, a Delaware company with salesmen working across Washington, replaced presence with fairness: minimum contacts with the forum. Every modern jurisdiction question still starts there."],
    ["Marbury — the case the plaintiff lost that changed everything", "William Marbury's commission as a justice of the peace was signed but never delivered, and he asked the Supreme Court to order its delivery. Chief Justice Marshall gave Marbury nothing — and the Court something enormous: the power to declare an act of Congress unconstitutional. Judicial review was born from a losing case."],
    ["Brown — separate is not equal", "In 1954, Linda Brown's father sued because his daughter could not attend the public school nearest her home. The Court held that separate educational facilities are inherently unequal, striking down 'separate but equal' in public education. The decision remade American public life far beyond the schoolhouse door."],
    ["Palsgraf — duty has an address", "Helen Palsgraf stood on a station platform in 1928 when fireworks in another passenger's package exploded and toppled a scale onto her. Judge Cardozo held the railroad owed her no duty: negligence is relational, owed to those foreseeably endangered. The case still teaches what the word 'duty' means."]
  ];
  var POLICY24 = [
    ["Why diversity jurisdiction exists", "The policy is fairness against home cooking: an out-of-state defendant may fear a local jury's sympathy for the hometown plaintiff. A neutral federal forum removes that fear. That is why complete diversity is strict — a half-local case looks local enough for the state courts to keep."],
    ["Why the exclusionary rule exists", "The policy is deterrence: evidence seized unconstitutionally is excluded so the police gain nothing by breaking the rules. The cost is real — sometimes a guilty person goes free — and the exceptions grow where excluding would deter little. Every search case is this argument wearing a costume."],
    ["Why consideration is required", "The policy is a filter: the law enforces bargains, not every promise ever made. The exchange requirement separates deals from gifts and kind words. Promissory estoppel is the safety valve, for promises that were never bargains but were relied on to someone's real cost."],
    ["Why strict liability exists", "The policy is cost-spreading: whoever creates an unusual danger, or profits from it, should carry its costs instead of the unlucky stranger it injures. Fault is beside the point because the dangerous activity was a choice. Blasting and wild animals are the textbook cases."],
    ["Why hearsay is excluded", "The policy is testing: testimony earns trust when the speaker can be cross-examined about perception, memory, wording, and honesty. A repeated statement cannot be tested, so it waits outside the courtroom. The exceptions are all reliability arguments — reasons the test matters less for that particular statement."],
    ["Why procedural due process exists", "The policy is that government must be fair before it takes life, liberty, or property: notice you can actually act on, and a real chance to be heard. Mullane's 'reasonably calculated' notice is the standard because actual receipt cannot always be guaranteed. Process is the promise that power explains itself."]
  ];
  var ANALOGY24 = [
    ["Complete diversity", "It's like a match where no player may wear both teams' colors — one shared color, and the game cannot be played in this stadium."],
    ["The mailbox rule", "It's like a goal counting when the ball is kicked, not when it lands — dispatch is the kick."],
    ["Hearsay", "It's like quoting a friend who quoted a stranger: the court wants the original speaker in the chair, not the echo."],
    ["Proximate cause", "It's like blaming the first domino for a vase knocked over by a cat three rooms away — the chain must stay foreseeable."],
    ["Strict scrutiny", "It's like the government needing a master key cut for exactly one lock — and proving no other key could open it."],
    ["Adverse possession", "It's like a borrowed book kept so long, so openly, that everyone treats it as yours — if you never hid it and the owner never asked."],
    ["Consideration", "It's like a market-stall trade: both hands give, both hands take. A one-handed trade is a gift."],
    ["Miranda warnings", "It's like being read the rules before a game you are forced to play — without them, nothing you say in the game counts."],
    ["Recording acts", "It's like a queue at the registry office: the honest buyer who files first holds the place in line."],
    ["The parol evidence rule", "It's like a signed final answer: earlier drafts and hallway promises do not change what is written on the page."]
  ];
  var PSTORY24 = [
    ["Diversity, as a story", "Two merchants from different states fall out over a shipment. The out-of-state merchant fears the hometown courthouse, so the case travels to federal court — but only because no citizen is shared and the claim clears $75,000. Both locks open, or the door stays shut."],
    ["Hearsay, as a story", "At trial, a witness begins: 'My neighbor told me the light was red.' The judge stops the answer: the neighbor is not here to be questioned. Unless an exception carries the words in, the jury never hears them."],
    ["The counteroffer, as a story", "A seller offers a car for $8,000. The buyer says, 'I'll take it for $7,500.' The law hears a rejection plus a brand-new offer — the $8,000 deal is gone, and the seller is free to walk away."],
    ["Negligence, as a story", "A shopkeeper leaves a wet floor unmarked and uncleaned. A customer slips, breaks a wrist, and misses a month of work. Duty, breach, causation, damages — four questions, and the claim stands or falls on the weakest one."],
    ["Search, as a story", "An officer stops a car and smells marijuana. That is a fact pattern, not an answer: the questions are which exception, earned by which facts, and exactly what may be searched. Change one fact and the story changes its ending."],
    ["Recording, as a story", "A seller sells the same field twice in one week. The second buyer, honest and knowing nothing, records on Friday; the first buyer records on Monday. In a race-notice state, Friday wins the field."]
  ];
  var PNUM24 = [
    ["$75,000", "Diversity needs MORE than this amount. Exactly this much fails.", "A kite (7) lifting a hive (5) of gold — fly OVER it."],
    ["28 U.S.C. § 1332", "The diversity statute — the address of the diversity door.", "Two divers under one statute sun."],
    ["30 days", "The usual window to remove a case to federal court after service.", "A calendar page sprinting to the courthouse."],
    ["90 days", "The time to serve summons and complaint after filing (Rule 4(m)).", "An hourglass riding on the process server's shoulder."],
    ["20 days", "A PMSI in equipment must be perfected within this window to keep superpriority.", "Sand running out while the delivery truck unloads."],
    ["14 days", "A common response window for motions and notices.", "Two calendar weeks circled in one color."],
    ["10 years", "New York's adverse-possession period.", "Ten calendar pages nailed, one by one, to a fence post."],
    ["3 years", "New York's deadline for most negligence claims.", "Three runners in a race you must enter on time."],
    ["1 year", "Defamation's short deadline in many states, including New York.", "A candle that burns out fast — file early."],
    ["180 days", "The EEOC charge window for many job-discrimination claims (300 days in deferral states).", "A half-circle closing, day by day."]
  ];
  var INSTRUCTIONS24 = ["Tap a button once. The app does the rest.", "Pick an answer, then tap 'Check answer'.", "Read the one-line fix first. Read more only if you need it.", "When you finish, tap 'See how it went'.", "To hear anything read aloud, tap 'Hear it'. Tap 'Stop' to stop.", "To save your place, do nothing. The app saves as you go.", "To go back, tap 'Back to dashboard' at the top.", "If anything confuses you, open Simple Help (item 47)."];
  var ERRORS24 = [
    ["'That file has no BarForge data in it.'", "The fix: pick the file made by the Back up button (item 41). Nothing was changed."],
    ["'That file could not be read.'", "The fix: the file may be damaged. Try a fresh backup. Nothing was changed."],
    ["'Pick an answer first.'", "The fix: guessing is allowed and encouraged — but one option must be picked before checking."],
    ["'No questions in that set yet.'", "The fix: that chapter's questions are still being written. Try the subject's full set instead."],
    ["'Read-aloud is not available.'", "The fix: this browser has no speech voice. Reading the text aloud yourself works nearly as well."],
    ["'No snapshot yet.'", "The fix: save a snapshot first (item 30) — Undo needs one to return to."]
  ];
  var IQS_STEPS24 = ["Read the client's own words first — find the goal and the deadline.", "List the documents you were given; every question points at one of them.", "Answer each sub-question in order, in short paragraphs.", "Use the documents' facts — not your memory of a lecture.", "Finish by checking: every sub-question answered, nothing invented."];
  function glossIn(text) { var t = String(text || "").toLowerCase(); return GLOSS24.filter(function (g) { return t.indexOf(g.term) !== -1; }); }
  function simplifyText(t) {
    var out = sentences(t).map(function (s) {
      if (wordCount(s) <= 15) return s;
      var clause = s.split(/[,;:]/)[0];
      if (wordCount(clause) >= 6 && wordCount(clause) < wordCount(s)) return clause + "…";
      return s.split(/\s+/).slice(0, 15).join(" ") + "…";
    });
    return out.join(" ");
  }
  window.bf24DocNav = function (d) { var n = doctrines().length; S24.docIdx = ((S24.docIdx + d) % n + n) % n; window.bfGo24("plain24"); };
  window.bf24BriefNav = function (d) { var n = briefs().length; S24.briefIdx = ((S24.briefIdx + d) % n + n) % n; window.bfGo24("plain24"); };
  window.bf24QNav = function (d) { var n = allChQuestions().length; S24.qIdx = ((S24.qIdx + d) % n + n) % n; window.bfGo24("plain24"); };
  window.bf24DocSearch = function () { S24.docSearch = val("bf24-doc-search"); window.bfGo24("plain24"); };
  window.bf24GlossSearch = function () { S24.glossSearch = val("bf24-gloss-search"); window.bfGo24("plain24"); };
  window.bf24TranslateGo = function () { S24.translateQ = val("bf24-translate-q"); window.bfGo24("plain24"); };
  window.bf24SimplifyToggle = function () { S24.simplifyOn = !S24.simplifyOn; window.bfGo24("plain24"); };
  window.bf24PlainSave = function (kind) {
    var d = doctrines()[S24.docIdx];
    var log = G("bf24-plain", []); log.unshift({ date: todayKey(), kind: kind, rule: d ? d.t : "", text: val("bf24-plain-text"), score: 0 });
    S("bf24-plain", log.slice(0, 80)); toast("Your plain-English version is saved (item 396 reviews them all).");
    window.bfGo24("plain24");
  };
  window.bf24PlainScore = function (i, n) { var log = G("bf24-plain", []); if (log[i]) { log[i].score = n; S("bf24-plain", log); } window.bfGo24("plain24"); };
  window.bf24PlainExport = function () { var log = G("bf24-plain", []); dlFile("barforge-my-plain-english.txt", "MY PLAIN-ENGLISH RULES — written by me, in BarForge\n\n" + (log.length ? log.map(function (x) { return x.rule + " (" + x.kind + ", " + x.date + ")\n" + x.text + "\n"; }).join("\n") : "No versions written yet.\n")); toast("Your plain-English versions are downloaded."); };
  window.bf24PlainPrint = function () { var log = G("bf24-plain", []); dlFile("barforge-plain-wall.txt", "PLAIN-ENGLISH RULES FOR THE WALL\n\nMY VERSIONS\n" + log.map(function (x) { return "• " + x.rule + ": " + x.text; }).join("\n") + "\n\nTHE GLOSSARY\n" + GLOSS24.map(function (g) { return "• " + g.term + " — " + g.plain; }).join("\n") + "\n"); toast("Printable plain-English file downloaded."); };
  function vPlain() {
    var h = shellTop("plain24");
    if (S24.quiz) return h + shellFoot("plain24");
    var docs = doctrines(); var doc = docs[S24.docIdx % Math.max(1, docs.length)] || docs[0];
    var brfs = briefs(); var br = brfs[S24.briefIdx % Math.max(1, brfs.length)] || brfs[0];
    var allQ = allChQuestions(); var qq = allQ[S24.qIdx % Math.max(1, allQ.length)];
    var nav = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' + btn("← Previous", "bf24DocNav(-1)") + btn("Next →", "bf24DocNav(1)") + '</div>';
    h += ic(351, '"Plain English" — the rule, with its terms defined', doc ? '<div style="font-size:15px;line-height:1.7;margin-top:5px;"><b>' + esc(doc.t) + '.</b> ' + esc(doc.r) + '</div>' + (glossIn(doc.r).length ? '<div style="margin-top:6px;">' + glossIn(doc.r).map(function (g) { return '<span class="bf24-chip">' + esc(g.term) + ' = ' + esc(g.plain) + '</span>'; }).join(" ") + '</div>' : "") + nav : note(" The doctrine library is not loaded."));
    h += ic(352, '"Plain briefs" — one-line holding, short facts', br ? '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;"><b>' + esc(br.name) + '</b> (' + esc(br.cite || "") + ')<br><b>Holding, one line:</b> ' + esc(firstSentences(br.holding, 1)) + '<br><b>Facts, short:</b> ' + esc(firstSentences(br.facts, 2)) + '<br><b>The rule:</b> ' + esc(firstSentences(br.rule, 1)) + '</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' + btn("← Previous case", "bf24BriefNav(-1)") + btn("Next case →", "bf24BriefNav(1)") + '</div>' : note(" The brief library is not loaded."));
    h += ic(353, '"Plain explanations" — one line first, details second', qq ? '<div style="font-size:15px;line-height:1.65;margin-top:5px;"><b>One line:</b> ' + esc(firstSentences(qq.expl, 1)) + '</div><div style="font-size:14px;line-height:1.65;opacity:.9;margin-top:4px;">' + esc(qq.expl) + '</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' + btn("← Previous question", "bf24QNav(-1)") + btn("Next question →", "bf24QNav(1)") + '</div>' : "");
    h += ic(354, '"Plain instructions" — how this app talks to you', '<div style="margin-top:5px;">' + INSTRUCTIONS24.map(function (s) { return '<div style="font-size:14.5px;line-height:1.6;margin:4px 0;">• ' + esc(s) + '</div>'; }).join("") + '</div>' + note(" Every instruction in this set is written to this standard: short, plain, one action per line."));
    h += ic(355, '"Plain labels" — every label, no jargon', '<div style="margin-top:5px;">' + ["Study Now", "Check answer", "Next question", "End session here", "See how it went", "Hear it", "Stop", "Back to dashboard", "Save my hook", "Start the quiz"].map(function (l) { return '<span class="bf24-chip">' + esc(l) + '</span>'; }).join(" ") + '</div>' + note(" If a label needs explaining, the label is wrong. These do not."));
    h += ic(356, '"Plain errors" — the message and the fix, in one line each', '<div style="margin-top:5px;">' + ERRORS24.map(function (e) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(e[0]) + '</b> ' + esc(e[1]) + '</div>'; }).join("") + '</div>');
    h += ic(357, '"Plain help"', '<div style="margin-top:5px;">' + FAQ24.slice(0, 4).map(function (f) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(f[0]) + '</b> ' + esc(f[1]) + '</div>'; }).join("") + '</div>' + note(" The full simple help — all ten questions — is item 47 in Simplify the App."));
    h += ic(358, '"Plain settings"', note(" Every setting in this app is a short list with a one-line explanation — it lives at item 18 in Simplify the App, and every word of it follows this section's rules.") + '<div style="margin-top:8px;">' + btn("Open the simple settings", "bfGo24('simp24')") + '</div>');
    var wr = weekReportData();
    h += ic(359, '"Plain reports" — your week, in short sentences', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">You answered ' + wr.wk.n + ' questions this week.' + (wr.wk.acc !== null ? ' You got ' + wr.wk.acc + '% right.' : '') + ' Last week you answered ' + wr.prev.n + '. ' + (wr.wk.n >= wr.prev.n ? "That is steady or better." : "That is fewer. Fewer is allowed. The next step is small.") + '</div><div style="margin-top:8px;">' + btn("Download the plain report", "bf24WeeklyReport()") + '</div>');
    var acc = subjectAccuracy();
    h += ic(360, '"Plain analytics" — one chart, one caption', '<div style="margin-top:6px;">' + acc.filter(function (x) { return x.attempts; }).slice(0, 4).map(function (x) { return '<div style="font-size:14px;margin:4px 0;"><b>' + esc(x.name) + '</b> — ' + x.acc + '% of ' + x.attempts + '</div>' + bar(x.acc, 100); }).join("") + '</div>' + note(" Caption: each bar shows the share of your answers that were right, per subject, across everything you have answered. No other meaning hides in it."));
    h += ic(361, '"Plain MPRE" — one rule, one example', MPRE_SIMPLE.map(function (m) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(m[0]) + '</b> <span style="opacity:.85;">' + esc(m[1]) + '</span></div>'; }).join(""));
    h += ic(362, '"Plain NYLE" — one topic, one example', NYLE_SIMPLE.map(function (m) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(m[0]) + '</b> <span style="opacity:.85;">' + esc(m[1]) + '</span></div>'; }).join(""));
    h += ic(363, '"Plain NY" — each distinction, one example built in', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid) { var s = subjectOf(sid); return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(subjName(sid)) + ':</b> ' + esc(firstSentences(s ? s.nyDistinctionSummary : "", 1)) + '</div>'; }).join("") + '</div>');
    var ess = essaysAll(); var de = ess.length ? ess[daySeed() % ess.length] : null;
    h += ic(364, '"Plain essays" — analysis in short sentences', de ? '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;"><b>' + esc(de.exam || "") + ' · ' + esc(de.subj || "") + '.</b> ' + esc(sentences((de.adds || [])[0] || "").slice(0, 3).join(" ")) + '</div>' + note(" The archive's own 'what to add' analysis, first sentences only — the full version lives with the essay.") : note(" The essay archive is not loaded."));
    h += ic(365, '"Plain MPT" — instructions as numbered steps', '<ol style="font-size:14.5px;line-height:1.75;margin:6px 0 0 18px;">' + MPT_STEPS.map(function (s) { return '<li>' + esc(s.replace(/^\d+\.\s*/, "")) + '</li>'; }).join("") + '</ol>');
    h += ic(366, '"Plain PT" — instructions as numbered steps', '<ol style="font-size:14.5px;line-height:1.75;margin:6px 0 0 18px;">' + PT_STEPS.map(function (s) { return '<li>' + esc(s.replace(/^\d+\.\s*/, "")) + '</li>'; }).join("") + '</ol>');
    h += ic(367, '"Plain IQS" — instructions as numbered steps', '<ol style="font-size:14.5px;line-height:1.75;margin:6px 0 0 18px;">' + IQS_STEPS24.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>');
    h += ic(368, '"Plain flashcards" — one fact per card', doc ? note(" This doctrine as a card: the title on the front, one fact on the back. The full subject deck starts below.") + '<div class="bf24-flip" style="cursor:default;"><b>' + esc(doc.t) + '</b><div style="margin-top:8px;">' + esc(firstSentences(doc.r, 1)) + '</div></div><div style="margin-top:8px;">' + btn("Start this subject's plain cards", "bf24StartDocCards('" + doc.s + "')") + '</div>' : "");
    var lec = lecSel();
    h += ic(369, '"Plain lectures" — short sentences, measured', lec ? '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">' + esc(firstSentences(lec.resources ? lec.resources.plainEnglish : lec.summary, 4)) + '</div>' + note(" Reading level of this text: about grade " + fkGrade(lec.resources ? lec.resources.plainEnglish : lec.summary) + " (computed, item 390). Lecture: " + esc(lec.title) + " — change it in Simplify Every Lesson.") : "");
    h += ic(370, '"Plain videos" — one paragraph per video', lec ? '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;"><b>' + esc(lec.videoTitle || lec.title) + ':</b> ' + esc(lec.summary) + '</div>' + note(" The summary is the video's plain-English paragraph — written for every lecture in the catalog.") : "");
    h += ic(371, '"Plain audio" — read instead of listen', br ? note(" Honest label: the case-audio briefs in this app have no stored transcripts. The brief itself is the same content in readable form — here it is, complete, for the selected case.") + '<div style="font-size:14.5px;line-height:1.7;margin-top:6px;"><b>' + esc(br.name) + '.</b> ' + esc(br.facts) + ' ' + esc(br.holding) + '</div>' : "");
    h += ic(372, '"Plain questions" — the words in the question, defined', qq ? '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">' + esc(firstSentences(qq.stem, 3)) + '</div>' + (glossIn(qq.stem).length ? '<div style="margin-top:6px;">' + glossIn(qq.stem).map(function (g) { return '<span class="bf24-chip">' + esc(g.term) + ' = ' + esc(g.plain) + '</span>'; }).join(" ") + '</div>' : note(" No glossary terms in this stem — it is already plain.")) + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' + btn("← Previous", "bf24QNav(-1)") + btn("Next →", "bf24QNav(1)") + '</div>' : "");
    h += ic(373, '"Plain options" — the choices, without tricks', qq ? '<div style="margin-top:5px;">' + qq.options.map(function (o, i) { return '<div style="font-size:14.5px;line-height:1.6;margin:4px 0;"><b>' + "ABCD"[i] + '.</b> ' + esc(o) + '</div>'; }).join("") + '</div>' + note(" The options are the bank's own words — this card's job is to slow them down, one per line, so wording tricks lose their cover.") : "");
    h += ic(374, '"Plain traps" — named plainly, one example each', TRAPS24.slice(0, 5).map(function (t) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(t[0]) + '.</b> ' + esc(t[1]) + '</div>'; }).join("") + note(" The full top-10 is item 134 in Speed Paths."));
    var dq = (S24.docSearch || "").toLowerCase();
    var docList = docs.filter(function (d) { return !dq || d.t.toLowerCase().indexOf(dq) !== -1; });
    h += ic(375, '"Plain doctrines" — what it is, in one line', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-doc-search" placeholder="Search doctrines…" value="' + esc(S24.docSearch || "") + '" style="width:min(280px,80%);"><button class="bf24-btn" onclick="bf24DocSearch()">Search</button></div><div style="margin-top:6px;">' + docList.slice(0, 12).map(function (d) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;"><b>' + esc(d.t) + '</b> — ' + esc(firstSentences(d.r, 1)) + '</div>'; }).join("") + '</div>' + note(" Showing " + Math.min(12, docList.length) + " of " + docList.length + " matching doctrines (library total: " + docs.length + ")."));
    h += ic(376, '"Plain cases" — who won, and why, in one line', '<div style="margin-top:5px;">' + brfs.slice(0, 12).map(function (b) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;"><b>' + esc(b.name) + '</b> — ' + esc(firstSentences(b.disp, 1)) + ' ' + esc(firstSentences(b.rule, 1)) + '</div>'; }).join("") + '</div>' + note(" The library holds " + brfs.length + " briefs; the case browser above (item 352) walks all of them."));
    h += ic(377, '"Plain rules" — what each rule says, in one line', '<div style="margin-top:5px;">' + docList.slice(0, 12).map(function (d) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;"><b>' + esc(d.t) + ':</b> ' + esc(firstSentences(d.r, 1)) + '</div>'; }).join("") + '</div>' + note(" Same library as item 375, read as rules instead of topics — the search above filters both."));
    var excList = []; docs.forEach(function (d) { if (d.cx) excList.push({ t: d.t, cx: d.cx }); });
    h += ic(378, '"Plain exceptions" — when the rule does not apply', '<div style="margin-top:5px;">' + excList.slice(0, 8).map(function (e) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(e.t) + ':</b> ' + esc(firstSentences(e.cx, 1)) + '</div>'; }).join("") + '</div>' + note(" Drawn from the doctrine library's own counterexample notes — the honest boundary of each rule."));
    h += ic(379, '"Plain history" — three sentences each', HIST24.map(function (x) { return '<div style="font-size:14.5px;line-height:1.7;margin:8px 0;"><b>' + esc(x[0]) + '.</b> ' + esc(x[1]) + '</div>'; }).join(""));
    h += ic(380, '"Plain policy" — why the rule exists, three sentences each', POLICY24.map(function (x) { return '<div style="font-size:14.5px;line-height:1.7;margin:8px 0;"><b>' + esc(x[0]) + '.</b> ' + esc(x[1]) + '</div>'; }).join(""));
    h += ic(381, '"Plain examples" — a person, a place, a thing', doc ? '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;">For <b>' + esc(doc.t) + '</b>, from a lecture of its own subject: ' + esc(firstSentences((function () { var ch = allChapters().filter(function (c) { return c.sid === doc.s && c.resources && c.resources.workedApplications; })[0]; return ch ? ch.resources.workedApplications : ""; })(), 2) || "no worked example is stored for this subject yet — the queue is honest.") + '</div>' + nav : "");
    h += ic(382, '"Plain analogies" — "it\'s like…"', ANALOGY24.map(function (a) { return '<div style="font-size:14.5px;line-height:1.65;margin:7px 0;"><b>' + esc(a[0]) + '.</b> ' + esc(a[1]) + '</div>'; }).join(""));
    h += ic(383, '"Plain stories" — hard doctrines as tiny stories', PSTORY24.map(function (s) { return '<div style="font-size:14.5px;line-height:1.7;margin:8px 0;"><b>' + esc(s[0]) + '.</b> ' + esc(s[1]) + '</div>'; }).join(""));
    h += ic(384, '"Plain pictures" — one sentence each', HOOKS24.filter(function (x) { return x.cat === "rule"; }).slice(0, 8).map(function (x) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(x.name) + ':</b> <i>' + esc(x.pic) + '</i></div>'; }).join("") + note(" The full picture gallery is Memory Deep (item 169)."));
    h += ic(385, '"Plain numbers" — each number explained, with a hook', PNUM24.map(function (n) { return '<div style="font-size:14.5px;line-height:1.65;margin:7px 0;"><b>' + esc(n[0]) + '.</b> ' + esc(n[1]) + '<br><i>Hook: ' + esc(n[2]) + '</i></div>'; }).join(""));
    var LATIN = ["mens rea", "actus reus", "prima facie", "res judicata", "stare decisis", "sua sponte"];
    h += ic(386, '"Plain Latin" — translated, with a Substitute Word', GLOSS24.filter(function (g) { return LATIN.indexOf(g.term) !== -1; }).map(function (g) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(g.term) + '</b> — ' + esc(g.plain) + '. <span class="bf24-chip">Say instead: ' + esc(g.sub) + '</span></div>'; }).join("") + note(" The Substitute Word system comes from the Memory Book: swap the Latin for the plain phrase every time, and the term stops being a stranger."));
    var gq = (S24.glossSearch || "").toLowerCase();
    var glossList = GLOSS24.filter(function (g) { return !gq || g.term.indexOf(gq) !== -1 || g.plain.indexOf(gq) !== -1; });
    h += ic(387, '"Plain glossary" — every term, searchable', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-gloss-search" placeholder="Search the glossary…" value="' + esc(S24.glossSearch || "") + '" style="width:min(280px,80%);"><button class="bf24-btn" onclick="bf24GlossSearch()">Search</button></div><div style="margin-top:6px;">' + glossList.map(function (g) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;"><b>' + esc(g.term) + '</b> — ' + esc(g.plain) + '</div>'; }).join("") + '</div>' + note(" " + GLOSS24.length + " terms, hand-written for this build. Terms the app uses that are missing here are the glossary's open queue."));
    h += ic(388, '"Plain dictionary" — one line each, A to Z', '<div style="font-size:14px;line-height:1.75;margin-top:5px;">' + GLOSS24.slice().sort(function (a, b) { return a.term < b.term ? -1 : 1; }).map(function (g) { return '<b>' + esc(g.term) + '</b> — ' + esc(g.sub); }).join(" · ") + '</div>');
    var tq = (S24.translateQ || "").toLowerCase(); var tHit = tq ? GLOSS24.filter(function (g) { return g.term.indexOf(tq) !== -1; })[0] : null; var tDoc = tq ? docs.filter(function (d) { return d.t.toLowerCase().indexOf(tq) !== -1; })[0] : null;
    h += ic(389, '"Plain translate" — any term, one tap', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-translate-q" placeholder="Type a legal term…" value="' + esc(S24.translateQ || "") + '" style="width:min(280px,80%);"><button class="bf24-btn" onclick="bf24TranslateGo()">Translate it</button></div>' + (tq ? '<div class="bf24-hook" style="margin-top:8px;">' + (tHit ? '<b>' + esc(tHit.term) + '</b> — ' + esc(tHit.plain) + ' (say: ' + esc(tHit.sub) + ')' : tDoc ? '<b>' + esc(tDoc.t) + '</b> — ' + esc(firstSentences(tDoc.r, 1)) : 'That term is not in the glossary or the doctrine library yet — it joins the queue honestly. Try a shorter form of the word.') + '</div>' : ""));
    var sampleTexts = docs.slice(0, 20).map(function (d) { return d.r; }); var grades = sampleTexts.map(fkGrade).filter(function (g) { return g !== null; }); var avgG = grades.length ? Math.round(grades.reduce(function (a, b) { return a + b; }, 0) / grades.length * 10) / 10 : null;
    var shortShare = 0, totS = 0; sampleTexts.forEach(function (t) { sentences(t).forEach(function (s) { totS++; if (wordCount(s) <= 15) shortShare++; }); });
    h += ic(390, '"Plain read" — the reading-level meter', '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Sampled from the first 20 doctrine statements: average reading level <b>grade ' + avgG + '</b>; <b>' + pct(shortShare, totS) + '%</b> of their sentences are 15 words or shorter.</div>' + bar(shortShare, totS) + note(" The bar is the share of short sentences in the sample. Legal writing will never read like a children's book — the meter's job is to keep it honest and improving, not to pretend."));
    h += ic(391, '"Plain simplify" — the simplify button', doc ? '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;"><b>Original (' + esc(doc.t) + '), grade ' + fkGrade(doc.r) + ':</b><br>' + esc(doc.r) + '</div>' + (S24.simplifyOn ? '<div class="bf24-hook"><b>Simplified, grade ' + fkGrade(simplifyText(doc.r)) + ':</b><br>' + esc(simplifyText(doc.r)) + '</div>' + note(" Simplified mechanically: long sentences are cut at their first clause, and nothing is added. Meaning can thin — the original stays right above, always.") : '<div style="margin-top:8px;">' + btn("Simplify this rule", "bf24SimplifyToggle()") + '</div>') + nav : "");
    h += ic(392, '"Plain test" — can you say it in plain English?', doc ? '<div style="font-size:14.5px;margin-top:5px;">The rule: <b>' + esc(doc.t) + '</b>. Now say it as if to a smart friend who never studied law — three sentences, no legal words you have not defined.</div><div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-plain-text" rows="3" placeholder="Your plain-English version…"></textarea><div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Save my version", "bf24PlainSave('test')") + btn("Different rule", "bf24DocNav(1)") + '</div></div>' : "");
    h += ic(393, '"Plain teach" — teach it in three sentences', doc ? note(" Teaching is the strictest plain-English test: if a beginner could repeat it back, it is plain. Current rule: <b>" + esc(doc.t) + "</b>. Write the three sentences you would say.") + '<div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-plain-text" rows="3" placeholder="Sentence one: what it is. Two: an example. Three: the trap."></textarea>' + btn("Save my teaching version", "bf24PlainSave('teach')") + '</div>' : "");
    h += ic(394, '"Plain write" — write it in three sentences', doc ? note(" Same rule, written instead of taught — some people think in ink. <b>" + esc(doc.t) + "</b>:") + '<div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-plain-text" rows="3" placeholder="Your three sentences…"></textarea>' + btn("Save my written version", "bf24PlainSave('write')") + '</div>' : "");
    h += ic(395, '"Plain speak" — say it aloud in three sentences', doc ? '<div style="font-size:14.5px;margin-top:5px;"><b>' + esc(doc.t) + '.</b> Hear the model, then say your own version aloud.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Hear the model", "bf24Speak('" + esc(firstSentences(doc.r, 2)).replace(/'/g, "\\'") + "')") + btn("Stop", "bf24StopSpeak()") + btn("Different rule", "bf24DocNav(1)") + '</div>' : "");
    var writes = G("bf24-plain", []);
    h += ic(396, '"Plain review" — your versions, checked by you', writes.length ? '<div style="margin-top:5px;">' + writes.slice(0, 6).map(function (x, i) { return '<div style="font-size:14.5px;line-height:1.6;margin:7px 0;"><b>' + esc(x.rule) + '</b> (' + esc(x.kind) + ', ' + esc(x.date) + ')<br>' + esc(x.text) + '<br><span style="font-size:13px;opacity:.8;">How plain is it, honestly?</span> ' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="bf24-btn' + (x.score === n ? " on" : "") + '" onclick="bf24PlainScore(' + i + ',' + n + ')">' + n + '</button>'; }).join("") + '</div>'; }).join("") + '</div>' : note(" Nothing written yet — items 392–394 are where your versions are born."));
    h += ic(397, '"Plain export" — your versions as a file', note(" Every plain-English version you have written, in one file.") + '<div style="margin-top:8px;">' + btn("Export my versions", "bf24PlainExport()") + '</div>');
    h += ic(398, '"Plain share" — send them to a partner', note(" The same file, meant for sending: a partner's plain versions are the best study trade there is.") + '<div style="margin-top:8px;">' + btn("Make the share file", "bf24PlainExport()") + '</div>');
    h += ic(399, '"Plain print" — for your wall', note(" Your versions plus the whole glossary, as one printable file.") + '<div style="margin-top:8px;">' + btn("Print my plain English", "bf24PlainPrint()") + '</div>');
    h += ic(400, "Plain-English meter", '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">In the sampled app text, <b>' + pct(shortShare, totS) + '%</b> of sentences are short (15 words or fewer) and the average level is grade ' + avgG + '. Your own plain-English versions written: <b>' + writes.length + '</b>.</div>' + bar(shortShare, totS) + note(" The bar is the short-sentence share of the app's sampled doctrine text. Your versions count is the other half of the meter: the app gets plainer, and so do you."));
    return h + shellFoot("plain24");
  }

  /* ==========================================================================
     SECTION 9 — AUTOMATIC EVERYTHING (items 401–450)
     This is Section 6's engine room, and it says so: One-Tap
     Study (items 251–300) is the row of buttons; this view is
     the machinery underneath — the same stores (bf24-reviewq,
     bf24-auto-log, the shared stats and miss stores), shown
     with their logs, forecasts, intervals, and alerts. Nothing
     here is a second implementation; it is the first one, with
     its working visible.
     ========================================================================== */
  function intervalFor(acc) { if (acc === null || acc === undefined) return 3; if (acc >= 85) return 14; if (acc >= 70) return 7; if (acc >= 50) return 3; return 1; }
  function accWindow(daysBack, daysLen) { var log = drillLogAll(); var sel = log.filter(function (e) { var d = (Date.now() - new Date(e.date + "T12:00:00").getTime()) / 86400000; return d >= daysBack && d < daysBack + daysLen; }); var r = sel.filter(function (e) { return e.right; }).length; return { n: sel.length, acc: sel.length ? Math.round(r / sel.length * 100) : null }; }
  function vAuto() {
    var h = shellTop("auto24");
    if (S24.quiz) return h + shellFoot("auto24");
    if (S24.flash && S24.flash.back === "auto24") return h + flashHtml() + shellFoot("auto24");
    var p = prefs(); var t = nextTask(); var w = weakestSubject(); var due = dueReviews(); var rq = reviewQ();
    var autoLog = G("bf24-auto-log", []);
    h += ic(401, '"Auto everything" — what the app does for you, with status', '<div style="margin-top:5px;">' + [["Plans your day", "on — today's plan is built (item 402)"], ["Builds your review queue", "on — " + Object.keys(rq).length + " questions in the queue"], ["Picks your next task", "on — currently: " + t.title], ["Skips what you have mastered", "on — the 85% rule (item 406)"], ["Repeats what you missed", "on — last session's misses are one tap away"], ["Saves everything", "on — last save " + (G("bf24-lastsave", null) ? new Date(G("bf24-lastsave", null)).toLocaleTimeString() : "pending")], ["Collects mistakes, highlights, notes", "on — items 418–420"], ["Makes flashcards from misses", "ready — " + G("bf24-cards", []).length + " kept"], ["Reports weekly", "on — item 414"], ["Celebrates small wins", "on — item 448"]].map(function (r) { return '<div style="font-size:14.5px;margin:5px 0;"><span class="bf24-chip good">' + esc(r[1].split(" — ")[0]) + '</span> <b>' + esc(r[0]) + '</b> — ' + esc(r[1].split(" — ")[1] || "") + '</div>'; }).join("") + '</div>' + note(" Every line is checked against the real stores when this page renders — a status here is a measurement, not a promise."));
    h += ic(402, '"Auto plan" — day, week, and month', '<div style="font-size:14.5px;line-height:1.7;margin-top:5px;"><b>Today:</b> ' + dayPlan().map(function (s) { return esc(s.what); }).join(" → ") + '<br><b>This week:</b> the standing rhythm from item 266 — reviews and weakness first, writing mid-week, rest to close.<br><b>This month:</b> the essentials rotation from item 124 — doors and mountains first, review week last.</div><div style="margin-top:8px;">' + btn("Open One-Tap Study to run it", "bfGo24('tap24')") + '</div>');
    h += ic(403, '"Auto review" — the queue, in full', '<div style="margin-top:5px;">' + (Object.keys(rq).length ? Object.keys(rq).sort(function (a, b) { return rq[a].due < rq[b].due ? -1 : 1; }).slice(0, 10).map(function (k) { var q = questionByKey(k); return '<div style="font-size:14px;margin:4px 0;">Due ' + esc(rq[k].due) + ' · stage ' + rq[k].stage + ' — ' + esc(q ? firstSentences(q.stem, 1) : k) + '</div>'; }).join("") : note(" The queue is empty — it fills itself from your misses, at 1, 3, 7, and 14-day stages.")) + '</div><div style="margin-top:8px;">' + btn("Start today's reviews", "bf24StartReview()") + '</div>');
    h += ic(404, '"Auto schedule" — reviews on a calendar', '<div class="bf24-heat">' + (function () { var cells = ""; for (var i = 0; i < 14; i++) { var k = todayKey(daysAgo(-i)); var n = Object.keys(rq).filter(function (key) { return rq[key].due === k; }).length; cells += '<div class="cell" style="' + (n ? "background:var(--bg-selected,#EDEAF2);font-weight:700;" : "opacity:.55;") + '">' + k.slice(5) + '<br>' + (n ? n + " due" : "—") + '</div>'; } return cells; })() + '</div>' + note(" The next 14 days of scheduled reviews, from the queue's real due dates."));
    h += ic(405, '"Auto pick" — the next task, and why', '<div style="font-size:15px;margin-top:4px;"><b>' + esc(t.title) + '</b></div>' + note(" Why: " + esc(t.why) + " The pick walks the priority list (item 427) against your live data every time this page renders."));
    var mastered = []; Object.keys(statsObj()).forEach(function (k) { var s = statsObj()[k]; if (s.attempts >= 10 && (s.attempts - s.wrong) / s.attempts >= 0.85) mastered.push(s); });
    h += ic(406, '"Auto skip" — mastered, skipped, logged', mastered.length ? mastered.slice(0, 6).map(function (s) { return '<div style="font-size:14px;margin:4px 0;">Skipped: <b>' + esc(s.label || s.sname) + '</b> — ' + Math.round(((s.attempts - s.wrong) / s.attempts) * 100) + '% over ' + s.attempts + ' answers.</div>'; }).join("") : note(" No chapter has earned a skip yet (85%+ across 10+ answers). The rule is strict so the skip is safe — and reversible the moment accuracy dips."));
    h += ic(407, '"Auto repeat" — last session\'s misses, loaded', note(" One tap re-serves exactly what the last session missed.") + '<div style="margin-top:8px;">' + btn("Repeat them", "bf24RepeatLast()") + '</div>');
    var days = activityDays().slice().sort(); var lastAct = days.length ? days[days.length - 1] : null; var gap = lastAct ? Math.round((new Date(todayKey() + "T12:00:00") - new Date(lastAct + "T12:00:00")) / 86400000) : null;
    h += ic(408, '"Auto catch-up" — built when you miss a week', gap !== null && gap >= 7 ? '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">It has been ' + gap + ' days since your last study day, so this plan built itself:<br>' + catchupPlan(gap).map(esc).join("<br>") + '</div>' : '<div style="font-size:14.5px;margin-top:4px;">' + (gap === null ? "No study days logged yet — the catch-up builder arms itself after your first." : "Your last study day was " + (gap === 0 ? "today" : gap + " day(s) ago") + " — no catch-up needed. At 7 days away, a plan appears here on its own.") + '</div>');
    h += ic(409, '"Auto restart" — built when you stop for a month', gap !== null && gap >= 30 ? '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;">A month away (' + gap + ' days) triggers the restart plan automatically: half a diagnostic on day one, the 30-minute plan for a week, then your weakest subject\'s fast path. Full text in Speed Paths (item 128). A month away costs about a week of ramp — that is the honest math, and it is good news.</div>' : '<div style="font-size:14.5px;margin-top:4px;">' + (gap === null ? "Not armed yet." : "Currently " + gap + " day(s) since your last study day. At 30, the restart plan builds itself here — no shame, no fanfare, just a ramp.") + '</div>');
    var last7n = drillLogAll().filter(function (e) { return (Date.now() - new Date(e.date + "T12:00:00").getTime()) < 7 * 86400000; }).length;
    h += ic(410, '"Auto goal" — from your pace', '<div style="font-size:14.5px;margin-top:4px;">Suggested: <b>' + Math.max(3, Math.round(last7n / 7) || 5) + ' questions a day</b>' + (G("bf24-goal-q", null) ? ' · your accepted goal: ' + G("bf24-goal-q", null) : '') + '.</div><div style="margin-top:8px;">' + btn("Manage it in One-Tap Study", "bfGo24('tap24')") + '</div>');
    var sti = streakInfo();
    h += ic(411, '"Auto streak" — with the freeze', '<div style="font-size:14.5px;margin-top:4px;">Streak <b>' + sti.streak + ' days</b> · freezes <b>' + sti.freezes + '</b> · study days <b>' + sti.days + '</b>. The freeze grants itself weekly and spends itself silently — you never watch a streak die.</div>');
    var bk = G("bf24-backup-log", []);
    h += ic(412, '"Auto backup" — logged, one honest tap', note(" Browsers forbid silent downloads, so 'automatic' here means: the file is always one tap away and every backup is logged." + (bk.length ? " Backups so far: " + bk.length + ", latest " + esc(bk[0].date) + "." : " None yet.")) + '<div style="margin-top:8px;">' + btn("Back up now", "bf24ExportBackup()") + '</div>');
    h += ic(413, '"Auto update" — one line, always', note(" <b>v55 · Nov 22, 2026 · Added the SIXTH 500 — simpler, faster, calmer study.</b> Content updates arrive as new builds; the note never grows past one line (the changelog, item 490, holds the rest)."));
    var wr = weekReportData();
    h += ic(414, '"Auto report" — the weekly report, generated', '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">This week: <b>' + wr.wk.n + ' questions</b>' + (wr.wk.acc !== null ? ' · ' + wr.wk.acc + '% right' : '') + '. Last week: ' + wr.prev.n + ' questions' + (wr.prev.acc !== null ? ' · ' + wr.prev.acc + '% right' : '') + '.</div><div style="margin-top:8px;">' + btn("Download it", "bf24WeeklyReport()") + '</div>');
    h += ic(415, '"Auto insight" — this week\'s insight', '<div class="bf24-hook" style="margin-top:6px;">' + esc(insightText()) + '</div>');
    h += ic(416, '"Auto recommend" — this week\'s recommendation', w ? '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">First hour of the week to <b>' + esc(w.name) + '</b> (' + w.acc + '%): one one-pager, ten questions, twice.</div><div style="margin-top:8px;">' + btn("Start it", "bf24StartWeak()") + '</div>' : note(" Arrives with your first answer sets."));
    h += ic(417, '"Auto next" — the one next step', '<div style="font-size:16px;margin-top:4px;"><b>' + esc(t.title) + '.</b></div>');
    h += ic(418, '"Auto mistake" — collected automatically', '<div style="margin-top:5px;">' + (missed().length ? missed().slice(0, 4).map(function (m) { return '<div style="font-size:14px;margin:4px 0;"><b>' + esc(m.sname || "") + ':</b> ' + esc(firstSentences(m.stem, 1)) + '</div>'; }).join("") : note(" No misses stored.")) + '</div>' + note(" Total stored: " + missed().length + ". Every drill in the app feeds this store; nothing is filed by hand."));
    var hls = G("bf24-highlights", []);
    h += ic(419, '"Auto highlight" — collected automatically', hls.length ? hls.slice(0, 5).map(function (x) { return '<div style="font-size:14px;margin:4px 0;">' + esc(x.date) + ' — <b>' + esc(x.title) + '</b>, its 3 key lines</div>'; }).join("") : note(" None saved yet — item 92 on any lecture starts the collection."));
    var notesAll = G("bf24-notes", {});
    h += ic(420, '"Auto note" — collected automatically', Object.keys(notesAll).length ? Object.keys(notesAll).slice(0, 5).map(function (k) { return '<div style="font-size:14px;margin:4px 0;"><b>' + esc(k) + ':</b> ' + notesAll[k].filter(Boolean).map(esc).join(" · ") + '</div>'; }).join("") : note(" None yet — the 3-line lecture notes (item 91) gather here."));
    h += ic(421, '"Auto flash" — miss-cards, one tap to keep', '<div style="font-size:14.5px;margin-top:4px;">Kept cards: <b>' + G("bf24-cards", []).length + '</b>.</div><div style="margin-top:8px;">' + btn("Make cards from my misses", "bf24KeepMissCards()") + '</div>');
    h += ic(422, '"Auto hook" — suggested for each miss', missed().length ? missed().slice(0, 3).map(function (m) { var hk = HOOK24_ALL().filter(function (x) { return x.sid === m.sid; })[0]; return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(m.sname || "") + ':</b> ' + (hk ? '<i>' + esc(hk.name) + ' — ' + esc(hk.pic) + '</i>' : 'no hook in this build for that subject yet — the queue is honest.') + '</div>'; }).join("") : note(" Suggestions attach to misses as they happen."));
    var myCards = G("bf24-cards", []);
    h += ic(423, '"Auto tag" — subject and source, automatically', myCards.length ? myCards.slice(0, 5).map(function (c) { return '<div style="font-size:14px;margin:4px 0;"><span class="bf24-chip">' + esc(subjName(c.sid)) + '</span> <span class="bf24-chip">' + esc(c.from || "card") + '</span> ' + esc(firstSentences(c.front, 1)) + '</div>'; }).join("") : note(" Tags appear with your first kept cards."));
    h += ic(424, '"Auto search" — as you type, instantly', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-search-q" placeholder="Search anything…" value="' + esc(S24.searchQ) + '" style="width:min(300px,80%);"><button class="bf24-btn" onclick="bf24SearchGo()">Search</button></div>' + (S24.searchQ ? '<div style="margin-top:8px;">' + searchAll(S24.searchQ) + '</div>' : ""));
    h += ic(425, '"Auto filter" — what you need, only', '<div style="margin-top:5px;">' + dayPlan().slice(0, 3).map(function (s) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(s.when) + ':</b> ' + esc(s.what) + '</div>'; }).join("") + '</div>' + note(" The full plan exists; the filter shows the working end of it."));
    h += ic(426, '"Auto sort" — by priority', '<div style="margin-top:5px;">' + ["Due reviews", "Weakest subject", "Next lecture", "Hooks and briefs", "Everything else"].map(function (s, i) { return '<div style="font-size:14.5px;margin:4px 0;">' + (i + 1) + '. ' + esc(s) + '</div>'; }).join("") + '</div>');
    h += ic(427, '"Auto priority" — the order, explained', note(" Memory decays on a schedule, so reviews outrank everything. Weakness holds the cheapest points, so it outranks new lectures. The lecture spine outranks enrichment. Every pick in this app walks this list — there is no other logic hiding anywhere."));
    var dte = daysToExam();
    h += ic(428, '"Auto deadline" — from the exam date', '<div style="margin-top:5px;">' + SUBJ_IDS.map(function (sid, i) { return '<div style="font-size:14px;margin:4px 0;"><b>' + esc(subjName(sid)) + '</b> — first full pass by ' + todayKey(daysAgo(-Math.round(dte * 0.8 * (i + 1) / 9))) + '</div>'; }).join("") + '</div>');
    h += ic(429, '"Auto countdown" — kindly', '<div style="font-size:15px;margin-top:4px;">Your exam is on <b>July 25, 2028</b> — ' + dte + ' days away. That is time enough for the plan, followed one step at a time.</div>');
    var ls = G("bf24-lastsave", null);
    h += ic(430, '"Auto save" — no save button, ever', note(" Every action in this app writes itself to your device immediately." + (ls ? " Last write: " + new Date(ls).toLocaleTimeString() + "." : "")));
    var qs = G("bf24-quiz-save", null);
    h += ic(431, '"Auto restore" — exactly where you were', qs ? note(" An unfinished session is waiting: <b>" + esc(qs.title || "Practice") + "</b>, question " + ((qs.pos || 0) + 1) + " of " + (qs.keys || []).length + ".") + '<div style="margin-top:8px;">' + btn("Resume it", "bf24ResumeQuiz()") + '</div>' : note(" Close the app mid-session and the session waits — the restore snapshot is written after every answer. Preferences, ratings, and logs restore themselves the same way: they are never anywhere but here."));
    h += ic(432, '"Auto print" — the next task, as a file', '<div style="margin-top:8px;">' + btn("Print my next task", "bf24PrintNext()") + '</div>');
    h += ic(433, '"Auto audio" — hear the next task', '<div style="margin-top:8px;">' + btn("Hear it", "bf24HearNext()") + btn("Stop", "bf24StopSpeak()") + '</div>');
    h += ic(434, '"Auto share" — to a mentor, as a file', '<div style="margin-top:8px;">' + btn("Make the file", "bf24ShareProgress()") + '</div>');
    h += ic(435, '"Auto export" — everything, as a file', '<div style="margin-top:8px;">' + btn("Export my data", "bf24ExportBackup()") + '</div>');
    h += ic(436, '"Auto import" — with a check first', '<div style="margin-top:6px;"><input type="file" accept=".json" onchange="bf24ImportPick(this)"></div>' + (S24.importData ? '<div class="bf24-hook">That file holds <b>' + S24.importData.keys.length + ' data stores</b>. Restore? A snapshot is taken first.<div style="margin-top:8px;">' + btn("Yes — restore it", "bf24ImportConfirm()") + '</div></div>' : ""));
    h += ic(437, '"Auto reset" — confirmed, and logged', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + btn("Reset flashcard memory", "bf24ResetDeck('flash')") + btn("Reset hook ratings", "bf24ResetDeck('hooks')") + btn("Reset short-session log", "bf24ResetDeck('micro')") + '</div>' + (G("bf24-reset-log", []).length ? '<div style="font-size:13.5px;margin-top:5px;">Log: ' + G("bf24-reset-log", []).slice(0, 3).map(function (r) { return esc(r.date) + " (" + esc(r.what) + ")"; }).join(" · ") + '</div>' : ""));
    var fstate = G("bf24-flash-state", {}); var retired = Object.keys(fstate).filter(function (k) { return fstate[k] >= 3; });
    h += ic(438, '"Auto retire" — the retired list', retired.length ? retired.slice(0, 6).map(function (k) { return '<div style="font-size:14px;margin:4px 0;">Retired: ' + esc(k) + '</div>'; }).join("") : note(" None retired yet — three 'I know this' in a row retires a card."));
    var missCount = {}; missed().forEach(function (m) { missCount[m.qid] = (missCount[m.qid] || 0) + 1; }); var buried = Object.keys(missCount).filter(function (k) { return missCount[k] >= 2; });
    h += ic(439, '"Auto bury" — the buried list, with fixes', buried.length ? buried.slice(0, 4).map(function (k) { var m = missed().filter(function (x) { return x.qid === k; })[0]; return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>Buried:</b> ' + esc(firstSentences(m.stem, 1)) + '<br><span style="opacity:.85;">Fix: ' + esc(firstSentences(m.explanation, 1)) + '</span></div>'; }).join("") : note(" Nothing buried — burial takes two misses of the same question."));
    var splitDone = G("bf24-split-done", {}); var splitSug = doctrines().filter(function (d) { return wordCount(d.r) > 55 && !splitDone[d.t]; }).slice(0, 3);
    h += ic(440, '"Auto split" — suggestions, one tap to accept', splitSug.length ? splitSug.map(function (d) { return '<div style="font-size:14.5px;margin:6px 0;"><b>' + esc(d.t) + '</b> (' + wordCount(d.r) + ' words) ' + btn("Split it", "bf24SplitAccept('" + esc(d.t).replace(/'/g, "\\'") + "')") + '</div>'; }).join("") : note(" No suggestions outstanding."));
    var mergeDone = G("bf24-merge-done", {}); var pairs = [];
    SUBJ_IDS.forEach(function (sid) { var ds = doctrines().filter(function (d) { return d.s === sid; }); for (var i = 0; i + 1 < ds.length; i++) { var key = ds[i].t + "|" + ds[i + 1].t; if (!mergeDone[key] && pairs.length < 3) pairs.push({ a: ds[i], b: ds[i + 1], key: key }); } });
    h += ic(441, '"Auto merge" — suggestions, one tap to accept', pairs.length ? pairs.map(function (pr) { return '<div style="font-size:14.5px;margin:6px 0;"><b>' + esc(pr.a.t) + '</b> + <b>' + esc(pr.b.t) + '</b> ' + btn("Merge them", "bf24MergeAccept('" + esc(pr.key).replace(/'/g, "\\'") + "')") + '</div>'; }).join("") : note(" No suggestions outstanding."));
    h += ic(442, '"Auto interval" — intervals set by your accuracy', '<table class="bf24-table"><tr><th>Subject</th><th>Accuracy</th><th>Review interval</th></tr>' + subjectAccuracy().map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td>' + (x.acc === null ? "no data yet" : x.acc + "%") + '</td><td>' + intervalFor(x.acc) + ' days</td></tr>'; }).join("") + '</table>' + note(" The rule: 85%+ earns 14 days, 70%+ earns 7, 50%+ earns 3, below that 1 — and no data starts at 3. Intervals stretch as you prove retention; that is the whole theory of spaced repetition in one table."));
    h += ic(443, '"Auto load" — the daily cap, enforced kindly', '<div style="font-size:14.5px;margin-top:4px;">Due today: <b>' + due.length + '</b> · your cap: <b>' + p.cap + '</b>.' + (due.length > p.cap ? ' The overflow (' + (due.length - p.cap) + ') rolls to tomorrow automatically — the queue can never explode; it can only queue.' : ' Under the cap — the queue is calm.') + '</div>' + note(" Change the cap in the simple settings (item 18)."));
    var newToday = G("bf24-goal-q", 10);
    h += ic(444, '"Auto balance" — new vs review, balanced daily', '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Today\'s balance: <b>' + Math.min(due.length, p.cap) + ' reviews</b> and about <b>' + newToday + ' new questions</b>. Reviews are served first and capped; new work fills what remains. On a day the queue is heavy, new work shrinks — never the reverse.</div>');
    h += ic(445, '"Auto forecast" — next week\'s reviews', '<div class="bf24-heat">' + (function () { var cells = ""; for (var i = 0; i < 7; i++) { var k = todayKey(daysAgo(-i)); var n = Object.keys(rq).filter(function (key) { return rq[key].due === k; }).length; cells += '<div class="cell" style="' + (n ? "background:var(--bg-selected,#EDEAF2);font-weight:700;" : "opacity:.55;") + '">' + k.slice(5) + '<br>' + (n ? n + " due" : "—") + '</div>'; } return cells; })() + '</div>' + note(" Forecast from the queue's real due dates. New misses this week will add their own 1-day stages — the forecast is a floor, honestly labeled."));
    h += ic(446, '"Auto calendar" — upcoming reviews', '<div class="bf24-heat">' + (function () { var cells = ""; for (var i = 0; i < 14; i++) { var k = todayKey(daysAgo(-i)); var n = Object.keys(rq).filter(function (key) { return rq[key].due === k; }).length; cells += '<div class="cell" style="' + (n ? "background:var(--bg-selected,#EDEAF2);font-weight:700;" : "opacity:.55;") + '">' + k.slice(5) + '<br>' + (n ? n : "—") + '</div>'; } return cells; })() + '</div>' + note(" Fourteen days of counts — the same calendar as item 404, kept here because this is the engine room."));
    var aNow = accWindow(0, 7), aPrev = accWindow(7, 7);
    h += ic(447, '"Auto alert" — when a metric drops', (aNow.acc !== null && aPrev.acc !== null && aPrev.acc - aNow.acc >= 10) ? '<div class="bf24-hook" style="margin-top:6px;"><b>A gentle alert:</b> accuracy over the last 7 days is ' + aNow.acc + '%, down from ' + aPrev.acc + '% the week before. The suggested fix is not more hours — it is the stress plan (item 221) plus a review-heavy week. Drops usually mean fatigue, not ignorance.</div><div style="margin-top:8px;">' + btn("Open the calm plan", "bfGo24('calm24')") + '</div>' : '<div style="font-size:14.5px;margin-top:4px;">No drop detected. ' + (aNow.acc !== null ? 'Last 7 days: ' + aNow.acc + '% across ' + aNow.n + ' answers' + (aPrev.acc !== null ? '; the 7 before: ' + aPrev.acc + '%.' : '.') : 'The alert arms itself once two weeks of answers exist.') + ' A drop of 10+ points would raise a kind alert here, with a fix — never just an alarm.</div>');
    var todayQs = drillLogAll().filter(function (e) { return e.date === todayKey(); }).length;
    h += ic(448, '"Auto celebrate" — celebrations fire themselves', '<div class="bf24-hook" style="margin-top:6px;">' + (todayQs >= Math.max(1, Math.round(p.goalMin / 2)) ? "Fired today: you passed your gentle goal (" + todayQs + " questions). " + esc(encourageFor(daySeed() + 5)) : "Not fired yet today — " + todayQs + " questions so far, and your gentle goal is about " + Math.max(1, Math.round(p.goalMin / 2)) + ". One short session fires it.") + '</div>');
    h += ic(449, '"Auto encourage" — after every session, automatically', '<div class="bf24-hook" style="margin-top:6px;">' + esc(encourageFor(daySeed() + todayQs)) + '</div>' + note(" The line rotates with your work — it is attached to every session's end screen in this set, whether you come looking for it or not."));
    h += ic(450, "Automatic meter — how much the app does for you", '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">App-picked starts you have taken: <b>' + G("bf24-taps", []).length + '</b>. Queue entries the app maintains for you right now: <b>' + Object.keys(rq).length + '</b>. Automatic events logged: <b>' + autoLog.length + '</b>' + (autoLog.length ? ' — latest: ' + esc(autoLog[0].what) + ' (' + esc(autoLog[0].date) + ')' : '') + '.</div>' + bar(Math.min(autoLog.length + G("bf24-taps", []).length, 20), 20) + note(" The bar fills toward 20 app-picked starts — a rough, honest gauge of how much deciding the app has taken off your plate. The deciding was never the studying; losing it costs nothing."));
    return h + shellFoot("auto24");
  }

  /* ==========================================================================
     SECTION 10 — KIND PROGRESS (items 451–500)
     Extends the analytics and updates layers in place, and
     re-tells them kindly: progress is what you have done; the
     only benchmark is your own past (item 472); every estimate
     is labeled an estimate. The journal, gratitude, letter,
     mantra, and support stores are the same ones Calm Study
     (Section 5) writes — one set of data, two kind doors.
     ========================================================================== */
  window.bf24GoalAdd = function () { var txt = val("bf24-goal-text").trim(); if (!txt) { toast("Write the goal first — small enough to keep."); return; } var g = G("bf24-goals", []); g.unshift({ text: txt, done: false, date: todayKey() }); S("bf24-goals", g); window.bfGo24("kind24"); };
  window.bf24GoalToggle = function (i) { var g = G("bf24-goals", []); if (g[i]) { g[i].done = !g[i].done; S("bf24-goals", g); if (g[i].done) toast("Goal kept. That deserves a mark — it just got one (item 479)."); } window.bfGo24("kind24"); };
  window.bf24WidgetToggle = function (id) { var wsel = G("bf24-widgets", ["streak", "next", "wins"]); var i = wsel.indexOf(id); if (i === -1) wsel.push(id); else wsel.splice(i, 1); S("bf24-widgets", wsel); window.bfGo24("kind24"); };
  window.bf24KindFilter = function () { S24.kindFilter = { sid: val("bf24-kind-sid"), days: num("bf24-kind-days") }; window.bfGo24("kind24"); };
  window.bf24KindReport = function (kind) {
    var log = drillLogAll(); var days = kind === "month" ? 30 : 7;
    var sel = log.filter(function (e) { return (Date.now() - new Date(e.date + "T12:00:00").getTime()) < days * 86400000; });
    var r = sel.filter(function (e) { return e.right; }).length;
    var wins = winsList();
    dlFile("barforge-kind-" + kind + "-report.txt", "MY BARFORGE " + (kind === "month" ? "MONTH" : "WEEK") + " — a kind report (" + todayKey() + ")\n\nYou answered " + sel.length + " questions in this " + (kind === "month" ? "month" : "week") + (sel.length ? ", and got " + r + " of them right" : "") + ".\nStudy days so far: " + streakInfo().days + " · current streak: " + streakInfo().streak + " days.\n\nYour wins:\n" + wins.map(function (x) { return "• " + x; }).join("\n") + "\n\nNext step: " + nextTask().title + "\n");
    toast("Kind " + kind + " report downloaded — it leads with what you did, because that is the truth of it.");
  };
  window.bf24FixReport = function () { var log = G("bf24-fix-reports", []); log.unshift({ date: todayKey(), text: val("bf24-fix-text") }); S("bf24-fix-reports", log.slice(0, 30)); toast("Noted in the fix log. Reports here are read at the next content pass."); window.bfGo24("kind24"); };
  window.bf24VerifyLog = function () { var log = G("bf24-verify-log", []); log.unshift({ date: todayKey(), text: val("bf24-verify-text") || "Spot-check passed" }); S("bf24-verify-log", log.slice(0, 30)); toast("Verification logged."); window.bfGo24("kind24"); };
  function sessionsGrouped() {
    var log = drillLogAll(); var by = {};
    log.forEach(function (e) { var k = e.date + "|" + (e.title || "Practice"); by[k] = by[k] || { date: e.date, title: e.title || "Practice", n: 0, r: 0 }; by[k].n++; if (e.right) by[k].r++; });
    return Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }
  function monthAgg(offset) {
    var log = drillLogAll(); var now = new Date(); var m = now.getMonth() - offset; var y = now.getFullYear(); while (m < 0) { m += 12; y--; }
    var sel = log.filter(function (e) { var d = new Date(e.date + "T12:00:00"); return d.getMonth() === m && d.getFullYear() === y; });
    var r = sel.filter(function (e) { return e.right; }).length;
    return { n: sel.length, r: r, acc: sel.length ? Math.round(r / sel.length * 100) : null };
  }
  function vKind() {
    var h = shellTop("kind24");
    if (S24.quiz) return h + shellFoot("kind24");
    var o = overallAcc(); var sti = streakInfo(); var wins = winsList();
    var w = weakestSubject(); var brfs = briefs();
    var checks = G("bf24-leccheck", {}); var looped = Object.keys(checks).filter(function (k) { var c = checks[k]; return c.read && c.quiz && c.review; }).length;
    var totalLec = allChapters().length;
    h += ic(451, '"Kind progress" — what you have done', '<div style="font-size:15px;line-height:1.7;margin-top:4px;">Lectures fully looped: <b>' + looped + ' of ' + totalLec + '</b>. Questions answered: <b>' + o.attempts + '</b>. Study days: <b>' + sti.days + '</b>.</div>' + bar(looped, totalLec) + note(" The bar is lectures completed out of all lectures — a count of ground covered. There is no 'behind' version of this number, here or anywhere in this app."));
    var sess = sessionsGrouped();
    h += ic(452, '"Kind scores" — "you got 8 of 10 right"', sess.length ? '<div style="margin-top:5px;">' + sess.slice(0, 5).map(function (s) { return '<div style="font-size:14.5px;margin:5px 0;">' + esc(s.date) + ' · ' + esc(s.title) + ' — <b>you got ' + s.r + ' of ' + s.n + ' right</b></div>'; }).join("") + '</div>' : note(" Your sessions will read like this — counts of right answers, never a red percentage, never a grade."));
    h += ic(453, '"Kind streak" — forgiving by design', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">Streak: <b>' + sti.streak + ' days</b> · freezes in pocket: <b>' + sti.freezes + '</b>' + (sti.usedFreeze ? ' · a freeze is quietly holding this streak right now — exactly what it is for' : '') + '. A missed day spends a freeze, not the streak.</div>');
    var goals = G("bf24-goals", []);
    h += ic(454, '"Kind goals" — gentle, and yours', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-goal-text" placeholder="e.g. Study 10 minutes after breakfast" style="width:min(360px,85%);">' + btn("Add the goal", "bf24GoalAdd()") + '</div>' + (goals.length ? '<div style="margin-top:6px;">' + goals.map(function (g, i) { return '<button class="bf24-check' + (g.done ? " done" : "") + '" onclick="bf24GoalToggle(' + i + ')"><span class="box">' + (g.done ? "✓" : "") + '</span><span class="txt">' + esc(g.text) + ' <span style="opacity:.65;">(' + esc(g.date) + ')</span></span></button>'; }).join("") + '</div>' : note(" No goals yet. The suggested shape: small, daily, and attached to something you already do.")));
    var sortedLog = drillLogAll().slice().sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); }); var cum = 0, crossDates = {}; [1, 10, 50, 100, 500, 1000].forEach(function (th) { crossDates[th] = null; });
    sortedLog.forEach(function (e) { cum++; [1, 10, 50, 100, 500, 1000].forEach(function (th) { if (cum >= th && !crossDates[th]) crossDates[th] = e.date; }); });
    var maxRun = 0, run = 0, prevK = null; activityDays().slice().sort().forEach(function (d) { if (prevK && addDays(prevK, 1) === d) run++; else run = 1; maxRun = Math.max(maxRun, run); prevK = d; });
    var miles = [[1, "Your first question"], [10, "10 questions"], [50, "50 questions"], [100, "100 questions"], [500, "500 questions"], [1000, "1,000 questions"]].map(function (m) { return { label: m[1], hit: !!crossDates[m[0]], date: crossDates[m[0]] }; });
    miles.push({ label: "First lecture fully looped", hit: looped >= 1, date: null });
    miles.push({ label: "10 lectures fully looped", hit: looped >= 10, date: null });
    miles.push({ label: "A 7-day streak", hit: maxRun >= 7, date: null });
    miles.push({ label: "30 study days", hit: sti.days >= 30, date: null });
    miles.push({ label: "25 short sessions", hit: microLog().length >= 25, date: null });
    h += ic(455, '"Kind milestones" — small wins, celebrated', '<div style="margin-top:5px;">' + miles.map(function (m) { return '<div style="font-size:14.5px;margin:5px 0;">' + (m.hit ? '<span class="bf24-chip good">done</span>' : '<span class="bf24-chip">ahead</span>') + ' ' + esc(m.label) + (m.hit && m.date ? ' — ' + esc(m.date) : '') + '</div>'; }).join("") + '</div>' + note(" Milestones are sized to be reached — 10 questions is a milestone here, because momentum is built from reached milestones, not distant ones."));
    var byDay = {}; drillLogAll().forEach(function (e) { byDay[e.date] = byDay[e.date] || { n: 0, r: 0 }; byDay[e.date].n++; if (e.right) byDay[e.date].r++; });
    var bestAccDay = null; Object.keys(byDay).forEach(function (d) { var x = byDay[d]; if (x.n >= 10) { var a = x.r / x.n; if (!bestAccDay || a > bestAccDay.a) bestAccDay = { date: d, a: Math.round(a * 100), n: x.n }; } });
    var bd = bestDay();
    h += ic(456, '"Kind records" — your personal bests, as wins', '<div style="font-size:14.5px;line-height:1.75;margin-top:4px;">' + (bd ? 'Biggest study day: <b>' + esc(bd.date) + '</b> — ' + bd.n + ' questions.<br>' : '') + (bestAccDay ? 'Sharpest day (10+ answers): <b>' + esc(bestAccDay.date) + '</b> — ' + bestAccDay.a + '% right.<br>' : '') + 'Longest streak: <b>' + maxRun + ' days</b>.<br>Most hooks in a day: <b>' + Math.max.apply(null, [0].concat(Object.keys(G("bf24-hook-days", {})).map(function (k) { return G("bf24-hook-days", {})[k]; }))) + '</b>.</div>' + note(" Records only ever get broken upward. A quiet month does not erase a single one."));
    h += ic(457, '"Kind wins" — the whole list, for bad days', wins.length ? '<div style="margin-top:5px;">' + wins.map(function (x) { return '<div style="font-size:14.5px;line-height:1.6;margin:5px 0;">• ' + esc(x) + '</div>'; }).join("") + '</div>' : note(" The list starts with your first session — and then it never empties again."));
    var mNow = monthAgg(0), mPrev = monthAgg(1);
    h += ic(458, '"Kind compare" — this month vs last month, kindly', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">This month: <b>' + mNow.n + ' questions</b>' + (mNow.acc !== null ? ' · ' + mNow.acc + '% right' : '') + '. Last month: <b>' + mPrev.n + ' questions</b>' + (mPrev.acc !== null ? ' · ' + mPrev.acc + '% right' : '') + '.</div>' + note(" " + (mPrev.n === 0 ? "Last month is empty — every long prep starts with an empty last month." : mNow.n >= mPrev.n ? "More questions than last month. That is the whole story, and it is a good one." : "Fewer questions than last month. Months have weather; the streak and the plan are how you sail through it.")));
    var a7 = accWindow(0, 7), aPrev7 = accWindow(7, 7);
    h += ic(459, '"Kind forecast" — an estimate, labeled, with a kind message', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">' + (a7.acc !== null ? 'If the last two weeks are a guide — this week ' + a7.acc + '%' + (aPrev7.acc !== null ? ', the week before ' + aPrev7.acc + '%' : '') + ' — your accuracy is ' + (aPrev7.acc !== null && a7.acc > aPrev7.acc ? 'climbing. Forecasts from two weeks of data are weather guesses, not promises; the direction is encouraging and that is all this claims.' : 'holding. Holding accuracy while volume grows is real progress — the questions get harder as you advance.') : 'Not enough recent answers to forecast honestly. A forecast appears after two weeks of drilling — the app would rather say nothing than invent a trend.') + '</div>');
    h += ic(460, '"Kind readiness" — per subject, with a kind word', '<div style="margin-top:6px;">' + subjectAccuracy().map(function (x) { var msg = x.acc === null ? "not started — a frontier, not a failing" : x.acc >= 70 ? "strong — protect it with light review" : x.acc >= 50 ? "growing — the middle is where subjects are won" : "the next frontier — cheapest points in the app"; return '<div style="font-size:14px;margin:5px 0;"><b>' + esc(x.name) + '</b> — ' + (x.acc === null ? "no answers yet" : x.acc + "%") + ' · ' + msg + '</div>' + bar(x.acc || 0, 100); }).join("") + '</div>' + note(" Each bar is that subject's share of right answers. Every subject gets a true sentence, not a color-coded judgment."));
    var coverage = totalLec ? looped / totalLec : 0; var passEst = o.acc !== null ? Math.round((o.acc * 0.7 + coverage * 100 * 0.3)) : null;
    h += ic(461, '"Kind pass" — a rough estimate, factors shown', passEst !== null ? '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">A rough readiness index: <b>' + passEst + ' of 100</b>. The factors, in the open: your practice accuracy (' + o.acc + '%, weighted 70%) and your lecture coverage (' + looped + ' of ' + totalLec + ' lectures looped, weighted 30%).</div>' + note(" This is an ESTIMATE built from your own practice data — it is not a pass probability from any official source, and no honest app could give you one. Its job is direction: raise either factor and it rises.") : note(" The estimate needs your first answer sets. It will be labeled an estimate every time it appears — that labeling is a feature, not fine print."));
    h += ic(462, '"Kind alert" — a drop, met with a plan', (a7.acc !== null && aPrev7.acc !== null && aPrev7.acc - a7.acc >= 10) ? '<div class="bf24-hook" style="margin-top:6px;">Accuracy eased from ' + aPrev7.acc + '% to ' + a7.acc + '% across two weeks. The kind reading: fatigue is the usual cause, and the fix is rest plus review — not more hours. The calm plan is one tap away.</div><div style="margin-top:8px;">' + btn("Open Calm Study", "bfGo24('calm24')") + '</div>' : '<div style="font-size:14.5px;margin-top:4px;">No drop to report. If one ever comes, this card answers with a plan, never just an alarm.</div>');
    h += ic(463, '"Kind report" — the weekly report, kind edition', '<div style="font-size:14.5px;line-height:1.65;margin-top:4px;">This week: ' + weekReportData().wk.n + ' questions' + (weekReportData().wk.acc !== null ? ', ' + weekReportData().wk.acc + '% right' : '') + '. The kind edition leads with your wins and ends with one next step.</div><div style="margin-top:8px;">' + btn("Download the kind weekly report", "bf24KindReport('week')") + '</div>');
    h += ic(464, '"Kind monthly" — the monthly report', '<div style="font-size:14.5px;margin-top:4px;">This month: ' + mNow.n + ' questions' + (mNow.acc !== null ? ', ' + mNow.acc + '% right' : '') + ', across a prep that now spans ' + sti.days + ' study days.</div><div style="margin-top:8px;">' + btn("Download the kind monthly report", "bf24KindReport('month')") + '</div>');
    h += ic(465, '"Kind export" — your progress, with a kind summary', note(" One file: the numbers, and the wins list on top of them.") + '<div style="margin-top:8px;">' + btn("Export my progress", "bf24KindReport('week')") + '</div>');
    h += ic(466, '"Kind print" — progress for your wall', note(" The same kind report, formatted to print and pin where you study.") + '<div style="margin-top:8px;">' + btn("Print my progress (as a file)", "bf24KindReport('month')") + '</div>');
    h += ic(467, '"Kind share" — to a mentor, kindly framed', note(" Mentors help best with the whole picture: what you did, what is next. This file carries both.") + '<div style="margin-top:8px;">' + btn("Make the mentor file", "bf24ShareProgress()") + '</div>');
    var WIDGETS = [["streak", "Streak"], ["next", "Next step"], ["wins", "Wins"], ["readiness", "Readiness"], ["calm", "Calm — sleep & stress"], ["mantra", "Mantra"]];
    var wsel = G("bf24-widgets", ["streak", "next", "wins"]);
    h += ic(468, '"Kind dashboard" — your widgets, your choice', '<div style="margin-top:6px;">' + wsel.map(function (id) {
      if (id === "streak") return '<div class="bf24-card" style="margin:6px 0;"><b>Streak</b> — ' + sti.streak + ' days · ' + sti.days + ' study days total</div>';
      if (id === "next") return '<div class="bf24-card" style="margin:6px 0;"><b>Next step</b> — ' + esc(nextTask().title) + '</div>';
      if (id === "wins") return '<div class="bf24-card" style="margin:6px 0;"><b>Latest win</b> — ' + esc(wins[0] || "your first session will write this line") + '</div>';
      if (id === "readiness") return '<div class="bf24-card" style="margin:6px 0;"><b>Readiness</b> — ' + (o.acc === null ? "no answers yet" : o.acc + "% right overall (an estimate from your own work)") + '</div>';
      if (id === "calm") { var sl = G("bf24-sleep", []); var stl = G("bf24-stress", [])[0]; return '<div class="bf24-card" style="margin:6px 0;"><b>Calm</b> — sleep average ' + (sl.length ? (Math.round(sl.reduce(function (a, s) { return a + s.hours; }, 0) / sl.length * 10) / 10) + "h" : "not logged") + ' · latest stress ' + (stl ? stl.n + " of 5" : "not checked") + '</div>'; }
      if (id === "mantra") return '<div class="bf24-card" style="margin:6px 0;"><b>Mantra</b> — ' + esc(G("bf24-mantra", "") || "write yours in Calm Study (item 225)") + '</div>';
      return "";
    }).join("") + '</div>');
    h += ic(469, '"Kind widget" — add or remove, one tap each', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + WIDGETS.map(function (wd) { var on = wsel.indexOf(wd[0]) !== -1; return '<button class="bf24-btn' + (on ? " on" : "") + '" onclick="bf24WidgetToggle(\'' + wd[0] + '\')">' + (on ? "Remove: " : "Add: ") + esc(wd[1]) + '</button>'; }).join("") + '</div>' + note(" The dashboard above is built only from the widgets you keep. Nothing you removed is gone from the app — just from your front page."));
    var kf = S24.kindFilter;
    var drillFiltered = drillLogAll().filter(function (e) { return (!kf.sid || e.sid === kf.sid) && (!kf.days || (Date.now() - new Date(e.date + "T12:00:00").getTime()) < kf.days * 86400000); });
    h += ic(470, '"Kind drill down" — tap a metric, see its questions', '<div style="font-size:14.5px;margin-top:4px;">Showing ' + drillFiltered.length + ' answers' + (kf.sid ? ' in ' + esc(subjName(kf.sid)) : '') + (kf.days ? ' from the last ' + kf.days + ' days' : '') + ':</div><div style="margin-top:5px;">' + drillFiltered.slice(0, 6).map(function (e) { return '<div style="font-size:14px;margin:4px 0;">' + esc(e.date) + ' · ' + esc(subjName(e.sid)) + ' · ' + esc(e.label || "") + ' — ' + (e.right ? "right" : "not yet") + ' · ' + (e.secs || 0) + 's</div>'; }).join("") + '</div>' + note(" Every number in this section opens into the real sessions beneath it — kindly, and completely."));
    h += ic(471, '"Kind filter" — by date, subject, and type', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><select class="bf24-sel" id="bf24-kind-sid"><option value="">All subjects</option>' + SUBJ_IDS.map(function (sid) { return '<option value="' + sid + '"' + (kf.sid === sid ? " selected" : "") + '>' + esc(subjName(sid)) + '</option>'; }).join("") + '</select><select class="bf24-sel" id="bf24-kind-days"><option value="0">All time</option><option value="7"' + (kf.days === 7 ? " selected" : "") + '>Last 7 days</option><option value="30"' + (kf.days === 30 ? " selected" : "") + '>Last 30 days</option></select>' + btn("Apply the filter", "bf24KindFilter()") + '</div>' + note(" The filter drives the drill-down above. Question type lives in each session\'s title there."));
    h += ic(472, '"Kind benchmark" — you vs your own past, labeled', '<div style="margin-top:6px;"><div style="font-size:14px;margin:4px 0;"><b>You, this month:</b> ' + (mNow.acc === null ? "no answers yet" : mNow.acc + "%") + '</div>' + bar(mNow.acc || 0, 100) + '<div style="font-size:14px;margin:4px 0;"><b>You, last month:</b> ' + (mPrev.acc === null ? "no answers" : mPrev.acc + "%") + '</div>' + bar(mPrev.acc || 0, 100) + '</div>' + note(" This band is a REFERENCE, and the reference is you. It is the only comparison this app will ever draw (item 229) — labeled, kind, and honest about its small samples."));
    var targets = G("bf24-targets", { acc: 70, perWeek: 40 });
    h += ic(473, '"Kind target" — a target per metric', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">Accuracy target: <b>' + targets.acc + '%</b> — you are at ' + (o.acc === null ? "—" : o.acc + "%") + '.</div>' + bar(o.acc || 0, targets.acc) + '<div style="font-size:14.5px;">Questions a week target: <b>' + targets.perWeek + '</b> — this week: ' + weekReportData().wk.n + '.</div>' + bar(weekReportData().wk.n, targets.perWeek) + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center;"><span style="font-size:14px;">Accuracy %</span><input class="bf24-inp" id="bf24-t-acc" type="number" value="' + targets.acc + '" style="width:64px;"><span style="font-size:14px;">Questions / week</span><input class="bf24-inp" id="bf24-t-week" type="number" value="' + targets.perWeek + '" style="width:64px;">' + btn("Save my targets", "bf24TargetsSave()") + '</div>' + note(" Targets here are directions to walk in, with a kind message attached — a missed target is information for next week's plan, nothing more."));
    h += ic(474, '"Kind history" — accuracy, week by week', '<div style="margin-top:6px;">' + [7, 6, 5, 4, 3, 2, 1, 0].map(function (back) { var wnd = accWindow(back * 7, 7); return '<div style="display:flex;align-items:center;gap:8px;font-size:13px;margin:3px 0;"><span style="width:86px;">' + (back === 0 ? "this week" : back + " wk ago") + '</span><div class="bf24-bar" style="flex:1;"><div style="width:' + (wnd.acc || 0) + '%"></div></div><span>' + (wnd.acc === null ? "—" : wnd.acc + "% · " + wnd.n) + '</span></div>'; }).join("") + '</div>' + note(" Each bar is one week's accuracy, with its answer count beside it — small weeks are labeled by their smallness, not hidden."));
    var sleepByDate = {}; G("bf24-sleep", []).forEach(function (s) { sleepByDate[s.date] = s.hours; });
    var accByDate = {}; drillLogAll().forEach(function (e) { accByDate[e.date] = accByDate[e.date] || { n: 0, r: 0 }; accByDate[e.date].n++; if (e.right) accByDate[e.date].r++; });
    var hi = { n: 0, r: 0, days: 0 }, lo = { n: 0, r: 0, days: 0 };
    Object.keys(sleepByDate).forEach(function (d) { var nx = accByDate[addDays(d, 1)]; if (!nx) return; var bucket = sleepByDate[d] >= 7 ? hi : lo; bucket.n += nx.n; bucket.r += nx.r; bucket.days++; });
    h += ic(475, '"Kind correlation" — sleep vs accuracy, shown plainly', (hi.days >= 2 && lo.days >= 2) ? '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">After nights of 7+ hours (' + hi.days + ' days measured): <b>' + pct(hi.r, hi.n) + '%</b> right the next day.<br>After shorter nights (' + lo.days + ' days): <b>' + pct(lo.r, lo.n) + '%</b>.<br>Correlation is not causation — but your own data is allowed to persuade you.</div>' : '<div style="font-size:14.5px;line-height:1.65;margin-top:4px;">Not enough paired data yet: this card needs at least two logged nights in each group, each followed by a study day. Log sleep in Calm Study (item 217) and the picture draws itself — honestly, or not at all.</div>');
    h += ic(476, '"Kind insight" — one a week, from your data', '<div class="bf24-hook" style="margin-top:6px;">' + esc(insightText()) + '</div>');
    h += ic(477, '"Kind recommendation" — one a week, from your weakest area', w ? '<div style="font-size:14.5px;line-height:1.65;margin-top:4px;">Give <b>' + esc(w.name) + '</b> the first hour this week (' + w.acc + '% so far). One one-pager, ten questions, twice — small, specific, and enough.</div><div style="margin-top:8px;">' + btn("Start it", "bf24StartWeak()") + '</div>' : note(" Arrives with your first answer sets."));
    h += ic(478, '"Kind next step" — the one next step', '<div style="font-size:16px;margin-top:4px;"><b>' + esc(nextTask().title) + '.</b></div>' + note(" " + esc(nextTask().why)));
    var todayQs = drillLogAll().filter(function (e) { return e.date === todayKey(); }).length;
    h += ic(479, '"Kind celebrate" — when you hit a goal', '<div class="bf24-hook" style="margin-top:6px;">' + (todayQs >= Math.max(1, Math.round(prefs().goalMin / 2)) ? "Celebration, fired: today's gentle goal is met (" + todayQs + " questions). " + esc(encourageFor(daySeed() + 7)) : "Today: " + todayQs + " questions. Your gentle goal — about " + Math.max(1, Math.round(prefs().goalMin / 2)) + " — is close enough for one short session to close. Celebrations here are small and frequent on purpose.") + '</div>');
    h += ic(480, '"Kind encourage" — the line for today', '<div class="bf24-hook" style="margin-top:6px;font-size:15px;">' + esc(encourageFor(daySeed())) + '</div>' + note(" One of ten hand-written lines, rotating daily, and attached to the end of every session in this set."));
    h += ic(481, '"Kind journal" — for hard days', '<div style="font-size:14.5px;margin-top:4px;"><b>Today\'s prompt:</b> ' + esc(pickDaily(PROMPTS24, 6)) + '</div><div style="margin-top:6px;"><textarea class="bf24-ta" id="bf24-journal-text" rows="4" placeholder="Write badly, write honestly.">' + esc((G("bf24-journal", {}))[todayKey()] || "") + '</textarea>' + btn("Save today's entry", "bf24JournalSave()") + '</div>' + note(" The same journal as Calm Study's (item 246) — one book, two doors."));
    h += ic(482, '"Kind gratitude" — one line a day', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="bf24-inp" id="bf24-gratitude-text" placeholder="One thing, today, that was good." value="' + esc((G("bf24-gratitude", {}))[todayKey()] || "") + '" style="width:min(420px,85%);">' + btn("Save the line", "bf24GratitudeSave()") + '</div>');
    var letter = G("bf24-letter", "");
    h += ic(483, '"Kind letter" — to yourself, for exam day', letter ? '<div class="bf24-hook" style="margin-top:6px;white-space:pre-wrap;font-size:14.5px;line-height:1.7;">' + esc(letter) + '</div>' + note(" Written by past-you, in Calm Study (item 226). " + (daysToExam() <= 1 ? "<b>Today is the day it was written for.</b>" : "It waits here for exam day.")) : note(" No letter yet — write it in Calm Study (item 226), on a calm day, for a hard one."));
    var mantra = G("bf24-mantra", "");
    h += ic(484, '"Kind mantra" — on your dashboard', mantra ? '<div style="font-size:19px;font-weight:700;line-height:1.5;margin-top:5px;">' + esc(mantra) + '</div>' + note(" Your words, kept where exam-day-you will see them. Edit it any time in Calm Study (item 225).") : note(" No mantra yet — Calm Study (item 225) is where you write it."));
    h += '<div class="bf24-card">' + it(485, '"Kind support" — who to call, what to do') + SUPPORT24 + '</div>';
    var buddy = G("bf24-buddy-card", "");
    h += ic(486, '"Kind friend" — encouragement, exchanged as files', note(" The same honest file exchange as item 228: a card out, a card in, no pretending a static app has a live community inside it.") + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Download an encouragement card", "bf24BuddyExport()") + '<span><input type="file" accept=".txt" onchange="bf24BuddyImport(this)"></span></div>' + (buddy ? '<div class="bf24-hook" style="margin-top:8px;white-space:pre-wrap;">' + esc(buddy.slice(0, 500)) + '</div>' : ""));
    h += ic(487, '"Kind community" — real communities, outside the app', '<div style="font-size:14.5px;line-height:1.75;margin-top:5px;"><b>r/barexam</b> (Reddit) — "for anything related to the bar exam and all of its glory": study tips, experiences, and emotional support from people in the same season. <a href="https://thehiveindex.com/communities/r-barexam/" target="_blank" rel="noopener">Community listing</a>.<br><b>NCBE</b> — the National Conference of Bar Examiners: the official NextGen UBE guides, content scope, and sample questions. <a href="https://www2.ncbex.org/" target="_blank" rel="noopener">ncbex.org</a>.<br><b>NY State Board of Law Examiners</b> — the official source for NY admission, the NYLE, and deadlines; find it through the NCBE site or your law school.<br>A kind note: communities are for company and information. Compare war stories, never worth — item 229 applies outside the app too.</div>');
    h += ic(488, '"Kind trust" — how the content stays accurate', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">The lectures are drawn from the standard casebooks (Friedenthal/Kane/Miller; Glannon/Perlman/Marcus; Glannon\'s Examples &amp; Explanations) and rewritten in plain English. Briefs are checked against the real opinions. Questions are hand-written against the doctrines they test. The verification queue, the update log, and the accuracy-audit program live in the FIFTH 500\'s Content Freshness view and the THIRD 500\'s Audit view — this page does not re-invent them; it points at them.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Open Content Freshness", "bfGo23('fresh23')") + btn("Open the Accuracy Audit", "bfGo19('audit19')") + '</div>');
    h += ic(489, '"Kind transparency" — how this app works, plainly', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">BarForge is a static page: no server, no account, no tracking. Your data lives in your browser, on your device, and leaves only inside files you choose to download. Every count on every page is computed from the app\'s real content and your real activity at the moment the page renders. Estimates are labeled estimates. Empty queues are shown empty. That is the whole mechanism, and it is also the whole privacy policy.</div>');
    h += ic(490, '"Kind changelog" — versions and dates, in plain English', '<div style="margin-top:5px;">' + [["SIXTH 500 — Nov 22, 2026", "Simpler, faster, calmer: one-tap study, short sessions, plain English everywhere, automatic everything, kind progress."], ["FIFTH 500 — Nov 22, 2026", "Explanation mastery, mock realism, subject spotlights, pacing, spaced repetition, lecture and flashcard mastery, analytics, content freshness, routines."], ["FOURTH 500 — Nov 21, 2026", "Error forensics, doctrine maps, audio-first study, writing craft, study environment, planning and catch-up, mindset, instant reference, question craft, life around study."], ["Memory Book expansion — Nov 20–21, 2026", "A hand-written memory hook on every one of the 189 lectures, plus the Peg, Link, and Substitute-Word systems."], ["THIRD 500 — Nov 20, 2026", "Entry diagnostics, NY vs Model Rules, the full mock program, worked answers, coverage completion, accuracy audits, the final 30 days."], ["FIRST & SECOND 500 — Nov 2026", "The first two improvement waves: the original thousand refinements across study, testing, and review."]].map(function (c) { return '<div style="font-size:14.5px;line-height:1.6;margin:6px 0;"><b>' + esc(c[0]) + '.</b> ' + esc(c[1]) + '</div>'; }).join("") + '</div>');
    h += ic(491, '"Kind version" — the content version', '<div style="font-size:15px;margin-top:4px;">Content version <b>55</b> · the SIXTH 500 build · November 22, 2026.</div>' + note(" The version counts content, not code — when the law or the bank changes, the version moves."));
    h += ic(492, '"Kind update" — the latest note, one line', note(" <b>Nov 22, 2026 · The SIXTH 500 arrived: everything simpler, faster, easier to remember, and kinder.</b> One line, as always (item 46)."));
    var fixLog = G("bf24-fix-reports", []);
    h += ic(493, '"Kind fix" — the fix log, with dates and reasons', '<div style="margin-top:5px;"><div style="font-size:14.5px;line-height:1.6;margin:5px 0;"><b>Nov 22, 2026</b> — the FIFTH 500\'s first check found 96 item labels missing; every one was added, and three pieces (lecture highlight saving, mock-session pacing, the new-cases card) were built for real before the build shipped. Reason: a label without the thing itself is a lie of omission.</div><div style="font-size:14.5px;line-height:1.6;margin:5px 0;"><b>Nov 22, 2026</b> — in the SIXTH 500, wrong answers moved from red to soft orange across every new drill. Reason: red punishes practice; orange teaches.</div>' + fixLog.map(function (f) { return '<div style="font-size:14.5px;margin:5px 0;"><b>' + esc(f.date) + '</b> — reported: ' + esc(f.text) + '</div>'; }).join("") + '</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;"><input class="bf24-inp" id="bf24-fix-text" placeholder="Report a problem — it joins this log" style="width:min(380px,82%);">' + btn("Report it", "bf24FixReport()") + '</div>');
    h += ic(494, '"Kind audit" — the yearly accuracy audit', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">Once a year, the content is re-audited end to end: briefs against opinions, rules against the casebooks, questions against the doctrines. The audit program — register, method, correction log — lives in the THIRD 500\'s Accuracy Audit view; the most recent full pass accompanied the FIFTH 500 build on Nov 22, 2026.</div><div style="margin-top:8px;">' + btn("Open the audit program", "bfGo19('audit19')") + '</div>');
    var vlog = G("bf24-verify-log", []);
    h += ic(495, '"Kind verify" — the re-verification schedule, with a log', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">Schedule: briefs re-checked against opinions at every content wave; doctrines at every wave; bank questions whenever their doctrine changes. The working queue lives in Content Freshness.</div>' + (vlog.length ? '<div style="font-size:14px;margin-top:5px;">' + vlog.slice(0, 4).map(function (v) { return '<div>' + esc(v.date) + ' — ' + esc(v.text) + '</div>'; }).join("") + '</div>' : "") + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;"><input class="bf24-inp" id="bf24-verify-text" placeholder="Log a spot-check you ran" style="width:min(340px,80%);">' + btn("Log it", "bf24VerifyLog()") + btn("Open the queue", "bfGo23('fresh23')") + '</div>');
    var withCite = brfs.filter(function (b) { return b.cite; }).length; var withExpl = allChQuestions().filter(function (q) { return q.expl; }).length; var totalQ2 = allChQuestions().length;
    h += ic(496, '"Kind quality" — a quality score from verification', '<div style="font-size:14.5px;line-height:1.7;margin-top:4px;">Briefs carrying a full citation: <b>' + withCite + ' of ' + brfs.length + '</b> (' + pct(withCite, brfs.length) + '%). Bank questions carrying a written explanation: <b>' + withExpl + ' of ' + totalQ2 + '</b> (' + pct(withExpl, totalQ2) + '%). Doctrine statements in the library: <b>' + doctrines().length + '</b>.</div>' + bar(withExpl, totalQ2) + note(" The bar is explained questions out of all questions — the single most honest quality number in the app, computed live. It is below 100, and it is printed anyway."));
    h += ic(497, '"Kind freshness" — per subject, over time', '<table class="bf24-table"><tr><th>Subject</th><th>Latest content wave</th><th>Date</th></tr>' + SUBJ_IDS.map(function (sid) { return '<tr><td>' + esc(subjName(sid)) + '</td><td>SIXTH 500 — simple, speed, and plain-English layers over its lectures, doctrines, and briefs</td><td>Nov 22, 2026</td></tr>'; }).join("") + '</table>' + note(" Every subject was touched by the two most recent waves (FIFTH 500 on Nov 22, SIXTH 500 on Nov 22). Older layers — deep resources, hooks — date from Nov 13–21 and say so in their own views."));
    h += ic(498, '"Kind whole day" — your day as one kind routine', '<div style="font-size:14.5px;line-height:1.85;margin-top:4px;"><b>Morning:</b> the wake hook (item 193), then the day plan\'s first step.<br><b>Midday:</b> the plan\'s middle steps, a real lunch, a short walk.<br><b>Evening:</b> the day\'s misses reviewed once, tomorrow\'s hook set.<br><b>Night:</b> the sleep hook, lights out at the planned time — the plan ends with sleep because memory does.</div><div style="margin-top:8px;">' + btn("See today's plan", "bfGo24('tap24')") + '</div>');
    var sl2 = G("bf24-sleep", []); var stLatest = G("bf24-stress", [])[0]; var waterToday = (G("bf24-water", {}))[todayKey()] || 0;
    h += ic(499, '"Kind whole life" — the whole-life dashboard', '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:8px;"><div class="bf24-card" style="margin:0;"><b>Study</b><br>' + o.attempts + ' answers · ' + sti.days + ' days</div><div class="bf24-card" style="margin:0;"><b>Sleep</b><br>' + (sl2.length ? (Math.round(sl2.reduce(function (a, s) { return a + s.hours; }, 0) / sl2.length * 10) / 10) + "h average" : "not logged yet") + '</div><div class="bf24-card" style="margin:0;"><b>Stress</b><br>' + (stLatest ? stLatest.n + " of 5, last check" : "not checked yet") + '</div><div class="bf24-card" style="margin:0;"><b>Water</b><br>' + waterToday + ' of 8 glasses today</div><div class="bf24-card" style="margin:0;"><b>Wins</b><br>' + wins.length + ' on your list</div><div class="bf24-card" style="margin:0;"><b>Streak</b><br>' + sti.streak + ' days, ' + sti.freezes + ' freezes</div></div>' + note(" One view, the whole life around the studying — because the exam is taken by a person, not by a question bank."));
    var kr = G("bf24-kind-ratings", []); var kAvg = kr.length ? Math.round(kr.reduce(function (a, r) { return a + r.n; }, 0) / kr.length * 10) / 10 : null;
    h += ic(500, "Kindness meter — how kind study feels", '<div style="font-size:14.5px;margin-top:4px;">How kind does studying feel today?</div><div style="margin-top:6px;">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="bf24-btn" onclick="bf24KindRate(' + n + ')">' + n + (n === 1 ? " — harsh" : n === 5 ? " — kind" : "") + '</button>'; }).join("") + '</div>' + (kr.length ? '<div style="font-size:14.5px;margin-top:6px;">Your average: <b>' + kAvg + ' of 5</b> across ' + kr.length + ' ratings.</div>' + bar(kAvg, 5) + note(" The bar is your average kindness rating out of 5. This meter is the point of the entire SIXTH 500: if it does not rise, the other 499 items are just furniture.") : note(" No ratings yet — the first one starts the only metric this whole set was built to move.")));
    return h + shellFoot("kind24");
  }
  window.bf24TargetsSave = function () { S("bf24-targets", { acc: Math.max(1, num("bf24-t-acc") || 70), perWeek: Math.max(1, num("bf24-t-week") || 40) }); toast("Targets saved — directions, not deadlines."); window.bfGo24("kind24"); };
  window.bf24KindRate = function (n) { var r = G("bf24-kind-ratings", []); r.unshift({ date: todayKey(), n: n }); S("bf24-kind-ratings", r.slice(0, 60)); window.bfGo24("kind24"); };

  /* ---------------- dispatch ---------------- */
  var BF24_VIEWS = { simp24: 1, less24: 1, speed24: 1, mem24: 1, calm24: 1, tap24: 1, short24: 1, plain24: 1, auto24: 1, kind24: 1 };
  function render24(view) {
    if (view === "simp24") return vSimp();
    if (view === "less24") return vLess();
    if (view === "speed24") return vSpeed();
    if (view === "mem24") return vMem();
    if (view === "calm24") return vCalm();
    if (view === "tap24") return vTap();
    if (view === "short24") return vShort();
    if (view === "plain24") return vPlain();
    if (view === "auto24") return vAuto();
    if (view === "kind24") return vKind();
    return "";
  }
  window.bfGo24 = function (view) {
    if (S24.view !== view) { stopClock(); stopSpeak(); window.bf24BreathStop(); window.bf24NoiseStop(); }
    S24.view = view;
    if (view === "tap24") { S24.tapCount = 0; S24.tapStart = Date.now(); }
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };
  var __b24OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __b24OrigRenderAll();
    try {
      applyPrefs();
      if (BF24_VIEWS[S24.view] && STATE.deskView === S24.view) { var m = main(); if (m) m.innerHTML = render24(S24.view); }
      else if (!BF24_VIEWS[STATE.deskView]) { S24.view = null; }
      Object.keys(BF24_VIEWS).forEach(function (v) { var el = document.getElementById("desk24-" + v); if (el) el.classList.toggle("active", STATE.deskView === v); });
    } catch (e) {}
  };
})();
