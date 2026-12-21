/* ============================================================================
   BARFORGE — DEPTH LAB LAYER (features8.js — the 200 improvements)
   Purely additive: no existing view, question, brief, lecture, video, or
   resource is changed. This file also owns the BOTTOM NAVIGATION that
   replaced the left sidebar: Dashboard · Subjects · Cases · Tests · More.
   "More" opens the panel that holds every pre-existing sidebar section
   (unchanged markup, unchanged ids) plus the Depth Lab group below.
   Number map: lectures8 = 1–5 · notes8 = 6–20 · questions8 = 21–40 ·
   briefs8 = 41–60 · cards8 = 61–80 · essay8 = 81–100 · progress8 = 101–120 ·
   theme8 = 121–140 · groups8 = 141–160 · resources8 = 161–180 ·
   examsim8 = 181–190 · examwidgets8 = 191–200 · subjects8 = Subjects tab.
   ============================================================================ */
(function () {
  "use strict";

  /* ---------------- storage + tiny helpers ---------------- */
  function b8Get(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function b8Set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function b8Esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function b8Main() { return document.getElementById("main-center-container"); }
  function b8Head(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + b8Esc(eyebrow) + "</div>" +
      '<h1 class="serif-h1">' + b8Esc(title) + "</h1>" +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + "</p>" : "") + "</div>";
  }
  function b8Download(name, text, type) {
    try {
      var blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a"); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 800);
    } catch (e) {}
  }
  function b8Sentences(text) {
    return String(text || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 12; });
  }
  function b8DayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function b8Ctx() {
    try {
      var subj = getCurrentSubject(); var ch = getCurrentChapter();
      return { subj: subj, ch: ch, sid: subj.id, chIdx: STATE.currentChapterIndex, key: subj.id + ":" + STATE.currentChapterIndex };
    } catch (e) { return null; }
  }
  function b8DaysToExam() {
    var target = new Date(2028, 6, 25); var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.ceil((target - today) / 86400000));
  }

  /* ==========================================================================
     BOTTOM NAVIGATION + MORE PANEL + HEADER COUNTDOWN
     ========================================================================== */
  window.bfToggleMore = function (force) {
    var open = typeof force === "boolean" ? force : !document.body.classList.contains("more-open");
    document.body.classList.toggle("more-open", open);
    var bd = document.getElementById("more-backdrop"); if (bd) bd.style.display = open ? "block" : "none";
    var btn = document.getElementById("bnav-more");
    if (btn) { btn.classList.toggle("active", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); }
    if (open) { var p = document.getElementById("more-panel"); if (p) p.scrollTop = 0; }
  };
  window.bfNavGo = function (tab) {
    window.bfToggleMore(false);
    if (tab === "dashboard") switchDeskView("dashboard");
    else if (tab === "subjects") bfGo8("subjects8");
    else if (tab === "cases") switchDeskView("allcases");
    else if (tab === "tests") { try { openSubject(STATE.currentSubjectId, STATE.currentChapterIndex, "tests"); } catch (e) { switchDeskView("simulator"); } }
    bf8UpdateBottomNav();
  };
  function bf8UpdateBottomNav() {
    var map = { dashboard: "dashboard", subjects8: "subjects", subject: "subjects", allcases: "cases", simulator: "tests" };
    var tab = map[STATE.deskView] || "more";
    if (STATE.deskView === "subject") {
      if (STATE.workspaceTab === "cases") tab = "cases";
      else if (STATE.workspaceTab === "tests") tab = "tests";
    }
    ["dashboard", "subjects", "cases", "tests", "more"].forEach(function (t) {
      var el = document.getElementById("bnav-" + t);
      if (el) el.classList.toggle("active", t === tab && !(t === "more" && document.body.classList.contains("more-open") === false && false));
    });
    var more = document.getElementById("bnav-more");
    if (more && tab === "more") more.classList.add("active");
  }
  function bf8UpdateCountdown() {
    var el = document.getElementById("top-countdown");
    if (el) el.innerHTML = "NextGen UBE · New York — July 25–26, 2028 · <strong>" + b8DaysToExam() + " days to go</strong>";
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (t && t.closest && t.closest("#more-panel .nav-btn")) window.bfToggleMore(false);
    if (t && t.closest && t.closest(".bnav-btn") && !t.closest("#bnav-more")) { /* nav handled inline */ }
  });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") window.bfToggleMore(false); });

  /* ==========================================================================
     SUBJECTS TAB — the 9 subjects as a grid (or list)
     ========================================================================== */
  var B8_SUBJ_MODE = "grid";
  window.bf8SubjMode = function (m) { B8_SUBJ_MODE = m; renderAll(); };
  function bf8RenderSubjects() {
    var cards = SUBJECTS_DATA.map(function (s) {
      var done = 0;
      try { done = Array.from(STATE.completedCases).filter(function (k) { return k.indexOf(s.id + ":") === 0; }).length; } catch (e) {}
      var pct = Math.min(100, Math.round((done / s.totalAssignedCases) * 100));
      return '<div class="card bf8-subject-card" style="margin-bottom:0;">' +
        '<div style="display:flex; justify-content:space-between; gap:8px; align-items:flex-start;"><h3 class="serif-h3">' + b8Esc(s.name) + '</h3><span class="pill-badge' + (s.id === "family" ? " burgundy" : "") + '">' + s.totalChapters + " chapters</span></div>" +
        '<div style="font-size:12.5px; color:var(--text-muted);">' + s.totalAssignedCases + " assigned cases · " + done + " complete (" + pct + "%)</div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + Math.max(pct, done > 0 ? 2 : 0) + '%;"></div></div>' +
        '<div class="bf8-tab-row">' +
        '<button class="btn btn-sm btn-primary" onclick="openSubject(\'' + s.id + '\', 0, \'lectures\')">Lectures</button>' +
        '<button class="btn btn-sm" onclick="openSubject(\'' + s.id + '\', 0, \'resources\')">Resources</button>' +
        '<button class="btn btn-sm" onclick="openSubject(\'' + s.id + '\', 0, \'cases\')">Cases</button>' +
        '<button class="btn btn-sm" onclick="openSubject(\'' + s.id + '\', 0, \'tests\')">Tests</button>' +
        '<button class="btn btn-sm" onclick="openSubject(\'' + s.id + '\', 0, \'flashcards\')">Flashcards</button>' +
        "</div></div>";
    }).join("");
    return b8Head("SUBJECTS", "All 9 subjects", "Every subject, one tap from its lectures, resources, cases, tests, and flashcards. Progress is your completed assigned cases.") +
      '<div style="display:flex; gap:8px;"><button class="btn btn-sm' + (B8_SUBJ_MODE === "grid" ? " btn-primary" : "") + '" onclick="bf8SubjMode(\'grid\')">Grid</button>' +
      '<button class="btn btn-sm' + (B8_SUBJ_MODE === "list" ? " btn-primary" : "") + '" onclick="bf8SubjMode(\'list\')">List</button></div>' +
      '<div class="bf8-subject-grid' + (B8_SUBJ_MODE === "list" ? " list" : "") + '">' + cards + "</div>";
  }

  /* ==========================================================================
     LECTURES DEPTH — 1 captions · 2 transcript highlighting · 3 position
     memory · 4 watch history · 5 watch time
     ========================================================================== */
  function b8TranscriptLines(ctx) {
    var src = "";
    if (ctx.ch.lectureScript) src = ctx.ch.lectureScript;
    else src = [ctx.ch.summary, ctx.ch.examNote, ctx.ch.nyNote, ctx.ch.resources ? ctx.ch.resources.plainEnglish : ""].filter(Boolean).join(" ");
    return b8Sentences(src).slice(0, 60).map(function (text, i) { return { t: i * 20, text: text }; });
  }
  var B8CAP = { playing: false, pos: 0, speed: 1, ctxKey: "", follow: true };
  function b8WatchStore() { return b8Get("bf8-watch", { total: 0, byDay: {}, history: [] }); }
  function b8LogWatchOpen(ctx) {
    var w = b8WatchStore();
    var title = ctx.subj.name + " — Ch. " + ctx.ch.num + ": " + ctx.ch.title;
    if (!w.history.length || w.history[0].key !== ctx.key || Date.now() - w.history[0].ts > 600000) {
      w.history.unshift({ key: ctx.key, title: title, ts: Date.now() });
      w.history = w.history.slice(0, 40); b8Set("bf8-watch", w);
    }
  }
  setInterval(function () {
    if (!B8CAP.playing) return;
    B8CAP.pos += B8CAP.speed;
    var w = b8WatchStore(); var dk = b8DayKey();
    w.total += 1; w.byDay[dk] = (w.byDay[dk] || 0) + 1;
    if (Math.round(B8CAP.pos) % 10 === 0) b8Set("bf8-watch", w); else { try { localStorage.setItem("bf8-watch", JSON.stringify(w)); } catch (e) {} }
    var timeEl = document.getElementById("bf8-cap-time");
    if (timeEl) {
      var lines = b8TranscriptLines(b8Ctx() || { ch: { summary: "" }, subj: { name: "" }, chIdx: 0, sid: "", key: "" });
      var cur = 0; lines.forEach(function (l, i) { if (B8CAP.pos >= l.t) cur = i; });
      timeEl.textContent = "▶ " + Math.floor(B8CAP.pos / 60) + ":" + String(Math.floor(B8CAP.pos % 60)).padStart(2, "0") + " · line " + (cur + 1) + " of " + lines.length;
      document.querySelectorAll(".bf8-cap-line").forEach(function (el, i) {
        var on = i === cur; el.classList.toggle("cur", on);
        if (on && B8CAP.follow) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
  }, 1000);
  window.bf8CapPlay = function () { B8CAP.playing = true; renderAll(); };
  window.bf8CapPause = function () { B8CAP.playing = false; var w = b8WatchStore(); b8Set("bf8-watch", w); renderAll(); };
  window.bf8CapSeek = function (sec) { B8CAP.pos = sec; renderAll(); };
  window.bf8CapSpeed = function (v) { B8CAP.speed = parseFloat(v) || 1; };
  window.bf8CapFollow = function () { B8CAP.follow = !B8CAP.follow; renderAll(); };
  window.bf8SavePos = function () {
    var ctx = b8Ctx(); if (!ctx) return;
    var all = b8Get("bf8-positions", {}); all[ctx.key] = Math.round(B8CAP.pos); b8Set("bf8-positions", all); renderAll();
  };
  window.bf8ResumePos = function () {
    var ctx = b8Ctx(); if (!ctx) return;
    var all = b8Get("bf8-positions", {}); B8CAP.pos = all[ctx.key] || 0; B8CAP.playing = true; renderAll();
  };
  function bf8RenderLectures() {
    var ctx = b8Ctx(); if (!ctx) return b8Head("LECTURE DEPTH", "No lecture open", "Open any lecture first.");
    if (B8CAP.ctxKey !== ctx.key) { B8CAP.ctxKey = ctx.key; var saved = b8Get("bf8-positions", {})[ctx.key]; B8CAP.pos = saved || 0; }
    b8LogWatchOpen(ctx);
    var lines = b8TranscriptLines(ctx);
    var cur = 0; lines.forEach(function (l, i) { if (B8CAP.pos >= l.t) cur = i; });
    var w = b8WatchStore();
    var mins = function (s) { return s >= 3600 ? Math.floor(s / 3600) + "h " + Math.round((s % 3600) / 60) + "m" : Math.round(s / 60) + " min"; };
    var posSaved = b8Get("bf8-positions", {})[ctx.key];
    var capHtml = lines.map(function (l, i) {
      return '<div class="bf8-cap-line' + (i === cur ? " cur" : "") + '" onclick="bf8CapSeek(' + l.t + ')"><span style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted);">' + Math.floor(l.t / 60) + ":" + String(l.t % 60).padStart(2, "0") + "</span> " + b8Esc(l.text) + "</div>";
    }).join("");
    var hist = w.history.map(function (h) {
      return '<div class="bf8-check-row"><span style="flex:1;">' + b8Esc(h.title) + '</span><span style="color:var(--text-muted); font-size:12px;">' + new Date(h.ts).toLocaleString() + "</span></div>";
    }).join("");
    return b8Head("LECTURE DEPTH · " + b8Esc(ctx.subj.name.toUpperCase()), "Captions, transcript & memory — Ch. " + ctx.ch.num,
      "A timed caption track built from this lecture's own script and summary. It plays in step with your study timer, remembers where you stopped, and keeps your watch history and watch time.") +
      '<div class="card"><div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">CAPTIONS & TRANSCRIPT (1 · 2)</span>' +
      '<span class="pill-badge gold" id="bf8-cap-time">❚❚ ' + Math.floor(B8CAP.pos / 60) + ":" + String(Math.floor(B8CAP.pos % 60)).padStart(2, "0") + "</span></div>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;">' +
      (B8CAP.playing ? '<button class="btn btn-primary" onclick="bf8CapPause()">Pause</button>' : '<button class="btn btn-primary" onclick="bf8CapPlay()">Play caption track</button>') +
      '<label style="font-size:12.5px;">Speed <select class="bf8-select" style="width:auto; display:inline-block;" onchange="bf8CapSpeed(this.value)">' +
      [0.75, 1, 1.25, 1.5, 2].map(function (s) { return '<option value="' + s + '"' + (B8CAP.speed === s ? " selected" : "") + ">" + s + "×</option>"; }).join("") + "</select></label>" +
      '<button class="btn btn-sm" onclick="bf8CapFollow()">Follow-along: ' + (B8CAP.follow ? "On" : "Off") + "</button>" +
      '<button class="btn btn-sm" onclick="openSubject(\'' + ctx.sid + '\', ' + ctx.chIdx + ', \'lectures\')">Open the video lecture</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Tip: turn on the CC button inside the YouTube player for the video\'s own captions; this track mirrors the lecture script line by line. Tap any line to jump the track there.</p>' +
      '<div style="max-height:340px; overflow-y:auto; margin-top:8px;">' + (capHtml || '<p style="font-size:13px; color:var(--text-muted);">No script text for this chapter yet.</p>') + "</div></div>" +
      '<div class="card"><span class="eyebrow">PLAYBACK POSITION MEMORY (3)</span>' +
      '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">' + (posSaved ? "You stopped this lecture at <strong>" + Math.floor(posSaved / 60) + ":" + String(posSaved % 60).padStart(2, "0") + "</strong>." : "No saved position for this lecture yet.") + '</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;"><button class="btn" onclick="bf8SavePos()">Save my place here</button>' +
      (posSaved ? '<button class="btn btn-primary" onclick="bf8ResumePos()">Resume from saved place</button>' : "") + "</div></div>" +
      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">WATCH TIME (5)</span><div style="font-family:var(--font-serif); font-size:20px; font-weight:600; margin-top:4px;">' + mins(w.byDay[b8DayKey()] || 0) + ' today · ' + mins(w.total) + ' total</div><p style="font-size:12.5px; color:var(--text-muted); margin-top:4px;">Counted while the caption track plays — your proxy for time with the lecture open.</p></div>' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">WATCH HISTORY (4)</span>' + (hist || '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Nothing watched yet.</p>') + "</div></div>";
  }
  function bf8InjectLecturePanel() {
    try {
      if (STATE.deskView !== "subject" || STATE.workspaceTab !== "lectures") return;
      var main = b8Main(); if (!main || document.getElementById("bf8-lecture-panel")) return;
      var ctx = b8Ctx(); if (!ctx) return;
      var saved = b8Get("bf8-positions", {})[ctx.key];
      var panel = document.createElement("div");
      panel.id = "bf8-lecture-panel"; panel.className = "card"; panel.style.cssText = "padding:15px; margin-top:4px;";
      panel.innerHTML = '<div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">DEPTH LAB · THIS LECTURE</span>' +
        (saved ? '<span class="pill-badge gold">Saved place: ' + Math.floor(saved / 60) + ":" + String(saved % 60).padStart(2, "0") + "</span>" : "") + "</div>" +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:9px;"><button class="btn btn-sm btn-primary" onclick="bfGo8(\'lectures8\')">Captions & transcript</button>' +
        '<button class="btn btn-sm" onclick="bfGo8(\'notes8\')">My notes for this lecture</button>' +
        '<button class="btn btn-sm" onclick="bfGo8(\'resources8\')">Resource compendium</button></div>';
      main.appendChild(panel);
    } catch (e) {}
  }

  /* ==========================================================================
     LECTURE NOTES STUDIO — 6 auto-save · 7 search · 8 export · 9 print ·
     10 share · 11 backup/restore · 12 tags · 13 categories · 14 favorites ·
     15 archive · 16 templates · 17 collaboration · 18 version history ·
     19 sync · 20 import
     ========================================================================== */
  var B8NOTE_SEL = null, B8NOTE_Q = "", B8NOTE_TAG = "";
  function b8Notes() { return b8Get("bf8-notes", []); }
  function b8SaveNotes(n) { b8Set("bf8-notes", n); }
  window.bf8NoteNew = function (template) {
    var ctx = b8Ctx();
    var bodies = {
      cornell: "CUES\n- \n\nNOTES\n\n\nSUMMARY\n",
      irac: "ISSUE\n\nRULE\n\nAPPLICATION\n\nCONCLUSION\n",
      brief: "CASE\n\nFACTS\n\nISSUE\n\nHOLDING\n\nRULE\n\nREASONING\n\nTAKEAWAY\n",
      free: ""
    };
    var note = {
      id: "n" + Date.now(), ctxKey: ctx ? ctx.key : "general",
      title: ctx ? ctx.subj.name + " Ch. " + ctx.ch.num + " — " + ctx.ch.title : "New note",
      body: bodies[template] || "", tags: [], category: "Lecture", fav: false, archived: false,
      versions: [], updated: Date.now()
    };
    var all = b8Notes(); all.unshift(note); b8SaveNotes(all); B8NOTE_SEL = note.id; renderAll();
  };
  window.bf8NoteSelect = function (id) { B8NOTE_SEL = id; renderAll(); };
  window.bf8NoteType = function (id, field, val) {
    var all = b8Notes(); var n = all.find(function (x) { return x.id === id; }); if (!n) return;
    n[field] = val; n.updated = Date.now(); b8SaveNotes(all);
    var lbl = document.getElementById("bf8-note-saved");
    if (lbl) lbl.textContent = "Auto-saved " + new Date().toLocaleTimeString();
  };
  window.bf8NoteTags = function (id, val) {
    window.bf8NoteType(id, "tags", val.split(",").map(function (t) { return t.trim(); }).filter(Boolean));
  };
  window.bf8NoteToggle = function (id, field) {
    var all = b8Notes(); var n = all.find(function (x) { return x.id === id; }); if (!n) return;
    n[field] = !n[field]; b8SaveNotes(all); renderAll();
  };
  window.bf8NoteSnapshot = function (id) {
    var all = b8Notes(); var n = all.find(function (x) { return x.id === id; }); if (!n) return;
    n.versions.unshift({ ts: Date.now(), body: n.body }); n.versions = n.versions.slice(0, 12); b8SaveNotes(all); renderAll();
  };
  window.bf8NoteRestore = function (id, ts) {
    var all = b8Notes(); var n = all.find(function (x) { return x.id === id; }); if (!n) return;
    var v = n.versions.find(function (x) { return x.ts === ts; }); if (!v) return;
    n.versions.unshift({ ts: Date.now(), body: n.body }); n.body = v.body; n.updated = Date.now(); b8SaveNotes(all); renderAll();
  };
  window.bf8NoteDelete = function (id) {
    b8SaveNotes(b8Notes().filter(function (x) { return x.id !== id; }));
    if (B8NOTE_SEL === id) B8NOTE_SEL = null; renderAll();
  };
  window.bf8NoteExportOne = function (id) {
    var n = b8Notes().find(function (x) { return x.id === id; }); if (!n) return;
    b8Download("barforge-note.md", "# " + n.title + "\n\nCategory: " + n.category + " · Tags: " + n.tags.join(", ") + "\n\n" + n.body, "text/markdown");
  };
  window.bf8NotePrint = function (id) {
    var n = b8Notes().find(function (x) { return x.id === id; }); if (!n) return;
    b8Download("barforge-note-print.html", "<!DOCTYPE html><html><head><meta charset='utf-8'><title>" + b8Esc(n.title) + "</title><style>body{font-family:Georgia,serif;padding:36px;color:#1c1917;line-height:1.6}pre{white-space:pre-wrap;font-family:Georgia,serif}</style></head><body><h1>" + b8Esc(n.title) + "</h1><pre>" + b8Esc(n.body) + "</pre></body></html>", "text/html");
  };
  window.bf8NoteShare = function (id) {
    var n = b8Notes().find(function (x) { return x.id === id; }); if (!n) return;
    var pack = JSON.stringify({ kind: "barforge-shared-note", note: n }, null, 2);
    b8Download("barforge-shared-note.json", pack, "application/json");
    try { if (navigator.clipboard) navigator.clipboard.writeText(n.title + "\n\n" + n.body); } catch (e) {}
  };
  window.bf8NotesBackup = function () { b8Download("barforge-notes-backup.json", JSON.stringify(b8Notes(), null, 2), "application/json"); };
  window.bf8NotesImport = function (input, mode) {
    var f = input.files && input.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var data = JSON.parse(r.result);
        var incoming = Array.isArray(data) ? data : (data.note ? [data.note] : []);
        if (!incoming.length) return;
        if (mode === "restore") { b8SaveNotes(incoming); }
        else {
          var all = b8Notes(); var ids = {}; all.forEach(function (n) { ids[n.id] = 1; });
          incoming.forEach(function (n) { if (!ids[n.id]) { n.id = "n" + Date.now() + Math.floor(Math.random() * 999); all.unshift(n); } });
          b8SaveNotes(all);
        }
        renderAll();
      } catch (e) {}
    };
    r.readAsText(f); input.value = "";
  };
  window.bf8NoteSearch = function (v) { B8NOTE_Q = v; var el = document.getElementById("bf8-note-list"); if (el) el.innerHTML = b8NoteListHtml(); };
  window.bf8NoteTagFilter = function (v) { B8NOTE_TAG = v; renderAll(); };
  function b8NoteListHtml() {
    var q = B8NOTE_Q.toLowerCase();
    var list = b8Notes().filter(function (n) {
      if (B8NOTE_TAG && n.tags.indexOf(B8NOTE_TAG) === -1) return false;
      return !q || n.title.toLowerCase().indexOf(q) !== -1 || n.body.toLowerCase().indexOf(q) !== -1 || n.tags.join(" ").toLowerCase().indexOf(q) !== -1;
    });
    if (!list.length) return '<p style="font-size:13px; color:var(--text-muted); margin-top:10px;">No notes match. Create one — it auto-saves as you type.</p>';
    return list.map(function (n) {
      return '<div class="bf8-note-row" style="' + (n.id === B8NOTE_SEL ? "border-color:var(--accent-burgundy);" : "") + (n.archived ? "opacity:0.62;" : "") + '">' +
        '<div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;"><button class="btn btn-sm" onclick="bf8NoteSelect(\'' + n.id + '\')">' + (n.fav ? "★ " : "") + b8Esc(n.title) + "</button>" +
        '<span style="font-size:11.5px; color:var(--text-muted);">' + b8Esc(n.category) + " · " + new Date(n.updated).toLocaleDateString() + (n.archived ? " · archived" : "") + "</span></div>" +
        '<div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px;">' + b8Esc(n.body.slice(0, 130)) + (n.body.length > 130 ? "…" : "") + "</div>" +
        (n.tags.length ? '<div style="margin-top:4px;">' + n.tags.map(function (t) { return '<span class="pill-badge" style="margin-right:4px;">' + b8Esc(t) + "</span>"; }).join("") + "</div>" : "") + "</div>";
    }).join("");
  }
  function bf8RenderNotes() {
    var all = b8Notes();
    var tags = []; all.forEach(function (n) { n.tags.forEach(function (t) { if (tags.indexOf(t) === -1) tags.push(t); }); });
    var sel = all.find(function (n) { return n.id === B8NOTE_SEL; }) || null;
    var editor = "";
    if (sel) {
      editor = '<div class="card"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">EDITOR — AUTO-SAVE ON (6)</span><span style="font-size:12px; color:var(--text-muted);" id="bf8-note-saved">Saved ' + new Date(sel.updated).toLocaleTimeString() + "</span></div>" +
        '<div class="bf8-form-grid">' +
        '<label class="bf8-field">Title<input class="bf8-input" value="' + b8Esc(sel.title) + '" oninput="bf8NoteType(\'' + sel.id + '\', \'title\', this.value)"></label>' +
        '<label class="bf8-field">Category (13)<select class="bf8-select" onchange="bf8NoteType(\'' + sel.id + '\', \'category\', this.value)">' +
        ["Lecture", "Case", "Rule", "Essay", "Exam", "Personal"].map(function (c) { return '<option' + (sel.category === c ? " selected" : "") + ">" + c + "</option>"; }).join("") + "</select></label>" +
        '<label class="bf8-field">Tags, comma-separated (12)<input class="bf8-input" value="' + b8Esc(sel.tags.join(", ")) + '" oninput="bf8NoteTags(\'' + sel.id + '\', this.value)"></label></div>' +
        '<textarea class="bf8-textarea" style="margin-top:12px; min-height:220px;" oninput="bf8NoteType(\'' + sel.id + '\', \'body\', this.value)">' + b8Esc(sel.body) + "</textarea>" +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">' +
        '<button class="btn btn-sm" onclick="bf8NoteToggle(\'' + sel.id + '\', \'fav\')">' + (sel.fav ? "★ Favorited (14)" : "☆ Favorite (14)") + "</button>" +
        '<button class="btn btn-sm" onclick="bf8NoteToggle(\'' + sel.id + '\', \'archived\')">' + (sel.archived ? "Unarchive (15)" : "Archive (15)") + "</button>" +
        '<button class="btn btn-sm" onclick="bf8NoteExportOne(\'' + sel.id + '\')">Export .md (8)</button>' +
        '<button class="btn btn-sm" onclick="bf8NotePrint(\'' + sel.id + '\')">Print sheet (9)</button>' +
        '<button class="btn btn-sm" onclick="bf8NoteShare(\'' + sel.id + '\')">Share pack (10 · 17)</button>' +
        '<button class="btn btn-sm" onclick="bf8NoteSnapshot(\'' + sel.id + '\')">Save version (18)</button>' +
        '<button class="btn btn-sm" onclick="bf8NoteDelete(\'' + sel.id + '\')">Delete</button></div>' +
        (sel.versions.length ? '<div style="margin-top:12px;"><div class="eyebrow">VERSION HISTORY (18)</div>' + sel.versions.map(function (v) {
          return '<div class="bf8-check-row"><span style="flex:1; font-size:12.5px;">' + new Date(v.ts).toLocaleString() + " — " + b8Esc(v.body.slice(0, 70)) + '…</span><button class="btn btn-sm" onclick="bf8NoteRestore(\'' + sel.id + "', " + v.ts + ')">Restore</button></div>';
        }).join("") + "</div>" : "") + "</div>";
    }
    return b8Head("DEPTH LAB · NOTES", "Lecture Notes Studio",
      "Notes for the lecture you are studying, auto-saved in this browser as you type. Export, print, share, back up, and restore — all as files you keep.") +
      '<div class="card"><div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">' +
      '<button class="btn btn-primary" onclick="bf8NoteNew(\'free\')">New note for this lecture</button>' +
      '<button class="btn" onclick="bf8NoteNew(\'cornell\')">Template: Cornell (16)</button>' +
      '<button class="btn" onclick="bf8NoteNew(\'irac\')">Template: IRAC (16)</button>' +
      '<button class="btn" onclick="bf8NoteNew(\'brief\')">Template: Case brief (16)</button>' +
      '<button class="btn" onclick="bf8NotesBackup()">Backup all (11)</button>' +
      '<label class="btn" style="cursor:pointer;">Restore (11)<input type="file" accept=".json" style="display:none;" onchange="bf8NotesImport(this, \'restore\')"></label>' +
      '<label class="btn" style="cursor:pointer;">Import / sync / shared (19 · 20 · 17)<input type="file" accept=".json" style="display:none;" onchange="bf8NotesImport(this, \'merge\')"></label></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Sync and collaboration work by file: send the backup or a shared-note pack to your other device or a study partner; they import it here and it merges without overwriting.</p>' +
      '<div class="bf8-form-grid"><label class="bf8-field">Search notes (7)<input class="bf8-input" id="bf8-note-q" value="' + b8Esc(B8NOTE_Q) + '" oninput="bf8NoteSearch(this.value)" placeholder="Title, text, or tag"></label>' +
      '<label class="bf8-field">Filter by tag (12)<select class="bf8-select" onchange="bf8NoteTagFilter(this.value)"><option value="">All tags</option>' +
      tags.map(function (t) { return '<option' + (B8NOTE_TAG === t ? " selected" : "") + ">" + b8Esc(t) + "</option>"; }).join("") + "</select></label></div>" +
      '<div id="bf8-note-list">' + b8NoteListHtml() + "</div></div>" + editor;
  }

  /* ==========================================================================
     QUESTION WORKSHOP — 21 explanation rating · 22 feedback · 23 difficulty
     vote · 24 quality vote · 25 report · 26 error reporting · 27 correction
     suggestions · 28 answer justification · 29 discussion · 30 statistics ·
     31 time average · 32 streak leaderboard · 33 mastery badges · 34 topic
     mastery · 35 review scheduling · 36 duplicate detection · 37 source
     verification · 38 answer comparison · 39 time ranking · 40 trends
     ========================================================================== */
  function b8Bank() { try { return typeof QUESTION_BANK !== "undefined" ? QUESTION_BANK : []; } catch (e) { return []; } }
  var B8Q = { qid: null, picked: null, checked: false, startTs: Date.now() };
  function b8QFb() { return b8Get("bf8-qfeedback", {}); }
  function b8QAttempts() { return b8Get("bf8-qattempts", []); }
  window.bf8QPick = function (qid) { B8Q = { qid: qid, picked: null, checked: false, startTs: Date.now() }; renderAll(); };
  window.bf8QChoose = function (i) { if (!B8Q.checked) { B8Q.picked = i; renderAll(); } };
  window.bf8QCheck = function () {
    var q = b8Bank().find(function (x) { return x.id === B8Q.qid; }); if (!q || B8Q.picked === null) return;
    var correct = q.correctIndices.indexOf(B8Q.picked) !== -1 && q.correctIndices.length === 1;
    if (q.correctIndices.length !== 1) correct = q.correctIndices.indexOf(B8Q.picked) !== -1;
    var secs = Math.max(1, Math.round((Date.now() - B8Q.startTs) / 1000));
    var log = b8QAttempts(); log.unshift({ qid: q.id, correct: correct, secs: secs, ts: Date.now() }); b8Set("bf8-qattempts", log.slice(0, 600));
    B8Q.checked = true; renderAll();
  };
  window.bf8QFbSet = function (qid, field, val) {
    var all = b8QFb(); var f = all[qid] || {}; f[field] = val; all[qid] = f; b8Set("bf8-qfeedback", all); renderAll();
  };
  window.bf8QReport = function (qid, kind) {
    var ta = document.getElementById("bf8-q-report-text"); var text = ta ? ta.value.trim() : ""; if (!text) return;
    var all = b8QFb(); var f = all[qid] || {}; f.reports = f.reports || [];
    f.reports.unshift({ kind: kind, text: text, ts: Date.now() }); all[qid] = f; b8Set("bf8-qfeedback", all); renderAll();
  };
  window.bf8QDiscuss = function (qid) {
    var ta = document.getElementById("bf8-q-discuss-text"); var text = ta ? ta.value.trim() : ""; if (!text) return;
    var all = b8QFb(); var f = all[qid] || {}; f.discussion = f.discussion || [];
    f.discussion.push({ text: text, ts: Date.now() }); all[qid] = f; b8Set("bf8-qfeedback", all); renderAll();
  };
  window.bf8QJustify = function (qid, val) {
    var all = b8QFb(); var f = all[qid] || {}; f.justification = val; all[qid] = f; b8Set("bf8-qfeedback", all);
    var lbl = document.getElementById("bf8-q-just-saved"); if (lbl) lbl.textContent = "Justification saved.";
  };
  window.bf8QSchedule = function (qid, val) {
    var all = b8QFb(); var f = all[qid] || {}; f.reviewDate = val; all[qid] = f; b8Set("bf8-qfeedback", all); renderAll();
  };
  function b8QStatsFor(qid) {
    var mine = b8QAttempts().filter(function (a) { return a.qid === qid; });
    if (!mine.length) return null;
    var corr = mine.filter(function (a) { return a.correct; }).length;
    var avg = Math.round(mine.reduce(function (s, a) { return s + a.secs; }, 0) / mine.length);
    return { n: mine.length, pct: Math.round((corr / mine.length) * 100), avg: avg, first: mine[mine.length - 1] };
  }
  function bf8RenderQuestions() {
    var bank = b8Bank();
    var attempts = b8QAttempts();
    var fb = b8QFb();
    if (B8Q.qid === null && bank.length) B8Q.qid = bank[0].id;
    var q = bank.find(function (x) { return x.id === B8Q.qid; }) || bank[0];
    var head = b8Head("DEPTH LAB · QUESTIONS", "Question Workshop",
      "Work one bank question at a time with the full craftsman's bench: justify your answer before you check it, then rate, vote, report, discuss, schedule its review, and watch your own statistics grow.");
    if (!q) return head + '<div class="card">The question bank is empty.</div>';
    var f = fb[q.id] || {};
    var st = b8QStatsFor(q.id);
    var opts = q.options.map(function (o, i) {
      var cls = "option-row";
      if (B8Q.checked) { if (q.correctIndices.indexOf(i) !== -1) cls += " correct"; else if (B8Q.picked === i) cls += " incorrect"; cls += " locked"; }
      else if (B8Q.picked === i) cls += " selected";
      return '<div class="' + cls + '" onclick="bf8QChoose(' + i + ')"><strong>' + "ABCDEFGH"[i] + '.</strong><span>' + b8Esc(o) + "</span></div>";
    }).join("");
    var totalAtt = attempts.length;
    var totalCorr = attempts.filter(function (a) { return a.correct; }).length;
    var avgTime = totalAtt ? Math.round(attempts.reduce(function (s, a) { return s + a.secs; }, 0) / totalAtt) : 0;
    var best = 0, run = 0, streaks = attempts.slice().reverse();
    streaks.forEach(function (a) { if (a.correct) { run++; if (run > best) best = run; } else run = 0; });
    var curStreak = 0; for (var si = 0; si < attempts.length; si++) { if (attempts[si].correct) curStreak++; else break; }
    var badges = [];
    if (totalCorr >= 1) badges.push("First Blood — first correct answer");
    if (best >= 5) badges.push("On Fire — a 5-answer streak");
    if (best >= 10) badges.push("Unstoppable — a 10-answer streak");
    if (totalAtt >= 25) badges.push("Grinder — 25 workshop attempts");
    if (totalAtt >= 10 && totalCorr / totalAtt >= 0.9) badges.push("Sharpshooter — 90%+ over 10+ attempts");
    var stats = {};
    try { stats = JSON.parse(localStorage.getItem("barforge-qstats-v1") || "{}"); } catch (e) {}
    var topics = Object.keys(stats).map(function (k) { var s = stats[k]; return { label: s.label, sname: s.sname, acc: s.attempts ? Math.round(((s.attempts - s.wrong) / s.attempts) * 100) : 0, n: s.attempts }; }).sort(function (a, b) { return a.acc - b.acc; }).slice(0, 8);
    var byTime = attempts.slice().sort(function (a, b) { return a.secs - b.secs; });
    var fastest = byTime.filter(function (a) { return a.correct; }).slice(0, 3);
    var slowest = byTime.slice(-3).reverse();
    var stemMap = {}, dups = [];
    bank.forEach(function (x) { var k = String(x.stem || "").replace(/\d+\.\s*/, "").slice(0, 60).toLowerCase(); if (stemMap[k]) dups.push({ a: stemMap[k], b: x.id, stem: k }); else stemMap[k] = x.id; });
    var byDay = {};
    attempts.forEach(function (a) { var d = b8DayKey(new Date(a.ts)); byDay[d] = byDay[d] || { n: 0, c: 0 }; byDay[d].n++; if (a.correct) byDay[d].c++; });
    var days = Object.keys(byDay).sort().slice(-10);
    var maxN = days.reduce(function (m, d) { return Math.max(m, byDay[d].n); }, 1);
    var trend = days.map(function (d) {
      var v = byDay[d]; var h = Math.round((v.n / maxN) * 54);
      return '<div style="flex:1; text-align:center;"><div style="height:60px; display:flex; align-items:flex-end; justify-content:center;"><div style="width:70%; height:' + h + 'px; background:' + (v.c / v.n >= 0.6 ? "var(--status-green)" : "var(--status-red)") + '; border-radius:3px 3px 0 0;" title="' + v.c + "/" + v.n + ' correct"></div></div><div style="font-size:10px; color:var(--text-muted);">' + d.slice(5) + "<br>" + v.c + "/" + v.n + "</div></div>";
    }).join("");
    var due = Object.keys(fb).filter(function (k) { return fb[k].reviewDate && fb[k].reviewDate <= b8DayKey(); });
    return head +
      '<div class="card"><div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;"><label style="font-size:12.5px; font-weight:600;">QUESTION</label>' +
      '<select class="bf8-select" style="width:auto;" onchange="bf8QPick(parseInt(this.value, 10))">' + bank.map(function (x) { return '<option value="' + x.id + '"' + (x.id === q.id ? " selected" : "") + ">Q" + x.id + " · " + b8Esc(String(x.badge || "").slice(0, 34)) + "</option>"; }).join("") + "</select>" +
      (f.verified ? '<span class="pill-badge" style="background:var(--status-green-bg); color:var(--status-green);">Source verified (37)</span>' : '<button class="btn btn-sm" onclick="bf8QFbSet(' + q.id + ', \'verified\', true)">Verify source (37): ' + b8Esc(q.badge || "bank") + "</button>") +
      (due.length ? '<span class="pill-badge burgundy">' + due.length + " review(s) due (35)</span>" : "") + "</div>" +
      (q.excerpt ? '<div class="bf2-doc" style="margin-top:12px;"><div class="bf2-doc-title">EXCERPT</div>' + b8Esc(q.excerpt) + "</div>" : "") +
      '<p style="font-size:14.5px; line-height:1.65; margin-top:12px;">' + b8Esc(q.stem) + "</p>" + opts +
      '<label class="bf8-field" style="margin-top:10px;">Your justification — write it BEFORE checking (28)<textarea class="bf8-textarea" rows="2" id="bf8-q-just" oninput="bf8QJustify(' + q.id + ', this.value)" placeholder="I chose this because the rule says…">' + b8Esc(f.justification || "") + '</textarea></label><div style="font-size:11.5px; color:var(--text-muted);" id="bf8-q-just-saved"></div>' +
      '<div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">' + (B8Q.checked ?
        '<span class="verdict-pill ' + (q.correctIndices.indexOf(B8Q.picked) !== -1 ? "correct\">Correct" : "incorrect\">Not quite") + "</span>" :
        '<button class="btn btn-primary" onclick="bf8QCheck()">Check answer</button>') + "</div>" +
      (B8Q.checked ? '<div class="exam-note-box answer-feedback ' + (q.correctIndices.indexOf(B8Q.picked) !== -1 ? "correct" : "incorrect") + '"><div class="exam-note-label">EXPLANATION</div><p style="font-size:13.5px; line-height:1.65;">' + b8Esc(q.explanation) + "</p></div>" : "") + "</div>" +

      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">RATE & VOTE (21–24)</span>' +
      '<div style="margin-top:8px; font-size:13px;">Explanation rating: ' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="btn btn-sm bf5-star' + ((f.expRating || 0) >= n ? " on" : "") + '" onclick="bf8QFbSet(' + q.id + ", 'expRating', " + n + ')">★</button>'; }).join(" ") + "</div>" +
      '<textarea class="bf8-textarea" rows="2" style="margin-top:8px;" id="bf8-q-expfb" placeholder="Explanation feedback (22)">' + b8Esc(f.expFeedback || "") + '</textarea>' +
      '<button class="btn btn-sm" style="margin-top:6px;" onclick="bf8QFbSet(' + q.id + ', \'expFeedback\', document.getElementById(\'bf8-q-expfb\').value)">Save feedback</button>' +
      '<div style="margin-top:10px; font-size:13px;">Difficulty vote: ' + ["Too easy", "Fair", "Hard"].map(function (v) { return '<button class="btn btn-sm' + (f.diffVote === v ? " btn-primary" : "") + '" onclick="bf8QFbSet(' + q.id + ", 'diffVote', '" + v + '\')">' + v + "</button>"; }).join(" ") + "</div>" +
      '<div style="margin-top:8px; font-size:13px;">Quality vote: ' + ["Poor", "OK", "Excellent"].map(function (v) { return '<button class="btn btn-sm' + (f.qualVote === v ? " btn-primary" : "") + '" onclick="bf8QFbSet(' + q.id + ", 'qualVote', '" + v + '\')">' + v + "</button>"; }).join(" ") + "</div>" +
      '<div style="margin-top:10px;"><label style="font-size:12.5px; font-weight:600;">Schedule review (35) <input type="date" class="bf8-input" style="width:auto; display:inline-block;" value="' + (f.reviewDate || "") + '" onchange="bf8QSchedule(' + q.id + ', this.value)"></label></div></div>' +

      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">REPORT & DISCUSS (25–27 · 29)</span>' +
      '<textarea class="bf8-textarea" rows="2" style="margin-top:8px;" id="bf8-q-report-text" placeholder="What is wrong, or what should it say?"></textarea>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;"><button class="btn btn-sm" onclick="bf8QReport(' + q.id + ', \'Report\')">Report question (25)</button>' +
      '<button class="btn btn-sm" onclick="bf8QReport(' + q.id + ', \'Error\')">Report error (26)</button>' +
      '<button class="btn btn-sm" onclick="bf8QReport(' + q.id + ', \'Correction\')">Suggest correction (27)</button></div>' +
      (f.reports && f.reports.length ? '<div style="margin-top:8px;">' + f.reports.map(function (r) { return '<div class="bf8-check-row"><span style="flex:1; font-size:12.5px;"><strong>' + b8Esc(r.kind) + ":</strong> " + b8Esc(r.text) + '</span><span style="font-size:11px; color:var(--text-muted);">' + new Date(r.ts).toLocaleDateString() + "</span></div>"; }).join("") + "</div>" : "") +
      '<textarea class="bf8-textarea" rows="2" style="margin-top:10px;" id="bf8-q-discuss-text" placeholder="Discuss this answer (29) — your reasoning, doubts, alternate readings…"></textarea>' +
      '<button class="btn btn-sm" style="margin-top:6px;" onclick="bf8QDiscuss(' + q.id + ')">Add to discussion</button>' +
      (f.discussion && f.discussion.length ? '<div style="margin-top:8px;">' + f.discussion.map(function (d) { return '<div class="bf8-check-row"><span style="flex:1; font-size:12.5px;">' + b8Esc(d.text) + '</span><span style="font-size:11px; color:var(--text-muted);">' + new Date(d.ts).toLocaleDateString() + "</span></div>"; }).join("") + "</div>" : "") + "</div></div>" +

      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr; margin-top:14px;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">YOUR STATISTICS (30 · 31 · 38 · 39)</span>' +
      (st ? '<p style="font-size:13.5px; margin-top:6px;">This question: <strong>' + st.pct + "%</strong> over " + st.n + " attempt(s) · avg " + st.avg + 's · first attempt: ' + (st.first.correct ? "correct" : "missed") + " in " + st.first.secs + "s (38)</p>" : '<p style="font-size:13.5px; margin-top:6px; color:var(--text-muted);">No attempts on this question yet.</p>') +
      '<p style="font-size:13.5px;">Overall: ' + totalCorr + "/" + totalAtt + " correct · average time " + avgTime + "s per question (31)</p>" +
      (fastest.length ? '<p style="font-size:12.5px; margin-top:6px;"><strong>Fastest correct (39):</strong> ' + fastest.map(function (a) { return "Q" + a.qid + " (" + a.secs + "s)"; }).join(" · ") + "</p>" : "") +
      (slowest.length ? '<p style="font-size:12.5px;"><strong>Slowest (39):</strong> ' + slowest.map(function (a) { return "Q" + a.qid + " (" + a.secs + "s)"; }).join(" · ") + "</p>" : "") +
      '<div style="margin-top:10px;"><span class="eyebrow">STREAK LEADERBOARD (32)</span><p style="font-size:13.5px; margin-top:4px;">Current streak: <strong>' + curStreak + "</strong> · Best streak: <strong>" + best + '</strong></p></div>' +
      (badges.length ? '<div style="margin-top:8px;"><span class="eyebrow">MASTERY BADGES (33)</span><div style="margin-top:5px;">' + badges.map(function (b) { return '<span class="pill-badge gold" style="margin:0 5px 5px 0; display:inline-block;">★ ' + b8Esc(b) + "</span>"; }).join("") + "</div></div>" : "") + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">TOPIC MASTERY (34) — WEAKEST FIRST</span>' +
      (topics.length ? topics.map(function (t) { return '<div style="margin-top:8px;"><div style="display:flex; justify-content:space-between; font-size:12.5px;"><span>' + b8Esc(t.label) + '</span><span>' + t.acc + "% (" + t.n + ')</span></div><div class="bf-weak-track"><div class="bf-weak-fill' + (t.acc >= 70 ? " ok" : t.acc >= 45 ? " mid" : "") + '" style="width:' + t.acc + '%;"></div></div></div>'; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Answer Tests-tab questions and mastery by topic appears here.</p>') + "</div></div>" +

      '<div class="card" style="margin-top:14px;"><span class="eyebrow">PERFORMANCE TRENDS (40) — LAST 10 ACTIVE DAYS</span>' +
      (days.length ? '<div style="display:flex; gap:6px; margin-top:10px;">' + trend + "</div>" : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No workshop attempts yet — your daily bars will appear here.</p>') + "</div>" +
      '<div class="card"><span class="eyebrow">DUPLICATE DETECTION (36)</span>' +
      (dups.length ? dups.slice(0, 8).map(function (d) { return '<div class="bf8-check-row"><span style="flex:1; font-size:12.5px;">Q' + d.a + " and Q" + d.b + ' open alike: “' + b8Esc(d.stem) + '…”</span><button class="btn btn-sm" onclick="bf8QReport(' + d.b + ', \'Duplicate\')">Flag duplicate</button></div>'; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No near-duplicate stems detected in the bank.</p>') + "</div>";
  }

  /* ==========================================================================
     BRIEF ANALYZER — 41 case timeline · 42 key facts · 43 holding summary ·
     44 rule · 45 issue · 46 reasoning summary · 47 dissent · 48 concurrence ·
     49 procedural timeline · 50 related · 51 cited · 52 citing · 53 updates ·
     54 status · 55 overruled · 56 distinguished · 57 followed · 58 voices ·
     59 speed presets · 60 audio transcript
     ========================================================================== */
  var B8BRIEF_KEY = null;
  function b8BriefIndex() {
    var out = [];
    SUBJECTS_DATA.forEach(function (s) {
      s.chapters.forEach(function (ch, i) {
        var b = ch.caseBrief || null;
        var title = (b && b.title) || ch.caseTitle || null;
        if (title) out.push({ key: s.id + ":" + i, sid: s.id, sname: s.name, chIdx: i, chNum: ch.num || (i + 1), chTitle: ch.title, title: title, brief: b, audioId: (b && b.audioVideoId) || ch.caseAudioId || null });
      });
    });
    return out;
  }
  window.bf8BriefPick = function (key) { B8BRIEF_KEY = key; renderAll(); };
  window.bf8BriefStatus = function (key, field, val) {
    var all = b8Get("bf8-briefstatus", {}); var s = all[key] || {}; s[field] = val; s.checkedTs = Date.now(); all[key] = s; b8Set("bf8-briefstatus", all); renderAll();
  };
  window.bf8BriefUpdate = function (key) {
    var ta = document.getElementById("bf8-brief-update-text"); var text = ta ? ta.value.trim() : ""; if (!text) return;
    var all = b8Get("bf8-briefstatus", {}); var s = all[key] || {}; s.updates = s.updates || [];
    s.updates.unshift({ text: text, ts: Date.now() }); all[key] = s; b8Set("bf8-briefstatus", all); renderAll();
  };
  window.bf8BriefSpeak = function () {
    try {
      var sel = document.getElementById("bf8-brief-voice"); var rateEl = document.getElementById("bf8-brief-rate");
      var txt = document.getElementById("bf8-brief-transcript"); if (!txt || !("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(txt.textContent.slice(0, 1200));
      if (sel && sel.value) { var v = speechSynthesis.getVoices().find(function (x) { return x.name === sel.value; }); if (v) u.voice = v; }
      u.rate = rateEl ? parseFloat(rateEl.value) || 1 : 1;
      b8Set("bf8-briefspeed", u.rate);
      speechSynthesis.speak(u);
    } catch (e) {}
  };
  window.bf8BriefStop = function () { try { speechSynthesis.cancel(); } catch (e) {} };
  function b8FirstSentences(text, n) { return b8Sentences(text).slice(0, n).join(" "); }
  function bf8RenderBriefs() {
    var idx = b8BriefIndex();
    var ctx = b8Ctx();
    if (!B8BRIEF_KEY || !idx.find(function (x) { return x.key === B8BRIEF_KEY; })) B8BRIEF_KEY = ctx ? ctx.key : (idx[0] && idx[0].key);
    var cur = idx.find(function (x) { return x.key === B8BRIEF_KEY; }) || idx[0];
    var head = b8Head("DEPTH LAB · BRIEFS", "Brief Analyzer",
      "Pick any assigned case. Its 8-part brief is taken apart into timeline, extracted holdings, rules, and reasoning — with citator-style status checks you record yourself and a narrated transcript.");
    if (!cur) return head + '<div class="card">No case briefs found.</div>';
    var b = cur.brief || {};
    var status = b8Get("bf8-briefstatus", {})[cur.key] || {};
    var fullText = [b.facts, b.issue, b.holding, b.ruleOfLaw, b.reasoning].filter(Boolean).join(" ");
    var citedMap = {}, cited = [];
    (fullText.match(/[A-Z][A-Za-z.&'’ -]+ v\. [A-Z][A-Za-z.&'’ -]+/g) || []).forEach(function (m) {
      var name = m.trim().replace(/\s+/g, " ");
      if (name.toLowerCase() !== cur.title.toLowerCase().slice(0, name.length) && !citedMap[name]) { citedMap[name] = 1; cited.push(name); }
    });
    var selfName = cur.title.split(",")[0];
    var citing = idx.filter(function (x) {
      if (x.key === cur.key || !x.brief) return false;
      var t = [x.brief.facts, x.brief.holding, x.brief.reasoning, x.brief.ruleOfLaw].filter(Boolean).join(" ");
      return t.indexOf(selfName.split(" v. ")[0]) !== -1 && t.indexOf(" v. ") !== -1 && t.toLowerCase().indexOf(selfName.toLowerCase().split(",")[0].slice(0, 14)) !== -1;
    });
    var related = idx.filter(function (x) { return x.sid === cur.sid && x.key !== cur.key; }).slice(0, 6);
    var procSteps = b8Sentences(b.proceduralHistory).slice(0, 6);
    var factLines = b8Sentences(b.facts).slice(0, 5);
    var voices = [];
    try { if ("speechSynthesis" in window) voices = speechSynthesis.getVoices(); } catch (e) {}
    var savedRate = b8Get("bf8-briefspeed", 1);
    var statusBtn = function (field, label, num) {
      return '<button class="btn btn-sm' + (status[field] ? " btn-primary" : "") + '" onclick="bf8BriefStatus(\'' + cur.key + "', '" + field + "', " + (status[field] ? "false" : "true") + ')">' + label + " (" + num + ")</button>";
    };
    return head +
      '<div class="card"><label class="bf8-field">Case<select class="bf8-select" onchange="bf8BriefPick(this.value)">' +
      idx.map(function (x) { return '<option value="' + x.key + '"' + (x.key === cur.key ? " selected" : "") + ">" + b8Esc(x.title) + " — " + b8Esc(x.sname) + "</option>"; }).join("") + "</select></label>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-sm" onclick="openSubject(\'' + cur.sid + '\', ' + cur.chIdx + ', \'cases\')">Open the full 8-part brief</button>' +
      (cur.audioId ? '<a class="btn btn-sm" href="https://www.youtube.com/watch?v=' + cur.audioId + '" target="_blank" rel="noopener">Case Files audio ↗</a>' : "") + "</div></div>" +

      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">CASE TIMELINE (41) · PROCEDURAL HISTORY (49)</span>' +
      (procSteps.length ? '<div class="bf4-timeline">' + procSteps.map(function (s, i) { return '<div class="bf4-tl-item"><span class="bf4-tl-year">Step ' + (i + 1) + '</span><span style="font-size:13px; line-height:1.6;">' + b8Esc(s) + "</span></div>"; }).join("") + "</div>" : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">This chapter\'s brief has no recorded procedural history — open the full brief from the Cases tab.</p>') + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">KEY FACTS EXTRACTED (42)</span>' +
      (factLines.length ? '<ul style="margin-top:8px; padding-left:16px; font-size:13px; line-height:1.65; display:flex; flex-direction:column; gap:5px;">' + factLines.map(function (s) { return "<li>" + b8Esc(s) + "</li>"; }).join("") + "</ul>" : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No facts recorded for this brief yet.</p>') + "</div></div>" +

      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr; margin-top:14px;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">ISSUE (45)</span><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + b8Esc(b.issue || "Not recorded in this brief.") + '</p>' +
      '<div class="eyebrow" style="margin-top:12px;">HOLDING — SHORT SUMMARY (43)</div><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + b8Esc(b.holding ? b8FirstSentences(b.holding, 1) : "Not recorded in this brief.") + "</p>" +
      '<div class="eyebrow" style="margin-top:12px;">RULE EXTRACTED (44)</div><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + b8Esc(b.ruleOfLaw || "Not recorded in this brief.") + "</p></div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">REASONING — SUMMARY (46)</span><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + b8Esc(b.reasoning ? b8FirstSentences(b.reasoning, 2) : "Not recorded in this brief.") + "</p>" +
      '<div class="eyebrow" style="margin-top:12px;">DISSENT (47) · CONCURRENCE (48)</div><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">The 8-part Erie-template brief for this case records no separate dissent or concurrence. If the opinion has one, note it under Case Law Updates below so your record stays complete.</p></div></div>' +

      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr; margin-top:14px;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">RELATED (50) · CITED (51) · CITING (52)</span>' +
      '<p style="font-size:12.5px; margin-top:6px;"><strong>Related in ' + b8Esc(cur.sname) + ':</strong> ' + (related.length ? related.map(function (r) { return '<button class="btn btn-sm" style="margin:2px;" onclick="bf8BriefPick(\'' + r.key + '\')">' + b8Esc(r.title.split(",")[0]) + "</button>"; }).join("") : "none") + "</p>" +
      '<p style="font-size:12.5px; margin-top:6px;"><strong>Cited in this brief:</strong> ' + (cited.length ? b8Esc(cited.slice(0, 8).join(" · ")) : "no case names extracted from the brief text") + "</p>" +
      '<p style="font-size:12.5px; margin-top:6px;"><strong>Citing this case (within BarForge briefs):</strong> ' + (citing.length ? citing.map(function (r) { return b8Esc(r.title.split(",")[0]); }).join(" · ") : "no in-app brief text mentions it yet") + "</p></div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">STATUS — YOUR OWN CITATOR CHECK (54–57)</span>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">' + statusBtn("good", "Still good law", 54) + statusBtn("over", "Overruled", 55) + statusBtn("dist", "Distinguished", 56) + statusBtn("foll", "Followed", 57) + "</div>" +
      '<p style="font-size:12px; color:var(--text-muted); margin-top:7px;">' + (status.checkedTs ? "Last checked by you: " + new Date(status.checkedTs).toLocaleString() + ". " : "") + 'Verify on a citator (KeyCite / Shepard\'s) before relying on any mark — these buttons record your check, they do not certify the law.</p>' +
      '<div class="eyebrow" style="margin-top:10px;">CASE LAW UPDATES (53)</div>' +
      '<textarea class="bf8-textarea" rows="2" style="margin-top:6px;" id="bf8-brief-update-text" placeholder="e.g. Cited approvingly in a 2025 Second Circuit decision…"></textarea>' +
      '<button class="btn btn-sm" style="margin-top:6px;" onclick="bf8BriefUpdate(\'' + cur.key + '\')">Log update</button>' +
      (status.updates && status.updates.length ? status.updates.map(function (u) { return '<div class="bf8-check-row"><span style="flex:1; font-size:12.5px;">' + b8Esc(u.text) + '</span><span style="font-size:11px; color:var(--text-muted);">' + new Date(u.ts).toLocaleDateString() + "</span></div>"; }).join("") : "") + "</div></div>" +

      '<div class="card" style="margin-top:14px;"><span class="eyebrow">AUDIO NARRATION — VOICES (58) · SPEED PRESETS (59) · TRANSCRIPT (60)</span>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:9px; align-items:center;">' +
      '<select class="bf8-select" style="width:auto;" id="bf8-brief-voice"><option value="">Default voice</option>' + voices.map(function (v) { return '<option value="' + b8Esc(v.name) + '">' + b8Esc(v.name) + "</option>"; }).join("") + "</select>" +
      '<select class="bf8-select" style="width:auto;" id="bf8-brief-rate">' + [0.75, 1, 1.25, 1.5].map(function (r) { return '<option value="' + r + '"' + (savedRate === r ? " selected" : "") + ">" + r + "×</option>"; }).join("") + "</select>" +
      '<button class="btn btn-primary" onclick="bf8BriefSpeak()">Narrate the brief</button><button class="btn" onclick="bf8BriefStop()">Stop</button>' +
      '<button class="btn" onclick="bf8Download(\'barforge-brief-transcript.txt\', document.getElementById(\'bf8-brief-transcript\').textContent)">Download transcript</button></div>' +
      '<div id="bf8-brief-transcript" style="font-size:13.5px; line-height:1.7; margin-top:10px;">' + b8Esc([cur.title, b.issue, b.holding, b.ruleOfLaw, b.reasoning].filter(Boolean).join(" ")) + "</div></div>";
  }

  /* ==========================================================================
     FLASHCARD FORGE — 61 audio recording · 62 image search (your deck) ·
     63 image upload · 64 drawing · 65 handwriting pad · 66 cloze · 67 MCQ ·
     68 true/false · 69 matching · 70 ordering · 71 sorting · 72 grouping ·
     73 deck templates · 74 deck statistics · 75 sharing code · 76 collaboration
     · 77 version history · 78 backup/restore · 79 LaTeX · 80 code
     ========================================================================== */
  function b8CustomCards() { return b8Get("bf8-cards", []); }
  function b8Deck() {
    var core = [];
    try { core = CORE_FLASHCARDS.map(function (c, i) { return { key: "core" + i, front: c.q, back: c.a, src: "Core 40", img: null, rich: false }; }); } catch (e) {}
    return core.concat(b8CustomCards().map(function (c) { return { key: c.id, front: c.front, back: c.back, src: "Mine", img: c.img || null, rich: !!c.rich }; }));
  }
  var B8PLAY = { mode: "", idx: 0, flipped: false, picks: {}, order: [], tfCard: null, tfTruth: true, pickedFront: null };
  window.bf8CardSave = function () {
    var f = document.getElementById("bf8-card-front"), b = document.getElementById("bf8-card-back");
    if (!f || !b || !f.value.trim() || !b.value.trim()) return;
    var all = b8CustomCards();
    var cv = document.getElementById("bf8-card-canvas");
    var img = cv && cv.dataset.img ? cv.dataset.img : null;
    all.unshift({ id: "c" + Date.now(), front: f.value.trim(), back: b.value.trim(), img: img, rich: !!document.getElementById("bf8-card-rich").checked });
    b8Set("bf8-cards", all);
    var vers = b8Get("bf8-deckversions", []); vers.unshift({ ts: Date.now(), count: all.length }); b8Set("bf8-deckversions", vers.slice(0, 10));
    renderAll();
  };
  window.bf8CardDelete = function (id) { b8Set("bf8-cards", b8CustomCards().filter(function (c) { return c.id !== id; })); renderAll(); };
  window.bf8CardImg = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () { var cv = document.getElementById("bf8-card-canvas"); if (cv) { cv.dataset.img = r.result; var im = document.getElementById("bf8-card-img-preview"); if (im) { im.src = r.result; im.style.display = "block"; } } };
    r.readAsDataURL(f); input.value = "";
  };
  window.bf8CardBackup = function () { b8Download("barforge-deck-backup.json", JSON.stringify(b8CustomCards(), null, 2), "application/json"); };
  window.bf8CardShare = function () {
    var code = "";
    try { code = btoa(unescape(encodeURIComponent(JSON.stringify(b8CustomCards())))); } catch (e) {}
    b8Download("barforge-deck-share.txt", "BarForge deck share code — a partner pastes this into Flashcard Forge → Import:\n\n" + code);
    try { if (navigator.clipboard) navigator.clipboard.writeText(code); } catch (e) {}
  };
  window.bf8CardImport = function () {
    var ta = document.getElementById("bf8-deck-import"); if (!ta || !ta.value.trim()) return;
    try {
      var data = JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));
      if (Array.isArray(data)) {
        var all = b8CustomCards();
        data.forEach(function (c) { c.id = "c" + Date.now() + Math.floor(Math.random() * 9999); all.unshift(c); });
        b8Set("bf8-cards", all); renderAll();
      }
    } catch (e) { try { var d2 = JSON.parse(ta.value); if (Array.isArray(d2)) { b8Set("bf8-cards", d2); renderAll(); } } catch (e2) {} }
  };
  window.bf8CardRestore = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () { try { var d = JSON.parse(r.result); if (Array.isArray(d)) { b8Set("bf8-cards", d); renderAll(); } } catch (e) {} };
    r.readAsText(f); input.value = "";
  };
  var B8REC = null;
  window.bf8RecToggle = function () {
    if (B8REC && B8REC.recording) { B8REC.recorder.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) return;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var chunks = []; var rec = new MediaRecorder(stream);
      rec.ondataavailable = function (e) { chunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        var url = URL.createObjectURL(new Blob(chunks, { type: "audio/webm" }));
        var a = document.getElementById("bf8-rec-audio"); if (a) { a.src = url; a.style.display = "block"; }
        var d = document.getElementById("bf8-rec-dl"); if (d) { d.href = url; d.style.display = "inline-flex"; }
        B8REC = { recording: false }; renderAll();
      };
      rec.start(); B8REC = { recording: true, recorder: rec }; renderAll();
    }).catch(function () {});
  };
  window.bf8PlayMode = function (mode) {
    var deck = b8Deck();
    B8PLAY = { mode: mode, idx: Math.floor(Math.random() * Math.max(1, deck.length)), flipped: false, picks: {}, order: deck.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; }).slice(0, 6), tfCard: null, tfTruth: true, pickedFront: null };
    if (mode === "tf") { B8PLAY.tfCard = deck[B8PLAY.idx]; B8PLAY.tfTruth = Math.random() > 0.5; }
    renderAll();
  };
  window.bf8PlayAnswer = function (ok) {
    var deck = b8Deck(); var card = deck[B8PLAY.idx]; if (!card) return;
    var m = b8Get("bf8-cardmastery", {}); m[card.key] = Math.max(0, Math.min(3, (m[card.key] || 0) + (ok ? 1 : -1))); b8Set("bf8-cardmastery", m);
    B8PLAY.idx = Math.floor(Math.random() * Math.max(1, deck.length)); B8PLAY.flipped = false;
    if (B8PLAY.mode === "tf") { B8PLAY.tfCard = deck[B8PLAY.idx]; B8PLAY.tfTruth = Math.random() > 0.5; }
    renderAll();
  };
  window.bf8MatchPick = function (side, key) {
    if (side === "f") { B8PLAY.pickedFront = key; renderAll(); return; }
    if (!B8PLAY.pickedFront) return;
    B8PLAY.picks[B8PLAY.pickedFront] = key; B8PLAY.pickedFront = null; renderAll();
  };
  window.bf8OrderMove = function (pos, dir) {
    var o = B8PLAY.order.slice(); var j = pos + dir; if (j < 0 || j >= o.length) return;
    var t = o[pos]; o[pos] = o[j]; o[j] = t; B8PLAY.order = o; renderAll();
  };
  window.bf8Mastery = function (key, delta) {
    var m = b8Get("bf8-cardmastery", {}); m[key] = Math.max(0, Math.min(3, (m[key] || 0) + delta)); b8Set("bf8-cardmastery", m); renderAll();
  };
  function b8Rich(text) {
    var h = b8Esc(text);
    h = h.replace(/```([\s\S]*?)```/g, function (_, c) { return '<pre style="background:var(--bg-selected); padding:9px; border-radius:6px; overflow-x:auto; font-family:var(--font-mono); font-size:12.5px;">' + c + "</pre>"; });
    h = h.replace(/\$([^$]+)\$/g, function (_, c) { return '<span style="font-family:var(--font-mono); background:var(--accent-gold-bg); border:1px solid var(--border-color); padding:0 5px; border-radius:3px;">' + c + "</span>"; });
    return h.replace(/\n/g, "<br>");
  }
  function bf8RenderCards() {
    var deck = b8Deck(); var custom = b8CustomCards();
    var mastery = b8Get("bf8-cardmastery", {});
    var mastered = deck.filter(function (c) { return (mastery[c.key] || 0) >= 3; }).length;
    var groups = {};
    deck.forEach(function (c) { var g = c.front.indexOf("—") !== -1 ? c.front.split("—")[0].trim() : (c.front.indexOf("(") !== -1 ? "Doctrines" : "General"); groups[g] = (groups[g] || 0) + 1; });
    var sorted = deck.slice().sort(function (a, b) { return a.front.localeCompare(b.front); });
    var play = "";
    var card = deck[B8PLAY.idx % Math.max(1, deck.length)];
    if (B8PLAY.mode === "cloze" && card) {
      var words = card.back.split(" ").filter(function (w) { return w.length > 5; });
      var blank = words.length ? words[0] : "rule";
      play = '<div class="card"><span class="eyebrow">CLOZE DELETION (66)</span><p style="font-size:14px; margin-top:8px;"><strong>' + b8Esc(card.front) + '</strong></p><p style="font-size:14px; line-height:1.7;">' + b8Esc(card.back.replace(blank, "__________")) + '</p><div style="display:flex; gap:8px; margin-top:8px;"><button class="btn btn-sm" onclick="bf8PlayAnswer(true)">I knew it: ' + b8Esc(blank) + '</button><button class="btn btn-sm" onclick="bf8PlayAnswer(false)">Missed it</button></div></div>';
    } else if (B8PLAY.mode === "mcq" && card) {
      var others = deck.filter(function (c) { return c.key !== card.key; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3);
      var opts = others.concat([card]).sort(function () { return Math.random() - 0.5; });
      play = '<div class="card"><span class="eyebrow">MULTIPLE-CHOICE CARDS (67)</span><p style="font-size:14px; margin-top:8px;"><strong>' + b8Esc(card.front) + "</strong></p>" + opts.map(function (o) {
        return '<div class="option-row" onclick="bf8PlayAnswer(' + (o.key === card.key) + ')"><span>' + b8Esc(o.back.slice(0, 110)) + "…</span></div>";
      }).join("") + "</div>";
    } else if (B8PLAY.mode === "tf" && B8PLAY.tfCard) {
      var shown = B8PLAY.tfTruth ? B8PLAY.tfCard.back : (deck[(B8PLAY.idx + 3) % deck.length] || B8PLAY.tfCard).back;
      play = '<div class="card"><span class="eyebrow">TRUE / FALSE CARDS (68)</span><p style="font-size:14px; margin-top:8px;"><strong>' + b8Esc(B8PLAY.tfCard.front) + '</strong></p><p style="font-size:14px; line-height:1.7;">' + b8Esc(shown) + '</p><div style="display:flex; gap:8px; margin-top:8px;"><button class="btn btn-sm btn-primary" onclick="bf8PlayAnswer(' + B8PLAY.tfTruth + ')">True</button><button class="btn btn-sm" onclick="bf8PlayAnswer(' + (!B8PLAY.tfTruth) + ')">False</button></div></div>';
    } else if (B8PLAY.mode === "match") {
      var six = B8PLAY.order.map(function (i) { return deck[i]; }).filter(Boolean);
      var backs = six.slice().sort(function () { return Math.random() - 0.5; });
      play = '<div class="card"><span class="eyebrow">MATCHING (69) — TAP A FRONT, THEN ITS BACK</span><div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
        "<div>" + six.map(function (c) { var done = B8PLAY.picks[c.key] === c.key; return '<button class="btn bf5-match-btn" style="' + (done ? "background:var(--status-green-bg);" : B8PLAY.pickedFront === c.key ? "background:var(--bg-selected);" : "") + '" onclick="bf8MatchPick(\'f\', \'' + c.key + '\')">' + b8Esc(c.front.slice(0, 60)) + (done ? " ✓" : "") + "</button>"; }).join("") + "</div>" +
        "<div>" + backs.map(function (c) { return '<button class="btn bf5-match-btn" onclick="bf8MatchPick(\'b\', \'' + c.key + '\')">' + b8Esc(c.back.slice(0, 60)) + "…</button>"; }).join("") + "</div></div></div>";
    } else if (B8PLAY.mode === "order") {
      play = '<div class="card"><span class="eyebrow">ORDERING (70) — RESTORE DECK ORDER (use ↑ ↓)</span>' + B8PLAY.order.map(function (di, pos) {
        var c = deck[di]; if (!c) return "";
        return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (pos + 1) + ". " + b8Esc(c.front.slice(0, 70)) + '</span><button class="btn btn-sm" onclick="bf8OrderMove(' + pos + ', -1)">↑</button><button class="btn btn-sm" onclick="bf8OrderMove(' + pos + ', 1)">↓</button><span style="font-size:11.5px; color:var(--text-muted);">deck #' + (di + 1) + "</span></div>";
      }).join("") + "</div>";
    }
    return b8Head("DEPTH LAB · FLASHCARDS", "Flashcard Forge",
      "The core 40 plus your own cards — with media, five play modes, deck statistics, grouping, sharing codes, versions, and backups. LaTeX-style $…$ and ```code``` fences render on rich cards.") +
      '<div class="card"><span class="eyebrow">PLAY MODES</span><div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:9px;">' +
      '<button class="btn' + (B8PLAY.mode === "cloze" ? " btn-primary" : "") + '" onclick="bf8PlayMode(\'cloze\')">Cloze (66)</button>' +
      '<button class="btn' + (B8PLAY.mode === "mcq" ? " btn-primary" : "") + '" onclick="bf8PlayMode(\'mcq\')">Multiple choice (67)</button>' +
      '<button class="btn' + (B8PLAY.mode === "tf" ? " btn-primary" : "") + '" onclick="bf8PlayMode(\'tf\')">True / false (68)</button>' +
      '<button class="btn' + (B8PLAY.mode === "match" ? " btn-primary" : "") + '" onclick="bf8PlayMode(\'match\')">Matching (69)</button>' +
      '<button class="btn' + (B8PLAY.mode === "order" ? " btn-primary" : "") + '" onclick="bf8PlayMode(\'order\')">Ordering (70)</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Deck statistics (74): ' + deck.length + " cards · " + custom.length + " yours · " + mastered + ' at mastery level 3 · Groups (72): ' + Object.keys(groups).map(function (g) { return b8Esc(g) + " × " + groups[g]; }).join(" · ") + "</p></div>" + play +
      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">CREATE A CARD (73 TEMPLATES · 79 LATEX · 80 CODE)</span>' +
      '<label class="bf8-field" style="margin-top:8px;">Front<textarea class="bf8-textarea" rows="2" id="bf8-card-front" placeholder="Template: Rule — … / Holding — …"></textarea></label>' +
      '<label class="bf8-field" style="margin-top:8px;">Back<textarea class="bf8-textarea" rows="3" id="bf8-card-back" placeholder="Answer. Use $§ 1332$ for formulas and ``` fences for code."></textarea></label>' +
      '<label style="display:flex; gap:7px; align-items:center; font-size:13px; margin-top:8px;"><input type="checkbox" id="bf8-card-rich"> Rich card — render LaTeX & code</label>' +
      '<div style="margin-top:10px;"><span class="eyebrow">DRAW / HANDWRITE (64 · 65)</span><canvas id="bf8-card-canvas" class="bf5-canvas" width="520" height="180"></canvas>' +
      '<div style="display:flex; gap:6px; margin-top:6px;"><button class="btn btn-sm" onclick="bf8DrawClear()">Clear pad</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Upload image (63)<input type="file" accept="image/*" style="display:none;" onchange="bf8CardImg(this)"></label></div>' +
      '<img id="bf8-card-img-preview" alt="Card image preview" style="display:none; max-width:100%; border-radius:6px; margin-top:8px;"></div>' +
      '<div style="margin-top:10px;"><span class="eyebrow">AUDIO NOTE (61)</span><div style="display:flex; gap:6px; margin-top:6px; align-items:center;"><button class="btn btn-sm" onclick="bf8RecToggle()">' + (B8REC && B8REC.recording ? "Stop recording" : "Record audio") + '</button><audio id="bf8-rec-audio" controls style="display:none; height:34px;"></audio><a class="btn btn-sm" id="bf8-rec-dl" download="card-audio.webm" style="display:none;">Download</a></div>' +
      '<p style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">Recordings live in this session (browser security); download to keep them.</p></div>' +
      '<button class="btn btn-primary" style="margin-top:12px;" onclick="bf8CardSave()">Save card</button></div>' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">DECK — SORTED A–Z (71) · SEARCH CARD IMAGES (62)</span>' +
      '<input class="bf8-input" style="margin-top:8px;" placeholder="Search fronts, backs, image cards…" oninput="document.querySelectorAll(\'.bf8-deck-row\').forEach(function(r){ r.style.display = r.textContent.toLowerCase().indexOf(this.value.toLowerCase()) !== -1 ? \'\' : \'none\'; }.bind(this))">' +
      '<div style="max-height:330px; overflow-y:auto; margin-top:8px;">' + sorted.map(function (c) {
        var lv = mastery[c.key] || 0;
        return '<div class="bf8-deck-row" style="padding:8px 0; border-bottom:1px solid var(--border-color);"><div style="font-size:13px; font-weight:600;">' + b8Esc(c.front.slice(0, 80)) + ' <span class="pill-badge">' + c.src + "</span>" + (c.img ? ' <span class="pill-badge gold">image</span>' : "") + '</div>' +
          '<div style="font-size:12.5px; color:var(--text-secondary);">' + (c.rich ? b8Rich(c.back.slice(0, 160)) : b8Esc(c.back.slice(0, 160))) + "…</div>" +
          '<div style="display:flex; gap:5px; margin-top:4px; align-items:center;"><span style="font-size:11.5px; color:var(--text-muted);">Mastery ' + lv + '/3</span><button class="btn btn-sm" onclick="bf8Mastery(\'' + c.key + '\', 1)">+</button><button class="btn btn-sm" onclick="bf8Mastery(\'' + c.key + '\', -1)">−</button>' +
          (c.src === "Mine" ? '<button class="btn btn-sm" onclick="bf8CardDelete(\'' + c.key + '\')">Delete</button>' : "") + "</div></div>";
      }).join("") + "</div>" +
      '<div style="margin-top:12px;"><span class="eyebrow">SHARE · COLLABORATE · VERSIONS · BACKUP (75–78)</span>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:7px;"><button class="btn btn-sm" onclick="bf8CardShare()">Copy share code (75)</button>' +
      '<button class="btn btn-sm" onclick="bf8CardBackup()">Backup deck (78)</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Restore (78)<input type="file" accept=".json" style="display:none;" onchange="bf8CardRestore(this)"></label></div>' +
      '<textarea class="bf8-textarea" rows="2" style="margin-top:8px;" id="bf8-deck-import" placeholder="Paste a partner\'s share code here (76)"></textarea>' +
      '<button class="btn btn-sm" style="margin-top:6px;" onclick="bf8CardImport()">Import shared deck</button>' +
      '<p style="font-size:12px; color:var(--text-muted); margin-top:6px;">Versions (77): ' + (b8Get("bf8-deckversions", []).map(function (v) { return new Date(v.ts).toLocaleDateString() + " (" + v.count + " cards)"; }).join(" · ") || "none yet") + "</p></div></div></div>";
  }
  window.bf8DrawClear = function () { var cv = document.getElementById("bf8-card-canvas"); if (cv) { var g = cv.getContext("2d"); g.clearRect(0, 0, cv.width, cv.height); cv.dataset.img = ""; } };
  function bf8DrawInit() {
    var cv = document.getElementById("bf8-card-canvas"); if (!cv || cv.dataset.init) return; cv.dataset.init = "1";
    var g = cv.getContext("2d"); g.lineWidth = 2.4; g.lineCap = "round"; g.strokeStyle = "#50594F";
    var drawing = false;
    function pt(e) { var r = cv.getBoundingClientRect(); var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; var y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top; return { x: x * cv.width / r.width, y: y * cv.height / r.height }; }
    function start(e) { drawing = true; var p = pt(e); g.beginPath(); g.moveTo(p.x, p.y); e.preventDefault(); }
    function move(e) { if (!drawing) return; var p = pt(e); g.lineTo(p.x, p.y); g.stroke(); e.preventDefault(); }
    function end() { if (drawing) { drawing = false; try { cv.dataset.img = cv.toDataURL("image/png"); } catch (e) {} } }
    cv.addEventListener("mousedown", start); cv.addEventListener("mousemove", move); window.addEventListener("mouseup", end);
    cv.addEventListener("touchstart", start, { passive: false }); cv.addEventListener("touchmove", move, { passive: false }); cv.addEventListener("touchend", end);
  }

  /* ==========================================================================
     ESSAY WORKSHOP — 81 word · 82 character · 83 sentence · 84 paragraph ·
     85 reading time · 86 readability · 87 spelling · 88 punctuation ·
     89 style · 90 citation · 91 plagiarism (vs. this chapter's Resources) ·
     92 structure templates · 93 intro · 94 conclusion · 95 body · 96 transition
     templates · 97 phrase bank · 98 vocabulary bank · 99 example library ·
     100 outline templates
     ========================================================================== */
  function b8EssayText() { var el = document.getElementById("bf8-essay-text"); return el ? el.value : (b8Get("bf8-essay", {}).text || ""); }
  window.bf8EssayType = function (val) {
    b8Set("bf8-essay", { text: val, updated: Date.now() });
    bf8EssayCounts(val);
  };
  function bf8EssayCounts(text) {
    text = typeof text === "string" ? text : b8EssayText();
    var words = (text.match(/\S+/g) || []).length;
    var sents = b8Sentences(text).length;
    var paras = text.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length;
    var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
    set("bf8-c-words", words); set("bf8-c-chars", text.length); set("bf8-c-sents", sents); set("bf8-c-paras", paras);
    set("bf8-c-read", Math.max(1, Math.ceil(words / 200)) + " min");
    var avgW = sents ? words / sents : 0;
    var syll = (text.match(/[aeiouy]+/gi) || []).length;
    var flesch = words && sents ? Math.max(0, Math.min(100, Math.round(206.8 - 1.015 * avgW - 84.6 * (syll / Math.max(1, words))))) : 0;
    set("bf8-c-flesch", words ? flesch + " / 100" : "—");
  }
  window.bf8EssayInsert = function (snippet) {
    var el = document.getElementById("bf8-essay-text"); if (!el) return;
    el.value += (el.value && !/\n$/.test(el.value) ? "\n\n" : "") + snippet;
    window.bf8EssayType(el.value);
  };
  window.bf8EssayCheck = function () {
    var text = b8EssayText(); var out = [];
    var misspell = { "seperate": "separate", "occured": "occurred", "goverment": "government", "jurisdiciton": "jurisdiction", "jurisdictionn": "jurisdiction", "liabilty": "liability", "negligance": "negligence", "defendent": "defendant", "plaintif": "plaintiff", "statute of limiations": "statute of limitations", "resonable": "reasonable", "existance": "existence", "independant": "independent", "arguement": "argument", "judgement": "judgment (U.S. legal spelling)", "witholding": "withholding", "accomodate": "accommodate", "persue": "pursue", "noticable": "noticeable", "supercede": "supersede" };
    var found = [];
    Object.keys(misspell).forEach(function (w) { if (new RegExp("\\b" + w + "\\b", "i").test(text)) found.push("“" + w + "” → “" + misspell[w] + "”"); });
    out.push("<strong>Spelling (87):</strong> " + (found.length ? found.join(" · ") : "no common legal misspellings found."));
    var punct = [];
    if (/ {2,}/.test(text)) punct.push("double spaces");
    if (/\s,/.test(text)) punct.push("space before a comma");
    if (/[a-z]\.[A-Z]/.test(text)) punct.push("missing space after a period");
    if ((text.match(/;/g) || []).length > Math.max(2, b8Sentences(text).length / 3)) punct.push("heavy semicolon use — check for comma splices");
    out.push("<strong>Punctuation (88):</strong> " + (punct.length ? punct.join(" · ") : "nothing flagged."));
    var passive = (text.match(/\b(was|were|is|are|been|be)\s+\w+ed\b/gi) || []).length;
    var wordy = ["in order to", "due to the fact that", "at this point in time", "it is important to note that"].filter(function (p) { return text.toLowerCase().indexOf(p) !== -1; });
    out.push("<strong>Style (89):</strong> " + passive + " passive-shaped construction(s) spotted" + (wordy.length ? " · wordy phrases to cut: " + wordy.join(", ") : "") + ". Prefer actor-first sentences: “The court held…”, not “It was held…”.");
    var cites = text.match(/[A-Z][A-Za-z.&' ]+ v\. [A-Z][A-Za-z.&' ]+/g) || [];
    var reporters = text.match(/\b\d+\s+(U\.S\.|F\.3d|F\.2d|N\.Y\.|A\.D\.|S\. Ct\.)\s+\d+\b/g) || [];
    out.push("<strong>Citations (90):</strong> " + cites.length + " case name(s), " + reporters.length + " reporter cite(s) in Bluebook shape. Every case name needs volume–reporter–page and a court/year parenthetical, e.g. <em>Erie R.R. Co. v. Tompkins</em>, 304 U.S. 64 (1938).");
    var ctx = b8Ctx(); var overlap = 0;
    if (ctx && ctx.ch.resources) {
      var srcWords = {}; String(ctx.ch.resources.rulesExceptions + " " + ctx.ch.resources.plainEnglish).toLowerCase().split(/\W+/).forEach(function (w) { if (w.length > 3) srcWords[w] = 1; });
      var mine = text.toLowerCase().split(/\W+/).filter(function (w) { return w.length > 3; });
      if (mine.length) overlap = Math.round((mine.filter(function (w) { return srcWords[w]; }).length / mine.length) * 100);
    }
    out.push("<strong>Originality vs. this chapter's Resources (91):</strong> " + overlap + "% shared vocabulary. Shared legal terms are expected; long identical phrasing is what to rewrite in your own words.");
    var el = document.getElementById("bf8-essay-checks"); if (el) el.innerHTML = out.map(function (o) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px; line-height:1.6;">' + o + "</span></div>"; }).join("");
  };
  window.bf8EssayScore = function () {
    var s = document.getElementById("bf8-essay-score"); var n = document.getElementById("bf8-essay-score-note");
    if (!s || !s.value) return;
    var log = b8Get("bf8-essayscores", []); log.unshift({ ts: Date.now(), score: parseFloat(s.value), note: n ? n.value : "" }); b8Set("bf8-essayscores", log.slice(0, 60)); renderAll();
  };
  function bf8RenderEssay() {
    var saved = b8Get("bf8-essay", {});
    var ctx = b8Ctx();
    var phrases = ["Under the governing rule,", "The strongest counterargument is that", "On balance, the better reading is", "This distinction matters because", "Applying that test to these facts,", "The court is likely to hold that", "In New York, by contrast,", "The analysis changes if"];
    var vocab = ["prima facie", "sua sponte", "inter alia", "per se", "de novo", "in personam", "res judicata", "stare decisis", "dicta", "holding", "remand", "vacate"];
    var templates = {
      irac: "ISSUE\nState the precise legal question.\n\nRULE\nState the black-letter rule and its source.\n\nAPPLICATION\nWeigh the facts against each element, both ways.\n\nCONCLUSION\nCommit to an outcome and its confidence level.",
      creac: "CONCLUSION\nLead with the answer.\n\nRULE\nState the rule.\n\nEXPLANATION\nShow how courts apply it (the landmark case).\n\nAPPLICATION\nMap these facts onto that case law.\n\nCONCLUSION\nRestate the answer with the strongest caveat.",
      intro: "This essay asks whether [actor]'s [conduct] gives rise to [claim/defense] under [governing law]. The short answer is [outcome], because [single strongest reason] — although [counterweight] makes [sub-issue] the closest question.",
      concl: "For the reasons above, [party] should prevail on [claim], subject to [one condition]. The outcome turns on [decisive fact], and a court applying [rule] is unlikely to excuse [weakness].",
      body: "First, [element] is satisfied because [fact]. The opposing reading — that [fact] instead shows [alternative] — fails because [authority/reason]. Second, [next element]…",
      trans: "Nevertheless, … / By contrast, … / Moreover, the same logic extends to … / That said, this argument weakens where … / Finally, even if [concession], [party] still prevails because …"
    };
    return b8Head("DEPTH LAB · WRITING", "Essay Workshop — " + (ctx ? b8Esc(ctx.subj.name) + " Ch. " + ctx.ch.num : ""),
      "Draft here with live counters and honest, mechanical checkers. Templates insert at the end of your draft; nothing is graded by a black box — the checkers show their work.") +
      '<div class="card"><div style="display:flex; gap:14px; flex-wrap:wrap; font-size:12.5px;">' +
      '<span>Words (81) <strong id="bf8-c-words">0</strong></span><span>Characters (82) <strong id="bf8-c-chars">0</strong></span>' +
      '<span>Sentences (83) <strong id="bf8-c-sents">0</strong></span><span>Paragraphs (84) <strong id="bf8-c-paras">0</strong></span>' +
      '<span>Reading time (85) <strong id="bf8-c-read">—</strong></span><span>Readability, Flesch (86) <strong id="bf8-c-flesch">—</strong></span></div>' +
      '<textarea class="bf8-textarea" id="bf8-essay-text" rows="14" style="margin-top:10px;" oninput="bf8EssayType(this.value)" placeholder="Write the essay here — it saves in this browser as you type.">' + b8Esc(saved.text || "") + "</textarea>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-primary" onclick="bf8EssayCheck()">Run all checkers (87–91)</button>' +
      '<span style="display:flex; gap:6px; align-items:center;"><input class="bf8-input" style="width:110px;" id="bf8-essay-score" type="number" step="0.5" min="0" max="10" placeholder="Score /10"><input class="bf8-input" style="width:170px;" id="bf8-essay-score-note" placeholder="Essay label"><button class="btn btn-sm" onclick="bf8EssayScore()">Log score</button></span></div>' +
      '<div id="bf8-essay-checks" style="margin-top:8px;"></div></div>' +
      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">TEMPLATES (92–96 · 100)</span><div style="display:flex; flex-direction:column; gap:6px; margin-top:9px;">' +
      Object.keys(templates).map(function (k) {
        var labels = { irac: "Outline / structure: IRAC (92 · 100)", creac: "Outline / structure: CREAC (92 · 100)", intro: "Introduction template (93)", concl: "Conclusion template (94)", body: "Body paragraph template (95)", trans: "Transition templates (96)" };
        return '<button class="btn" onclick="bf8EssayInsert(document.getElementById(\'bf8-tpl-' + k + '\').textContent)">' + labels[k] + "</button>" +
          '<script type="text/plain" id="bf8-tpl-' + k + '" style="display:none;">' + b8Esc(templates[k]) + "<\/script>";
      }).join("") + "</div>" +
      '<div style="margin-top:12px;"><span class="eyebrow">EXAMPLE LIBRARY (99)</span>' +
      '<div class="bf2-doc"><div class="bf2-doc-title">MODEL OPENING — JURISDICTION</div>“The court has subject-matter jurisdiction under 28 U.S.C. § 1332 only if complete diversity existed when the complaint was filed and the amount in controversy exceeds $75,000. Neither is close here: the LLC counts its New York member, destroying diversity at filing.”</div>' +
      '<div class="bf2-doc"><div class="bf2-doc-title">MODEL TURN — COUNTERARGUMENT</div>“Plaintiff’s best argument borrows the nerve-center test from Hertz. It fails on its own terms: the officers who direct this defendant’s activities sit in Pennsylvania, not in the state of incorporation.”</div></div></div>' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">PHRASE BANK (97) — TAP TO INSERT</span><div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:9px;">' +
      phrases.map(function (p) { return '<button class="btn btn-sm" onclick="bf8EssayInsert(\'' + p.replace(/'/g, "\\'") + " ')\"" + ">" + b8Esc(p) + "</button>"; }).join("") + "</div>" +
      '<div style="margin-top:12px;"><span class="eyebrow">VOCABULARY BANK (98)</span><div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:7px;">' +
      vocab.map(function (v) { return '<button class="btn btn-sm" onclick="bf8EssayInsert(\'' + v + " ')\"" + ">" + b8Esc(v) + "</button>"; }).join("") + "</div></div>" +
      '<div style="margin-top:12px;"><span class="eyebrow">YOUR LOGGED ESSAY SCORES</span>' +
      (b8Get("bf8-essayscores", []).length ? b8Get("bf8-essayscores", []).slice(0, 6).map(function (s) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b8Esc(s.note || "Essay") + '</span><strong>' + s.score + '/10</strong><span style="font-size:11px; color:var(--text-muted);">' + new Date(s.ts).toLocaleDateString() + "</span></div>"; }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:5px;">None logged yet — grade a draft above and log it.</p>') + "</div></div></div>";
  }

  /* ==========================================================================
     PROGRESS ATLAS — 101 weekly · 102 monthly · 103 yearly comparisons ·
     104 subject ranking · 105 topic ranking · 106 lecture ranking ·
     107 hardest questions · 108 hardest cases · 109 flashcard ranking ·
     110 essay ranking · 111 streak history · 112 longest · 113 current ·
     114 streak goal · 115 total study time · 116 week · 117 month ·
     118 year · 119 average/day · 120 study-time goal
     ========================================================================== */
  function b8StudyMinutesByDay() {
    var map = {};
    b8Get("bf8-studytime", []).forEach(function (e) { map[e.date] = (map[e.date] || 0) + e.minutes; });
    var w = b8WatchStore(); Object.keys(w.byDay).forEach(function (d) { map[d] = (map[d] || 0) + Math.round(w.byDay[d] / 60); });
    return map;
  }
  window.bf8LogStudy = function () {
    var el = document.getElementById("bf8-study-mins"); if (!el || !el.value) return;
    var log = b8Get("bf8-studytime", []); log.push({ date: b8DayKey(), minutes: parseInt(el.value, 10) || 0 }); b8Set("bf8-studytime", log); renderAll();
  };
  window.bf8SetGoal = function (kind) {
    var el = document.getElementById(kind === "streak" ? "bf8-streak-goal" : "bf8-time-goal"); if (!el) return;
    b8Set(kind === "streak" ? "bf8-streakgoal" : "bf8-timegoal", parseInt(el.value, 10) || 0); renderAll();
  };
  function b8WindowStats(daysBack, offset, minsMap, attempts, actDays) {
    var now = Date.now(); var start = now - (offset + daysBack) * 86400000; var end = now - offset * 86400000;
    var mins = 0; Object.keys(minsMap).forEach(function (d) { var t = new Date(d + "T12:00:00").getTime(); if (t > start && t <= end) mins += minsMap[d]; });
    var att = attempts.filter(function (a) { return a.ts > start && a.ts <= end; });
    var corr = att.filter(function (a) { return a.correct; }).length;
    var active = actDays.filter(function (d) { var t = new Date(d + "T12:00:00").getTime(); return t > start && t <= end; }).length;
    return { mins: mins, att: att.length, acc: att.length ? Math.round((corr / att.length) * 100) : null, active: active };
  }
  function b8CmpRow(label, cur, prev, unit) {
    var d = cur - prev; var arrow = d > 0 ? "▲ +" + d : d < 0 ? "▼ " + d : "— 0";
    return '<div class="bf8-check-row"><span style="flex:1;">' + label + '</span><strong>' + cur + unit + '</strong><span style="font-size:12px; color:var(--text-muted);">vs ' + prev + unit + " · " + arrow + "</span></div>";
  }
  function bf8RenderProgress() {
    var minsMap = b8StudyMinutesByDay();
    var attempts = b8QAttempts();
    var actDays = []; try { actDays = JSON.parse(localStorage.getItem("barforge-activity-v1") || "[]"); } catch (e) {}
    var stats = {}; try { stats = JSON.parse(localStorage.getItem("barforge-qstats-v1") || "{}"); } catch (e) {}
    var missed = []; try { missed = JSON.parse(localStorage.getItem("barforge-missed-v1") || "[]"); } catch (e) {}
    var cmp = function (label, days, num) {
      var c = b8WindowStats(days, 0, minsMap, attempts, actDays), p = b8WindowStats(days, days, minsMap, attempts, actDays);
      return '<div class="card" style="margin-bottom:0;"><span class="eyebrow">' + label + " (" + num + ')</span>' +
        b8CmpRow("Study minutes", c.mins, p.mins, "") + b8CmpRow("Workshop attempts", c.att, p.att, "") + b8CmpRow("Active days", c.active, p.active, "") +
        '<div class="bf8-check-row"><span style="flex:1;">Accuracy</span><strong>' + (c.acc === null ? "—" : c.acc + "%") + '</strong><span style="font-size:12px; color:var(--text-muted);">vs ' + (p.acc === null ? "—" : p.acc + "%") + "</span></div></div>";
    };
    var subjRank = SUBJECTS_DATA.map(function (s) {
      var a = 0, w = 0; Object.keys(stats).forEach(function (k) { if (stats[k].sid === s.id) { a += stats[k].attempts; w += stats[k].wrong; } });
      return { name: s.name, acc: a ? Math.round(((a - w) / a) * 100) : null, n: a };
    }).sort(function (x, y) { return (y.acc === null ? -1 : y.acc) - (x.acc === null ? -1 : x.acc); });
    var topicRank = Object.keys(stats).map(function (k) { var s = stats[k]; return { label: s.label, acc: s.attempts ? Math.round(((s.attempts - s.wrong) / s.attempts) * 100) : 0, n: s.attempts }; }).sort(function (a, b) { return b.acc - a.acc; }).slice(0, 8);
    var lecMap = {};
    Object.keys(stats).forEach(function (k) { var s = stats[k]; var key = s.sname + " Ch. " + s.chNum; lecMap[key] = (lecMap[key] || 0) + s.attempts; });
    var lecRank = Object.keys(lecMap).map(function (k) { return { k: k, n: lecMap[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 6);
    var qMap = {};
    attempts.forEach(function (a) { qMap[a.qid] = qMap[a.qid] || { n: 0, w: 0 }; qMap[a.qid].n++; if (!a.correct) qMap[a.qid].w++; });
    var hardestQ = Object.keys(qMap).map(function (k) { return { qid: k, rate: Math.round((qMap[k].w / qMap[k].n) * 100), n: qMap[k].n }; }).sort(function (a, b) { return b.rate - a.rate; }).slice(0, 6);
    var caseMap = {};
    missed.forEach(function (m) { var k = m.sname + " — " + (m.chTitle || ""); caseMap[k] = (caseMap[k] || 0) + 1; });
    var hardestC = Object.keys(caseMap).map(function (k) { return { k: k, n: caseMap[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 6);
    var mastery = b8Get("bf8-cardmastery", {});
    var cardRank = Object.keys(mastery).map(function (k) { return { k: k, lv: mastery[k] }; }).sort(function (a, b) { return b.lv - a.lv; }).slice(0, 6);
    var deck = b8Deck();
    var essayRank = b8Get("bf8-essayscores", []).slice().sort(function (a, b) { return b.score - a.score; }).slice(0, 6);
    var sortedDays = actDays.slice().sort();
    var runs = [], runStart = null, prev = null;
    sortedDays.forEach(function (d) {
      var t = new Date(d + "T12:00:00").getTime();
      if (prev === null || t - prev > 86400000 * 1.5) { if (runStart) runs.push(runStart); runStart = { from: d, to: d, len: 1 }; }
      else { runStart.to = d; runStart.len++; }
      prev = t;
    });
    if (runStart) runs.push(runStart);
    var longest = runs.reduce(function (m, r) { return Math.max(m, r.len); }, 0);
    var current = 0; try { current = computeStudyStreak(); } catch (e) {}
    var streakGoal = b8Get("bf8-streakgoal", 0), timeGoal = b8Get("bf8-timegoal", 0);
    var totalMins = Object.keys(minsMap).reduce(function (s, d) { return s + minsMap[d]; }, 0);
    var wk = b8WindowStats(7, 0, minsMap, attempts, actDays), mo = b8WindowStats(30, 0, minsMap, attempts, actDays), yr = b8WindowStats(365, 0, minsMap, attempts, actDays);
    var firstDay = sortedDays.length ? new Date(sortedDays[0] + "T12:00:00").getTime() : Date.now();
    var spanDays = Math.max(1, Math.round((Date.now() - firstDay) / 86400000) + 1);
    var rankList = function (items, fmt) { return items.length ? items.map(function (it, i) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (i + 1) + ". " + fmt(it) + "</span></div>"; }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:5px;">No data yet.</p>'; };
    return b8Head("DEPTH LAB · PROGRESS", "Progress Atlas",
      "Built only from what the app has actually recorded: your answer statistics, activity days, watch time, logged study minutes, flashcards, and essay scores. Empty means not recorded yet — never invented.") +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">' + cmp("WEEKLY — LAST 7 DAYS VS PRIOR 7", 7, 101) + cmp("MONTHLY — LAST 30 VS PRIOR 30", 30, 102) + cmp("YEARLY — LAST 365 VS PRIOR 365", 365, 103) + "</div>" +
      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">RANKINGS</span>' +
      '<div style="margin-top:8px;"><strong style="font-size:13px;">Subjects by accuracy (104)</strong>' + rankList(subjRank, function (s) { return b8Esc(s.name) + " — " + (s.acc === null ? "no attempts" : s.acc + "% (" + s.n + ")"); }) + "</div>" +
      '<div style="margin-top:10px;"><strong style="font-size:13px;">Topics, best first (105)</strong>' + rankList(topicRank, function (t) { return b8Esc(t.label) + " — " + t.acc + "% (" + t.n + ")"; }) + "</div>" +
      '<div style="margin-top:10px;"><strong style="font-size:13px;">Lectures by attempts (106)</strong>' + rankList(lecRank, function (l) { return b8Esc(l.k) + " — " + l.n + " attempts"; }) + "</div></div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">HARDEST & BEST</span>' +
      '<div style="margin-top:8px;"><strong style="font-size:13px;">Hardest questions — miss rate (107)</strong>' + rankList(hardestQ, function (q) { return "Q" + q.qid + " — " + q.rate + "% missed (" + q.n + ")"; }) + "</div>" +
      '<div style="margin-top:10px;"><strong style="font-size:13px;">Hardest cases — most misses logged (108)</strong>' + rankList(hardestC, function (c) { return b8Esc(c.k) + " — " + c.n + " miss(es)"; }) + "</div>" +
      '<div style="margin-top:10px;"><strong style="font-size:13px;">Flashcards by mastery (109)</strong>' + rankList(cardRank, function (c) { var d = deck.find(function (x) { return x.key === c.k; }); return b8Esc(d ? d.front.slice(0, 46) : c.k) + " — level " + c.lv + "/3"; }) + "</div>" +
      '<div style="margin-top:10px;"><strong style="font-size:13px;">Essays by score (110)</strong>' + rankList(essayRank, function (s) { return b8Esc(s.note || "Essay") + " — " + s.score + "/10"; }) + "</div></div></div>" +
      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr; margin-top:14px;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">STREAKS (111–114)</span>' +
      '<p style="font-size:14px; margin-top:6px;">Current streak (113): <strong>' + current + ' days</strong> · Longest ever (112): <strong>' + longest + ' days</strong></p>' +
      (runs.length ? '<div style="margin-top:6px;">' + runs.slice(-6).reverse().map(function (r) { return '<div class="bf8-check-row"><span style="flex:1; font-size:12.5px;">' + r.from + " → " + r.to + '</span><strong>' + r.len + " day(s)</strong></div>"; }).join("") + "</div>" : '<p style="font-size:12.5px; color:var(--text-muted);">No activity days recorded yet (111).</p>') +
      '<div style="display:flex; gap:6px; align-items:center; margin-top:10px;"><input class="bf8-input" style="width:110px;" type="number" min="1" id="bf8-streak-goal" placeholder="Goal days" value="' + (streakGoal || "") + '"><button class="btn btn-sm" onclick="bf8SetGoal(\'streak\')">Set streak goal (114)</button>' +
      (streakGoal ? '<span style="font-size:12.5px;">' + Math.min(100, Math.round((current / streakGoal) * 100)) + "% there</span>" : "") + "</div></div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">STUDY TIME (115–120)</span>' +
      '<div style="margin-top:6px;">' + b8CmpRow("Total study time (115)", totalMins, 0, " min").replace(/vs 0 min · — 0/, "all recorded time") +
      b8CmpRow("This week (116)", wk.mins, 0, " min").replace(/<span style="font-size:12px; color:var\(--text-muted\);">vs 0 min · — 0<\/span>/, "") +
      b8CmpRow("This month (117)", mo.mins, 0, " min").replace(/<span style="font-size:12px; color:var\(--text-muted\);">vs 0 min · — 0<\/span>/, "") +
      b8CmpRow("This year (118)", yr.mins, 0, " min").replace(/<span style="font-size:12px; color:var\(--text-muted\);">vs 0 min · — 0<\/span>/, "") +
      '<div class="bf8-check-row"><span style="flex:1;">Average per day (119)</span><strong>' + Math.round(totalMins / spanDays) + " min</strong></div></div>" +
      '<div style="display:flex; gap:6px; align-items:center; margin-top:10px; flex-wrap:wrap;"><input class="bf8-input" style="width:120px;" type="number" min="1" id="bf8-study-mins" placeholder="Minutes"><button class="btn btn-sm" onclick="bf8LogStudy()">Log study time</button>' +
      '<input class="bf8-input" style="width:130px;" type="number" min="1" id="bf8-time-goal" placeholder="Weekly goal min" value="' + (timeGoal || "") + '"><button class="btn btn-sm" onclick="bf8SetGoal(\'time\')">Set time goal (120)</button></div>' +
      (timeGoal ? '<div class="progress-track" style="margin-top:8px;"><div class="progress-fill" style="width:' + Math.min(100, Math.round((wk.mins / timeGoal) * 100)) + '%;"></div></div><p style="font-size:12px; color:var(--text-muted);">' + wk.mins + " of " + timeGoal + " weekly minutes</p>" : "") + "</div></div>";
  }

  /* ==========================================================================
     THEME STUDIO — 121 custom colors · 122 custom fonts · 123 custom layout ·
     124 contrast · 125 brightness · 126 saturation · 127 font weight ·
     128 line height · 129 letter spacing · 130 word spacing · 131 paragraph
     spacing · 132 margins · 133 padding · 134 border radius · 135 shadows ·
     136 animation speed · 137 animation toggle · 138 sound effects ·
     139 custom CSS · 140 import/export
     ========================================================================== */
  function b8Theme() {
    return Object.assign({
      accent: "", canvas: "", font: "", layout: "full",
      contrast: 100, brightness: 100, saturation: 100, weight: 400,
      lineHeight: 1.6, letter: 0, word: 0, para: 0, margin: 28, pad: 20,
      radius: 8, shadow: 1, animSpeed: 1, anim: true, sound: false, css: ""
    }, b8Get("bf8-theme", {}));
  }
  window.bf8ThemeSet = function (field, val) {
    var t = b8Theme();
    if (["contrast", "brightness", "saturation", "weight", "margin", "pad", "radius"].indexOf(field) !== -1) val = parseInt(val, 10);
    if (["lineHeight", "letter", "word", "para", "shadow", "animSpeed"].indexOf(field) !== -1) val = parseFloat(val);
    if (field === "anim" || field === "sound") val = !!val;
    t[field] = val; b8Set("bf8-theme", t); bf8ApplyTheme();
    var lbl = document.getElementById("bf8-theme-" + field + "-val"); if (lbl) lbl.textContent = val;
  };
  function bf8ApplyTheme() {
    var t = b8Theme(); var root = document.documentElement;
    if (t.accent) { root.style.setProperty("--accent-burgundy", t.accent); } else root.style.removeProperty("--accent-burgundy");
    if (t.canvas) { root.style.setProperty("--bg-canvas", t.canvas); } else root.style.removeProperty("--bg-canvas");
    if (t.font) { root.style.setProperty("--font-sans", t.font); } else root.style.removeProperty("--font-sans");
    var st = document.getElementById("bf8-theme-style");
    if (!st) { st = document.createElement("style"); st.id = "bf8-theme-style"; document.head.appendChild(st); }
    var filt = "contrast(" + t.contrast + "%) brightness(" + t.brightness + "%) saturate(" + t.saturation + "%)";
    st.textContent =
      ".main-center, .sidebar-right { filter: " + filt + "; }" +
      ".main-center { font-weight: " + t.weight + "; line-height: " + t.lineHeight + "; letter-spacing: " + t.letter + "em; word-spacing: " + t.word + "em; padding-left: " + t.margin + "px; padding-right: " + t.margin + "px; " + (t.layout === "full" ? "" : "max-width: " + t.layout + "px; margin: 0 auto;") + " }" +
      ".main-center p { margin-bottom: " + t.para + "px; }" +
      ".card { padding: " + t.pad + "px; border-radius: " + t.radius + "px; box-shadow: 0 " + Math.round(2 * t.shadow) + "px " + Math.round(10 * t.shadow) + "px rgba(28,25,23," + (0.10 * t.shadow).toFixed(2) + "); }" +
      ".btn, .nav-btn, .ws-tab-btn, .bnav-btn { border-radius: " + Math.max(3, Math.round(t.radius * 0.75)) + "px; transition-duration: " + (0.14 / Math.max(0.2, t.animSpeed)).toFixed(2) + "s; }";
    document.body.classList.toggle("bf8-noanim", !t.anim);
    var cs = document.getElementById("bf8-custom-css");
    if (!cs) { cs = document.createElement("style"); cs.id = "bf8-custom-css"; document.head.appendChild(cs); }
    cs.textContent = t.css || "";
  }
  window.bf8ThemeExport = function () { b8Download("barforge-theme.json", JSON.stringify(b8Theme(), null, 2), "application/json"); };
  window.bf8ThemeImport = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () { try { var d = JSON.parse(r.result); b8Set("bf8-theme", d); bf8ApplyTheme(); renderAll(); } catch (e) {} };
    r.readAsText(f); input.value = "";
  };
  window.bf8ThemeReset = function () { try { localStorage.removeItem("bf8-theme"); } catch (e) {} bf8ApplyTheme(); renderAll(); };
  var B8AUDIO = null;
  function bf8ClickSound() {
    var t = b8Theme(); if (!t.sound) return;
    try {
      if (!B8AUDIO) B8AUDIO = new (window.AudioContext || window.webkitAudioContext)();
      if (B8AUDIO.state === "suspended") B8AUDIO.resume();
      var o = B8AUDIO.createOscillator(), g = B8AUDIO.createGain();
      o.frequency.value = 660; o.type = "sine"; g.gain.value = 0.045;
      o.connect(g); g.connect(B8AUDIO.destination); o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, B8AUDIO.currentTime + 0.09); o.stop(B8AUDIO.currentTime + 0.1);
    } catch (e) {}
  }
  document.addEventListener("click", function (ev) { if (ev.target && ev.target.closest && ev.target.closest(".btn, .nav-btn, .bnav-btn, .ws-tab-btn")) bf8ClickSound(); });
  function bf8Slider(field, label, num, min, max, step, val, unit) {
    return '<label class="bf8-field">' + label + " (" + num + ') <span id="bf8-theme-' + field + '-val">' + val + "</span>" +
      '<input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" oninput="bf8ThemeSet(\'' + field + '\', this.value)">' + (unit || "") + "</label>";
  }
  function bf8RenderTheme() {
    var t = b8Theme();
    return b8Head("DEPTH LAB · APPEARANCE", "Theme Studio",
      "Your look, layered over the existing light/dark themes — the burgundy identity stays unless you recolor it. Everything here is stored in this browser and can be exported as a file.") +
      '<div class="card"><div class="bf8-form-grid">' +
      '<label class="bf8-field">Accent color (121)<input type="color" value="' + (t.accent || "#50594F") + '" onchange="bf8ThemeSet(\'accent\', this.value)"></label>' +
      '<label class="bf8-field">Page background (121)<input type="color" value="' + (t.canvas || "#f4f3ed") + '" onchange="bf8ThemeSet(\'canvas\', this.value)"></label>' +
      '<label class="bf8-field">Font family (122)<select class="bf8-select" onchange="bf8ThemeSet(\'font\', this.value)">' +
      [["", "BarForge default (Inter)"], ["Georgia, 'Times New Roman', serif", "Serif body (Georgia)"], ["Verdana, Tahoma, sans-serif", "Verdana"], ["'Atkinson Hyperlegible', Verdana, sans-serif", "Atkinson Hyperlegible"], ["'Courier New', monospace", "Mono (Courier)"]].map(function (o) { return '<option value="' + b8Esc(o[0]) + '"' + (t.font === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label class="bf8-field">Layout width (123)<select class="bf8-select" onchange="bf8ThemeSet(\'layout\', this.value)">' +
      [["full", "Full width"], ["1280", "Comfortable (1280px)"], ["980", "Reading column (980px)"]].map(function (o) { return '<option value="' + o[0] + '"' + (t.layout === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label></div>" +
      '<div class="bf8-form-grid">' +
      bf8Slider("contrast", "Contrast", 124, 60, 160, 1, t.contrast, "%") +
      bf8Slider("brightness", "Brightness", 125, 60, 140, 1, t.brightness, "%") +
      bf8Slider("saturation", "Saturation", 126, 0, 200, 1, t.saturation, "%") +
      bf8Slider("weight", "Font weight", 127, 300, 700, 100, t.weight, "") +
      bf8Slider("lineHeight", "Line height", 128, 1.2, 2.2, 0.05, t.lineHeight, "") +
      bf8Slider("letter", "Letter spacing", 129, 0, 0.08, 0.005, t.letter, "em") +
      bf8Slider("word", "Word spacing", 130, 0, 0.3, 0.01, t.word, "em") +
      bf8Slider("para", "Paragraph spacing", 131, 0, 24, 1, t.para, "px") +
      bf8Slider("margin", "Page margins", 132, 8, 64, 1, t.margin, "px") +
      bf8Slider("pad", "Card padding", 133, 8, 36, 1, t.pad, "px") +
      bf8Slider("radius", "Corner radius", 134, 0, 20, 1, t.radius, "px") +
      bf8Slider("shadow", "Shadow intensity", 135, 0, 2, 0.1, t.shadow, "×") +
      bf8Slider("animSpeed", "Animation speed", 136, 0.25, 3, 0.25, t.animSpeed, "×") +
      "</div>" +
      '<div style="display:flex; gap:16px; flex-wrap:wrap; margin-top:12px;">' +
      '<label style="display:flex; gap:7px; align-items:center; font-size:13.5px;"><input type="checkbox" ' + (t.anim ? "checked" : "") + ' onchange="bf8ThemeSet(\'anim\', this.checked)"> Animations on (137)</label>' +
      '<label style="display:flex; gap:7px; align-items:center; font-size:13.5px;"><input type="checkbox" ' + (t.sound ? "checked" : "") + ' onchange="bf8ThemeSet(\'sound\', this.checked)"> UI sound effects (138)</label></div>' +
      '<label class="bf8-field" style="margin-top:12px;">Custom CSS (139) — applied live, stored with your theme<textarea class="bf8-textarea" rows="4" id="bf8-css-box" placeholder=".serif-h1 { letter-spacing: 0.01em; }">' + b8Esc(t.css) + '</textarea></label>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn" onclick="bf8ThemeSet(\'css\', document.getElementById(\'bf8-css-box\').value)">Apply custom CSS</button>' +
      '<button class="btn" onclick="bf8ThemeExport()">Export theme (140)</button>' +
      '<label class="btn" style="cursor:pointer;">Import theme (140)<input type="file" accept=".json" style="display:none;" onchange="bf8ThemeImport(this)"></label>' +
      '<button class="btn" onclick="bf8ThemeReset()">Reset to BarForge default</button></div></div>';
  }

  /* ==========================================================================
     GROUPS & PARTNER HUB — 141 announcements · 142 polls · 143 events ·
     144 reminders · 145 file library · 146 shared links · 147 shared resources
     · 148 Q&A · 149 feedback · 150 members ‖ 151 partner goals · 152 partner
     reminders · 153 partner files · 154 partner links · 155 partner resources
     · 156 partner Q&A · 157 partner feedback · 158 challenges · 159 rewards ·
     160 availability. (File-exchange model, like every earlier social layer:
     this static app has no server, so groups trade export files.)
     ========================================================================== */
  function b8GroupStore(scope) { return b8Get("bf8-" + scope, { announcements: [], polls: [], events: [], reminders: [], files: [], links: [], resources: [], qa: [], feedback: [], members: [], goals: [], challenges: [] }); }
  function b8GroupSave(scope, s) { b8Set("bf8-" + scope, s); }
  window.bf8GAdd = function (scope, kind) {
    var inp = document.getElementById("bf8-g-" + scope + "-" + kind); if (!inp || !inp.value.trim()) return;
    var s = b8GroupStore(scope); s[kind] = s[kind] || [];
    s[kind].unshift({ text: inp.value.trim(), ts: Date.now(), done: false, pts: 0 });
    b8GroupSave(scope, s); renderAll();
  };
  window.bf8GDel = function (scope, kind, ts) {
    var s = b8GroupStore(scope); s[kind] = (s[kind] || []).filter(function (x) { return x.ts !== ts; }); b8GroupSave(scope, s); renderAll();
  };
  window.bf8GToggle = function (scope, kind, ts) {
    var s = b8GroupStore(scope); var it = (s[kind] || []).find(function (x) { return x.ts === ts; }); if (it) { it.done = !it.done; b8GroupSave(scope, s); } renderAll();
  };
  window.bf8GPoll = function (scope) {
    var q = document.getElementById("bf8-g-" + scope + "-pollq"), o = document.getElementById("bf8-g-" + scope + "-pollo");
    if (!q || !o || !q.value.trim()) return;
    var s = b8GroupStore(scope); s.polls.unshift({ text: q.value.trim(), options: o.value.split(",").map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { return { t: x, v: 0 }; }), ts: Date.now() });
    b8GroupSave(scope, s); renderAll();
  };
  window.bf8GVote = function (scope, ts, oi) {
    var s = b8GroupStore(scope); var p = s.polls.find(function (x) { return x.ts === ts; }); if (p && p.options[oi]) { p.options[oi].v++; b8GroupSave(scope, s); } renderAll();
  };
  window.bf8GAvail = function (day, slot) {
    var a = b8Get("bf8-availability", {}); a[day] = a[day] || [];
    var i = a[day].indexOf(slot); if (i === -1) a[day].push(slot); else a[day].splice(i, 1);
    b8Set("bf8-availability", a); renderAll();
  };
  window.bf8GExport = function (scope) { b8Download("barforge-" + scope + "-pack.json", JSON.stringify(b8GroupStore(scope), null, 2), "application/json"); };
  window.bf8GImport = function (scope, input) {
    var f = input.files && input.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () { try { var d = JSON.parse(r.result); var s = b8GroupStore(scope); Object.keys(d).forEach(function (k) { if (Array.isArray(d[k])) s[k] = d[k].concat(s[k] || []); }); b8GroupSave(scope, s); renderAll(); } catch (e) {} };
    r.readAsText(f); input.value = "";
  };
  function b8GList(scope, kind, label, num, checkable) {
    var s = b8GroupStore(scope); var items = s[kind] || [];
    return '<div style="margin-top:14px;"><span class="eyebrow">' + label + " (" + num + ')</span>' +
      '<div style="display:flex; gap:6px; margin-top:7px;"><input class="bf8-input" id="bf8-g-' + scope + "-" + kind + '" placeholder="Add…"><button class="btn" onclick="bf8GAdd(\'' + scope + "', '" + kind + '\')">Add</button></div>' +
      (items.length ? items.map(function (it) {
        return '<div class="bf8-check-row">' + (checkable ? '<button class="bf8-check-box' + (it.done ? " done" : "") + '" onclick="bf8GToggle(\'' + scope + "', '" + kind + "', " + it.ts + ')">' + (it.done ? "✓" : "") + "</button>" : "") +
          '<span style="flex:1; font-size:13px;' + (it.done ? " text-decoration:line-through; color:var(--text-muted);" : "") + '">' + b8Esc(it.text) + '</span><span style="font-size:11px; color:var(--text-muted);">' + new Date(it.ts).toLocaleDateString() + '</span><button class="btn btn-sm" onclick="bf8GDel(\'' + scope + "', '" + kind + "', " + it.ts + ')">Remove</button></div>';
      }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:5px;">Nothing yet.</p>') + "</div>";
  }
  function b8GPanel(scope, title, nums) {
    var s = b8GroupStore(scope);
    var polls = (s.polls || []).map(function (p) {
      var total = p.options.reduce(function (a, o) { return a + o.v; }, 0) || 1;
      return '<div class="bf8-note-row"><div style="font-weight:600; font-size:13.5px;">' + b8Esc(p.text) + "</div>" + p.options.map(function (o, oi) {
        return '<div style="display:flex; gap:8px; align-items:center; margin-top:5px;"><button class="btn btn-sm" onclick="bf8GVote(\'' + scope + "', " + p.ts + ", " + oi + ')">' + b8Esc(o.t) + '</button><div class="bf-weak-track" style="flex:1;"><div class="bf-weak-fill ok" style="width:' + Math.round((o.v / total) * 100) + '%;"></div></div><span style="font-size:12px;">' + o.v + "</span></div>";
      }).join("") + "</div>";
    }).join("");
    return '<div class="card"><h3 class="serif-h3">' + title + "</h3>" +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:9px;"><button class="btn btn-sm" onclick="bf8GExport(\'' + scope + '\')">Export pack (file exchange)</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Import pack<input type="file" accept=".json" style="display:none;" onchange="bf8GImport(\'' + scope + '\', this)"></label></div>' +
      b8GList(scope, "announcements", "Announcements", nums[0], false) +
      '<div style="margin-top:14px;"><span class="eyebrow">Polls (' + nums[1] + ')</span><div class="bf8-form-grid"><input class="bf8-input" id="bf8-g-' + scope + '-pollq" placeholder="Poll question"><input class="bf8-input" id="bf8-g-' + scope + '-pollo" placeholder="Options, comma-separated"></div>' +
      '<button class="btn btn-sm" style="margin-top:7px;" onclick="bf8GPoll(\'' + scope + '\')">Create poll</button>' + polls + "</div>" +
      b8GList(scope, "events", "Events", nums[2], false) +
      b8GList(scope, "reminders", "Reminders", nums[3], true) +
      b8GList(scope, "files", "File library — names & notes (files themselves travel with the export pack)", nums[4], false) +
      b8GList(scope, "links", "Shared links — “Title — URL”", nums[5], false) +
      b8GList(scope, "resources", "Shared resources — subject / chapter / book", nums[6], false) +
      b8GList(scope, "qa", "Q&A", nums[7], false) +
      b8GList(scope, "feedback", "Feedback", nums[8], false) +
      (nums[9] ? b8GList(scope, "members", "Member list", nums[9], false) : "") +
      "</div>";
  }
  function bf8RenderGroups() {
    var avail = b8Get("bf8-availability", {});
    var days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], slots = ["Morning", "Afternoon", "Evening"];
    var partnerExtras = b8GList("partner", "goals", "Shared goals", 151, true) + b8GList("partner", "challenges", "Challenges — log one when you finish it for reward points", 158, true);
    var pts = (b8GroupStore("partner").challenges || []).filter(function (c) { return c.done; }).length * 10;
    return b8Head("DEPTH LAB · TOGETHER", "Groups & Partner Hub",
      "Everything a study group or a single partner needs, kept in this browser and exchanged as files — the same honest model as the earlier group tools, because this app has no server.") +
      b8GPanel("group", "Study Group", [141, 142, 143, 144, 145, 146, 147, 148, 149, 150]) +
      b8GPanel("partner", "Study Partner", [0, 0, 0, 152, 153, 154, 155, 156, 157, 0]).replace("Announcements (0)", "Shared workspace").replace("Polls (0)", "Partner polls").replace("Events (0)", "Partner sessions") +
      '<div class="card"><h3 class="serif-h3">Partner extras</h3>' + partnerExtras +
      '<p style="font-size:13.5px; margin-top:10px;">Rewards (159): <strong>' + pts + " points</strong> — 10 per finished challenge.</p>" +
      '<div style="margin-top:12px;"><span class="eyebrow">PARTNER AVAILABILITY (160) — TAP YOUR FREE SLOTS</span>' +
      '<div style="overflow-x:auto;"><table class="amendment-table"><tr><th>Day</th>' + slots.map(function (s) { return "<th>" + s + "</th>"; }).join("") + "</tr>" +
      days.map(function (d) { return "<tr><td><strong>" + d + "</strong></td>" + slots.map(function (s) { var on = (avail[d] || []).indexOf(s) !== -1; return '<td><button class="btn btn-sm' + (on ? " btn-primary" : "") + '" onclick="bf8GAvail(\'' + d + "', '" + s + '\')">' + (on ? "Free" : "—") + "</button></td>"; }).join("") + "</tr>"; }).join("") + "</table></div></div></div>";
  }

  /* ==========================================================================
     RESOURCE COMPENDIUM — 161 table of contents · 162 alphabetical index ·
     163 glossary links · 164 case links · 165 video links · 166 audio links ·
     167 external links · 168 citation links · 169 footnotes · 170 endnotes ·
     171 bibliography · 172 references · 173 further · 174 recommended ·
     175 required · 176 optional reading · 177 reading list · 178 progress ·
     179 reading time · 180 difficulty
     ========================================================================== */
  window.bf8ReadProg = function (ctxKey, sec, val) {
    var all = b8Get("bf8-readprog", {}); all[ctxKey] = all[ctxKey] || {}; all[ctxKey][sec] = parseInt(val, 10) || 0; b8Set("bf8-readprog", all);
    var lbl = document.getElementById("bf8-read-overall"); if (lbl) lbl.textContent = b8ReadOverall(ctxKey) + "% read overall";
  };
  window.bf8ReadDiff = function (ctxKey, val) {
    var all = b8Get("bf8-readdiff", {}); all[ctxKey] = val; b8Set("bf8-readdiff", all);
  };
  function b8ReadOverall(ctxKey) {
    var p = b8Get("bf8-readprog", {})[ctxKey] || {}; var vals = Object.keys(p).map(function (k) { return p[k]; });
    return vals.length ? Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length) : 0;
  }
  function bf8RenderResources() {
    var ctx = b8Ctx(); if (!ctx) return b8Head("RESOURCE COMPENDIUM", "Open a lecture first", "");
    var r = ctx.ch.resources || {};
    var secs = [
      { id: "plain", title: "Plain English", text: r.plainEnglish || "" },
      { id: "rules", title: "Rules + Exceptions", text: r.rulesExceptions || "" },
      { id: "cases", title: "Landmark Cases", text: r.landmarkCases || "" },
      { id: "worked", title: "Worked Applications", text: r.workedApplications || "" },
      { id: "ny", title: "NY Distinction", text: ctx.ch.nyNote || "" }
    ].filter(function (s) { return s.text; });
    var words = secs.reduce(function (n, s) { return n + (s.text.match(/\S+/g) || []).length; }, 0);
    var prog = b8Get("bf8-readprog", {})[ctx.key] || {};
    var diff = b8Get("bf8-readdiff", {})[ctx.key] || "Standard";
    var footnotes = b8Sentences(r.rulesExceptions || "").slice(0, 5);
    var statutes = [];
    var allText = secs.map(function (s) { return s.text; }).join(" ");
    (allText.match(/(\d+\s+U\.S\.C\.\s+§\s*\d+|CPLR\s+§?\s*\d+|FRCP\s+\d+|Rule\s+\d+)/g) || []).forEach(function (m) { if (statutes.indexOf(m) === -1) statutes.push(m); });
    var biblio = [];
    ctx.subj.chapters.forEach(function (c) { if (c.caseBrief && c.caseBrief.title) biblio.push(c.caseBrief.title); else if (c.caseTitle) biblio.push(c.caseTitle); });
    var alpha = [];
    try { alpha = CORE_FLASHCARDS.map(function (c) { return c.q; }).sort(function (a, b) { return a.localeCompare(b); }); } catch (e) {}
    var letters = {}; alpha.forEach(function (t) { var L = t.charAt(0).toUpperCase(); letters[L] = letters[L] || []; letters[L].push(t); });
    var nextChs = ctx.subj.chapters.slice(ctx.chIdx + 1, ctx.chIdx + 4);
    var restChs = ctx.subj.chapters.slice(ctx.chIdx + 4);
    return b8Head("DEPTH LAB · RESOURCES", "Resource Compendium — " + b8Esc(ctx.subj.name) + " Ch. " + ctx.ch.num,
      "This chapter's Resources, organized for study: contents, index, every link type, notes apparatus, and a tracked reading list.") +
      '<div class="card"><span class="eyebrow">TABLE OF CONTENTS (161) · READING TIME ≈ ' + Math.max(1, Math.ceil(words / 200)) + " MIN (179) · DIFFICULTY (180)</span>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:9px;">' + secs.map(function (s) { return '<a class="btn btn-sm" href="#bf8-res-' + s.id + '">' + s.title + "</a>"; }).join("") +
      '<select class="bf8-select" style="width:auto;" onchange="bf8ReadDiff(\'' + ctx.key + '\', this.value)">' + ["Light review", "Standard", "Deep / dense"].map(function (d) { return '<option' + (diff === d ? " selected" : "") + ">" + d + "</option>"; }).join("") + "</select></div>" +
      '<p style="font-size:12.5px; margin-top:8px;" id="bf8-read-overall">' + b8ReadOverall(ctx.key) + "% read overall (178)</p></div>" +
      secs.map(function (s) {
        return '<div class="card" id="bf8-res-' + s.id + '"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">' + b8Esc(s.title.toUpperCase()) + '</span>' +
          '<label style="font-size:12px;">Read <input type="range" min="0" max="100" step="5" value="' + (prog[s.id] || 0) + '" onchange="bf8ReadProg(\'' + ctx.key + "', '" + s.id + '\', this.value)"> ' + (prog[s.id] || 0) + "%</label></div>" +
          '<p style="font-size:14px; line-height:1.75; margin-top:8px; white-space:pre-wrap;">' + b8Esc(s.text) + "</p></div>";
      }).join("") +
      '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">LINKS</span>' +
      '<div style="display:flex; flex-direction:column; gap:6px; margin-top:9px;">' +
      '<button class="btn" onclick="bfGo2(\'glossary\')">Glossary — every term in the plain-English glossary (163)</button>' +
      '<button class="btn" onclick="openSubject(\'' + ctx.sid + '\', ' + ctx.chIdx + ', \'cases\')">This chapter\'s case brief (164)</button>' +
      (ctx.ch.videoId ? '<a class="btn" href="https://www.youtube.com/watch?v=' + ctx.ch.videoId + '" target="_blank" rel="noopener">Lecture video on @OwlOrder ↗ (165)</a>' : '<button class="btn" onclick="openSubject(\'' + ctx.sid + '\', ' + ctx.chIdx + ', \'lectures\')">Lecture — ready-to-record script (165)</button>') +
      (ctx.ch.ownCaseAudioId ? '<a class="btn" href="https://www.youtube.com/watch?v=' + ctx.ch.ownCaseAudioId + '" target="_blank" rel="noopener">Case audio on @OwlOrderCaseFiles ↗ (166)</a>' : "") +
      '<a class="btn" href="https://www.ncbex.org/exams/nextgen" target="_blank" rel="noopener">NCBE — official NextGen scope ↗ (167)</a>' +
      '<a class="btn" href="https://www.nybarexam.org" target="_blank" rel="noopener">New York BOLE ↗ (167)</a>' +
      '<button class="btn" onclick="switchDeskView(\'allcases\')">Citation index — all ' + bfCaseTotals().total + ' assigned cases (168)</button></div>' +
      '<div style="margin-top:12px;"><span class="eyebrow">FOOTNOTES (169) — KEY RULE SENTENCES</span>' + (footnotes.length ? footnotes.map(function (s, i) { return '<p style="font-size:12.5px; line-height:1.6; margin-top:5px;"><sup>' + (i + 1) + "</sup> " + b8Esc(s) + "</p>"; }).join("") : '<p style="font-size:12.5px; color:var(--text-muted);">None.</p>') + "</div>" +
      '<div style="margin-top:12px;"><span class="eyebrow">ENDNOTES (170) — LANDMARK CASES</span><p style="font-size:12.5px; line-height:1.65; margin-top:5px; white-space:pre-wrap;">' + b8Esc(r.landmarkCases || "None recorded.") + "</p></div></div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">BIBLIOGRAPHY (171) · REFERENCES (172)</span>' +
      '<p style="font-size:12.5px; line-height:1.65; margin-top:6px;"><strong>' + b8Esc(ctx.subj.name) + " briefs:</strong> " + b8Esc(biblio.slice(0, 10).join(" · ")) + (biblio.length > 10 ? " · …" : "") + "</p>" +
      '<p style="font-size:12.5px; margin-top:6px;"><strong>Authorities cited in this chapter:</strong> ' + (statutes.length ? b8Esc(statutes.join(" · ")) : "none extracted") + "</p>" +
      '<div style="margin-top:12px;"><span class="eyebrow">READING LIST (177)</span>' +
      '<p style="font-size:13px; margin-top:6px;"><strong>Required (175):</strong> this chapter — all ' + secs.length + ' sections above.</p>' +
      '<p style="font-size:13px; margin-top:4px;"><strong>Recommended (174) / further (173):</strong> ' + (nextChs.length ? nextChs.map(function (c) { return "Ch. " + c.num + " " + b8Esc(c.title.replace(/^Civil Procedure Master – /, "")); }).join(" · ") : "you are at the end of the subject") + "</p>" +
      '<p style="font-size:13px; margin-top:4px;"><strong>Optional (176):</strong> ' + (restChs.length ? restChs.length + " later chapters in " + b8Esc(ctx.subj.name) : "none remaining") + "</p></div></div></div>" +
      '<div class="card" style="margin-top:14px;"><span class="eyebrow">ALPHABETICAL INDEX (162) — FLASHCARD DOCTRINES, TAP FOR THE GLOSSARY</span>' +
      Object.keys(letters).sort().map(function (L) {
        return '<div style="margin-top:10px;"><strong style="font-family:var(--font-serif);">' + L + '</strong><div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:5px;">' + letters[L].map(function (t) { return '<button class="btn btn-sm" onclick="bfGo2(\'glossary\')">' + b8Esc(t.length > 52 ? t.slice(0, 52) + "…" : t) + "</button>"; }).join("") + "</div></div>";
      }).join("") + "</div>";
  }

  /* ==========================================================================
     EXAM SIMULATOR — 181 real-exam interface · 182 exact timing (1.8 min/Q)
     · 183 real breaks · 184 real rules · 185 past-style bank questions ·
     186 real-style scoring · 187 feedback · 188 report · 189 certificate ·
     190 history
     ========================================================================== */
  var B8SIM = null, B8SIM_TIMER = null;
  function b8SimQuestions() {
    var bank = b8Bank().slice();
    for (var i = bank.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = bank[i]; bank[i] = bank[j]; bank[j] = t; }
    return bank.slice(0, 10);
  }
  window.bf8SimStart = function () {
    B8SIM = { stage: "run", qs: b8SimQuestions(), idx: 0, answers: {}, flags: {}, left: 18 * 60, breakLeft: 10 * 60, broke: false };
    clearInterval(B8SIM_TIMER);
    B8SIM_TIMER = setInterval(function () {
      if (!B8SIM) { clearInterval(B8SIM_TIMER); return; }
      if (B8SIM.stage === "run") { B8SIM.left--; if (B8SIM.left <= 0) { window.bf8SimSubmit(); return; } }
      else if (B8SIM.stage === "break") { B8SIM.breakLeft--; if (B8SIM.breakLeft <= 0) { B8SIM.stage = "run"; } }
      else return;
      var el = document.getElementById("bf8-sim-clock");
      var warn = document.getElementById("bf8-sim-warn");
      var bar = document.getElementById("bf8-sim-top");
      if (el) {
        var s = B8SIM.stage === "break" ? B8SIM.breakLeft : B8SIM.left;
        var mm = Math.floor(s / 60), ss = s % 60;
        el.textContent = (mm < 10 ? "0" : "") + mm + ":" + String(ss).padStart(2, "0");
      }
      if (bar && B8SIM.stage === "run") {
        bar.classList.toggle("warn10", B8SIM.left <= 600 && B8SIM.left > 300);
        bar.classList.toggle("warn5", B8SIM.left > 0 && B8SIM.left <= 300);
      }
      if (warn && B8SIM.stage === "run") {
        warn.textContent = B8SIM.left <= 300 ? "5 minutes left" : B8SIM.left <= 600 ? "10 minutes left" : "";
      }
    }, 1000);
    renderAll();
  };
  window.bf8SimPick = function (i) { if (B8SIM) { B8SIM.answers[B8SIM.idx] = i; renderAll(); } };
  window.bf8SimNav = function (i) { if (B8SIM) { B8SIM.idx = i; renderAll(); } };
  window.bf8SimFlag = function () { if (B8SIM) { B8SIM.flags[B8SIM.idx] = !B8SIM.flags[B8SIM.idx]; renderAll(); } };
  window.bf8SimNext = function () {
    if (!B8SIM) return;
    if (B8SIM.idx === 4 && !B8SIM.broke) { B8SIM.stage = "break"; B8SIM.broke = true; renderAll(); return; }
    if (B8SIM.idx < B8SIM.qs.length - 1) { B8SIM.idx++; renderAll(); }
  };
  window.bf8SimEndBreak = function () { if (B8SIM) { B8SIM.stage = "run"; B8SIM.idx = 5; renderAll(); } };
  window.bf8SimSubmit = function () {
    if (!B8SIM) return;
    clearInterval(B8SIM_TIMER);
    var correct = 0;
    B8SIM.qs.forEach(function (q, i) { if (B8SIM.answers[i] !== undefined && q.correctIndices.indexOf(B8SIM.answers[i]) !== -1 && q.correctIndices.length === 1) correct++; else if (B8SIM.answers[i] !== undefined && q.correctIndices.length !== 1 && q.correctIndices.indexOf(B8SIM.answers[i]) !== -1) correct++; });
    B8SIM.stage = "done"; B8SIM.score = correct;
    var hist = b8Get("bf8-simhistory", []); hist.unshift({ ts: Date.now(), score: correct, total: B8SIM.qs.length, pct: Math.round((correct / B8SIM.qs.length) * 100) }); b8Set("bf8-simhistory", hist.slice(0, 20));
    renderAll();
  };
  window.bf8SimReport = function () {
    if (!B8SIM || B8SIM.stage !== "done") return;
    var lines = ["BarForge Exam Simulator — Session Report", "Date: " + new Date().toLocaleString(), "Score: " + B8SIM.score + "/" + B8SIM.qs.length + " (" + Math.round((B8SIM.score / B8SIM.qs.length) * 100) + "%)", ""];
    B8SIM.qs.forEach(function (q, i) { lines.push("Q" + (i + 1) + ": " + (B8SIM.answers[i] !== undefined && q.correctIndices.indexOf(B8SIM.answers[i]) !== -1 ? "CORRECT" : "MISSED") + " — " + String(q.stem).slice(0, 120)); lines.push("   " + String(q.explanation).slice(0, 300)); });
    b8Download("barforge-sim-report.txt", lines.join("\n"));
  };
  window.bf8SimCert = function () {
    if (!B8SIM || B8SIM.stage !== "done") return;
    b8Download("barforge-sim-certificate.txt", "BARFORGE — EXAM SIMULATION CERTIFICATE\n\nThis certifies that the candidate completed a full simulated session\nunder real-exam conditions (1.8 minutes per question, scheduled break,\nexam-style interface) on " + new Date().toLocaleDateString() + ".\n\nScore: " + B8SIM.score + "/" + B8SIM.qs.length + " (" + Math.round((B8SIM.score / B8SIM.qs.length) * 100) + "%)\nTarget exam: NextGen UBE · New York · July 25–26, 2028 (passing score TBA; estimates use the 500–750 scale)");
  };
  function b8SimClock(s) { return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function bf8RenderSim() {
    var head = b8Head("DEPTH LAB · EXAM CONDITIONS", "Exam Simulator — Real-Exam Conditions",
      "A 10-question sitting run like the real thing: plain exam-software shell, exactly 1.8 minutes per question (18:00 total), a scheduled 10-minute break after Question 5, the real rules up front, and a practice estimate on the NextGen 500–750 scale. New York’s passing score is TBA. Questions come from the app's own bank — the closest thing to past-paper practice this static app can honestly offer (185).");
    var hist = b8Get("bf8-simhistory", []);
    var histHtml = '<div class="card"><span class="eyebrow">SIMULATION HISTORY (190)</span>' +
      (hist.length ? hist.map(function (h) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + new Date(h.ts).toLocaleString() + '</span><strong>' + h.score + "/" + h.total + " (" + h.pct + '%)</strong></div>'; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No sittings yet.</p>') + "</div>";
    if (!B8SIM) {
      return head + '<div class="card"><span class="eyebrow">THE RULES (184) — READ BEFORE YOU START</span>' +
        '<ul style="margin-top:8px; padding-left:16px; font-size:13.5px; line-height:1.7; display:flex; flex-direction:column; gap:5px;">' +
        "<li>No notes, no phone, no outside help once the clock starts — exactly as in the secure exam room.</li>" +
        "<li>One question on screen at a time; you may flag and return within the session, as the real software allows.</li>" +
        "<li>The break comes after Question 5. The session clock keeps the real 1.8-minutes-per-question pace.</li>" +
        "<li>The estimate maps your raw percentage onto the NextGen 500–750 scale. New York’s passing score is TBA. The number at the end is a study estimate, not an official score.</li></ul>" +
        '<button class="btn btn-primary" style="margin-top:12px;" onclick="bf8SimStart()">Begin the sitting</button></div>' + histHtml;
    }
    if (B8SIM.stage === "break") {
      return head + '<div class="bf8-sim-shell"><div class="bf8-sim-top"><span>SCHEDULED BREAK (183)</span><span id="bf8-sim-clock">' + b8SimClock(B8SIM.breakLeft) + '</span></div>' +
        '<div class="bf8-sim-body"><h3 style="font-size:19px;">Break — 10 minutes</h3><p style="margin-top:8px; line-height:1.7;">On the real day you leave the testing room area per the proctors\' rules: no study materials, no phone. Stretch, breathe, hydrate.</p>' +
        '<button class="btn btn-primary" style="margin-top:12px;" onclick="bf8SimEndBreak()">End break — Question 6</button></div></div>';
    }
    if (B8SIM.stage === "done") {
      var pct = Math.round((B8SIM.score / B8SIM.qs.length) * 100);
      var scaled = bfScaleFromPercent(pct);
      return head + '<div class="card"><span class="eyebrow">RESULTS — REAL-STYLE SCORING (186)</span>' +
        '<div style="font-family:var(--font-serif); font-size:24px; font-weight:600; margin-top:5px;">' + B8SIM.score + "/" + B8SIM.qs.length + " correct · " + pct + '%</div>' +
        '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:5px;">Scaled estimate: <strong>' + scaled + '</strong> / ' + BF_NEXTGEN.SCALE_MAX + '. ' + bfStudyTargetNote(scaled) + '</p>' +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn" onclick="bf8SimReport()">Download the session report (188)</button>' +
        '<button class="btn" onclick="bf8SimCert()">Download completion certificate (189)</button>' +
        '<button class="btn btn-primary" onclick="bf8SimStart()">Sit it again</button></div></div>' +
        '<div class="card"><span class="eyebrow">QUESTION-BY-QUESTION FEEDBACK (187)</span>' +
        B8SIM.qs.map(function (q, i) {
          var ok = B8SIM.answers[i] !== undefined && q.correctIndices.indexOf(B8SIM.answers[i]) !== -1;
          return '<div class="bf8-check-row"><span style="flex:1; font-size:13px; line-height:1.6;"><strong>Q' + (i + 1) + " " + (ok ? "✓" : "✗") + "</strong> " + b8Esc(String(q.stem).slice(0, 130)) + '…<br><span style="color:var(--text-secondary);">' + b8Esc(String(q.explanation).slice(0, 240)) + "…</span></span></div>";
        }).join("") + "</div>" + histHtml;
    }
    var q = B8SIM.qs[B8SIM.idx];
    return head + '<div class="bf8-sim-shell"><div class="bf8-sim-top bf-session-clock" id="bf8-sim-top"><span>NextGen UBE — Simulated Session · Question ' + (B8SIM.idx + 1) + " of " + B8SIM.qs.length + '</span><span>Time left · whole test <strong id="bf8-sim-clock">' + b8SimClock(B8SIM.left) + '</strong> <span id="bf8-sim-warn" aria-live="assertive"></span></span></div>' +
      '<div class="bf8-sim-body">' + (q.excerpt ? '<p style="font-size:13.5px; line-height:1.65; background:#f0ead8; padding:10px; margin-bottom:10px;">' + b8Esc(q.excerpt) + "</p>" : "") +
      '<p style="font-size:15.5px; line-height:1.7;">' + b8Esc(q.stem) + "</p>" +
      q.options.map(function (o, i) {
        var picked = B8SIM.answers[B8SIM.idx] === i;
        return '<div class="option-row' + (picked ? " selected" : "") + '" style="background:#fff;" onclick="bf8SimPick(' + i + ')"><strong>' + "ABCDEFGH"[i] + '.</strong><span>' + b8Esc(o) + "</span></div>";
      }).join("") +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;"><button class="btn" onclick="bf8SimFlag()">' + (B8SIM.flags[B8SIM.idx] ? "⚑ Flagged" : "Flag for review") + "</button>" +
      (B8SIM.idx > 0 ? '<button class="btn" onclick="bf8SimNav(' + (B8SIM.idx - 1) + ')">Previous</button>' : "") +
      (B8SIM.idx < B8SIM.qs.length - 1 ? '<button class="btn btn-primary" onclick="bf8SimNext()">Next</button>' : '<button class="btn btn-primary" onclick="bf8SimSubmit()">Submit session</button>') + "</div>" +
      '<div class="bf8-sim-nav">' + B8SIM.qs.map(function (_, i) {
        return '<button class="' + (B8SIM.answers[i] !== undefined ? "answered" : "") + (B8SIM.flags[i] ? " flagged" : "") + (i === B8SIM.idx ? " cur" : "") + '" onclick="bf8SimNav(' + i + ')">' + (i + 1) + "</button>";
      }).join("") + "</div></div></div>";
  }

  /* ==========================================================================
     EXAM DAY WIDGETS — 191 countdown · 192 notification · 193 sharing ·
     194 checklist · 195 tips · 196 weather · 197 travel · 198 packing ·
     199 schedule · 200 rules
     ========================================================================== */
  window.bf8WidgetToggle = function (id) {
    var all = b8Get("bf8-widget-check", {}); all[id] = !all[id]; b8Set("bf8-widget-check", all); renderAll();
  };
  window.bf8NotifySet = function (field, val) {
    var n = b8Get("bf8-notify", { on: true, days: 30 }); n[field] = field === "days" ? parseInt(val, 10) || 30 : !!val; b8Set("bf8-notify", n); renderAll();
  };
  window.bf8CountdownShare = function () {
    var txt = "BarForge countdown: " + b8DaysToExam() + " days to the NextGen UBE in New York — July 25–26, 2028. Score scale: 500–750. New York passing score: TBA.";
    b8Download("barforge-countdown.txt", txt);
    try { if (navigator.clipboard) navigator.clipboard.writeText(txt); } catch (e) {}
  };
  window.bf8Weather = function () {
    var inp = document.getElementById("bf8-weather-city"); var out = document.getElementById("bf8-weather-out");
    if (!inp || !out || !inp.value.trim()) return;
    out.textContent = "Looking up…";
    fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + encodeURIComponent(inp.value.trim()))
      .then(function (r) { return r.json(); })
      .then(function (g) {
        var place = g && g.results && g.results[0]; if (!place) { out.textContent = "City not found."; return null; }
        return fetch("https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude + "&longitude=" + place.longitude + "&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto")
          .then(function (r) { return r.json(); })
          .then(function (w) {
            if (!w || !w.current) { out.textContent = "Weather service returned nothing."; return; }
            out.innerHTML = "<strong>" + b8Esc(place.name) + "</strong> — now " + w.current.temperature_2m + "°C, wind " + w.current.wind_speed_10m + " km/h. Next days: highs " + (w.daily.temperature_2m_max || []).join("° / ") + "°C. <br><span style='color:var(--text-muted);'>Live from Open-Meteo. A forecast for July 25, 2028 cannot exist until about 16 days before the exam — check again then.</span>";
          });
      })
      .catch(function () { out.textContent = "Weather lookup failed (network). Try again later."; });
  };
  window.bf8Travel = function () {
    var d = parseFloat((document.getElementById("bf8-trav-dist") || {}).value) || 0;
    var s = parseFloat((document.getElementById("bf8-trav-speed") || {}).value) || 30;
    var buf = parseInt((document.getElementById("bf8-trav-buf") || {}).value, 10) || 45;
    var mins = Math.round((d / Math.max(1, s)) * 60);
    var arrive = new Date(2028, 6, 25, 8, 0); var leave = new Date(arrive.getTime() - (mins + buf) * 60000);
    var out = document.getElementById("bf8-trav-out");
    if (out) out.innerHTML = "Drive ≈ <strong>" + mins + " min</strong> · arrive by 8:00 AM · with a " + buf + "-minute buffer, <strong>leave by " + leave.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + "</strong> on July 25, 2028.";
  };
  function bf8CheckList(title, num, items, prefix) {
    var all = b8Get("bf8-widget-check", {});
    return '<div class="card" style="margin-bottom:0;"><span class="eyebrow">' + title + " (" + num + ")</span>" + items.map(function (it, i) {
      var id = prefix + i; var done = !!all[id];
      return '<div class="bf8-check-row"><button class="bf8-check-box' + (done ? " done" : "") + '" onclick="bf8WidgetToggle(\'' + id + '\')">' + (done ? "✓" : "") + '</button><span style="flex:1;' + (done ? " text-decoration:line-through; color:var(--text-muted);" : "") + '">' + it + "</span></div>";
    }).join("") + "</div>";
  }
  function bf8RenderWidgets() {
    var exam = new Date(2028, 6, 25, 8, 0);
    var ms = Math.max(0, exam - new Date());
    var dd = Math.floor(ms / 86400000), hh = Math.floor((ms % 86400000) / 3600000), mm = Math.floor((ms % 3600000) / 60000);
    var notify = b8Get("bf8-notify", { on: true, days: 30 });
    var within = b8DaysToExam() <= notify.days;
    return b8Head("DEPTH LAB · EXAM DAY", "Exam Day Widgets",
      "The whole exam-day board in one place. Every widget works on its own; the weather is live for your test-center city, and the countdown is exact.") +
      (notify.on && within ? '<div class="bf5-reminder-banner"><span><strong>Countdown notification (192):</strong> you are inside your ' + notify.days + '-day alert window — ' + b8DaysToExam() + ' days to Day 1.</span></div>' : "") +
      '<div class="bf8-widget-grid">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">COUNTDOWN WIDGET (191)</span><div style="display:flex; gap:10px; margin-top:10px;" >' +
      [["Days", dd], ["Hours", hh], ["Minutes", mm]].map(function (c) { return '<div class="bf2-cd-cell"><span>' + c[1] + "</span><label>" + c[0] + "</label></div>"; }).join("") + "</div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">To 8:00 AM, Tuesday July 25, 2028 — Day 1 of the NextGen UBE in New York.</p>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;"><button class="btn btn-sm" onclick="bf8CountdownShare()">Share the countdown (193)</button>' +
      '<label style="font-size:12.5px; display:flex; gap:6px; align-items:center;"><input type="checkbox" ' + (notify.on ? "checked" : "") + ' onchange="bf8NotifySet(\'on\', this.checked)"> Alert me inside <input class="bf8-input" style="width:64px;" type="number" min="1" value="' + notify.days + '" onchange="bf8NotifySet(\'days\', this.value)"> days (192)</label></div></div>' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">WEATHER WIDGET (196)</span>' +
      '<div style="display:flex; gap:6px; margin-top:9px;"><input class="bf8-input" id="bf8-weather-city" placeholder="Test-center city (e.g. Albany)"><button class="btn" onclick="bf8Weather()">Look up</button></div>' +
      '<p style="font-size:13px; margin-top:8px;" id="bf8-weather-out">Current conditions and the next 3 days, live from Open-Meteo.</p></div>' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">TRAVEL WIDGET (197)</span>' +
      '<div class="bf8-form-grid"><label class="bf8-field">Distance (miles)<input class="bf8-input" type="number" id="bf8-trav-dist" value="12"></label>' +
      '<label class="bf8-field">Avg speed (mph)<input class="bf8-input" type="number" id="bf8-trav-speed" value="28"></label>' +
      '<label class="bf8-field">Buffer (minutes)<input class="bf8-input" type="number" id="bf8-trav-buf" value="45"></label></div>' +
      '<button class="btn btn-sm" style="margin-top:9px;" onclick="bf8Travel()">Calculate leave-by time</button><p style="font-size:13px; margin-top:8px;" id="bf8-trav-out"></p></div>' +
      bf8CheckList("EXAM DAY CHECKLIST", 194, ["Admission ticket printed", "Government photo ID checked (name matches BOLE record)", "Test-center address + route saved", "Laptop + charger tested with the exam software", "Earplugs (foam, no wires) packed", "Analog watch (no smartwatch) ready", "Lunch plan set — nothing that needs refrigeration"], "chk") +
      bf8CheckList("PACKING WIDGET", 198, ["Admission ticket", "Photo ID", "Laptop + power cord", "Foam earplugs", "Analog watch", "Clear zip bag for personal items", "Water (clear bottle, if the center allows)"], "pak") +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">TIPS WIDGET (195)</span><ul style="margin-top:8px; padding-left:16px; font-size:13px; line-height:1.7; display:flex; flex-direction:column; gap:5px;">' +
      "<li>Sleep is a study tool: protect the two nights before, not just the last one.</li><li>Arrive for the first call, not the last — seating and laptop checks eat time.</li><li>On a hard question, mark it, bank the easy points, come back with fresh eyes.</li><li>Eat the lunch you have eaten before in practice sittings. Exam day is not a day for experiments.</li></ul></div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">SCHEDULE WIDGET (199) — DAY 1, JULY 25, 2028</span>' +
      [["7:00 AM", "Final call — doors and laptop checks"], ["8:00 AM", "Arrive-by target used by the countdown"], ["Morning", "Session 1 (per BOLE's published schedule)"], ["Midday", "Lunch break — leave the floor, eat, reset"], ["Afternoon", "Session 2"], ["Evening", "Light review only. Sleep."]].map(function (r) {
        return '<div class="bf8-check-row"><strong style="min-width:74px; font-size:12.5px;">' + r[0] + '</strong><span style="flex:1; font-size:13px;">' + r[1] + "</span></div>";
      }).join("") + '<p style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">BOLE publishes exact session times closer to the exam — confirm at nybarexam.org.</p></div>' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">RULES WIDGET (200)</span><ul style="margin-top:8px; padding-left:16px; font-size:13px; line-height:1.7; display:flex; flex-direction:column; gap:5px;">' +
      "<li>No phones, smartwatches, or electronic devices in the testing room — powered off and stored as directed.</li><li>Only approved items at your seat; everything else goes to the designated storage area.</li><li>You may not leave the room during the final minutes of a session.</li><li>NextGen scores run from 500 to 750. New York’s passing score is TBA. The NYLE and MPRE are separate requirements.</li></ul>" +
      '<a class="btn btn-sm" style="margin-top:8px;" href="https://www.nybarexam.org" target="_blank" rel="noopener">Official BOLE rules ↗</a></div>' +
      "</div>";
  }

  /* ==========================================================================
     NAVIGATION REGISTRY + RENDER WIRING (wraps last, like every layer)
     ========================================================================== */
  var BF8_VIEWS = { subjects8: 1, lectures8: 1, notes8: 1, questions8: 1, briefs8: 1, cards8: 1, essay8: 1, progress8: 1, theme8: 1, groups8: 1, resources8: 1, examsim8: 1, examwidgets8: 1 };
  window.BF8_VIEWS = BF8_VIEWS;
  window.bfGo8 = function (view) {
    window.bfToggleMore(false);
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  function bf8RenderView(view) {
    if (view === "subjects8") return bf8RenderSubjects();
    if (view === "lectures8") return bf8RenderLectures();
    if (view === "notes8") return bf8RenderNotes();
    if (view === "questions8") return bf8RenderQuestions();
    if (view === "briefs8") return bf8RenderBriefs();
    if (view === "cards8") return bf8RenderCards();
    if (view === "essay8") return bf8RenderEssay();
    if (view === "progress8") return bf8RenderProgress();
    if (view === "theme8") return bf8RenderTheme();
    if (view === "groups8") return bf8RenderGroups();
    if (view === "resources8") return bf8RenderResources();
    if (view === "examsim8") return bf8RenderSim();
    if (view === "examwidgets8") return bf8RenderWidgets();
    return "";
  }
  function bf8UpdateNav() {
    Object.keys(BF8_VIEWS).forEach(function (v) {
      var el = document.getElementById("desk8-" + v);
      if (el) el.classList.toggle("active", STATE.deskView === v);
    });
  }
  var __b8OrigRenderAll = renderAll;
  renderAll = function () {
    __b8OrigRenderAll();
    if (BF8_VIEWS[STATE.deskView]) {
      var main = b8Main();
      if (main) main.innerHTML = bf8RenderView(STATE.deskView);
      if (STATE.deskView === "cards8") setTimeout(bf8DrawInit, 60);
      if (STATE.deskView === "essay8") setTimeout(function () { bf8EssayCounts(); }, 30);
    }
    bf8UpdateNav();
    bf8UpdateBottomNav();
    bf8UpdateCountdown();
    bf8InjectLecturePanel();
  };
  function bf8Init() {
    bf8ApplyTheme();
    bf8UpdateCountdown();
    bf8UpdateBottomNav();
    setInterval(bf8UpdateCountdown, 60000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bf8Init);
  else bf8Init();
})();
