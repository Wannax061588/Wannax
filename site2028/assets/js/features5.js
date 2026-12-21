/* ============================================================================
   BarForge Mastery Lab — the fifth improvement wave: all 50 improvements.
   Loads after features4.js. ADDITIVE ONLY: it changes no existing content,
   questions, briefs, lectures, videos, or resources. Everything new lives
   in new views (bfGo5), small panels injected into the lecture workspace,
   and a countdown bar shown on every page. New student data is stored in
   this browser (localStorage / IndexedDB for audio), like the rest of
   BarForge.

   MAP OF THE 50
   Lecture Lab view ....... 1 voice notes · 2 drawing pad · 15 clarity
                            ratings · 28 note templates · 33 difficulty
                            ratings · 42 reading time (also injected)
   Daily Review Queue ..... 3 spaced queue · 45 mistake scheduler
   Progress Lab ........... 13 weekly mistake report · 14 target score ·
                            20 focus session stats · 32 explanation ratings ·
                            36 score history chart · 46 confidence scoring
   Bubble-Sheet Exam ...... 4 bubble-sheet view · 43 source labels
   Rule Trainers .......... 5 rule-vs-fact · 25 rule application scenarios
   Case Matcher & Compare . 6 case name matcher · 24 case comparison
   Statutes ............... 7 statute quick reference
   Updates & NY ........... 8 exam updates feed · 38 Supreme Court updates ·
                            39 NY exam tips · 48 study environment guide
   Planner ................ 9 plan export (.ics) · 27 difficulty
                            self-assessment · 31 streak freeze ·
                            34 custom reminders
   Key-Points & Compare ... 10 key-points mode · 11 split-view compare
   Audio & Vocab Cards .... 12 audio flashcards · 23 vocabulary builder ·
                            40 flashcard import/export
   Writing Lab ............ 21 essay outline builder · 22 write-your-own
                            questions · 47 peer essay exchange
   Exam-Day Lab ........... 26 full exam-day simulation · 44 real-exam-
                            weighted tests
   Doctrine Mastery ....... 37 doctrine mastery test
   Pocket Cards ........... 29 printable pocket cards
   Settings & Backup ...... 16 search history · 17 auto night mode ·
                            18 reading preferences · 19 full backup/restore ·
                            30 highlight color meanings · 35 offline bank
   On every page .......... 50 countdown · 41 video speed (Lectures tab) ·
                            49 inline term definitions (Resources tab)
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- helpers ---------------- */
  function b5Esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;").replace(/"/g, "&quot;");
  }
  function b5Get(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function b5Set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function b5Main() { return document.getElementById("main-center-container"); }
  function b5Head(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + b5Esc(eyebrow) + '</div>' +
      '<h1 class="serif-h1">' + b5Esc(title) + '</h1>' +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + '</p>' : "") + '</div>';
  }
  function b5Subject(sid) {
    try { return SUBJECTS_DATA.find(function (x) { return x.id === sid; }) || null; } catch (e) { return null; }
  }
  function b5DayKey(ts) {
    var d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function b5Download(filename, text, mime) {
    try {
      var blob = new Blob([text], { type: mime || "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 400);
    } catch (e) {}
  }
  function b5Shuffle(arr, seed) {
    var a = arr.slice(), s = seed || 7;
    for (var i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; var j = s % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  var EXAM_DATE = new Date(2028, 6, 25); /* Tuesday, July 25, 2028 — Day 1 */
  function b5DaysToExam() {
    var now = new Date(); var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.round((EXAM_DATE - today) / 86400000));
  }
  /* Current lecture context (same scheme the highlighter uses). */
  function b5Context() {
    try {
      if (STATE.deskView === "subject") {
        var subj = getCurrentSubject(), ch = getCurrentChapter();
        return { key: subj.id + ":" + STATE.currentChapterIndex, sid: subj.id, idx: STATE.currentChapterIndex,
          label: subj.name + " · Ch. " + ch.num + " — " + ch.title, subjName: subj.name, ch: ch, subj: subj };
      }
    } catch (e) {}
    return null;
  }
  function b5CtxByKey(sid, idx) {
    var subj = b5Subject(sid); if (!subj) return null;
    var ch = subj.chapters[idx]; if (!ch) return null;
    return { key: sid + ":" + idx, sid: sid, idx: idx, label: subj.name + " · Ch. " + ch.num + " — " + ch.title, subjName: subj.name, ch: ch, subj: subj };
  }

  /* ---------------- shared logs (read bf3/bf4, write bf5) ---------------- */
  function b5Log() { return b5Get("bf5-log", []); }
  function b5LogAdd(entry) {
    var log = b5Log(); log.push(entry); if (log.length > 4000) log = log.slice(log.length - 4000);
    b5Set("bf5-log", log);
  }
  function b5AllAnswers() {
    var out = [];
    ["bf3-log", "bf4-log", "bf5-log"].forEach(function (k) {
      try { (b5Get(k, []) || []).forEach(function (e) { if (e && (e.correct === true || e.correct === false)) out.push(e); }); } catch (e) {}
    });
    out.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
    return out;
  }
  function b5Missed() { return b5Get("barforge-missed-v1", []); }
  function b5Stats() { return b5Get("barforge-qstats-v1", {}); }

  /* ---------------- question pools + 43. SOURCE LABELS ---------------- */
  var B5_SOURCES = {
    civpro: "Lecture bank · Friedenthal, Kane & Miller; Glannon Examples & Explanations",
    contracts: "Lecture bank · BarForge hand-written Contracts sets",
    torts: "Lecture bank · BarForge hand-written Torts sets",
    busassoc: "Lecture bank · Emanuel; Palmiter; Klein statutes (DGCL · RUPA · MBCA · Rule 10b-5)",
    crim: "Lecture bank · BarForge hand-written Criminal Law & Procedure sets",
    evidence: "Lecture bank · BarForge hand-written Evidence sets",
    conlaw: "Lecture bank · Emanuel Outline; Chemerinsky Treatise; May/Ides/Grossi E&E",
    property: "Lecture bank · BarForge hand-written Real Property sets",
    family: "Lecture bank · BarForge hand-written Family Law sets"
  };
  function b5SourceFor(sid) { return B5_SOURCES[sid] || "BarForge lecture bank"; }
  function b5Pool(sid, uptoChapter, perChapter) {
    var out = [], subj = b5Subject(sid); if (!subj) return out;
    var max = Math.min(uptoChapter || subj.chapters.length, subj.chapters.length);
    for (var ci = 0; ci < max; ci++) {
      var ch = subj.chapters[ci], bank = null;
      try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(sid, ch.num, ch.title || "") : null; } catch (e) {}
      if (bank && bank.length) {
        bank.slice(0, perChapter || 3).forEach(function (q) {
          if (q && q.stem && q.options && q.correctIndices && q.correctIndices.length === 1) {
            out.push({ id: q.id + "-f5", tag: subj.name + " Ch. " + ch.num, subject: sid, stem: q.stem, options: q.options, correct: q.correctIndices[0], explanation: q.explanation || "", source: b5SourceFor(sid) });
          }
        });
      }
    }
    return out;
  }
  function b5ChapterPool(sid, idx, n) {
    var subj = b5Subject(sid); if (!subj || !subj.chapters[idx]) return [];
    var ch = subj.chapters[idx], bank = null;
    try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(sid, ch.num, ch.title || "") : null; } catch (e) {}
    if (!bank) return [];
    return b5Shuffle(bank.filter(function (q) { return q.correctIndices && q.correctIndices.length === 1; }), Date.now() % 100000).slice(0, n || 10).map(function (q) {
      return { id: q.id + "-f5", tag: subj.name + " Ch. " + ch.num, subject: sid, stem: q.stem, options: q.options, correct: q.correctIndices[0], explanation: q.explanation || "", source: b5SourceFor(sid) };
    });
  }

  /* ==========================================================================
     SHARED BF5 RUNNER — confidence first (46), explanation rating after (32),
     source label on every question (43). Used by the review queue, mastery
     test, weighted test, and your own questions.
     ========================================================================== */
  var B5RUN = null;
  window.bf5StartRun = function (title, tag, set, opts) {
    opts = opts || {};
    B5RUN = { title: title, tag: tag, set: set, i: 0, startedAt: Date.now(), answered: false, picked: null, conf: "somewhat", results: [], onDone: opts.onDone || null };
    b5RenderRunner();
  };
  window.bf5SetConf = function (c) {
    if (!B5RUN) return;
    B5RUN.conf = c;
    ["guessing", "somewhat", "sure"].forEach(function (k) {
      var el = document.getElementById("bf5-conf-" + k);
      if (el) el.className = "btn btn-sm" + (k === c ? " btn-primary" : "");
    });
  };
  function b5RenderRunner() {
    var main = b5Main(); if (!main || !B5RUN) return;
    var r = B5RUN;
    if (r.i >= r.set.length) { main.innerHTML = b5RunnerDone(); window.scrollTo({ top: 0 }); return; }
    var q = r.set[r.i];
    var html = b5Head("MASTERY LAB · " + r.tag.toUpperCase(), r.title,
      "Question " + (r.i + 1) + " of " + r.set.length + " · Set your confidence before you answer — sure answers count most, sure-and-wrong answers cost the most (confidence-weighted scoring).");
    html += '<div class="card" style="padding:18px;">';
    html += '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; justify-content:space-between;">' +
      '<span style="display:flex; gap:6px; flex-wrap:wrap;"><span class="pill-badge burgundy">' + b5Esc(q.tag || r.tag) + '</span>' +
      '<span class="pill-badge">Source: ' + b5Esc(q.source || "BarForge lecture bank") + "</span></span>" +
      '<span style="font-size:12.5px; color:var(--text-muted);">Time: <strong id="bf5-q-timer">0:00</strong></span></div>';
    html += '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-top:12px;"><span style="font-size:12.5px; font-weight:600;">My confidence:</span>' +
      ["guessing", "somewhat", "sure"].map(function (c) {
        return '<button class="btn btn-sm' + (r.conf === c ? " btn-primary" : "") + '" id="bf5-conf-' + c + '" onclick="bf5SetConf(\'' + c + '\')">' + (c === "sure" ? "Sure" : c === "somewhat" ? "Somewhat sure" : "Guessing") + "</button>";
      }).join("") + "</div>";
    html += '<p style="font-size:15px; line-height:1.65; margin-top:12px;">' + b5Esc(q.stem) + "</p>";
    html += '<div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">';
    q.options.forEach(function (opt, idx) {
      var style = "";
      if (r.answered) {
        if (idx === q.correct) style = "background:rgba(46,125,50,.16); border-color:#2e7d32;";
        else if (idx === r.picked) style = "background:rgba(183,28,28,.14); border-color:#b71c1c;";
      }
      html += '<button class="btn" style="text-align:left; white-space:normal; line-height:1.5; ' + style + '" ' + (r.answered ? "disabled" : 'onclick="bf5Answer(' + idx + ')"') + "><strong>" + "ABCDEFGH"[idx] + ".</strong> " + b5Esc(opt) + "</button>";
    });
    html += "</div>";
    if (r.answered) {
      var ratings = b5Get("bf5-expratings", {});
      var myRate = ratings[q.id] || 0;
      html += '<div style="margin-top:14px; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.65;">' +
        (r.picked === q.correct ? "<strong>Correct.</strong> " : "<strong>Not correct.</strong> ") + b5Esc(q.explanation) + "</div>" +
        '<div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-top:10px;"><span style="font-size:12.5px; font-weight:600;">Was this explanation helpful?</span>' +
        [1, 2, 3, 4, 5].map(function (n) {
          return '<button class="btn btn-sm' + (myRate === n ? " btn-primary" : "") + '" onclick="bf5RateExplanation(\'' + q.id + "'," + n + ')">' + n + (n === 1 ? " · no" : n === 5 ? " · very" : "") + "</button>";
        }).join("") + "</div>" +
        '<div style="margin-top:12px;"><button class="btn btn-sm btn-primary" onclick="bf5NextQ()">' + (r.i + 1 >= r.set.length ? "Finish" : "Next question") + "</button></div>";
    }
    html += "</div>";
    main.innerHTML = html;
    clearInterval(window.__bf5Timer);
    window.__bf5Timer = setInterval(function () {
      var el = document.getElementById("bf5-q-timer");
      if (!el || !B5RUN) { clearInterval(window.__bf5Timer); return; }
      var s = Math.floor((Date.now() - B5RUN.startedAt) / 1000);
      el.textContent = Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
    }, 500);
  }
  window.bf5RateExplanation = function (qid, n) {
    var ratings = b5Get("bf5-expratings", {});
    ratings[qid] = n; b5Set("bf5-expratings", ratings);
    b5RenderRunnerSoft();
  };
  function b5RenderRunnerSoft() {
    var keep = B5RUN ? B5RUN.startedAt : Date.now();
    b5RenderRunner();
    if (B5RUN) B5RUN.startedAt = keep;
  }
  window.bf5Answer = function (idx) {
    if (!B5RUN || B5RUN.answered) return;
    var q = B5RUN.set[B5RUN.i];
    B5RUN.answered = true; B5RUN.picked = idx;
    var ms = Date.now() - B5RUN.startedAt;
    var correct = idx === q.correct;
    B5RUN.results.push({ id: q.id, correct: correct, ms: ms, subject: q.subject || null, tag: q.tag || B5RUN.tag, conf: B5RUN.conf });
    b5LogAdd({ ts: Date.now(), day: b5DayKey(Date.now()), qid: q.id, tag: q.tag || B5RUN.tag, subject: q.subject || null, correct: correct, ms: ms, conf: B5RUN.conf });
    b5RenderRunnerSoft();
  };
  window.bf5NextQ = function () {
    if (!B5RUN) return;
    B5RUN.i++; B5RUN.answered = false; B5RUN.picked = null; B5RUN.conf = "somewhat"; B5RUN.startedAt = Date.now();
    b5RenderRunner();
  };
  function b5WeightedScore(results) {
    if (!results.length) return null;
    var pts = 0, max = 0;
    results.forEach(function (x) {
      var w = x.conf === "sure" ? 1 : x.conf === "guessing" ? 0.5 : 0.75;
      max += w;
      if (x.correct) pts += w; else if (x.conf === "sure") pts -= 0.25;
    });
    return Math.max(0, Math.round(pts / max * 100));
  }
  function b5RunnerDone() {
    var r = B5RUN;
    var right = r.results.filter(function (x) { return x.correct; }).length;
    var weighted = b5WeightedScore(r.results);
    var sureWrong = r.results.filter(function (x) { return !x.correct && x.conf === "sure"; }).length;
    var guessRight = r.results.filter(function (x) { return x.correct && x.conf === "guessing"; }).length;
    var html = b5Head("MASTERY LAB · SET COMPLETE", r.title + " — results",
      "Score " + right + " of " + r.results.length + " (" + Math.round(right / Math.max(1, r.results.length) * 100) + "%) · Confidence-weighted score: " + weighted + "%." +
      (sureWrong ? " You were sure and wrong " + sureWrong + " time(s) — those are your most valuable misses; they are in Missed-Question Review." : "") +
      (guessRight ? " You guessed right " + guessRight + " time(s) — re-read those explanations; a guess is not knowledge yet." : ""));
    html += '<div class="card" style="padding:16px;"><div style="display:flex; gap:8px; flex-wrap:wrap;">' +
      '<button class="btn btn-primary" onclick="bfGo(\'missed\')">Missed-Question Review</button>' +
      '<button class="btn" onclick="bfGo5(\'reviewqueue\')">Daily Review Queue</button>' +
      '<button class="btn" onclick="bfGo5(\'progresslab\')">Progress Lab</button></div></div>';
    return html;
  }

  /* ==========================================================================
     LECTURE LAB — 1. VOICE NOTES · 2. DRAWING PAD · 15/33. RATINGS ·
     28. NOTE TEMPLATES · 42. READING TIME
     ========================================================================== */
  function b5ReadingMinutes(ctx) {
    if (!ctx || !ctx.ch) return null;
    var words = 0;
    var r = ctx.ch.resources || {};
    ["plainEnglish", "rulesExceptions", "landmarkCases", "workedApplications"].forEach(function (k) { words += String(r[k] || "").split(/\s+/).filter(Boolean).length; });
    words += String(ctx.ch.summary || "").split(/\s+/).filter(Boolean).length;
    if (!words) return null;
    return Math.max(1, Math.round(words / 200));
  }
  function b5StarRow(kind, ctxKey, cur) {
    return [1, 2, 3, 4, 5].map(function (n) {
      return '<button class="btn btn-sm bf5-star' + (cur >= n ? " on" : "") + '" onclick="bf5RateLecture(\'' + kind + "','" + ctxKey + "'," + n + ')" aria-label="' + n + ' of 5">' + (cur >= n ? "★" : "☆") + "</button>";
    }).join("");
  }
  window.bf5RateLecture = function (kind, ctxKey, n) {
    var all = b5Get("bf5-ratings", {});
    all[ctxKey] = all[ctxKey] || {};
    all[ctxKey][kind] = n;
    all[ctxKey].ts = Date.now();
    b5Set("bf5-ratings", all);
    if (STATE.deskView === "lecturelab") { var m = b5Main(); if (m) m.innerHTML = bf5RenderLectureLab(); setTimeout(function () { var c = b5LabCtx(); if (c) b5DrawInit(c.key); }, 70); }
    else renderAll();
  };
  /* ---- 1. Voice notes: blobs in IndexedDB, index in localStorage ---- */
  var B5DB = null;
  function b5Db(cb) {
    if (B5DB) { cb(B5DB); return; }
    try {
      var req = indexedDB.open("barforge-voice", 1);
      req.onupgradeneeded = function () { req.result.createObjectStore("notes"); };
      req.onsuccess = function () { B5DB = req.result; cb(B5DB); };
      req.onerror = function () { cb(null); };
    } catch (e) { cb(null); }
  }
  function b5VoicePut(id, blob) {
    b5Db(function (db) { if (db) { try { db.transaction("notes", "readwrite").objectStore("notes").put(blob, id); } catch (e) {} } });
  }
  function b5VoiceGet(id, cb) {
    b5Db(function (db) {
      if (!db) { cb(null); return; }
      try {
        var req = db.transaction("notes", "readonly").objectStore("notes").get(id);
        req.onsuccess = function () { cb(req.result || null); };
        req.onerror = function () { cb(null); };
      } catch (e) { cb(null); }
    });
  }
  function b5VoiceDelete(id) {
    b5Db(function (db) { if (db) { try { db.transaction("notes", "readwrite").objectStore("notes").delete(id); } catch (e) {} } });
  }
  var B5REC = { recorder: null, chunks: [], stream: null, startedAt: 0, ctxKey: null };
  window.bf5VoiceToggle = function (ctxKey) {
    if (B5REC.recorder && B5REC.recorder.state === "recording") { B5REC.recorder.stop(); return; }
    var status = document.getElementById("bf5-voice-status");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      if (status) status.textContent = "Recording is not available in this browser view — the microphone API is blocked here. Your typed note template below still works.";
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      B5REC.stream = stream; B5REC.chunks = []; B5REC.startedAt = Date.now(); B5REC.ctxKey = ctxKey;
      B5REC.recorder = new MediaRecorder(stream);
      B5REC.recorder.ondataavailable = function (e) { if (e.data && e.data.size) B5REC.chunks.push(e.data); };
      B5REC.recorder.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        var blob = new Blob(B5REC.chunks, { type: B5REC.recorder.mimeType || "audio/webm" });
        var id = "vn-" + Date.now().toString(36);
        var idx = b5Get("bf5-voicenotes", []);
        idx.push({ id: id, ctxKey: ctxKey, ts: Date.now(), secs: Math.max(1, Math.round((Date.now() - B5REC.startedAt) / 1000)) });
        b5Set("bf5-voicenotes", idx);
        b5VoicePut(id, blob);
        B5REC.recorder = null;
        renderAll();
      };
      B5REC.recorder.start();
      var btn = document.getElementById("bf5-voice-btn");
      if (btn) btn.textContent = "■ Stop & save note";
      if (status) status.textContent = "Recording… speak your note, then stop.";
    }).catch(function () {
      if (status) status.textContent = "Microphone permission was not granted, so no note was recorded.";
    });
  };
  window.bf5VoicePlay = function (id) {
    b5VoiceGet(id, function (blob) {
      var el = document.getElementById("bf5-voice-player");
      if (!blob || !el) { var s = document.getElementById("bf5-voice-status"); if (s) s.textContent = "That note's audio is not in this browser anymore."; return; }
      el.src = URL.createObjectURL(blob);
      el.style.display = "block";
      el.play();
    });
  };
  window.bf5VoiceRemove = function (id) {
    b5Set("bf5-voicenotes", b5Get("bf5-voicenotes", []).filter(function (n) { return n.id !== id; }));
    b5VoiceDelete(id);
    renderAll();
  };
  /* ---- 2. Drawing pad ---- */
  var B5DRAW = { drawing: false, color: "#50594F", size: 3 };
  function b5DrawInit(ctxKey) {
    var cv = document.getElementById("bf5-draw-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    ctx.fillStyle = "#fffdf7"; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    var saved = b5Get("bf5-drawings", {})[ctxKey];
    if (saved) { var img = new Image(); img.onload = function () { ctx.drawImage(img, 0, 0); }; img.src = saved; }
    function pos(e) {
      var r = cv.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      var y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
      return { x: x * cv.width / r.width, y: y * cv.height / r.height };
    }
    function start(e) { B5DRAW.drawing = true; var p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); e.preventDefault(); }
    function move(e) { if (!B5DRAW.drawing) return; var p = pos(e); ctx.strokeStyle = B5DRAW.color; ctx.lineWidth = B5DRAW.size; ctx.lineTo(p.x, p.y); ctx.stroke(); e.preventDefault(); }
    function end() { B5DRAW.drawing = false; }
    cv.onmousedown = start; cv.onmousemove = move; window.addEventListener("mouseup", end);
    cv.ontouchstart = start; cv.ontouchmove = move; cv.ontouchend = end;
  }
  window.bf5DrawColor = function (c) { B5DRAW.color = c; };
  window.bf5DrawClear = function () {
    var cv = document.getElementById("bf5-draw-canvas"); if (!cv) return;
    var ctx = cv.getContext("2d"); ctx.fillStyle = "#fffdf7"; ctx.fillRect(0, 0, cv.width, cv.height);
  };
  window.bf5DrawSave = function (ctxKey) {
    var cv = document.getElementById("bf5-draw-canvas"); if (!cv) return;
    var all = b5Get("bf5-drawings", {});
    try { all[ctxKey] = cv.toDataURL("image/jpeg", 0.72); b5Set("bf5-drawings", all); } catch (e) {}
    var s = document.getElementById("bf5-draw-status"); if (s) s.textContent = "Drawing saved for this lecture.";
  };
  window.bf5DrawErase = function (ctxKey) {
    var all = b5Get("bf5-drawings", {}); delete all[ctxKey]; b5Set("bf5-drawings", all);
    bf5DrawClear();
    var s = document.getElementById("bf5-draw-status"); if (s) s.textContent = "Saved drawing removed.";
  };
  /* ---- 28. Note templates ---- */
  window.bf5SaveNote = function (ctxKey) {
    var fields = ["rule", "holding", "ownwords", "example", "trap", "questions"];
    var all = b5Get("bf5-notes", {});
    var rec = all[ctxKey] || {};
    fields.forEach(function (f) { var el = document.getElementById("bf5-note-" + f); if (el) rec[f] = el.value; });
    rec.ts = Date.now();
    all[ctxKey] = rec; b5Set("bf5-notes", all);
    var s = document.getElementById("bf5-note-status"); if (s) s.textContent = "Notes saved for this lecture.";
  };
  window.bf5ExportNote = function (ctxKey, label) {
    var rec = b5Get("bf5-notes", {})[ctxKey] || {};
    var names = { rule: "Main rule", holding: "Key case / holding", ownwords: "In my own words", example: "Worked example", trap: "Exam trap", questions: "Questions I still have" };
    var body = Object.keys(names).map(function (k) { return "<h2>" + names[k] + "</h2><p>" + b5Esc(rec[k] || "—").replace(/\n/g, "<br>") + "</p>"; }).join("");
    b5Download("barforge-notes-" + ctxKey.replace(/:/g, "-") + ".html",
      '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge Notes</title></head><body style="font-family:Georgia,serif; padding:36px; color:#1c1917; line-height:1.6;"><div><strong>BARFORGE · LECTURE NOTES</strong></div><h1>' + b5Esc(label) + "</h1>" + body + "</body></html>");
  };
  var B5LL_SEL = null; /* chosen lecture inside Lecture Lab: "sid:idx" */
  window.bf5LabPick = function (val) { B5LL_SEL = val; var m = b5Main(); if (m) m.innerHTML = bf5RenderLectureLab(); setTimeout(function () { var c = b5LabCtx(); if (c) b5DrawInit(c.key); }, 60); };
  function b5LabCtx() {
    if (B5LL_SEL) { var p = B5LL_SEL.split(":"); return b5CtxByKey(p[0], parseInt(p[1], 10)); }
    return b5Context();
  }
  function bf5RenderLectureLab() {
    var ctx = b5LabCtx() || b5CtxByKey("civpro", 0);
    var ratings = b5Get("bf5-ratings", {});
    var my = ratings[ctx.key] || {};
    var notes = b5Get("bf5-notes", {})[ctx.key] || {};
    var voice = b5Get("bf5-voicenotes", []).filter(function (n) { return n.ctxKey === ctx.key; });
    var mins = b5ReadingMinutes(ctx);
    var html = b5Head("MASTERY LAB · LECTURE TOOLS", "Lecture Lab — voice, drawing, notes, ratings",
      "Tools that attach to one lecture: record a voice note in your own words, sketch the doctrine, fill the note template, and rate the lecture so you know what to revisit.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Lecture</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; align-items:center;"><select id="bf5-lab-sel" class="bf4-select" onchange="bf5LabPick(this.value)">' +
      (function () {
        var out = "";
        try {
          SUBJECTS_DATA.forEach(function (s) {
            s.chapters.forEach(function (c, ci) {
              var v = s.id + ":" + ci;
              out += '<option value="' + v + '"' + (v === ctx.key ? " selected" : "") + ">" + b5Esc(s.name + " · Ch. " + c.num + " — " + c.title) + "</option>";
            });
          });
        } catch (e) {}
        return out;
      })() + "</select>" +
      '<button class="btn btn-sm" onclick="openSubject(\'' + ctx.sid + "'," + ctx.idx + ",'resources')\">Open this lecture</button>" +
      (mins ? '<span class="pill-badge gold">Reading time ≈ ' + mins + " min (Resources, 200 wpm)</span>" : "") + "</div>" +
      '<div style="display:flex; gap:18px; flex-wrap:wrap; margin-top:12px;">' +
      '<span style="font-size:13px;"><strong>Clarity</strong> — can I follow it? <span style="display:inline-flex; gap:4px; vertical-align:-4px;">' + b5StarRow("clarity", ctx.key, my.clarity || 0) + "</span></span>" +
      '<span style="font-size:13px;"><strong>Difficulty</strong> — how hard is it? <span style="display:inline-flex; gap:4px; vertical-align:-4px;">' + b5StarRow("difficulty", ctx.key, my.difficulty || 0) + "</span></span></div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Low clarity or high difficulty = put this lecture on your revisit list. Your ratings for every lecture are listed at the bottom of this page.</p></div>';
    /* voice notes */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Voice notes — say it in your own words</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Record a short note right after the lecture: the rule as you understand it, the trap you fell for, the question you still have. Notes are stored as audio in this browser and play back here.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><button class="btn btn-primary" id="bf5-voice-btn" onclick="bf5VoiceToggle(\'' + ctx.key + '\')">● Record a voice note</button>' +
      '<span id="bf5-voice-status" style="font-size:12.5px; color:var(--text-muted);"></span></div>' +
      '<audio id="bf5-voice-player" controls style="display:none; width:100%; margin-top:10px;"></audio>' +
      (voice.length ? voice.slice().reverse().map(function (n) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + new Date(n.ts).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " · " + n.secs + ' sec</span><span style="display:flex; gap:6px;"><button class="btn btn-sm" onclick="bf5VoicePlay(\'' + n.id + '\')">Play</button><button class="btn btn-sm" onclick="bf5VoiceRemove(\'' + n.id + '\')">Delete</button></span></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:8px;">No voice notes for this lecture yet.</p>') + "</div>";
    /* drawing pad */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Drawing pad — sketch the doctrine</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Draw the flowchart, the timeline, the parties-and-arrows diagram. Saved per lecture, in this browser.</p>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">' +
      ["#50594F", "#166534", "#1d4ed8", "#b45309", "#1c1917"].map(function (c) { return '<button class="bf5-swatch" style="background:' + c + ';" onclick="bf5DrawColor(\'' + c + '\')" aria-label="Pen color"></button>'; }).join("") +
      '<button class="btn btn-sm" onclick="bf5DrawClear()">Clear</button>' +
      '<button class="btn btn-sm btn-primary" onclick="bf5DrawSave(\'' + ctx.key + '\')">Save drawing</button>' +
      '<button class="btn btn-sm" onclick="bf5DrawErase(\'' + ctx.key + '\')">Remove saved</button>' +
      '<span id="bf5-draw-status" style="font-size:12.5px; color:var(--text-muted); align-self:center;"></span></div>' +
      '<canvas id="bf5-draw-canvas" class="bf5-canvas" width="900" height="420"></canvas></div>';
    /* note template */
    var F = [["rule", "Main rule — state it exactly"], ["holding", "Key case / holding"], ["ownwords", "In my own words"], ["example", "Worked example — apply it once"], ["trap", "Exam trap to watch for"], ["questions", "Questions I still have"]];
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Structured notes — ' + b5Esc(ctx.label) + '</div>' +
      F.map(function (f) {
        return '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">' + f[1] + '<textarea id="bf5-note-' + f[0] + '" class="bf2-textarea" rows="2" style="margin-top:4px;">' + b5Esc(notes[f[0]] || "") + "</textarea></label>";
      }).join("") +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;"><button class="btn btn-primary" onclick="bf5SaveNote(\'' + ctx.key + '\')">Save notes</button>' +
      '<button class="btn" onclick="bf5ExportNote(\'' + ctx.key + "','" + b5Esc(ctx.label).replace(/'/g, "") + '\')">Export notes (print-ready file)</button>' +
      '<span id="bf5-note-status" style="font-size:12.5px; color:var(--text-muted); align-self:center;"></span></div></div>';
    /* ratings across lectures */
    var ratedKeys = Object.keys(ratings).filter(function (k) { return ratings[k].clarity || ratings[k].difficulty; });
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Your lecture ratings — the revisit list</div>' +
      (ratedKeys.length ? ratedKeys.map(function (k) {
        var p = k.split(":"), c2 = b5CtxByKey(p[0], parseInt(p[1], 10));
        var r2 = ratings[k];
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b5Esc(c2 ? c2.label : k) + '</span><span style="font-size:13px;">Clarity ' + (r2.clarity ? "★".repeat(r2.clarity) : "—") + " · Difficulty " + (r2.difficulty ? "★".repeat(r2.difficulty) : "—") + "</span></div>";
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No lectures rated yet — rate clarity and difficulty above and they collect here.</p>') + "</div>";
    return html;
  }

  /* ==========================================================================
     DAILY REVIEW QUEUE — 3. SPACED QUEUE · 45. MISTAKE SCHEDULER
     Intervals on the forgetting curve: a miss is due again after
     1 day, then 3, 7, 14, 30 days of correct answers.
     ========================================================================== */
  var B5_INTERVALS = [1, 3, 7, 14, 30];
  function b5Schedule() { return b5Get("bf5-schedule", {}); }
  function b5DueItems() {
    var sched = b5Schedule(), now = Date.now(), due = [];
    var missed = b5Missed();
    missed.forEach(function (m) {
      var s = sched[m.qid];
      var dueAt = s ? s.due : (m.ts || now) + 86400000;
      if (dueAt <= now) due.push({ qid: m.qid, label: m.label, sname: m.sname, chNum: m.chNum, stem: m.stem, options: m.options, correct: (m.correct || [])[0], explanation: m.explanation, stage: s ? s.stage : 0, dueAt: dueAt, missedAt: m.ts });
    });
    /* weak doctrines with no missed copy still surface as review topics */
    var stats = b5Stats();
    var topics = Object.keys(stats).map(function (k) { return stats[k]; }).filter(function (t) { return t.wrong > 0; })
      .sort(function (a, b) { return (a.attempts - a.wrong) / a.attempts - (b.attempts - b.wrong) / b.attempts; });
    return { due: due, topics: topics };
  }
  window.bf5QueueDrill = function () {
    var d = b5DueItems();
    var set = d.due.slice(0, 10).map(function (m) {
      return { id: m.qid + "-f5q", tag: (m.sname || "") + " · " + (m.label || ""), stem: m.stem, options: m.options, correct: m.correct, explanation: m.explanation || "", source: b5SourceFor("") };
    });
    if (!set.length) {
      /* nothing due: fresh spaced set from weakest subject */
      var topics = d.topics;
      var sid = topics.length ? topics[0].sid : "civpro";
      set = b5Pool(sid, 3, 4).slice(0, 10);
    }
    if (set.length) bf5StartRun("Daily review queue", "Spaced review", set);
  };
  window.bf5SchedAnswer = function (qid, correct) {
    var sched = b5Schedule();
    var s = sched[qid] || { stage: 0 };
    if (correct) { s.stage = Math.min(B5_INTERVALS.length - 1, s.stage + 1); }
    else { s.stage = 0; }
    s.due = Date.now() + B5_INTERVALS[s.stage] * 86400000;
    s.last = Date.now();
    sched[qid] = s; b5Set("bf5-schedule", sched);
    var m = b5Main(); if (m && STATE.deskView === "reviewqueue") m.innerHTML = bf5RenderReviewQueue();
  };
  function bf5RenderReviewQueue() {
    var d = b5DueItems();
    var sched = b5Schedule();
    var upcoming = Object.keys(sched).map(function (qid) { return { qid: qid, s: sched[qid] }; })
      .filter(function (x) { return x.s.due > Date.now(); }).sort(function (a, b) { return a.s.due - b.s.due; }).slice(0, 12);
    var html = b5Head("MASTERY LAB · SPACED REPETITION", "Daily Spaced Review Queue",
      "Anki-style, built from your own answers: every question you have missed comes back on the forgetting curve — after 1 day, then 3, 7, 14, and 30 days of getting it right. Miss it again and it restarts at 1 day.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;">' +
      '<span class="serif-h3">Due today: ' + d.due.length + ' item' + (d.due.length === 1 ? "" : "s") + '</span>' +
      '<button class="btn btn-primary" onclick="bf5QueueDrill()">' + (d.due.length ? "Start today's queue" : "Drill my weakest subject") + "</button></div>" +
      (d.due.length ? d.due.slice(0, 8).map(function (m) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b5Esc(m.sname || "") + "</strong> · " + b5Esc(m.label || "") + '<br><span style="color:var(--text-muted); font-size:12.5px;">' + b5Esc(String(m.stem || "").replace(/^\d+\.\s*/, "").slice(0, 110)) + '…</span></span><span class="pill-badge">Stage ' + (m.stage + 1) + " of 5</span></div>";
      }).join("") : '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">Nothing is due. Missed questions appear here the day after you miss them, and correct answers in Tests move them along the curve automatically when you mark them below.</p>') + "</div>";
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Mistake Review Scheduler</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Mark a due item honestly — the schedule, not willpower, decides when you see it again.</p>' +
      (d.due.length ? d.due.slice(0, 6).map(function (m) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b5Esc(m.label || m.qid) + '</span><span style="display:flex; gap:6px;"><button class="btn btn-sm" onclick="bf5SchedAnswer(\'' + m.qid + '\',true)">I know it now → +' + B5_INTERVALS[Math.min(4, m.stage + 1)] + 'd</button><button class="btn btn-sm" onclick="bf5SchedAnswer(\'' + m.qid + '\',false)">Still shaky → tomorrow</button></span></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No items to schedule right now.</p>') +
      (upcoming.length ? '<div class="eyebrow" style="margin-top:14px;">COMING UP</div>' + upcoming.map(function (x) {
        return '<div class="bf-task-row"><span style="font-size:13px;">' + b5Esc(x.qid) + '</span><span class="pill-badge">' + new Date(x.s.due).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }) + " · stage " + (x.s.stage + 1) + "</span></div>";
      }).join("") : "") + "</div>";
    if (d.topics.length) {
      html += '<div class="card" style="padding:16px;"><div class="serif-h3">Weakest doctrines feeding this queue</div>' +
        d.topics.slice(0, 5).map(function (t) {
          var acc = Math.round((t.attempts - t.wrong) / t.attempts * 100);
          return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b5Esc(t.sname) + "</strong> · " + b5Esc(t.label) + '</span><span class="pill-badge burgundy">' + acc + "% · " + t.wrong + " missed</span></div>";
        }).join("") + '<div style="margin-top:10px;"><button class="btn btn-sm" onclick="bfGo(\'weak\')">Open Weak Areas</button> <button class="btn btn-sm" onclick="bfGo(\'missed\')">Open Missed-Question Review</button></div></div>';
    }
    return html;
  }

  /* ==========================================================================
     PROGRESS LAB — 13 · 14 · 20 · 32 · 36 · 46
     ========================================================================== */
  function bf5RenderProgressLab() {
    var answers = b5AllAnswers();
    var target = b5Get("bf5-target", { pct: 75 });
    var html = b5Head("MASTERY LAB · PROGRESS", "Progress Lab — target, charts, sessions, mistakes",
      "Your goal score, your scores over time, what each focus session actually produced, the week's mistake patterns, and how your confidence lines up with your accuracy.");
    /* 14. target score tracker */
    var last200 = answers.slice(-200);
    var curAcc = last200.length ? Math.round(last200.filter(function (e) { return e.correct; }).length / last200.length * 100) : null;
    var casesDone = 0; try { casesDone = STATE.completedCases.size; } catch (e) {}
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Target Score Tracker</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">NextGen scores run from 500 to 750. New York&rsquo;s passing score is TBA. Set the practice accuracy you want to hold across your most recent 200 answers — sustained accuracy at or above your target is the signal that the doctrine is learned, not just seen.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><label style="font-size:13px; font-weight:600;">Target accuracy <input id="bf5-target-pct" type="number" min="40" max="100" value="' + target.pct + '" style="width:70px; padding:6px 8px; border:1px solid var(--border-strong); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"> %</label>' +
      '<button class="btn btn-primary btn-sm" onclick="bf5SaveTarget()">Save target</button>' +
      '<span class="pill-badge' + (curAcc != null && curAcc >= target.pct ? " gold" : " burgundy") + '">Current (last 200): ' + (curAcc == null ? "no answers yet" : curAcc + "%") + "</span>" +
      '<span class="pill-badge">Cases: ' + casesDone + " / " + bfCaseTotals().total + "</span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + (curAcc || 0) + '%;"></div></div>' +
      '<div style="font-size:12px; color:var(--text-muted);">Target line: ' + target.pct + '% · ' + (curAcc == null ? "answer questions anywhere in BarForge and this fills in." : curAcc >= target.pct ? "you are at or above target — hold it while coverage grows." : "you are " + (target.pct - curAcc) + " points below target — the review queue and weakest-doctrine work close that gap fastest.") + "</div></div>";
    /* 36. score history chart */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Score History — accuracy and volume by day</div>' + b5ScoreChart(answers) + "</div>";
    /* 20. focus session stats */
    var sessions = b5Get("bf4-sessions", []).slice().reverse();
    var cur = b5Get("bf4-session-cur", null);
    function sessRow(s, isCur) {
      var inWin = answers.filter(function (e) { return e.ts >= s.start && e.ts <= (s.last || s.start) + 60000; });
      var acc = inWin.length ? Math.round(inWin.filter(function (e) { return e.correct; }).length / inWin.length * 100) : null;
      return '<div class="bf-task-row"><span style="font-size:13.5px;">' + new Date(s.start).toLocaleString([], { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + (isCur ? " · in progress" : "") + '</span><span style="font-size:13px;">' + inWin.length + " answered · " + (acc == null ? "—" : acc + "% accuracy") + "</span></div>";
    }
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Focus Session Stats</div>' +
      ((cur && cur.start ? sessRow(cur, true) : "") + (sessions.length ? sessions.slice(0, 8).map(function (s) { return sessRow(s, false); }).join("") : "") ||
        '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Sessions appear here as you study — each row counts the questions answered inside that session and its accuracy.</p>') +
      '<div style="margin-top:8px;"><button class="btn btn-sm" onclick="bfGo4(\'sessions\')">Full session history</button></div></div>';
    /* 13. weekly mistake report */
    var missed = b5Missed();
    var weekAgo = Date.now() - 7 * 86400000;
    var recent = missed.filter(function (m) { return (m.ts || 0) >= weekAgo; });
    var pool = recent.length >= 3 ? recent : missed;
    var groups = {};
    pool.forEach(function (m) { var k = (m.sname || "?") + " · " + (m.label || "General"); groups[k] = groups[k] || { n: 0, ex: m }; groups[k].n++; });
    var top = Object.keys(groups).map(function (k) { return { k: k, n: groups[k].n, ex: groups[k].ex }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 5);
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Weekly Mistake Report — your top 5 patterns</div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">' + (recent.length >= 3 ? "From this week's " + recent.length + " missed questions." : "Not enough misses this week yet — showing your all-time patterns (" + pool.length + " missed on file).") + "</p>" +
      (top.length ? top.map(function (t, i) {
        return '<div style="margin-top:10px;"><div style="font-size:13.5px;"><strong>' + (i + 1) + ". " + b5Esc(t.k) + '</strong> <span class="pill-badge burgundy">' + t.n + " miss" + (t.n === 1 ? "" : "es") + '</span></div>' +
          '<div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">Example: ' + b5Esc(String(t.ex.stem || "").replace(/^\d+\.\s*/, "").slice(0, 150)) + '…</div>' +
          '<div style="font-size:12.5px; color:var(--text-muted);">Rule to re-learn: ' + b5Esc(String(t.ex.rule || "").slice(0, 200)) + "</div></div>";
      }).join("") : '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">No missed questions on file — your patterns will appear here as soon as the Tests tabs record misses.</p>') +
      '<div style="margin-top:10px;"><button class="btn btn-sm" onclick="bfGo(\'missed\')">Drill the misses</button></div></div>';
    /* 46 + 32 */
    var confGroups = { sure: { n: 0, c: 0 }, somewhat: { n: 0, c: 0 }, guessing: { n: 0, c: 0 } };
    answers.forEach(function (e) { var g = confGroups[e.conf || "somewhat"]; if (g) { g.n++; if (e.correct) g.c++; } });
    var ratings = b5Get("bf5-expratings", {});
    var rVals = Object.keys(ratings).map(function (k) { return ratings[k]; });
    var rAvg = rVals.length ? (rVals.reduce(function (a, b) { return a + b; }, 0) / rVals.length).toFixed(1) : null;
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Confidence &amp; Explanations</div>' +
      '<div class="bf-two-col" style="margin-top:8px;"><div><div class="eyebrow">CONFIDENCE CALIBRATION (46)</div>' +
      ["sure", "somewhat", "guessing"].map(function (k) {
        var g = confGroups[k];
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + (k === "sure" ? "Sure" : k === "somewhat" ? "Somewhat sure" : "Guessing") + '</span><span style="font-size:13px;">' + (g.n ? g.c + " / " + g.n + " correct (" + Math.round(g.c / g.n * 100) + "%)" : "no answers tagged yet") + "</span></div>";
      }).join("") +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Healthy calibration: “sure” near 90%+, “guessing” near chance. Sure-and-wrong is the expensive cell — it means a rule feels learned when it is not.</p></div>' +
      '<div><div class="eyebrow">EXPLANATION RATINGS (32)</div>' +
      '<p style="font-size:13.5px; margin-top:4px;">' + (rAvg ? "Average helpfulness: <strong>" + rAvg + " / 5</strong> across " + rVals.length + " rated explanations (rated inside Mastery Lab question sets)." : "No explanations rated yet — after any answer in a Mastery Lab set, rate the explanation 1–5 and the average lands here. Low-rated explanations are the ones to re-read slowly, not skim.") + "</p></div></div></div>";
    return html;
  }
  window.bf5SaveTarget = function () {
    var el = document.getElementById("bf5-target-pct");
    var v = el ? Math.max(40, Math.min(100, parseInt(el.value, 10) || 75)) : 75;
    b5Set("bf5-target", { pct: v });
    var m = b5Main(); if (m) m.innerHTML = bf5RenderProgressLab();
  };
  function b5ScoreChart(answers) {
    if (!answers.length) return '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">No answers recorded yet. Every checked answer in the Tests tabs and every Mastery Lab set adds a day to this chart.</p>';
    var byDay = {};
    answers.forEach(function (e) { var k = e.day || b5DayKey(e.ts || Date.now()); byDay[k] = byDay[k] || { n: 0, c: 0 }; byDay[k].n++; if (e.correct) byDay[k].c++; });
    var days = Object.keys(byDay).sort().slice(-14);
    var W = 640, H = 150, maxN = Math.max.apply(null, days.map(function (d) { return byDay[d].n; }).concat([1]));
    var pts = days.map(function (d, i) {
      var x = days.length === 1 ? W / 2 : 30 + i * (W - 60) / (days.length - 1);
      var acc = byDay[d].c / byDay[d].n;
      return { x: x, y: 15 + (1 - acc) * 95, d: d, acc: Math.round(acc * 100), n: byDay[d].n };
    });
    var line = pts.map(function (p) { return p.x.toFixed(0) + "," + p.y.toFixed(0); }).join(" ");
    var bars = pts.map(function (p) {
      var h = Math.max(3, p.n / maxN * 26);
      return '<rect x="' + (p.x - 9) + '" y="' + (H - 8 - h) + '" width="18" height="' + h + '" fill="var(--accent-gold)" opacity="0.55"><title>' + p.d + " · " + p.n + " answered</title></rect>";
    }).join("");
    var dots = pts.map(function (p) {
      return '<circle cx="' + p.x + '" cy="' + p.y + '" r="4" fill="var(--accent-burgundy)"><title>' + p.d + " · " + p.acc + "% of " + p.n + "</title></circle>" +
        '<text x="' + p.x + '" y="' + (p.y - 9) + '" text-anchor="middle" font-size="10" fill="var(--text-secondary)">' + p.acc + "%</text>" +
        '<text x="' + p.x + '" y="' + (H - 0) + '" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">' + p.d.slice(5) + "</text>";
    }).join("");
    return '<svg viewBox="0 0 ' + W + " " + H + '" style="width:100%; height:auto; margin-top:10px;" role="img" aria-label="Score history chart">' +
      '<line x1="30" y1="110" x2="' + (W - 30) + '" y2="110" stroke="var(--border-strong)" stroke-width="1"/>' + bars +
      '<polyline points="' + line + '" fill="none" stroke="var(--accent-burgundy)" stroke-width="2.5"/>' + dots + "</svg>" +
      '<p style="font-size:12px; color:var(--text-muted);">Line: daily accuracy · Gold bars: questions answered that day · Last ' + days.length + " study day(s), " + answers.length + " answers total.</p>";
  }

  /* ==========================================================================
     4. BUBBLE-SHEET EXAM VIEW — mark every bubble first, submit once,
     exactly like filling the real answer sheet before time is called.
     ========================================================================== */
  var B5BUBBLE = null;
  window.bf5BubbleStart = function () {
    var sel = document.getElementById("bf5-bubble-subject");
    var sid = sel ? sel.value : "civpro";
    var set = [];
    if (sid === "mixed") {
      try { SUBJECTS_DATA.forEach(function (s) { set = set.concat(b5Pool(s.id, 2, 2)); }); } catch (e) {}
      set = b5Shuffle(set, Date.now() % 99991).slice(0, 20);
    } else set = b5Pool(sid, 4, 5).slice(0, 20);
    B5BUBBLE = { set: set, picks: {}, submitted: false, startedAt: Date.now() };
    var m = b5Main(); if (m) m.innerHTML = bf5RenderBubble();
  };
  window.bf5BubblePick = function (qi, oi) {
    if (!B5BUBBLE || B5BUBBLE.submitted) return;
    B5BUBBLE.picks[qi] = oi;
    var m = b5Main(); if (m) m.innerHTML = bf5RenderBubble();
  };
  window.bf5BubbleSubmit = function () {
    if (!B5BUBBLE) return;
    B5BUBBLE.submitted = true;
    var ms = Math.round((Date.now() - B5BUBBLE.startedAt) / B5BUBBLE.set.length);
    B5BUBBLE.set.forEach(function (q, qi) {
      var correct = B5BUBBLE.picks[qi] === q.correct;
      q._wasCorrect = correct;
      b5LogAdd({ ts: Date.now(), day: b5DayKey(Date.now()), qid: q.id, tag: "Bubble sheet", subject: q.subject || null, correct: correct, ms: ms, conf: "somewhat" });
    });
    var m = b5Main(); if (m) m.innerHTML = bf5RenderBubble();
    window.scrollTo({ top: 0 });
  };
  function bf5RenderBubble() {
    var html = b5Head("MASTERY LAB · EXAM CRAFT", "Bubble-Sheet Exam View",
      "Twenty questions on one answer sheet, the way the real exam feels: read, decide, fill the bubble, move on — no feedback until you submit the whole sheet. Unanswered bubbles count as wrong, so never leave one empty.");
    if (!B5BUBBLE) {
      html += '<div class="card" style="padding:16px;"><label style="font-size:13px; font-weight:600;">Subject<br><select id="bf5-bubble-subject" class="bf4-select" style="margin-top:6px;">' +
        '<option value="mixed">Mixed — all subjects</option>' +
        (function () { try { return SUBJECTS_DATA.map(function (s) { return '<option value="' + s.id + '">' + b5Esc(s.name) + "</option>"; }).join(""); } catch (e) { return ""; } })() +
        '</select></label><div style="margin-top:12px;"><button class="btn btn-primary" onclick="bf5BubbleStart()">Start a 20-question sheet</button></div></div>';
      return html;
    }
    var r = B5BUBBLE;
    var answered = Object.keys(r.picks).length;
    if (r.submitted) {
      var right = r.set.filter(function (q) { return q._wasCorrect; }).length;
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><span class="serif-h3">Sheet scored: ' + right + " / " + r.set.length + " (" + Math.round(right / r.set.length * 100) + '%)</span>' +
        '<div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bf5BubbleStartNew()">New sheet</button><button class="btn" onclick="bfGo(\'missed\')">Review the misses</button></div></div>';
    } else {
      html += '<div class="card" style="padding:12px 16px; margin-bottom:12px; display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;"><span style="font-size:13.5px;"><strong>' + answered + " / " + r.set.length + '</strong> bubbles filled</span><button class="btn btn-primary btn-sm" onclick="bf5BubbleSubmit()">Submit the whole sheet</button></div>';
    }
    r.set.forEach(function (q, qi) {
      html += '<div class="card" style="padding:15px; margin-bottom:10px;"><div style="display:flex; gap:6px; flex-wrap:wrap;"><span class="pill-badge burgundy">' + b5Esc(q.tag || "") + '</span><span class="pill-badge">Source: ' + b5Esc(q.source || "") + '</span></div>' +
        '<p style="font-size:14.5px; line-height:1.6; margin-top:8px;"><strong>' + (qi + 1) + ".</strong> " + b5Esc(q.stem) + '</p><div class="bf5-bubbles">';
      q.options.forEach(function (opt, oi) {
        var cls = "bf5-bubble";
        if (r.picks[qi] === oi) cls += " picked";
        if (r.submitted && oi === q.correct) cls += " right";
        if (r.submitted && r.picks[qi] === oi && oi !== q.correct) cls += " wrong";
        html += '<button class="' + cls + '" onclick="bf5BubblePick(' + qi + "," + oi + ')"><span class="bf5-bubble-dot">' + "ABCDEF"[oi] + '</span><span class="bf5-bubble-text">' + b5Esc(opt) + "</span></button>";
      });
      html += "</div>";
      if (r.submitted) html += '<div style="font-size:13px; line-height:1.6; margin-top:8px; color:var(--text-secondary);">' + (q._wasCorrect ? "<strong>Correct.</strong> " : "<strong>Not correct.</strong> ") + b5Esc(q.explanation || "") + "</div>";
      html += "</div>";
    });
    return html;
  }
  window.bf5BubbleStartNew = function () { B5BUBBLE = null; var m = b5Main(); if (m) m.innerHTML = bf5RenderBubble(); };

  /* ==========================================================================
     RULE TRAINERS — 5. RULE vs FACT · 25. RULE APPLICATION SCENARIOS
     ========================================================================== */
  var B5_RULEFACT = [
    { t: "A federal court sitting in diversity applies state substantive law and federal procedural law.", k: "rule", w: "A pure statement of law — no parties, no events. This is the Erie rule itself." },
    { t: "Because the crash happened in Pennsylvania and the suit is in federal court on diversity, the court applies Pennsylvania's rule on who counts as a trespasser.", k: "fact", w: "The rule is being fitted to one case's facts — an application, not the rule standing alone." },
    { t: "Consequential damages are recoverable only if the loss was foreseeable to the breaching party when the contract was made.", k: "rule", w: "Hadley's foreseeability limit, stated as law with no facts attached." },
    { t: "The carrier never knew the mill had no spare shaft, so the mill's lost profits were not foreseeable and cannot be recovered.", k: "fact", w: "Hadley's rule applied to the mill and the carrier — an application." },
    { t: "A defendant owes a duty of care only to foreseeable plaintiffs within the zone of danger.", k: "rule", w: "Cardozo's Palsgraf duty rule, stated in the abstract." },
    { t: "Mrs. Palsgraf stood far down the platform and nothing about the package suggested danger to her, so the railroad owed her no duty.", k: "fact", w: "The zone-of-danger rule applied to one plaintiff on one platform." },
    { t: "Hearsay is an out-of-court statement offered to prove the truth of the matter asserted.", k: "rule", w: "The FRE 801(c) definition — a rule." },
    { t: "The officer's report is offered to show the light was red, so it is hearsay unless an exception applies.", k: "fact", w: "The definition applied to a specific piece of evidence." },
    { t: "A stop requires reasonable suspicion; a frisk requires reasonable suspicion that the person is armed and dangerous.", k: "rule", w: "Terry's two-step standard, stated as law." },
    { t: "The officer saw the suspect repeatedly pace past the store window and confer with two others, which gave reasonable suspicion for a stop.", k: "fact", w: "Terry's standard applied to observed conduct." },
    { t: "An acceptance that adds new terms is a counteroffer at common law.", k: "rule", w: "The mirror-image rule, standing alone." },
    { t: "Because the reply added an arbitration clause, under common law it operated as a counteroffer rather than an acceptance.", k: "fact", w: "The mirror-image rule applied to one reply." }
  ];
  var B5RF = { i: 0, score: 0, answered: false };
  window.bf5RfAnswer = function (k) {
    if (B5RF.answered) return;
    var item = B5_RULEFACT[B5RF.i];
    B5RF.answered = true;
    B5RF.lastRight = k === item.k;
    if (B5RF.lastRight) B5RF.score++;
    b5LogAdd({ ts: Date.now(), day: b5DayKey(Date.now()), qid: "rulefact-" + B5RF.i, tag: "Rule vs Fact", subject: null, correct: B5RF.lastRight, ms: 0, conf: "somewhat" });
    var m = b5Main(); if (m) m.innerHTML = bf5RenderTrainers();
  };
  window.bf5RfNext = function () { B5RF.i = (B5RF.i + 1) % B5_RULEFACT.length; B5RF.answered = false; var m = b5Main(); if (m) m.innerHTML = bf5RenderTrainers(); };
  var B5_SCENARIOS = [
    { title: "Diversity citizenship", facts: "Ana, domiciled in New Jersey, sues a corporation incorporated in Delaware with its headquarters and all senior officers in New York, for $120,000 in federal court.", opts: ["No diversity — the corporation is a New York citizen like any New Yorker", "Diversity exists: the corporation is a citizen of Delaware and New York, Ana of New Jersey, and the amount exceeds $75,000", "Diversity fails because the amount is under the corporate threshold"], correct: 1, why: "A corporation is a citizen of its state of incorporation AND its principal place of business (nerve center — Hertz). DE + NY vs. NJ is complete diversity, and $120,000 clears § 1332." },
    { title: "Excited utterance", facts: "Seconds after a stabbing, while still bleeding and shaking, the victim shouts to a bystander, 'Marcus did this — he ran toward the tracks!'", opts: ["Inadmissible hearsay, no exception fits", "Admissible as a present sense impression only", "Admissible as an excited utterance under FRE 803(2)"], correct: 2, why: "A statement relating to a startling event, made while under the stress of excitement it caused, is an excited utterance — no unavailability needed." },
    { title: "Mailbox rule", facts: "An offer letter says nothing about how acceptance must arrive. The offeree mails a signed acceptance on Tuesday; the offeror mails a revocation on Wednesday that arrives Friday; the acceptance arrives Saturday.", opts: ["No contract — the revocation was mailed first in time that matters", "A contract formed on Tuesday, when the acceptance was dispatched", "A contract forms only when the acceptance is read"], correct: 1, why: "Under the mailbox rule, a properly dispatched acceptance is effective on dispatch, before the later-mailed revocation can take effect (a revocation works only on receipt)." },
    { title: "Terry frisk", facts: "An officer with reasonable suspicion stops a man believed to be casing a store. The officer has no reason to think the man is armed, but frisks him 'as routine' and finds a pistol.", opts: ["The frisk was valid — every stop allows a frisk", "The frisk exceeded Terry: a frisk needs its own reasonable suspicion that the person is armed and dangerous", "The stop itself was invalid"], correct: 1, why: "Terry is two steps: stop on reasonable suspicion of crime; frisk only on reasonable suspicion the person is armed and dangerous. 'Routine' is not a substitute." },
    { title: "UCC firm offer", facts: "A merchant signs a writing promising to hold an offer open for 60 days. No consideration is paid. On day 30 the merchant revokes; the buyer accepts on day 40.", opts: ["Revocation effective — firm offers need consideration", "The offer was irrevocable for the stated period under UCC § 2-205, so the day-40 acceptance forms a contract", "The offer lapsed after a reasonable time of 10 days"], correct: 1, why: "UCC § 2-205: a merchant's signed written firm offer is irrevocable for the time stated (up to 3 months) without consideration." },
    { title: "Substantial performance", facts: "A builder installs a different brand of pipe that is identical in quality, price, and function to the brand the contract named, by innocent oversight.", opts: ["Material breach — the owner may refuse all payment", "Substantial performance under Jacob & Youngs v. Kent: the owner must pay the contract price minus any proven difference in value", "Perfect tender applies, so the owner may reject"], correct: 1, why: "At common law, an innocent, trivial deviation is substantial performance, not material breach. Perfect tender is the UCC goods rule, not the construction rule." },
    { title: "NY good-faith exception", facts: "In a New York state prosecution, officers execute a warrant they reasonably believed valid; the warrant is later held to lack probable cause.", opts: ["The evidence comes in under the federal Leon good-faith exception", "The evidence is suppressed — New York rejects Leon under People v. Bigelow", "The evidence comes in if the officers testify they acted carefully"], correct: 1, why: "New York's constitution gives greater protection here: People v. Bigelow rejects the Leon good-faith exception, so the defective-warrant evidence is suppressed." },
    { title: "Supplemental jurisdiction limit", facts: "In a diversity-only case, the plaintiff tries to add a claim against a third-party defendant joined under Rule 14 that shares the same facts but destroys no diversity on its own.", opts: ["§ 1367(b) bars the plaintiff's claim against a Rule 14 party in a diversity-only case", "Supplemental jurisdiction always covers same-facts claims", "The claim proceeds because Rule 14 is mandatory"], correct: 0, why: "28 U.S.C. § 1367(b): in diversity-only cases, no supplemental jurisdiction over claims by plaintiffs against parties joined under Rules 14, 19, 20, or 24 when it would defeat complete diversity policy." }
  ];
  var B5SC = { i: 0, picked: null, score: 0, done: 0 };
  window.bf5ScPick = function (oi) {
    if (B5SC.picked != null) return;
    B5SC.picked = oi;
    var item = B5_SCENARIOS[B5SC.i];
    var right = oi === item.correct;
    if (right) B5SC.score++;
    B5SC.done++;
    b5LogAdd({ ts: Date.now(), day: b5DayKey(Date.now()), qid: "scenario-" + B5SC.i, tag: "Rule Application", subject: null, correct: right, ms: 0, conf: "somewhat" });
    var m = b5Main(); if (m) m.innerHTML = bf5RenderTrainers();
  };
  window.bf5ScNext = function () { B5SC.i = (B5SC.i + 1) % B5_SCENARIOS.length; B5SC.picked = null; var m = b5Main(); if (m) m.innerHTML = bf5RenderTrainers(); };
  function bf5RenderTrainers() {
    var rf = B5_RULEFACT[B5RF.i];
    var html = b5Head("MASTERY LAB · PRECISION", "Rule Trainers — rule, or rule applied?",
      "Half of bar-exam error is classification error: mistaking a fact-bound conclusion for the rule itself. Train the distinction, then apply rules to fresh facts with instant feedback.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Rule vs. Fact Trainer</div>' +
      '<div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">Statement ' + (B5RF.i + 1) + " of " + B5_RULEFACT.length + " · Score " + B5RF.score + "</div>" +
      '<p style="font-size:15.5px; line-height:1.65; margin-top:10px;">“' + b5Esc(rf.t) + '”</p>' +
      (B5RF.answered
        ? '<div style="margin-top:10px; padding:11px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.6;">' + (B5RF.lastRight ? "<strong>Correct.</strong> " : "<strong>Not quite.</strong> ") + b5Esc(rf.w) + '</div><div style="margin-top:10px;"><button class="btn btn-primary btn-sm" onclick="bf5RfNext()">Next statement</button></div>'
        : '<div style="display:flex; gap:8px; margin-top:12px;"><button class="btn btn-primary" onclick="bf5RfAnswer(\'rule\')">This is a RULE</button><button class="btn" onclick="bf5RfAnswer(\'fact\')">This is an APPLICATION to facts</button></div>') + "</div>";
    var sc = B5_SCENARIOS[B5SC.i];
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Rule Application Scenarios</div>' +
      '<div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">Scenario ' + (B5SC.i + 1) + " of " + B5_SCENARIOS.length + " · " + b5Esc(sc.title) + " · Score " + B5SC.score + " / " + B5SC.done + "</div>" +
      '<p style="font-size:14.5px; line-height:1.65; margin-top:10px;">' + b5Esc(sc.facts) + '</p><div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">' +
      sc.opts.map(function (o, oi) {
        var style = "";
        if (B5SC.picked != null) { if (oi === sc.correct) style = "background:rgba(46,125,50,.16); border-color:#2e7d32;"; else if (oi === B5SC.picked) style = "background:rgba(183,28,28,.14); border-color:#b71c1c;"; }
        return '<button class="btn" style="text-align:left; white-space:normal; line-height:1.5; ' + style + '" ' + (B5SC.picked != null ? "disabled" : 'onclick="bf5ScPick(' + oi + ')"') + "><strong>" + "ABC"[oi] + ".</strong> " + b5Esc(o) + "</button>";
      }).join("") + "</div>" +
      (B5SC.picked != null ? '<div style="margin-top:10px; padding:11px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.6;">' + (B5SC.picked === sc.correct ? "<strong>Correct.</strong> " : "<strong>Not correct.</strong> ") + b5Esc(sc.why) + '</div><div style="margin-top:10px;"><button class="btn btn-primary btn-sm" onclick="bf5ScNext()">Next scenario</button></div>' : "") + "</div>";
    return html;
  }

  /* ==========================================================================
     CASE MATCHER & COMPARE — 6. MATCHER · 24. COMPARISON VIEW
     Built from the real assigned briefs (window.CASE_BRIEFS).
     ========================================================================== */
  var B5MATCH = null;
  function b5BriefPool() {
    try { return (window.CASE_BRIEFS || []).filter(function (b) { return b.name && (b.rule || b.holding); }); } catch (e) { return []; }
  }
  window.bf5MatchNew = function () {
    var subjSel = document.getElementById("bf5-match-subject");
    var subj = subjSel ? subjSel.value : "";
    var pool = b5BriefPool();
    if (subj) pool = pool.filter(function (b) { return b.subject === subj; });
    if (pool.length < 4) pool = b5BriefPool();
    var picked = b5Shuffle(pool, Date.now() % 999983).slice(0, 5);
    var holdings = b5Shuffle(picked.map(function (b) { return b.name; }), (Date.now() % 99991) + 3);
    B5MATCH = { cases: picked, order: holdings, selCase: null, pairs: {}, checked: false, score: 0 };
    var m = b5Main(); if (m) m.innerHTML = bf5RenderCaseMatch();
  };
  window.bf5MatchPickCase = function (name) { if (B5MATCH && !B5MATCH.checked) { B5MATCH.selCase = name; var m = b5Main(); if (m) m.innerHTML = bf5RenderCaseMatch(); } };
  window.bf5MatchPickHolding = function (name) {
    if (!B5MATCH || B5MATCH.checked || !B5MATCH.selCase) return;
    /* the holding column is shuffled by case name key: pairing name->name means the student matched case to its own holding text */
    B5MATCH.pairs[B5MATCH.selCase] = name;
    B5MATCH.selCase = null;
    var m = b5Main(); if (m) m.innerHTML = bf5RenderCaseMatch();
  };
  window.bf5MatchCheck = function () {
    if (!B5MATCH) return;
    B5MATCH.checked = true;
    B5MATCH.score = B5MATCH.cases.filter(function (b) { return B5MATCH.pairs[b.name] === b.name; }).length;
    b5LogAdd({ ts: Date.now(), day: b5DayKey(Date.now()), qid: "casematch-" + Date.now(), tag: "Case Matcher", subject: null, correct: B5MATCH.score >= 4, ms: 0, conf: "somewhat" });
    var m = b5Main(); if (m) m.innerHTML = bf5RenderCaseMatch();
  };
  var B5CMP = { a: null, b: null };
  window.bf5CmpPick = function (which, name) {
    B5CMP[which] = name;
    var m = b5Main(); if (m) m.innerHTML = bf5RenderCaseMatch();
  };
  function bf5RenderCaseMatch() {
    var pool = b5BriefPool();
    var subjects = [];
    pool.forEach(function (b) { if (subjects.indexOf(b.subject) === -1) subjects.push(b.subject); });
    var html = b5Head("MASTERY LAB · CASES", "Case Matcher & Case Comparison",
      "Exam questions test holdings, not names. Match each case to its holding from memory — then put two similar cases side by side and see exactly where they split.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Case Name Matcher</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; align-items:center;"><select id="bf5-match-subject" class="bf4-select"><option value="">All subjects</option>' +
      subjects.map(function (s) { return '<option value="' + b5Esc(s) + '">' + b5Esc(s) + "</option>"; }).join("") + "</select>" +
      '<button class="btn btn-primary" onclick="bf5MatchNew()">Deal 5 cases</button>' +
      (B5MATCH ? '<button class="btn" onclick="bf5MatchCheck()">Check my matches</button><span class="pill-badge">' + Object.keys(B5MATCH.pairs).length + " / " + B5MATCH.cases.length + " matched</span>" : "") + "</div>";
    if (B5MATCH) {
      if (B5MATCH.checked) html += '<p style="font-size:14px; margin-top:10px;"><strong>Score: ' + B5MATCH.score + " / " + B5MATCH.cases.length + ".</strong> The correct pairings are marked below — re-read any holding you missed in its full brief.</p>";
      html += '<div class="bf-two-col" style="margin-top:12px;"><div><div class="eyebrow">1 · PICK A CASE</div>' +
        B5MATCH.cases.map(function (b) {
          var paired = B5MATCH.pairs[b.name];
          var state = "";
          if (B5MATCH.checked) state = paired === b.name ? " ✓" : " ✗";
          return '<button class="btn bf5-match-btn' + (B5MATCH.selCase === b.name ? " btn-primary" : "") + '" onclick="bf5MatchPickCase(\'' + b5Esc(b.name).replace(/'/g, "\\'") + '\')">' + b5Esc(b.name) + '<span style="display:block; font-size:11px; font-weight:400;">' + b5Esc(b.cite || "") + (paired ? " · matched" : "") + state + "</span></button>";
        }).join("") + '</div><div><div class="eyebrow">2 · THEN ITS HOLDING</div>' +
        B5MATCH.order.map(function (name) {
          var b = B5MATCH.cases.find(function (x) { return x.name === name; });
          var usedBy = Object.keys(B5MATCH.pairs).find(function (k) { return B5MATCH.pairs[k] === name; });
          var holding = String(b.rule || b.holding || "").slice(0, 190);
          var style = "";
          if (B5MATCH.checked) style = usedBy === name ? "background:rgba(46,125,50,.14);" : (usedBy ? "background:rgba(183,28,28,.10);" : "");
          return '<button class="btn bf5-match-btn" style="' + style + '" onclick="bf5MatchPickHolding(\'' + b5Esc(name).replace(/'/g, "\\'") + '\')">' + b5Esc(holding) + "…" + (usedBy ? '<span style="display:block; font-size:11px; font-weight:600;">→ ' + b5Esc(usedBy) + "</span>" : "") + "</button>";
        }).join("") + "</div></div>";
    } else {
      html += '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:8px;">Deal a set to begin — five real assigned cases, five shuffled holdings.</p>';
    }
    html += "</div>";
    /* 24. comparison */
    if (!B5CMP.a && pool.length) B5CMP.a = pool[0].name;
    if (!B5CMP.b && pool.length > 1) B5CMP.b = pool[1].name;
    var a = pool.find(function (b) { return b.name === B5CMP.a; });
    var bb = pool.find(function (b) { return b.name === B5CMP.b; });
    function briefOpts(sel) {
      return pool.map(function (b) { return '<option value="' + b5Esc(b.name) + '"' + (b.name === sel ? " selected" : "") + ">" + b5Esc(b.name + " (" + (b.subject || "") + ")") + "</option>"; }).join("");
    }
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Case Comparison — where exactly do they differ?</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;"><select class="bf4-select" onchange="bf5CmpPick(\'a\', this.value)">' + briefOpts(B5CMP.a) + '</select><select class="bf4-select" onchange="bf5CmpPick(\'b\', this.value)">' + briefOpts(B5CMP.b) + "</select></div>";
    if (a && bb) {
      var rows = [["Citation", a.cite, bb.cite], ["Subject", a.subject, bb.subject], ["Facts", a.facts, bb.facts], ["Issue", a.issue, bb.issue], ["Holding", a.holding, bb.holding], ["Rule of law", a.rule, bb.rule], ["Significance", a.sig, bb.sig]];
      html += '<div style="overflow-x:auto;"><table class="amendment-table"><tr><th style="width:110px;">Part</th><th>' + b5Esc(a.name) + "</th><th>" + b5Esc(bb.name) + "</th></tr>" +
        rows.map(function (r) {
          var differs = String(r[1] || "") !== String(r[2] || "");
          return "<tr><td><strong>" + r[0] + "</strong>" + (differs ? ' <span class="pill-badge burgundy">differs</span>' : ' <span class="pill-badge">same</span>') + "</td><td>" + b5Esc(r[1] || "—") + "</td><td>" + b5Esc(r[2] || "—") + "</td></tr>";
        }).join("") + "</table></div>" +
        '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Same-subject pairs teach the most: pick two cases from one subject and read down the “differs” rows — that column gap is what the exam will test.</p>';
    }
    html += "</div>";
    return html;
  }

  /* ==========================================================================
     7. STATUTE QUICK REFERENCE — UCC · FRCP · FRE · MPC
     ========================================================================== */
  var B5_STATUTES = [
    { code: "FRCP 4", book: "Federal Rules of Civil Procedure", title: "Service of process", text: "Service on an individual: personal delivery, leaving at the dwelling with a resident of suitable age, delivery to an authorized agent, or as state law allows. Corporations: officer, managing agent, or authorized agent. 90 days to serve after filing (Rule 4(m))." },
    { code: "FRCP 8", book: "Federal Rules of Civil Procedure", title: "Pleading standard", text: "A short and plain statement of the claim showing entitlement to relief — read with Twombly/Iqbal plausibility: enough factual matter, accepted as true, to state a claim plausible on its face." },
    { code: "FRCP 12", book: "Federal Rules of Civil Procedure", title: "Defenses and motions", text: "12(b)(1) subject-matter jurisdiction; (2) personal jurisdiction; (3) venue; (4)/(5) process and service; (6) failure to state a claim; (7) failure to join a party. Defenses (2)–(5) are waived if omitted from the first motion or answer (Rule 12(h))." },
    { code: "FRCP 15", book: "Federal Rules of Civil Procedure", title: "Amendments; relation back", text: "Amend once as of right within 21 days; otherwise with consent or leave (freely given). An amendment relates back when it asserts a claim/defense arising from the same conduct, transaction, or occurrence (Krupski for changed parties + notice + mistake)." },
    { code: "FRCP 23", book: "Federal Rules of Civil Procedure", title: "Class actions", text: "Prerequisites (a): numerosity, commonality, typicality, adequacy. Then a (b) category — most exams test (b)(3): predominance of common questions + superiority. CAFA: 100+ members, $5M+, minimal diversity." },
    { code: "FRCP 26", book: "Federal Rules of Civil Procedure", title: "Discovery scope", text: "Any nonprivileged matter relevant to a claim or defense and proportional to the needs of the case. Work product (Rule 26(b)(3)) protects materials prepared in anticipation of litigation; opinion work product is nearly absolute." },
    { code: "FRCP 56", book: "Federal Rules of Civil Procedure", title: "Summary judgment", text: "No genuine dispute as to any material fact and the movant is entitled to judgment as a matter of law. The nonmovant's evidence is viewed in the light most favorable to them (Celotex / Anderson / Matsushita trilogy)." },
    { code: "FRE 401/403", book: "Federal Rules of Evidence", title: "Relevance and balancing", text: "Relevant evidence is admissible unless excluded; evidence is relevant if it makes a fact of consequence more or less probable. Rule 403 excludes relevant evidence when probative value is substantially outweighed by unfair prejudice, confusion, or waste of time." },
    { code: "FRE 404/405", book: "Federal Rules of Evidence", title: "Character evidence", text: "Character is generally inadmissible to prove conduct in conformity. Exceptions: a criminal defendant's pertinent trait, a victim's trait, impeachment under 607–609. MIMIC evidence (404(b)) may prove motive, intent, preparation, plan, knowledge, identity, absence of mistake." },
    { code: "FRE 602/701/702", book: "Federal Rules of Evidence", title: "Witnesses and experts", text: "A witness needs personal knowledge (602). Lay opinion must be rationally based on perception and helpful (701). Experts need sufficient facts, reliable principles reliably applied (702 / Daubert); New York uses Frye instead." },
    { code: "FRE 801/802", book: "Federal Rules of Evidence", title: "Hearsay — the definition", text: "An out-of-court statement offered to prove the truth of the matter asserted is hearsay and inadmissible unless an exemption (801(d)) or exception (803/804/807) applies. Statements of a party-opponent are not hearsay." },
    { code: "FRE 803", book: "Federal Rules of Evidence", title: "Exceptions — availability irrelevant", text: "Present sense impression; excited utterance; then-existing state of mind; statements for medical diagnosis; recorded recollection; business records; public records; learned treatises — and more. Availability of the declarant does not matter." },
    { code: "FRE 804", book: "Federal Rules of Evidence", title: "Exceptions — declarant unavailable", text: "Former testimony; dying declarations (federal: homicide cases and civil cases, with belief of imminent death); statements against interest; statements of personal or family history; forfeiture by wrongdoing. Unavailability includes privilege, refusal despite court order, lack of memory, death/illness, absence despite process." },
    { code: "FRE 901/1002", book: "Federal Rules of Evidence", title: "Authentication; original writing", text: "Authenticate by evidence sufficient to support a finding the item is what its proponent claims. To prove the content of a writing, the original is required (best evidence rule), subject to the 1003–1006 exceptions." },
    { code: "UCC 2-204/2-205", book: "Uniform Commercial Code — Article 2", title: "Formation; firm offers", text: "A contract for the sale of goods may be made in any manner sufficient to show agreement; open terms do not defeat it if the parties intended a contract and there is a reasonably certain basis for a remedy. A merchant's signed written firm offer is irrevocable for the stated time (max 3 months) without consideration." },
    { code: "UCC 2-207", book: "Uniform Commercial Code — Article 2", title: "Battle of the forms", text: "A definite, seasonable expression of acceptance operates as an acceptance even with additional/different terms, unless expressly conditional on assent. Between merchants, additional terms become part of the contract unless the offer expressly limits acceptance, the terms materially alter it, or objection was already made." },
    { code: "UCC 2-314/2-601", book: "Uniform Commercial Code — Article 2", title: "Implied warranty; perfect tender", text: "Merchant sellers impliedly warrant goods are merchantable — fit for the ordinary purposes of such goods. If goods fail in any respect to conform, the buyer may reject the whole (perfect tender), subject to the seller's right to cure (2-508) and installment limits (2-612)." },
    { code: "UCC 2-703–2-715", book: "Uniform Commercial Code — Article 2", title: "Remedies and cover", text: "A buyer may cancel, cover by buying substitute goods in good faith (2-712), and recover cover minus contract price plus incidental/consequential damages (2-715 — Hadley foreseeability applies). A seller's mirror remedies sit at 2-703–2-709." },
    { code: "MPC 2.02", book: "Model Penal Code", title: "Culpability levels", text: "Purposely (conscious object); knowingly (practically certain); recklessly (conscious disregard of a substantial, unjustifiable risk); negligently (should be aware of such a risk). If a statute is silent, recklessness is the floor (§ 2.02(3))." },
    { code: "MPC 210.2–210.4", book: "Model Penal Code", title: "Homicide grades", text: "Murder: purposely/knowingly, or recklessly under circumstances manifesting extreme indifference to human life (including felony murder by presumption). Manslaughter: recklessly, or under extreme mental or emotional disturbance. Negligent homicide: negligently." },
    { code: "MPC 3.04/4.01/5.01", book: "Model Penal Code", title: "Self-defense; insanity; attempt", text: "Self-protective force is justified when the actor believes it immediately necessary (§ 3.04). Insanity: lacking substantial capacity to appreciate criminality or conform conduct to law (§ 4.01). Attempt: a substantial step strongly corroborative of the criminal purpose (§ 5.01)." }
  ];
  var B5STAT_Q = "";
  window.bf5StatSearch = function (val) {
    B5STAT_Q = String(val || "").toLowerCase();
    var m = b5Main(); if (m && STATE.deskView === "statutes") m.innerHTML = bf5RenderStatutes();
    var inp = document.getElementById("bf5-stat-input"); if (inp) { inp.focus(); var v = inp.value; inp.value = ""; inp.value = v; }
  };
  function bf5RenderStatutes() {
    var list = B5_STATUTES.filter(function (s) { return !B5STAT_Q || (s.code + " " + s.book + " " + s.title + " " + s.text).toLowerCase().indexOf(B5STAT_Q) !== -1; });
    var html = b5Head("MASTERY LAB · REFERENCE", "Statute Quick Reference",
      "The provisions the exam actually reaches for — UCC Article 2, the FRCP, the Federal Rules of Evidence, and the Model Penal Code — in plain English, searchable in one keystroke.");
    html += '<div class="card" style="padding:16px;"><input id="bf5-stat-input" class="search-input" placeholder="Search — try “relation back”, “hearsay”, “firm offer”, “recklessly”…" value="' + b5Esc(B5STAT_Q) + '" oninput="bf5StatSearch(this.value)">' +
      '<div style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">' + list.length + " of " + B5_STATUTES.length + " provisions shown. Summaries are study aids — the rule text controls.</div></div>";
    html += list.map(function (s) {
      return '<div class="card" style="padding:15px; margin-bottom:10px;"><div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;"><span class="pill-badge burgundy">' + b5Esc(s.code) + '</span><span class="pill-badge">' + b5Esc(s.book) + '</span></div><div class="serif-h3" style="margin-top:6px;">' + b5Esc(s.title) + '</div><p style="font-size:13.5px; line-height:1.65; margin-top:4px;">' + b5Esc(s.text) + "</p></div>";
    }).join("");
    if (!list.length) html += '<div class="card" style="padding:16px;">No provision matches that search yet — try the rule number (e.g. 56, 804, 2-207) or a plainer word (e.g. “service”, “warranty”).</div>';
    return html;
  }

  /* ==========================================================================
     UPDATES & NY — 8. EXAM UPDATES FEED · 38. SUPREME COURT UPDATES ·
     39. NY EXAM TIPS · 48. STUDY ENVIRONMENT GUIDE
     Snapshot dated November 13, 2026. Live announcements live on the
     official sites (linked verbatim from the app's own sidebar).
     ========================================================================== */
  function bf5RenderUpdates() {
    var html = b5Head("MASTERY LAB · STAY CURRENT", "Exam Updates, Court Updates & NY Tips",
      "One place for the three streams that can move your exam: NCBE (the exam itself), NY BOLE (your admission), and the Supreme Court (the doctrine). Snapshot: November 13, 2026 — anything newer lives on the official pages linked here.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Exam Updates Feed — NCBE &amp; NY BOLE</div>' +
      '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>NextGen UBE — your exam</strong><br><span style="color:var(--text-muted);">New York administers the NextGen UBE for the first time in July 2028. Your sittings: Tuesday–Wednesday, July 25–26, 2028 — ' + b5DaysToExam() + ' days from today.</span></span><a class="btn btn-sm" href="https://www.ncbex.org/exams/nextgen" target="_blank" rel="noopener">NCBE NextGen scope ↗</a></div>' +
      '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>New York BOLE — admission &amp; the NYLE/NYLC</strong><br><span style="color:var(--text-muted);">Filing windows, the NY Law Course, and NYLE dates are announced by BOLE. Complete the NYLC and pass the NYLE before applying for admission.</span></span><a class="btn btn-sm" href="https://www.nybarexam.org" target="_blank" rel="noopener">NY BOLE ↗</a></div>' +
      '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>@OwlOrder lecture channels</strong><br><span style="color:var(--text-muted);">New lectures and audio briefs appear on the channels first; BarForge links them into chapters as they are matched by substance.</span></span><span style="display:flex; gap:6px;"><a class="btn btn-sm" href="https://www.youtube.com/@OwlOrder/videos" target="_blank" rel="noopener">Lectures ↗</a><a class="btn btn-sm" href="https://www.youtube.com/@OwlOrderCaseFiles/videos" target="_blank" rel="noopener">Audio briefs ↗</a></span></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">How to use this feed: check the two official pages on the first of each month. Rule changes announced there flow into the Statute Quick Reference and Resources on the next BarForge update — a published snapshot cannot fetch live announcements.</p></div>';
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Supreme Court Updates — recent decisions already inside your subjects</div>' +
      [["New York State Rifle & Pistol Ass'n v. Bruen, 597 U.S. 1 (2022)", "Constitutional Law", "Replaced means-end scrutiny for Second Amendment claims with a text-and-history test. Every Second Amendment question now starts with the text, then historical analogues."],
        ["Students for Fair Admissions v. Harvard, 600 U.S. 181 (2023)", "Constitutional Law", "Ended race-conscious university admissions under the Equal Protection Clause — strict scrutiny applied and not survived on those records. Anchors the Equal Protection lectures."],
        ["Loper Bright Enterprises v. Raimondo, 603 U.S. 369 (2024)", "Constitutional Law", "Overruled Chevron deference: courts, not agencies, decide whether an agency acted within its statutory authority. Changes how separation-of-powers and agency questions are argued."],
        ["Gonzalez v. Trevino, 602 U.S. 653 (2024)", "Constitutional Law / Criminal Procedure", "Narrowed the Nieves probable-cause bar to First Amendment retaliatory-arrest claims where objective evidence shows similarly situated people were treated differently."]]
        .map(function (r) {
          return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b5Esc(r[0]) + '</strong><br><span style="color:var(--text-muted);">' + b5Esc(r[2]) + '</span></span><span class="pill-badge gold">' + b5Esc(r[1]) + "</span></div>";
        }).join("") +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Watch doctrine, not headlines: when a new decision lands, ask which lecture it changes — standing, scrutiny, deference, or the exclusionary rule — and re-read that lecture\'s Resources first.</p></div>';
    /* 39 NY tips */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">NY Exam Tips — the distinctions that actually cost points</div><ul style="font-size:13.5px; line-height:1.75; padding-left:18px; margin-top:6px;">' +
      ["<strong>Indelible right to counsel:</strong> once counsel enters or an accusatory instrument is filed in New York, a suspect cannot waive counsel outside the attorney's presence. Federal Shatzer 14-day waivers do not save it.",
        "<strong>No Leon good faith:</strong> People v. Bigelow rejects the federal good-faith exception — a defective warrant means suppression in NY state court.",
        "<strong>De Bour's four tiers</strong> govern street encounters; Aguilar-Spinelli still governs informant tips (People v. Griminger), not the federal Gates totality test.",
        "<strong>CPLR practice:</strong> § 3211 motions, § 302 long-arm (defamation excluded), § 308 nail-and-mail after due diligence, and interlocutory appeal to the Appellate Division as of right — all in the NY Law Module.",
        "<strong>Frye, not Daubert:</strong> novel scientific evidence in NY must be generally accepted in the relevant community.",
        "<strong>Pure comparative fault (CPLR § 1411)</strong> and Article 16's limited joint-and-several liability for non-economic loss when a tortfeasor is 50% or less at fault.",
        "<strong>Logistics:</strong> pass the NYLE, finish the NYLC, and keep BOLE filing deadlines on the same calendar as your study plan — admission paperwork is part of the exam."]
        .map(function (t) { return "<li>" + t + "</li>"; }).join("") + '</ul><div style="margin-top:10px;"><button class="btn btn-sm btn-primary" onclick="bfGo(\'nylaw\')">Open the NY Law Module</button> <button class="btn btn-sm" onclick="bfGo2(\'nypractice\')">NY-Only Practice Sets</button></div></div>';
    /* 48 environment guide */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Study Environment Guide — set the room up once</div><div class="bf-two-col" style="margin-top:8px;">' +
      [["One place, one posture", "Study in the same seat, at the same times, phone in another room. Context is a memory cue: the desk should mean “recall mode” the way the exam room will."],
        ["Retrieval before review", "Start every session answering, not reading: queue first, Resources second. Struggling to recall for two minutes beats re-reading for twenty."],
        ["Light, noise, temperature", "Bright light for morning sessions; steady low background noise or silence — never lyrics. Cool room, water on the desk, nothing else to fetch."],
        ["Sessions with edges", "50-minute focus blocks with real breaks away from the desk (Pomodoro in the right sidebar). End each session by writing tomorrow's first task."],
        ["Sleep is study", "Memory consolidates in sleep. A cut-short night before a study day costs more than the extra hour buys — protect 7–8 hours, especially in the final month."],
        ["Exam-room rehearsal", "From June 2028, do timed sets at a bare table, in one sitting, at exam hours — including the lunch break — using the Exam-Day Simulation. Familiar is calm."]]
        .map(function (r) { return '<div style="border:1px solid var(--border); border-radius:8px; padding:12px;"><div style="font-weight:600; font-size:13.5px;">' + b5Esc(r[0]) + '</div><p style="font-size:13px; color:var(--text-secondary); line-height:1.6; margin-top:3px;">' + b5Esc(r[1]) + "</p></div>"; }).join("") + "</div></div>";
    return html;
  }

  /* ==========================================================================
     PLANNER — 9. PLAN EXPORT · 27. DIFFICULTY · 31. STREAK FREEZE ·
     34. REMINDERS
     ========================================================================== */
  function b5Difficulty() { return b5Get("bf5-difficulty", {}); }
  window.bf5SetDifficulty = function (sid, n) {
    var d = b5Difficulty(); d[sid] = n; b5Set("bf5-difficulty", d);
    var m = b5Main(); if (m && STATE.deskView === "planner") m.innerHTML = bf5RenderPlanner();
  };
  function b5TimeShares() {
    var d = b5Difficulty(), shares = [];
    try {
      SUBJECTS_DATA.forEach(function (s) {
        var w = 1 + ((d[s.id] || 3) - 1) * 0.6; /* difficulty 1 → 1.0, 5 → 3.4 */
        shares.push({ s: s, w: w });
      });
    } catch (e) {}
    var total = shares.reduce(function (a, x) { return a + x.w; }, 0) || 1;
    shares.forEach(function (x) { x.pct = Math.round(x.w / total * 100); });
    return shares;
  }
  window.bf5ExportPlan = function () {
    var days = b5DaysToExam();
    var weeks = Math.max(1, Math.ceil(days / 7));
    var shares = b5TimeShares();
    var events = [];
    var start = new Date(); start.setDate(start.getDate() + 1);
    function icsDate(d) { return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0"); }
    for (var w = 0; w < Math.min(weeks, 30); w++) {
      shares.forEach(function (x, xi) {
        var d = new Date(start); d.setDate(d.getDate() + w * 7 + (xi % 5));
        if (d >= EXAM_DATE) return;
        events.push("BEGIN:VEVENT\r\nUID:bf5-" + w + "-" + x.s.id + "@barforge\r\nDTSTAMP:" + icsDate(new Date()) + "T120000Z\r\nDTSTART:" + icsDate(d) + "T140000Z\r\nDTEND:" + icsDate(d) + "T160000Z\r\nSUMMARY:BarForge — " + x.s.name + " (share " + x.pct + "%)\r\nDESCRIPTION:Study block from your BarForge plan. Queue first, then Resources, then timed questions.\r\nEND:VEVENT");
      });
    }
    var ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//BarForge//Study Plan//EN\r\n" + events.join("\r\n") + "\r\nEND:VCALENDAR";
    b5Download("barforge-study-plan.ics", ics, "text/calendar;charset=utf-8");
  };
  function b5ProtectedStreak() {
    var days = {}; try { (JSON.parse(localStorage.getItem("barforge-activity-v1") || "[]")).forEach(function (k) { days[k] = true; }); } catch (e) {}
    var freeze = b5Get("bf5-freeze", { enabled: false, weekday: 0 });
    var streak = 0, freezesUsed = 0, cursor = new Date();
    function key(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
    if (!days[key(cursor)] && !(freeze.enabled && cursor.getDay() === freeze.weekday)) cursor.setDate(cursor.getDate() - 1);
    var weekStart = {};
    while (true) {
      var k = key(cursor);
      if (days[k]) { streak++; cursor.setDate(cursor.getDate() - 1); continue; }
      if (freeze.enabled && cursor.getDay() === freeze.weekday) {
        var wk = key(new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - cursor.getDay()));
        if (!weekStart[wk]) { weekStart[wk] = true; freezesUsed++; streak++; cursor.setDate(cursor.getDate() - 1); continue; }
      }
      break;
    }
    return { streak: streak, freezesUsed: freezesUsed, freeze: freeze };
  }
  window.bf5SaveFreeze = function () {
    var en = document.getElementById("bf5-freeze-on");
    var wd = document.getElementById("bf5-freeze-day");
    b5Set("bf5-freeze", { enabled: en ? en.checked : false, weekday: wd ? parseInt(wd.value, 10) : 0 });
    var m = b5Main(); if (m && STATE.deskView === "planner") m.innerHTML = bf5RenderPlanner();
  };
  window.bf5AddReminder = function () {
    var t = document.getElementById("bf5-rem-time"), l = document.getElementById("bf5-rem-label");
    if (!t || !t.value) return;
    var list = b5Get("bf5-reminders", []);
    list.push({ id: "rem-" + Date.now().toString(36), time: t.value, label: (l && l.value.trim()) || "Study session", created: Date.now() });
    b5Set("bf5-reminders", list);
    var m = b5Main(); if (m && STATE.deskView === "planner") m.innerHTML = bf5RenderPlanner();
  };
  window.bf5DelReminder = function (id) {
    b5Set("bf5-reminders", b5Get("bf5-reminders", []).filter(function (r) { return r.id !== id; }));
    var m = b5Main(); if (m && STATE.deskView === "planner") m.innerHTML = bf5RenderPlanner();
  };
  function bf5RenderPlanner() {
    var shares = b5TimeShares();
    var d = b5Difficulty();
    var prot = b5ProtectedStreak();
    var coreStreak = 0; try { coreStreak = computeStudyStreak(); } catch (e) {}
    var reminders = b5Get("bf5-reminders", []);
    var html = b5Head("MASTERY LAB · PLAN", "Planner — difficulty-weighted plan, streak freeze, reminders",
      b5DaysToExam() + " days to Day 1 (Tuesday, July 25, 2028). Rate how hard each subject feels; the plan shifts weekly time toward the hard ones automatically.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Subject Difficulty Self-Assessment → your time shares</div>' +
      shares.map(function (x) {
        var cur = d[x.s.id] || 3;
        return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b5Esc(x.s.name) + '</strong> <span class="pill-badge gold">' + x.pct + "% of study time</span></span>" +
          '<span style="display:flex; gap:4px;">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="btn btn-sm' + (cur === n ? " btn-primary" : "") + '" onclick="bf5SetDifficulty(\'' + x.s.id + "'," + n + ')">' + n + (n === 1 ? " easy" : n === 5 ? " brutal" : "") + "</button>"; }).join("") + "</span></div>";
      }).join("") +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;"><button class="btn btn-primary" onclick="bf5ExportPlan()">Export the plan as a calendar file (.ics)</button><button class="btn" onclick="bfGo(\'plan\')">Open the adaptive Daily Plan</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">The .ics holds one 2-hour block per subject per week for the next 30 weeks, weighted by the shares above — import it into any calendar app.</p></div>';
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Streak Freeze — one protected rest day a week</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Core streak: <strong>' + coreStreak + ' day(s)</strong>. With a freeze day set, a rest on that weekday does not break your protected streak: <strong>' + prot.streak + ' day(s)</strong>' + (prot.freezesUsed ? " (" + prot.freezesUsed + " freeze day(s) used)" : "") + '.</p>' +
      '<label style="display:flex; gap:8px; align-items:center; font-size:13.5px; margin-top:10px;"><input type="checkbox" id="bf5-freeze-on"' + (prot.freeze.enabled ? " checked" : "") + '> Protect one rest day per week</label>' +
      '<label style="display:block; font-size:13px; margin-top:8px;">Rest day <select id="bf5-freeze-day" class="bf4-select">' +
      ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map(function (n, i) { return '<option value="' + i + '"' + (prot.freeze.weekday === i ? " selected" : "") + ">" + n + "</option>"; }).join("") + '</select></label>' +
      '<div style="margin-top:10px;"><button class="btn btn-primary btn-sm" onclick="bf5SaveFreeze()">Save freeze</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">A freeze protects the streak — it is not a study plan. Two missed days in a row still break it.</p></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Custom Study Reminders</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Reminders fire inside BarForge while it is open — a banner appears at your time. (A closed app cannot ring; pair these with your calendar export.)</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><input type="time" id="bf5-rem-time" style="padding:7px 9px; border:1px solid var(--border-strong); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><input id="bf5-rem-label" class="search-input" style="flex:1; min-width:160px; padding:8px 10px;" placeholder="Label — e.g. Evidence queue before dinner"><button class="btn btn-primary" onclick="bf5AddReminder()">Add reminder</button></div>' +
      (reminders.length ? reminders.map(function (r) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b5Esc(r.time) + "</strong> · " + b5Esc(r.label) + '</span><button class="btn btn-sm" onclick="bf5DelReminder(\'' + r.id + '\')">Remove</button></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:8px;">No reminders set.</p>') + "</div></div>";
    return html;
  }
  /* reminder ticker */
  setInterval(function () {
    try {
      var now = new Date();
      var hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      var fired = b5Get("bf5-rem-fired", {});
      b5Get("bf5-reminders", []).forEach(function (r) {
        var key = r.id + "@" + b5DayKey(Date.now());
        if (r.time === hhmm && !fired[key]) {
          fired[key] = 1; b5Set("bf5-rem-fired", fired);
          var bar = document.getElementById("bf5-countdown-bar");
          if (bar) {
            var div = document.createElement("div");
            div.className = "bf5-reminder-banner";
            div.innerHTML = "<strong>Reminder:</strong> " + b5Esc(r.label) + ' <button class="btn btn-sm" onclick="this.parentNode.remove()">Dismiss</button>';
            bar.parentNode.insertBefore(div, bar.nextSibling);
          }
        }
      });
    } catch (e) {}
  }, 30000);

  /* ==========================================================================
     KEY-POINTS & COMPARE — 10. KEY-POINTS MODE · 11. SPLIT-VIEW COMPARE
     Key points are condensed live from the lecture's own Resources —
     nothing new is written, the same text is simply cut to its bones.
     ========================================================================== */
  var B5KP = { sid: "civpro", idx: 0, aSid: "civpro", aIdx: 0, bSid: "contracts", bIdx: 0 };
  function b5ChapterOptions(sid, selIdx, onchange) {
    var subj = b5Subject(sid); if (!subj) return "";
    return subj.chapters.map(function (c, ci) {
      return '<option value="' + ci + '"' + (ci === selIdx ? " selected" : "") + ">Ch. " + c.num + " — " + b5Esc(c.title) + "</option>";
    }).join("");
  }
  function b5SubjectOptions(sel, onchange) {
    try { return SUBJECTS_DATA.map(function (s) { return '<option value="' + s.id + '"' + (s.id === sel ? " selected" : "") + ">" + b5Esc(s.name) + "</option>"; }).join(""); } catch (e) { return ""; }
  }
  window.bf5KpPick = function (which, val) {
    if (which === "sid") { B5KP.sid = val; B5KP.idx = 0; }
    if (which === "idx") B5KP.idx = parseInt(val, 10);
    if (which === "aSid") { B5KP.aSid = val; B5KP.aIdx = 0; }
    if (which === "aIdx") B5KP.aIdx = parseInt(val, 10);
    if (which === "bSid") { B5KP.bSid = val; B5KP.bIdx = 0; }
    if (which === "bIdx") B5KP.bIdx = parseInt(val, 10);
    var m = b5Main(); if (m) m.innerHTML = bf5RenderKeyPoints();
  };
  function b5KeyPointsOf(ch) {
    if (!ch) return [];
    var pts = [];
    var r = ch.resources || {};
    if (r.plainEnglish) pts.push({ h: "The idea", t: String(r.plainEnglish).split(/(?<=[.!?])\s/)[0] });
    if (r.rulesExceptions) String(r.rulesExceptions).split("\n").map(function (x) { return x.replace(/^•\s*/, "").trim(); }).filter(Boolean).slice(0, 6).forEach(function (x) { pts.push({ h: "Rule", t: x }); });
    if (r.landmarkCases) String(r.landmarkCases).split("\n").map(function (x) { return x.replace(/^•\s*/, "").trim(); }).filter(Boolean).slice(0, 3).forEach(function (x) { pts.push({ h: "Case", t: x }); });
    if (ch.examNote) pts.push({ h: "Exam note", t: String(ch.examNote).split(/(?<=[.!?])\s/).slice(0, 2).join(" ") });
    if (ch.nyNote) pts.push({ h: "New York", t: String(ch.nyNote).split(/(?<=[.!?])\s/).slice(0, 2).join(" ") });
    if (!pts.length && ch.summary) pts.push({ h: "Summary", t: ch.summary });
    return pts;
  }
  function b5ResourcesColumn(ctx) {
    if (!ctx) return "";
    var r = ctx.ch.resources || {};
    function block(label, text) {
      return text ? '<div style="margin-top:10px;"><div class="eyebrow">' + label + '</div><p style="font-size:13px; line-height:1.65; white-space:pre-wrap;">' + b5Esc(text) + "</p></div>" : "";
    }
    return '<div class="serif-h3">' + b5Esc(ctx.label) + "</div>" +
      (ctx.ch.summary ? '<p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + b5Esc(ctx.ch.summary) + "</p>" : "") +
      block("PLAIN ENGLISH", r.plainEnglish) + block("RULES + EXCEPTIONS", r.rulesExceptions) + block("LANDMARK CASES", r.landmarkCases) + block("WORKED APPLICATIONS", r.workedApplications) +
      (ctx.ch.nyNote ? block("NEW YORK", ctx.ch.nyNote) : "") +
      '<div style="margin-top:12px;"><button class="btn btn-sm btn-primary" onclick="openSubject(\'' + ctx.sid + "'," + ctx.idx + ",'resources')\">Open the full lecture</button></div>";
  }
  function bf5RenderKeyPoints() {
    var ctx = b5CtxByKey(B5KP.sid, B5KP.idx);
    var pts = ctx ? b5KeyPointsOf(ctx.ch) : [];
    var html = b5Head("MASTERY LAB · FAST REVIEW", "Key-Points Mode & Split-View Compare",
      "Key-points mode cuts a lecture's own Resources to the lines that carry the marks — the fastest honest review there is. Below it, split-view puts two doctrines side by side.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; gap:8px; flex-wrap:wrap;"><select class="bf4-select" onchange="bf5KpPick(\'sid\', this.value)">' + b5SubjectOptions(B5KP.sid) + '</select><select class="bf4-select" onchange="bf5KpPick(\'idx\', this.value)">' + b5ChapterOptions(B5KP.sid, B5KP.idx) + "</select>" +
      '<button class="btn btn-sm" onclick="openSubject(\'' + B5KP.sid + "'," + B5KP.idx + ",'resources')\">Full Resources</button></div>" +
      (ctx ? '<div class="serif-h3" style="margin-top:12px;">' + b5Esc(ctx.label) + " — key points</div>" +
        (pts.length ? pts.map(function (p) { return '<div class="bf-task-row"><span class="pill-badge burgundy" style="flex-shrink:0;">' + b5Esc(p.h) + '</span><span style="font-size:13.5px; line-height:1.6;">' + b5Esc(p.t) + "</span></div>"; }).join("") : '<p style="font-size:13.5px; margin-top:8px;">This chapter\'s full Resources live in the lecture — open it for the complete breakdown.</p>') : "") + "</div>";
    var ca = b5CtxByKey(B5KP.aSid, B5KP.aIdx), cb = b5CtxByKey(B5KP.bSid, B5KP.bIdx);
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Split-View Compare — two doctrines, one screen</div>' +
      '<div class="bf-two-col" style="margin-top:10px;"><div style="display:flex; gap:6px; flex-wrap:wrap;"><select class="bf4-select" onchange="bf5KpPick(\'aSid\', this.value)">' + b5SubjectOptions(B5KP.aSid) + '</select><select class="bf4-select" onchange="bf5KpPick(\'aIdx\', this.value)">' + b5ChapterOptions(B5KP.aSid, B5KP.aIdx) + '</select></div>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap;"><select class="bf4-select" onchange="bf5KpPick(\'bSid\', this.value)">' + b5SubjectOptions(B5KP.bSid) + '</select><select class="bf4-select" onchange="bf5KpPick(\'bIdx\', this.value)">' + b5ChapterOptions(B5KP.bSid, B5KP.bIdx) + "</select></div></div>" +
      '<div class="bf-two-col" style="margin-top:12px;"><div style="border:1px solid var(--border); border-radius:8px; padding:13px;">' + b5ResourcesColumn(ca) + '</div><div style="border:1px solid var(--border); border-radius:8px; padding:13px;">' + b5ResourcesColumn(cb) + "</div></div>" +
      '<div style="margin-top:10px;"><button class="btn btn-sm" onclick="bfGo3(\'compare\')">Rule Comparison Tables (CL · MPC · NY)</button></div></div>';
    return html;
  }
  /* Resources-tab toggle: switch the open lecture into key-points mode in place */
  window.bf5ToggleKeyPoints = function () {
    var ctx = b5Context(); if (!ctx) return;
    B5KP.sid = ctx.sid; B5KP.idx = ctx.idx;
    bfGo5("keypoints");
  };

  /* ==========================================================================
     AUDIO & VOCAB CARDS — 12. AUDIO FLASHCARDS · 23. VOCABULARY BUILDER ·
     40. FLASHCARD IMPORT/EXPORT
     ========================================================================== */
  var B5_VOCAB = [
    { term: "Hearsay", pron: "HEER-say", def: "An out-of-court statement offered to prove the truth of what it asserts.", ex: "“The light was red,” said by a witness who heard it from a bystander, offered to prove the light was red." },
    { term: "Jurisdiction", pron: "joor-is-DIK-shun", def: "A court's legal power to hear a case and bind the parties.", ex: "Diversity jurisdiction needs complete diversity plus more than $75,000 in controversy." },
    { term: "Domicile", pron: "DOM-uh-sile", def: "A person's true home: physical presence plus intent to remain indefinitely.", ex: "A student away at school usually keeps the parents' domicile until they settle somewhere with intent to stay." },
    { term: "Consideration", pron: "kun-sid-er-AY-shun", def: "The bargained-for exchange that makes a promise enforceable.", ex: "Forbearing from smoking until 21 was consideration in Hamer v. Sidway." },
    { term: "Promissory estoppel", pron: "PROM-uh-sor-ee es-TOP-ul", def: "A promise enforced without consideration when reliance on it was foreseeable and injustice can only be avoided by enforcement.", ex: "Restatement § 90 — the charitable-subscription and family-promise cases live here." },
    { term: "Negligence", pron: "NEG-li-jens", def: "Duty, breach, causation, and damages — falling short of the reasonable-person standard.", ex: "The four elements must each be proved; missing one ends the claim." },
    { term: "Proximate cause", pron: "PROK-suh-mut kawz", def: "The legal-cause limit: liability only for harms within the scope of the risk that made the conduct negligent.", ex: "Palsgraf's remoteness fight is argued here in the Andrews view, and at duty in Cardozo's." },
    { term: "Strict scrutiny", pron: "strikt SKROOT-uh-nee", def: "The hardest constitutional test: the law must be narrowly tailored to a compelling government interest.", ex: "Suspect classifications and fundamental-rights burdens get strict scrutiny." },
    { term: "Standing", pron: "STAN-ding", def: "The plaintiff's right to sue: injury in fact, causation, and redressability.", ex: "A generalized grievance shared by all taxpayers is not an injury in fact." },
    { term: "Preemption", pron: "pree-EMP-shun", def: "Federal law displacing state law under the Supremacy Clause — express, field, or conflict.", ex: "A state rule that stands as an obstacle to a federal scheme is conflict-preempted." },
    { term: "Res judicata", pron: "reez joo-dih-KAH-tuh", def: "Claim preclusion: a final judgment on the merits bars the same claim between the same parties.", ex: "Split a claim and lose the second half — transactional test." },
    { term: "Collateral estoppel", pron: "kuh-LAT-er-ul es-TOP-ul", def: "Issue preclusion: an issue actually litigated and necessarily decided cannot be relitigated.", ex: "Parklane allows nonmutual offensive use when the fairness factors are met." },
    { term: "Injunction", pron: "in-JUNK-shun", def: "A court order to do or stop doing something — TRO, preliminary, or permanent.", ex: "Rule 65: a TRO lasts days; a preliminary injunction holds the status quo until trial." },
    { term: "Venue", pron: "VEN-yoo", def: "The proper geographic place for trial within a court system that has jurisdiction.", ex: "§ 1391: where a defendant resides, or where a substantial part of the events occurred." },
    { term: "Summary judgment", pron: "SUM-uh-ree JUJ-ment", def: "Judgment without trial when there is no genuine dispute of material fact (Rule 56).", ex: "The movant points to an absence of evidence; the nonmovant must then produce some." },
    { term: "Miranda warnings", pron: "muh-RAN-duh", def: "Warnings required before custodial interrogation: silence, counsel, appointed counsel, and that statements can be used against you.", ex: "No custody or no interrogation — no Miranda problem." },
    { term: "Probable cause", pron: "PROB-uh-bul kawz", def: "Facts sufficient to warrant a reasonable person believing an offense was committed or evidence will be found.", ex: "More than reasonable suspicion, far less than proof beyond a reasonable doubt." },
    { term: "Dicta", pron: "DIK-tuh", def: "Statements in an opinion not necessary to the decision — persuasive at most, never binding.", ex: "The holding binds; dicta is where future fights are previewed." },
    { term: "Holding", pron: "HOHL-ding", def: "The court's decision on the issue, plus the reasoning necessary to reach it.", ex: "Brief every case by separating holding from dicta first." },
    { term: "Parol evidence", pron: "puh-ROHL EV-uh-dens", def: "Prior or contemporaneous agreements offered to change an integrated written contract — barred by the parol evidence rule.", ex: "A fully integrated writing excludes even consistent additional terms at common law." }
  ];
  var B5FC = { deck: "core", i: 0, flipped: false, heard: false };
  function b5Deck() {
    if (B5FC.deck === "vocab") return B5_VOCAB.map(function (v) { return { q: v.term + "  (" + v.pron + ")", a: v.def + " Example: " + v.ex, term: v.term }; });
    if (B5FC.deck === "custom") return b5Get("bf5-customcards", []);
    try { return CORE_FLASHCARDS.map(function (c) { return { q: c.q, a: c.a }; }); } catch (e) { return []; }
  }
  function b5Speak(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text).slice(0, 600));
      u.rate = 1;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  window.bf5FcDeck = function (d) { B5FC.deck = d; B5FC.i = 0; B5FC.flipped = false; B5FC.heard = false; var m = b5Main(); if (m) m.innerHTML = bf5RenderAudioFlash(); };
  window.bf5FcHear = function () {
    var deck = b5Deck(); if (!deck.length) return;
    var card = deck[B5FC.i % deck.length];
    B5FC.heard = true;
    b5Speak("Question. " + card.q);
    var m = b5Main(); if (m) m.innerHTML = bf5RenderAudioFlash();
  };
  window.bf5FcReveal = function () {
    var deck = b5Deck(); if (!deck.length) return;
    var card = deck[B5FC.i % deck.length];
    B5FC.flipped = true;
    b5Speak("Answer. " + card.a);
    var m = b5Main(); if (m) m.innerHTML = bf5RenderAudioFlash();
  };
  window.bf5FcGrade = function (knew) {
    var deck = b5Deck();
    b5LogAdd({ ts: Date.now(), day: b5DayKey(Date.now()), qid: "fc-" + B5FC.deck + "-" + (B5FC.i % Math.max(1, deck.length)), tag: "Audio Flashcards", subject: null, correct: !!knew, ms: 0, conf: "somewhat" });
    B5FC.i++; B5FC.flipped = false; B5FC.heard = false;
    var m = b5Main(); if (m) m.innerHTML = bf5RenderAudioFlash();
  };
  window.bf5SpeakTerm = function (i) { var v = B5_VOCAB[i]; if (v) b5Speak(v.term + ". " + v.def); };
  window.bf5ExportDeck = function () {
    var payload = { app: "BarForge Flashcards", exportedAt: new Date().toISOString(), core: [], custom: b5Get("bf5-customcards", []) };
    try { payload.core = CORE_FLASHCARDS; } catch (e) {}
    b5Download("barforge-flashcards.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  };
  window.bf5ImportDeck = function (input) {
    if (!input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        var cards = Array.isArray(data) ? data : (data.custom || data.cards || []);
        cards = cards.filter(function (c) { return c && c.q && c.a; }).map(function (c) { return { q: String(c.q), a: String(c.a) }; });
        if (cards.length) {
          var cur = b5Get("bf5-customcards", []);
          b5Set("bf5-customcards", cur.concat(cards));
          B5FC.deck = "custom"; B5FC.i = 0;
        }
      } catch (e) {}
      var m = b5Main(); if (m) m.innerHTML = bf5RenderAudioFlash();
    };
    reader.readAsText(input.files[0]);
  };
  function bf5RenderAudioFlash() {
    var deck = b5Deck();
    var html = b5Head("MASTERY LAB · LISTEN & RECALL", "Audio Flashcards & Vocabulary Builder",
      "Hear the question, say your answer out loud — the way you will have to produce it in an interview, a cold call, or your own head on exam day — then reveal and grade yourself honestly.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">' +
      [["core", "Core deck"], ["vocab", "Vocabulary builder"], ["custom", "My imported deck (" + b5Get("bf5-customcards", []).length + ")"]].map(function (d) {
        return '<button class="btn' + (B5FC.deck === d[0] ? " btn-primary" : "") + '" onclick="bf5FcDeck(\'' + d[0] + '\')">' + d[1] + "</button>";
      }).join("") +
      '<span style="flex:1;"></span><button class="btn btn-sm" onclick="bf5ExportDeck()">Export decks (JSON)</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Import deck<input type="file" accept=".json,application/json" style="display:none;" onchange="bf5ImportDeck(this)"></label></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Export format: the core deck plus your custom cards in one JSON file. Import accepts a JSON array of {q, a} cards or a BarForge export — imported cards join your custom deck.</p></div>';
    if (!deck.length) {
      html += '<div class="card" style="padding:16px;">This deck is empty — import a deck above to fill it.</div>';
    } else {
      var card = deck[B5FC.i % deck.length];
      html += '<div class="card" style="padding:20px; margin-bottom:12px;"><div class="eyebrow">CARD ' + ((B5FC.i % deck.length) + 1) + " OF " + deck.length + (B5FC.deck === "vocab" ? " · WITH PRONUNCIATION" : "") + '</div>' +
        (B5FC.flipped
          ? '<div style="font-size:16.5px; line-height:1.7; margin-top:10px;"><strong>Q:</strong> ' + b5Esc(card.q) + '</div><div style="font-size:15px; line-height:1.7; margin-top:10px; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft);"><strong>A:</strong> ' + b5Esc(card.a) + '</div><div style="display:flex; gap:8px; margin-top:12px;"><button class="btn btn-primary" onclick="bf5FcGrade(true)">I knew it</button><button class="btn" onclick="bf5FcGrade(false)">I didn\'t — log it</button></div>'
          : '<div class="bf2-flip-front" style="margin-top:10px;">' + (B5FC.heard ? b5Esc(card.q) : "Listen first — the question is hidden until you hear it.") + '</div><div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px;"><button class="btn btn-primary" onclick="bf5FcHear()">▶ Hear the question</button><button class="btn" onclick="bf5FcReveal()">Answer out loud, then reveal</button></div>') + "</div>";
    }
    if (B5FC.deck === "vocab") {
      html += '<div class="card" style="padding:16px;"><div class="serif-h3">All terms — tap to hear</div>' +
        B5_VOCAB.map(function (v, i) {
          return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b5Esc(v.term) + '</strong> <span style="color:var(--text-muted);">(' + b5Esc(v.pron) + ")</span><br>" + b5Esc(v.def) + '</span><button class="btn btn-sm" onclick="bf5SpeakTerm(' + i + ')">▶ Hear it</button></div>';
        }).join("") + "</div>";
    }
    return html;
  }

  /* ==========================================================================
     WRITING LAB — 21. ESSAY OUTLINE BUILDER · 22. WRITE-YOUR-OWN QUESTIONS ·
     47. PEER ESSAY EXCHANGE
     ========================================================================== */
  var B5OUT = { rows: [{ issue: "", rule: "", analysis: "", conclusion: "" }] };
  window.bf5OutlineAdd = function () {
    b5OutlineCollect();
    B5OUT.rows.push({ issue: "", rule: "", analysis: "", conclusion: "" });
    var m = b5Main(); if (m) m.innerHTML = bf5RenderWritingLab();
  };
  window.bf5OutlineDel = function (i) {
    b5OutlineCollect();
    B5OUT.rows.splice(i, 1);
    if (!B5OUT.rows.length) B5OUT.rows.push({ issue: "", rule: "", analysis: "", conclusion: "" });
    var m = b5Main(); if (m) m.innerHTML = bf5RenderWritingLab();
  };
  function b5OutlineCollect() {
    var subj = document.getElementById("bf5-ol-subject"), prompt = document.getElementById("bf5-ol-prompt");
    if (subj) B5OUT.subject = subj.value;
    if (prompt) B5OUT.prompt = prompt.value;
    B5OUT.rows = B5OUT.rows.map(function (r, i) {
      function v(f) { var el = document.getElementById("bf5-ol-" + f + "-" + i); return el ? el.value : r[f] || ""; }
      return { issue: v("issue"), rule: v("rule"), analysis: v("analysis"), conclusion: v("conclusion") };
    });
  }
  window.bf5OutlineSave = function () {
    b5OutlineCollect();
    var list = b5Get("bf5-outlines", []);
    list.unshift({ id: "ol-" + Date.now().toString(36), ts: Date.now(), subject: B5OUT.subject || "", prompt: B5OUT.prompt || "", rows: B5OUT.rows });
    b5Set("bf5-outlines", list.slice(0, 30));
    var m = b5Main(); if (m) m.innerHTML = bf5RenderWritingLab();
  };
  window.bf5OutlineExport = function () {
    b5OutlineCollect();
    var body = B5OUT.rows.map(function (r, i) {
      return "<h2>Issue " + (i + 1) + ": " + b5Esc(r.issue || "—") + "</h2><p><strong>Rule:</strong> " + b5Esc(r.rule || "—") + "</p><p><strong>Analysis:</strong> " + b5Esc(r.analysis || "—").replace(/\n/g, "<br>") + "</p><p><strong>Conclusion:</strong> " + b5Esc(r.conclusion || "—") + "</p>";
    }).join("");
    b5Download("barforge-essay-outline.html", '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Essay Outline</title></head><body style="font-family:Georgia,serif; padding:36px; color:#1c1917; line-height:1.6;"><div><strong>BARFORGE · IRAC ESSAY OUTLINE</strong></div><h1>' + b5Esc(B5OUT.subject || "Essay") + '</h1><p><em>' + b5Esc(B5OUT.prompt || "") + "</em></p>" + body + "</body></html>");
  };
  window.bf5OutlineLoad = function (id) {
    var o = b5Get("bf5-outlines", []).find(function (x) { return x.id === id; });
    if (!o) return;
    B5OUT = { subject: o.subject, prompt: o.prompt, rows: o.rows && o.rows.length ? o.rows : [{ issue: "", rule: "", analysis: "", conclusion: "" }] };
    var m = b5Main(); if (m) m.innerHTML = bf5RenderWritingLab();
  };
  /* 22. own questions */
  window.bf5MyQSave = function () {
    function v(id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; }
    var stem = v("bf5-mq-stem");
    var opts = [v("bf5-mq-a"), v("bf5-mq-b"), v("bf5-mq-c"), v("bf5-mq-d")].filter(Boolean);
    if (!stem || opts.length < 2) { var s = document.getElementById("bf5-mq-status"); if (s) s.textContent = "Add a question and at least two answer options first."; return; }
    var correct = parseInt((document.getElementById("bf5-mq-correct") || {}).value || "0", 10);
    if (correct >= opts.length) correct = 0;
    var list = b5Get("bf5-myquestions", []);
    list.unshift({ id: "mq-" + Date.now().toString(36), tag: v("bf5-mq-tag") || "My questions", stem: stem, options: opts, correct: correct, explanation: v("bf5-mq-why"), source: "Written by you — self-authored" });
    b5Set("bf5-myquestions", list);
    var m = b5Main(); if (m) m.innerHTML = bf5RenderWritingLab();
  };
  window.bf5MyQDel = function (id) {
    b5Set("bf5-myquestions", b5Get("bf5-myquestions", []).filter(function (q) { return q.id !== id; }));
    var m = b5Main(); if (m) m.innerHTML = bf5RenderWritingLab();
  };
  window.bf5MyQRun = function () {
    var list = b5Get("bf5-myquestions", []);
    if (list.length) bf5StartRun("Questions you wrote", "Self-authored", list.slice());
  };
  window.bf5MyQExport = function () {
    b5Download("barforge-my-questions.json", JSON.stringify(b5Get("bf5-myquestions", []), null, 2), "application/json;charset=utf-8");
  };
  /* 47. peer exchange */
  window.bf5PeerExport = function () {
    var el = document.getElementById("bf5-peer-essay");
    var text = el ? el.value.trim() : "";
    var html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Peer Essay Exchange</title></head><body style="font-family:Georgia,serif; padding:36px; color:#1c1917; line-height:1.65;"><div><strong>BARFORGE · PEER ESSAY EXCHANGE</strong></div>' +
      "<h1>Essay for partner feedback</h1><p><em>Partner: mark (1) every issue spotted or missed, (2) rule statements that are wrong or incomplete, (3) analysis that asserts instead of applying facts, (4) one thing to fix first. Be specific — quote the line.</em></p><hr>" +
      "<div>" + b5Esc(text || "(no essay text)").replace(/\n/g, "<br>") + "</div><hr><h2>Partner feedback</h2><p>Issue spotting: </p><p>Rules: </p><p>Analysis: </p><p>Fix first: </p></body></html>";
    b5Download("barforge-peer-essay.html", html);
  };
  window.bf5PeerImport = function (input) {
    if (!input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      b5Set("bf5-peer-incoming", { ts: Date.now(), text: text.slice(0, 20000) });
      var m = b5Main(); if (m) m.innerHTML = bf5RenderWritingLab();
    };
    reader.readAsText(input.files[0]);
  };
  function bf5RenderWritingLab() {
    var saved = b5Get("bf5-outlines", []);
    var mine = b5Get("bf5-myquestions", []);
    var incoming = b5Get("bf5-peer-incoming", null);
    var html = b5Head("MASTERY LAB · WRITING", "Writing Lab — outlines, your own questions, peer exchange",
      "Writing is where bar points live. Outline before you write, author questions to expose shallow understanding, and trade essays with a partner the honest way — by file.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Essay Outline Builder — IRAC before prose</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;"><select id="bf5-ol-subject" class="bf4-select">' + b5SubjectOptions(B5OUT.subject || "civpro") + '</select></div>' +
      '<textarea id="bf5-ol-prompt" class="bf2-textarea" rows="3" placeholder="Paste or write the essay prompt here">' + b5Esc(B5OUT.prompt || "") + "</textarea>" +
      B5OUT.rows.map(function (r, i) {
        return '<div style="border:1px solid var(--border); border-radius:8px; padding:12px; margin-top:10px;"><div style="display:flex; justify-content:space-between; align-items:center;"><strong style="font-size:13.5px;">Issue ' + (i + 1) + '</strong><button class="btn btn-sm" onclick="bf5OutlineDel(' + i + ')">Remove issue</button></div>' +
          '<input id="bf5-ol-issue-' + i + '" class="search-input" style="margin-top:8px; padding:9px 11px;" placeholder="Issue — the legal question this paragraph answers" value="' + b5Esc(r.issue) + '">' +
          '<textarea id="bf5-ol-rule-' + i + '" class="bf2-textarea" rows="2" placeholder="Rule — state it completely, with elements and exceptions">' + b5Esc(r.rule) + "</textarea>" +
          '<textarea id="bf5-ol-analysis-' + i + '" class="bf2-textarea" rows="3" placeholder="Analysis — the facts you will use, in the order you will use them">' + b5Esc(r.analysis) + "</textarea>" +
          '<input id="bf5-ol-conclusion-' + i + '" class="search-input" style="margin-top:8px; padding:9px 11px;" placeholder="Conclusion — one sentence, with the likely counterargument answered" value="' + b5Esc(r.conclusion) + '"></div>';
      }).join("") +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;"><button class="btn" onclick="bf5OutlineAdd()">Add an issue</button><button class="btn btn-primary" onclick="bf5OutlineSave()">Save outline</button><button class="btn" onclick="bf5OutlineExport()">Export outline (print-ready file)</button></div>' +
      (saved.length ? '<div class="eyebrow" style="margin-top:14px;">SAVED OUTLINES</div>' + saved.slice(0, 6).map(function (o) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b5Esc(o.subject || "Essay") + " · " + new Date(o.ts).toLocaleDateString() + " · " + (o.rows || []).length + ' issue(s)<br><span style="color:var(--text-muted); font-size:12.5px;">' + b5Esc(String(o.prompt || "").slice(0, 90)) + '</span></span><button class="btn btn-sm" onclick="bf5OutlineLoad(\'' + o.id + '\')">Load</button></div>';
      }).join("") : "") + "</div>";
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Write-Your-Own Questions</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">If you can write a fair question with three plausible wrong answers, you understand the doctrine. If you cannot, you have found the gap.</p>' +
      '<input id="bf5-mq-tag" class="search-input" style="margin-top:10px; padding:9px 11px;" placeholder="Doctrine tag — e.g. Hearsay exceptions">' +
      '<textarea id="bf5-mq-stem" class="bf2-textarea" rows="3" placeholder="Your question (fact pattern + call of the question)"></textarea>' +
      ["A", "B", "C", "D"].map(function (L, i) { return '<input id="bf5-mq-' + L.toLowerCase() + '" class="search-input" style="margin-top:6px; padding:9px 11px;" placeholder="Option ' + L + '">'; }).join("") +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><label style="font-size:13px; font-weight:600;">Correct option <select id="bf5-mq-correct" class="bf4-select"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select></label>' +
      '<input id="bf5-mq-why" class="search-input" style="flex:1; min-width:200px; padding:9px 11px;" placeholder="Why it is correct (your explanation)">' +
      '<button class="btn btn-primary" onclick="bf5MyQSave()">Save question</button><span id="bf5-mq-status" style="font-size:12.5px; color:var(--text-muted);"></span></div>' +
      (mine.length ? '<div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bf5MyQRun()">Take my ' + mine.length + ' question' + (mine.length === 1 ? "" : "s") + '</button><button class="btn" onclick="bf5MyQExport()">Export my questions (JSON)</button></div>' +
        mine.map(function (q) { return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b5Esc(q.tag) + "</strong> · " + b5Esc(String(q.stem).slice(0, 100)) + '…</span><button class="btn btn-sm" onclick="bf5MyQDel(\'' + q.id + '\')">Delete</button></div>'; }).join("") : "") + "</div>";
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Peer Essay Exchange</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Paste an essay, export it with the feedback rubric attached, and send the file to your study partner. When their file comes back to you, import it to read their essay and notes here.</p>' +
      '<textarea id="bf5-peer-essay" class="bf2-textarea" rows="7" placeholder="Paste your essay answer here"></textarea>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-primary" onclick="bf5PeerExport()">Export essay for my partner</button>' +
      '<label class="btn" style="cursor:pointer;">Import a partner\'s file<input type="file" accept=".html,.txt,.md,text/html,text/plain" style="display:none;" onchange="bf5PeerImport(this)"></label>' +
      '<button class="btn" onclick="bfGo4(\'essays\')">Compare with graded samples</button></div>' +
      (incoming ? '<div style="margin-top:12px; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.65;"><strong>Partner\'s file</strong> (imported ' + new Date(incoming.ts).toLocaleDateString() + '):<br>' + b5Esc(incoming.text.slice(0, 3000)) + "</div>" : "") + "</div>";
    return html;
  }

  /* ==========================================================================
     EXAM-DAY LAB — 26. FULL EXAM-DAY SIMULATION · 44. WEIGHTED TESTS
     ========================================================================== */
  var B5EXAM_BLOCKS = [
    { name: "Check-in & seating", mins: 0.5, kind: "info", text: "ID out, approved items only, laptop registered. In this simulation: arrange your desk exactly as you will on the day — nothing new on exam day." },
    { name: "Session 1 — Morning questions", mins: 180, kind: "work", text: "Three hours of mixed NextGen item sets. Pace: never more than 2 minutes deciding whether to flag and move on." },
    { name: "Lunch break", mins: 60, kind: "break", text: "One full hour, like the real day. Eat what you have eaten before, walk, do not discuss questions, do not check anything. The afternoon is a separate exam." },
    { name: "Session 2 — Afternoon questions & writing", mins: 180, kind: "work", text: "Three more hours. Essays and performance tasks reward outlines: 10% of every writing block goes to the outline first (use the Writing Lab builder)." },
    { name: "Day complete", mins: 0, kind: "info", text: "Day 2 repeats the pattern. Tonight: light review of flags only, ordinary dinner, ordinary sleep time." }
  ];
  var B5EX = { i: -1, endsAt: 0, left: 0, running: false, fast: false };
  window.bf5ExamStart = function () { B5EX.i = 0; B5EX.left = B5EXAM_BLOCKS[0].mins * 60; B5EX.running = false; b5ExamRenderInto(); };
  window.bf5ExamToggle = function () {
    if (B5EX.i < 0) return;
    if (B5EX.running) { B5EX.left = Math.max(0, Math.round((B5EX.endsAt - Date.now()) / 1000)); B5EX.running = false; }
    else { B5EX.endsAt = Date.now() + B5EX.left * 1000; B5EX.running = true; }
    b5ExamRenderInto();
  };
  window.bf5ExamNext = function () {
    if (B5EX.i < 0) return;
    B5EX.i++;
    if (B5EX.i < B5EXAM_BLOCKS.length) { B5EX.left = B5EXAM_BLOCKS[B5EX.i].mins * 60; B5EX.running = false; }
    b5ExamRenderInto();
  };
  window.bf5ExamFast = function () { B5EX.fast = !B5EX.fast; b5ExamRenderInto(); };
  setInterval(function () {
    if (!B5EX.running || B5EX.i < 0) return;
    if (B5EX.fast) B5EX.endsAt -= 58000; /* demo speed: ~1 hour per minute */
    var el = document.getElementById("bf5-exam-clock");
    if (!el) return;
    var left = Math.max(0, Math.round((B5EX.endsAt - Date.now()) / 1000));
    el.textContent = Math.floor(left / 3600) + ":" + String(Math.floor(left / 60) % 60).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
    if (left <= 0) { B5EX.running = false; B5EX.left = 0; b5ExamRenderInto(); }
  }, 1000);
  function b5ExamRenderInto() { var m = b5Main(); if (m && STATE.deskView === "examdaylab") m.innerHTML = bf5RenderExamDay(); }
  var B5_WEIGHTS = { civpro: 11, conlaw: 11, contracts: 13, crim: 13, evidence: 11, property: 11, torts: 11, busassoc: 10, family: 9 };
  window.bf5WeightedStart = function () {
    var total = 25, set = [];
    try {
      SUBJECTS_DATA.forEach(function (s) {
        var n = Math.max(1, Math.round(total * (B5_WEIGHTS[s.id] || 10) / 100));
        set = set.concat(b5Pool(s.id, 3, 3).slice(0, n));
      });
    } catch (e) {}
    set = b5Shuffle(set, Date.now() % 99991).slice(0, total);
    if (set.length) bf5StartRun("Real-exam-weighted test — 25 questions", "Weighted test", set);
  };
  function bf5RenderExamDay() {
    var html = b5Head("MASTERY LAB · EXAM DAY", "Full Exam-Day Simulation & Weighted Tests",
      "Rehearse the whole day — morning session, the full lunch break, afternoon session — on the clock, so July 25, 2028 feels like the fourth time you have done it, not the first.");
    if (B5EX.i >= 0 && B5EX.i < B5EXAM_BLOCKS.length) {
      var blk = B5EXAM_BLOCKS[B5EX.i];
      var left = B5EX.running ? Math.max(0, Math.round((B5EX.endsAt - Date.now()) / 1000)) : B5EX.left;
      html += '<div class="card" style="padding:18px; margin-bottom:12px;"><div class="eyebrow">BLOCK ' + (B5EX.i + 1) + " OF " + B5EXAM_BLOCKS.length + " · " + (blk.kind === "break" ? "BREAK — LEAVE THE DESK" : blk.kind.toUpperCase()) + '</div>' +
        '<div class="serif-h2" style="margin-top:4px;">' + b5Esc(blk.name) + '</div>' +
        '<div id="bf5-exam-clock" style="font-family:var(--font-serif); font-size:44px; font-weight:700; margin:8px 0;">' + Math.floor(left / 3600) + ":" + String(Math.floor(left / 60) % 60).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0") + "</div>" +
        '<p style="font-size:13.5px; line-height:1.65;">' + b5Esc(blk.text) + '</p>' +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;"><button class="btn btn-primary" onclick="bf5ExamToggle()">' + (B5EX.running ? "Pause" : "Start / resume") + '</button>' +
        '<button class="btn" onclick="bf5ExamNext()">' + (B5EX.i + 1 >= B5EXAM_BLOCKS.length ? "Finish the day" : "End block → next") + '</button>' +
        '<button class="btn" onclick="bf5ExamFast()">' + (B5EX.fast ? "Demo speed: ON (1 hr ≈ 1 min)" : "Demo speed: off") + "</button></div></div>";
    } else if (B5EX.i >= B5EXAM_BLOCKS.length) {
      html += '<div class="card" style="padding:18px; margin-bottom:12px;"><div class="serif-h2">Simulation complete.</div><p style="font-size:13.5px; margin-top:6px;">Note in your journal what the lunch break did to your afternoon focus — that observation is the point of the rehearsal.</p><div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf5ExamStart()">Run it again</button> <button class="btn" onclick="bfGo3(\'journal\')">Wrong-Answer Journal</button></div></div>';
      B5EX.i = -1;
    } else {
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">The day, block by block</div>' +
        B5EXAM_BLOCKS.map(function (b, i) { return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + (i + 1) + ". " + b5Esc(b.name) + '</strong></span><span class="pill-badge">' + (b.mins >= 60 ? (b.mins / 60) + " hr" : b.mins * 60 + " sec") + "</span></div>"; }).join("") +
        '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Modeled on the published NextGen day structure — two 3-hour sessions with a 1-hour lunch. Demo speed compresses each hour to about a minute so you can rehearse the transitions in ten minutes; run it at full speed at least twice before July.</p>' +
        '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf5ExamStart()">Start the simulation</button> <button class="btn" onclick="bfGo3(\'examday\')">Exam-Day Checklist</button></div></div>';
    }
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Real-Exam-Weighted Test — 25 questions in blueprint proportions</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Subjects weighted to the NextGen blueprint shares used across BarForge planning (Contracts and Criminal Law &amp; Procedure heaviest; every foundational subject present). Mixed order, confidence-tagged, source-labeled.</p>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">' + Object.keys(B5_WEIGHTS).map(function (k) { var s = b5Subject(k); return s ? '<span class="pill-badge">' + b5Esc(s.name) + " " + B5_WEIGHTS[k] + "%</span>" : ""; }).join("") + "</div>" +
      '<div style="margin-top:12px;"><button class="btn btn-primary" onclick="bf5WeightedStart()">Start the weighted test</button></div></div>';
    return html;
  }

  /* ==========================================================================
     37. DOCTRINE MASTERY TEST
     ========================================================================== */
  var B5MT = { sid: "evidence", idx: 0 };
  window.bf5MtPick = function (which, val) {
    if (which === "sid") { B5MT.sid = val; B5MT.idx = 0; } else B5MT.idx = parseInt(val, 10);
    var m = b5Main(); if (m) m.innerHTML = bf5RenderMastery();
  };
  window.bf5MtStart = function () {
    var set = b5ChapterPool(B5MT.sid, B5MT.idx, 10);
    var ctx = b5CtxByKey(B5MT.sid, B5MT.idx);
    if (set.length) bf5StartRun("Mastery test — " + (ctx ? ctx.label : ""), "Doctrine mastery", set);
  };
  function bf5RenderMastery() {
    var ctx = b5CtxByKey(B5MT.sid, B5MT.idx);
    var stats = b5Stats();
    var key = Object.keys(stats).find(function (k) { var s = stats[k]; return s.sid === B5MT.sid && s.chNum === (ctx ? ctx.ch.num : -1); });
    var st = key ? stats[key] : null;
    var html = b5Head("MASTERY LAB · MEASURE", "Doctrine Mastery Test",
      "Ten questions from one chapter's bank, nothing else mixed in. Bands: 90%+ mastery · 70–89% solid · 50–69% developing · under 50% — re-study the Resources before re-testing.");
    html += '<div class="card" style="padding:16px;"><div style="display:flex; gap:8px; flex-wrap:wrap;"><select class="bf4-select" onchange="bf5MtPick(\'sid\', this.value)">' + b5SubjectOptions(B5MT.sid) + '</select><select class="bf4-select" onchange="bf5MtPick(\'idx\', this.value)">' + b5ChapterOptions(B5MT.sid, B5MT.idx) + "</select></div>" +
      (ctx ? '<div class="serif-h3" style="margin-top:12px;">' + b5Esc(ctx.label) + "</div>" : "") +
      '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px;">From the Tests so far: ' + (st ? st.attempts + " attempts · " + Math.round((st.attempts - st.wrong) / st.attempts * 100) + "% correct · " + st.wrong + " missed" : "no recorded attempts on this chapter yet") + '.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;"><button class="btn btn-primary" onclick="bf5MtStart()">Start the 10-question mastery test</button>' +
      '<button class="btn" onclick="openSubject(\'' + B5MT.sid + "'," + B5MT.idx + ",'resources')\">Review Resources first</button></div></div>";
    return html;
  }

  /* ==========================================================================
     29. PRINTABLE POCKET CARDS
     ========================================================================== */
  var B5PK = { sid: "civpro" };
  window.bf5PkPick = function (val) { B5PK.sid = val; var m = b5Main(); if (m) m.innerHTML = bf5RenderPocket(); };
  window.bf5PocketOne = function (sid, idx) {
    var ctx = b5CtxByKey(sid, idx); if (!ctx) return;
    var pts = b5KeyPointsOf(ctx.ch);
    var body = pts.map(function (p) { return '<div style="margin:0 0 8px;"><strong>' + b5Esc(p.h) + ":</strong> " + b5Esc(p.t) + "</div>"; }).join("");
    b5Download("barforge-pocket-" + sid + "-ch" + ctx.ch.num + ".html",
      '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Pocket Card</title></head><body style="font-family:Georgia,serif; padding:24px; color:#1c1917;"><div style="border:2px solid #50594F; border-radius:8px; padding:18px; max-width:520px;"><div style="font-size:11px; letter-spacing:.14em;">BARFORGE · POCKET CARD</div><h1 style="font-size:19px; margin:6px 0 10px;">' + b5Esc(ctx.label) + '</h1><div style="font-size:13px; line-height:1.6;">' + (body || b5Esc(ctx.ch.summary || "")) + '</div><div style="font-size:11px; color:#555; margin-top:10px;">Cut along the border — one doctrine per card. July 2028 NextGen UBE.</div></div></body></html>');
  };
  window.bf5PocketAll = function (sid) {
    var subj = b5Subject(sid); if (!subj) return;
    var cards = subj.chapters.map(function (c, ci) {
      var ctx = b5CtxByKey(sid, ci);
      var pts = b5KeyPointsOf(c).slice(0, 6);
      return '<div style="border:2px solid #50594F; border-radius:8px; padding:16px; margin:0 0 18px; page-break-inside:avoid;"><div style="font-size:11px; letter-spacing:.14em;">BARFORGE · POCKET CARD</div><h2 style="font-size:17px; margin:5px 0 8px;">' + b5Esc(ctx.label) + '</h2><div style="font-size:12.5px; line-height:1.6;">' + pts.map(function (p) { return "<div><strong>" + b5Esc(p.h) + ":</strong> " + b5Esc(p.t) + "</div>"; }).join("") + "</div></div>";
    }).join("");
    b5Download("barforge-pocket-" + sid + "-all.html",
      '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Pocket Cards — ' + b5Esc(subj.name) + '</title></head><body style="font-family:Georgia,serif; padding:28px; color:#1c1917;"><h1>' + b5Esc(subj.name) + " — Pocket Cards</h1><p>One card per chapter. Print, cut, carry.</p>" + cards + "</body></html>");
  };
  function bf5RenderPocket() {
    var subj = b5Subject(B5PK.sid);
    var html = b5Head("MASTERY LAB · CARRY IT", "Printable Pocket Cards",
      "One card per doctrine: the rule lines, the cases, the New York split — cut out and carried. Each download is a print-ready file; print it from any browser.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><select class="bf4-select" onchange="bf5PkPick(this.value)">' + b5SubjectOptions(B5PK.sid) + "</select> " +
      '<button class="btn btn-primary" onclick="bf5PocketAll(\'' + B5PK.sid + '\')">Download all ' + (subj ? subj.chapters.length : 0) + " cards for this subject</button></div>";
    if (subj) {
      html += subj.chapters.map(function (c, ci) {
        var pts = b5KeyPointsOf(c).slice(0, 3);
        return '<div class="card" style="padding:14px; margin-bottom:9px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="serif-h3" style="font-size:15.5px;">Ch. ' + c.num + " — " + b5Esc(c.title) + '</span><button class="btn btn-sm btn-primary" onclick="bf5PocketOne(\'' + B5PK.sid + "'," + ci + ')">Download this card</button></div>' +
          (pts.length ? '<div style="font-size:12.5px; color:var(--text-secondary); line-height:1.6; margin-top:5px;">' + pts.map(function (p) { return "<strong>" + b5Esc(p.h) + ":</strong> " + b5Esc(String(p.t).slice(0, 130)) + "…"; }).join(" · ") + "</div>" : "") + "</div>";
      }).join("");
    }
    return html;
  }

  /* ==========================================================================
     SETTINGS & BACKUP — 16. SEARCH HISTORY · 17. AUTO NIGHT MODE ·
     18. READING PREFERENCES · 19. FULL BACKUP/RESTORE ·
     30. HIGHLIGHT COLOR MEANINGS · 35. OFFLINE QUESTION BANK
     ========================================================================== */
  var B5_COLOR_MEANINGS_DEFAULT = { yellow: "Rule — the black-letter statement", green: "Exception or safe harbor", pink: "Exam trap / common error", blue: "Case holding or example", orange: "New York distinction" };
  function b5ColorMeanings() {
    var saved = b5Get("bf5-color-meanings", {});
    var out = {};
    Object.keys(B5_COLOR_MEANINGS_DEFAULT).forEach(function (k) { out[k] = saved[k] || B5_COLOR_MEANINGS_DEFAULT[k]; });
    return out;
  }
  window.bf5SaveMeanings = function () {
    var out = {};
    Object.keys(B5_COLOR_MEANINGS_DEFAULT).forEach(function (k) {
      var el = document.getElementById("bf5-meaning-" + k);
      out[k] = el ? el.value.trim() : B5_COLOR_MEANINGS_DEFAULT[k];
    });
    b5Set("bf5-color-meanings", out);
    var s = document.getElementById("bf5-meaning-status"); if (s) s.textContent = "Meanings saved — they now label the highlighter everywhere.";
  };
  window.bf5SaveNight = function () {
    var el = document.getElementById("bf5-autonight");
    b5Set("bf5-autonight", el ? el.checked : false);
    b5ApplyAutoNight(true);
    var m = b5Main(); if (m && STATE.deskView === "settings5") m.innerHTML = bf5RenderSettings();
  };
  function b5ApplyAutoNight(force) {
    if (!b5Get("bf5-autonight", false)) return;
    var h = new Date().getHours();
    var night = h >= 19 || h < 7;
    var want = night ? "dark" : "light";
    if (document.documentElement.getAttribute("data-theme") !== want || force) {
      try { localStorage.setItem("barforge-theme", want); } catch (e) {}
      document.documentElement.setAttribute("data-theme", want);
      var label = document.getElementById("theme-toggle-label");
      if (label) label.textContent = want === "dark" ? "Light Mode" : "Dark Mode";
    }
  }
  window.bf5SaveReadPrefs = function () {
    var fs = document.getElementById("bf5-read-size"), lh = document.getElementById("bf5-read-lh");
    b5Set("bf5-readprefs", { size: fs ? parseFloat(fs.value) : 15, lh: lh ? parseFloat(lh.value) : 1.6 });
    b5ApplyReadPrefs();
    var s = document.getElementById("bf5-read-status"); if (s) s.textContent = "Reading preferences applied to the whole workspace.";
  };
  function b5ApplyReadPrefs() {
    var p = b5Get("bf5-readprefs", null);
    var c = document.getElementById("main-center-container");
    if (!c) return;
    if (p) { c.style.fontSize = p.size + "px"; c.style.lineHeight = p.lh; }
  }
  window.bf5Research = function (q) {
    var input = document.getElementById("global-search-input");
    if (input) { input.value = q; input.focus(); if (window.handleSearchInput) window.handleSearchInput(); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.bf5ClearSearches = function () { b5Set("bf5-searches", []); var m = b5Main(); if (m) m.innerHTML = bf5RenderSettings(); };
  /* 19. full backup / restore — every BarForge key in this browser */
  window.bf5ExportBackup = function () {
    var data = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && (k.indexOf("barforge") === 0 || k.indexOf("bf") === 0)) data[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    b5Download("barforge-full-backup.json", JSON.stringify({ app: "BarForge Backup", version: 5, exportedAt: new Date().toISOString(), keys: Object.keys(data).length, data: data }, null, 2), "application/json;charset=utf-8");
  };
  window.bf5ImportBackup = function (input) {
    if (!input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        if (parsed && parsed.app === "BarForge Backup" && parsed.data) {
          Object.keys(parsed.data).forEach(function (k) { try { localStorage.setItem(k, parsed.data[k]); } catch (e) {} });
          var s = document.getElementById("bf5-backup-status");
          if (s) s.textContent = "Backup restored (" + Object.keys(parsed.data).length + " keys). Reloading your views…";
          setTimeout(function () { renderAll(); }, 600);
        }
      } catch (e) {}
    };
    reader.readAsText(input.files[0]);
  };
  /* 35. offline question bank — a self-contained file per subject */
  window.bf5OfflineBank = function (sid) {
    var subj = b5Subject(sid); if (!subj) return;
    var status = document.getElementById("bf5-bank-status");
    if (status) status.textContent = "Building the " + subj.name + " bank file…";
    setTimeout(function () {
      var sections = subj.chapters.map(function (c) {
        var bank = null;
        try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(sid, c.num, c.title || "") : null; } catch (e) {}
        if (!bank || !bank.length) return "";
        var qs = bank.map(function (q, qi) {
          var letters = "ABCDEF";
          return '<div style="margin:0 0 14px;"><strong>' + (qi + 1) + ".</strong> " + b5Esc(q.stem) + "<br>" + q.options.map(function (o, oi) { return letters[oi] + ") " + b5Esc(o); }).join("<br>") +
            '<div style="color:#444; font-size:12.5px; margin-top:3px;"><strong>Answer: ' + letters[q.correctIndices[0]] + ".</strong> " + b5Esc(q.explanation || "") + "<br><em>Source: " + b5Esc(b5SourceFor(sid)) + "</em></div></div>";
        }).join("");
        return "<h2>Chapter " + c.num + " — " + b5Esc(c.title) + "</h2>" + qs;
      }).join("");
      b5Download("barforge-offline-bank-" + sid + ".html",
        '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Offline Question Bank — ' + b5Esc(subj.name) + '</title></head><body style="font-family:Georgia,serif; padding:32px; color:#1c1917; line-height:1.55; max-width:860px;"><div><strong>BARFORGE · OFFLINE QUESTION BANK</strong></div><h1>' + b5Esc(subj.name) + '</h1><p>Every lecture question for this subject, with answers and explanations — one file, works with no connection. Exported ' + new Date().toLocaleString() + ".</p>" + sections + "</body></html>");
      if (status) status.textContent = subj.name + " bank downloaded — it opens offline in any browser.";
    }, 60);
  };
  function bf5RenderSettings() {
    var searches = b5Get("bf5-searches", []);
    var meanings = b5ColorMeanings();
    var prefs = b5Get("bf5-readprefs", { size: 15, lh: 1.6 });
    var colors = { yellow: "#eab308", green: "#22c55e", pink: "#ec4899", blue: "#3b82f6", orange: "#f97316" };
    var html = b5Head("MASTERY LAB · SETTINGS", "Settings, Backup & Offline Bank",
      "Your preferences, your history, and your data — everything BarForge keeps for you lives in this browser, and all of it can leave with you in one file.");
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Reading Preferences</div>' +
      '<label style="display:block; font-size:13px; margin-top:10px;">Text size: <span id="bf5-read-size-label">' + prefs.size + 'px</span><input type="range" id="bf5-read-size" min="13.5" max="19" step="0.5" value="' + prefs.size + '" style="width:100%;" oninput="document.getElementById(\'bf5-read-size-label\').textContent = this.value + \'px\'"></label>' +
      '<label style="display:block; font-size:13px; margin-top:10px;">Line spacing: <span id="bf5-read-lh-label">' + prefs.lh + '</span><input type="range" id="bf5-read-lh" min="1.4" max="2.1" step="0.05" value="' + prefs.lh + '" style="width:100%;" oninput="document.getElementById(\'bf5-read-lh-label\').textContent = this.value"></label>' +
      '<div style="margin-top:10px;"><button class="btn btn-primary btn-sm" onclick="bf5SaveReadPrefs()">Apply to the workspace</button> <span id="bf5-read-status" style="font-size:12.5px; color:var(--text-muted);"></span></div>' +
      '<div class="serif-h3" style="margin-top:18px;">Auto Night Mode</div>' +
      '<label style="display:flex; gap:8px; align-items:flex-start; font-size:13.5px; margin-top:8px;"><input type="checkbox" id="bf5-autonight"' + (b5Get("bf5-autonight", false) ? " checked" : "") + ' onchange="bf5SaveNight()"> Dark mode turns itself on at 7 PM and off at 7 AM. The manual Dark Mode button still works whenever auto mode is off.</label></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Search History</div>' +
      (searches.length ? searches.slice(0, 15).map(function (s) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b5Esc(s.q) + '</span><span style="display:flex; gap:6px; align-items:center;"><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(s.ts).toLocaleDateString([], { month: "short", day: "numeric" }) + '</span><button class="btn btn-sm" onclick="bf5Research(\'' + b5Esc(s.q).replace(/'/g, "\\'") + '\')">Search again</button></span></div>';
      }).join("") + '<div style="margin-top:8px;"><button class="btn btn-sm" onclick="bf5ClearSearches()">Clear history</button></div>'
        : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No searches yet — everything you type in the search box collects here.</p>') + "</div></div>";
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Highlight Color Meanings</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Give each highlighter color a job, so a page of highlights reads at a glance. Defaults are set; rewrite any of them.</p>' +
      Object.keys(B5_COLOR_MEANINGS_DEFAULT).map(function (k) {
        return '<label style="display:flex; gap:8px; align-items:center; margin-top:8px;"><span class="bf4-dot-static" style="background:' + colors[k] + ';"></span><input id="bf5-meaning-' + k + '" class="search-input" style="padding:8px 10px;" value="' + b5Esc(meanings[k]) + '"></label>';
      }).join("") +
      '<div style="margin-top:10px;"><button class="btn btn-primary btn-sm" onclick="bf5SaveMeanings()">Save meanings</button> <span id="bf5-meaning-status" style="font-size:12.5px; color:var(--text-muted);"></span> <button class="btn btn-sm" onclick="bfGo4(\'hlguide\')">Highlighter guide</button></div></div>';
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Full Backup &amp; Restore</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">One file with everything: progress, highlights, notebooks, notes, ratings, schedules, reminders — every BarForge key in this browser. Restoring replaces the current data on this device with the file\'s data.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-primary" onclick="bf5ExportBackup()">Download full backup</button>' +
      '<label class="btn" style="cursor:pointer;">Restore from a backup<input type="file" accept=".json,application/json" style="display:none;" onchange="bf5ImportBackup(this)"></label></div>' +
      '<div id="bf5-backup-status" style="font-size:12.5px; color:var(--text-muted); margin-top:8px;"></div></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Offline Question Bank</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Download a subject\'s complete lecture question bank — questions, answers, explanations, source labels — as one self-contained file that works with no connection.</p>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">' +
      (function () { try { return SUBJECTS_DATA.map(function (s) { return '<button class="btn btn-sm" onclick="bf5OfflineBank(\'' + s.id + '\')">' + b5Esc(s.name) + "</button>"; }).join(""); } catch (e) { return ""; } })() + "</div>" +
      '<div id="bf5-bank-status" style="font-size:12.5px; color:var(--text-muted); margin-top:8px;"></div>' +
      '<div style="margin-top:8px;"><button class="btn btn-sm" onclick="bfGo(\'offline\')">App offline mode</button></div></div></div>';
    return html;
  }

  /* ==========================================================================
     VIEW REGISTRY + NAVIGATION
     ========================================================================== */
  var BF5_VIEWS = { lecturelab: 1, reviewqueue: 1, progresslab: 1, bubble: 1, trainers: 1, casematch: 1, statutes: 1, updates: 1, planner: 1, keypoints: 1, audioflash: 1, writinglab: 1, examdaylab: 1, mastery: 1, pocket: 1, settings5: 1 };
  window.BF5_VIEWS = BF5_VIEWS;
  window.bfGo5 = function (view) {
    B5RUN = null;
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  function bf5RenderView(view) {
    if (view === "lecturelab") return bf5RenderLectureLab();
    if (view === "reviewqueue") return bf5RenderReviewQueue();
    if (view === "progresslab") return bf5RenderProgressLab();
    if (view === "bubble") return bf5RenderBubble();
    if (view === "trainers") return bf5RenderTrainers();
    if (view === "casematch") return bf5RenderCaseMatch();
    if (view === "statutes") return bf5RenderStatutes();
    if (view === "updates") return bf5RenderUpdates();
    if (view === "planner") return bf5RenderPlanner();
    if (view === "keypoints") return bf5RenderKeyPoints();
    if (view === "audioflash") return bf5RenderAudioFlash();
    if (view === "writinglab") return bf5RenderWritingLab();
    if (view === "examdaylab") return bf5RenderExamDay();
    if (view === "mastery") return bf5RenderMastery();
    if (view === "pocket") return bf5RenderPocket();
    if (view === "settings5") return bf5RenderSettings();
    return "";
  }
  function bf5UpdateNav() {
    Object.keys(BF5_VIEWS).forEach(function (v) {
      var el = document.getElementById("desk5-" + v);
      if (el) el.classList.toggle("active", STATE.deskView === v);
    });
    var dueEl = document.getElementById("bf5-due-badge");
    if (dueEl) { var d = b5DueItems().due.length; dueEl.textContent = d ? d + " due" : "Queue"; }
  }

  /* ==========================================================================
     50. COUNTDOWN ON EVERY PAGE — a slim bar above the search box, present
     in the main column no matter which view is open.
     ========================================================================== */
  function bf5EnsureCountdown() {
    try {
      var main = document.querySelector(".main-center");
      if (typeof STATE !== "undefined" && STATE.deskView === "dashboard") { var exBar = document.getElementById("bf5-countdown-bar"); if (exBar) exBar.remove(); return; }
      if (!main || document.getElementById("bf5-countdown-bar")) return;
      var bar = document.createElement("div");
      bar.id = "bf5-countdown-bar";
      bar.className = "bf5-countdown-bar";
      var days = b5DaysToExam();
      bar.innerHTML = '<span><strong>NextGen UBE · New York — July 25–26, 2028</strong> · ' + days + " day" + (days === 1 ? "" : "s") + ' to go</span>' +
        '<span style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-sm" onclick="bfGo5(\'reviewqueue\')">Today\'s queue</button><button class="btn btn-sm" onclick="bfGo5(\'planner\')">Plan</button></span>';
      main.insertBefore(bar, main.firstChild);
    } catch (e) {}
  }

  /* ==========================================================================
     LECTURE PANEL INJECTION — ratings (15/33), reading time (42), and the
     doors to voice notes, drawing, and key-points, on every lecture page.
     ========================================================================== */
  function bf5InjectLecturePanel() {
    try {
      if (STATE.deskView !== "subject") return;
      var main = b5Main();
      if (!main || document.getElementById("bf5-lecture-panel")) return;
      var ctx = b5Context(); if (!ctx) return;
      var ratings = b5Get("bf5-ratings", {});
      var my = ratings[ctx.key] || {};
      var voiceCount = b5Get("bf5-voicenotes", []).filter(function (n) { return n.ctxKey === ctx.key; }).length;
      var hasDrawing = !!b5Get("bf5-drawings", {})[ctx.key];
      var hasNote = !!b5Get("bf5-notes", {})[ctx.key];
      var mins = b5ReadingMinutes(ctx);
      var panel = document.createElement("div");
      panel.id = "bf5-lecture-panel";
      panel.className = "card";
      panel.style.cssText = "padding:15px; margin-top:4px;";
      panel.innerHTML = '<div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">LECTURE LAB · THIS LECTURE</span>' +
        (mins ? '<span class="pill-badge gold">Reading time ≈ ' + mins + " min</span>" : "") + "</div>" +
        '<div style="display:flex; gap:16px; flex-wrap:wrap; margin-top:8px; align-items:center;">' +
        '<span style="font-size:12.5px;"><strong>Clarity</strong> <span style="display:inline-flex; gap:3px; vertical-align:-4px;">' + b5StarRow("clarity", ctx.key, my.clarity || 0) + "</span></span>" +
        '<span style="font-size:12.5px;"><strong>Difficulty</strong> <span style="display:inline-flex; gap:3px; vertical-align:-4px;">' + b5StarRow("difficulty", ctx.key, my.difficulty || 0) + "</span></span>" +
        '<span style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-sm btn-primary" onclick="bf5OpenLab()">Voice notes' + (voiceCount ? " (" + voiceCount + ")" : "") + ' · Drawing' + (hasDrawing ? " ✓" : "") + ' · Notes' + (hasNote ? " ✓" : "") + '</button>' +
        '<button class="btn btn-sm" onclick="bf5ToggleKeyPoints()">Key-points mode</button></span></div>';
      main.appendChild(panel);
    } catch (e) {}
  }
  window.bf5OpenLab = function () {
    var ctx = b5Context();
    if (ctx) B5LL_SEL = ctx.key;
    bfGo5("lecturelab");
  };

  /* ==========================================================================
     41. VIDEO SPEED CONTROL — on the Lectures tab. YouTube embeds receive
     the rate through the player API; local audio/video elements are set
     directly. 49. INLINE TERM DEFINITIONS — on the Resources tab.
     ========================================================================== */
  function bf5InjectVideoSpeed() {
    try {
      if (STATE.deskView !== "subject" || STATE.workspaceTab !== "lectures") return;
      var stage = document.querySelector(".media-stage");
      if (!stage || document.getElementById("bf5-vrate")) return;
      var rate = b5Get("bf5-vrate", 1);
      var row = document.createElement("div");
      row.id = "bf5-vrate";
      row.className = "bf5-vrate";
      row.innerHTML = '<span class="lecture-switcher-label" style="margin:0;">VIDEO SPEED</span>' +
        [0.75, 1, 1.25, 1.5, 1.75, 2].map(function (r) {
          return '<button class="lecture-switch-btn' + (rate === r ? " active" : "") + '" onclick="bf5SetVideoRate(' + r + ')">' + r + "×</button>";
        }).join("");
      stage.appendChild(row);
    } catch (e) {}
  }
  window.bf5SetVideoRate = function (rate) {
    b5Set("bf5-vrate", rate);
    document.querySelectorAll("video, audio").forEach(function (el) { try { el.playbackRate = rate; } catch (e) {} });
    document.querySelectorAll('iframe[src*="youtube"]').forEach(function (f) {
      try {
        if (f.src.indexOf("enablejsapi=1") === -1) {
          f.src = f.src + (f.src.indexOf("?") === -1 ? "?" : "&") + "enablejsapi=1";
          setTimeout(function () { bf5YtRate(f, rate); }, 900);
        } else bf5YtRate(f, rate);
      } catch (e) {}
    });
    document.querySelectorAll("#bf5-vrate .lecture-switch-btn").forEach(function (b) {
      b.classList.toggle("active", b.textContent === rate + "×");
    });
  };
  function bf5YtRate(frame, rate) {
    try { frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: "setPlaybackRate", args: [rate] }), "*"); } catch (e) {}
  }
  var B5_TERMS = {
    "hearsay": "An out-of-court statement offered to prove the truth of the matter asserted (FRE 801(c)).",
    "diversity jurisdiction": "Federal jurisdiction under 28 U.S.C. § 1332: complete diversity of citizenship plus more than $75,000 in controversy.",
    "subject-matter jurisdiction": "The court's power over the type of case — it cannot be waived and can be raised at any time.",
    "personal jurisdiction": "The court's power over this defendant — minimum contacts, fairness, and a long-arm statute.",
    "summary judgment": "Judgment without trial when no genuine dispute of material fact exists (FRCP 56).",
    "consideration": "The bargained-for exchange that makes a promise enforceable.",
    "promissory estoppel": "Enforcement of a promise without consideration where reliance was foreseeable (Restatement § 90).",
    "statute of frauds": "The writing requirement for certain contracts — remember MYLEGS.",
    "parol evidence": "Prior agreements offered to change an integrated writing — generally barred.",
    "negligence per se": "An unexcused statutory violation that sets duty and breach when the plaintiff is in the protected class.",
    "res ipsa loquitur": "The thing speaks for itself: an accident that ordinarily needs negligence, from an instrumentality in the defendant's control.",
    "proximate cause": "Liability limited to harms within the scope of the risk that made the conduct negligent.",
    "strict scrutiny": "Narrow tailoring to a compelling interest — the hardest constitutional test.",
    "intermediate scrutiny": "Substantially related to an important interest — used for sex-based classifications and some speech rules.",
    "rational basis": "Rationally related to a legitimate interest — the default, deferential test.",
    "commerce clause": "Congress's power over channels, instrumentalities, and activities substantially affecting interstate commerce.",
    "due process": "Fifth/Fourteenth Amendment limits: no deprivation of life, liberty, or property without fair procedures — and some rights are protected substantively.",
    "equal protection": "No state shall deny any person the equal protection of the laws — the classification tests live here.",
    "miranda": "Custodial interrogation requires the Miranda warnings; unwarned statements are excluded from the case-in-chief.",
    "exclusionary rule": "Illegally obtained evidence is excluded (Mapp) — with federal exceptions New York partly rejects (Bigelow).",
    "reasonable suspicion": "Specific, articulable facts supporting a brief investigatory stop (Terry) — less than probable cause.",
    "probable cause": "Facts warranting a reasonable belief that an offense occurred or evidence will be found.",
    "standing": "Injury in fact, causation, redressability — the plaintiff's ticket into federal court.",
    "injunction": "A court order compelling or forbidding conduct — TRO, preliminary, or permanent (FRCP 65).",
    "venue": "The proper district: defendant residence or where a substantial part of the events occurred (28 U.S.C. § 1391).",
    "removal": "A defendant's right to move a state-court case that could have been filed in federal court (28 U.S.C. § 1441).",
    "domicile": "Presence plus intent to remain indefinitely — controls a natural person's citizenship for diversity.",
    "holding": "The decision on the issue plus the reasoning necessary to it — the part that binds.",
    "precedent": "A prior decision that controls or persuades in a later case (stare decisis).",
    "damages": "Money awarded for loss — expectation, reliance, and restitution measure contract recovery.",
    "specific performance": "An equitable order to perform the contract itself — for unique goods and land, not ordinary services.",
    "offer": "A manifestation of willingness to bargain that gives the offeree the power of acceptance.",
    "counteroffer": "A response that changes the terms — at common law it rejects the original offer (mirror-image rule).",
    "impeachment": "Attacking a witness's credibility — bias, prior inconsistent statements, convictions, character for untruthfulness.",
    "relevance": "Evidence is relevant if it makes a fact of consequence more or less probable (FRE 401)."
  };
  function bf5InjectTerms() {
    try {
      if (STATE.deskView !== "subject" || STATE.workspaceTab !== "resources") return;
      var container = b5Main();
      if (!container || container.querySelector(".bf5-term")) return;
      var terms = Object.keys(B5_TERMS).sort(function (a, b) { return b.length - a.length; });
      var used = {};
      var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          if (!n.nodeValue || n.nodeValue.trim().length < 12) return NodeFilter.FILTER_REJECT;
          var p = n.parentNode;
          while (p && p !== container) {
            var nm = p.nodeName;
            if (nm === "BUTTON" || nm === "SCRIPT" || nm === "STYLE" || nm === "SELECT" || nm === "TEXTAREA" || nm === "A" || p.classList && (p.classList.contains("bf5-term") || p.classList.contains("bf4-ctxbar"))) return NodeFilter.FILTER_REJECT;
            p = p.parentNode;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      var wrapped = 0;
      nodes.forEach(function (node) {
        if (wrapped >= 16) return;
        var text = node.nodeValue;
        var lower = text.toLowerCase();
        for (var i = 0; i < terms.length; i++) {
          var t = terms[i];
          if (used[t]) continue;
          var ix = lower.indexOf(t);
          if (ix === -1) continue;
          var before = node, mid = before;
          if (ix > 0) mid = before.splitText(ix);
          if (mid.nodeValue.length > t.length) mid.splitText(t.length);
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "bf5-term";
          btn.textContent = mid.nodeValue;
          btn.setAttribute("data-def", B5_TERMS[t]);
          btn.title = "Tap for the definition";
          btn.onclick = function (ev) { ev.stopPropagation(); bf5ShowTerm(btn); };
          mid.parentNode.replaceChild(btn, mid);
          used[t] = true; wrapped++;
          break;
        }
      });
    } catch (e) {}
  }
  window.bf5ShowTerm = function (btn) {
    var old = document.getElementById("bf5-term-pop");
    if (old) old.remove();
    var pop = document.createElement("div");
    pop.id = "bf5-term-pop";
    pop.className = "bf5-term-pop";
    pop.innerHTML = "<strong>" + b5Esc(btn.textContent) + "</strong><br>" + b5Esc(btn.getAttribute("data-def") || "") +
      '<div style="margin-top:7px;"><button class="btn btn-sm" onclick="document.getElementById(\'bf5-term-pop\').remove()">Close</button> <button class="btn btn-sm" onclick="bfGo2(\'glossary\')">Full glossary</button></div>';
    document.body.appendChild(pop);
    var r = btn.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(window.innerWidth - 330, r.left)) + "px";
    pop.style.top = Math.min(window.innerHeight - 200, r.bottom + 8) + "px";
  };

  /* ==========================================================================
     16. SEARCH HISTORY CAPTURE — wraps the live search handler.
     30. COLOR LEGEND — appended to the Highlights Notebook.
     ========================================================================== */
  (function b5WrapSearch() {
    var orig = window.handleSearchInput;
    if (typeof orig !== "function") return;
    var timer = null;
    window.handleSearchInput = function () {
      orig.apply(null, arguments);
      clearTimeout(timer);
      timer = setTimeout(function () {
        try {
          var input = document.getElementById("global-search-input");
          var q = input ? input.value.trim() : "";
          if (q.length < 3) return;
          var list = b5Get("bf5-searches", []);
          if (list.length && list[0].q.toLowerCase() === q.toLowerCase()) return;
          list.unshift({ q: q, ts: Date.now() });
          b5Set("bf5-searches", list.slice(0, 30));
        } catch (e) {}
      }, 900);
    };
  })();
  function bf5InjectColorLegend() {
    try {
      if (STATE.deskView !== "notebook") return;
      var main = b5Main();
      if (!main || document.getElementById("bf5-color-legend")) return;
      var meanings = b5ColorMeanings();
      var colors = { yellow: "#eab308", green: "#22c55e", pink: "#ec4899", blue: "#3b82f6", orange: "#f97316" };
      var div = document.createElement("div");
      div.id = "bf5-color-legend";
      div.className = "card";
      div.style.cssText = "padding:14px; margin-top:4px;";
      div.innerHTML = '<div class="eyebrow">YOUR COLOR SYSTEM</div><div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:8px;">' +
        Object.keys(meanings).map(function (k) {
          return '<span style="font-size:12.5px;"><span class="bf4-dot-static" style="background:' + colors[k] + ';"></span> ' + b5Esc(meanings[k]) + "</span>";
        }).join("") + '</div><div style="margin-top:8px;"><button class="btn btn-sm" onclick="bfGo5(\'settings5\')">Change the meanings</button></div>';
      main.appendChild(div);
    } catch (e) {}
  }

  /* ==========================================================================
     RENDER INTEGRATION + INIT
     ========================================================================== */
  var __b5OrigRenderAll = renderAll;
  renderAll = function () {
    __b5OrigRenderAll();
    if (BF5_VIEWS[STATE.deskView]) {
      var main = b5Main();
      if (main) main.innerHTML = bf5RenderView(STATE.deskView);
      if (STATE.deskView === "lecturelab") {
        setTimeout(function () { var c = b5LabCtx(); if (c) b5DrawInit(c.key); }, 70);
      }
    }
    bf5UpdateNav();
    bf5EnsureCountdown();
    bf5InjectLecturePanel();
    bf5InjectVideoSpeed();
    bf5InjectColorLegend();
    b5ApplyReadPrefs();
    setTimeout(bf5InjectTerms, 260);
  };
  function bf5Init() {
    bf5EnsureCountdown();
    b5ApplyAutoNight(false);
    b5ApplyReadPrefs();
    setInterval(function () { b5ApplyAutoNight(false); }, 60000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bf5Init);
  else bf5Init();
})();
