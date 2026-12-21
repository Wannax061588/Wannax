/* ============================================================================
   BarForge Smart Study features — integrated add-on layer.
   Loads last and wraps the app's global hooks; it changes no existing
   content, questions, briefs, lectures, videos, or resources.

   1. Spaced repetition (SM-2) for the flashcard deck
   2. Weak-area tracking (per doctrine/chapter accuracy from scored answers)
   3. Full 9-hour mock exam day — in simulator.js (timed breaks)
   4. New York law module (aggregates every NY distinction already in the app)
   5. Offline mode — service worker (assets/sw.js) + cache priming + test
   6. Audio listen mode for the Resources tab (reads the chapter aloud)
   7. Adaptive daily study plan (countdown to the July 2028 exam)
   8. Full-text search across resources, briefs, questions, and flashcards
   9. Missed-question review (every missed question, grouped, rule restated)
   10. Performance-task side-by-side scoring — in simulator.js
   ========================================================================== */
(function () {
  "use strict";

  // ---------- small helpers ----------
  function bfEsc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
  }
  function bfGet(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function bfSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function bfMain() { return document.getElementById("main-center-container"); }
  function bfSubjectName(sid) {
    var s = SUBJECTS_DATA.find(function (x) { return x.id === sid; });
    return s ? s.name : sid;
  }

  var EXAM_TARGET = new Date(2028, 6, 25); // July 2028 NextGen exam window
  function bfDaysLeft() {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.ceil((EXAM_TARGET - today) / 86400000));
  }

  /* ==========================================================================
     ANSWER TRACKING — wraps scoreQuestion once, at the moment a question is
     first checked. Feeds weak-area stats (2) and missed-question review (9).
     ========================================================================== */
  var STATS_KEY = "barforge-qstats-v1";
  var MISSED_KEY = "barforge-missed-v1";
  var BF_STATS = bfGet(STATS_KEY, {});
  var BF_MISSED = bfGet(MISSED_KEY, []);

  function bfDoctrineLabel(q, ch) {
    var parts = String(q.badge || "").split("·").map(function (p) { return p.trim(); }).filter(Boolean);
    var last = parts.length ? parts[parts.length - 1] : "";
    if (last && !/^Cumulative/i.test(last) && !/^Bar Exam Question$/i.test(last) && last.length > 3) return last;
    return ch.title;
  }
  function bfExtractRule(explanation) {
    var e = String(explanation || "").replace(/^Correct:\s*\(?[A-F]\)?[.)]?\s*/, "");
    var cut = e.indexOf(" Applied here:");
    if (cut > 40) e = e.slice(0, cut);
    cut = e.indexOf(" Why the other choices");
    if (cut > 40) e = e.slice(0, cut);
    cut = e.indexOf(" Why each other");
    if (cut > 40) e = e.slice(0, cut);
    e = e.replace(/\s+/g, " ").trim();
    return e.length > 420 ? e.slice(0, 420).trim() + "…" : e;
  }

  var __bfOrigScore = window.scoreQuestion;
  window.scoreQuestion = function (qId) {
    var wasChecked = Boolean(STATE.checkedQuestions[qId]);
    __bfOrigScore(qId);
    if (wasChecked || !STATE.checkedQuestions[qId]) return;
    try {
      var subj = getCurrentSubject();
      var ch = getCurrentChapter();
      var bank = getLectureQuestionBank(subj.id, ch.num, ch.title);
      var q = bank.find(function (item) { return item.id === qId; });
      if (!q) return;
      var sel = (STATE.selectedOptions[qId] || []).slice().sort().join(",");
      var corr = q.correctIndices.slice().sort().join(",");
      var correct = sel === corr;
      var label = bfDoctrineLabel(q, ch);
      var key = subj.id + ":" + ch.num + ":" + label;
      var st = BF_STATS[key] || { sid: subj.id, sname: subj.name, chNum: ch.num, chIdx: STATE.currentChapterIndex, label: label, attempts: 0, wrong: 0, last: 0 };
      st.attempts++;
      if (!correct) st.wrong++;
      st.last = Date.now();
      st.chIdx = STATE.currentChapterIndex;
      BF_STATS[key] = st;
      bfSet(STATS_KEY, BF_STATS);
      if (!correct) {
        BF_MISSED = BF_MISSED.filter(function (m) { return m.qid !== qId; });
        BF_MISSED.unshift({
          uid: qId + "|" + Date.now(),
          qid: qId,
          sid: subj.id, sname: subj.name, chNum: ch.num, chTitle: ch.title,
          label: label,
          stem: q.stem, options: q.options.slice(), correct: q.correctIndices.slice(),
          picked: (STATE.selectedOptions[qId] || []).slice(),
          explanation: q.explanation, rule: bfExtractRule(q.explanation),
          ts: Date.now()
        });
        if (BF_MISSED.length > 400) BF_MISSED.length = 400;
        bfSet(MISSED_KEY, BF_MISSED);
      } else {
        // A question once missed and now answered correctly on first check in
        // a fresh set stays in the review list until the student removes it —
        // no silent changes to their list.
      }
      bfUpdateBadges();
    } catch (e) {}
  };

  function bfWeakTopics() {
    return Object.keys(BF_STATS).map(function (k) {
      var s = BF_STATS[k];
      return { key: k, sid: s.sid, sname: s.sname, chNum: s.chNum, chIdx: s.chIdx, label: s.label, attempts: s.attempts, wrong: s.wrong, acc: s.attempts ? Math.round(((s.attempts - s.wrong) / s.attempts) * 100) : 100 };
    }).filter(function (t) { return t.attempts > 0; })
      .sort(function (a, b) { return (a.acc - b.acc) || (b.wrong - a.wrong) || (b.attempts - a.attempts); });
  }

  /* ==========================================================================
     1. SPACED REPETITION — SM-2 scheduling over the flashcard deck.
     The deck (CORE_FLASHCARDS) is shared; each card carries an ease factor,
     an interval, and a due time. Grading advances to the next due card.
     ========================================================================== */
  var SR_KEY = "barforge-sr-v1";
  var BF_SR = bfGet(SR_KEY, {});
  var BF_SR_NAV = false; // one-shot: jump to queue head on next flashcards render

  function bfSrEntry(i) { return BF_SR["fc" + i] || null; }
  function bfSrQueue() {
    var now = Date.now();
    var due = [], fresh = [];
    for (var i = 0; i < CORE_FLASHCARDS.length; i++) {
      var e = bfSrEntry(i);
      if (!e) fresh.push(i);
      else if (e.due && e.due <= now) due.push(i);
    }
    due.sort(function (a, b) { return (bfSrEntry(a).due || 0) - (bfSrEntry(b).due || 0); });
    return due.concat(fresh);
  }
  function bfSrCounts() {
    var now = Date.now(), due = 0, learned = 0;
    for (var i = 0; i < CORE_FLASHCARDS.length; i++) {
      var e = bfSrEntry(i);
      if (e && e.rep > 0) learned++;
      if (e && e.due && e.due <= now) due++;
    }
    return { due: due, fresh: CORE_FLASHCARDS.length - Object.keys(BF_SR).length, learned: learned, total: CORE_FLASHCARDS.length };
  }
  function bfSrApply(entry, q) {
    // Classic SM-2 update. q: Again=1, Hard=3, Good=4, Easy=5.
    var e = entry ? { ef: entry.ef, rep: entry.rep, int: entry.int, due: entry.due, lapses: entry.lapses || 0 }
                   : { ef: 2.5, rep: 0, int: 0, due: 0, lapses: 0 };
    e.ef = Math.max(1.3, e.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    if (q < 3) {
      e.rep = 0; e.int = 0; e.lapses++;
      e.due = Date.now() + 10 * 60 * 1000; // relearn in 10 minutes
    } else {
      if (e.rep === 0) e.int = 1;
      else if (e.rep === 1) e.int = 6;
      else e.int = Math.max(1, Math.round(e.int * e.ef));
      e.rep++;
      e.due = Date.now() + e.int * 86400000;
    }
    return e;
  }
  function bfSrPreview(entry, q) {
    var e = bfSrApply(entry, q);
    if (q < 3) return "10 min";
    return e.int === 1 ? "1 day" : e.int + " days";
  }
  function bfSrStatusText(i) {
    var e = bfSrEntry(i);
    if (!e) return "New card — not yet scheduled";
    if (e.due && e.due <= Date.now()) return "Due now · interval " + (e.int || 0) + "d · ease " + e.ef.toFixed(2) + (e.lapses ? " · " + e.lapses + " lapse" + (e.lapses > 1 ? "s" : "") : "");
    if (e.due) {
      var days = Math.ceil((e.due - Date.now()) / 86400000);
      return "Scheduled · due in " + days + (days === 1 ? " day" : " days") + " · ease " + e.ef.toFixed(2);
    }
    return "Learning · ease " + e.ef.toFixed(2);
  }

  window.bfGradeCard = function (grade) {
    if (!STATE.cardFlipped) { STATE.cardFlipped = true; renderAll(); return; }
    var idx = STATE.currentCardIdx % CORE_FLASHCARDS.length;
    var q = grade === "again" ? 1 : grade === "hard" ? 3 : grade === "easy" ? 5 : 4;
    BF_SR["fc" + idx] = bfSrApply(bfSrEntry(idx), q);
    bfSet(SR_KEY, BF_SR);
    recordStudyActivity();
    var queue = bfSrQueue();
    if (queue.length) {
      STATE.currentCardIdx = queue[0];
      STATE.cardFlipped = false;
    }
    renderAll();
  };
  window.bfStartDue = function () {
    var queue = bfSrQueue();
    if (queue.length) { STATE.currentCardIdx = queue[0]; STATE.cardFlipped = false; }
    BF_SR_NAV = true;
    renderAll();
  };

  var __bfOrigRenderFlash = window.renderTab5Flashcards;
  window.renderTab5Flashcards = function (subj, ch) {
    if (BF_SR_NAV) {
      BF_SR_NAV = false;
      var queue0 = bfSrQueue();
      if (queue0.length) { STATE.currentCardIdx = queue0[0]; STATE.cardFlipped = false; }
    }
    var html = __bfOrigRenderFlash(subj, ch);
    var idx = STATE.currentCardIdx % CORE_FLASHCARDS.length;
    var entry = bfSrEntry(idx);
    var counts = bfSrCounts();
    // Mark due cards in the quick-jump grid.
    html = html.replace(/class="card-num-btn( active)?" onclick="jumpFlashcard\((\d+)\)"/g, function (m, act, n) {
      var ci = parseInt(n, 10) % CORE_FLASHCARDS.length;
      var e = bfSrEntry(ci);
      var isDue = e && e.due && e.due <= Date.now();
      return 'class="card-num-btn' + (act || "") + (isDue ? " due" : "") + '" onclick="jumpFlashcard(' + n + ')"';
    });
    var gradeBar =
      '<div class="bf-grade-bar" role="group" aria-label="Spaced repetition grading">' +
        '<div style="flex:1 1 100%; font-size:12px; color:var(--text-secondary);">' +
          '<strong>Spaced repetition (SM-2):</strong> ' + bfEsc(bfSrStatusText(idx)) +
          ' · <strong>' + counts.due + '</strong> due now · <strong>' + counts.fresh + '</strong> new · deck of ' + counts.total +
          (counts.due || counts.fresh ? ' · <a href="#" onclick="bfStartDue(); return false;" style="color:var(--accent-burgundy); font-weight:600;">Study due cards →</a>' : ' · all caught up') +
        '</div>' +
        '<button class="btn bf-grade-btn again" onclick="bfGradeCard(\'again\')">Again<small>' + bfSrPreview(entry, 1) + '</small></button>' +
        '<button class="btn bf-grade-btn" onclick="bfGradeCard(\'hard\')">Hard<small>' + bfSrPreview(entry, 3) + '</small></button>' +
        '<button class="btn bf-grade-btn" onclick="bfGradeCard(\'good\')">Good<small>' + bfSrPreview(entry, 4) + '</small></button>' +
        '<button class="btn bf-grade-btn easy" onclick="bfGradeCard(\'easy\')">Easy<small>' + bfSrPreview(entry, 5) + '</small></button>' +
        '<div style="flex:1 1 100%; font-size:11.5px; color:var(--text-muted);">Flip the card, then grade how well you knew it — the deck re-schedules each card to return right before you would forget it. Cards outlined in burgundy in the grid below are due.</div>' +
      '</div>';
    var marker = '<div class="chapter-nav-strip">';
    var pos = html.indexOf(marker);
    if (pos >= 0) html = html.slice(0, pos) + gradeBar + html.slice(pos);
    else html = gradeBar + html;
    return html;
  };

  /* ==========================================================================
     6. AUDIO LISTEN MODE — reads the open chapter's Resources aloud,
     section by section, so a lecture can be reviewed while driving/walking.
     ========================================================================== */
  var BF_AUDIO = { ctxKey: "", chunks: [], idx: 0, state: "idle", rate: 1, session: 0 };
  function bfAudioCtxKey() {
    var subj = getCurrentSubject(), ch = getCurrentChapter();
    return subj.id + ":" + ch.num;
  }
  function bfSplitSentences(text) {
    var clean = String(text || "").replace(/•/g, ". ").replace(/\s+/g, " ").trim();
    var raw = clean.match(/[^.!?]+[.!?]+["']?\s*|[^.!?]+$/g) || [];
    var chunks = [], cur = "";
    raw.forEach(function (s) {
      s = s.trim();
      if (!s) return;
      if ((cur + " " + s).length > 200 && cur) { chunks.push(cur); cur = s; }
      else cur = cur ? cur + " " + s : s;
    });
    if (cur) chunks.push(cur);
    return chunks;
  }
  function bfAudioBuild() {
    var ch = getCurrentChapter();
    var r = ch.resources || {};
    var sections = [
      ["Plain English", r.plainEnglish],
      ["Rules and Exceptions", r.rulesExceptions],
      ["Landmark Cases", r.landmarkCases],
      ["Worked Applications", r.workedApplications],
      ["New York Distinction", ch.nyNote]
    ];
    var chunks = [];
    sections.forEach(function (sec) {
      if (!sec[1]) return;
      var parts = bfSplitSentences(sec[1]);
      parts.forEach(function (p, i) {
        chunks.push({ section: sec[0], part: i + 1, parts: parts.length, text: (i === 0 ? sec[0] + ". " : "") + p });
      });
    });
    BF_AUDIO.chunks = chunks;
    BF_AUDIO.idx = 0;
    BF_AUDIO.ctxKey = bfAudioCtxKey();
  }
  function bfAudioUi() {
    var btn = document.getElementById("bf-audio-toggle");
    var status = document.getElementById("bf-audio-status");
    var prog = document.getElementById("bf-audio-prog");
    if (btn) btn.textContent = BF_AUDIO.state === "playing" ? "❚❚ Pause" : (BF_AUDIO.state === "paused" ? "▶ Resume listening" : "▶ Listen to this lecture");
    if (status) {
      if (!BF_AUDIO.chunks.length) status.textContent = "Nothing to read for this chapter yet.";
      else if (BF_AUDIO.state === "idle") status.textContent = BF_AUDIO.chunks.length + " passages · about " + Math.max(1, Math.round(BF_AUDIO.chunks.reduce(function (a, c) { return a + c.text.length; }, 0) / 850)) + " min at normal speed";
      else {
        var c = BF_AUDIO.chunks[Math.min(BF_AUDIO.idx, BF_AUDIO.chunks.length - 1)];
        status.textContent = (BF_AUDIO.state === "paused" ? "Paused · " : "Now reading · ") + c.section + " · passage " + (BF_AUDIO.idx + 1) + " of " + BF_AUDIO.chunks.length;
      }
    }
    if (prog) prog.style.width = BF_AUDIO.chunks.length ? Math.round((BF_AUDIO.idx / BF_AUDIO.chunks.length) * 100) + "%" : "0%";
  }
  function bfSpeakCurrent() {
    var A = BF_AUDIO;
    if (A.idx >= A.chunks.length) { A.state = "idle"; A.idx = 0; bfAudioUi(); return; }
    var u = new SpeechSynthesisUtterance(A.chunks[A.idx].text);
    u.rate = A.rate;
    try {
      var voices = speechSynthesis.getVoices() || [];
      var v = voices.filter(function (x) { return x.lang && x.lang.indexOf("en") === 0; })[0];
      if (v) u.voice = v;
    } catch (e) {}
    var ses = A.session;
    u.onend = function () { if (ses !== BF_AUDIO.session) return; BF_AUDIO.idx++; bfSpeakCurrent(); };
    u.onerror = function () { if (ses !== BF_AUDIO.session) return; BF_AUDIO.state = "idle"; bfAudioUi(); };
    speechSynthesis.speak(u);
    bfAudioUi();
  }
  function bfAudioStop() {
    if (!("speechSynthesis" in window)) return;
    BF_AUDIO.session++;
    BF_AUDIO.state = "idle";
    BF_AUDIO.idx = 0;
    try { speechSynthesis.cancel(); } catch (e) {}
  }
  window.bfAudioToggle = function () {
    if (!("speechSynthesis" in window)) return;
    if (BF_AUDIO.ctxKey !== bfAudioCtxKey() || !BF_AUDIO.chunks.length) { bfAudioStop(); bfAudioBuild(); }
    if (BF_AUDIO.state === "playing") {
      speechSynthesis.pause();
      BF_AUDIO.state = "paused";
      bfAudioUi();
    } else if (BF_AUDIO.state === "paused") {
      BF_AUDIO.state = "playing";
      speechSynthesis.resume();
      bfAudioUi();
    } else {
      BF_AUDIO.session++;
      BF_AUDIO.state = "playing";
      bfSpeakCurrent();
    }
  };
  window.bfAudioStopBtn = function () { bfAudioStop(); bfAudioUi(); };
  window.bfAudioRate = function (val) {
    BF_AUDIO.rate = parseFloat(val) || 1;
    if (BF_AUDIO.state === "playing" || BF_AUDIO.state === "paused") {
      var idx = BF_AUDIO.idx;
      BF_AUDIO.session++;
      try { speechSynthesis.cancel(); } catch (e) {}
      BF_AUDIO.idx = idx;
      BF_AUDIO.state = "playing";
      bfSpeakCurrent();
    }
  };

  var __bfOrigRenderRes = window.renderTab2Resources;
  window.renderTab2Resources = function (subj, ch) {
    var html = __bfOrigRenderRes(subj, ch);
    if (!ch.hasOwnResources) return html;
    var supported = "speechSynthesis" in window;
    var bar =
      '<div class="bf-audio-bar">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
          '<span class="eyebrow">LISTEN MODE · AUDIO VERSION OF THIS LECTURE\'S RESOURCES</span>' +
          '<span class="pill-badge gold">Hands-free review</span>' +
        '</div>' +
        (supported ?
          '<div class="bf-audio-controls">' +
            '<button class="btn btn-primary" id="bf-audio-toggle" onclick="bfAudioToggle()">▶ Listen to this lecture</button>' +
            '<button class="btn" onclick="bfAudioStopBtn()">Stop</button>' +
            '<label style="font-size:12px; color:var(--text-secondary);">Speed ' +
              '<select onchange="bfAudioRate(this.value)" style="margin-left:4px;">' +
                [0.9, 1, 1.1, 1.25, 1.5].map(function (r) { return '<option value="' + r + '"' + (BF_AUDIO.rate === r ? " selected" : "") + '>' + r + '×</option>'; }).join("") +
              '</select></label>' +
            '<span id="bf-audio-status" style="font-size:12.5px; color:var(--text-secondary);"></span>' +
          '</div>' +
          '<div class="bf-audio-progress"><div id="bf-audio-prog" style="width:0%;"></div></div>'
        : '<div style="font-size:13px; color:var(--text-secondary);">This browser does not offer speech playback, so listen mode is unavailable here.</div>') +
      '</div>';
    return bar + html;
  };

  /* ==========================================================================
     8. FULL-TEXT SEARCH — the index gains the full case-brief collection,
     every flashcard, every test question, chapter notes, and worked
     applications, on top of the existing subject/chapter/rule entries.
     ========================================================================== */
  var BF_SUBJ_ALIAS = { "civil procedure": "civpro", "contracts": "contracts", "torts": "torts", "constitutional law": "conlaw", "criminal law": "crim", "criminal law & procedure": "crim", "evidence": "evidence", "real property": "property", "business associations": "busassoc", "family law": "family" };
  var BF_SEARCH_EXTENDED = false;
  var BF_Q_INDEX = null;

  var __bfOrigBuildIndex = window.buildSearchIndex;
  window.buildSearchIndex = function () {
    var idx = __bfOrigBuildIndex();
    if (BF_SEARCH_EXTENDED) return idx;
    BF_SEARCH_EXTENDED = true;
    try {
      // Case briefs (the full assigned collection, all subjects).
      (window.CASE_BRIEFS || []).forEach(function (b) {
        var sid = BF_SUBJ_ALIAS[String(b.subject || "").toLowerCase()] || "civpro";
        var cite = String(b.cite || "").split("|")[0].trim();
        idx.push({
          type: "Brief", rank: 2,
          label: b.name + (cite ? ", " + cite : ""),
          sub: (b.subject || "") + " · 8-Part Case Brief",
          sid: sid, chIdx: 0, tab: "cases",
          hay: (b.name + " " + (b.cite || "") + " " + (b.rule || "") + " " + (b.issue || "") + " " + (b.facts || "") + " " + (b.holding || "")).toLowerCase(),
          text: (b.rule || b.holding || "")
        });
      });
      // Flashcards (the whole deck, questions and answers).
      CORE_FLASHCARDS.forEach(function (c) {
        idx.push({
          type: "Flashcard", rank: 3,
          label: c.q,
          sub: "Flashcard · Active-recall deck",
          sid: "civpro", chIdx: 0, tab: "flashcards",
          hay: (c.q + " " + c.a).toLowerCase(), text: c.a
        });
      });
      // Chapter NY notes, exam notes, and worked applications (not in the base index).
      SUBJECTS_DATA.forEach(function (s) {
        s.chapters.forEach(function (c, ci) {
          var chNum = c.num || (ci + 1);
          if (c.nyNote) {
            idx.push({
              type: "NY Rule", rank: 3,
              label: c.title,
              sub: "NY distinction · " + s.name + " · Chapter " + chNum,
              sid: s.id, chIdx: ci, tab: "resources",
              hay: c.nyNote.toLowerCase(), text: c.nyNote
            });
          }
          if (c.resources && c.resources.workedApplications) {
            idx.push({
              type: "Rule", rank: 3,
              label: c.title,
              sub: "Worked application · " + s.name + " · Chapter " + chNum,
              sid: s.id, chIdx: ci, tab: "resources",
              hay: c.resources.workedApplications.toLowerCase(), text: c.resources.workedApplications
            });
          }
        });
      });
    } catch (e) {}
    return idx;
  };

  function bfBuildQuestionIndex() {
    if (BF_Q_INDEX) return BF_Q_INDEX;
    var out = [];
    var seen = {};
    try {
      SUBJECTS_DATA.forEach(function (s) {
        s.chapters.forEach(function (c, ci) {
          var chNum = c.num || (ci + 1);
          var bank = [];
          try { bank = getLectureQuestionBank(s.id, chNum, c.title) || []; } catch (e) { bank = []; }
          bank.forEach(function (q) {
            var key = String(q.stem || "").replace(/^\d+\.\s*/, "").slice(0, 140);
            if (!key || seen[key]) return;
            seen[key] = 1;
            var parts = String(q.badge || "").split("·").map(function (p) { return p.trim(); });
            var doctrine = parts.length > 1 ? parts[parts.length - 1] : "";
            out.push({
              type: "Question", rank: 4,
              label: String(q.stem || "").replace(/^\d+\.\s*/, "").slice(0, 110) + "…",
              sub: s.name + " · Chapter " + chNum + " · Test question" + (doctrine && !/^Cumulative/i.test(doctrine) ? " · " + doctrine : ""),
              sid: s.id, chIdx: ci, tab: "tests",
              hay: (q.stem + " " + doctrine).toLowerCase(), text: q.stem
            });
          });
        });
      });
    } catch (e) {}
    BF_Q_INDEX = out;
    return out;
  }

  window.handleSearchInput = function () {
    var input = document.getElementById("global-search-input");
    var panel = document.getElementById("global-search-results");
    if (!input || !panel) return;
    var query = input.value.trim().toLowerCase();
    if (query.length < 2) {
      SEARCH_RESULTS = [];
      panel.style.display = "none";
      panel.innerHTML = "";
      return;
    }
    var pool = buildSearchIndex().slice();
    if (query.length >= 3) pool = pool.concat(bfBuildQuestionIndex());
    var words = query.split(/\s+/).filter(Boolean);
    var matches = pool.filter(function (item) { return words.every(function (w) { return item.hay.indexOf(w) !== -1; }); })
      .sort(function (a, b) { return a.rank - b.rank; });
    // Cap each type so full-text hits (questions, briefs) actually surface
    // alongside subjects, chapters, and rules instead of being crowded out.
    var perType = {}, picked = [];
    matches.forEach(function (item) {
      perType[item.type] = (perType[item.type] || 0) + 1;
      if (perType[item.type] <= 6 && picked.length < 16) picked.push(item);
    });
    SEARCH_RESULTS = picked;
    if (SEARCH_RESULTS.length === 0) {
      panel.innerHTML = '<div class="search-empty">No matches for &ldquo;' + bfEsc(input.value.trim()) + '&rdquo; — try a subject, chapter, case name, rule, or a word from a question.</div>';
    } else {
      panel.innerHTML = SEARCH_RESULTS.map(function (r, i) {
        var snippet = searchSnippet(r.text, query);
        var go = (r.type === "Feature" && r.featureId) ? "bfIaOpen('" + String(r.featureId).replace(/'/g, "") + "')" : "openSearchResult(" + i + ")";
        return '<button class="search-result-row" onmousedown="' + go + '">' +
          '<span class="pill-badge ' + (r.type === "Case" || r.type === "Brief" ? "burgundy" : (r.type === "Rule" || r.type === "NY Rule" ? "gold" : "")) + '" style="flex-shrink:0; margin-top:1px;">' + bfEsc(r.type) + '</span>' +
          '<span style="flex:1; min-width:0;">' +
            '<span class="search-result-label">' + bfEsc(r.label) + '</span>' +
            '<span class="search-result-sub">' + bfEsc(r.sub) + '</span>' +
            (snippet ? '<span class="search-result-snippet">' + bfEsc(snippet) + '</span>' : '') +
          '</span></button>';
      }).join("");
    }
    panel.style.display = "block";
  };

  /* ==========================================================================
     7. ADAPTIVE DAILY STUDY PLAN — countdown to July 2028; the day's tasks
     are rebuilt from due flashcards, missed questions, weakest topics,
     unfinished chapters, and the pace needed to finish the case collection.
     ========================================================================== */
  function bfPlanTasks() {
    var tasks = [];
    var sr = bfSrCounts();
    if (sr.due + sr.fresh > 0) {
      tasks.push({
        title: "Flashcards: " + sr.due + " due" + (sr.fresh ? " + " + sr.fresh + " new" : "") + " (spaced repetition)",
        desc: "Cards are scheduled to return right before you forget them — clearing the due queue daily is what makes the scheduling work.",
        btn: "Review cards →", act: "bfPlanCards()"
      });
    }
    if (BF_MISSED.length) {
      tasks.push({
        title: "Drill your " + BF_MISSED.length + " missed question" + (BF_MISSED.length === 1 ? "" : "s"),
        desc: "Every question you have missed, grouped by doctrine with the rule restated.",
        btn: "Open missed-question review →", act: "bfGo('missed')"
      });
    }
    var weak = bfWeakTopics().filter(function (t) { return t.wrong > 0; });
    if (weak.length) {
      var w = weak[0];
      tasks.push({
        title: "Weakest topic: " + w.label + " (" + w.sname + ")",
        desc: "You are at " + w.acc + "% here (" + w.wrong + " missed of " + w.attempts + " answered). Re-test the chapter to move it.",
        btn: "Practice this chapter →", act: "openSubject('" + w.sid + "', " + w.chIdx + ", 'tests')"
      });
    }
    // Next unfinished chapter (first chapter whose assigned case is not complete).
    var nextCh = null;
    for (var si = 0; si < SUBJECTS_DATA.length && !nextCh; si++) {
      var s = SUBJECTS_DATA[si];
      for (var ci = 0; ci < s.chapters.length; ci++) {
        var cnum = s.chapters[ci].num || (ci + 1);
        if (!STATE.completedCases.has(s.id + ":" + cnum)) { nextCh = { s: s, ci: ci, c: s.chapters[ci], num: cnum }; break; }
      }
    }
    if (nextCh) {
      tasks.push({
        title: "New material: " + nextCh.s.name + " Ch. " + nextCh.num + " — " + nextCh.c.title,
        desc: "Watch the lecture, read the 4-part Resources, and brief the assigned case.",
        btn: "Open chapter →", act: "openSubject('" + nextCh.s.id + "', " + nextCh.ci + ", 'lectures')"
      });
    }
    var done = STATE.completedCases.size;
    var remaining = bfCaseTotals().total - done;
    var days = bfDaysLeft();
    if (remaining > 0 && days > 0) {
      tasks.push({
        title: "Case pace: about " + Math.max(1, Math.ceil(remaining / days)) + " case" + (Math.ceil(remaining / days) === 1 ? "" : "s") + " per day",
        desc: done + " of " + bfCaseTotals().total + " assigned cases complete · " + remaining + " to go in " + days + " days. Mark each case complete on its Cases tab as you brief it.",
        btn: "All assigned cases →", act: "switchDeskView('allcases')"
      });
    }
    tasks.push({
      title: "One timed session a week",
      desc: "A full 3-hour simulator session (or the 9-hour Mock Exam Day) builds the stamina the July 2028 exam demands.",
      btn: "Open the simulator →", act: "switchDeskView('simulator')"
    });
    return tasks;
  }
  window.bfPlanCards = function () {
    openSubject(STATE.currentSubjectId, STATE.currentChapterIndex, "flashcards");
    BF_SR_NAV = true;
    var queue = bfSrQueue();
    if (queue.length) { STATE.currentCardIdx = queue[0]; STATE.cardFlipped = false; }
    renderAll();
  };
  function bfPlanHtml(full) {
    var days = bfDaysLeft();
    var tasks = bfPlanTasks();
    var list = (full ? tasks : tasks.slice(0, 4)).map(function (t) {
      return '<div class="bf-task-row"><div style="min-width:0;"><div style="font-weight:600; font-size:13.5px;">' + bfEsc(t.title) + '</div>' +
        '<div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px; line-height:1.55;">' + bfEsc(t.desc) + '</div></div>' +
        '<button class="btn btn-sm" style="flex-shrink:0;" onclick="' + t.act + '">' + bfEsc(t.btn) + '</button></div>';
    }).join("");
    return '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
        '<div><div class="eyebrow">ADAPTIVE DAILY STUDY PLAN</div>' +
        '<h3 class="serif-h3" style="margin-top:3px;">Today\'s plan · <span style="color:var(--accent-burgundy);">' + days + ' days to the July 2028 exam</span></h3></div>' +
        (full ? "" : '<button class="btn btn-sm" onclick="bfGo(\'plan\')">Full plan →</button>') +
      '</div>' + list;
  }

  /* ==========================================================================
     Dashboard extras — today's plan, weakest topics, and the tool grid.
     ========================================================================== */
  var __bfOrigDashboard = window.renderDashboardView;
  // Lerno declutter (2026): the Dashboard shows only the hero, three stat
  // cards, the Week/Month toggle, and the mastery radar \u2014 the plan,
  // weak-area, and tool cards that used to be appended here stay available
  // as their own views from the More panel, so this wrapper no longer adds
  // anything to the front page.
  window.__bfDashboardExtrasRetired = function () {
    var html = __bfOrigDashboard();
    var weak = bfWeakTopics().filter(function (t) { return t.wrong > 0; }).slice(0, 3);
    var weakHtml = weak.length ? weak.map(function (t) {
      return '<div class="bf-task-row"><div style="flex:1; min-width:0;"><div style="font-weight:600; font-size:13.5px;">' + bfEsc(t.label) + ' <span style="color:var(--text-muted); font-weight:400;">· ' + bfEsc(t.sname) + ' Ch. ' + t.chNum + '</span></div>' +
        '<div class="bf-weak-track"><div class="bf-weak-fill' + (t.acc >= 70 ? " ok" : t.acc >= 45 ? " mid" : "") + '" style="width:' + t.acc + '%;"></div></div>' +
        '<div style="font-size:12px; color:var(--text-secondary); margin-top:3px;">' + t.acc + '% correct · ' + t.wrong + ' missed of ' + t.attempts + ' answered</div></div>' +
        '<button class="btn btn-sm" style="flex-shrink:0;" onclick="openSubject(\'' + t.sid + '\', ' + t.chIdx + ', \'tests\')">Practice →</button></div>';
    }).join("") : '<p style="font-size:13px; color:var(--text-secondary); line-height:1.6;">No missed questions yet. Answer questions in any chapter\'s Tests tab and your weakest doctrines will be tracked here automatically.</p>';
    html +=
      '<div class="card">' + bfPlanHtml(false) + '</div>' +
      '<div class="card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
        '<div><div class="eyebrow">WEAK-AREA DASHBOARD</div><h3 class="serif-h3" style="margin-top:3px;">Your weakest topics</h3></div>' +
        '<button class="btn btn-sm" onclick="bfGo(\'weak\')">All topics →</button></div>' +
        '<div style="margin-top:6px;">' + weakHtml + '</div></div>' +
      '<div class="card"><div class="eyebrow">SMART STUDY TOOLS</div><div class="bf-tool-grid" style="margin-top:10px;">' +
        '<div class="feature-tile" onclick="bfGo(\'missed\')"><div class="feature-tile-title">Missed-Question Review</div><div class="feature-tile-desc">' + BF_MISSED.length + ' missed question' + (BF_MISSED.length === 1 ? "" : "s") + ' to drill, grouped by doctrine</div></div>' +
        '<div class="feature-tile" onclick="bfGo(\'nylaw\')"><div class="feature-tile-title">New York Law Module</div><div class="feature-tile-desc">CPLR, GOL, BCL, DRL — every NY distinction in one place</div></div>' +
        '<div class="feature-tile" onclick="switchDeskView(\'simulator\')"><div class="feature-tile-title">Mock Exam Day</div><div class="feature-tile-desc">Full 9-hour sitting · 3 sessions · timed breaks</div></div>' +
        '<div class="feature-tile" onclick="bfGo(\'offline\')"><div class="feature-tile-title">Offline Mode</div><div class="feature-tile-desc">Download the app for study with no connection</div></div>' +
      '</div></div>';
    return html;
  };

  /* ==========================================================================
     New desk views: plan (7), weak (2), missed (9), nylaw (4), offline (5).
     ========================================================================== */
  var BF_VIEWS = { plan: 1, weak: 1, missed: 1, nylaw: 1, offline: 1 };
  var BF_MISSED_FILTER = null;
  var BF_DRILL = {};

  window.bfGo = function (view) {
    if (view === "missed") BF_MISSED_FILTER = null;
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.bfGoMissedFiltered = function (key) {
    BF_MISSED_FILTER = key;
    STATE.deskView = "missed";
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.bfClearMissedFilter = function () { BF_MISSED_FILTER = null; renderAll(); };

  function bfViewHead(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + bfEsc(eyebrow) + '</div>' +
      '<h1 class="serif-h1">' + bfEsc(title) + '</h1>' +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + '</p>' : "") + '</div>';
  }

  function bfRenderPlanView() {
    return bfViewHead("ADAPTIVE DAILY STUDY PLAN", "Your plan to July 2028",
      "This plan rebuilds itself every day from what you have finished, which flashcards are due, and where your test answers are weakest. Exam target: the July 2028 New York NextGen exam — <strong>" + bfDaysLeft() + " days from today</strong>.") +
      '<div class="card">' + bfPlanHtml(true) + '</div>' +
      '<div class="card"><div class="eyebrow">HOW THE PLAN ADAPTS</div>' +
      '<ul style="margin-top:8px; padding-left:16px; font-size:13px; color:var(--text-secondary); line-height:1.7; display:flex; flex-direction:column; gap:5px;">' +
      '<li>Flashcard reviews come from the SM-2 schedule — a card you grade "Again" returns in 10 minutes; one you grade "Easy" may not return for weeks.</li>' +
      '<li>Missed questions and weak topics come from your scored Tests answers, recorded the first time each question is checked.</li>' +
      '<li>The case pace is simple math: unfinished assigned cases divided by the days left to the exam, recomputed daily.</li></ul></div>';
  }

  function bfRenderWeakView() {
    var topics = bfWeakTopics();
    var body;
    if (!topics.length) {
      body = '<div class="card"><h3 class="serif-h3">Nothing tracked yet</h3><p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px; line-height:1.65;">Answer questions in any chapter\'s Tests tab. Every first check is recorded here by doctrine, so this page becomes a map of exactly what to re-study.</p></div>';
    } else {
      var totalA = topics.reduce(function (a, t) { return a + t.attempts; }, 0);
      var totalW = topics.reduce(function (a, t) { return a + t.wrong; }, 0);
      body = '<div class="card"><div class="eyebrow">OVERALL</div><div style="font-family:var(--font-serif); font-size:19px; font-weight:600; margin-top:4px;">' +
        Math.round(((totalA - totalW) / totalA) * 100) + '% correct across ' + totalA + ' scored answers · ' + totalW + ' missed</div></div>' +
        topics.map(function (t) {
          return '<div class="card" style="padding:15px;"><div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap;">' +
            '<div style="flex:1; min-width:220px;"><div style="font-weight:600; font-size:14px;">' + bfEsc(t.label) + '</div>' +
            '<div style="font-size:12px; color:var(--text-muted); margin-top:2px;">' + bfEsc(t.sname) + ' · Chapter ' + t.chNum + '</div>' +
            '<div class="bf-weak-track"><div class="bf-weak-fill' + (t.acc >= 70 ? " ok" : t.acc >= 45 ? " mid" : "") + '" style="width:' + t.acc + '%;"></div></div>' +
            '<div style="font-size:12px; color:var(--text-secondary); margin-top:3px;">' + t.acc + '% correct · ' + t.wrong + ' missed of ' + t.attempts + ' answered</div></div>' +
            '<div style="display:flex; gap:8px; align-items:flex-start; flex-shrink:0;">' +
            '<button class="btn btn-sm" onclick="openSubject(\'' + t.sid + '\', ' + t.chIdx + ', \'tests\')">Practice chapter →</button>' +
            (t.wrong ? '<button class="btn btn-sm" onclick="bfGoMissedFiltered(\'' + bfEsc(t.key) + '\')">Review its misses</button>' : "") +
            '</div></div></div>';
        }).join("");
    }
    return bfViewHead("WEAK-AREA DASHBOARD", "Your weakest topics, ranked",
      "Built from every question you have scored in the Tests tabs — weakest accuracy first. One tap takes you back into that chapter\'s test or into its missed questions.") + body;
  }

  window.bfDrillPick = function (uid, oi) {
    var d = BF_DRILL[uid] || (BF_DRILL[uid] = {});
    if (d.checked) return;
    d.picked = oi;
    d.checked = true;
    renderAll();
  };
  window.bfRemoveMissed = function (uid) {
    BF_MISSED = BF_MISSED.filter(function (m) { return m.uid !== uid; });
    delete BF_DRILL[uid];
    bfSet(MISSED_KEY, BF_MISSED);
    bfUpdateBadges();
    renderAll();
  };
  window.bfClearMissed = function () {
    BF_MISSED = [];
    BF_DRILL = {};
    bfSet(MISSED_KEY, BF_MISSED);
    bfUpdateBadges();
    renderAll();
  };

  function bfRenderMissedView() {
    var items = BF_MISSED;
    if (BF_MISSED_FILTER) {
      items = items.filter(function (m) { return (m.sid + ":" + m.chNum + ":" + m.label) === BF_MISSED_FILTER; });
    }
    var head = bfViewHead("MISSED-QUESTION REVIEW", "Drill the questions you got wrong",
      "Every question you miss in a Tests tab is collected here, grouped by doctrine, with the governing rule restated above the question. Answer it here — when you have it cold, remove it from the list.");
    if (!BF_MISSED.length) {
      return head + '<div class="card"><h3 class="serif-h3">No missed questions on file</h3><p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px; line-height:1.65;">Miss a question in any chapter test and it will appear here automatically, ready to drill.</p></div>';
    }
    var filterBar = BF_MISSED_FILTER ? '<div class="card" style="padding:12px 15px;"><span style="font-size:13px;">Showing one topic only.</span> <button class="btn btn-sm" onclick="bfClearMissedFilter()">Show all ' + BF_MISSED.length + ' missed questions</button></div>' : "";
    var groups = {}, order = [];
    items.forEach(function (m) {
      var gk = m.sname + " — " + m.label;
      if (!groups[gk]) { groups[gk] = []; order.push(gk); }
      groups[gk].push(m);
    });
    var body = order.map(function (gk) {
      var cards = groups[gk].map(function (m) {
        var d = BF_DRILL[m.uid] || {};
        var opts = m.options.map(function (opt, oi) {
          var cls = "option-row";
          if (d.checked) {
            if (m.correct.indexOf(oi) !== -1) cls += " correct";
            else if (d.picked === oi) cls += " incorrect";
          } else if (d.picked === oi) cls += " selected";
          var letter = String.fromCharCode(65 + oi);
          return '<div class="' + cls + (d.checked ? ' locked' : '') + '" onclick="bfDrillPick(\'' + bfEsc(m.uid) + '\', ' + oi + ')">' +
            '<strong style="min-width:20px;">' + letter + '.</strong><span>' + bfEsc(opt) + '</span>' +
            (d.checked && m.correct.indexOf(oi) !== -1 ? '<strong style="margin-left:auto; color:var(--status-green);">&#10003;</strong>' : '') +
            (d.checked && d.picked === oi && m.correct.indexOf(oi) === -1 ? '<strong style="margin-left:auto; color:var(--status-red);">&#10007;</strong>' : '') + '</div>';
        }).join("");
        var yourPick = m.picked && m.picked.length ? m.picked.map(function (i) { return String.fromCharCode(65 + i); }).join(", ") : "—";
        var feedback = "";
        if (d.checked) {
          var right = m.correct.indexOf(d.picked) !== -1;
          feedback = '<div class="exam-note-box answer-feedback ' + (right ? "correct" : "incorrect") + '" style="margin-top:12px;">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:4px;"><div class="exam-note-label" style="margin-bottom:0;">EXPLANATION</div>' +
            '<span class="verdict-pill ' + (right ? "correct" : "incorrect") + '">' + (right ? "Correct" : "Incorrect") + '</span></div>' +
            '<div style="font-size:13px;">' + bfEsc(m.explanation) + '</div>' +
            (right ? '<div style="margin-top:10px;"><button class="btn btn-sm btn-primary" onclick="bfRemoveMissed(\'' + bfEsc(m.uid) + '\')">Got it — remove from my missed list</button></div>' : '') +
            '</div>';
        }
        return '<div class="card" style="padding:16px;">' +
          '<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;"><span class="eyebrow">' + bfEsc(m.sname) + ' · Chapter ' + m.chNum + ' · ' + bfEsc(m.chTitle) + '</span>' +
          '<span style="font-size:12px; color:var(--text-muted);">You picked: ' + yourPick + '</span></div>' +
          '<div class="bf-rule-box"><strong>The rule:</strong> ' + bfEsc(m.rule) + '</div>' +
          '<h3 class="serif-h3" style="font-size:16px; margin:12px 0 12px; line-height:1.45;">' + bfEsc(m.stem) + '</h3>' +
          '<div>' + opts + '</div>' + feedback +
          '<div style="margin-top:10px; text-align:right;"><button class="btn btn-sm" onclick="bfRemoveMissed(\'' + bfEsc(m.uid) + '\')">Remove without drilling</button></div>' +
          '</div>';
      }).join("");
      return '<div style="margin-top:16px;"><div class="eyebrow" style="margin-bottom:8px;">' + bfEsc(gk) + ' · ' + groups[gk].length + ' missed</div>' + cards + '</div>';
    }).join("");
    return head + filterBar + body +
      '<div style="margin-top:16px; text-align:right;"><button class="btn btn-sm" onclick="bfClearMissed()">Clear the whole missed list</button></div>';
  }

  function bfRenderNYView() {
    // Dedicated CPLR chapters inside Civil Procedure.
    var civpro = SUBJECTS_DATA.find(function (s) { return s.id === "civpro"; });
    var cplrChapters = civpro ? civpro.chapters.map(function (c, ci) { return { c: c, ci: ci }; }).filter(function (x) { return /CPLR/.test(x.c.title); }) : [];
    var cplrHtml = cplrChapters.map(function (x) {
      return '<div class="bf-task-row"><div style="min-width:0;"><div style="font-weight:600; font-size:13.5px;">Ch. ' + (x.c.num || (x.ci + 1)) + ' — ' + bfEsc(x.c.title) + '</div></div>' +
        '<button class="btn btn-sm" style="flex-shrink:0;" onclick="openSubject(\'civpro\', ' + x.ci + ', \'lectures\')">Open →</button></div>';
    }).join("");
    var subjectHtml = SUBJECTS_DATA.map(function (s, si) {
      var notes = [];
      s.chapters.forEach(function (c, ci) {
        if (c.nyNote && c.nyNote !== s.nyDistinctionSummary) notes.push({ c: c, ci: ci });
      });
      var notesHtml = notes.map(function (x) {
        return '<div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--border-color);">' +
          '<div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;"><span style="font-weight:600; font-size:13px;">Ch. ' + (x.c.num || (x.ci + 1)) + ' — ' + bfEsc(x.c.title) + '</span>' +
          '<button class="btn btn-sm" onclick="openSubject(\'' + s.id + '\', ' + x.ci + ', \'resources\')">Open Resources →</button></div>' +
          '<p style="font-size:13px; color:var(--text-secondary); line-height:1.65; margin-top:4px;">' + bfEsc(x.c.nyNote) + '</p></div>';
      }).join("");
      return '<div class="card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
        '<h3 class="serif-h3">' + bfEsc(s.name) + ' — New York distinctions</h3>' +
        '<button class="btn btn-sm" onclick="openSubject(\'' + s.id + '\', 0, \'resources\')">Open subject →</button></div>' +
        '<p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + bfEsc(s.nyDistinctionSummary || "") + '</p>' + notesHtml + '</div>';
    }).join("");
    var nyCards = CORE_FLASHCARDS.filter(function (c) { return /NY |New York|CPLR|GOL|BCL|DRL/.test(c.q + " " + c.a); });
    var cardsHtml = nyCards.map(function (c) {
      return '<div style="padding:10px 0; border-bottom:1px solid var(--border-color);"><div style="font-weight:600; font-size:13.5px;">' + bfEsc(c.q) + '</div>' +
        '<div style="font-size:13px; color:var(--text-secondary); line-height:1.6; margin-top:3px;">' + bfEsc(c.a) + '</div></div>';
    }).join("");
    return bfViewHead("NEW YORK LAW MODULE · NYLC / NYLE", "New York law, in one place",
      "Passing in New York takes two things: the NextGen UBE and the New York Law Component. Everything below is the New York layer of BarForge gathered into one module — the CPLR chapters, each subject\'s NY distinction summary, the chapter-level NY notes, and the NY flashcards.") +
      '<div class="card"><div class="eyebrow">CIVIL PROCEDURE · THE CPLR CHAPTERS</div>' +
      '<p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; margin-top:6px;">Four full chapters of the Civil Procedure course are New York practice itself — limitations and tolls, long-arm jurisdiction, service, and CPLR § 3211 motion practice.</p>' +
      '<div style="margin-top:6px;">' + cplrHtml + '</div></div>' +
      subjectHtml +
      '<div class="card"><div class="eyebrow">NEW YORK FLASHCARDS · FROM THE ACTIVE-RECALL DECK</div><div style="margin-top:4px;">' + cardsHtml + '</div></div>';
  }

  /* ==========================================================================
     5. OFFLINE MODE — service worker registration, cache priming from the
     page (Cache Storage), and an offline reload test that verifies every
     core file is really in the cache before asking for a reload.
     ========================================================================== */
  var BF_CACHE_NAME = "barforge-offline-v2";
  var BF_CORE_FILES = ["index.html", "assets/css/styles.css",
    "assets/js/question-bank.js", "assets/js/app.js", "assets/js/expanded-lectures.js", "assets/js/video-links.js",
    "assets/js/deep-resources.js", "assets/js/civpro-tests.js", "assets/js/whole-lectures.js", "assets/js/case-briefs.js",
    "assets/js/contracts-rematch.js", "assets/js/contracts-deep-resources.js", "assets/js/contracts-tests.js", "assets/js/contracts-briefs.js",
    "assets/js/contracts-whole-lectures.js", "assets/js/torts-rematch.js", "assets/js/torts-deep-resources.js", "assets/js/torts-deep-resources-2.js",
    "assets/js/torts-deep-resources-3.js", "assets/js/torts-tests.js", "assets/js/torts-briefs.js", "assets/js/torts-whole-lectures.js",
    "assets/js/civpro-tests-2.js", "assets/js/contracts-tests-2.js", "assets/js/torts-tests-2.js", "assets/js/video-links-2.js",
    "assets/js/sim-data.js", "assets/js/simulator.js", "assets/js/features.js",
    "assets/js/busassoc-rematch.js", "assets/js/busassoc-deep-resources.js", "assets/js/busassoc-deep-resources-2.js", "assets/js/busassoc-briefs.js", "assets/js/busassoc-tests.js", "assets/js/busassoc-whole-lectures.js",
    "assets/js/crim-rematch.js", "assets/js/crim-deep-resources.js", "assets/js/crim-deep-resources-2.js", "assets/js/crim-tests.js", "assets/js/crim-briefs.js", "assets/js/crim-whole-lectures.js", "assets/js/features2.js"];
  var BF_OFFLINE = { sw: "checking", primed: 0, total: BF_CORE_FILES.length, test: null, busy: false };

  function bfRefreshPrimedCount() {
    if (!("caches" in window)) return;
    caches.open(BF_CACHE_NAME).then(function (cache) {
      var checks = BF_CORE_FILES.map(function (f) {
        return cache.match(new URL(f, document.baseURI).href).then(function (r) { return !!r; });
      });
      return Promise.all(checks);
    }).then(function (res) {
      if (!res) return;
      BF_OFFLINE.primed = res.filter(Boolean).length;
      bfUpdateBadges();
      if (STATE.deskView === "offline") renderAll();
    }).catch(function () {});
  }
  function bfInitOffline() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("assets/sw.js").then(function (reg) {
        BF_OFFLINE.sw = navigator.serviceWorker.controller ? "active" : (reg.active ? "active" : "registered");
        bfUpdateBadges();
        if (STATE.deskView === "offline") renderAll();
      }).catch(function () {
        BF_OFFLINE.sw = "unavailable";
        bfUpdateBadges();
      });
      if (navigator.serviceWorker.controller) BF_OFFLINE.sw = "active";
    } else {
      BF_OFFLINE.sw = "unavailable";
    }
    bfRefreshPrimedCount();
  }
  window.bfPrimeOffline = function () {
    if (!("caches" in window) || BF_OFFLINE.busy) return;
    BF_OFFLINE.busy = true;
    BF_OFFLINE.test = null;
    renderAll();
    caches.open(BF_CACHE_NAME).then(function (cache) {
      var done = 0;
      var chain = Promise.resolve();
      BF_CORE_FILES.forEach(function (f) {
        chain = chain.then(function () {
          return cache.add(new URL(f, document.baseURI).href).then(function () {
            done++;
            BF_OFFLINE.primed = done;
            var el = document.getElementById("bf-offline-progress");
            if (el) el.textContent = "Downloading… " + done + " of " + BF_CORE_FILES.length + " files";
          }).catch(function () { done++; });
        });
      });
      return chain;
    }).then(function () {
      BF_OFFLINE.busy = false;
      BF_OFFLINE.primed = BF_CORE_FILES.length;
      bfUpdateBadges();
      renderAll();
    }).catch(function () {
      BF_OFFLINE.busy = false;
      renderAll();
    });
  };
  window.bfOfflineTest = function () {
    if (!("caches" in window)) return;
    caches.open(BF_CACHE_NAME).then(function (cache) {
      var checks = BF_CORE_FILES.map(function (f) {
        return cache.match(new URL(f, document.baseURI).href).then(function (r) { return { f: f, ok: !!r }; });
      });
      return Promise.all(checks);
    }).then(function (res) {
      BF_OFFLINE.test = res;
      renderAll();
    }).catch(function () {});
  };
  window.bfReloadPage = function () { location.reload(); };

  function bfRenderOfflineView() {
    var online = navigator.onLine;
    var swText = BF_OFFLINE.sw === "active" ? "Service worker active — this page is under offline control."
      : BF_OFFLINE.sw === "registered" ? "Service worker registered — it takes control from the next reload."
      : BF_OFFLINE.sw === "unavailable" ? "Service workers are not available in this browser view, so the worker cannot take control here. The offline package below is still downloaded into Cache Storage, and the same files give full offline control wherever BarForge is opened as an installed app."
      : "Checking service worker…";
    var testHtml = "";
    if (BF_OFFLINE.test) {
      var okCount = BF_OFFLINE.test.filter(function (r) { return r.ok; }).length;
      var allOk = okCount === BF_OFFLINE.test.length;
      testHtml = '<div class="card"><div class="eyebrow">OFFLINE RELOAD TEST · RESULT</div>' +
        '<div style="font-family:var(--font-serif); font-size:18px; font-weight:600; margin-top:4px;">' + okCount + ' of ' + BF_OFFLINE.test.length + ' core files verified in the offline cache</div>' +
        '<ul class="bf-check-list">' + BF_OFFLINE.test.map(function (r) {
          return '<li><span class="' + (r.ok ? "bf-ok" : "bf-bad") + '">' + (r.ok ? "✓" : "✗") + '</span><span>' + bfEsc(r.f) + '</span></li>';
        }).join("") + '</ul>' +
        (allOk ? '<p style="font-size:13.5px; line-height:1.65; margin-top:12px;">Every file the app needs is in the cache. Now prove it: <strong>turn on Airplane Mode, then press Reload</strong> — the app should reopen fully, with no connection.</p>' +
          '<div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bfReloadPage()">Reload page now</button></div>'
        : '<p style="font-size:13.5px; margin-top:12px;">Some files are missing from the cache — run "Download for offline use" again on a good connection, then re-test.</p>') +
        '</div>';
    }
    return bfViewHead("OFFLINE MODE", "Study anywhere — no connection needed",
      "BarForge ships with a service worker that caches the entire app — every lecture page, resource, brief, test, flashcard, and the simulator — so it keeps working on a plane, in a tunnel, or anywhere your iPhone loses signal. YouTube videos and the case-brief streams are the only pieces that still need the internet.") +
      '<div class="card"><div class="eyebrow">STATUS</div>' +
      '<div style="display:flex; flex-direction:column; gap:7px; margin-top:8px; font-size:13.5px;">' +
      '<div>Connection: <strong>' + (online ? "Online" : "Offline — you are seeing the cached app") + '</strong></div>' +
      '<div>' + bfEsc(swText) + '</div>' +
      '<div>Offline package: <strong>' + BF_OFFLINE.primed + ' of ' + BF_OFFLINE.total + ' files downloaded</strong></div>' +
      (BF_OFFLINE.busy ? '<div id="bf-offline-progress" style="color:var(--text-secondary);">Downloading…</div>' : "") +
      '</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px;">' +
      '<button class="btn btn-primary" onclick="bfPrimeOffline()"' + (BF_OFFLINE.busy ? " disabled" : "") + '>Download for offline use</button>' +
      '<button class="btn" onclick="bfOfflineTest()">Run the offline reload test</button>' +
      '</div></div>' + testHtml;
  }

  /* ==========================================================================
     Render + navigation integration.
     ========================================================================== */
  function bfUpdateBadges() {
    var missedBadge = document.getElementById("missed-count-badge");
    if (missedBadge) missedBadge.textContent = BF_MISSED.length;
    var weakBadge = document.getElementById("weak-count-badge");
    if (weakBadge) {
      var w = bfWeakTopics().filter(function (t) { return t.wrong > 0; }).length;
      weakBadge.textContent = w ? w + " weak" : "—";
    }
    var planBadge = document.getElementById("plan-days-badge");
    if (planBadge) planBadge.textContent = bfDaysLeft() + " days left";
    var offBadge = document.getElementById("offline-nav-badge");
    if (offBadge) offBadge.textContent = BF_OFFLINE.primed >= BF_OFFLINE.total ? "Ready" : BF_OFFLINE.primed + "/" + BF_OFFLINE.total;
  }
  window.bfUpdateBadges = bfUpdateBadges;

  function bfUpdateNav() {
    ["plan", "weak", "missed", "nylaw", "offline"].forEach(function (v) {
      var b = document.getElementById("desk-" + v);
      if (b) b.classList.toggle("active", STATE.deskView === v);
    });
    bfUpdateBadges();
  }

  var __bfOrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __bfOrigRenderAll();
    if (BF_VIEWS[STATE.deskView]) {
      var main = bfMain();
      if (main) {
        if (STATE.deskView === "plan") main.innerHTML = bfRenderPlanView();
        else if (STATE.deskView === "weak") main.innerHTML = bfRenderWeakView();
        else if (STATE.deskView === "missed") main.innerHTML = bfRenderMissedView();
        else if (STATE.deskView === "nylaw") main.innerHTML = bfRenderNYView();
        else if (STATE.deskView === "offline") main.innerHTML = bfRenderOfflineView();
      }
    }
    // Listen mode follows the open chapter: stop playback when the student
    // leaves the Resources tab or opens a different chapter.
    if (!("speechSynthesis" in window)) { /* nothing to guard */ }
    else if (STATE.deskView !== "subject" || STATE.workspaceTab !== "resources") bfAudioStop();
    else if (BF_AUDIO.ctxKey && BF_AUDIO.ctxKey !== bfAudioCtxKey()) bfAudioStop();
    else if (STATE.workspaceTab === "resources" && BF_AUDIO.state !== "idle") bfAudioUi();
    bfUpdateNav();
  };

  window.addEventListener("online", function () { if (STATE.deskView === "offline") renderAll(); });
  window.addEventListener("offline", function () { if (STATE.deskView === "offline") renderAll(); });

  // The audio bar's status line needs one paint after the Resources tab renders.
  var __bfOrigSwitchTab = window.switchWorkspaceTab;
  window.switchWorkspaceTab = function (tab) {
    __bfOrigSwitchTab(tab);
    if (tab === "resources") setTimeout(bfAudioUi, 30);
  };

  bfInitOffline();
  setTimeout(bfUpdateBadges, 60);
})();
