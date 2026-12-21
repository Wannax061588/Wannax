// BarForge — NextGen Bar Exam Simulator (New York, July 2028 format).
// Three 3-hour sessions; each session: 40 standalone MCQs + 2 Integrated Question Sets
// + 1 performance task. Two MCQ types: select-one (4 options) and select-two (6 options,
// exactly 2 correct, partial credit for 1 of 2). In a full sitting, 20 standalone MCQs
// and 1 Integrated Set are unscored pretest items, as on the real exam.
// Practice modes give instant green/red feedback; exam sessions are scored at the end,
// like the real thing. All state is in-memory for the sitting only.
(function () {
  var SIM = { mode: null, sessions: [], si: 0, items: [], idx: 0, answers: {}, self: {}, timer: null, deadline: 0, submitted: false, pretestSolo: {}, pretestIQS: -1, mock: false, breakTimer: null, breakDeadline: 0, ptPts: {} };

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function main() { return document.getElementById("main-center-container"); }
  function letters(n) { return "ABCDEF".slice(0, n); }

  // ---------- pools ----------
  function soloPool() {
    var pool = [];
    (window.SIM_SOLO || []).forEach(function (q) { pool.push(q); });
    (window.SIM_BANK || []).forEach(function (q) { pool.push(q); });
    return pool;
  }
  function drawStandalone(n, usedStems) {
    var pool = soloPool().filter(function (q) { return !usedStems[q.stem]; });
    var twos = shuffle(pool.filter(function (q) { return q.kind === "two"; }).slice());
    var ones = shuffle(pool.filter(function (q) { return q.kind === "one"; }).slice());
    var picked = [];
    var nTwo = Math.min(10, twos.length, n);
    for (var i = 0; i < nTwo; i++) picked.push(twos[i]);
    for (var j = 0; picked.length < n && j < ones.length; j++) picked.push(ones[j]);
    for (var k = nTwo; picked.length < n && k < twos.length; k++) picked.push(twos[k]);
    picked.forEach(function (q) { usedStems[q.stem] = 1; });
    return shuffle(picked);
  }

  // ---------- session assembly ----------
  // A session item: {type:'solo'|'iqs'|'pt', ...}
  function buildSession(usedStems, usedIQS, usedPT) {
    var items = [];
    drawStandalone(40, usedStems).forEach(function (q) { items.push({ type: "solo", q: q }); });
    var iqsPool = shuffle((window.SIM_IQS || []).filter(function (s, i) { return !usedIQS[i]; }).map(function (s) { return s; }));
    // track indices properly:
    var idxs = shuffle((window.SIM_IQS || []).map(function (s, i) { return i; }).filter(function (i) { return !usedIQS[i]; }));
    for (var a = 0; a < 2 && a < idxs.length; a++) { usedIQS[idxs[a]] = 1; items.push({ type: "iqs", set: window.SIM_IQS[idxs[a]], setIndex: idxs[a] }); }
    var ptIdxs = shuffle((window.SIM_PT || []).map(function (p, i) { return i; }).filter(function (i) { return !usedPT[i]; }));
    if (ptIdxs.length) { usedPT[ptIdxs[0]] = 1; items.push({ type: "pt", pt: window.SIM_PT[ptIdxs[0]] }); }
    return items;
  }
  function flatten(items) {
    // Expand into answerable units: solo -> 1; iqs -> its questions; pt -> 1
    var units = [];
    items.forEach(function (it, ii) {
      if (it.type === "solo") units.push({ item: ii, q: it.q, kind: it.q.kind, solo: true });
      else if (it.type === "iqs") it.set.qs.forEach(function (q, qi) { units.push({ item: ii, q: q, kind: q.kind, qi: qi }); });
      else units.push({ item: ii, pt: it.pt, kind: "pt" });
    });
    return units;
  }

  // ---------- timer ----------
  function startTimer(seconds) {
    stopTimer();
    SIM.deadline = Date.now() + seconds * 1000;
    SIM.timer = setInterval(tick, 500); tick();
  }
  function stopTimer() { if (SIM.timer) { clearInterval(SIM.timer); SIM.timer = null; } }
  function tick() {
    var el = document.getElementById("sim-timer");
    var warn = document.getElementById("sim-timer-warn");
    if (!el) return;
    var left = Math.max(0, Math.round((SIM.deadline - Date.now()) / 1000));
    var h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60), s = left % 60;
    var examSession = SIM.mode === "exam";
    el.textContent = (examSession || h > 0)
      ? h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s
      : (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    var bar = document.getElementById("bf-sim-clock");
    if (bar) {
      bar.classList.toggle("warn10", left <= 600 && left > 300);
      bar.classList.toggle("warn5", left > 0 && left <= 300);
      bar.classList.toggle("timeup", left <= 0);
    }
    if (warn) {
      warn.textContent = left <= 0 ? "Time is up" : left <= 300 ? "5 minutes left" : left <= 600 ? "10 minutes left" : "";
    }
    if (left <= 0 && !SIM.submitted) { stopTimer(); simSubmitSession(); }
  }

  // ---------- home ----------
  window.simHome = function () {
    stopTimer();
    if (SIM.breakTimer) { clearInterval(SIM.breakTimer); SIM.breakTimer = null; }
    SIM.mode = null; SIM.submitted = false; SIM.mock = false;
    var nIQS = (window.SIM_IQS || []).length, nPT = (window.SIM_PT || []).length, nSolo = soloPool().length;
    main().innerHTML =
      '<div class="card" style="padding:22px;">' +
      '<div class="eyebrow">BAR EXAM SIMULATOR</div>' +
      '<h2 class="serif-h2" style="margin:6px 0 8px;">NextGen Bar Exam — New York, July 2028</h2>' +
      '<p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65;">This simulator replicates the verified NextGen format exactly: <strong>three sessions of 3 hours each</strong> (9 hours over 1.5 days). Each session contains <strong>~40 standalone multiple-choice questions, 2 Integrated Question Sets, and 1 performance task</strong> — about 120 standalone questions, 6 Integrated Sets, and 3 performance tasks in a full sitting.</p>' +
      '<ul style="font-size:13px; color:var(--text-secondary); line-height:1.8; padding-left:18px; margin:10px 0;">' +
      '<li><strong>Select-one</strong> questions: 4 options (A–D), one correct answer.</li>' +
      '<li><strong>Select-two</strong> questions: 6 options (A–F), exactly 2 correct — partial credit if you pick 1 of the 2.</li>' +
      '<li><strong>Integrated Question Sets</strong>: one fact pattern, then multiple-choice, short-answer, and drafting questions from those same facts, spanning several subjects at once.</li>' +
      '<li><strong>Pretest items</strong>: in a full sitting, 20 of the 120 MCQs and 1 of the 6 Integrated Sets are unscored pretest items, as on the real exam; they are flagged only in the review.</li>' +
      '<li>All 9 subjects are mixed together — Civil Procedure, Constitutional Law, Contracts, Criminal Law, Evidence, Real Property, Torts, Business Associations, Family Law — plus New York law distinctions.</li>' +
      '<li>Exam sessions are scored at the end (no feedback while you work, like the real exam). Practice modes give instant green/red feedback.</li>' +
      '<li><strong>Full Mock Exam Day</strong> runs the whole 9 hours back-to-back like a real test day — three 3-hour sessions with a timed 30-minute break between sessions — to build exam-day stamina.</li>' +
      '<li>In the review, written answers are scored <strong>side-by-side</strong> against the model answer and rubric, point by point.</li>' +
      '</ul>' +
      '<div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">' +
      '<button class="btn btn-primary" onclick="simStartExam()">Start Full NextGen Exam (3 sessions × 3 hours)</button>' +
      '<button class="btn" onclick="simStartMock()">Full Mock Exam Day (9 hours · timed breaks)</button>' +
      '<button class="btn" onclick="simStartPracticeIQS()">Practice: One Integrated Set</button>' +
      '<button class="btn" onclick="simStartPracticeSolo()">Practice: 40 Standalone Questions</button>' +
      '</div>' +
      '<p style="font-size:12px; color:var(--text-muted); margin-top:14px;">Pool: ' + nIQS.toLocaleString() + ' Integrated Question Sets · ' + nSolo.toLocaleString() + ' standalone questions · ' + nPT + ' performance tasks. Short-answer, drafting, and performance-task answers are self-scored against the model answer and rubric shown in the review.</p>' +
      '</div>';
  };

  // ---------- starts ----------
  window.simStartExam = function () {
    SIM.mock = false;
    var usedStems = {}, usedIQS = {}, usedPT = {};
    SIM.sessions = [buildSession(usedStems, usedIQS, usedPT), buildSession(usedStems, usedIQS, usedPT), buildSession(usedStems, usedIQS, usedPT)];
    // designate pretest: 20 standalone units + 1 IQS across the exam
    var soloKeys = [];
    SIM.sessions.forEach(function (items, si) { items.forEach(function (it, ii) { if (it.type === "solo") soloKeys.push(si + ":" + ii); }); });
    shuffle(soloKeys); SIM.pretestSolo = {}; soloKeys.slice(0, 20).forEach(function (k) { SIM.pretestSolo[k] = 1; });
    var iqsKeys = [];
    SIM.sessions.forEach(function (items, si) { items.forEach(function (it, ii) { if (it.type === "iqs") iqsKeys.push(si + ":" + ii); }); });
    SIM.pretestIQS = iqsKeys.length ? iqsKeys[Math.floor(Math.random() * iqsKeys.length)] : "";
    SIM.mode = "exam"; SIM.si = 0;
    loadSession();
  };
  // Full Mock Exam Day: the full 9-hour sitting with timed breaks between
  // sessions. Same assembly and scoring as the full exam; submitting a
  // session routes through a 30-minute break screen instead of straight
  // into the next session.
  window.simStartMock = function () {
    SIM.mock = true;
    var usedStems = {}, usedIQS = {}, usedPT = {};
    SIM.sessions = [buildSession(usedStems, usedIQS, usedPT), buildSession(usedStems, usedIQS, usedPT), buildSession(usedStems, usedIQS, usedPT)];
    var soloKeys = [];
    SIM.sessions.forEach(function (items, si) { items.forEach(function (it, ii) { if (it.type === "solo") soloKeys.push(si + ":" + ii); }); });
    shuffle(soloKeys); SIM.pretestSolo = {}; soloKeys.slice(0, 20).forEach(function (k) { SIM.pretestSolo[k] = 1; });
    var iqsKeys = [];
    SIM.sessions.forEach(function (items, si) { items.forEach(function (it, ii) { if (it.type === "iqs") iqsKeys.push(si + ":" + ii); }); });
    SIM.pretestIQS = iqsKeys.length ? iqsKeys[Math.floor(Math.random() * iqsKeys.length)] : "";
    SIM.mode = "exam"; SIM.si = 0;
    loadSession();
  };
  window.simStartBreak = function () {
    stopTimer();
    if (SIM.breakTimer) clearInterval(SIM.breakTimer);
    SIM.breakDeadline = Date.now() + 30 * 60 * 1000;
    main().innerHTML =
      '<div class="card" style="padding:26px; text-align:center;">' +
      '<div class="eyebrow">MOCK EXAM DAY · BREAK</div>' +
      '<h2 class="serif-h2" style="margin:8px 0 6px;">Session ' + (SIM.si + 1) + ' of 3 complete</h2>' +
      '<p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; max-width:520px; margin:0 auto;">On the real exam you leave the testing room between sessions. Use this break the same way: stand up, get water, eat something, and do not look at study material.</p>' +
      '<div id="mock-break-timer" style="font-family:var(--font-serif); font-size:52px; font-weight:700; margin:18px 0 4px;">30:00</div>' +
      '<div style="font-size:12px; color:var(--text-muted);">until Session ' + (SIM.si + 2) + ' begins automatically</div>' +
      '<div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:20px;">' +
      '<button class="btn btn-primary" onclick="simBreakSkip()">Start Session ' + (SIM.si + 2) + ' now</button>' +
      '<button class="btn" onclick="simHome()">End mock exam day</button>' +
      '</div></div>';
    window.scrollTo(0, 0);
    SIM.breakTimer = setInterval(tickBreak, 500); tickBreak();
  };
  function tickBreak() {
    var el = document.getElementById("mock-break-timer");
    if (!el) return;
    var left = Math.max(0, Math.round((SIM.breakDeadline - Date.now()) / 1000));
    var m = Math.floor(left / 60), s = left % 60;
    el.textContent = m + ":" + (s < 10 ? "0" : "") + s;
    if (left <= 0) { simBreakSkip(); }
  }
  window.simBreakSkip = function () {
    if (SIM.breakTimer) { clearInterval(SIM.breakTimer); SIM.breakTimer = null; }
    SIM.si++;
    loadSession();
  };
  window.simStartPracticeIQS = function () {
    SIM.mock = false;
    var idx = Math.floor(Math.random() * (window.SIM_IQS || []).length);
    SIM.sessions = [[{ type: "iqs", set: window.SIM_IQS[idx], setIndex: idx }]];
    SIM.pretestSolo = {}; SIM.pretestIQS = "";
    SIM.mode = "practice-iqs"; SIM.si = 0; loadSession(40 * 60);
  };
  window.simStartPracticeSolo = function () {
    SIM.mock = false;
    var usedStems = {}; var items = [];
    drawStandalone(40, usedStems).forEach(function (q) { items.push({ type: "solo", q: q }); });
    SIM.sessions = [items];
    SIM.pretestSolo = {}; SIM.pretestIQS = "";
    SIM.mode = "practice-solo"; SIM.si = 0; loadSession(100 * 60);
  };

  function loadSession(seconds) {
    SIM.items = SIM.sessions[SIM.si];
    SIM.units = flatten(SIM.items);
    SIM.idx = 0; SIM.answers = {}; SIM.self = {}; SIM.ptPts = {}; SIM.submitted = false;
    startTimer(seconds || 3 * 3600);
    renderUnit();
  }

  // ---------- answering ----------
  window.simPick = function (unitIdx, optIdx) {
    if (SIM.submitted) return;
    var u = SIM.units[unitIdx];
    var key = unitIdx;
    if (u.kind === "one") {
      SIM.answers[key] = optIdx;
      if (SIM.mode !== "exam") renderUnit(); else markAnswered();
    } else if (u.kind === "two") {
      var cur = SIM.answers[key] || [];
      var at = cur.indexOf(optIdx);
      if (at >= 0) cur.splice(at, 1); else { if (cur.length >= 2) cur.shift(); cur.push(optIdx); }
      SIM.answers[key] = cur;
      if (SIM.mode !== "exam") renderUnit(); else markAnswered();
    }
  };
  window.simText = function (unitIdx, val) { SIM.answers[unitIdx] = val; };
  window.simSelf = function (unitIdx, val) { SIM.self[unitIdx] = val; renderReviewScores(); };
  function markAnswered() {
    var nav = document.getElementById("sim-nav-" + SIM.idx);
    if (nav) nav.classList.add("answered");
  }
  window.simGo = function (i) { SIM.idx = Math.max(0, Math.min(SIM.units.length - 1, i)); renderUnit(); window.scrollTo(0, 0); };

  function isCorrect(u, key) {
    var a = SIM.answers[key];
    if (u.kind === "one") return a === u.q.correct;
    if (u.kind === "two") { return Array.isArray(a) && a.length === 2 && u.q.corrects.every(function (c) { return a.indexOf(c) >= 0; }); }
    return false;
  }
  function unitScore(u, key) {
    // returns [earned, possible] or null for unscored-yet self items
    if (u.kind === "one") return [isCorrect(u, key) ? 1 : 0, 1];
    if (u.kind === "two") {
      var a = SIM.answers[key] || [];
      var hits = u.q.corrects.filter(function (c) { return a.indexOf(c) >= 0; }).length;
      var extra = a.filter(function (x) { return u.q.corrects.indexOf(x) < 0; }).length;
      return [hits === 2 ? 1 : (hits === 1 && extra <= 1 ? 0.5 : 0), 1];
    }
    if (u.kind === "short" || u.kind === "draft" || u.kind === "pt") {
      var s = SIM.self[key];
      if (s === undefined) return null;
      return [s, 1];
    }
    return [0, 0];
  }
  function isPretestUnit(unitIdx) {
    var u = SIM.units[unitIdx];
    var it = SIM.items[u.item];
    if (it.type === "solo") return !!SIM.pretestSolo[SIM.si + ":" + u.item];
    if (it.type === "iqs") return (SIM.si + ":" + u.item) === SIM.pretestIQS;
    return false;
  }

  // ---------- render one unit ----------
  function renderUnit() {
    var u = SIM.units[SIM.idx];
    var it = SIM.items[u.item];
    var practice = SIM.mode !== "exam";
    var answered = SIM.answers[SIM.idx] !== undefined && SIM.answers[SIM.idx] !== "" && !(Array.isArray(SIM.answers[SIM.idx]) && SIM.answers[SIM.idx].length === 0);
    var showFeedback = practice && (u.kind === "one" || u.kind === "two") && answered;
    var head = "";
    if (SIM.mode === "exam") head = (SIM.mock ? "Mock Exam Day · " : "") + "Session " + (SIM.si + 1) + " of 3 · ";
    else if (SIM.mode === "practice-iqs") head = "Practice · Integrated Question Set · ";
    else head = "Practice · Standalone Questions · ";
    var html = '<div class="card" style="padding:18px;">';
    html += '<div class="bf-session-clock" id="bf-sim-clock">' +
      '<div><div class="bf-session-clock-label">Time left · this session</div>' +
      '<div class="bf-session-clock-time" id="sim-timer">--:--</div></div>' +
      '<div class="bf-clock-warn" id="sim-timer-warn" aria-live="assertive"></div>' +
      '<span class="eyebrow">' + head + 'Question ' + (SIM.idx + 1) + ' of ' + SIM.units.length + '</span></div>';
    // context block
    if (it.type === "iqs") {
      html += '<div style="margin-top:12px; padding:14px; background:var(--bg-soft, #f6f1ea); border:1px solid var(--border, #ddd);">' +
        '<div class="serif-h3">' + esc(it.set.title) + '</div>' +
        '<div style="font-size:11px; color:var(--text-muted); margin:2px 0 8px;">Subjects: ' + esc(it.set.subjects.join(" · ")) + '</div>' +
        '<p style="font-size:13.5px; line-height:1.7;">' + esc(it.set.facts) + '</p></div>';
    } else if (it.type === "pt") {
      html += '<div style="margin-top:12px; padding:14px; background:var(--bg-soft, #f6f1ea); border:1px solid var(--border, #ddd);">' +
        '<div class="serif-h3">Performance Task: ' + esc(it.pt.title) + '</div>' +
        '<p style="font-size:13.5px; line-height:1.7; margin-top:8px;"><strong>File:</strong> ' + esc(it.pt.file) + '</p>' +
        '<p style="font-size:13.5px; line-height:1.7; margin-top:8px;"><strong>Task:</strong> ' + esc(it.pt.task) + '</p></div>';
    }
    // question body
    if (u.kind === "one" || u.kind === "two") {
      var q = u.q;
      if (u.solo && q.stem) html += '<p style="font-size:13.5px; line-height:1.7; margin-top:14px;">' + esc(q.stem) + '</p>';
      html += '<p style="font-size:14px; font-weight:600; line-height:1.6; margin-top:10px;">' + esc(q.prompt) + (u.kind === "two" ? ' <span style="font-weight:400; color:var(--text-muted);">(Select exactly two.)</span>' : '') + '</p>';
      html += '<div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">';
      q.options.forEach(function (opt, oi) {
        var picked = u.kind === "one" ? SIM.answers[SIM.idx] === oi : (SIM.answers[SIM.idx] || []).indexOf(oi) >= 0;
        var cls = "sim-opt" + (picked ? " picked" : "");
        if (showFeedback) {
          var corr = u.kind === "one" ? oi === q.correct : q.corrects.indexOf(oi) >= 0;
          if (corr) cls += " correct"; else if (picked) cls += " incorrect";
        }
        html += '<button class="' + cls + '" onclick="simPick(' + SIM.idx + ',' + oi + ')"><strong>' + letters(q.options.length)[oi] + '.</strong> ' + esc(opt) + '</button>';
      });
      html += '</div>';
      if (showFeedback) {
        html += '<div style="margin-top:12px; padding:12px; border:1px solid var(--border, #ddd); font-size:13px; line-height:1.65;">' +
          (isCorrect(u, SIM.idx) ? '<strong style="color:#2e7d32;">Correct.</strong> ' : '<strong style="color:#b71c1c;">Not quite.</strong> ') + esc(q.expl) + '</div>';
      }
    } else if (u.kind === "short" || u.kind === "draft") {
      html += '<p style="font-size:14px; font-weight:600; line-height:1.6; margin-top:14px;">' + esc(u.q.prompt) + '</p>';
      html += '<textarea class="sim-text" rows="6" placeholder="Write your answer here…" oninput="simText(' + SIM.idx + ', this.value)">' + esc(SIM.answers[SIM.idx] || "") + '</textarea>';
      if (practice) html += '<div style="margin-top:10px;">' + modelBlock(u.q) + '</div>';
    } else if (u.kind === "pt") {
      html += '<textarea class="sim-text" rows="12" placeholder="Draft your work product here…" oninput="simText(' + SIM.idx + ', this.value)">' + esc(SIM.answers[SIM.idx] || "") + '</textarea>';
    }
    // nav
    html += '<div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; flex-wrap:wrap; gap:8px;">' +
      '<button class="btn" onclick="simGo(' + (SIM.idx - 1) + ')" ' + (SIM.idx === 0 ? "disabled" : "") + '>← Previous</button>' +
      '<div style="display:flex; gap:4px; flex-wrap:wrap;">';
    SIM.units.forEach(function (uu, i) {
      var done = SIM.answers[i] !== undefined && SIM.answers[i] !== "" && !(Array.isArray(SIM.answers[i]) && SIM.answers[i].length === 0);
      html += '<button id="sim-nav-' + i + '" class="btn btn-sm sim-navbtn' + (i === SIM.idx ? " active" : "") + (done ? " answered" : "") + '" onclick="simGo(' + i + ')">' + (i + 1) + '</button>';
    });
    html += '</div>' +
      (SIM.idx < SIM.units.length - 1
        ? '<button class="btn" onclick="simGo(' + (SIM.idx + 1) + ')">Next →</button>'
        : '<button class="btn btn-primary" onclick="simSubmitSession()">' + (SIM.mode === "exam" && SIM.si < 2 ? "End Session " + (SIM.si + 1) : "Submit & Score") + '</button>') +
      '</div>';
    html += '<div style="margin-top:10px; text-align:right;"><button class="btn btn-sm" onclick="simSubmitSession()">' + (SIM.mode === "exam" && SIM.si < 2 ? "End session early" : "Submit & score now") + '</button> <button class="btn btn-sm" onclick="simHome()">Exit simulator</button></div>';
    html += '</div>';
    main().innerHTML = html;
    tick();
  }
  function modelBlock(q) {
    return '<div style="padding:12px; border:1px solid var(--border, #ddd); font-size:13px; line-height:1.65;">' +
      '<strong>Model answer:</strong> ' + esc(q.model) +
      '<div style="margin-top:8px;"><strong>Rubric:</strong><ul style="padding-left:18px; margin-top:4px;">' +
      q.rubric.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") + '</ul></div></div>';
  }

  // ---------- submit / review ----------
  window.simSubmitSession = function () {
    stopTimer(); SIM.submitted = true;
    renderReview();
  };
  function sessionTotals() {
    var earned = 0, possible = 0, pending = 0;
    SIM.units.forEach(function (u, i) {
      if (SIM.mode === "exam" && isPretestUnit(i)) return;
      var sc = unitScore(u, i);
      if (sc === null) { pending++; possible += 1; }
      else { earned += sc[0]; possible += sc[1]; }
    });
    return { earned: earned, possible: possible, pending: pending };
  }
  function renderReview() {
    var t = sessionTotals();
    var title = SIM.mode === "exam" ? "Session " + (SIM.si + 1) + " of 3 — Review" : "Review";
    var html = '<div class="card" style="padding:20px;"><div class="eyebrow">BAR EXAM SIMULATOR</div>' +
      '<h2 class="serif-h2" style="margin:6px 0;">' + title + '</h2>' +
      '<div id="sim-score-line" style="font-size:15px;"></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">For short-answer, drafting, and performance-task items, compare your answer with the model answer and rubric, then self-score: Full (1), Partial (0.5), or Missed (0). The score updates as you self-score. ' + (SIM.mode === "exam" ? "Pretest items are excluded from the score and marked below." : "") + '</p></div>';
    SIM.units.forEach(function (u, i) {
      var it = SIM.items[u.item];
      var pre = SIM.mode === "exam" && isPretestUnit(i);
      html += '<div class="card" style="padding:16px; margin-top:12px;">';
      html += '<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;"><span class="eyebrow">Question ' + (i + 1) + (it.type === "iqs" ? " · " + esc(it.set.title) : it.type === "pt" ? " · Performance Task" : " · " + esc(u.q.subj || "")) + '</span>' + (pre ? '<span class="pill-badge burgundy">Pretest — unscored</span>' : "") + '</div>';
      if (it.type === "iqs") html += '<p style="font-size:12.5px; color:var(--text-secondary); line-height:1.6; margin-top:6px;">' + esc(it.set.facts) + '</p>';
      if (it.type === "pt") html += '<p style="font-size:12.5px; color:var(--text-secondary); line-height:1.6; margin-top:6px;"><strong>File:</strong> ' + esc(it.pt.file) + '<br><strong>Task:</strong> ' + esc(it.pt.task) + '</p>';
      if (u.kind === "one" || u.kind === "two") {
        var q = u.q;
        if (u.solo && q.stem) html += '<p style="font-size:13.5px; line-height:1.65; margin-top:8px;">' + esc(q.stem) + '</p>';
        html += '<p style="font-size:13.5px; font-weight:600; margin-top:6px;">' + esc(q.prompt) + '</p>';
        html += '<div style="display:flex; flex-direction:column; gap:6px; margin-top:8px;">';
        q.options.forEach(function (opt, oi) {
          var corr = u.kind === "one" ? oi === q.correct : q.corrects.indexOf(oi) >= 0;
          var picked = u.kind === "one" ? SIM.answers[i] === oi : (SIM.answers[i] || []).indexOf(oi) >= 0;
          var cls = "sim-opt static" + (corr ? " correct" : "") + (!corr && picked ? " incorrect" : "");
          html += '<div class="' + cls + '"><strong>' + letters(q.options.length)[oi] + '.</strong> ' + esc(opt) + (corr ? ' <span class="pill-badge">Correct</span>' : "") + (picked && !corr ? ' <span class="pill-badge burgundy">Your pick</span>' : "") + (picked && corr ? ' <span class="pill-badge">Your pick</span>' : "") + '</div>';
        });
        html += '</div><div style="font-size:13px; line-height:1.65; margin-top:10px;">' + (isCorrect(u, i) ? '<strong style="color:#2e7d32;">You answered correctly.</strong> ' : '<strong style="color:#b71c1c;">Missed.</strong> ') + esc(q.expl) + '</div>';
      } else {
        var qq = u.kind === "pt" ? null : u.q;
        html += '<p style="font-size:13.5px; font-weight:600; margin-top:8px;">' + esc(u.kind === "pt" ? it.pt.task : qq.prompt) + '</p>';
        // Side-by-side scoring: the student's own words on the left, the model
        // answer / rubric on the right. Performance tasks are scored point by
        // point; each rubric point the student marks builds the PT score.
        html += '<div class="sim-sbs">';
        html += '<div class="sim-sbs-col"><div class="eyebrow" style="margin-bottom:6px;">Your answer</div>' +
          '<div style="white-space:pre-wrap; font-size:13px; line-height:1.6; padding:10px; background:var(--bg-soft,#f6f1ea); border:1px solid var(--border,#ddd);">' + esc(SIM.answers[i] || "(no answer written)") + '</div></div>';
        html += '<div class="sim-sbs-col"><div class="eyebrow" style="margin-bottom:6px;">' + (u.kind === "pt" ? "Model-answer rubric — score yourself line by line" : "Model answer & rubric") + '</div>';
        if (u.kind === "pt") {
          html += it.pt.points.map(function (p, pi) {
            var pv = SIM.ptPts && SIM.ptPts[i] ? SIM.ptPts[i][pi] : undefined;
            return '<div class="sim-pt-point"><div style="font-size:13px; line-height:1.6;">' + esc(p) + '</div>' +
              '<div style="display:flex; gap:6px; margin-top:6px;">' +
              [1, 0.5, 0].map(function (v) { return '<button class="btn btn-sm' + (pv === v ? " btn-primary" : "") + '" data-ptbtn="' + i + ':' + pi + ':' + v + '" onclick="simPTPoint(' + i + ',' + pi + ',' + v + ')">' + (v === 1 ? "Covered" : v === 0.5 ? "Partial" : "Missed") + '</button>'; }).join("") + '</div></div>';
          }).join("");
        } else {
          html += modelBlock(qq);
        }
        html += '</div></div>';
        if (u.kind === "pt") {
          html += '<div style="font-size:12.5px; color:var(--text-muted); margin-top:8px;" id="sim-pt-score-' + i + '">' + ptScoreText(i) + '</div>';
        } else {
          var sv = SIM.self[i];
          html += '<div style="margin-top:10px; display:flex; gap:6px; align-items:center;"><span style="font-size:12.5px;">Self-score:</span>' +
            [1, 0.5, 0].map(function (v) { return '<button class="btn btn-sm' + (sv === v ? " btn-primary" : "") + '" onclick="simSelf(' + i + ',' + v + ')">' + (v === 1 ? "Full" : v === 0.5 ? "Partial" : "Missed") + '</button>'; }).join("") + '</div>';
        }
      }
      html += '</div>';
    });
    html += '<div class="card" style="padding:16px; margin-top:12px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">';
    if (SIM.mode === "exam" && SIM.si < 2 && SIM.mock) html += '<button class="btn btn-primary" onclick="simStartBreak()">Finish Session ' + (SIM.si + 1) + ' · Take Your Break →</button>';
    else if (SIM.mode === "exam" && SIM.si < 2) html += '<button class="btn btn-primary" onclick="simNextSession()">Begin Session ' + (SIM.si + 2) + ' (3 hours)</button>';
    if (SIM.mock && SIM.si === 2) html += '<span style="font-size:13px; font-weight:600;">Full mock exam day complete — all three sessions finished.</span>';
    html += '<button class="btn" onclick="simHome()">Back to Simulator Home</button></div>';
    main().innerHTML = html;
    window.scrollTo(0, 0);
    renderReviewScores();
  }
  function renderReviewScores() {
    var el = document.getElementById("sim-score-line");
    if (!el) return;
    var t = sessionTotals();
    var pct = t.possible ? Math.round((t.earned / t.possible) * 100) : 0;
    el.innerHTML = '<strong>Score: ' + t.earned + ' / ' + t.possible + ' (' + pct + '%)</strong>' + (t.pending ? ' · ' + t.pending + ' written item(s) still awaiting your self-score' : '');
  }
  window.renderReviewScores = renderReviewScores;
  window.simNextSession = function () { SIM.si++; loadSession(); };

  // ---------- performance-task line-by-line scoring ----------
  function ptScoreText(unitIdx) {
    var u = SIM.units[unitIdx];
    var it = SIM.items[u.item];
    var total = it.pt.points.length;
    var scored = SIM.ptPts && SIM.ptPts[unitIdx] ? Object.keys(SIM.ptPts[unitIdx]).length : 0;
    if (!scored) return "Score each rubric point above — your performance-task score builds line by line.";
    return "Performance task score: " + (SIM.self[unitIdx] || 0) + " / 1 · " + scored + " of " + total + " rubric points scored" + (scored < total ? " (unscored points count as missed)" : "") + ".";
  }
  window.simPTPoint = function (unitIdx, pointIdx, val) {
    if (!SIM.ptPts) SIM.ptPts = {};
    if (!SIM.ptPts[unitIdx]) SIM.ptPts[unitIdx] = {};
    SIM.ptPts[unitIdx][pointIdx] = val;
    var u = SIM.units[unitIdx];
    var it = SIM.items[u.item];
    var sum = 0;
    it.pt.points.forEach(function (_, pi) { sum += SIM.ptPts[unitIdx][pi] || 0; });
    SIM.self[unitIdx] = Math.round((sum / it.pt.points.length) * 100) / 100;
    document.querySelectorAll('[data-ptbtn^="' + unitIdx + ':' + pointIdx + ':"]').forEach(function (b) {
      var v = parseFloat(b.getAttribute("data-ptbtn").split(":")[2]);
      b.classList.toggle("btn-primary", v === val);
    });
    var lbl = document.getElementById("sim-pt-score-" + unitIdx);
    if (lbl) lbl.textContent = ptScoreText(unitIdx);
    renderReviewScores();
  };

  // ---------- styles ----------
  var style = document.createElement("style");
  style.textContent =
    ".sim-opt{display:block; width:100%; text-align:left; padding:11px 13px; border:1px solid var(--border,#d8d2c4); background:var(--bg,#fff); color:var(--text,#222); font-size:13.5px; line-height:1.55; cursor:pointer;}" +
    ".sim-opt:hover{border-color:var(--accent,#50594F);}" +
    ".sim-opt.picked{border-color:var(--accent,#50594F); box-shadow:inset 0 0 0 1px var(--accent,#50594F); font-weight:600;}" +
    ".sim-opt.correct{background:rgba(46,125,50,.13); border-color:#2e7d32;}" +
    ".sim-opt.incorrect{background:rgba(183,28,28,.10); border-color:#b71c1c;}" +
    ".sim-opt.static{cursor:default;}" +
    ".sim-text{width:100%; padding:11px; font-size:13.5px; line-height:1.6; border:1px solid var(--border,#d8d2c4); background:var(--bg,#fff); color:var(--text,#222); margin-top:10px;}" +
    ".sim-navbtn.answered{border-color:#2e7d32; color:#2e7d32; font-weight:700;}" +
    ".sim-sbs{display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-top:10px; align-items:start;}" +
    "@media (max-width: 820px){ .sim-sbs{grid-template-columns:1fr;} }" +
    ".sim-pt-point{padding:10px; border:1px solid var(--border,#d8d2c4); margin-bottom:8px; background:var(--bg,#fff);}" +
    "#sim-mobile-btn{display:none;}" +
    "@media (max-width: 900px){ #sim-mobile-btn{display:block; position:fixed; right:12px; bottom:76px; z-index:60;} }";
  document.head.appendChild(style);
  var mb = document.createElement("button");
  mb.id = "sim-mobile-btn"; mb.className = "btn btn-primary"; mb.textContent = "Bar Exam Simulator";
  mb.onclick = function () { window.switchDeskView("simulator"); };
  document.body.appendChild(mb);

  // ---------- nav integration ----------
  var origSwitch = window.switchDeskView;
  window.switchDeskView = function (view) {
    if (view === "simulator") {
      if (typeof origSwitch === "function") origSwitch("simulator");
      var b = document.getElementById("desk-simulator");
      if (b) b.classList.add("active");
      simHome();
    } else {
      stopTimer();
      var b2 = document.getElementById("desk-simulator");
      if (b2) b2.classList.remove("active");
      if (typeof origSwitch === "function") origSwitch(view);
    }
  };
})();
