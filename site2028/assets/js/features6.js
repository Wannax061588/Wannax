/* ============================================================================
   BarForge Everyday Edge — the sixth improvement wave: all 100 improvements.
   Loads after features5.js. ADDITIVE ONLY: it changes no existing content,
   questions, briefs, lectures, videos, or resources. Everything new lives in
   new views (bfGo6), small panels injected into the lecture workspace, and
   preference layers (themes / motion / fonts) the student turns on.
   New student data is stored in this browser, like the rest of BarForge;
   group, partner, forum, and comment features exchange through export /
   import files, the same pattern as Study Buddy mode.

   MAP OF THE 100
   Today & Daily .......... 6 daily challenge · 7 question-of-the-day archive ·
                            23 weak-area notifications · 24 plan templates ·
                            25 recommendation engine · 47 daily rule review ·
                            48 rule of the day · 49 case of the day ·
                            50 doctrine of the day · 81 recently viewed ·
                            82 continue where you left off · 83 session presets
   Test Lab ............... 9 wrong-answer audio explanations · 10 difficulty
                            filter · 11 topic filter · 12 random mode ·
                            13 timed/untimed toggle · 14 answer review mode ·
                            15 test history · 16 score comparison ·
                            17 flag categories · 18 custom test length ·
                            19 pause/resume · 20 timer display options ·
                            21 guess tracking · 22 confidence history ·
                            73 text-to-speech for questions · 88 question comments
   Lecture Tools .......... 1 transcript search · 2 sleep timer ·
                            3 speed reading trainer · 4 lecture bookmarks ·
                            5 video notes · 8 completion badges ·
                            80 favorite lectures · 89 lecture comments
   Cases & Rules .......... 26 brief completion tracking · 27 case holding
                            quiz · 28 case relationship map · 29 exception
                            flashcards · 30 rule statement quiz · 44 statute
                            memorization · 45 rule memorization mode ·
                            46 spaced repetition for rules (SM-2)
   Writing & MPT .......... 31 timed issue-spotting · 32 essay word count ·
                            33 self-assessment rubric · 34 model answer
                            comparison · 35 essay feedback history ·
                            36 MPT outline builder · 37 MPT timer ·
                            38 MPT scoring guide · 39 PT templates ·
                            68 essay score trend · 69 MPT score trend
   Reference .............. 40 glossary quiz · 41 legal Latin flashcards ·
                            42 citation format reference · 43 citation checker
   Reports ................ 51 streak calendar · 52 hours tracker · 53 hours
                            goal · 54 weekly report · 55 monthly report ·
                            56 progress export · 57 buddy comparison ·
                            58 hours per subject · 59 accuracy by time of
                            day · 60 accuracy by question type · 61 accuracy
                            by difficulty · 62 improvement rate · 63 pass
                            probability · 64 readiness checklist ·
                            65 efficiency metric · 66 review completion rate ·
                            67 flashcard mastery rate
   Access & Layout ........ 70 custom themes · 71 high-contrast mode ·
                            72 dyslexia-friendly font · 74 voice navigation ·
                            75 one-handed mode · 76 reduced motion ·
                            77 screen reader support · 78 keyboard navigation ·
                            79 custom dashboard layout · 84 notification prefs
   Study Together ......... 85 study groups · 86 partner matching ·
                            87 discussion forum
   Resource Studio ........ 90 annotations · 91 bookmarks · 92 search filters ·
                            93 export · 94 offline download · 95 post-reading
                            quiz · 96 completion marking · 97 difficulty
                            ratings · 98 favorites · 99 cross-references ·
                            100 version history
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- helpers (same house pattern as features5) ---------------- */
  function b6Esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;").replace(/"/g, "&quot;");
  }
  function b6Get(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function b6Set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function b6Main() { return document.getElementById("main-center-container"); }
  function b6Head(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + b6Esc(eyebrow) + '</div>' +
      '<h1 class="serif-h1">' + b6Esc(title) + '</h1>' +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + '</p>' : "") + '</div>';
  }
  function b6Subject(sid) {
    try { return SUBJECTS_DATA.find(function (x) { return x.id === sid; }) || null; } catch (e) { return null; }
  }
  function b6DayKey(ts) {
    var d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function b6DayNum(ts) { return Math.floor(new Date(ts).setHours(0, 0, 0, 0) / 86400000); }
  function b6Download(filename, text, mime) {
    try {
      var blob = new Blob([text], { type: mime || "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 400);
    } catch (e) {}
  }
  function b6Shuffle(arr, seed) {
    var a = arr.slice(), s = (seed || 7) % 2147483647; if (s <= 0) s += 2147483646;
    for (var i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; var j = s % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function b6Context() {
    try {
      if (STATE.deskView === "subject") {
        var subj = getCurrentSubject(), ch = getCurrentChapter();
        return { key: subj.id + ":" + STATE.currentChapterIndex, sid: subj.id, idx: STATE.currentChapterIndex,
          label: subj.name + " · Ch. " + ch.num + " — " + ch.title, subjName: subj.name, ch: ch, subj: subj };
      }
    } catch (e) {}
    return null;
  }
  function b6CtxByKey(sid, idx) {
    var subj = b6Subject(sid); if (!subj) return null;
    var ch = subj.chapters[idx]; if (!ch) return null;
    return { key: sid + ":" + idx, sid: sid, idx: idx, label: subj.name + " · Ch. " + ch.num + " — " + ch.title, subjName: subj.name, ch: ch, subj: subj };
  }
  function b6Speak(text) {
    try {
      if (!("speechSynthesis" in window)) return false;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text || "").replace(/\s+/g, " ").slice(0, 1400));
      u.rate = 1;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  window.bf6Speak = b6Speak;
  window.bf6StopSpeak = function () { try { speechSynthesis.cancel(); } catch (e) {} };
  window.bf6OpenRes = function (sid, idx) { try { openSubject(sid, idx, "resources"); } catch (e) {} };

  /* ---------------- shared answer logs (bf3/bf4/bf5 + bf6) ---------------- */
  function b6LogAdd(entry) {
    var log = b6Get("bf6-log", []); log.push(entry); if (log.length > 6000) log = log.slice(log.length - 6000);
    b6Set("bf6-log", log);
  }
  function b6AllAnswers() {
    var out = [];
    ["bf3-log", "bf4-log", "bf5-log", "bf6-log"].forEach(function (k) {
      try { (b6Get(k, []) || []).forEach(function (e) { if (e && (e.correct === true || e.correct === false)) out.push(e); }); } catch (e) {}
    });
    out.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
    return out;
  }
  function b6Stats() { return b6Get("barforge-qstats-v1", {}); }
  function b6WeakTopics() {
    var stats = b6Stats();
    return Object.keys(stats).map(function (k) {
      var s = stats[k];
      return { key: k, sid: s.sid, sname: s.sname, chNum: s.chNum, chIdx: s.chIdx, label: s.label, attempts: s.attempts, wrong: s.wrong,
        acc: s.attempts ? Math.round((s.attempts - s.wrong) / s.attempts * 100) : 100 };
    }).filter(function (t) { return t.attempts >= 3; }).sort(function (a, b) { return a.acc - b.acc || b.wrong - a.wrong; });
  }

  /* ---------------- question pool with topic / difficulty / type tags ----------------
     Topic comes from the question's own badge (its doctrine). Difficulty is a
     practice tag computed from the question's reading load (stem + options
     word count): the longer the read, the harder the item is to finish inside
     1.8 minutes — which is what difficulty means under exam conditions. */
  function b6TopicOf(q) {
    var parts = String(q.badge || "").split("·").map(function (p) { return p.trim(); }).filter(Boolean);
    return parts.length ? parts[parts.length - 1] : "General";
  }
  function b6DifficultyOf(q) {
    var words = String(q.stem || "").split(/\s+/).length + String((q.options || []).join(" ")).split(/\s+/).length;
    return words < 95 ? "Easy" : words < 165 ? "Medium" : "Hard";
  }
  function b6NormQ(q, sid) {
    return { id: q.id, subject: sid, topic: b6TopicOf(q), difficulty: b6DifficultyOf(q),
      type: (q.correctIndices || []).length > 1 ? "Multi-select" : "Single best answer",
      stem: String(q.stem || "").replace(/^\d+\.\s*/, ""), options: q.options || [],
      correct: (q.correctIndices || [0])[0], explanation: q.explanation || "" };
  }
  function b6Pool(sid, perChapter, maxChapters) {
    var out = [], subj = b6Subject(sid); if (!subj) return out;
    var max = Math.min(maxChapters || subj.chapters.length, subj.chapters.length);
    for (var ci = 0; ci < max; ci++) {
      var ch = subj.chapters[ci], bank = null;
      try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(sid, ch.num, ch.title || "") : null; } catch (e) {}
      if (bank && bank.length) bank.slice(0, perChapter || 3).forEach(function (q) { if (q && q.stem && q.options) out.push(b6NormQ(q, sid)); });
    }
    return out;
  }
  function b6ChapterPool(sid, idx, n) {
    var subj = b6Subject(sid); if (!subj || !subj.chapters[idx]) return [];
    var ch = subj.chapters[idx], bank = null;
    try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(sid, ch.num, ch.title || "") : null; } catch (e) {}
    if (!bank) return [];
    return b6Shuffle(bank, Date.now() % 100000).slice(0, n || 10).map(function (q) { return b6NormQ(q, sid); });
  }

  /* ---------------- rules corpus (from each chapter's own Resources) ---------------- */
  var B6_RULES_CACHE = null;
  function b6RulesCorpus() {
    if (B6_RULES_CACHE) return B6_RULES_CACHE;
    var out = [];
    try {
      SUBJECTS_DATA.forEach(function (subj) {
        subj.chapters.forEach(function (ch, ci) {
          var txt = (ch.resources && ch.resources.rulesExceptions) || "";
          txt.split("\n").forEach(function (line, li) {
            var t = line.replace(/^•\s*/, "").trim();
            if (t.length > 40) out.push({ id: subj.id + ":" + ci + ":" + li, sid: subj.id, idx: ci, sname: subj.name, chNum: ch.num, title: ch.title, text: t });
          });
        });
      });
    } catch (e) {}
    B6_RULES_CACHE = out;
    return out;
  }
  function b6RuleOfDay(offset) {
    var rules = b6RulesCorpus(); if (!rules.length) return null;
    return rules[(b6DayNum(Date.now()) + (offset || 0)) % rules.length];
  }

  /* ==========================================================================
     SHARED BF6 RUNNER — powers the Test Lab, daily challenge, holding quiz,
     rule quiz, glossary quiz, statute drills, and post-reading quizzes.
     Carries: confidence (22), guesses (21), flag categories (17), question
     comments (88), listen buttons (9, 73), pause/resume (19), timer (13, 20).
     ========================================================================== */
  var B6RUN = null;
  window.bf6StartRun = function (title, tag, set, opts) {
    opts = opts || {};
    if (!set || !set.length) return;
    B6RUN = { title: title, tag: tag, set: set, i: 0, picked: null, checked: false, conf: "somewhat", guess: false,
      results: [], startedAt: Date.now(), qStartedAt: Date.now(), pausedTotal: 0,
      timed: !!opts.timed, timerMode: opts.timerMode || "up", totalSecs: opts.timed ? set.length * 108 : 0,
      returnView: opts.returnView || "testlab6", subjectLabel: opts.subjectLabel || tag, finished: false };
    b6RenderRunner();
  };
  function b6Elapsed() {
    if (!B6RUN) return 0;
    return Math.floor((Date.now() - B6RUN.startedAt - B6RUN.pausedTotal) / 1000);
  }
  function b6FmtSecs(s) { s = Math.max(0, s); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function b6RenderRunner() {
    var main = b6Main(); if (!main || !B6RUN) return;
    var r = B6RUN;
    if (r.i >= r.set.length) { main.innerHTML = b6RunnerDone(); window.scrollTo({ top: 0 }); return; }
    var q = r.set[r.i];
    var flags = b6Get("bf6-flagcats", {})[q.id] || {};
    var html = b6Head("EVERYDAY EDGE · " + r.tag.toUpperCase(), r.title,
      "Question " + (r.i + 1) + " of " + r.set.length + (r.timed ? " · Timed at 1.8 min/question" : " · Untimed") + " · Set your confidence, mark a guess if it is one, then check.");
    html += '<div class="card" style="padding:18px;">';
    html += '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; justify-content:space-between;">' +
      '<span style="display:flex; gap:6px; flex-wrap:wrap;"><span class="pill-badge burgundy">' + b6Esc(q.topic || r.tag) + '</span>' +
      '<span class="pill-badge">' + b6Esc(q.difficulty || "Medium") + '</span><span class="pill-badge gold">' + b6Esc(q.type || "Single best answer") + '</span></span>' +
      '<span style="display:flex; gap:6px; align-items:center;"><span style="font-size:12.5px; color:var(--text-muted);">Timer: <strong id="bf6-timer">' + (r.timerMode === "down" && r.timed ? b6FmtSecs(r.totalSecs) : "0:00") + '</strong></span>' +
      '<button class="btn btn-sm" onclick="bf6PauseRun()">Pause test</button></span></div>';
    html += '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-top:12px;"><span style="font-size:12.5px; font-weight:600;">Confidence:</span>' +
      ["guessing", "somewhat", "sure"].map(function (c) {
        return '<button class="btn btn-sm' + (r.conf === c ? " btn-primary" : "") + '" onclick="bf6SetConf(\'' + c + '\')">' + (c === "sure" ? "Sure" : c === "somewhat" ? "Somewhat sure" : "Guessing") + "</button>";
      }).join("") +
      '<button class="btn btn-sm' + (r.guess ? " btn-primary" : "") + '" onclick="bf6ToggleGuess()">This is a guess' + (r.guess ? " ✓" : "") + '</button>' +
      '<button class="btn btn-sm" onclick="bf6SpeakQ()">▶ Listen to the question</button></div>';
    html += '<p style="font-size:15px; line-height:1.65; margin-top:12px;" id="bf6-q-stem">' + b6Esc(q.stem) + "</p>";
    html += '<div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">';
    q.options.forEach(function (opt, idx) {
      var style = "";
      if (r.checked) {
        if (idx === q.correct) style = "background:rgba(46,125,50,.16); border-color:#2e7d32;";
        else if (idx === r.picked) style = "background:rgba(183,28,28,.14); border-color:#b71c1c;";
      } else if (idx === r.picked) style = "border-color:var(--accent-burgundy); background:var(--bg-selected);";
      html += '<button class="btn" style="text-align:left; white-space:normal; line-height:1.5; ' + style + '" ' + (r.checked ? "disabled" : 'onclick="bf6Pick(' + idx + ')"') + "><strong>" + "ABCDEFGH"[idx] + ".</strong> " + b6Esc(opt) + "</button>";
    });
    html += "</div>";
    if (!r.checked) {
      html += '<div style="margin-top:14px;"><button class="btn btn-primary" ' + (r.picked == null ? "disabled" : "") + ' onclick="bf6Check()">Check answer</button></div>';
    } else {
      var correct = r.picked === q.correct;
      html += '<div style="margin-top:14px; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.65;">' +
        (correct ? "<strong>Correct.</strong> " : "<strong>Not correct.</strong> ") + b6Esc(q.explanation) +
        (correct ? "" : ' <button class="btn btn-sm" onclick="bf6HearExplanation()">▶ Hear this explanation</button>') + "</div>";
      html += '<div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-top:10px;"><span style="font-size:12.5px; font-weight:600;">Flag as:</span>' +
        [["hard", "Hard"], ["tricky", "Tricky"], ["review", "Review later"]].map(function (f) {
          return '<button class="btn btn-sm' + (flags[f[0]] ? " btn-primary" : "") + '" onclick="bf6FlagCat(\'' + q.id + "','" + f[0] + '\')">' + f[1] + (flags[f[0]] ? " ✓" : "") + "</button>";
        }).join("") + "</div>";
      var comments = b6Get("bf6-qcomments", {})[q.id] || [];
      html += '<div style="margin-top:10px;"><label style="font-size:12.5px; font-weight:600;">Your comment on this question<textarea id="bf6-qcomment" class="bf2-textarea" rows="2" placeholder="Why this was hard, what the trap was…"></textarea></label>' +
        '<button class="btn btn-sm" onclick="bf6SaveQComment(\'' + q.id + '\')">Save comment</button>' +
        (comments.length ? '<div style="margin-top:8px;">' + comments.map(function (c) {
          return '<div style="font-size:13px; padding:7px 10px; border:1px solid var(--border-color); border-radius:6px; margin-top:5px;">' + b6Esc(c.text) + ' <span style="color:var(--text-muted); font-size:11.5px;">· ' + new Date(c.ts).toLocaleDateString([], { month: "short", day: "numeric" }) + "</span></div>";
        }).join("") + "</div>" : "") + "</div>";
      html += '<div style="margin-top:12px;"><button class="btn btn-sm btn-primary" onclick="bf6NextQ()">' + (r.i + 1 >= r.set.length ? "Finish — review every answer" : "Next question") + "</button></div>";
    }
    html += "</div>";
    main.innerHTML = html;
    clearInterval(window.__bf6Timer);
    window.__bf6Timer = setInterval(function () {
      var el = document.getElementById("bf6-timer");
      if (!el || !B6RUN || B6RUN.finished) { clearInterval(window.__bf6Timer); return; }
      var e = b6Elapsed();
      if (B6RUN.timed && B6RUN.timerMode === "down") {
        var left = B6RUN.totalSecs - e;
        el.textContent = b6FmtSecs(left) + " left";
        if (left <= 0) { B6RUN.i = B6RUN.set.length; clearInterval(window.__bf6Timer); b6RenderRunner(); }
      } else el.textContent = b6FmtSecs(e);
    }, 500);
  }
  window.bf6SetConf = function (c) { if (B6RUN) { B6RUN.conf = c; b6RenderRunnerSoft(); } };
  window.bf6ToggleGuess = function () { if (B6RUN) { B6RUN.guess = !B6RUN.guess; b6RenderRunnerSoft(); } };
  window.bf6Pick = function (idx) { if (B6RUN && !B6RUN.checked) { B6RUN.picked = idx; b6RenderRunnerSoft(); } };
  function b6RenderRunnerSoft() {
    var keepQ = B6RUN ? B6RUN.qStartedAt : Date.now();
    b6RenderRunner();
    if (B6RUN) B6RUN.qStartedAt = keepQ;
  }
  window.bf6SpeakQ = function () {
    if (!B6RUN) return;
    var q = B6RUN.set[B6RUN.i];
    var text = q.stem + " " + q.options.map(function (o, i) { return "Option " + "ABCDEFGH"[i] + ": " + o; }).join(". ");
    if (!b6Speak(text)) { var s = document.getElementById("bf6-timer"); if (s) s.parentNode.innerHTML = "Listening is not available in this browser view."; }
  };
  window.bf6HearExplanation = function () {
    if (!B6RUN) return;
    var q = B6RUN.set[B6RUN.i];
    b6Speak("The correct answer is " + "ABCDEFGH"[q.correct] + ". " + q.explanation);
  };
  window.bf6Check = function () {
    if (!B6RUN || B6RUN.checked || B6RUN.picked == null) return;
    var q = B6RUN.set[B6RUN.i];
    B6RUN.checked = true;
    var correct = B6RUN.picked === q.correct;
    var now = Date.now();
    B6RUN.results.push({ id: q.id, stem: q.stem, options: q.options, correctIdx: q.correct, picked: B6RUN.picked, correct: correct,
      explanation: q.explanation, topic: q.topic, difficulty: q.difficulty, type: q.type, conf: B6RUN.conf, guess: B6RUN.guess, subject: q.subject });
    b6LogAdd({ ts: now, day: b6DayKey(now), qid: q.id, tag: q.topic || B6RUN.tag, subject: q.subject || null, correct: correct,
      ms: now - B6RUN.qStartedAt, conf: B6RUN.conf, guess: B6RUN.guess, type: q.type, difficulty: q.difficulty, topic: q.topic });
    b6RenderRunnerSoft();
  };
  window.bf6NextQ = function () {
    if (!B6RUN) return;
    B6RUN.i++; B6RUN.picked = null; B6RUN.checked = false; B6RUN.conf = "somewhat"; B6RUN.guess = false; B6RUN.qStartedAt = Date.now();
    b6RenderRunner();
  };
  window.bf6FlagCat = function (qid, cat) {
    var all = b6Get("bf6-flagcats", {});
    all[qid] = all[qid] || {};
    all[qid][cat] = !all[qid][cat];
    if (!all[qid][cat]) delete all[qid][cat];
    b6Set("bf6-flagcats", all);
    b6RenderRunnerSoft();
  };
  window.bf6SaveQComment = function (qid) {
    var el = document.getElementById("bf6-qcomment"); if (!el || !el.value.trim()) return;
    var all = b6Get("bf6-qcomments", {});
    all[qid] = all[qid] || [];
    all[qid].push({ text: el.value.trim(), ts: Date.now() });
    b6Set("bf6-qcomments", all);
    b6RenderRunnerSoft();
  };
  /* 19. Pause / resume — the whole run state is saved and restored exactly. */
  window.bf6PauseRun = function () {
    if (!B6RUN) return;
    var save = { title: B6RUN.title, tag: B6RUN.tag, set: B6RUN.set, i: B6RUN.i, results: B6RUN.results,
      timed: B6RUN.timed, timerMode: B6RUN.timerMode, totalSecs: B6RUN.totalSecs, elapsed: b6Elapsed(),
      returnView: B6RUN.returnView, subjectLabel: B6RUN.subjectLabel, savedAt: Date.now() };
    b6Set("bf6-paused", save);
    B6RUN = null;
    clearInterval(window.__bf6Timer);
    bfGo6("testlab6");
  };
  window.bf6ResumeRun = function () {
    var s = b6Get("bf6-paused", null); if (!s) return;
    B6RUN = { title: s.title, tag: s.tag, set: s.set, i: s.i, picked: null, checked: false, conf: "somewhat", guess: false,
      results: s.results || [], startedAt: Date.now() - (s.elapsed || 0) * 1000, qStartedAt: Date.now(), pausedTotal: 0,
      timed: s.timed, timerMode: s.timerMode, totalSecs: s.totalSecs, returnView: s.returnView, subjectLabel: s.subjectLabel, finished: false };
    b6Set("bf6-paused", null);
    b6RenderRunner();
  };
  window.bf6DiscardPaused = function () { b6Set("bf6-paused", null); var m = b6Main(); if (m && STATE.deskView === "testlab6") m.innerHTML = bf6RenderTestLab(); };
  function b6RunnerDone() {
    var r = B6RUN; r.finished = true;
    clearInterval(window.__bf6Timer);
    var right = r.results.filter(function (x) { return x.correct; }).length;
    var pct = r.results.length ? Math.round(right / r.results.length * 100) : 0;
    var hist = b6Get("bf6-test-history", []);
    hist.unshift({ ts: Date.now(), title: r.title, subject: r.subjectLabel, n: r.results.length, right: right, pct: pct, secs: b6Elapsed(), timed: r.timed });
    b6Set("bf6-test-history", hist.slice(0, 120));
    if (r.tag === "Daily challenge") {
      var done = b6Get("bf6-daily", {});
      done[b6DayKey(Date.now())] = { pct: pct, n: r.results.length, right: right };
      b6Set("bf6-daily", done);
    }
    var guesses = r.results.filter(function (x) { return x.guess; });
    var guessRight = guesses.filter(function (x) { return x.correct; }).length;
    var html = b6Head("EVERYDAY EDGE · SET COMPLETE", r.title + " — " + pct + "%",
      "Score " + right + " of " + r.results.length + " · Time " + b6FmtSecs(b6Elapsed()) + (r.timed ? " (timed)" : " (untimed)") +
      (guesses.length ? " · You marked " + guesses.length + " guess" + (guesses.length === 1 ? "" : "es") + " and got " + guessRight + " of them right — a right guess still needs the rule re-read." : "") +
      " This run is saved in your Test History.");
    /* 14. Answer review mode — every answer, not just the wrong ones. */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Review every answer</div>' +
      r.results.map(function (x, xi) {
        return '<div style="margin-top:12px; padding:12px; border:1px solid var(--border-color); border-radius:8px; background:' + (x.correct ? "var(--status-green-bg)" : "var(--status-red-bg)") + ';">' +
          '<div style="font-size:13px; font-weight:700;">' + (xi + 1) + ". " + (x.correct ? "Correct" : "Not correct") + ' · ' + b6Esc(x.topic || "") + ' · ' + b6Esc(x.difficulty || "") + (x.guess ? ' · <span class="pill-badge gold">your guess</span>' : "") + (x.conf ? ' · confidence: ' + b6Esc(x.conf) : "") + "</div>" +
          '<p style="font-size:13.5px; line-height:1.6; margin-top:5px;">' + b6Esc(x.stem) + "</p>" +
          '<p style="font-size:13px; margin-top:4px;">Your answer: <strong>' + "ABCDEFGH"[x.picked] + ".</strong> " + b6Esc(x.options[x.picked] || "") + "<br>Correct answer: <strong>" + "ABCDEFGH"[x.correctIdx] + ".</strong> " + b6Esc(x.options[x.correctIdx] || "") + "</p>" +
          '<p style="font-size:13px; line-height:1.6; margin-top:4px;">' + b6Esc(x.explanation) + "</p>" +
          (x.correct ? "" : '<button class="btn btn-sm" style="margin-top:6px;" onclick="bf6Speak(\'' + b6Esc(x.explanation).replace(/'/g, "\\'").slice(0, 600) + '\')">▶ Hear this explanation</button>') + "</div>";
      }).join("") + "</div>";
    html += '<div class="card" style="padding:16px;"><div style="display:flex; gap:8px; flex-wrap:wrap;">' +
      '<button class="btn btn-primary" onclick="bfGo6(\'' + r.returnView + '\')">Back</button>' +
      '<button class="btn" onclick="bfGo(\'missed\')">Missed-Question Review</button>' +
      '<button class="btn" onclick="bfGo6(\'reports6\')">Reports</button></div></div>';
    B6RUN = null;
    return html;
  }

  /* ==========================================================================
     TEST LAB — 10 · 11 · 12 · 13 · 15 · 16 · 18 · 20 · 22 (+ runner features)
     ========================================================================== */
  var B6TL = { subject: "mixed", topic: "all", difficulty: "all" };
  window.B6TL = B6TL;
  window.bf6TlSubject = function (v) { B6TL.subject = v; B6TL.topic = "all"; var m = b6Main(); if (m) m.innerHTML = bf6RenderTestLab(); };
  window.bf6TlStart = function () {
    var lenEl = document.getElementById("bf6-tl-len");
    var len = lenEl ? Math.max(1, Math.min(50, parseInt(lenEl.value, 10) || 10)) : 10;
    var timedEl = document.getElementById("bf6-tl-timed");
    var modeEl = document.getElementById("bf6-tl-timermode");
    var timed = timedEl ? timedEl.value === "timed" : true;
    var timerMode = modeEl ? modeEl.value : "down";
    var pool = [];
    if (B6TL.subject === "mixed") {
      try { SUBJECTS_DATA.forEach(function (s) { pool = pool.concat(b6Pool(s.id, 2, 8)); }); } catch (e) {}
    } else pool = b6Pool(B6TL.subject, 3);
    if (B6TL.topic !== "all") pool = pool.filter(function (q) { return q.topic === B6TL.topic; });
    if (B6TL.difficulty !== "all") pool = pool.filter(function (q) { return q.difficulty === B6TL.difficulty; });
    pool = b6Shuffle(pool, Date.now() % 99991).slice(0, len);
    if (!pool.length) { var st = document.getElementById("bf6-tl-status"); if (st) st.textContent = "No questions match those filters — widen the topic or difficulty."; return; }
    var subjName = B6TL.subject === "mixed" ? "All subjects" : (b6Subject(B6TL.subject) || {}).name;
    bf6StartRun("Custom test — " + subjName, "Test Lab", pool, { timed: timed, timerMode: timerMode, returnView: "testlab6", subjectLabel: subjName });
  };
  function bf6RenderTestLab() {
    var paused = b6Get("bf6-paused", null);
    var hist = b6Get("bf6-test-history", []);
    var topics = [];
    if (B6TL.subject !== "mixed") {
      var seen = {};
      b6Pool(B6TL.subject, 3).forEach(function (q) { if (!seen[q.topic]) { seen[q.topic] = 1; topics.push(q.topic); } });
      topics.sort();
    }
    var html = b6Head("EVERYDAY EDGE · TEST LAB", "Test Lab — build the test you need",
      "Filter by doctrine and difficulty, shuffle every subject together, choose timed or untimed and how the timer reads, set any length, pause and come back later — and afterwards review every answer, not just the misses.");
    if (paused) {
      html += '<div class="bf5-reminder-banner"><span><strong>Paused test waiting:</strong> ' + b6Esc(paused.title) + " — question " + (paused.i + 1) + " of " + paused.set.length + ", paused " + new Date(paused.savedAt).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + '.</span><span style="display:flex; gap:6px;"><button class="btn btn-sm btn-primary" onclick="bf6ResumeRun()">Resume it</button><button class="btn btn-sm" onclick="bf6DiscardPaused()">Discard</button></span></div>';
    }
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Build a test</div>' +
      '<div class="bf2-quiz-form" style="margin-top:12px;">' +
      '<label>Subject<select id="bf6-tl-subject" onchange="bf6TlSubject(this.value)"><option value="mixed"' + (B6TL.subject === "mixed" ? " selected" : "") + '>All subjects — random shuffle</option>' +
      (function () { try { return SUBJECTS_DATA.map(function (s) { return '<option value="' + s.id + '"' + (B6TL.subject === s.id ? " selected" : "") + ">" + b6Esc(s.name) + "</option>"; }).join(""); } catch (e) { return ""; } })() + "</select></label>" +
      '<label>Doctrine / topic<select id="bf6-tl-topic" onchange="B6TL.topic=this.value"><option value="all">All doctrines</option>' +
      topics.map(function (t) { return '<option value="' + b6Esc(t) + '"' + (B6TL.topic === t ? " selected" : "") + ">" + b6Esc(t) + "</option>"; }).join("") + "</select></label>" +
      '<label>Difficulty<select id="bf6-tl-diff" onchange="B6TL.difficulty=this.value">' + ["all", "Easy", "Medium", "Hard"].map(function (d) { return '<option value="' + d + '"' + (B6TL.difficulty === d ? " selected" : "") + ">" + (d === "all" ? "All difficulties" : d) + "</option>"; }).join("") + "</select></label></div>" +
      '<div class="bf2-quiz-form" style="margin-top:12px;">' +
      '<label>Questions (1–50)<input id="bf6-tl-len" type="number" min="1" max="50" value="10" style="font:inherit; padding:8px 10px; border:1px solid var(--border-color); border-radius:8px; background:var(--bg-card); color:var(--text-primary);"></label>' +
      '<label>Timing<select id="bf6-tl-timed"><option value="timed">Timed — 1.8 min per question</option><option value="untimed">Untimed — learn at your pace</option></select></label>' +
      '<label>Timer display<select id="bf6-tl-timermode"><option value="down">Count down</option><option value="up">Count up</option></select></label></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:10px;">Difficulty is a practice tag from each question&rsquo;s reading load (stem + answers): under exam timing, longer reads are harder to finish. Random mode shuffles all nine subjects together, the way the real exam mixes them.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><button class="btn btn-primary" onclick="bf6TlStart()">Start test</button><span id="bf6-tl-status" style="font-size:12.5px; color:var(--status-red);"></span></div></div>';
    /* 17. Flag categories summary */
    var flagcats = b6Get("bf6-flagcats", {});
    var fc = { hard: 0, tricky: 0, review: 0 };
    Object.keys(flagcats).forEach(function (k) { ["hard", "tricky", "review"].forEach(function (c) { if (flagcats[k][c]) fc[c]++; }); });
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Your flagged questions</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;"><span class="pill-badge burgundy">Hard · ' + fc.hard + '</span><span class="pill-badge burgundy">Tricky · ' + fc.tricky + '</span><span class="pill-badge burgundy">Review later · ' + fc.review + '</span>' +
      '<button class="btn btn-sm" onclick="bfGo4(\'flags\')">Open flagged questions</button><button class="btn btn-sm" onclick="bfGo(\'missed\')">Missed-Question Review</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Inside any Everyday Edge test, after you check an answer you can flag it Hard, Tricky, or Review later — the categories stay separate, so a tricky question never hides inside the hard pile.</p></div>';
    /* 22. Confidence history */
    var answers = b6AllAnswers().filter(function (e) { return e.conf; });
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Confidence History</div>' + b6ConfidenceChart(answers) + "</div>";
    /* 15 + 16. Test history & score comparison */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Test History</div>' +
      (hist.length ? hist.slice(0, 12).map(function (h) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b6Esc(h.title) + '<br><span style="color:var(--text-muted); font-size:12px;">' + new Date(h.ts).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " · " + h.n + " questions · " + b6FmtSecs(h.secs || 0) + (h.timed ? " · timed" : " · untimed") + '</span></span><span class="pill-badge' + (h.pct >= 70 ? " gold" : " burgundy") + '">' + h.pct + "%</span></div>";
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No finished Everyday Edge tests yet — every test you complete lands here.</p>') + "</div>";
    var bySubj = {};
    b6AllAnswers().forEach(function (e) { if (!e.subject) return; bySubj[e.subject] = bySubj[e.subject] || { n: 0, c: 0 }; bySubj[e.subject].n++; if (e.correct) bySubj[e.subject].c++; });
    var subjRows = Object.keys(bySubj).map(function (sid) { var s = bySubj[sid]; return { name: (b6Subject(sid) || {}).name || sid, n: s.n, acc: Math.round(s.c / s.n * 100) }; }).sort(function (a, b) { return b.acc - a.acc; });
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Score Comparison — by subject</div>' +
      (subjRows.length ? subjRows.map(function (r) {
        return '<div style="margin-top:9px;"><div style="display:flex; justify-content:space-between; font-size:13px;"><span>' + b6Esc(r.name) + '</span><span><strong>' + r.acc + "%</strong> · " + r.n + ' answered</span></div><div class="bf-weak-track"><div class="bf-weak-fill' + (r.acc >= 70 ? " ok" : r.acc >= 55 ? " mid" : "") + '" style="width:' + r.acc + '%;"></div></div></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Answer questions in any test and your subjects line up here, strongest first.</p>') + "</div></div>";
    return html;
  }
  function b6ConfidenceChart(answers) {
    if (!answers.length) return '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">No confidence-tagged answers yet. Tag your confidence before checking in any Everyday Edge or Mastery Lab test and the trend appears here.</p>';
    var weeks = {};
    answers.forEach(function (e) {
      var d = new Date(e.ts || 0); var monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
      var k = b6DayKey(monday.getTime());
      weeks[k] = weeks[k] || { sureN: 0, sureC: 0, allN: 0, allC: 0 };
      weeks[k].allN++; if (e.correct) weeks[k].allC++;
      if (e.conf === "sure") { weeks[k].sureN++; if (e.correct) weeks[k].sureC++; }
    });
    var keys = Object.keys(weeks).sort().slice(-10);
    return keys.map(function (k) {
      var w = weeks[k];
      var allAcc = Math.round(w.allC / w.allN * 100);
      var sureAcc = w.sureN ? Math.round(w.sureC / w.sureN * 100) : null;
      var gap = sureAcc == null ? null : sureAcc - allAcc;
      return '<div class="bf-task-row"><span style="font-size:13.5px;">Week of ' + k.slice(5) + '</span><span style="font-size:13px;">Overall ' + allAcc + "% (" + w.allN + ")" + (sureAcc == null ? " · no “sure” answers" : " · When sure: " + sureAcc + "% (" + w.sureN + ")" + (gap >= 15 ? " · well calibrated" : gap <= 0 ? " · <strong>overconfident — slow down on “sure”</strong>" : "")) + "</span></div>";
    }).join("") + '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Calibration is a skill: your “sure” accuracy should sit well above your overall accuracy. When it does not, the rules feel learned before they are.</p>';
  }

  /* ==========================================================================
     TODAY & DAILY — 6 · 7 · 23 · 24 · 25 · 47 · 48 · 49 · 50 · 81 · 82 · 83
     ========================================================================== */
  function b6DailySet() {
    var seed = b6DayNum(Date.now());
    var set = [];
    try {
      for (var i = 0; i < 5; i++) {
        var subj = SUBJECTS_DATA[(seed + i * 2) % SUBJECTS_DATA.length];
        var ci = (seed * (i + 3)) % subj.chapters.length;
        var ch = subj.chapters[ci];
        var bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(subj.id, ch.num, ch.title || "") : null;
        if (bank && bank.length) set.push(b6NormQ(bank[(seed * 7 + i * 13) % bank.length], subj.id));
      }
    } catch (e) {}
    return set;
  }
  function b6Qotd(daysAgo) {
    var seed = b6DayNum(Date.now()) - (daysAgo || 0);
    try {
      var subj = SUBJECTS_DATA[((seed % SUBJECTS_DATA.length) + SUBJECTS_DATA.length) % SUBJECTS_DATA.length];
      var ci = ((seed * 5) % subj.chapters.length + subj.chapters.length) % subj.chapters.length;
      var ch = subj.chapters[ci];
      var bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(subj.id, ch.num, ch.title || "") : null;
      if (bank && bank.length) return { q: b6NormQ(bank[((seed * 11) % bank.length + bank.length) % bank.length], subj.id), subjName: subj.name, seed: seed };
    } catch (e) {}
    return null;
  }
  window.bf6StartDaily = function () {
    var set = b6DailySet();
    if (set.length) bf6StartRun("Daily Challenge — " + new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), "Daily challenge", set, { timed: false, returnView: "today6", subjectLabel: "Daily challenge" });
  };
  window.bf6QotdReveal = function (daysAgo) {
    var el = document.getElementById("bf6-qotd-a-" + daysAgo);
    if (el) el.style.display = el.style.display === "none" ? "" : "none";
  };
  window.bf6Preset = function (kind) {
    if (kind === "review30") bfGo5("reviewqueue");
    else if (kind === "rapid15") bfGo2("rapid");
    else if (kind === "deep60") {
      var rec = b6Recommend();
      if (rec) openSubject(rec.sid, rec.idx, "resources");
      else switchDeskView("dashboard");
    } else if (kind === "daily") bf6StartDaily();
  };
  function b6Recommend() {
    var weak = b6WeakTopics().filter(function (t) { return t.acc < 70; });
    if (weak.length) { var w = weak[0]; return { sid: w.sid, idx: w.chIdx || 0, why: w.sname + " · " + w.label + " — " + w.acc + "% across " + w.attempts + " answers" }; }
    try {
      for (var i = 0; i < SUBJECTS_DATA.length; i++) {
        var s = SUBJECTS_DATA[i];
        for (var ci = 0; ci < s.chapters.length; ci++) {
          if (!STATE.completedCases.has(s.id + "-" + s.chapters[ci].num)) return { sid: s.id, idx: ci, why: "Your next unfinished chapter in " + s.name };
        }
      }
    } catch (e) {}
    return null;
  }
  function bf6RenderToday() {
    var todayKey = b6DayKey(Date.now());
    var dailyDone = b6Get("bf6-daily", {})[todayKey];
    var rule = b6RuleOfDay(0);
    var cases = []; try { cases = window.CASE_BRIEFS || []; } catch (e) {}
    var caseDay = cases.length ? cases[b6DayNum(Date.now()) % cases.length] : null;
    var doctrines = [];
    try { SUBJECTS_DATA.forEach(function (s) { s.chapters.forEach(function (c) { doctrines.push({ sid: s.id, name: s.name, title: c.title }); }); }); } catch (e) {}
    var doctrine = doctrines.length ? doctrines[b6DayNum(Date.now()) % doctrines.length] : null;
    var qotd = b6Qotd(0);
    var rec = b6Recommend();
    var lastPos = b6Get("bf6-lastpos", null);
    var recent = b6Get("bf6-recent", []);
    var dueRules = b6RuleDue().length;
    var html = b6Head("EVERYDAY EDGE · TODAY", "Today — challenge, recommendations, and where you left off",
      "Everything daily in one place: today's challenge and question, the rule, case, and doctrine of the day, and the lecture the recommendation engine picks from your own weak areas.");
    /* 82. Continue where you left off */
    if (lastPos) {
      var lc = b6CtxByKey(lastPos.sid, lastPos.idx);
      if (lc) html += '<div class="card" style="padding:16px; margin-bottom:12px; border-color:var(--accent-gold);"><div class="serif-h3">Continue where you left off</div>' +
        '<p style="font-size:13.5px; margin-top:4px;">' + b6Esc(lc.label) + ' · ' + b6Esc(lastPos.tab || "lectures") + " tab · " + new Date(lastPos.ts).toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" }) + '</p>' +
        '<div style="margin-top:8px;"><button class="btn btn-primary" onclick="openSubject(\'' + lastPos.sid + "'," + lastPos.idx + ",'" + (lastPos.tab || "lectures") + '\')">Resume this lecture</button></div></div>';
    }
    /* 25 + 6 + 83 */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Recommended next lecture</div>' +
      (rec ? '<p style="font-size:13.5px; margin-top:4px;">' + b6Esc(rec.why) + '.</p><div style="margin-top:8px;"><button class="btn btn-primary" onclick="openSubject(\'' + rec.sid + "'," + rec.idx + ",'resources')\">Open the recommendation</button></div>"
        : '<p style="font-size:13.5px; margin-top:4px;">Answer questions in the Tests tabs and the engine will point at your weakest doctrine, with its lecture.</p>') +
      '<div class="serif-h3" style="margin-top:16px;">Study session presets</div>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;"><button class="btn btn-sm" onclick="bf6Preset(\'daily\')">Daily challenge · ~9 min</button><button class="btn btn-sm" onclick="bf6Preset(\'rapid15\')">Rapid-fire · 15 min</button><button class="btn btn-sm" onclick="bf6Preset(\'review30\')">Spaced review · 30 min</button><button class="btn btn-sm" onclick="bf6Preset(\'deep60\')">Deep dive · 1 hour</button></div></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Daily Challenge</div>' +
      (dailyDone ? '<p style="font-size:13.5px; margin-top:4px;">Done for today — <strong>' + dailyDone.right + " of " + dailyDone.n + " (" + dailyDone.pct + '%)</strong>. A new set arrives tomorrow.</p><div style="margin-top:8px;"><button class="btn" onclick="bf6StartDaily()">Replay today&rsquo;s set</button></div>'
        : '<p style="font-size:13.5px; margin-top:4px;">Five questions, five different subjects, picked fresh for today. Different every day; short enough to never skip.</p><div style="margin-top:8px;"><button class="btn btn-primary" onclick="bf6StartDaily()">Start today&rsquo;s challenge</button></div>') +
      (dueRules ? '<p style="font-size:13px; margin-top:10px;"><strong>Daily rule review:</strong> ' + dueRules + ' rule' + (dueRules === 1 ? "" : "s") + ' due. <button class="btn btn-sm" onclick="bfGo6(\'cases6\')">Review rules</button></p>' : "") + "</div></div>";
    /* 48 + 49 + 50 */
    html += '<div class="three-col-grid" style="margin-bottom:12px;">' +
      '<div class="card" style="padding:15px; margin-bottom:0;"><div class="eyebrow">RULE OF THE DAY</div>' + (rule ? '<p style="font-size:13.5px; line-height:1.6; margin-top:6px;">' + b6Esc(rule.text.slice(0, 340)) + '</p><p style="font-size:12px; color:var(--text-muted); margin-top:6px;">' + b6Esc(rule.sname) + " · Ch. " + rule.chNum + '</p><button class="btn btn-sm" style="margin-top:6px;" onclick="bf6OpenRes(\'' + rule.sid + "\'," + rule.idx + ')">Read the lecture</button>' : '<p style="font-size:13px;">—</p>') + "</div>" +
      '<div class="card" style="padding:15px; margin-bottom:0;"><div class="eyebrow">CASE OF THE DAY</div>' + (caseDay ? '<p style="font-family:var(--font-serif); font-size:16px; font-weight:600; margin-top:6px;">' + b6Esc(caseDay.name) + '</p><p style="font-size:12.5px; color:var(--text-muted);">' + b6Esc(caseDay.cite || "") + " · " + b6Esc(caseDay.subject || "") + '</p><p style="font-size:13.5px; line-height:1.6; margin-top:5px;">' + b6Esc(caseDay.rule || caseDay.holding || "") + '</p><button class="btn btn-sm" style="margin-top:6px;" onclick="bfGo6(\'cases6\')">Quiz yourself on holdings</button>' : '<p style="font-size:13px;">—</p>') + "</div>" +
      '<div class="card" style="padding:15px; margin-bottom:0;"><div class="eyebrow">DOCTRINE OF THE DAY</div>' + (doctrine ? '<p style="font-family:var(--font-serif); font-size:16px; font-weight:600; margin-top:6px; line-height:1.35;">' + b6Esc(doctrine.title) + '</p><p style="font-size:12.5px; color:var(--text-muted); margin-top:4px;">' + b6Esc(doctrine.name) + '</p><button class="btn btn-sm" style="margin-top:6px;" onclick="bfGo5(\'mastery\')">Take a doctrine mastery test</button>' : '<p style="font-size:13px;">—</p>') + "</div>";
    /* 7. Question of the day + archive */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Question of the Day — and the archive</div>' +
      (qotd ? '<p style="font-size:14px; line-height:1.65; margin-top:8px;"><strong>Today · ' + b6Esc(qotd.subjName) + ":</strong> " + b6Esc(qotd.q.stem) + '</p>' +
        '<button class="btn btn-sm" onclick="bf6QotdReveal(0)">Show the answer</button><div id="bf6-qotd-a-0" style="display:none; margin-top:8px; font-size:13.5px; line-height:1.65; padding:10px 12px; border:1px solid var(--border-color); border-radius:8px; background:var(--bg-soft);"><strong>Correct: ' + "ABCDEFGH"[qotd.q.correct] + ".</strong> " + b6Esc(qotd.q.explanation) + "</div>" : "") +
      '<div class="eyebrow" style="margin-top:16px;">PAST 14 DAYS</div>' +
      (function () {
        var rows = "";
        for (var d = 1; d <= 14; d++) {
          var item = b6Qotd(d); if (!item) continue;
          var date = new Date(Date.now() - d * 86400000);
          rows += '<div class="bf-task-row"><span style="font-size:13px;"><strong>' + date.toLocaleDateString([], { month: "short", day: "numeric" }) + " · " + b6Esc(item.subjName) + '</strong><br><span style="color:var(--text-secondary);">' + b6Esc(item.q.stem.slice(0, 120)) + '…</span></span><button class="btn btn-sm" onclick="bf6QotdReveal(' + d + ')">Answer</button></div>' +
            '<div id="bf6-qotd-a-' + d + '" style="display:none; font-size:13px; line-height:1.6; padding:8px 10px;"><strong>Correct: ' + "ABCDEFGH"[item.q.correct] + ".</strong> " + b6Esc(item.q.explanation.slice(0, 400)) + "</div>";
        }
        return rows;
      })() + "</div>";
    /* 81. Recently viewed */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Recently Viewed</div>' +
      (recent.length ? recent.map(function (r) {
        var c = b6CtxByKey(r.sid, r.idx); if (!c) return "";
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b6Esc(c.label) + '</span><span style="display:flex; gap:6px; align-items:center;"><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(r.ts).toLocaleDateString([], { month: "short", day: "numeric" }) + '</span><button class="btn btn-sm" onclick="openSubject(\'' + r.sid + "'," + r.idx + ",'lectures')\">Open</button></span></div>";
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Lectures you open collect here, newest first.</p>') + "</div>";
    /* 24. Study plan templates */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Study Plan Templates</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Three pre-built skeletons. Each runs the same order — subjects in exam weight order, then mixed review, then full simulations — compressed or stretched to the time you actually have.</p>' +
      [["3-month sprint", "12 weeks", "Two subjects at a time, 25–30 hrs/week. Weeks 1–8: all nine subjects, one week each with the ninth folded into week 8. Weeks 9–10: mixed-subject tests + weak-doctrine repair. Weeks 11–12: two full simulations, essay and MPT blocks daily."],
       ["6-month standard", "26 weeks", "One subject every two weeks for weeks 1–18, with a spaced-review day each week. Weeks 19–22: cross-subject mixing and timed sets. Weeks 23–26: simulations, NYLC/NYLE module, and taper. 15–20 hrs/week."],
       ["12-month foundation", "52 weeks", "One subject a month for months 1–9, lectures first, questions second, briefs third — depth before speed. Months 10–11: mixed testing and writing practice. Month 12: two full simulations and a final weak-area pass. 8–12 hrs/week."]]
      .map(function (t) {
        return '<div style="margin-top:12px;"><div style="font-size:14px; font-weight:700;">' + t[0] + ' <span class="pill-badge gold">' + t[1] + '</span></div><p style="font-size:13.5px; line-height:1.65; margin-top:3px;">' + t[2] + '</p></div>';
      }).join("") +
      '<div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-sm" onclick="bfGo(\'plan\')">Open my adaptive plan</button><button class="btn btn-sm" onclick="bfGo5(\'planner\')">Planner &amp; calendar export</button></div></div>';
    return html;
  }

  /* ==========================================================================
     LECTURE TOOLS — 1 · 2 · 3 · 4 · 5 · 8 · 80 · 89
     ========================================================================== */
  /* 2. Sleep timer — stops speech, audio, and video when it fires. */
  var B6SLEEP = { endsAt: 0, int: null };
  window.bf6SleepSet = function (mins) {
    clearInterval(B6SLEEP.int);
    if (!mins) { B6SLEEP.endsAt = 0; b6SleepUi("Sleep timer off."); return; }
    B6SLEEP.endsAt = Date.now() + mins * 60000;
    b6SleepUi("Audio stops in " + mins + " min.");
    B6SLEEP.int = setInterval(function () {
      var left = Math.ceil((B6SLEEP.endsAt - Date.now()) / 1000);
      if (left <= 0) {
        clearInterval(B6SLEEP.int); B6SLEEP.endsAt = 0;
        try { speechSynthesis.cancel(); } catch (e) {}
        document.querySelectorAll("audio, video").forEach(function (el) { try { el.pause(); } catch (e) {} });
        b6SleepUi("Sleep timer: audio stopped. Good night — the queue will be here tomorrow.");
        if (b6Get("bf6-notifprefs", {}).sleep !== false) b6Banner("Sleep timer stopped all audio.");
      } else b6SleepUi("Audio stops in " + b6FmtSecs(left) + ".");
    }, 1000);
  };
  function b6SleepUi(msg) { document.querySelectorAll(".bf6-sleep-status").forEach(function (el) { el.textContent = msg; }); }
  /* 4/5. Bookmarks & video notes */
  function b6ParseTime(str) {
    var p = String(str || "").split(":").map(function (x) { return parseInt(x, 10) || 0; });
    return p.length === 2 ? p[0] * 60 + p[1] : (p[0] || 0);
  }
  window.bf6Seek = function (secs) {
    var frame = document.querySelector(".media-stage iframe");
    if (!frame || !frame.src) { b6Banner("Open the lecture first, then jump."); return; }
    var src = frame.src.replace(/([?&])start=\d+/g, "$1").replace(/([?&])autoplay=\d/g, "$1");
    frame.src = src + (src.indexOf("?") === -1 ? "?" : "&") + "start=" + secs + "&autoplay=1";
  };
  window.bf6AddMark = function (ctxKey, kind) {
    var tEl = document.getElementById("bf6-mark-time"), nEl = document.getElementById("bf6-mark-note");
    if (!tEl) return;
    var secs = b6ParseTime(tEl.value);
    var all = b6Get("bf6-vmarks", {});
    all[ctxKey] = all[ctxKey] || [];
    all[ctxKey].push({ secs: secs, note: (nEl ? nEl.value.trim() : ""), kind: kind, ts: Date.now() });
    all[ctxKey].sort(function (a, b) { return a.secs - b.secs; });
    b6Set("bf6-vmarks", all);
    renderAll();
  };
  window.bf6DelMark = function (ctxKey, ts) {
    var all = b6Get("bf6-vmarks", {});
    all[ctxKey] = (all[ctxKey] || []).filter(function (m) { return m.ts !== ts; });
    b6Set("bf6-vmarks", all);
    renderAll();
  };
  window.bf6JumpMark = function (sid, idx, secs) {
    openSubject(sid, idx, "lectures");
    setTimeout(function () { bf6Seek(secs); }, 700);
  };
  window.bf6ToggleFavLecture = function (ctxKey) {
    var favs = b6Get("bf6-favlectures", []);
    var i = favs.indexOf(ctxKey);
    if (i === -1) favs.unshift(ctxKey); else favs.splice(i, 1);
    b6Set("bf6-favlectures", favs.slice(0, 60));
    renderAll();
  };
  window.bf6ToggleLectureDone = function (ctxKey) {
    var done = b6Get("bf6-lecture-done", []);
    var i = done.indexOf(ctxKey);
    if (i === -1) done.push(ctxKey); else done.splice(i, 1);
    b6Set("bf6-lecture-done", done);
    renderAll();
  };
  window.bf6AddLectureComment = function (ctxKey) {
    var el = document.getElementById("bf6-lc-input"); if (!el || !el.value.trim()) return;
    var all = b6Get("bf6-lcomments", {});
    all[ctxKey] = all[ctxKey] || [];
    all[ctxKey].push({ text: el.value.trim(), ts: Date.now() });
    b6Set("bf6-lcomments", all);
    renderAll();
  };
  /* 1. Transcript search — searches inside the lecture text itself. */
  var B6_CORPUS = null;
  function b6Corpus() {
    if (B6_CORPUS) return B6_CORPUS;
    var out = [];
    try {
      SUBJECTS_DATA.forEach(function (subj) {
        subj.chapters.forEach(function (ch, ci) {
          var parts = [];
          if (ch.lectureScript) parts.push(ch.lectureScript);
          if (ch.summary) parts.push(ch.summary);
          if (ch.resources) ["plainEnglish", "rulesExceptions", "landmarkCases", "workedApplications"].forEach(function (k) { if (ch.resources[k]) parts.push(ch.resources[k]); });
          if (parts.length) out.push({ sid: subj.id, idx: ci, sname: subj.name, num: ch.num, title: ch.title, script: !!ch.lectureScript, text: parts.join("\n\n") });
        });
      });
    } catch (e) {}
    B6_CORPUS = out;
    return out;
  }
  window.bf6TranscriptSearch = function () {
    var input = document.getElementById("bf6-ts-input");
    var box = document.getElementById("bf6-ts-results");
    if (!input || !box) return;
    var q = input.value.trim().toLowerCase();
    if (q.length < 3) { box.innerHTML = '<p style="font-size:13px; color:var(--text-muted);">Type at least 3 letters — the search runs inside the lecture text, not the titles.</p>'; return; }
    var hits = [];
    b6Corpus().forEach(function (c) {
      var lower = c.text.toLowerCase();
      var ix = lower.indexOf(q);
      if (ix !== -1) {
        var snip = c.text.slice(Math.max(0, ix - 110), ix + q.length + 130).replace(/\s+/g, " ");
        hits.push({ c: c, snip: snip });
      }
    });
    if (!hits.length) { box.innerHTML = '<p style="font-size:13.5px;">No lecture text contains “' + b6Esc(q) + '”.</p>'; return; }
    box.innerHTML = '<p style="font-size:12.5px; color:var(--text-muted); margin-bottom:8px;">' + hits.length + " lecture" + (hits.length === 1 ? "" : "s") + " mention it:</p>" + hits.slice(0, 20).map(function (h) {
      var ix = h.snip.toLowerCase().indexOf(q);
      var marked = b6Esc(h.snip.slice(0, ix)) + "<mark>" + b6Esc(h.snip.slice(ix, ix + q.length)) + "</mark>" + b6Esc(h.snip.slice(ix + q.length));
      return '<div class="bf-task-row"><span style="font-size:13px;"><strong>' + b6Esc(h.c.sname) + " · Ch. " + h.c.num + " — " + b6Esc(h.c.title) + '</strong>' + (h.c.script ? ' <span class="pill-badge gold">full transcript</span>' : "") + '<br><span style="color:var(--text-secondary);">…' + marked + '…</span></span><button class="btn btn-sm" onclick="openSubject(\'' + h.c.sid + "'," + h.c.idx + ",'lectures')\">Open lecture</button></div>";
    }).join("");
  };
  /* 3. Speed reading trainer — RSVP over a chapter's own Resources text. */
  var B6SRD = { words: [], i: 0, timer: null, ctx: null, wpm: 350 };
  window.bf6SrdLoad = function (val) {
    var p = (val || "").split(":"); if (p.length < 2) return;
    var ctx = b6CtxByKey(p[0], parseInt(p[1], 10)); if (!ctx) return;
    B6SRD.ctx = ctx;
    var text = ((ctx.ch.resources && ctx.ch.resources.plainEnglish) || ctx.ch.summary || "");
    B6SRD.words = text.split(/\s+/).filter(Boolean);
    B6SRD.i = 0;
    bf6SrdShow();
  };
  function bf6SrdShow() {
    var el = document.getElementById("bf6-srd-word");
    var meta = document.getElementById("bf6-srd-meta");
    if (!el) return;
    el.textContent = B6SRD.words[B6SRD.i] || "— pick a lecture above —";
    if (meta) meta.textContent = B6SRD.words.length ? ("Word " + (B6SRD.i + 1) + " of " + B6SRD.words.length + " · " + B6SRD.wpm + " wpm · " + (B6SRD.ctx ? B6SRD.ctx.label : "")) : "";
  }
  window.bf6SrdToggle = function () {
    if (B6SRD.timer) { clearInterval(B6SRD.timer); B6SRD.timer = null; var b = document.getElementById("bf6-srd-btn"); if (b) b.textContent = "Start"; return; }
    if (!B6SRD.words.length) return;
    var b2 = document.getElementById("bf6-srd-btn"); if (b2) b2.textContent = "Pause";
    B6SRD.timer = setInterval(function () {
      B6SRD.i++;
      if (B6SRD.i >= B6SRD.words.length) {
        clearInterval(B6SRD.timer); B6SRD.timer = null; B6SRD.i = 0;
        var el = document.getElementById("bf6-srd-word"); if (el) el.textContent = "Finished — now prove it stuck:";
        var done = document.getElementById("bf6-srd-done"); if (done) done.style.display = "";
        var bb = document.getElementById("bf6-srd-btn"); if (bb) bb.textContent = "Start again";
        return;
      }
      bf6SrdShow();
    }, Math.round(60000 / B6SRD.wpm));
  };
  window.bf6SrdWpm = function (v) {
    B6SRD.wpm = parseInt(v, 10) || 350;
    if (B6SRD.timer) { bf6SrdToggle(); bf6SrdToggle(); }
    bf6SrdShow();
  };
  window.bf6SrdQuiz = function () {
    if (!B6SRD.ctx) return;
    var set = b6ChapterPool(B6SRD.ctx.sid, B6SRD.ctx.idx, 3);
    if (set.length) bf6StartRun("Comprehension check — after speed reading", "Speed reading", set, { timed: false, returnView: "lectool6", subjectLabel: B6SRD.ctx.subjName });
  };
  var B6LT_SEL = null;
  window.bf6LtPick = function (val) { B6LT_SEL = val; var m = b6Main(); if (m) m.innerHTML = bf6RenderLecTool(); };
  function bf6RenderLecTool() {
    var ctx = null;
    if (B6LT_SEL) { var p = B6LT_SEL.split(":"); ctx = b6CtxByKey(p[0], parseInt(p[1], 10)); }
    ctx = ctx || b6Context() || b6CtxByKey("civpro", 0);
    var marks = b6Get("bf6-vmarks", {})[ctx.key] || [];
    var favs = b6Get("bf6-favlectures", []);
    var done = b6Get("bf6-lecture-done", []);
    var comments = b6Get("bf6-lcomments", {})[ctx.key] || [];
    var html = b6Head("EVERYDAY EDGE · LECTURES", "Lecture Tools — transcripts, bookmarks, notes, badges",
      "Search inside lecture text, pin timestamps, keep notes tied to the minute they belong to, set a sleep timer for listening, and train your reading speed on the Resources themselves.");
    /* transcript search */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Lecture Transcript Search</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Searches the words inside the lectures — full transcripts where a created lecture exists, plus each chapter&rsquo;s lecture text — not just chapter titles.</p>' +
      '<div style="display:flex; gap:8px; margin-top:10px;"><input id="bf6-ts-input" class="search-input" style="flex:1;" placeholder="e.g. nail and mail, dying declaration, benefit rule" onkeydown="if(event.key===\'Enter\')bf6TranscriptSearch()"><button class="btn btn-primary" onclick="bf6TranscriptSearch()">Search inside lectures</button></div>' +
      '<div id="bf6-ts-results" style="margin-top:10px;"></div></div>';
    /* sleep timer + speed reading */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Sleep Timer</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Listening in bed? Pick a limit — when it fires, read-aloud, case audio, and any playing media stop on their own.</p>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">' + [10, 15, 30, 45, 60].map(function (m) { return '<button class="btn btn-sm" onclick="bf6SleepSet(' + m + ')">' + m + " min</button>"; }).join("") + '<button class="btn btn-sm" onclick="bf6SleepSet(0)">Off</button></div>' +
      '<div class="bf6-sleep-status" style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Sleep timer off.</div>' +
      '<div style="margin-top:8px;"><button class="btn btn-sm" onclick="bfGo(\'offline\')">Listen mode lives on the Resources tab</button></div></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Speed Reading Trainer</div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:6px;">Practice on<select class="bf4-select" style="display:block; margin-top:4px; max-width:100%;" onchange="bf6SrdLoad(this.value)"><option value="">Choose a lecture…</option>' +
      (function () { var out = ""; try { SUBJECTS_DATA.forEach(function (s) { s.chapters.forEach(function (c, ci) { if (c.resources) out += '<option value="' + s.id + ":" + ci + '">' + b6Esc(s.name + " · Ch. " + c.num + " — " + c.title) + "</option>"; }); }); } catch (e) {} return out; })() + "</select></label>" +
      '<div id="bf6-srd-word" style="font-family:var(--font-serif); font-size:27px; font-weight:700; text-align:center; padding:20px 8px; min-height:84px;">— pick a lecture above —</div>' +
      '<div id="bf6-srd-meta" style="font-size:12px; color:var(--text-muted); text-align:center;"></div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-top:10px;"><button class="btn btn-primary btn-sm" id="bf6-srd-btn" onclick="bf6SrdToggle()">Start</button>' +
      '<label style="font-size:12.5px;">Speed <input type="range" min="200" max="700" step="25" value="350" oninput="bf6SrdWpm(this.value)" style="vertical-align:middle;"></label></div>' +
      '<div id="bf6-srd-done" style="display:none; text-align:center; margin-top:8px;"><button class="btn btn-sm btn-primary" onclick="bf6SrdQuiz()">Take the 3-question comprehension check</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">One word at a time at a set pace — no going back, which is the point. Start near 300 wpm; the check afterwards tells you whether faster is actually reading.</p></div></div>';
    /* bookmarks & notes for selected lecture */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="serif-h3">Bookmarks &amp; Video Notes</span>' +
      '<span style="display:flex; gap:6px;"><button class="btn btn-sm' + (favs.indexOf(ctx.key) !== -1 ? " btn-primary" : "") + '" onclick="bf6ToggleFavLecture(\'' + ctx.key + '\')">' + (favs.indexOf(ctx.key) !== -1 ? "★ Favorite lecture" : "☆ Pin as favorite") + '</button>' +
      '<button class="btn btn-sm' + (done.indexOf(ctx.key) !== -1 ? " btn-primary" : "") + '" onclick="bf6ToggleLectureDone(\'' + ctx.key + '\')">' + (done.indexOf(ctx.key) !== -1 ? "✓ Lecture complete — badge earned" : "Mark lecture complete") + "</button></span></div>" +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Lecture<select class="bf4-select" style="display:block; margin-top:4px;" onchange="bf6LtPick(this.value)">' +
      (function () { var out = ""; try { SUBJECTS_DATA.forEach(function (s) { s.chapters.forEach(function (c, ci) { var v = s.id + ":" + ci; out += '<option value="' + v + '"' + (v === ctx.key ? " selected" : "") + ">" + b6Esc(s.name + " · Ch. " + c.num + " — " + c.title) + "</option>"; }); }); } catch (e) {} return out; })() + "</select></label>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px; align-items:flex-end;"><label style="font-size:12.5px; font-weight:600;">Time (min:sec)<input id="bf6-mark-time" class="search-input" style="display:block; width:110px; padding:8px 10px; margin-top:4px;" placeholder="4:35"></label>' +
      '<label style="font-size:12.5px; font-weight:600; flex:1; min-width:200px;">Note at this moment<input id="bf6-mark-note" class="search-input" style="display:block; padding:8px 10px; margin-top:4px;" placeholder="The part where the exception swallows the rule…"></label>' +
      '<button class="btn btn-primary" onclick="bf6AddMark(\'' + ctx.key + '\',\'bookmark\')">Add bookmark</button>' +
      '<button class="btn" onclick="bf6AddMark(\'' + ctx.key + '\',\'note\')">Add note</button></div>' +
      (marks.length ? marks.map(function (m) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;"><span class="pill-badge' + (m.kind === "note" ? " gold" : "") + '">' + b6FmtSecs(m.secs) + " · " + m.kind + "</span> " + b6Esc(m.note || "(bookmark)") + '</span><span style="display:flex; gap:6px;"><button class="btn btn-sm btn-primary" onclick="bf6JumpMark(\'' + ctx.sid + "'," + ctx.idx + "," + m.secs + ')">Jump to ' + b6FmtSecs(m.secs) + '</button><button class="btn btn-sm" onclick="bf6DelMark(\'' + ctx.key + "'," + m.ts + ')">Delete</button></span></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:10px;">No bookmarks or notes on this lecture yet. Bookmarks jump the video straight to the moment; notes keep your thought attached to it.</p>') +
      '<div style="margin-top:10px;"><button class="btn btn-sm" onclick="openSubject(\'' + ctx.sid + "'," + ctx.idx + ",'lectures')\">Open this lecture</button></div></div>";
    /* favorites + badges */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Favorite Lectures</div>' +
      (favs.length ? favs.map(function (k) { var p = k.split(":"); var c = b6CtxByKey(p[0], parseInt(p[1], 10)); if (!c) return ""; return '<div class="bf-task-row"><span style="font-size:13.5px;">★ ' + b6Esc(c.label) + '</span><button class="btn btn-sm" onclick="openSubject(\'' + c.sid + "'," + c.idx + ",'lectures')\">Open</button></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Pin a lecture above and it waits here — the ones you know you will rewatch.</p>') + "</div>";
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Lecture Completion Badges</div>' +
      (function () {
        var out = "", total = 0, got = 0;
        try {
          SUBJECTS_DATA.forEach(function (s) {
            var d = s.chapters.filter(function (c, ci) { return done.indexOf(s.id + ":" + ci) !== -1; }).length;
            total += s.chapters.length; got += d;
            out += '<div class="bf-task-row"><span style="font-size:13.5px;">' + (d === s.chapters.length ? "★ " : "") + b6Esc(s.name) + '</span><span class="pill-badge' + (d ? " gold" : "") + '">' + d + " / " + s.chapters.length + " lectures</span></div>";
          });
        } catch (e) {}
        return '<p style="font-size:13px; color:var(--text-secondary);">' + got + " of " + total + ' lectures finished. Mark a lecture complete (above, or on its page) and its badge is earned — a subject badge fills in when every lecture in it is done.</p>' + out;
      })() + "</div></div>";
    /* lecture comments */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Lecture Comments — ' + b6Esc(ctx.label) + '</div>' +
      '<textarea id="bf6-lc-input" class="bf2-textarea" rows="2" placeholder="A question about this lecture, a connection you spotted, a warning to future-you…"></textarea>' +
      '<div style="margin-top:8px;"><button class="btn btn-primary btn-sm" onclick="bf6AddLectureComment(\'' + ctx.key + '\')">Post comment</button></div>' +
      (comments.length ? comments.slice().reverse().map(function (c) {
        return '<div style="font-size:13.5px; padding:9px 11px; border:1px solid var(--border-color); border-radius:6px; margin-top:8px;">' + b6Esc(c.text) + ' <span style="color:var(--text-muted); font-size:11.5px;">· ' + new Date(c.ts).toLocaleDateString([], { month: "short", day: "numeric" }) + "</span></div>";
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:8px;">No comments on this lecture yet. Export your comments with the Study Together tools to share them with a group.</p>') + "</div>";
    return html;
  }

  /* ==========================================================================
     CASES & RULES — 26 · 27 · 28 · 29 · 30 · 44 · 45 · 46 · 47
     ========================================================================== */
  function b6Briefs() { try { return window.CASE_BRIEFS || []; } catch (e) { return []; } }
  window.bf6ToggleBriefRead = function (name) {
    var read = b6Get("bf6-briefs-read", []);
    var i = read.indexOf(name);
    if (i === -1) read.push(name); else read.splice(i, 1);
    b6Set("bf6-briefs-read", read);
    var m = b6Main(); if (m && STATE.deskView === "cases6") m.innerHTML = bf6RenderCases();
  };
  var B6BF_SUBJ = "all";
  window.bf6BfSubj = function (v) { B6BF_SUBJ = v; var m = b6Main(); if (m) m.innerHTML = bf6RenderCases(); };
  window.bf6HoldingQuiz = function () {
    var briefs = b6Briefs().filter(function (b) { return b.holding && b.facts; });
    if (briefs.length < 4) return;
    var picks = b6Shuffle(briefs, Date.now() % 99991).slice(0, 8);
    var set = picks.map(function (b, qi) {
      var others = b6Shuffle(briefs.filter(function (x) { return x.name !== b.name; }), Date.now() % 99991 + qi).slice(0, 3);
      var opts = b6Shuffle([b].concat(others), Date.now() % 99991 + qi * 7);
      return { id: "hold-" + qi + "-" + b.name.replace(/\W/g, ""), subject: null, topic: "Case holdings · " + (b.subject || ""), difficulty: "Medium", type: "Single best answer",
        stem: b.name + " (" + (b.cite || "") + "). " + String(b.facts).slice(0, 420) + " What did the court hold?",
        options: opts.map(function (o) { return String(o.holding).slice(0, 300); }),
        correct: opts.indexOf(b), explanation: "Holding (" + b.name + "): " + b.holding + " Rule: " + (b.rule || "") };
    });
    bf6StartRun("Case Holding Quiz", "Holdings", set, { timed: false, returnView: "cases6", subjectLabel: "Case holdings" });
  };
  /* 29. Exception flashcards — built from the exception and trap lines of Resources. */
  var B6EXC = { list: [], i: 0, flipped: false };
  function b6ExcCards() {
    return b6RulesCorpus().filter(function (r) { return /exception|exam trap|unless|however|but note/i.test(r.text); });
  }
  window.bf6ExcNav = function (d) {
    var list = b6ExcCards(); if (!list.length) return;
    B6EXC.i = (B6EXC.i + d + list.length) % list.length; B6EXC.flipped = false;
    var m = b6Main(); if (m) m.innerHTML = bf6RenderCases();
  };
  window.bf6ExcFlip = function () { B6EXC.flipped = !B6EXC.flipped; var m = b6Main(); if (m) m.innerHTML = bf6RenderCases(); };
  /* 30. Rule statement quiz — the true statement against altered ones. */
  window.bf6RuleQuiz = function () {
    var rules = b6RulesCorpus().filter(function (r) { return r.text.length > 60; });
    var picks = b6Shuffle(rules, Date.now() % 99991).slice(0, 8);
    function alter(t) {
      var swaps = [["must", "need not"], ["may not", "may freely"], ["may", "may never"], ["is required", "is never required"], ["always", "never"], ["no ", "every "], ["not ", ""]];
      for (var i = 0; i < swaps.length; i++) {
        var ix = t.toLowerCase().indexOf(swaps[i][0]);
        if (ix > 10) return t.slice(0, ix) + swaps[i][1] + t.slice(ix + swaps[i][0].length);
      }
      return null;
    }
    var set = [];
    picks.forEach(function (r, qi) {
      var a1 = alter(r.text), a2 = alter(a1 || r.text);
      var wrongs = [a1, a2].filter(Boolean);
      if (wrongs.length < 2) {
        var others = b6Shuffle(rules.filter(function (x) { return x.sid !== r.sid; }), qi + 31).slice(0, 2);
        wrongs = wrongs.concat(others.map(function (o) { return o.text; })).slice(0, 3);
      }
      var opts = b6Shuffle([r.text].concat(wrongs.slice(0, 3)), Date.now() % 99991 + qi);
      set.push({ id: "ruleq-" + qi, subject: r.sid, topic: "Rule statements · " + r.sname, difficulty: "Medium", type: "Single best answer",
        stem: "Which of these is the correct rule statement for " + r.sname + " Ch. " + r.chNum + " (" + r.title + ")?",
        options: opts.map(function (o) { return String(o).slice(0, 320); }), correct: opts.indexOf(r.text),
        explanation: "The true statement, from the lecture's Resources: " + r.text });
    });
    if (set.length) bf6StartRun("Rule Statement Quiz", "Rule statements", set, { timed: false, returnView: "cases6", subjectLabel: "Rule statements" });
  };
  /* 45 + 46 + 47. Rule memorization with SM-2 scheduling. */
  function b6RuleSrs() { return b6Get("bf6-rule-srs", {}); }
  function b6RuleDue() {
    var srs = b6RuleSrs(), now = Date.now(), out = [];
    b6RulesCorpus().forEach(function (r) {
      var e = srs[r.id];
      if (!e || (e.due && e.due <= now)) out.push(r);
    });
    return out;
  }
  var B6MEMO = { rule: null, revealed: false };
  window.bf6MemoNext = function () {
    var due = b6RuleDue();
    B6MEMO.rule = due.length ? due[0] : null; B6MEMO.revealed = false;
    var m = b6Main(); if (m) m.innerHTML = bf6RenderCases();
  };
  window.bf6MemoReveal = function () { B6MEMO.revealed = true; var m = b6Main(); if (m) m.innerHTML = bf6RenderCases(); };
  window.bf6MemoGrade = function (q) {
    if (!B6MEMO.rule) return;
    var srs = b6RuleSrs();
    var e = srs[B6MEMO.rule.id] || { ef: 2.5, rep: 0, int: 0, due: 0 };
    e.ef = Math.max(1.3, e.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    if (q < 3) { e.rep = 0; e.int = 0; e.due = Date.now() + 86400000; }
    else { e.int = e.rep === 0 ? 1 : e.rep === 1 ? 6 : Math.max(1, Math.round(e.int * e.ef)); e.rep++; e.due = Date.now() + e.int * 86400000; }
    srs[B6MEMO.rule.id] = e; b6Set("bf6-rule-srs", srs);
    B6MEMO.rule = null; B6MEMO.revealed = false;
    var m = b6Main(); if (m) m.innerHTML = bf6RenderCases();
  };
  window.bf6MemoCompare = function () {
    var el = document.getElementById("bf6-memo-input"), out = document.getElementById("bf6-memo-diff");
    if (!el || !out || !B6MEMO.rule) return;
    var target = B6MEMO.rule.text.replace(/^[A-Z][^:]{0,60}:\s*/, "").split(/\s+/);
    var mine = el.value.split(/\s+/).filter(Boolean);
    var tset = {}; target.forEach(function (w) { tset[w.toLowerCase().replace(/\W/g, "")] = 1; });
    var hit = 0;
    var shown = mine.map(function (w) { var k = w.toLowerCase().replace(/\W/g, ""); var ok = tset[k]; if (ok) hit++; return ok ? b6Esc(w) : '<span class="bf4-extra">' + b6Esc(w) + "</span>"; }).join(" ");
    var pct = mine.length ? Math.round(hit / mine.length * 100) : 0;
    out.innerHTML = '<div style="font-size:13.5px; line-height:1.7;">Your words: ' + shown + '</div><p style="font-size:12.5px; color:var(--text-muted); margin-top:4px;">' + pct + '% of your words appear in the rule. Struck-through words are not in it — check them; they are usually where a memorized rule quietly changes meaning.</p>';
  };
  /* 44. Statute memorization drills — cloze on the operative words. */
  var B6_STATUTES = [
    { cite: "Fed. R. Civ. P. 56(a)", text: "The court shall grant summary judgment if the movant shows that there is no genuine dispute as to any ____ fact and the movant is entitled to judgment as a matter of law.", blank: "material", wrong: ["relevant", "alleged", "contested"] },
    { cite: "Fed. R. Evid. 802", text: "____ is not admissible unless any of the following provides otherwise: a federal statute, these rules, or other rules prescribed by the Supreme Court.", blank: "Hearsay", wrong: ["Relevance", "Character evidence", "Opinion testimony"] },
    { cite: "Fed. R. Evid. 403", text: "The court may exclude relevant evidence if its probative value is substantially outweighed by a danger of unfair ____, confusing the issues, or misleading the jury.", blank: "prejudice", wrong: ["delay", "surprise", "expense"] },
    { cite: "28 U.S.C. § 1332(a)", text: "Diversity jurisdiction requires that the matter in controversy exceeds the sum or value of ____, exclusive of interest and costs.", blank: "$75,000", wrong: ["$50,000", "$100,000", "$25,000"] },
    { cite: "UCC § 2-314(1)", text: "A warranty that the goods shall be fit for the ordinary purposes for which such goods are used is ____ in a contract for their sale if the seller is a merchant with respect to goods of that kind.", blank: "implied", wrong: ["express", "waived", "excluded"] },
    { cite: "Model Penal Code § 2.02(2)(b)", text: "A person acts ____ when he consciously disregards a substantial and unjustifiable risk that the material element exists or will result from his conduct.", blank: "recklessly", wrong: ["knowingly", "purposely", "negligently"] },
    { cite: "Fed. R. Civ. P. 12(b)", text: "A motion asserting the defenses in Rule 12(b)(2)–(5) must be made before pleading if a responsive pleading is allowed; a party that omits an available defense from its first motion generally ____ it.", blank: "waives", wrong: ["preserves", "stays", "renews"] },
    { cite: "N.Y. CPLR 3211(a)(7)", text: "A party may move to dismiss a cause of action on the ground that the pleading fails to state a ____.", blank: "cause of action", wrong: ["defense", "claim for relief", "justiciable controversy"] }
  ];
  window.bf6StatuteDrill = function () {
    var set = B6_STATUTES.map(function (s, i) {
      var opts = b6Shuffle([s.blank].concat(s.wrong), Date.now() % 99991 + i * 3);
      return { id: "stat-" + i, subject: null, topic: "Statutes · " + s.cite, difficulty: "Medium", type: "Single best answer",
        stem: s.cite + " — fill the operative blank: “" + s.text + "”", options: opts, correct: opts.indexOf(s.blank),
        explanation: s.cite + ": the missing words are “" + s.blank + ".” Operative words are where memorization pays — they are the words the exam changes." };
    });
    bf6StartRun("Statute Memorization Drill", "Statutes", set, { timed: false, returnView: "cases6", subjectLabel: "Statutes" });
  };
  function bf6RenderCases() {
    var briefs = b6Briefs();
    var read = b6Get("bf6-briefs-read", []);
    var subjNames = []; briefs.forEach(function (b) { if (b.subject && subjNames.indexOf(b.subject) === -1) subjNames.push(b.subject); });
    subjNames.sort();
    var shown = B6BF_SUBJ === "all" ? briefs : briefs.filter(function (b) { return b.subject === B6BF_SUBJ; });
    var exc = b6ExcCards();
    var excCard = exc.length ? exc[B6EXC.i % exc.length] : null;
    var due = b6RuleDue();
    var srs = b6RuleSrs();
    var learned = Object.keys(srs).filter(function (k) { return srs[k].rep > 0; }).length;
    if (!B6MEMO.rule && due.length) B6MEMO.rule = due[0];
    var html = b6Head("EVERYDAY EDGE · CASES & RULES", "Cases & Rules — holdings, exceptions, memorization",
      "Track the briefs you have read, quiz the holdings, see how the cases connect, drill the exceptions as flashcards, and memorize rules by heart on an SM-2 schedule.");
    /* 26. Brief completion tracking */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="serif-h3">Brief Completion Tracking</span>' +
      '<span style="display:flex; gap:6px; align-items:center;"><span class="pill-badge gold">' + read.length + " of " + briefs.length + ' read</span><select class="bf4-select" onchange="bf6BfSubj(this.value)"><option value="all">All subjects</option>' + subjNames.map(function (n) { return '<option value="' + b6Esc(n) + '"' + (B6BF_SUBJ === n ? " selected" : "") + ">" + b6Esc(n) + "</option>"; }).join("") + "</select></span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + (briefs.length ? Math.round(read.length / briefs.length * 100) : 0) + '%;"></div></div>' +
      '<div style="max-height:300px; overflow-y:auto; margin-top:6px;">' + shown.slice(0, 80).map(function (b) {
        var isRead = read.indexOf(b.name) !== -1;
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + (isRead ? "✓ " : "") + "<strong>" + b6Esc(b.name) + '</strong> <span style="color:var(--text-muted); font-size:12px;">' + b6Esc(b.cite || "") + " · " + b6Esc(b.subject || "") + '</span></span><button class="btn btn-sm' + (isRead ? " btn-primary" : "") + '" onclick="bf6ToggleBriefRead(\'' + b6Esc(b.name).replace(/'/g, "\\'") + '\')">' + (isRead ? "Read ✓" : "Mark read") + "</button></div>";
      }).join("") + "</div>" +
      '<div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bf6HoldingQuiz()">Case Holding Quiz — 8 questions</button><button class="btn" onclick="switchDeskView(\'allcases\')">Open the full case list</button></div></div>';
    /* 28. Case relationship map */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Case Relationship Map</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Cases in the same subject that share a governing idea are linked — the shared word on each link is the doctrine that connects them. Cases are not islands: the exam tests the links.</p>' +
      (function () {
        var out = "";
        subjNames.slice(0, 4).forEach(function (sn) {
          var list = briefs.filter(function (b) { return b.subject === sn; }).slice(0, 14);
          if (list.length < 2) return;
          out += '<div class="bf4-map-group"><div style="font-size:12px; font-weight:700; letter-spacing:.06em; text-transform:uppercase;">' + b6Esc(sn) + '</div><div class="bf4-map-row">';
          list.forEach(function (b, bi) {
            out += '<button class="bf4-map-node" onclick="bf6BfSubj(\'' + b6Esc(sn).replace(/'/g, "\\'") + '\')"><strong>' + b6Esc(b.name) + '</strong><br><span style="color:var(--text-muted);">' + b6Esc(String(b.rule || "").slice(0, 90)) + "…</span></button>";
            if (bi < list.length - 1) {
              var shared = "same doctrine";
              var a = String(list[bi].rule || "").toLowerCase().split(/\W+/), c = String(list[bi + 1].rule || "").toLowerCase();
              for (var w = 0; w < a.length; w++) { if (a[w].length > 6 && c.indexOf(a[w]) !== -1) { shared = a[w]; break; } }
              out += '<span class="bf4-map-link">— ' + b6Esc(shared) + " →</span>";
            }
          });
          out += "</div></div>";
        });
        return out || '<p style="font-size:13px; color:var(--text-muted);">The map builds from the brief collection.</p>';
      })() + "</div>";
    /* 29 + 30 */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Rule Exception Flashcards</div>' +
      (excCard ? '<div class="flashcard-stage' + (B6EXC.flipped ? " flipped" : "") + '" style="min-height:190px; margin-top:10px;" onclick="bf6ExcFlip()"><div>' +
        (B6EXC.flipped ? '<div style="font-size:14px; line-height:1.65;">' + b6Esc(excCard.text) + '</div><div style="font-size:12px; color:var(--text-muted); margin-top:8px;">' + b6Esc(excCard.sname) + " · Ch. " + excCard.chNum + "</div>"
          : '<div style="font-family:var(--font-serif); font-size:18px; font-weight:600; line-height:1.4;">' + b6Esc(excCard.sname) + " · Ch. " + excCard.chNum + " — " + b6Esc(excCard.title) + '</div><div style="font-size:13.5px; color:var(--text-secondary); margin-top:8px;">State the exception or the trap in this doctrine before you flip.</div>') +
        '</div><div class="bf2-flip-hint">Card ' + ((B6EXC.i % exc.length) + 1) + " of " + exc.length + " · tap to flip</div></div>" +
        '<div style="display:flex; gap:6px;"><button class="btn btn-sm" onclick="bf6ExcNav(-1)">← Previous</button><button class="btn btn-sm" onclick="bf6ExcNav(1)">Next →</button></div>'
        : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Exception lines appear from the Resources.</p>') + "</div>";
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Rule Statement Quiz &amp; Statute Drills</div>' +
      '<p style="font-size:13.5px; line-height:1.65; margin-top:4px;">One true rule statement, three altered ones — a changed “must”, a dropped “not”, a softened standard. Spotting the alteration is the skill the exam grades.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-primary" onclick="bf6RuleQuiz()">Rule statement quiz — 8</button><button class="btn" onclick="bf6StatuteDrill()">Statute memorization drill</button></div></div></div>';
    /* 45/46/47. Memorization */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Rule Memorization — daily review (SM-2)</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">' + due.length + " rules due today · " + learned + ' in the schedule. Read the doctrine, write the rule from memory, reveal, compare, and grade honestly — the schedule spaces each rule 1 day, 6 days, then by your ease factor.</p>' +
      (B6MEMO.rule ? '<div style="margin-top:10px;"><div class="eyebrow">' + b6Esc(B6MEMO.rule.sname) + " · CH. " + B6MEMO.rule.chNum + " — " + b6Esc(B6MEMO.rule.title) + '</div>' +
        '<textarea id="bf6-memo-input" class="bf2-textarea" rows="3" placeholder="Write the rule from memory, word for word…"></textarea>' +
        '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;"><button class="btn btn-sm" onclick="bf6MemoCompare()">Compare my words</button><button class="btn btn-sm btn-primary" onclick="bf6MemoReveal()">Reveal the rule</button></div>' +
        '<div id="bf6-memo-diff" style="margin-top:8px;"></div>' +
        (B6MEMO.revealed ? '<div class="bf-rule-box">' + b6Esc(B6MEMO.rule.text) + '</div><div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;"><span style="font-size:12.5px; font-weight:600; align-self:center;">Grade:</span>' +
          '<button class="btn btn-sm" onclick="bf6MemoGrade(1)">Again — tomorrow</button><button class="btn btn-sm" onclick="bf6MemoGrade(3)">Hard</button><button class="btn btn-sm" onclick="bf6MemoGrade(4)">Good</button><button class="btn btn-sm" onclick="bf6MemoGrade(5)">Easy</button></div>' : "") + "</div>"
        : '<p style="font-size:13.5px; margin-top:8px;">Nothing due — every rule in the schedule is still fresh. <button class="btn btn-sm" onclick="bf6MemoNext()">Pull the next rule anyway</button></p>') + "</div>";
    return html;
  }

  /* ==========================================================================
     WRITING & MPT — 31 · 32 · 33 · 34 · 35 · 36 · 37 · 38 · 39 · 68 · 69
     ========================================================================== */
  var B6_PROMPTS = [
    { id: "contracts", subject: "Contracts", prompt: "Seller and Buyer signed a writing for the sale of a custom printing press for $48,000, delivery June 1. On May 20, Seller emailed: “Costs are up — I can only deliver if you pay $54,000.” Buyer replied, “I have orders depending on this press. Fine, $54,000, but delivery must be June 1.” The press arrived June 3. Buyer accepted it, then refused to pay more than $48,000. Analyze the parties' rights and obligations.",
      model: "Issue 1 — Modification without consideration. At common law a modification needs new consideration; under UCC Article 2 (§ 2-209), no consideration is required, but the modification must be made in good faith. Economic duress: a threat to breach made in bad faith, leaving the victim no reasonable alternative, makes the modification voidable. Buyer's agreement followed a take-it-or-leave-it threat with orders depending on delivery — strong duress facts, so Buyer may enforce the original $48,000 price. Issue 2 — Late delivery. June 1 was of the essence on these facts (Buyer communicated the dependence); delivery June 3 was a breach. Buyer accepted the goods, so Buyer must give notice of breach to preserve remedies (§ 2-607(3)) and may recover damages for the two-day delay, but acceptance without timely revocation bars rejection. Conclusion: Buyer owes $48,000 plus provable delay damages offset; Seller's $6,000 claim fails on duress." },
    { id: "torts", subject: "Torts", prompt: "Dana, driving 15 mph over the limit, ran a stop sign and struck Paul, a pedestrian in the crosswalk. Paul suffered a fractured skull — far worse than expected because of Paul's undiagnosed thin-skull condition. At trial, Paul's expert testified the fracture would have been minor for a normal pedestrian. Paul also failed to use the crosswalk's pedestrian signal, walking against a flashing “don't walk.” Analyze liability and damages in a comparative-fault jurisdiction.",
      model: "Negligence: Dana owed a duty of reasonable care, breached it by speeding and running the stop sign, and the breach actually and proximately caused the collision. Negligence per se: violating the traffic statutes sets duty and breach if Paul is in the protected class (pedestrians) and the harm is the kind the statutes target — both satisfied. Eggshell skull: a tortfeasor takes the plaintiff as found; Dana pays for the full fracture even though its severity was unforeseeable — foreseeability limits proximate cause for the type of harm, not its extent. Comparative fault: walking against the signal is evidence of Paul's negligence; in a pure comparative system Paul's recovery is reduced by his percentage of fault, not barred. Conclusion: liability established; damages = full injury, reduced by Paul's comparative share." },
    { id: "civpro", subject: "Civil Procedure", prompt: "Penny (New York) sued Delta Corp. (incorporated in Delaware, principal place of business in Ohio) in the Southern District of New York, alleging a state-law fraud claim of $60,000 and a federal securities claim of $40,000 arising from the same investment. Delta moves to dismiss for lack of subject-matter jurisdiction. Rule on the motion and explain each step.",
      model: "Step 1 — No diversity: complete diversity exists (NY vs. DE/OH), but the amount in controversy is $60,000 on the state claim; aggregation across claims against a single defendant is allowed, so examine the claims together. Step 2 — Federal question: the securities claim arises under federal law (§ 1331) on the face of the well-pleaded complaint. Step 3 — Aggregation: a plaintiff may aggregate all claims against one defendant; $60,000 + $40,000 = $100,000, exceeding $75,000 — diversity jurisdiction exists in any event. Step 4 — Supplemental jurisdiction (§ 1367): even if diversity failed, the state claim shares a common nucleus of operative fact with the federal claim, so supplemental jurisdiction attaches, subject to § 1367(c) discretion. Conclusion: motion denied on both independent grounds; the analysis must be pleaded in this order — constitutional/statutory basis first, discretion last." },
    { id: "evidence", subject: "Evidence", prompt: "At Tom's robbery trial, the prosecution offers: (1) a bystander's statement to police, “Tom ran out of the store with the cash drawer,” made 20 minutes after the robbery while the bystander was still shaking; (2) Tom's statement to his cellmate, “I shouldn't have hit that store”; and (3) a store clerk's testimony that Tom had robbed the same store two years earlier. Analyze the admissibility of each item.",
      model: "(1) Hearsay within the excited-utterance exception (FRE 803(2)): statement relating to a startling event, made while under the stress of excitement it caused. Twenty minutes is not dispositive; still shaking supports ongoing stress — admissible if the court finds the declarant remained under the excitement, and the Confrontation Clause is satisfied because the statement to police after the emergency had ended risks being testimonial (Davis) — argue both sides, flag as the close call. (2) Statement by a party opponent (801(d)(2)): Tom's own admission is not hearsay — admissible. Miranda does not bar it: no state action by the cellmate on these facts unless he acted as an agent. (3) Prior act offered to prove conduct in conformity is barred by 404(a)/(b)(1), but may be admitted for a non-propensity purpose (identity via distinctive modus operandi) subject to 403 balancing and a limiting instruction." }
  ];
  var B6_SPOT = [
    { title: "The Borrowed Ladder", facts: "Neighbor let Homeowner borrow a ladder, warning, “One rung is cracked — don't step on the third.” Homeowner forgot the warning, stepped on the cracked rung, fell, and was injured. Homeowner's spouse had earlier told Neighbor the ladder “looked like a death trap” after borrowing it herself.",
      issues: ["Duty of a gratuitous lender/bailor to warn of known defects", "Whether the warning given discharges the duty", "Comparative fault — forgetting a known warning", "Whether the spouse's knowledge is imputed to Homeowner (it is not, without more)"] },
    { title: "The Quiet Contract", facts: "A supplier's written offer said, “This offer expires Friday.” The buyer mailed an acceptance Thursday; it arrived Monday. Meanwhile, on Friday the supplier sold the entire stock to someone else, and on Saturday the buyer learned of that sale from a trade newsletter.",
      issues: ["Mailbox rule — acceptance effective on dispatch", "Revocation by indirect notice (Dickinson v. Dodds) before dispatch vs. after", "Whether learning of the sale after dispatch matters (it does not)", "Option contract — was there consideration to hold the offer open?"] },
    { title: "The Night Search", facts: "Officers, without a warrant, knocked at 2 a.m. and asked to “look around.” The occupant, half asleep, said, “Okay, whatever.” Inside, officers opened a closed drawer and found contraband, then arrested the occupant and searched his phone incident to arrest.",
      issues: ["Voluntariness of consent under the totality (awareness of the right to refuse is a factor, not a requirement)", "Scope of consent — opening closed containers", "Search incident to arrest does not reach cell-phone data (Riley)", "Standing / who may challenge the search"] }
  ];
  var B6_SPOT_STATE = { i: 0, found: {}, startedAt: null, int: null, left: 600 };
  window.bf6SpotStart = function (i) {
    B6_SPOT_STATE = { i: i, found: {}, startedAt: Date.now(), int: null, left: 600 };
    var m = b6Main(); if (m) m.innerHTML = bf6RenderWriting();
    clearInterval(B6_SPOT_STATE.int);
    B6_SPOT_STATE.int = setInterval(function () {
      B6_SPOT_STATE.left--;
      var el = document.getElementById("bf6-spot-timer");
      if (el) el.textContent = b6FmtSecs(B6_SPOT_STATE.left) + " left";
      if (B6_SPOT_STATE.left <= 0) { clearInterval(B6_SPOT_STATE.int); if (el) el.textContent = "Time — compare against the issue list."; }
    }, 1000);
  };
  window.bf6SpotToggle = function (ix) {
    B6_SPOT_STATE.found[ix] = !B6_SPOT_STATE.found[ix];
    var m = b6Main(); if (m) m.innerHTML = bf6RenderWriting();
  };
  window.bf6SpotReveal = function () {
    clearInterval(B6_SPOT_STATE.int);
    var el = document.getElementById("bf6-spot-issues");
    if (el) el.style.display = "";
    var t = document.getElementById("bf6-spot-timer"); if (t) t.textContent = "Revealed — mark every issue you actually spotted.";
  };
  var B6W = { prompt: "contracts" };
  window.bf6WPrompt = function (v) { B6W.prompt = v; var m = b6Main(); if (m) m.innerHTML = bf6RenderWriting(); };
  window.bf6WordCount = function () {
    var el = document.getElementById("bf6-essay-text"), out = document.getElementById("bf6-word-count");
    if (!el || !out) return;
    var words = el.value.trim() ? el.value.trim().split(/\s+/).length : 0;
    var target = 900;
    out.textContent = words + " words · MEE pace target ≈ " + target + " words in 30 minutes (" + (words >= target ? "on pace" : Math.round(words / target * 100) + "% of pace") + ") · " + el.value.length + " characters";
  };
  window.bf6RubricSave = function () {
    var crit = ["issue", "rule", "analysis", "counter", "conclusion", "organization"];
    var scores = {}, total = 0;
    crit.forEach(function (c) {
      var el = document.getElementById("bf6-rub-" + c);
      var v = el ? parseInt(el.value, 10) || 0 : 0;
      scores[c] = v; total += v;
    });
    var pct = Math.round(total / 24 * 100);
    var hist = b6Get("bf6-essay-scores", []);
    hist.push({ ts: Date.now(), prompt: B6W.prompt, total: total, pct: pct, scores: scores });
    b6Set("bf6-essay-scores", hist);
    var s = document.getElementById("bf6-rubric-status");
    if (s) s.textContent = "Saved: " + total + " of 24 (" + pct + "%). It is in your Essay Feedback History below.";
    var m = b6Main(); if (m) setTimeout(function () { m.innerHTML = bf6RenderWriting(); }, 900);
  };
  /* MPT */
  var B6MPT = { left: 5400, int: null, running: false };
  window.bf6MptTimer = function (action) {
    if (action === "start") {
      if (B6MPT.running) return;
      B6MPT.running = true;
      B6MPT.int = setInterval(function () {
        B6MPT.left--;
        var el = document.getElementById("bf6-mpt-time");
        if (el) el.textContent = b6FmtSecs(B6MPT.left);
        if (B6MPT.left <= 0) { clearInterval(B6MPT.int); B6MPT.running = false; b6Banner("MPT time is up — pencils down."); }
      }, 1000);
    } else if (action === "pause") { clearInterval(B6MPT.int); B6MPT.running = false; }
    else if (action === "reset") { clearInterval(B6MPT.int); B6MPT.running = false; B6MPT.left = 5400; var e2 = document.getElementById("bf6-mpt-time"); if (e2) e2.textContent = "90:00"; }
    var st = document.getElementById("bf6-mpt-status");
    if (st) st.textContent = B6MPT.running ? "Running — 90 minutes is the real MPT allowance." : "Paused at " + b6FmtSecs(B6MPT.left) + ".";
  };
  window.bf6MptTemplate = function (kind) {
    var el = document.getElementById("bf6-mpt-text"); if (!el) return;
    var T = {
      memo: "TO: Supervising Partner\nFROM: Examinee\nDATE: [Exam date]\nRE: [Matter]\n\nQUESTIONS PRESENTED\n1. ...\n\nBRIEF ANSWER\n...\n\nSTATEMENT OF FACTS\n...\n\nDISCUSSION\nI. [Heading that states a conclusion]\n...\n\nCONCLUSION\n...",
      letter: "Dear [Client]:\n\nYou asked whether ... This letter explains (1) what the law requires, (2) how it applies to your situation, and (3) what we recommend.\n\n[Body — plain language, no jargon without explanation]\n\nSincerely,\n[Examinee]",
      brief: "PRELIMINARY STATEMENT\n...\n\nSTATEMENT OF FACTS\n...\n\nARGUMENT\nI. [Point heading stating the conclusion the court should reach]\n...\n\nCONCLUSION\nFor these reasons, [relief requested]."
    };
    el.value = T[kind] || "";
    bf6WordCountMpt();
  };
  window.bf6WordCountMpt = function () {
    var el = document.getElementById("bf6-mpt-text"), out = document.getElementById("bf6-mpt-words");
    if (!el || !out) return;
    out.textContent = (el.value.trim() ? el.value.trim().split(/\s+/).length : 0) + " words";
  };
  window.bf6MptScoreSave = function () {
    var el = document.getElementById("bf6-mpt-score"); if (!el) return;
    var v = Math.max(0, Math.min(6, parseInt(el.value, 10) || 0));
    var hist = b6Get("bf6-mpt-scores", []);
    hist.push({ ts: Date.now(), score: v });
    b6Set("bf6-mpt-scores", hist);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderWriting();
  };
  window.bf6SaveWriting = function (kind) {
    var store = b6Get("bf6-writing", {});
    if (kind === "essay") { var e = document.getElementById("bf6-essay-text"); if (e) store["essay-" + B6W.prompt] = e.value; }
    if (kind === "outline") { ["client", "issues", "rules", "counter", "rec"].forEach(function (f) { var el = document.getElementById("bf6-mpt-ol-" + f); if (el) store["ol-" + f] = el.value; }); var t = document.getElementById("bf6-mpt-text"); if (t) store["mpt-text"] = t.value; }
    b6Set("bf6-writing", store);
    b6Banner("Saved.");
  };
  function b6TrendSvg(points, fmt) {
    if (!points.length) return '<p style="font-size:13px; color:var(--text-muted); margin-top:4px;">No scores saved yet.</p>';
    var W = 560, H = 110, max = Math.max.apply(null, points.map(function (p) { return p.v; }).concat([1]));
    var pts = points.map(function (p, i) {
      var x = points.length === 1 ? W / 2 : 26 + i * (W - 52) / (points.length - 1);
      return { x: x, y: 12 + (1 - p.v / max) * 70, p: p };
    });
    return '<svg viewBox="0 0 ' + W + " " + H + '" style="width:100%; height:auto; margin-top:8px;" role="img" aria-label="Score trend chart">' +
      '<polyline points="' + pts.map(function (p) { return p.x.toFixed(0) + "," + p.y.toFixed(0); }).join(" ") + '" fill="none" stroke="var(--accent-burgundy)" stroke-width="2.5"/>' +
      pts.map(function (p) { return '<circle cx="' + p.x + '" cy="' + p.y + '" r="4" fill="var(--accent-burgundy)"><title>' + p.p.label + "</title></circle>" + '<text x="' + p.x + '" y="' + (p.y - 9) + '" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">' + fmt(p.p.v) + "</text>" + '<text x="' + p.x + '" y="' + (H - 2) + '" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">' + p.p.date + "</text>"; }).join("") + "</svg>";
  }
  function bf6RenderWriting() {
    var store = b6Get("bf6-writing", {});
    var prompt = B6_PROMPTS.filter(function (p) { return p.id === B6W.prompt; })[0] || B6_PROMPTS[0];
    var essayHist = b6Get("bf6-essay-scores", []);
    var mptHist = b6Get("bf6-mpt-scores", []);
    var spot = B6_SPOT[B6_SPOT_STATE.i];
    var html = b6Head("EVERYDAY EDGE · WRITING", "Writing & MPT Lab — timed spotting, essays, performance tasks",
      "Timed issue-spotting, an essay bench with a live word count, an honest self-grading rubric and a model answer to compare against, and the full MPT kit: outline first, 90-minute timer, scoring guide, templates.");
    /* 31. Timed issue-spotting */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="serif-h3">Timed Issue-Spotting Drill</span><span class="pill-badge burgundy" id="bf6-spot-timer">' + b6FmtSecs(B6_SPOT_STATE.left) + " left</span></div>" +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">' + B6_SPOT.map(function (s, i) { return '<button class="btn btn-sm' + (B6_SPOT_STATE.i === i ? " btn-primary" : "") + '" onclick="bf6SpotStart(' + i + ')">' + b6Esc(s.title) + " · 10:00</button>"; }).join("") + "</div>" +
      '<p style="font-size:14px; line-height:1.7; margin-top:10px;">' + b6Esc(spot.facts) + '</p>' +
      '<p style="font-size:12.5px; color:var(--text-muted);">Write or say every issue you spot while the clock runs. Then reveal the list and mark the ones you truly had — the gap between the two is your study list.</p>' +
      '<div style="margin-top:8px;"><button class="btn btn-primary btn-sm" onclick="bf6SpotReveal()">Reveal the issues</button></div>' +
      '<div id="bf6-spot-issues" style="display:none; margin-top:10px;">' + spot.issues.map(function (iss, ix) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b6Esc(iss) + '</span><button class="btn btn-sm' + (B6_SPOT_STATE.found[ix] ? " btn-primary" : "") + '" onclick="this.classList.toggle(\'btn-primary\'); this.textContent = this.classList.contains(\'btn-primary\') ? \'Spotted ✓\' : \'I missed it\';">' + (B6_SPOT_STATE.found[ix] ? "Spotted ✓" : "I missed it") + "</button></div>";
      }).join("") + "</div></div>";
    /* 32/33/34/35. Essay bench */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Essay Bench — word count, rubric, model answer</div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:8px;">Practice prompt<select class="bf4-select" style="display:block; margin-top:4px;" onchange="bf6WPrompt(this.value)">' +
      B6_PROMPTS.map(function (p) { return '<option value="' + p.id + '"' + (B6W.prompt === p.id ? " selected" : "") + ">" + b6Esc(p.subject) + "</option>"; }).join("") + "</select></label>" +
      '<p style="font-size:14px; line-height:1.7; margin-top:10px;">' + b6Esc(prompt.prompt) + "</p>" +
      '<textarea id="bf6-essay-text" class="bf2-textarea" rows="11" placeholder="Write your answer here — the word count tracks as you type." oninput="bf6WordCount()">' + b6Esc(store["essay-" + prompt.id] || "") + "</textarea>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-top:8px;"><span id="bf6-word-count" style="font-size:12.5px; color:var(--text-muted);">0 words</span><button class="btn btn-sm" onclick="bf6SaveWriting(\'essay\')">Save draft</button>' +
      '<button class="btn btn-sm" onclick="var e=document.getElementById(\'bf6-model\'); e.style.display = e.style.display===\'none\' ? \'\' : \'none\';">Compare with the model answer</button></div>' +
      '<div id="bf6-model" style="display:none; margin-top:12px;"><div class="bf-two-col"><div><div class="eyebrow">YOUR ANSWER</div><div style="font-size:13.5px; line-height:1.7; white-space:pre-wrap; padding:11px; border:1px solid var(--border-color); border-radius:8px;" id="bf6-model-mine">(your draft appears here when you open the comparison after writing)</div></div>' +
      '<div><div class="eyebrow">MODEL ANSWER</div><div style="font-size:13.5px; line-height:1.7; white-space:pre-wrap; padding:11px; border:1px solid var(--accent-gold); border-radius:8px; background:var(--accent-gold-bg);">' + b6Esc(prompt.model) + "</div></div></div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Compare structure, not sentences: did you hit every issue, state each rule before applying it, and conclude?</p></div>';
    var crit = [["issue", "Issue spotting — every issue found and named"], ["rule", "Rule accuracy — stated exactly, before applying"], ["analysis", "Application — facts tied to each element"], ["counter", "Counterarguments — the other side answered"], ["conclusion", "Conclusions — every issue closed"], ["organization", "Organization — headings, order, readability"]];
    html += '<div class="eyebrow" style="margin-top:16px;">SELF-ASSESSMENT RUBRIC — SCORE EACH 0–4</div>' + crit.map(function (c) {
      return '<label style="display:flex; justify-content:space-between; gap:10px; align-items:center; font-size:13.5px; padding:7px 0; border-bottom:1px solid var(--border-color);"><span>' + c[1] + '</span><select id="bf6-rub-' + c[0] + '" class="bf4-select">' + [0, 1, 2, 3, 4].map(function (n) { return "<option value='" + n + "'>" + n + "</option>"; }).join("") + "</select></label>";
    }).join("") +
      '<div style="display:flex; gap:8px; align-items:center; margin-top:10px;"><button class="btn btn-primary btn-sm" onclick="bf6RubricSave()">Save rubric score</button><span id="bf6-rubric-status" style="font-size:12.5px; color:var(--text-muted);"></span></div>';
    html += '<div class="bf-two-col" style="margin-top:12px;"><div><div class="serif-h3">Essay Feedback History</div>' +
      (essayHist.length ? essayHist.slice().reverse().slice(0, 8).map(function (h) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b6Esc((B6_PROMPTS.filter(function (p) { return p.id === h.prompt; })[0] || {}).subject || h.prompt) + " · " + new Date(h.ts).toLocaleDateString([], { month: "short", day: "numeric" }) + '</span><span class="pill-badge' + (h.pct >= 70 ? " gold" : " burgundy") + '">' + h.total + " / 24 · " + h.pct + "%</span></div>";
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:4px;">Grade an essay with the rubric and its score lands here.</p>') + "</div>" +
      '<div><div class="serif-h3">Essay Score Trend</div>' + b6TrendSvg(essayHist.slice(-10).map(function (h) { return { v: h.pct, date: new Date(h.ts).toLocaleDateString([], { month: "short", day: "numeric" }), label: h.pct + "%" }; }), function (v) { return v + "%"; }) + "</div></div></div>";
    /* 36-39 + 69. MPT */
    var OL = [["client", "Client objective — what result does the client actually need?"], ["issues", "Issues — every question the File raises"], ["rules", "Governing rules — from the Library, quoted exactly"], ["counter", "Counterarguments & weaknesses"], ["rec", "Recommendation / conclusion"]];
    html += '<div class="card" style="padding:16px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="serif-h3">MPT Bench — outline, timer, templates</span>' +
      '<span style="display:flex; gap:6px; align-items:center;"><span style="font-family:var(--font-serif); font-size:24px; font-weight:700;" id="bf6-mpt-time">' + b6FmtSecs(B6MPT.left) + '</span>' +
      '<button class="btn btn-sm btn-primary" onclick="bf6MptTimer(\'start\')">Start</button><button class="btn btn-sm" onclick="bf6MptTimer(\'pause\')">Pause</button><button class="btn btn-sm" onclick="bf6MptTimer(\'reset\')">Reset 90:00</button></span></div>' +
      '<div id="bf6-mpt-status" style="font-size:12.5px; color:var(--text-muted);">The real MPT allowance is 90 minutes per task. Outline first — graders reward structure they can follow.</div>' +
      '<div class="eyebrow" style="margin-top:14px;">OUTLINE BUILDER</div>' + OL.map(function (f) {
        return '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:8px;">' + f[1] + '<textarea id="bf6-mpt-ol-' + f[0] + '" class="bf2-textarea" rows="2" style="margin-top:4px;">' + b6Esc(store["ol-" + f[0]] || "") + "</textarea></label>";
      }).join("") +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px; align-items:center;"><span style="font-size:12.5px; font-weight:600;">Start from a template:</span>' +
      '<button class="btn btn-sm" onclick="bf6MptTemplate(\'memo\')">Objective memo</button><button class="btn btn-sm" onclick="bf6MptTemplate(\'letter\')">Client letter</button><button class="btn btn-sm" onclick="bf6MptTemplate(\'brief\')">Persuasive brief</button></div>' +
      '<textarea id="bf6-mpt-text" class="bf2-textarea" rows="10" placeholder="Write the task here…" oninput="bf6WordCountMpt()">' + b6Esc(store["mpt-text"] || "") + "</textarea>" +
      '<div style="display:flex; gap:8px; align-items:center; margin-top:8px;"><span id="bf6-mpt-words" style="font-size:12.5px; color:var(--text-muted);">0 words</span><button class="btn btn-sm" onclick="bf6SaveWriting(\'outline\')">Save outline &amp; draft</button></div>' +
      '<div class="bf-two-col" style="margin-top:14px;"><div><div class="serif-h3">MPT Scoring Guide</div><ul style="margin-top:8px; padding-left:17px; font-size:13.5px; line-height:1.7; color:var(--text-secondary); display:flex; flex-direction:column; gap:5px;">' +
      "<li><strong>Follow the task memo exactly.</strong> Format, audience, and what to leave out are graded instructions, not suggestions.</li>" +
      "<li><strong>Use the Library's rules verbatim</strong> where they are given; invented law is the fastest way down.</li>" +
      "<li><strong>Every File fact should work.</strong> Facts are planted to be used; an unused key fact is usually a missed issue.</li>" +
      "<li><strong>Headings that conclude.</strong> A heading should state the answer, not the topic.</li>" +
      "<li><strong>Tone matches the audience</strong> — objective for partners, plain for clients, persuasive for courts.</li></ul>" +
      '<label style="display:flex; gap:8px; align-items:center; font-size:13px; margin-top:10px;">Score this task (0–6) <input id="bf6-mpt-score" type="number" min="0" max="6" value="3" style="width:64px; padding:6px 8px; border:1px solid var(--border-strong); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><button class="btn btn-sm btn-primary" onclick="bf6MptScoreSave()">Save MPT score</button></label></div>' +
      '<div><div class="serif-h3">MPT Score Trend</div>' + b6TrendSvg(mptHist.slice(-10).map(function (h) { return { v: h.score, date: new Date(h.ts).toLocaleDateString([], { month: "short", day: "numeric" }), label: h.score + " / 6" }; }), function (v) { return v + "/6"; }) + "</div></div></div>";
    setTimeout(function () { bf6WordCount(); bf6WordCountMpt(); var mine = document.getElementById("bf6-model-mine"); var ta = document.getElementById("bf6-essay-text"); if (mine && ta) mine.textContent = ta.value || "(write your draft first)"; }, 60);
    return html;
  }

  /* ==========================================================================
     REFERENCE — 40 · 41 · 42 · 43
     ========================================================================== */
  var B6_TERMS = [
    ["Hearsay", "An out-of-court statement offered to prove the truth of what it asserts."], ["Consideration", "The bargained-for exchange — each side gives something the law counts as value."],
    ["Standing", "The plaintiff's ticket into court: injury in fact, causation, and redressability."], ["Venue", "The proper place for the trial among courts that have jurisdiction."],
    ["Precedent", "A prior decision that binds or persuades a later court (stare decisis)."], ["Injunction", "A court order to do or stop doing something — TRO, preliminary, or permanent."],
    ["Estoppel", "Being barred from taking a position because your earlier conduct made it unfair."], ["Jurisdiction", "A court's legal power — over the subject matter and over the person."],
    ["Discovery", "The pretrial exchange of information: interrogatories, depositions, document demands."], ["Damages", "Money the law awards for a proven loss."],
    ["Negligence per se", "A statute violation that itself sets duty and breach for the protected class."], ["Proximate cause", "Liability only for harms within the scope of the risk that made the act careless."],
    ["Summary judgment", "Judgment without trial when no genuine dispute of material fact remains."], ["Parol evidence", "Earlier talk or writings offered to change a final written deal — generally barred."],
    ["Impeachment", "Attacking a witness's believability: bias, contradiction, prior convictions."], ["Relevance", "Evidence that makes a fact of consequence more or less probable."],
    ["Domicile", "Presence plus the intent to remain indefinitely — fixes citizenship for diversity."], ["Holding", "What the court decided plus the reasoning necessary to it — the binding part."],
    ["Removal", "Moving a case from state court to the federal court that could have heard it first."], ["Specific performance", "An order to actually perform the contract — for land and unique goods."]
  ];
  var B6_LATIN = [
    ["Res judicata", "A thing decided — claim preclusion."], ["Stare decisis", "To stand by things decided — precedent."],
    ["Sua sponte", "On the court's own motion, without being asked."], ["Inter alia", "Among other things."],
    ["Prima facie", "On its face — enough to proceed unless rebutted."], ["De novo", "Anew — fresh review, no deference."],
    ["In personam", "Against the person — personal jurisdiction."], ["In rem", "Against the thing — jurisdiction over property."],
    ["Mens rea", "The guilty mind — the culpable mental state."], ["Actus reus", "The guilty act — the prohibited conduct."],
    ["Pro se", "For oneself — representing yourself."], ["Amicus curiae", "Friend of the court — a non-party brief."],
    ["Certiorari", "The Supreme Court's discretionary review — 'cert.'"], ["Habeas corpus", "Produce the body — challenging unlawful detention."],
    ["Res ipsa loquitur", "The thing speaks for itself — negligence inferred from the accident."], ["Nolo contendere", "No contest — a plea that is not an admission in other cases."],
    ["Sub judice", "Under judgment — still pending before the court."], ["Ex parte", "From one side — an application without the other party."],
    ["Voir dire", "To speak the truth — jury selection questioning."], ["Pro bono", "For the public good — free legal work."]
  ];
  var B6LAT = { i: 0, flipped: false };
  window.bf6LatNav = function (d) { var n = B6_LATIN.length; B6LAT.i = (B6LAT.i + d + n) % n; B6LAT.flipped = false; var m = b6Main(); if (m) m.innerHTML = bf6RenderReference(); };
  window.bf6LatFlip = function () { B6LAT.flipped = !B6LAT.flipped; var m = b6Main(); if (m) m.innerHTML = bf6RenderReference(); };
  window.bf6GlossaryQuiz = function () {
    var picks = b6Shuffle(B6_TERMS, Date.now() % 99991).slice(0, 8);
    var set = picks.map(function (t, qi) {
      var others = b6Shuffle(B6_TERMS.filter(function (x) { return x[0] !== t[0]; }), Date.now() % 99991 + qi).slice(0, 3);
      var opts = b6Shuffle([t].concat(others), Date.now() % 99991 + qi * 3);
      return { id: "gloss-" + qi, subject: null, topic: "Glossary", difficulty: "Easy", type: "Single best answer",
        stem: "Which term matches this definition? “" + t[1] + "”", options: opts.map(function (o) { return o[0]; }),
        correct: opts.indexOf(t), explanation: t[0] + " — " + t[1] };
    });
    bf6StartRun("Glossary Quiz", "Glossary", set, { timed: false, returnView: "reference6", subjectLabel: "Glossary" });
  };
  window.bf6CiteCheck = function () {
    var el = document.getElementById("bf6-cite-input"), out = document.getElementById("bf6-cite-out");
    if (!el || !out) return;
    var t = el.value.trim();
    if (!t) { out.innerHTML = "Paste a citation first."; return; }
    var findings = [];
    if (!/\(\d{4}\)/.test(t) && !/§/.test(t)) findings.push("No (year) parenthetical — case citations end with the court and year, e.g. (1938) or (2d Cir. 2020).");
    if (/\bv\s/.test(t) || /\sV\.\s/.test(t)) findings.push("Use “v.” for versus — lowercase v, one period, spaces on both sides.");
    if (/U\.S\.C(?!\.)/.test(t)) findings.push("“U.S.C.” takes a period after the C — U.S.C.");
    if (/§§/.test(t) && !/§§\s/.test(t)) findings.push("Two section symbols (§§) for multiple sections take a space before the number.");
    if (/\bUSC\b|\bUS Code\b/.test(t)) findings.push("Abbreviate the code: U.S.C., not USC or US Code.");
    if (/\d+\s+U\.S\.\s+\d+/.test(t) && !/\(\d{4}\)/.test(t)) findings.push("A U.S. Reports cite still needs its year: 304 U.S. 64 (1938).");
    if (/\bF\.?\s?3d\b/.test(t)) findings.push("Federal Reporter, third series is “F.3d” — no space, no extra periods: 748 F.3d 666.");
    if (/\bet\. al\b/.test(t)) findings.push("“et al.” takes a period only after “al.” — never after “et”.");
    if (/,\s*\(/.test(t) === false && /\d{4}\)$/.test(t) === false && findings.length === 0) findings.push("");
    findings = findings.filter(Boolean);
    out.innerHTML = findings.length ? findings.map(function (f) { return '<div style="font-size:13.5px; padding:8px 11px; border:1px solid var(--status-amber); background:var(--status-amber-bg); border-radius:6px; margin-top:6px;">' + b6Esc(f) + "</div>"; }).join("")
      : '<div style="font-size:13.5px; padding:8px 11px; border:1px solid var(--status-green); background:var(--status-green-bg); border-radius:6px; margin-top:6px;">No format errors found by the checker — verify the court parenthetical and reporter against Bluebook Tables T1 and T6 before you file it.</div>';
  };
  function bf6RenderReference() {
    var lat = B6_LATIN[B6LAT.i];
    var html = b6Head("EVERYDAY EDGE · REFERENCE", "Reference — glossary, Latin, Bluebook",
      "Quiz the glossary, drill the Latin every lawyer is expected to recognize on sight, and keep Bluebook formats one tap away — with a checker for the citations you write.");
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Legal Latin Flashcards</div>' +
      '<div class="flashcard-stage' + (B6LAT.flipped ? " flipped" : "") + '" style="min-height:180px; margin-top:10px;" onclick="bf6LatFlip()"><div>' +
      (B6LAT.flipped ? '<div style="font-family:var(--font-serif); font-size:21px; font-weight:600;">' + b6Esc(lat[0]) + '</div><div style="font-size:15px; line-height:1.65; margin-top:8px;">' + b6Esc(lat[1]) + "</div>"
        : '<div style="font-family:var(--font-serif); font-size:25px; font-weight:700; font-style:italic;">' + b6Esc(lat[0]) + '</div><div style="font-size:13px; color:var(--text-secondary); margin-top:8px;">Say the meaning out loud before you flip.</div>') +
      '</div><div class="bf2-flip-hint">Card ' + (B6LAT.i + 1) + " of " + B6_LATIN.length + " · tap to flip</div></div>" +
      '<div style="display:flex; gap:6px;"><button class="btn btn-sm" onclick="bf6LatNav(-1)">← Previous</button><button class="btn btn-sm" onclick="bf6LatNav(1)">Next →</button></div></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Glossary Quiz</div>' +
      '<p style="font-size:13.5px; line-height:1.65; margin-top:4px;">Twenty core terms, definition first — the plain-English deck, tested backwards. The full searchable glossary sits in Focus &amp; Drills.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-primary" onclick="bf6GlossaryQuiz()">Start glossary quiz — 8</button><button class="btn" onclick="bfGo2(\'glossary\')">Open the glossary</button><button class="btn" onclick="bfGo3(\'bluebook\')">Bluebook drills</button></div></div></div>';
    /* 42. Citation format reference */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Citation Format Reference — Bluebook</div>' +
      '<table class="amendment-table"><thead><tr><th>Source</th><th>Format</th><th>Example</th></tr></thead><tbody>' +
      [["U.S. Supreme Court case", "Volume U.S. Page (Year)", "Erie R.R. Co. v. Tompkins, 304 U.S. 64 (1938)"],
       ["Early Supreme Court case", "Volume U.S. (Reporter) Page (Year)", "Marbury v. Madison, 5 U.S. (1 Cranch) 137 (1803)"],
       ["Federal appeals case", "Volume F.3d Page (Circuit Year)", "Hemphill v. New York — federal habeas: 748 F.3d 666 (5th Cir. 2014)"],
       ["Federal district case", "Volume F. Supp. 3d Page (District Year)", "— F. Supp. 3d — (S.D.N.Y. 2022)"],
       ["NY Court of Appeals", "Volume N.Y.3d Page (Year)", "Nicholson v. Scoppetta, 3 N.Y.3d 357 (2004)"],
       ["Federal statute", "Title U.S.C. § Section (Year)", "28 U.S.C. § 1332 (2018)"],
       ["New York statute", "N.Y. [Code] Law § Section (McKinney Year)", "N.Y. C.P.L.R. 3211 (McKinney 2021)"],
       ["Federal rule", "Fed. R. Civ. P. / Fed. R. Evid. + number", "Fed. R. Civ. P. 12(b)(6); Fed. R. Evid. 802"],
       ["Constitution", "U.S. Const. amend. / art.", "U.S. Const. amend. XIV, § 1"],
       ["Restatement", "Restatement (Series) of Subject § No. (Year)", "Restatement (Second) of Contracts § 90 (1981)"]]
      .map(function (r) { return "<tr><td><strong>" + r[0] + "</strong></td><td>" + r[1] + '</td><td style="font-family:var(--font-mono); font-size:12px;">' + r[2] + "</td></tr>"; }).join("") +
      "</tbody></table>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Case names are italicized (or underlined) in filed documents, per Bluebook Rule 2 — the table shows text only. Abbreviate case names with Table T6 and pick reporters with Table T1.</p></div>';
    /* 43. Citation checker */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Citation Checker</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Paste one citation. The checker hunts the format errors graders and clerks actually circle: missing year, “v.” spacing, U.S.C. punctuation, reporter shape, “et al.”</p>' +
      '<div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;"><input id="bf6-cite-input" class="search-input" style="flex:1; min-width:240px;" placeholder="e.g. Erie Railroad Co. v Tompkins, 304 US 64"><button class="btn btn-primary" onclick="bf6CiteCheck()">Check it</button></div>' +
      '<div id="bf6-cite-out"></div></div>';
    return html;
  }

  /* ==========================================================================
     REPORTS — 51–67
     ========================================================================== */
  function b6Hours() { return b6Get("bf6-hours", []); }
  function b6HoursTotal() { return b6Hours().reduce(function (a, h) { return a + (h.mins || 0); }, 0); }
  window.bf6LogHours = function () {
    var mEl = document.getElementById("bf6-hours-mins"), sEl = document.getElementById("bf6-hours-subj");
    if (!mEl) return;
    var mins = Math.max(1, parseInt(mEl.value, 10) || 0);
    var list = b6Hours();
    list.push({ ts: Date.now(), day: b6DayKey(Date.now()), mins: mins, sid: sEl ? sEl.value : "mixed" });
    b6Set("bf6-hours", list);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderReports();
  };
  window.bf6SaveHoursGoal = function () {
    var el = document.getElementById("bf6-hours-goal"); if (!el) return;
    b6Set("bf6-hours-goal", Math.max(1, parseInt(el.value, 10) || 15));
    var m = b6Main(); if (m) m.innerHTML = bf6RenderReports();
  };
  window.bf6ToggleReady = function (i) {
    var done = b6Get("bf6-readiness", []);
    var ix = done.indexOf(i);
    if (ix === -1) done.push(i); else done.splice(ix, 1);
    b6Set("bf6-readiness", done);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderReports();
  };
  function b6ReportData(daysBack) {
    var since = Date.now() - daysBack * 86400000;
    var answers = b6AllAnswers().filter(function (e) { return (e.ts || 0) >= since; });
    var hours = b6Hours().filter(function (h) { return h.ts >= since; });
    var mins = hours.reduce(function (a, h) { return a + h.mins; }, 0);
    var right = answers.filter(function (e) { return e.correct; }).length;
    var weak = {};
    answers.forEach(function (e) { if (!e.correct) { var k = e.tag || "General"; weak[k] = (weak[k] || 0) + 1; } });
    var topWeak = Object.keys(weak).map(function (k) { return { k: k, n: weak[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
    return { answers: answers.length, acc: answers.length ? Math.round(right / answers.length * 100) : null, mins: mins, topWeak: topWeak };
  }
  window.bf6ExportProgress = function () {
    var all = b6AllAnswers();
    var right = all.filter(function (e) { return e.correct; }).length;
    var wk = b6ReportData(7), mo = b6ReportData(30);
    var body = "<h1>BarForge Progress Report</h1><p>Generated " + new Date().toLocaleDateString([], { year: "numeric", month: "long", day: "numeric" }) + " · Exam: July 25–26, 2028</p>" +
      "<h2>All time</h2><p>" + all.length + " questions answered · " + (all.length ? Math.round(right / all.length * 100) : 0) + "% accuracy · " + (STATE.completedCases ? STATE.completedCases.size : 0) + " of " + bfCaseTotals().total + " cases complete · " + (b6HoursTotal() / 60).toFixed(1) + " study hours logged</p>" +
      "<h2>This week</h2><p>" + wk.answers + " answers · " + (wk.acc == null ? "—" : wk.acc + "%") + " · " + (wk.mins / 60).toFixed(1) + " hours" + (wk.topWeak.length ? " · Top misses: " + wk.topWeak.map(function (w) { return w.k; }).join(", ") : "") + "</p>" +
      "<h2>This month</h2><p>" + mo.answers + " answers · " + (mo.acc == null ? "—" : mo.acc + "%") + " · " + (mo.mins / 60).toFixed(1) + " hours</p>";
    b6Download("barforge-progress-report.html", '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge Progress Report</title></head><body style="font-family:Georgia,serif; padding:36px; color:#1c1917; line-height:1.6;">' + body + "</body></html>");
  };
  window.bf6BuddyExport = function () {
    var all = b6AllAnswers();
    var right = all.filter(function (e) { return e.correct; }).length;
    var data = { kind: "barforge-progress-v6", name: (document.getElementById("bf6-buddy-name") || {}).value || "Study buddy",
      answers: all.length, acc: all.length ? Math.round(right / all.length * 100) : 0,
      cases: STATE.completedCases ? STATE.completedCases.size : 0, hours: Math.round(b6HoursTotal() / 6) / 10, ts: Date.now() };
    b6Download("barforge-my-progress.json", JSON.stringify(data, null, 2), "application/json");
    b6Set("bf6-myprogress", data);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderReports();
  };
  window.bf6BuddyImport = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try { var d = JSON.parse(rd.result); if (d && d.kind === "barforge-progress-v6") { b6Set("bf6-buddy", d); } } catch (e) {}
      var m = b6Main(); if (m) m.innerHTML = bf6RenderReports();
    };
    rd.readAsText(f);
  };
  function bf6RenderReports() {
    var all = b6AllAnswers();
    var right = all.filter(function (e) { return e.correct; }).length;
    var acc = all.length ? Math.round(right / all.length * 100) : null;
    var activity = []; try { activity = JSON.parse(localStorage.getItem("barforge-activity-v1") || "[]"); } catch (e) {}
    var actSet = {}; activity.forEach(function (d) { actSet[d] = 1; });
    var streak = 0; for (var sd = 0; ; sd++) { if (actSet[b6DayKey(Date.now() - sd * 86400000)]) streak++; else break; }
    var weekMins = b6Hours().filter(function (h) { return h.ts >= Date.now() - 7 * 86400000; }).reduce(function (a, h) { return a + h.mins; }, 0);
    var goal = b6Get("bf6-hours-goal", 15);
    var wk = b6ReportData(7), mo = b6ReportData(30);
    var html = b6Head("EVERYDAY EDGE · REPORTS", "Reports — hours, streaks, and honest analytics",
      "Your study time, your streak on a calendar, weekly and monthly summaries, and the breakdowns that tell you when and where you actually perform — by time of day, question type, and difficulty.");
    /* 51. Streak calendar */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;"><span class="serif-h3">Study Streak Calendar</span><span class="pill-badge gold">Current streak: ' + streak + " day" + (streak === 1 ? "" : "s") + "</span></div>" +
      '<div style="display:grid; grid-template-columns:repeat(14,1fr); gap:4px; margin-top:12px;">' +
      (function () {
        var cells = "";
        for (var d = 97; d >= 0; d--) {
          var ts = Date.now() - d * 86400000, k = b6DayKey(ts), on = actSet[k];
          cells += '<div title="' + k + (on ? " · studied" : "") + '" style="aspect-ratio:1; border-radius:3px; background:' + (on ? "var(--accent-burgundy)" : "var(--bg-selected)") + '; border:1px solid var(--border-color);"></div>';
        }
        return cells;
      })() + '</div><p style="font-size:12px; color:var(--text-muted); margin-top:6px;">Last 14 weeks. A filled square is a day BarForge recorded study activity.</p></div>';
    /* 52/53/58. Hours */
    var bySubjH = {};
    b6Hours().forEach(function (h) { bySubjH[h.sid] = (bySubjH[h.sid] || 0) + h.mins; });
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Study Hours Tracker</div>' +
      '<p style="font-size:14px; margin-top:4px;">Total logged: <strong>' + (b6HoursTotal() / 60).toFixed(1) + ' hours</strong> · This week: <strong>' + (weekMins / 60).toFixed(1) + " / " + goal + ' hours</strong></p>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round(weekMins / (goal * 60) * 100)) + '%;"></div></div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:flex-end;"><label style="font-size:12.5px; font-weight:600;">Minutes<input id="bf6-hours-mins" type="number" min="1" value="50" style="display:block; width:90px; padding:7px 9px; margin-top:4px; border:1px solid var(--border-strong); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"></label>' +
      '<label style="font-size:12.5px; font-weight:600;">Subject<select id="bf6-hours-subj" class="bf4-select" style="display:block; margin-top:4px;"><option value="mixed">Mixed / general</option>' + (function () { try { return SUBJECTS_DATA.map(function (s) { return '<option value="' + s.id + '">' + b6Esc(s.name) + "</option>"; }).join(""); } catch (e) { return ""; } })() + "</select></label>" +
      '<button class="btn btn-primary btn-sm" onclick="bf6LogHours()">Log time</button></div>' +
      '<label style="display:flex; gap:8px; align-items:center; font-size:13px; margin-top:12px;">Weekly goal (hours) <input id="bf6-hours-goal" type="number" min="1" max="80" value="' + goal + '" style="width:70px; padding:6px 8px; border:1px solid var(--border-strong); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><button class="btn btn-sm" onclick="bf6SaveHoursGoal()">Save goal</button></label></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Hours per Subject</div>' +
      (Object.keys(bySubjH).length ? Object.keys(bySubjH).map(function (sid) {
        var nm = sid === "mixed" ? "Mixed / general" : ((b6Subject(sid) || {}).name || sid);
        var pct = Math.round(bySubjH[sid] / Math.max(1, b6HoursTotal()) * 100);
        return '<div style="margin-top:8px;"><div style="display:flex; justify-content:space-between; font-size:13px;"><span>' + b6Esc(nm) + '</span><span>' + (bySubjH[sid] / 60).toFixed(1) + " h · " + pct + '%</span></div><div class="bf-weak-track"><div class="bf-weak-fill ok" style="width:' + pct + '%; background:var(--accent-gold);"></div></div></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Log time with a subject tag and the split appears here — time, like questions, should follow weakness, not comfort.</p>') + "</div></div>";
    /* 54/55. Weekly & monthly reports */
    function repCard(title, d, days) {
      return '<div class="card" style="padding:16px;"><div class="serif-h3">' + title + '</div>' +
        '<p style="font-size:13.5px; line-height:1.7; margin-top:5px;">' + d.answers + " questions answered · " + (d.acc == null ? "no accuracy yet" : d.acc + "% accuracy") + " · " + (d.mins / 60).toFixed(1) + " logged hours.</p>" +
        (d.topWeak.length ? '<p style="font-size:13px; margin-top:4px;">Most-missed: ' + d.topWeak.map(function (w) { return b6Esc(w.k) + " (" + w.n + ")"; }).join(" · ") + "</p>" : "") +
        '<p style="font-size:12.5px; color:var(--text-muted); margin-top:4px;">Window: last ' + days + " days, from every test and drill in BarForge.</p></div>";
    }
    html += '<div class="bf-two-col">' + repCard("Weekly Study Report", wk, 7) + repCard("Monthly Study Report", mo, 30) + "</div>";
    /* 59/60/61/62/63/65/66/67 analytics */
    function accBucket(filter) {
      var n = 0, c = 0;
      all.forEach(function (e) { if (filter(e)) { n++; if (e.correct) c++; } });
      return n ? { n: n, acc: Math.round(c / n * 100) } : null;
    }
    var tod = [["Morning (5–12)", function (e) { var h = new Date(e.ts).getHours(); return h >= 5 && h < 12; }], ["Afternoon (12–18)", function (e) { var h = new Date(e.ts).getHours(); return h >= 12 && h < 18; }], ["Evening (18–24)", function (e) { var h = new Date(e.ts).getHours(); return h >= 18; }], ["Night (0–5)", function (e) { return new Date(e.ts).getHours() < 5; }]];
    var types = [["Single best answer", function (e) { return (e.type || "Single best answer") === "Single best answer"; }], ["Multi-select / sets", function (e) { return e.type && e.type !== "Single best answer"; }]];
    var diffs = ["Easy", "Medium", "Hard"].map(function (d) { return [d, function (e) { return e.difficulty === d; }]; });
    function bucketRows(list) {
      return list.map(function (b) { var r = accBucket(b[1]); return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b[0] + '</span><span style="font-size:13px;">' + (r ? r.acc + "% · " + r.n + " answered" : "no data yet") + "</span></div>"; }).join("");
    }
    var half = Math.floor(all.length / 2);
    var firstAcc = half ? Math.round(all.slice(0, half).filter(function (e) { return e.correct; }).length / half * 100) : null;
    var secondAcc = all.length - half ? Math.round(all.slice(half).filter(function (e) { return e.correct; }).length / (all.length - half) * 100) : null;
    var recent200 = all.slice(-200);
    var recentAcc = recent200.length ? Math.round(recent200.filter(function (e) { return e.correct; }).length / recent200.length * 100) : null;
    var passEst = recentAcc == null ? null : Math.max(3, Math.min(97, Math.round(50 + (recentAcc - 62) * 3.2)));
    var hoursTot = b6HoursTotal() / 60;
    var efficiency = hoursTot > 0 ? Math.round(all.length / hoursTot) : null;
    var sched = b6Get("bf5-schedule", {});
    var schedKeys = Object.keys(sched);
    var overdue = schedKeys.filter(function (k) { return sched[k].due <= Date.now(); }).length;
    var reviewRate = schedKeys.length ? Math.round((schedKeys.length - overdue) / schedKeys.length * 100) : null;
    var sr = b6Get("barforge-sr-v1", {});
    var srKeys = Object.keys(sr);
    var mastered = srKeys.filter(function (k) { return sr[k].rep >= 3 && sr[k].int >= 14; }).length;
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Accuracy Breakdowns</div>' +
      '<div class="eyebrow" style="margin-top:8px;">BY TIME OF DAY</div>' + bucketRows(tod) +
      '<div class="eyebrow" style="margin-top:12px;">BY QUESTION TYPE</div>' + bucketRows(types) +
      '<div class="eyebrow" style="margin-top:12px;">BY DIFFICULTY</div>' + bucketRows(diffs) +
      '<p style="font-size:12px; color:var(--text-muted); margin-top:6px;">Type and difficulty are tracked on Everyday Edge tests; older answers count toward time-of-day only.</p></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Trajectory</div>' +
      '<div class="bf-task-row"><span style="font-size:13.5px;">Improvement rate</span><span style="font-size:13px;">' + (firstAcc == null ? "not enough answers yet" : "First half " + firstAcc + "% → recent half " + secondAcc + "% (" + (secondAcc - firstAcc >= 0 ? "+" : "") + (secondAcc - firstAcc) + " pts)") + "</span></div>" +
      '<div class="bf-task-row"><span style="font-size:13.5px;">Pass probability estimate</span><span style="font-size:13px;">' + (passEst == null ? "answer at least a few dozen questions first" : "<strong>" + passEst + "%</strong> — from your last " + recent200.length + " answers at " + recentAcc + "% accuracy") + '</span></div>' +
      '<p style="font-size:12px; color:var(--text-muted);">An estimate, not a promise: it assumes recent accuracy holds across all subjects and that writing scores track your multiple-choice trend. Coverage matters as much as accuracy.</p>' +
      '<div class="bf-task-row"><span style="font-size:13.5px;">Study efficiency</span><span style="font-size:13px;">' + (efficiency == null ? "log study hours to compute" : efficiency + " questions per logged hour") + "</span></div>" +
      '<div class="bf-task-row"><span style="font-size:13.5px;">Review completion rate</span><span style="font-size:13px;">' + (reviewRate == null ? "nothing scheduled yet" : reviewRate + "% of scheduled items are not overdue (" + schedKeys.length + " scheduled)") + "</span></div>" +
      '<div class="bf-task-row"><span style="font-size:13.5px;">Flashcard mastery rate</span><span style="font-size:13px;">' + (srKeys.length ? mastered + " of " + srKeys.length + " reviewed cards mastered (" + Math.round(mastered / srKeys.length * 100) + "%) — mastered = 3+ clean passes at a 14-day+ interval" : "grade flashcards in any subject to start the count") + "</span></div>" +
      '<div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bf6ExportProgress()">Export progress report (print-ready file)</button></div></div></div>';
    /* 64. Readiness checklist */
    var READY = ["All nine subjects' lectures watched or read", bfCaseTotals().total + " assigned cases briefed", "Two full timed simulations at exam pace", "MEE essays written under 30-minute timing in every subject", "At least two MPTs completed in 90 minutes each", "NYLC course finished and NYLE practice sets passed", "Weak doctrines all above 60% accuracy", "Flashcard deck: no card still at 'Again' in your weak subjects", "Exam-day logistics settled (travel, ID, admission ticket)", "One full rest day taken in the final week"];
    var readyDone = b6Get("bf6-readiness", []);
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Exam Readiness Checklist</div>' +
      READY.map(function (item, i) {
        var on = readyDone.indexOf(i) !== -1;
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + (on ? "✓ " : "") + b6Esc(item) + '</span><button class="btn btn-sm' + (on ? " btn-primary" : "") + '" onclick="bf6ToggleReady(' + i + ')">' + (on ? "Done ✓" : "Mark done") + "</button></div>";
      }).join("") +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">' + readyDone.length + " of " + READY.length + " — readiness is coverage plus timing, not a feeling.</p></div>";
    /* 57. Buddy comparison */
    var mine = b6Get("bf6-myprogress", null), buddy = b6Get("bf6-buddy", null);
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Progress Comparison — Study Buddy</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; align-items:center;"><input id="bf6-buddy-name" class="search-input" style="width:170px; padding:8px 10px;" placeholder="Your name" value="' + b6Esc((mine || {}).name || "") + '">' +
      '<button class="btn btn-sm btn-primary" onclick="bf6BuddyExport()">Download my progress file</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Load my buddy&rsquo;s file<input type="file" accept=".json,application/json" style="display:none;" onchange="bf6BuddyImport(this)"></label></div>' +
      (function () {
        var me = { name: (mine || {}).name || "You (export to refresh)", answers: all.length, acc: acc || 0, cases: STATE.completedCases ? STATE.completedCases.size : 0, hours: Math.round(hoursTot * 10) / 10 };
        var rows = [["Questions answered", "answers"], ["Accuracy %", "acc"], ["Cases complete", "cases"], ["Hours logged", "hours"]];
        var out = '<table class="amendment-table"><thead><tr><th>Measure</th><th>' + b6Esc(me.name) + "</th><th>" + (buddy ? b6Esc(buddy.name || "Buddy") : "Buddy") + "</th></tr></thead><tbody>";
        rows.forEach(function (r) { out += "<tr><td>" + r[0] + "</td><td>" + me[r[1]] + "</td><td>" + (buddy ? buddy[r[1]] : "— load their file") + "</td></tr>"; });
        return out + "</tbody></table>";
      })() + "</div></div>";
    return html;
  }

  /* ==========================================================================
     ACCESS & LAYOUT — 70 · 71 · 72 · 74 · 75 · 76 · 77 · 78 · 79 · 84
     ========================================================================== */
  var B6_THEMES = [["default", "BarForge (follows light/dark)"], ["sepia", "Sepia — warm paper"], ["forest", "Forest — deep green"], ["ocean", "Ocean — slate blue"], ["contrast", "High contrast — black, white, yellow"]];
  window.bf6SetTheme = function (name) {
    b6Set("bf6-theme", name);
    b6ApplyPrefs();
    var m = b6Main(); if (m && STATE.deskView === "access6") m.innerHTML = bf6RenderAccess();
  };
  window.bf6TogglePref = function (key) {
    var prefs = b6Get("bf6-prefs", {});
    prefs[key] = !prefs[key];
    b6Set("bf6-prefs", prefs);
    b6ApplyPrefs();
    var m = b6Main(); if (m && STATE.deskView === "access6") m.innerHTML = bf6RenderAccess();
  };
  window.bf6ToggleNotif = function (key) {
    var prefs = b6Get("bf6-notifprefs", {});
    prefs[key] = prefs[key] === false ? true : false;
    b6Set("bf6-notifprefs", prefs);
    var m = b6Main(); if (m && STATE.deskView === "access6") m.innerHTML = bf6RenderAccess();
  };
  function b6ApplyPrefs() {
    try {
      var theme = b6Get("bf6-theme", "default");
      if (theme === "default") document.documentElement.removeAttribute("data-bf6-theme");
      else document.documentElement.setAttribute("data-bf6-theme", theme);
      var prefs = b6Get("bf6-prefs", {});
      document.body.classList.toggle("bf6-dyslexia", !!prefs.dyslexia);
      document.body.classList.toggle("bf6-reduced-motion", !!prefs.motion);
      document.body.classList.toggle("bf6-onehand", !!prefs.onehand);
      var bar = document.getElementById("bf6-onehand-bar");
      if (prefs.onehand && !bar) {
        bar = document.createElement("div");
        bar.id = "bf6-onehand-bar"; bar.className = "bf6-onehand-bar";
        bar.innerHTML = '<button onclick="switchDeskView(\'dashboard\')">Dashboard</button><button onclick="bf6Continue()">Continue</button><button onclick="bfGo6(\'testlab6\')">Tests</button><button onclick="bfGo6(\'today6\')">Today</button>';
        document.body.appendChild(bar);
      } else if (!prefs.onehand && bar) bar.remove();
    } catch (e) {}
  }
  window.bf6Continue = function () {
    var lastPos = b6Get("bf6-lastpos", null);
    if (lastPos) openSubject(lastPos.sid, lastPos.idx, lastPos.tab || "lectures");
    else switchDeskView("dashboard");
  };
  /* 74. Voice-controlled navigation */
  var B6VOICE = { rec: null, listening: false };
  window.bf6VoiceNav = function () {
    var status = document.getElementById("bf6-voice-status");
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { if (status) status.textContent = "Voice recognition is not available in this browser — keyboard shortcuts below cover the same ground."; return; }
    if (B6VOICE.listening) { try { B6VOICE.rec.stop(); } catch (e) {} B6VOICE.listening = false; if (status) status.textContent = "Stopped."; return; }
    var rec = new SR();
    rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var said = (ev.results[0][0].transcript || "").toLowerCase();
      if (status) status.textContent = "Heard: “" + said + "”";
      B6VOICE.listening = false;
      if (/dashboard|home/.test(said)) switchDeskView("dashboard");
      else if (/test/.test(said)) bfGo6("testlab6");
      else if (/today|daily|challenge/.test(said)) bfGo6("today6");
      else if (/report|progress/.test(said)) bfGo6("reports6");
      else if (/resource/.test(said)) bfGo6("resources6");
      else if (/lecture|bookmark/.test(said)) bfGo6("lectool6");
      else if (/case|rule/.test(said)) bfGo6("cases6");
      else if (/writing|essay|mpt/.test(said)) bfGo6("writing6");
      else if (/group|forum|partner|together/.test(said)) bfGo6("community6");
      else {
        var matched = null;
        try { SUBJECTS_DATA.forEach(function (s) { if (said.indexOf(s.name.toLowerCase().split(" ")[0]) !== -1) matched = s; }); } catch (e) {}
        if (matched) openSubject(matched.id, 0, "lectures");
        else if (status) status.textContent = "Heard: “" + said + "” — try “test lab”, “today”, “reports”, “resources”, or a subject name.";
      }
    };
    rec.onerror = function () { B6VOICE.listening = false; if (status) status.textContent = "The microphone did not answer — check its permission for this page."; };
    rec.onend = function () { B6VOICE.listening = false; };
    B6VOICE.rec = rec; B6VOICE.listening = true;
    if (status) status.textContent = "Listening… say where to go.";
    try { rec.start(); } catch (e) {}
  };
  /* 79. Custom dashboard widgets */
  var B6_WIDGETS = {
    countdown: { title: "Exam Countdown", body: function () { var d = Math.max(0, Math.round((new Date(2028, 6, 25) - new Date(new Date().setHours(0, 0, 0, 0))) / 86400000)); return d + " days to July 25, 2028"; } },
    daily: { title: "Daily Challenge", body: function () { var done = b6Get("bf6-daily", {})[b6DayKey(Date.now())]; return done ? "Done today — " + done.pct + "%" : "Not done yet — 5 questions"; } },
    weak: { title: "Weakest Doctrine", body: function () { var w = b6WeakTopics()[0]; return w ? w.sname + " · " + w.label + " — " + w.acc + "%" : "No weak area flagged yet"; } },
    streak: { title: "Study Streak", body: function () { var a = []; try { a = JSON.parse(localStorage.getItem("barforge-activity-v1") || "[]"); } catch (e) {} var set = {}; a.forEach(function (x) { set[x] = 1; }); var s = 0; for (var d = 0; ; d++) { if (set[b6DayKey(Date.now() - d * 86400000)]) s++; else break; } return s + " day" + (s === 1 ? "" : "s"); } },
    accuracy: { title: "Overall Accuracy", body: function () { var all = b6AllAnswers(); if (!all.length) return "No answers yet"; return Math.round(all.filter(function (e) { return e.correct; }).length / all.length * 100) + "% across " + all.length + " answers"; } },
    hours: { title: "Hours This Week", body: function () { var m = b6Hours().filter(function (h) { return h.ts >= Date.now() - 7 * 86400000; }).reduce(function (x, h) { return x + h.mins; }, 0); return (m / 60).toFixed(1) + " logged hours"; } }
  };
  var B6_DRAG = null;
  window.bf6DragStart = function (ev, key) { B6_DRAG = key; try { ev.dataTransfer.effectAllowed = "move"; } catch (e) {} };
  window.bf6DragDrop = function (ev, target) {
    ev.preventDefault();
    if (!B6_DRAG || B6_DRAG === target) return;
    var order = b6Get("bf6-widget-order", Object.keys(B6_WIDGETS));
    var from = order.indexOf(B6_DRAG), to = order.indexOf(target);
    if (from === -1 || to === -1) return;
    order.splice(from, 1); order.splice(to, 0, B6_DRAG);
    b6Set("bf6-widget-order", order);
    B6_DRAG = null;
    var m = b6Main(); if (m && STATE.deskView === "access6") m.innerHTML = bf6RenderAccess();
  };
  window.bf6WidgetToggle = function (key) {
    var hidden = b6Get("bf6-widget-hidden", []);
    var i = hidden.indexOf(key);
    if (i === -1) hidden.push(key); else hidden.splice(i, 1);
    b6Set("bf6-widget-hidden", hidden);
    var m = b6Main(); if (m && STATE.deskView === "access6") m.innerHTML = bf6RenderAccess();
  };
  function b6WidgetHtml(key) {
    var w = B6_WIDGETS[key]; if (!w) return "";
    return '<div class="Resume-mini-card" style="cursor:default;"><div><div class="feature-tile-title">' + w.title + '</div><div class="feature-tile-desc">' + b6Esc(w.body()) + "</div></div></div>";
  }
  function bf6RenderAccess() {
    var theme = b6Get("bf6-theme", "default");
    var prefs = b6Get("bf6-prefs", {});
    var notif = b6Get("bf6-notifprefs", {});
    var order = b6Get("bf6-widget-order", Object.keys(B6_WIDGETS));
    var hidden = b6Get("bf6-widget-hidden", []);
    var html = b6Head("EVERYDAY EDGE · ACCESS & LAYOUT", "Access & Layout — themes, reading, navigation, dashboard",
      "Make BarForge fit your eyes, your hands, and your habits: more themes including high contrast, a dyslexia-friendly reading font, voice and keyboard navigation, one-handed reach, reduced motion, and a dashboard you arrange yourself.");
    /* 70/71 themes */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Themes</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">' + B6_THEMES.map(function (t) {
        return '<button class="btn' + (theme === t[0] ? " btn-primary" : "") + '" onclick="bf6SetTheme(\'' + t[0] + '\')">' + t[1] + (theme === t[0] ? " ✓" : "") + "</button>";
      }).join("") + "</div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">High contrast pairs black and white with a yellow accent and heavier borders — built for tired eyes and bright rooms. Themes layer over the light/dark choice.</p></div>';
    /* 72/75/76 toggles */
    function toggleRow(label, desc, key, store) {
      var on = store === "notif" ? notif[key] !== false : !!prefs[key];
      return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + label + '</strong><br><span style="color:var(--text-muted); font-size:12.5px;">' + desc + '</span></span><button class="btn btn-sm' + (on ? " btn-primary" : "") + '" onclick="' + (store === "notif" ? "bf6ToggleNotif" : "bf6TogglePref") + "('" + key + '\')">' + (on ? "On ✓" : "Off") + "</button></div>";
    }
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Reading &amp; Motion</div>' +
      toggleRow("Dyslexia-friendly font", "Atkinson Hyperlegible letterforms, wider spacing, heavier line height — designed so similar letters stop looking alike.", "dyslexia") +
      toggleRow("Reduced motion", "Stops transitions and animation across the app. Nothing slides, fades, or lifts.", "motion") +
      toggleRow("One-handed mode", "A thumb-reach bar fixed to the bottom of the screen: Dashboard, Continue, Tests, Today — plus larger tap targets.", "onehand") + "</div>";
    /* 84 notification preferences */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Notification Preferences</div>' +
      toggleRow("Weak-area alerts", "A banner when a doctrine you have not been warned about drops below 55%.", "weak", "notif") +
      toggleRow("Sleep-timer notice", "Announce when the sleep timer stops your audio.", "sleep", "notif") +
      toggleRow("Daily reminders", "The daily challenge line on the Today page counts as your reminder while the app is open.", "daily", "notif") + "</div></div>";
    /* 74/77/78 */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Voice-Controlled Navigation</div>' +
      '<p style="font-size:13.5px; line-height:1.65; margin-top:4px;">Say where to go: “test lab”, “today”, “reports”, “resources”, “dashboard”, or a subject name like “evidence”.</p>' +
      '<div style="display:flex; gap:8px; margin-top:10px; align-items:center;"><button class="btn btn-primary" onclick="bf6VoiceNav()">Start listening</button><span id="bf6-voice-status" style="font-size:12.5px; color:var(--text-muted);"></span></div>' +
      '<div class="serif-h3" style="margin-top:18px;">Screen Reader Support</div>' +
      '<p style="font-size:13.5px; line-height:1.65; margin-top:4px;">Every view change is announced through a live region, navigation is real buttons with visible labels, questions are plain text before they are styled, and the high-contrast theme keeps focus outlines visible. Try it: switch views with a screen reader running and each page names itself.</p></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Keyboard-Only Navigation</div>' +
      '<p style="font-size:13.5px; line-height:1.65; margin-top:4px;">Everything clickable is a real button or link, in tab order, with a visible focus ring. Shortcuts (hold Alt):</p>' +
      [["Alt + 1", "Today & Daily"], ["Alt + 2", "Test Lab"], ["Alt + 3", "Lecture Tools"], ["Alt + 4", "Cases & Rules"], ["Alt + 5", "Writing & MPT"], ["Alt + 6", "Reports"], ["Alt + 7", "Resource Studio"], ["Alt + 0", "Dashboard"], ["Alt + /", "Jump to search"]]
      .map(function (k) { return '<div class="bf-task-row"><span class="bf4-kbd" style="min-width:78px;">' + k[0] + '</span><span style="font-size:13.5px;">' + k[1] + "</span></div>"; }).join("") + "</div></div>";
    /* 79 dashboard layout */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Custom Dashboard Layout</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Drag the widgets into your order — the strip at the top of your Dashboard follows it. Hide the ones you do not use.</p>' +
      '<div class="three-col-grid">' + order.map(function (key) {
        var w = B6_WIDGETS[key]; if (!w) return "";
        var isHidden = hidden.indexOf(key) !== -1;
        return '<div draggable="true" ondragstart="bf6DragStart(event,\'' + key + '\')" ondragover="event.preventDefault()" ondrop="bf6DragDrop(event,\'' + key + '\')" style="border:1px dashed var(--border-strong); border-radius:8px; padding:11px; cursor:grab; ' + (isHidden ? "opacity:.5;" : "") + '"><div class="feature-tile-title">⠿ ' + w.title + '</div><div class="feature-tile-desc">' + b6Esc(w.body()) + '</div><button class="btn btn-sm" style="margin-top:7px;" onclick="bf6WidgetToggle(\'' + key + '\')">' + (isHidden ? "Show on dashboard" : "Hide") + "</button></div>";
      }).join("") + '</div><div style="margin-top:10px;"><button class="btn btn-sm" onclick="switchDeskView(\'dashboard\')">See it on the Dashboard</button></div></div>';
    return html;
  }

  /* ==========================================================================
     STUDY TOGETHER — 85 · 86 · 87 (exchange by file, like Study Buddy mode)
     ========================================================================== */
  window.bf6GroupCreate = function () {
    var n = document.getElementById("bf6-group-name"), g = document.getElementById("bf6-group-goal");
    if (!n || !n.value.trim()) return;
    var groups = b6Get("bf6-groups", []);
    groups.push({ id: "g" + Date.now().toString(36), name: n.value.trim(), goal: g ? g.value.trim() : "", members: [], created: Date.now() });
    b6Set("bf6-groups", groups);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderCommunity();
  };
  window.bf6GroupMember = function (gid) {
    var el = document.getElementById("bf6-member-" + gid); if (!el || !el.value.trim()) return;
    var groups = b6Get("bf6-groups", []);
    groups.forEach(function (g) { if (g.id === gid) g.members.push(el.value.trim()); });
    b6Set("bf6-groups", groups);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderCommunity();
  };
  window.bf6GroupExport = function (gid) {
    var g = b6Get("bf6-groups", []).filter(function (x) { return x.id === gid; })[0];
    if (g) b6Download("barforge-group-" + g.name.replace(/\W+/g, "-").toLowerCase() + ".json", JSON.stringify({ kind: "barforge-group-v6", group: g }, null, 2), "application/json");
  };
  window.bf6GroupImport = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try { var d = JSON.parse(rd.result); if (d && d.kind === "barforge-group-v6" && d.group) { var gs = b6Get("bf6-groups", []); gs.push(d.group); b6Set("bf6-groups", gs); } } catch (e) {}
      var m = b6Main(); if (m) m.innerHTML = bf6RenderCommunity();
    };
    rd.readAsText(f);
  };
  window.bf6ProfileSave = function () {
    var p = { kind: "barforge-profile-v6",
      name: (document.getElementById("bf6-prof-name") || {}).value || "",
      strong: (document.getElementById("bf6-prof-strong") || {}).value || "",
      weak: (document.getElementById("bf6-prof-weak") || {}).value || "",
      hours: (document.getElementById("bf6-prof-hours") || {}).value || "" };
    b6Set("bf6-profile", p);
    b6Banner("Profile saved.");
    var m = b6Main(); if (m) m.innerHTML = bf6RenderCommunity();
  };
  window.bf6ProfileExport = function () {
    var p = b6Get("bf6-profile", null);
    if (p) b6Download("barforge-partner-profile.json", JSON.stringify(p, null, 2), "application/json");
  };
  window.bf6ProfileImport = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try { var d = JSON.parse(rd.result); if (d && d.kind === "barforge-profile-v6") b6Set("bf6-partner", d); } catch (e) {}
      var m = b6Main(); if (m) m.innerHTML = bf6RenderCommunity();
    };
    rd.readAsText(f);
  };
  window.bf6ThreadCreate = function () {
    var t = document.getElementById("bf6-thread-title"), s = document.getElementById("bf6-thread-subj");
    if (!t || !t.value.trim()) return;
    var threads = b6Get("bf6-forum", []);
    threads.unshift({ id: "t" + Date.now().toString(36), title: t.value.trim(), subject: s ? s.value : "", posts: [], created: Date.now() });
    b6Set("bf6-forum", threads);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderCommunity();
  };
  window.bf6ThreadReply = function (tid) {
    var el = document.getElementById("bf6-reply-" + tid); if (!el || !el.value.trim()) return;
    var threads = b6Get("bf6-forum", []);
    threads.forEach(function (t) { if (t.id === tid) t.posts.push({ text: el.value.trim(), ts: Date.now() }); });
    b6Set("bf6-forum", threads);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderCommunity();
  };
  window.bf6ForumExport = function () {
    b6Download("barforge-forum.json", JSON.stringify({ kind: "barforge-forum-v6", threads: b6Get("bf6-forum", []) }, null, 2), "application/json");
  };
  window.bf6ForumImport = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try { var d = JSON.parse(rd.result); if (d && d.kind === "barforge-forum-v6") b6Set("bf6-forum", d.threads || []); } catch (e) {}
      var m = b6Main(); if (m) m.innerHTML = bf6RenderCommunity();
    };
    rd.readAsText(f);
  };
  function bf6RenderCommunity() {
    var groups = b6Get("bf6-groups", []);
    var profile = b6Get("bf6-profile", {});
    var partner = b6Get("bf6-partner", null);
    var threads = b6Get("bf6-forum", []);
    var match = null;
    if (partner && profile.name) {
      var score = 40;
      var notes = [];
      if (partner.strong && profile.weak && partner.strong === profile.weak) { score += 30; notes.push("Their strongest subject (" + partner.strong + ") is your weakest — they can teach what you most need."); }
      if (partner.weak && profile.strong && partner.weak === profile.strong) { score += 20; notes.push("Your strongest (" + profile.strong + ") is their weakest — the teaching runs both ways."); }
      if (partner.hours && profile.hours && partner.hours === profile.hours) { score += 10; notes.push("Same weekly hours — your schedules can actually sync."); }
      match = { score: Math.min(98, score), notes: notes };
    }
    var subjOpts = function (sel) { try { return SUBJECTS_DATA.map(function (s) { return '<option value="' + b6Esc(s.name) + '"' + (sel === s.name ? " selected" : "") + ">" + b6Esc(s.name) + "</option>"; }).join(""); } catch (e) { return ""; } };
    var html = b6Head("EVERYDAY EDGE · TOGETHER", "Study Together — groups, partners, discussion",
      "Build a study group, match with a partner whose strengths cover your weaknesses, and keep a discussion thread per question. Groups, profiles, and threads travel as small files you hand to each other — the same way Study Buddy mode shares progress.");
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Study Groups</div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:8px;">Group name<input id="bf6-group-name" class="search-input" style="display:block; padding:8px 10px; margin-top:4px;" placeholder="e.g. July 2028 — NYC cohort"></label>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:8px;">Shared goal<input id="bf6-group-goal" class="search-input" style="display:block; padding:8px 10px; margin-top:4px;" placeholder="e.g. Two simulations by June, essays every Friday"></label>' +
      '<div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;"><button class="btn btn-primary btn-sm" onclick="bf6GroupCreate()">Create group</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Join from a group file<input type="file" accept=".json,application/json" style="display:none;" onchange="bf6GroupImport(this)"></label></div>' +
      (groups.length ? groups.map(function (g) {
        return '<div style="margin-top:14px; border-top:1px solid var(--border-color); padding-top:10px;"><div style="font-size:14.5px; font-weight:700;">' + b6Esc(g.name) + '</div>' +
          (g.goal ? '<p style="font-size:13px; color:var(--text-secondary);">' + b6Esc(g.goal) + "</p>" : "") +
          '<p style="font-size:13px; margin-top:3px;">Members: ' + (g.members.length ? g.members.map(b6Esc).join(", ") : "just you so far") + "</p>" +
          '<div style="display:flex; gap:6px; margin-top:7px; flex-wrap:wrap;"><input id="bf6-member-' + g.id + '" class="search-input" style="width:170px; padding:7px 9px;" placeholder="Add a member name"><button class="btn btn-sm" onclick="bf6GroupMember(\'' + g.id + '\')">Add</button>' +
          '<button class="btn btn-sm" onclick="bf6GroupExport(\'' + g.id + '\')">Export group file to share</button></div></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:8px;">No groups yet — create one, export its file, and hand it to your cohort.</p>') + "</div>";
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Study Partner Matching</div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:8px;">Your name<input id="bf6-prof-name" class="search-input" style="display:block; padding:8px 10px; margin-top:4px;" value="' + b6Esc(profile.name || "") + '"></label>' +
      '<div class="bf2-quiz-form" style="margin-top:10px;"><label>Strongest subject<select id="bf6-prof-strong">' + subjOpts(profile.strong) + '</select></label><label>Weakest subject<select id="bf6-prof-weak">' + subjOpts(profile.weak) + '</select></label><label>Hours per week<select id="bf6-prof-hours">' + ["Under 10", "10–20", "20–30", "30+"].map(function (h) { return '<option' + (profile.hours === h ? " selected" : "") + ">" + h + "</option>"; }).join("") + "</select></label></div>" +
      '<div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;"><button class="btn btn-primary btn-sm" onclick="bf6ProfileSave()">Save my profile</button><button class="btn btn-sm" onclick="bf6ProfileExport()">Download profile to share</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Load a partner&rsquo;s profile<input type="file" accept=".json,application/json" style="display:none;" onchange="bf6ProfileImport(this)"></label></div>' +
      (partner ? '<div style="margin-top:12px; padding:11px; border:1px solid var(--border-color); border-radius:8px;"><div style="font-size:14px; font-weight:700;">' + b6Esc(partner.name || "Partner") + " — strong: " + b6Esc(partner.strong || "—") + " · weak: " + b6Esc(partner.weak || "—") + " · " + b6Esc(partner.hours || "") + " hrs</div>" +
        (match ? '<p style="font-size:13.5px; margin-top:5px;"><strong>Match score: ' + match.score + "%</strong></p>" + match.notes.map(function (n) { return '<p style="font-size:13px;">· ' + b6Esc(n) + "</p>"; }).join("") : '<p style="font-size:13px; margin-top:5px;">Save your own profile above to compute the match.</p>') + "</div>"
        : '<p style="font-size:13px; color:var(--text-muted); margin-top:10px;">Matching runs on exchanged profiles: the best partner is the one whose strongest subject is your weakest. Load a classmate&rsquo;s profile file and the fit is computed here.</p>') + "</div></div>";
    /* 87. Forum */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Discussion Forum</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;"><input id="bf6-thread-title" class="search-input" style="flex:1; min-width:220px; padding:8px 10px;" placeholder="Thread title — e.g. Why is nail-and-mail not enough under CPLR 308?">' +
      '<select id="bf6-thread-subj" class="bf4-select">' + subjOpts("") + '</select><button class="btn btn-primary btn-sm" onclick="bf6ThreadCreate()">Start thread</button></div>' +
      '<div style="display:flex; gap:8px; margin-top:8px;"><button class="btn btn-sm" onclick="bf6ForumExport()">Export forum to share</button><label class="btn btn-sm" style="cursor:pointer;">Import a shared forum<input type="file" accept=".json,application/json" style="display:none;" onchange="bf6ForumImport(this)"></label></div>' +
      (threads.length ? threads.map(function (t) {
        return '<div style="margin-top:14px; border-top:1px solid var(--border-color); padding-top:10px;"><div style="font-size:14.5px; font-weight:700;">' + b6Esc(t.title) + ' <span class="pill-badge gold">' + b6Esc(t.subject || "") + '</span></div>' +
          t.posts.map(function (p) { return '<div style="font-size:13.5px; padding:8px 11px; border:1px solid var(--border-color); border-radius:6px; margin-top:7px;">' + b6Esc(p.text) + ' <span style="color:var(--text-muted); font-size:11.5px;">· ' + new Date(p.ts).toLocaleDateString([], { month: "short", day: "numeric" }) + "</span></div>"; }).join("") +
          '<div style="display:flex; gap:6px; margin-top:8px;"><input id="bf6-reply-' + t.id + '" class="search-input" style="flex:1; padding:7px 9px;" placeholder="Reply…"><button class="btn btn-sm" onclick="bf6ThreadReply(\'' + t.id + '\')">Reply</button></div></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:10px;">No threads yet. Start one on the question that will not leave you alone — then export the forum and send it to your group.</p>') + "</div>";
    return html;
  }

  /* ==========================================================================
     RESOURCE STUDIO — 90–100
     ========================================================================== */
  var B6RS_SEL = null, B6RS_SECTION = "plainEnglish";
  var B6_SECTIONS = [["plainEnglish", "Plain English"], ["rulesExceptions", "Rules + Exceptions"], ["landmarkCases", "Landmark Cases"], ["workedApplications", "Worked Applications"]];
  window.bf6RsPick = function (val) { B6RS_SEL = val; var m = b6Main(); if (m) m.innerHTML = bf6RenderResources(); };
  window.bf6RsSection = function (k) { B6RS_SECTION = k; var m = b6Main(); if (m) m.innerHTML = bf6RenderResources(); };
  function b6RsCtx() {
    if (B6RS_SEL) { var p = B6RS_SEL.split(":"); var c = b6CtxByKey(p[0], parseInt(p[1], 10)); if (c) return c; }
    return b6Context() || b6CtxByKey("civpro", 0);
  }
  window.bf6RsToggle = function (store, key) {
    var list = b6Get(store, []);
    var i = list.indexOf(key);
    if (i === -1) list.push(key); else list.splice(i, 1);
    b6Set(store, list);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderResources();
  };
  window.bf6RsAnnotate = function (key) {
    var el = document.getElementById("bf6-rs-note"); if (!el) return;
    var all = b6Get("bf6-annotations", {});
    all[key] = { text: el.value, ts: Date.now() };
    if (!el.value.trim()) delete all[key];
    b6Set("bf6-annotations", all);
    b6Banner("Annotation saved.");
  };
  window.bf6RsRate = function (key, n) {
    var all = b6Get("bf6-res-ratings", {});
    all[key] = n; b6Set("bf6-res-ratings", all);
    var m = b6Main(); if (m) m.innerHTML = bf6RenderResources();
  };
  window.bf6RsQuiz = function () {
    var ctx = b6RsCtx(); if (!ctx) return;
    var set = b6ChapterPool(ctx.sid, ctx.idx, 5);
    if (set.length) bf6StartRun("Post-Reading Quiz — " + ctx.label, "Post-reading quiz", set, { timed: false, returnView: "resources6", subjectLabel: ctx.subjName });
  };
  window.bf6RsExport = function (offline) {
    var ctx = b6RsCtx(); if (!ctx) return;
    var r = ctx.ch.resources || {};
    var body = "<h1>" + b6Esc(ctx.label) + "</h1><p>" + b6Esc(ctx.ch.summary || "") + "</p>" +
      B6_SECTIONS.map(function (s) { return "<h2>" + s[1] + "</h2><p>" + b6Esc(r[s[0]] || "").replace(/\n/g, "<br>") + "</p>"; }).join("") +
      (ctx.ch.nyNote ? "<h2>New York Distinction</h2><p>" + b6Esc(ctx.ch.nyNote) + "</p>" : "") +
      (offline && ctx.ch.caseBrief ? "<h2>Case Brief — " + b6Esc(ctx.ch.caseBrief.title || "") + "</h2><p><strong>Holding:</strong> " + b6Esc(ctx.ch.caseBrief.holding || "") + "</p><p><strong>Rule:</strong> " + b6Esc(ctx.ch.caseBrief.ruleOfLaw || "") + "</p>" : "");
    b6Download("barforge-resources-" + ctx.key.replace(/:/g, "-") + (offline ? "-offline" : "") + ".html",
      '<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + b6Esc(ctx.label) + '</title></head><body style="font-family:Georgia,serif; padding:36px; color:#1c1917; line-height:1.65; max-width:760px; margin:0 auto;">' + body + "</body></html>");
  };
  window.bf6RsSearch = function () {
    var q = (document.getElementById("bf6-rs-q") || {}).value || "";
    var subjF = (document.getElementById("bf6-rs-subjf") || {}).value || "all";
    var box = document.getElementById("bf6-rs-results");
    if (!box) return;
    q = q.trim().toLowerCase();
    if (q.length < 3) { box.innerHTML = '<p style="font-size:13px; color:var(--text-muted);">Type at least 3 letters.</p>'; return; }
    var hits = b6Corpus().filter(function (c) { return (subjF === "all" || c.sid === subjF) && c.text.toLowerCase().indexOf(q) !== -1; });
    box.innerHTML = hits.length ? hits.slice(0, 15).map(function (c) {
      return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b6Esc(c.sname) + " · Ch. " + c.num + "</strong> — " + b6Esc(c.title) + '</span><button class="btn btn-sm" onclick="bf6RsPick(\'' + c.sid + ":" + c.idx + '\')">Open in Studio</button></div>';
    }).join("") : '<p style="font-size:13.5px;">Nothing in the Resources matches — try fewer letters.</p>';
  };
  function bf6RenderResources() {
    var ctx = b6RsCtx(); if (!ctx) return b6Head("RESOURCE STUDIO", "Resource Studio", "");
    var r = ctx.ch.resources || {};
    var sectionText = r[B6RS_SECTION] || "";
    var secKey = ctx.key + "|" + B6RS_SECTION;
    var bookmarks = b6Get("bf6-res-bookmarks", []);
    var readSecs = b6Get("bf6-res-read", []);
    var favRes = b6Get("bf6-favresources", []);
    var annotation = b6Get("bf6-annotations", {})[secKey];
    var rating = b6Get("bf6-res-ratings", {})[ctx.key] || 0;
    var readCount = B6_SECTIONS.filter(function (s) { return readSecs.indexOf(ctx.key + "|" + s[0]) !== -1; }).length;
    var html = b6Head("EVERYDAY EDGE · RESOURCES", "Resource Studio — annotate, bookmark, rate, export",
      "One lecture's Resources with your own layer on top: annotations and bookmarks per section, a difficulty rating, read-tracking, a quiz when you finish, cross-references to related lectures, and clean exports.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; justify-content:space-between;">' +
      '<select class="bf4-select" onchange="bf6RsPick(this.value)">' + (function () { var out = ""; try { SUBJECTS_DATA.forEach(function (s) { s.chapters.forEach(function (c, ci) { var v = s.id + ":" + ci; out += '<option value="' + v + '"' + (v === ctx.key ? " selected" : "") + ">" + b6Esc(s.name + " · Ch. " + c.num + " — " + c.title) + "</option>"; }); }); } catch (e) {} return out; })() + "</select>" +
      '<span style="display:flex; gap:6px; flex-wrap:wrap;"><span class="pill-badge gold">' + readCount + " / 4 sections read</span>" +
      '<button class="btn btn-sm' + (favRes.indexOf(ctx.key) !== -1 ? " btn-primary" : "") + '" onclick="bf6RsToggle(\'bf6-favresources\',\'' + ctx.key + '\')">' + (favRes.indexOf(ctx.key) !== -1 ? "★ Favorite resource" : "☆ Favorite") + "</button>" +
      '<span style="font-size:12.5px; align-self:center;">Difficulty:</span>' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="btn btn-sm bf5-star' + (rating >= n ? " on" : "") + '" onclick="bf6RsRate(\'' + ctx.key + "'," + n + ')">' + (rating >= n ? "★" : "☆") + "</button>"; }).join("") + "</span></div>" +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">' + B6_SECTIONS.map(function (s) {
        var k = ctx.key + "|" + s[0];
        return '<button class="btn btn-sm' + (B6RS_SECTION === s[0] ? " btn-primary" : "") + '" onclick="bf6RsSection(\'' + s[0] + '\')">' + s[1] + (readSecs.indexOf(k) !== -1 ? " ✓" : "") + (bookmarks.indexOf(k) !== -1 ? " · bookmarked" : "") + "</button>";
      }).join("") + "</div>" +
      '<div style="font-size:14px; line-height:1.75; white-space:pre-wrap; margin-top:14px;">' + b6Esc(sectionText || "This chapter's Resources live on its Resources tab.") + "</div>" +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:14px;">' +
      '<button class="btn btn-sm' + (bookmarks.indexOf(secKey) !== -1 ? " btn-primary" : "") + '" onclick="bf6RsToggle(\'bf6-res-bookmarks\',\'' + secKey + '\')">' + (bookmarks.indexOf(secKey) !== -1 ? "Bookmarked ✓" : "Bookmark this section") + "</button>" +
      '<button class="btn btn-sm' + (readSecs.indexOf(secKey) !== -1 ? " btn-primary" : "") + '" onclick="bf6RsToggle(\'bf6-res-read\',\'' + secKey + '\')">' + (readSecs.indexOf(secKey) !== -1 ? "Read ✓" : "Mark section as read") + "</button>" +
      '<button class="btn btn-sm" onclick="openSubject(\'' + ctx.sid + "'," + ctx.idx + ",'resources')\">Open on the Resources tab</button></div>" +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:14px;">Your annotation on this section<textarea id="bf6-rs-note" class="bf2-textarea" rows="3" placeholder="Your note, your example, your warning to yourself…">' + b6Esc(annotation ? annotation.text : "") + '</textarea></label>' +
      '<div style="display:flex; gap:8px; margin-top:8px; align-items:center;"><button class="btn btn-primary btn-sm" onclick="bf6RsAnnotate(\'' + secKey + '\')">Save annotation</button>' +
      (annotation ? '<span style="font-size:12px; color:var(--text-muted);">Last edited ' + new Date(annotation.ts).toLocaleDateString([], { month: "short", day: "numeric" }) + "</span>" : "") + "</div></div>";
    /* quiz + exports + cross-refs + versions + search */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">After Reading</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;"><button class="btn btn-primary" onclick="bf6RsQuiz()">Post-reading quiz — 5 questions</button>' +
      '<button class="btn" onclick="bf6RsExport(false)">Export Resources (print-ready)</button>' +
      '<button class="btn" onclick="bf6RsExport(true)">Download for offline</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">The offline file is one self-contained page — Resources, the NY distinction, and the case brief — that opens with no connection.</p>' +
      '<div class="serif-h3" style="margin-top:16px;">Search the Resources</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;"><input id="bf6-rs-q" class="search-input" style="flex:1; min-width:180px; padding:8px 10px;" placeholder="Search inside all Resources…" onkeydown="if(event.key===\'Enter\')bf6RsSearch()">' +
      '<select id="bf6-rs-subjf" class="bf4-select"><option value="all">All subjects</option>' + (function () { try { return SUBJECTS_DATA.map(function (s) { return '<option value="' + s.id + '">' + b6Esc(s.name) + "</option>"; }).join(""); } catch (e) { return ""; } })() + '</select>' +
      '<button class="btn btn-sm btn-primary" onclick="bf6RsSearch()">Search</button></div><div id="bf6-rs-results" style="margin-top:8px;"></div></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Cross-References</div>' +
      (function () {
        var words = ctx.ch.title.toLowerCase().split(/\W+/).filter(function (w) { return w.length > 6; });
        var rel = [];
        try {
          SUBJECTS_DATA.forEach(function (s) {
            s.chapters.forEach(function (c, ci) {
              if (s.id === ctx.sid && ci === ctx.idx) return;
              var t = c.title.toLowerCase();
              if (words.some(function (w) { return t.indexOf(w) !== -1; })) rel.push({ sid: s.id, idx: ci, label: s.name + " · Ch. " + c.num + " — " + c.title });
            });
          });
        } catch (e) {}
        var out = rel.slice(0, 6).map(function (x) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b6Esc(x.label) + '</span><button class="btn btn-sm" onclick="bf6RsPick(\'' + x.sid + ":" + x.idx + '\')">Open</button></div>'; }).join("");
        if (ctx.idx > 0) out += '<div class="bf-task-row"><span style="font-size:13.5px;">Previous chapter in ' + b6Esc(ctx.subjName) + '</span><button class="btn btn-sm" onclick="bf6RsPick(\'' + ctx.sid + ":" + (ctx.idx - 1) + '\')">Open</button></div>';
        if (ctx.subj && ctx.idx < ctx.subj.chapters.length - 1) out += '<div class="bf-task-row"><span style="font-size:13.5px;">Next chapter in ' + b6Esc(ctx.subjName) + '</span><button class="btn btn-sm" onclick="bf6RsPick(\'' + ctx.sid + ":" + (ctx.idx + 1) + '\')">Open</button></div>';
        return out || '<p style="font-size:13px; color:var(--text-muted); margin-top:4px;">No keyword relatives found for this chapter.</p>';
      })() +
      '<div class="serif-h3" style="margin-top:16px;">Version History</div>' +
      [["October 16, 2026", "Original Resources published with the case collection: Plain English, Rules + Exceptions, Landmark Cases, Worked Applications, and the NY distinction for every chapter."],
       ["November 13, 2026", "Deep Resources expansion — each subject's Resources rebuilt from its source books (outlines, Examples & Explanations, treatises, and statute supplements)."],
       ["November 13, 2026", "Depth doubled on order: more rules, exceptions, edge cases, cases, worked applications, NY distinctions, and doctrine interactions across every lecture."]]
      .map(function (v) { return '<div class="bf-task-row"><span style="font-size:13px;"><strong>' + v[0] + '</strong><br><span style="color:var(--text-secondary);">' + v[1] + "</span></span></div>"; }).join("") +
      (annotation ? '<div class="bf-task-row"><span style="font-size:13px;"><strong>Your layer</strong><br><span style="color:var(--text-secondary);">You annotated this section on ' + new Date(annotation.ts).toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" }) + ".</span></span></div>" : "") + "</div></div>";
    /* favorites + bookmarks lists */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Favorite Resources</div>' +
      (favRes.length ? favRes.map(function (k) { var p = k.split(":"); var c = b6CtxByKey(p[0], parseInt(p[1], 10)); if (!c) return ""; return '<div class="bf-task-row"><span style="font-size:13.5px;">★ ' + b6Esc(c.label) + '</span><button class="btn btn-sm" onclick="bf6RsPick(\'' + k + '\')">Open</button></div>'; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Star a lecture&rsquo;s Resources and it waits here.</p>') + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Bookmarked Sections</div>' +
      (bookmarks.length ? bookmarks.map(function (k) { var pp = k.split("|"); var p2 = pp[0].split(":"); var c = b6CtxByKey(p2[0], parseInt(p2[1], 10)); if (!c) return ""; var sn = (B6_SECTIONS.filter(function (s) { return s[0] === pp[1]; })[0] || [])[1] || pp[1]; return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b6Esc(c.label) + '<br><span style="color:var(--text-muted); font-size:12px;">' + b6Esc(sn) + '</span></span><button class="btn btn-sm" onclick="bf6RsPick(\'' + pp[0] + '\')">Open</button></div>'; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Bookmark a section above and it collects here.</p>') + "</div></div>";
    return html;
  }

  /* ==========================================================================
     BANNERS, INJECTIONS, NAVIGATION, INIT
     ========================================================================== */
  function b6Banner(msg) {
    try {
      var old = document.getElementById("bf6-banner"); if (old) old.remove();
      var div = document.createElement("div");
      div.id = "bf6-banner"; div.className = "bf6-banner"; div.setAttribute("role", "status");
      div.innerHTML = "<span>" + b6Esc(msg) + '</span><button class="btn btn-sm" onclick="document.getElementById(\'bf6-banner\').remove()">Dismiss</button>';
      document.body.appendChild(div);
      setTimeout(function () { var d = document.getElementById("bf6-banner"); if (d) d.remove(); }, 6000);
    } catch (e) {}
  }
  window.bf6Banner = b6Banner;
  /* 23. Weak-area notifications */
  var B6_WEAK_SHOWN = false;
  function bf6InjectWeakBanner() {
    try {
      if (B6_WEAK_SHOWN) return;
      if (b6Get("bf6-notifprefs", {}).weak === false) return;
      var seen = b6Get("bf6-weak-seen", []);
      var fresh = b6WeakTopics().filter(function (t) { return t.acc < 55 && seen.indexOf(t.key) === -1; });
      if (!fresh.length) return;
      var main = document.querySelector(".main-center"); if (!main) return;
      B6_WEAK_SHOWN = true;
      var div = document.createElement("div");
      div.className = "bf5-reminder-banner"; div.id = "bf6-weak-banner";
      div.innerHTML = "<span><strong>New weak area:</strong> " + b6Esc(fresh[0].sname) + " · " + b6Esc(fresh[0].label) + " is at " + fresh[0].acc + "% across " + fresh[0].attempts + " answers" + (fresh.length > 1 ? " (+" + (fresh.length - 1) + " more)" : "") + '.</span><span style="display:flex; gap:6px;"><button class="btn btn-sm btn-primary" onclick="openSubject(\'' + fresh[0].sid + "'," + (fresh[0].chIdx || 0) + ",'resources')\">Drill it</button><button class=\"btn btn-sm\" onclick=\"bf6DismissWeak()\">Dismiss</button></span>";
      var container = b6Main();
      if (container && container.parentNode === main) main.insertBefore(div, container);
      else main.appendChild(div);
    } catch (e) {}
  }
  window.bf6DismissWeak = function () {
    var seen = b6Get("bf6-weak-seen", []);
    b6WeakTopics().filter(function (t) { return t.acc < 55; }).forEach(function (t) { if (seen.indexOf(t.key) === -1) seen.push(t.key); });
    b6Set("bf6-weak-seen", seen);
    var b = document.getElementById("bf6-weak-banner"); if (b) b.remove();
  };
  /* Lecture panel injection: bookmarks/notes/favorite/complete on the Lectures tab */
  function bf6InjectLecturePanel() {
    try {
      if (STATE.deskView !== "subject" || STATE.workspaceTab !== "lectures") return;
      var main = b6Main();
      if (!main || document.getElementById("bf6-lecture-panel")) return;
      var ctx = b6Context(); if (!ctx) return;
      var marks = b6Get("bf6-vmarks", {})[ctx.key] || [];
      var favs = b6Get("bf6-favlectures", []);
      var done = b6Get("bf6-lecture-done", []);
      var panel = document.createElement("div");
      panel.id = "bf6-lecture-panel"; panel.className = "card";
      panel.style.cssText = "padding:15px; margin-top:4px;";
      panel.innerHTML = '<div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">BOOKMARKS &amp; VIDEO NOTES · THIS LECTURE</span>' +
        '<span style="display:flex; gap:6px;"><button class="btn btn-sm' + (favs.indexOf(ctx.key) !== -1 ? " btn-primary" : "") + '" onclick="bf6ToggleFavLecture(\'' + ctx.key + '\')">' + (favs.indexOf(ctx.key) !== -1 ? "★ Favorite" : "☆ Favorite") + "</button>" +
        '<button class="btn btn-sm' + (done.indexOf(ctx.key) !== -1 ? " btn-primary" : "") + '" onclick="bf6ToggleLectureDone(\'' + ctx.key + '\')">' + (done.indexOf(ctx.key) !== -1 ? "✓ Complete — badge earned" : "Mark complete") + "</button></span></div>" +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:flex-end;"><label style="font-size:12px; font-weight:600;">Time (min:sec)<input id="bf6-mark-time" class="search-input" style="display:block; width:105px; padding:7px 9px; margin-top:3px;" placeholder="4:35"></label>' +
        '<label style="font-size:12px; font-weight:600; flex:1; min-width:180px;">Note at this moment<input id="bf6-mark-note" class="search-input" style="display:block; padding:7px 9px; margin-top:3px;" placeholder="What happens here that you must not forget…"></label>' +
        '<button class="btn btn-sm btn-primary" onclick="bf6AddMark(\'' + ctx.key + '\',\'bookmark\')">Bookmark</button>' +
        '<button class="btn btn-sm" onclick="bf6AddMark(\'' + ctx.key + '\',\'note\')">Save note</button></div>' +
        (marks.length ? '<div style="margin-top:8px;">' + marks.map(function (mk) {
          return '<div class="bf-task-row"><span style="font-size:13px;"><span class="pill-badge' + (mk.kind === "note" ? " gold" : "") + '">' + b6FmtSecs(mk.secs) + "</span> " + b6Esc(mk.note || "(bookmark)") + '</span><span style="display:flex; gap:6px;"><button class="btn btn-sm" onclick="bf6Seek(' + mk.secs + ')">Jump</button><button class="btn btn-sm" onclick="bf6DelMark(\'' + ctx.key + "'," + mk.ts + ')">Delete</button></span></div>';
        }).join("") + "</div>" : "") +
        '<div class="bf6-sleep-status" style="font-size:12px; color:var(--text-muted); margin-top:8px;"></div>';
      main.appendChild(panel);
    } catch (e) {}
  }
  /* 79. Dashboard widget strip */
  function bf6InjectWidgets() {
    try {
      // Lerno declutter (2026): the front page carries only the readiness
      // hero, three stat cards, the Week/Month toggle, and the radar, so
      // the widget strip no longer lands on the Dashboard. The widgets
      // themselves still live in Access & Layout (bfGo6 'access6').
      var exStrip = document.getElementById("bf6-widget-strip"); if (exStrip) exStrip.remove();
      return;
      var main = b6Main();
      if (!main || document.getElementById("bf6-widget-strip")) return;
      var order = b6Get("bf6-widget-order", Object.keys(B6_WIDGETS));
      var hidden = b6Get("bf6-widget-hidden", []);
      var visible = order.filter(function (k) { return hidden.indexOf(k) === -1 && B6_WIDGETS[k]; });
      if (!visible.length) return;
      var strip = document.createElement("div");
      strip.id = "bf6-widget-strip";
      strip.innerHTML = '<div class="three-col-grid" style="margin:0 0 14px;">' + visible.map(b6WidgetHtml).join("") + "</div>";
      main.insertBefore(strip, main.firstChild);
    } catch (e) {}
  }
  /* 77. Screen-reader announcements */
  var B6_LAST_VIEW = "";
  function bf6Announce() {
    try {
      var live = document.getElementById("bf6-live");
      if (!live) {
        live = document.createElement("div");
        live.id = "bf6-live"; live.className = "bf6-sr-only";
        live.setAttribute("aria-live", "polite"); live.setAttribute("role", "status");
        document.body.appendChild(live);
      }
      var label = STATE.deskView;
      if (BF6_VIEWS[label]) label = document.querySelector("#desk6-" + label + " span") ? document.querySelector("#desk6-" + label + " span").textContent : label;
      else if (label === "subject") { var c = b6Context(); label = c ? c.label : "Lecture"; }
      if (label !== B6_LAST_VIEW) { B6_LAST_VIEW = label; live.textContent = "Now viewing: " + label; }
    } catch (e) {}
  }
  /* 81/82. Recently viewed + continue tracking */
  (function b6WrapOpenSubject() {
    var orig = window.openSubject;
    if (typeof orig !== "function") return;
    window.openSubject = function (sid, idx, tab) {
      orig.apply(null, arguments);
      try {
        idx = idx || 0; tab = tab || "lectures";
        b6Set("bf6-lastpos", { sid: sid, idx: idx, tab: tab, ts: Date.now() });
        var recent = b6Get("bf6-recent", []).filter(function (r) { return !(r.sid === sid && r.idx === idx); });
        recent.unshift({ sid: sid, idx: idx, ts: Date.now() });
        b6Set("bf6-recent", recent.slice(0, 12));
      } catch (e) {}
    };
  })();
  /* 78. Keyboard shortcuts */
  document.addEventListener("keydown", function (ev) {
    try {
      if (!ev.altKey) return;
      var tag = (ev.target && ev.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      var map = { "1": "today6", "2": "testlab6", "3": "lectool6", "4": "cases6", "5": "writing6", "6": "reports6", "7": "resources6" };
      if (map[ev.key]) { ev.preventDefault(); bfGo6(map[ev.key]); }
      else if (ev.key === "0") { ev.preventDefault(); switchDeskView("dashboard"); }
      else if (ev.key === "/") { ev.preventDefault(); var s = document.getElementById("global-search-input"); if (s) { s.focus(); s.scrollIntoView({ block: "center" }); } }
    } catch (e) {}
  });
  /* ---------------- view registry + navigation ---------------- */
  var BF6_VIEWS = { today6: 1, testlab6: 1, lectool6: 1, cases6: 1, writing6: 1, reference6: 1, reports6: 1, access6: 1, community6: 1, resources6: 1 };
  window.BF6_VIEWS = BF6_VIEWS;
  window.bfGo6 = function (view) {
    B6RUN = null;
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  function bf6RenderView(view) {
    if (view === "today6") return bf6RenderToday();
    if (view === "testlab6") return bf6RenderTestLab();
    if (view === "lectool6") return bf6RenderLecTool();
    if (view === "cases6") return bf6RenderCases();
    if (view === "writing6") return bf6RenderWriting();
    if (view === "reference6") return bf6RenderReference();
    if (view === "reports6") return bf6RenderReports();
    if (view === "access6") return bf6RenderAccess();
    if (view === "community6") return bf6RenderCommunity();
    if (view === "resources6") return bf6RenderResources();
    return "";
  }
  function bf6UpdateNav() {
    Object.keys(BF6_VIEWS).forEach(function (v) {
      var el = document.getElementById("desk6-" + v);
      if (el) el.classList.toggle("active", STATE.deskView === v);
    });
  }
  var __b6OrigRenderAll = renderAll;
  renderAll = function () {
    __b6OrigRenderAll();
    if (BF6_VIEWS[STATE.deskView]) {
      var main = b6Main();
      if (main) main.innerHTML = bf6RenderView(STATE.deskView);
    }
    bf6UpdateNav();
    bf6InjectLecturePanel();
    bf6InjectWidgets();
    bf6InjectWeakBanner();
    bf6Announce();
  };
  function bf6Init() {
    b6ApplyPrefs();
    bf6Announce();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bf6Init);
  else bf6Init();
})();
