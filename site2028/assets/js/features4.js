/* ============================================================================
   BarForge Deep Focus layer — the fourth improvement wave.
   Loads after features3.js and wraps the same global hooks; it changes no
   existing content, questions, briefs, lectures, videos, or resources.

   PART 1 — HIGHLIGHTER + HIGHLIGHTS NOTEBOOK
   H1. Multi-color text highlighter (yellow, green, pink, blue, orange):
       select any text in the main workspace — Resources, case briefs,
       lecture scripts, notes, any view — and paint it. Highlights persist
       in this browser (localStorage) and are re-applied to the page every
       time the student returns to that lecture.
   H2. Highlights Notebook: every highlight in one place, grouped by
       subject and lecture, with its color, source, and a jump back to the
       lecture it came from. Highlights can be removed or recolored.
   H3. Custom notebooks: the student creates named notebooks (e.g.
       "Hearsay rules"), files chosen highlights into them, renames and
       deletes notebooks, and exports any notebook (or all highlights) as
       a downloadable, printable file.

   PART 2 — THE 20 IMPROVEMENTS
   51. Essay bank with graded samples (top-scoring vs. weak, with grader notes)
   52. Rule statement builder (write from memory, word-for-word compare)
   53. Fact-pattern generator (new practice pattern on any doctrine, on demand)
   54. Elimination trainer (eliminate wrong answers one by one, then commit)
   55. Subject mastery rings (% complete + % correct, per subject)
   56. Study session history (when, how long, what was covered)
   57. Weakest-doctrine deep dive (one tap: Resources + questions + briefs)
   58. Audio speed control (0.75x–2x for Listen mode, recaps, local media)
   59. Distraction-free reading mode (clean single-column reading view)
   60. Print-friendly lectures (clean lecture sheets + Resources printing)
   61. Keyboard shortcuts (navigate and answer from the keyboard)
   62. Flag questions (flag for later review — separate from bookmarks)
   63. Daily goal setter (questions / minutes / lectures targets + tracking)
   64. Mixed-subject switching drills (subjects rotate every question)
   65. Case timeline (landmark cases of each subject, chronological)
   66. Doctrine map (how the chapters and doctrine groups connect)
   67. Strict per-question timer (1.8 minutes per question, auto-advance)
   68. Auto review scheduler (forgetting-curve intervals: 1/3/7/14/30 days)
   69. Completion certificates (downloadable, per finished subject)
   70. Study buddy mode (export your progress file; compare a buddy's)

   Everything new is stored in this browser (localStorage), the same way
   the rest of BarForge keeps progress on this device.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- helpers ---------------- */
  function b4Esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;").replace(/"/g, "&quot;");
  }
  function b4Get(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function b4Set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function b4Main() { return document.getElementById("main-center-container"); }
  function b4Head(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + b4Esc(eyebrow) + '</div>' +
      '<h1 class="serif-h1">' + b4Esc(title) + '</h1>' +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + '</p>' : "") + '</div>';
  }
  function b4Subject(sid) {
    try { return SUBJECTS_DATA.find(function (x) { return x.id === sid; }) || null; } catch (e) { return null; }
  }
  function b4DayKey(ts) {
    var d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function b4FmtDur(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60), h = Math.floor(m / 60);
    if (h) return h + "h " + (m % 60) + "m";
    if (m) return m + " min";
    return s + " sec";
  }
  function b4Download(filename, text, mime) {
    try {
      var blob = new Blob([text], { type: mime || "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 400);
    } catch (e) {}
  }
  function b4SeededSample(pool, n, seed) {
    var arr = pool.slice(); var s = seed || 7;
    for (var i = arr.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; var j = s % (i + 1); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr.slice(0, n);
  }

  /* ---------------- shared answer log (bf3-log + bf4-log merged) ---------------- */
  function b4Log() { return b4Get("bf4-log", []); }
  function b4LogAdd(entry) {
    var log = b4Log(); log.push(entry); if (log.length > 4000) log = log.slice(log.length - 4000);
    b4Set("bf4-log", log);
  }
  function b4AllAnswers() {
    var out = [];
    try { (b4Get("bf3-log", []) || []).forEach(function (e) { if (e && e.ms > 0) out.push(e); }); } catch (e) {}
    b4Log().forEach(function (e) { out.push(e); });
    return out;
  }

  /* ---------------- question pools from the hand-written banks ---------------- */
  function b4Pool(subjectId, uptoChapter, perChapter) {
    var out = [];
    for (var c = 1; c <= uptoChapter; c++) {
      var bank = null;
      try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(subjectId, c, "") : null; } catch (e) {}
      if (bank && bank.length) {
        bank.slice(0, perChapter || 4).forEach(function (q) {
          if (q && q.stem && q.options && q.correctIndices) {
            out.push({ id: q.id + "-f4", tag: subjectId + " ch." + c, subject: subjectId, stem: q.stem, options: q.options, correct: q.correctIndices[0], explanation: q.explanation || "" });
          }
        });
      }
    }
    return out;
  }
  function b4AllSubjectsPool(perChapter) {
    var out = [];
    try {
      SUBJECTS_DATA.forEach(function (s) { out = out.concat(b4Pool(s.id, 3, perChapter || 2)); });
    } catch (e) {}
    return out;
  }

  /* ==========================================================================
     PART 1 — HIGHLIGHTER
     ========================================================================== */
  var BF4_COLORS = {
    yellow: { label: "Yellow", bg: "rgba(250, 204, 21, 0.45)", dot: "#eab308" },
    green:  { label: "Green",  bg: "rgba(74, 222, 128, 0.45)", dot: "#22c55e" },
    pink:   { label: "Pink",   bg: "rgba(244, 114, 182, 0.42)", dot: "#ec4899" },
    blue:   { label: "Blue",   bg: "rgba(96, 165, 250, 0.45)",  dot: "#3b82f6" },
    orange: { label: "Orange", bg: "rgba(251, 146, 60, 0.50)",  dot: "#f97316" }
  };
  var BF4_COLOR_KEYS = Object.keys(BF4_COLORS);

  function b4Highlights() { return b4Get("bf4-highlights", []); }
  function b4SaveHighlights(list) { b4Set("bf4-highlights", list); b4UpdateHlBadge(); }
  function b4Notebooks() { return b4Get("bf4-notebooks", []); }
  function b4SaveNotebooks(list) { b4Set("bf4-notebooks", list); }
  function b4UpdateHlBadge() {
    var el = document.getElementById("bf4-hl-count-badge");
    if (el) el.textContent = String(b4Highlights().length);
  }

  /* Where is the student right now? Builds the source label + the way back. */
  function b4Context() {
    var view = STATE.deskView;
    if (view === "subject") {
      var subj = getCurrentSubject(), ch = getCurrentChapter();
      return {
        ctxKey: "subj:" + subj.id + ":" + STATE.currentChapterIndex + ":" + STATE.workspaceTab,
        subjectId: subj.id, subjectName: subj.name,
        chapterNum: ch.num, chapterTitle: ch.title, tab: STATE.workspaceTab,
        label: subj.name + " · Ch. " + ch.num + " — " + ch.title + " (" + STATE.workspaceTab + ")",
        nav: { t: "s", sid: subj.id, idx: STATE.currentChapterIndex, tab: STATE.workspaceTab }
      };
    }
    var label = view;
    var go = "switchDeskView";
    if (window.BF4_VIEWS && BF4_VIEWS[view]) go = "bfGo4";
    else if (["plan", "weak", "missed", "nylaw", "offline"].indexOf(view) !== -1) go = "bfGo";
    else if (["essays", "spot", "rulecards", "quiz", "rapid", "hardest", "nypractice", "traps", "mpt", "glossary", "sync"].indexOf(view) !== -1) go = "bfGo2";
    else if (["irac", "compare", "flowcharts", "hearsay", "mnemonics", "weekly", "qlab", "checklists", "recaps", "diagrams", "predictor", "exceptions", "bluebook", "mixed", "examday", "journal", "transcripts", "calendar"].indexOf(view) !== -1) go = "bfGo3";
    return {
      ctxKey: "view:" + view, subjectId: null, subjectName: "BarForge",
      chapterNum: null, chapterTitle: label, tab: null,
      label: "BarForge · " + label,
      nav: { t: "v", view: view, go: go }
    };
  }
  window.bf4OpenSource = function (hid) {
    var h = b4Highlights().find(function (x) { return x.id === hid; });
    if (!h || !h.nav) return;
    if (h.nav.t === "s") { openSubject(h.nav.sid, h.nav.idx, h.nav.tab || "resources"); }
    else if (h.nav.go === "bfGo") bfGo(h.nav.view);
    else if (h.nav.go === "bfGo2") bfGo2(h.nav.view);
    else if (h.nav.go === "bfGo3") bfGo3(h.nav.view);
    else if (h.nav.go === "bfGo4") bfGo4(h.nav.view);
    else switchDeskView(h.nav.view);
  };

  /* Text-node map of the main container: cumulative offsets for anchoring. */
  function b4TextMap(container) {
    var nodes = [], total = 0;
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode;
        if (p && (p.nodeName === "SCRIPT" || p.nodeName === "STYLE")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) { nodes.push({ node: n, start: total }); total += n.nodeValue.length; }
    return { nodes: nodes, text: container.textContent || "", total: total };
  }
  function b4OffsetToPoint(map, offset) {
    for (var i = 0; i < map.nodes.length; i++) {
      var e = map.nodes[i];
      if (offset <= e.start + e.node.nodeValue.length) return { node: e.node, off: Math.max(0, offset - e.start) };
    }
    var last = map.nodes[map.nodes.length - 1];
    return last ? { node: last.node, off: last.node.nodeValue.length } : null;
  }
  /* Wrap the part of every text node covered by `range` in a <mark>. */
  function b4WrapRange(range, hid, color) {
    var root = range.commonAncestorContainer;
    if (root.nodeType === 3) root = root.parentNode;
    if (!root) return false;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var targets = [], n;
    while ((n = walker.nextNode())) {
      var hit = false;
      try { hit = range.intersectsNode(n); } catch (e) { hit = false; }
      if (hit) targets.push(n);
    }
    var wrapped = false;
    targets.forEach(function (node) {
      var start = node === range.startContainer ? range.startOffset : 0;
      var end = node === range.endContainer ? range.endOffset : node.nodeValue.length;
      if (end <= start) return;
      var target = node;
      if (start > 0) target = node.splitText(start);
      if (end - start < target.nodeValue.length) target.splitText(end - start);
      var mark = document.createElement("mark");
      mark.className = "bf4-hl bf4-hl-" + color;
      mark.setAttribute("data-hl-id", hid);
      mark.title = "Highlight — click to recolor, file, or remove";
      target.parentNode.insertBefore(mark, target);
      mark.appendChild(target);
      wrapped = true;
    });
    return wrapped;
  }
  function b4UnwrapHl(hid) {
    document.querySelectorAll('mark.bf4-hl[data-hl-id="' + hid + '"]').forEach(function (m) {
      var parent = m.parentNode;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
      if (parent.normalize) parent.normalize();
    });
  }

  /* Re-apply saved highlights for the page currently on screen. */
  function b4Rehydrate() {
    var container = b4Main();
    if (!container) return;
    var ctx = null;
    try { ctx = b4Context(); } catch (e) { return; }
    var mine = b4Highlights().filter(function (h) { return h.ctxKey === ctx.ctxKey; });
    if (!mine.length) return;
    mine.forEach(function (h) {
      if (container.querySelector('mark.bf4-hl[data-hl-id="' + h.id + '"]')) return;
      var map = b4TextMap(container);
      var text = h.text;
      if (!text || text.length < 2) return;
      var idxs = [], pos = map.text.indexOf(text);
      while (pos !== -1 && idxs.length < 40) { idxs.push(pos); pos = map.text.indexOf(text, pos + 1); }
      if (!idxs.length) return;
      var best = idxs[0], bestScore = -1;
      idxs.forEach(function (ix) {
        var score = 0;
        if (h.before) { var b = map.text.slice(Math.max(0, ix - h.before.length), ix); if (b === h.before) score += 3; else if (h.before.slice(-12) && b.slice(-12) === h.before.slice(-12)) score += 1; }
        if (h.after) { var a = map.text.slice(ix + text.length, ix + text.length + h.after.length); if (a === h.after) score += 3; else if (h.after.slice(0, 12) && a.slice(0, 12) === h.after.slice(0, 12)) score += 1; }
        if (score > bestScore) { bestScore = score; best = ix; }
      });
      var p1 = b4OffsetToPoint(map, best), p2 = b4OffsetToPoint(map, best + text.length);
      if (!p1 || !p2) return;
      try {
        var range = document.createRange();
        range.setStart(p1.node, p1.off);
        range.setEnd(p2.node, p2.off);
        b4WrapRange(range, h.id, h.color);
      } catch (e) {}
    });
  }

  /* ---- floating selection toolbar + mark popover ---- */
  var BF4_PENDING_RANGE = null;
  var BF4_POP_HID = null;
  function b4EnsureHlDom() {
    if (document.getElementById("bf4-hl-toolbar")) return;
    var tb = document.createElement("div");
    tb.id = "bf4-hl-toolbar";
    tb.className = "bf4-hl-toolbar";
    tb.style.display = "none";
    tb.innerHTML = '<span class="bf4-hl-tb-label">Highlight</span>' +
      BF4_COLOR_KEYS.map(function (c) {
        return '<button type="button" class="bf4-dot" data-color="' + c + '" title="Highlight ' + BF4_COLORS[c].label + '" aria-label="Highlight ' + BF4_COLORS[c].label + '" style="background:' + BF4_COLORS[c].dot + ';" onmousedown="event.preventDefault();" onclick="bf4ApplyHighlight(\'' + c + '\')"></button>';
      }).join("") +
      '<button type="button" class="bf4-hl-tb-close" onclick="bf4HideHlToolbar()" aria-label="Dismiss">×</button>';
    document.body.appendChild(tb);
    var pop = document.createElement("div");
    pop.id = "bf4-hl-pop";
    pop.className = "bf4-hl-pop";
    pop.style.display = "none";
    document.body.appendChild(pop);
  }
  function b4ShowHlToolbar(range) {
    b4EnsureHlDom();
    var tb = document.getElementById("bf4-hl-toolbar");
    var rect = range.getBoundingClientRect();
    tb.style.display = "flex";
    var w = tb.offsetWidth || 300;
    var left = Math.max(8, Math.min(window.innerWidth - w - 8, rect.left + rect.width / 2 - w / 2));
    var top = rect.top - 52;
    if (top < 8) top = rect.bottom + 10;
    tb.style.left = left + "px";
    tb.style.top = top + "px";
  }
  window.bf4HideHlToolbar = function () {
    var tb = document.getElementById("bf4-hl-toolbar");
    if (tb) tb.style.display = "none";
    BF4_PENDING_RANGE = null;
  };
  function b4HideHlPop() {
    var pop = document.getElementById("bf4-hl-pop");
    if (pop) pop.style.display = "none";
    BF4_POP_HID = null;
  }
  function b4SelectionCheck() {
    var sel = window.getSelection ? window.getSelection() : null;
    var container = b4Main();
    if (!sel || sel.isCollapsed || !container) { bf4HideHlToolbar(); return; }
    var text = sel.toString().replace(/\s+/g, " ").trim();
    if (text.length < 2) { bf4HideHlToolbar(); return; }
    var range = sel.getRangeAt(0);
    if (!container.contains(range.commonAncestorContainer)) { bf4HideHlToolbar(); return; }
    BF4_PENDING_RANGE = range.cloneRange();
    b4ShowHlToolbar(range);
  }
  window.bf4ApplyHighlight = function (color) {
    var range = BF4_PENDING_RANGE;
    if (!range) return;
    var container = b4Main();
    var rawText = range.toString();
    var text = rawText.replace(/\s+/g, " ").trim();
    if (text.length < 2) { bf4HideHlToolbar(); return; }
    var ctx = b4Context();
    /* anchors: text before/after inside the container, for rehydration */
    var before = "", after = "";
    try {
      var map = b4TextMap(container);
      var pre = document.createRange();
      pre.setStart(container, 0); pre.setEnd(range.startContainer, range.startOffset);
      var startOff = pre.toString().length;
      var full = map.text;
      before = full.slice(Math.max(0, startOff - 40), startOff);
      after = full.slice(startOff + rawText.length, startOff + rawText.length + 40);
    } catch (e) {}
    var hid = "hl-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36);
    var rec = {
      id: hid, text: text, color: color, ts: Date.now(),
      ctxKey: ctx.ctxKey, label: ctx.label, subjectId: ctx.subjectId, subjectName: ctx.subjectName,
      chapterNum: ctx.chapterNum, chapterTitle: ctx.chapterTitle, tab: ctx.tab,
      nav: ctx.nav, before: before, after: after, nbs: []
    };
    var wrapped = false;
    try { wrapped = b4WrapRange(range, hid, color); } catch (e) {}
    if (wrapped) {
      var list = b4Highlights(); list.push(rec); b4SaveHighlights(list);
    }
    try { window.getSelection().removeAllRanges(); } catch (e) {}
    bf4HideHlToolbar();
  };
  /* click on an existing highlight → popover (recolor / file / remove) */
  function b4MarkClick(e) {
    var mark = e.target && e.target.closest ? e.target.closest("mark.bf4-hl") : null;
    var pop = document.getElementById("bf4-hl-pop");
    if (!mark) { if (pop && !pop.contains(e.target)) b4HideHlPop(); return; }
    b4EnsureHlDom();
    pop = document.getElementById("bf4-hl-pop");
    var hid = mark.getAttribute("data-hl-id");
    BF4_POP_HID = hid;
    var nbs = b4Notebooks();
    pop.innerHTML = '<div class="bf4-hl-pop-title">Highlight</div>' +
      '<div class="bf4-hl-pop-row">' + BF4_COLOR_KEYS.map(function (c) {
        return '<button type="button" class="bf4-dot" title="Recolor ' + BF4_COLORS[c].label + '" style="background:' + BF4_COLORS[c].dot + ';" onclick="bf4RecolorHl(\'' + c + '\')"></button>';
      }).join("") + "</div>" +
      (nbs.length ? '<div class="bf4-hl-pop-row"><select id="bf4-pop-nb" class="bf4-select">' + nbs.map(function (nb) { return '<option value="' + nb.id + '">' + b4Esc(nb.name) + "</option>"; }).join("") + '</select><button type="button" class="btn btn-sm" onclick="bf4PopAddToNb()">Add to notebook</button></div>' : "") +
      '<div class="bf4-hl-pop-row"><button type="button" class="btn btn-sm" onclick="bfGo4(\'notebook\')">Open Highlights Notebook</button>' +
      '<button type="button" class="btn btn-sm" onclick="bf4RemoveHl()">Remove highlight</button></div>';
    pop.style.display = "block";
    var rect = mark.getBoundingClientRect();
    var w = pop.offsetWidth || 300;
    pop.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, rect.left)) + "px";
    pop.style.top = Math.min(window.innerHeight - 190, rect.bottom + 8) + "px";
  }
  window.bf4RecolorHl = function (color) {
    if (!BF4_POP_HID) return;
    var list = b4Highlights();
    list.forEach(function (h) { if (h.id === BF4_POP_HID) h.color = color; });
    b4SaveHighlights(list);
    document.querySelectorAll('mark.bf4-hl[data-hl-id="' + BF4_POP_HID + '"]').forEach(function (m) {
      m.className = "bf4-hl bf4-hl-" + color;
    });
    b4HideHlPop();
  };
  window.bf4PopAddToNb = function () {
    var sel = document.getElementById("bf4-pop-nb");
    if (sel && BF4_POP_HID) bf4AddHlToNb(BF4_POP_HID, sel.value);
    b4HideHlPop();
  };
  window.bf4RemoveHl = function () {
    if (BF4_POP_HID) bf4DeleteHighlight(BF4_POP_HID);
    b4HideHlPop();
  };
  function bf4AddHlToNb(hid, nbid) {
    var list = b4Highlights();
    list.forEach(function (h) {
      if (h.id === hid) { h.nbs = h.nbs || []; if (h.nbs.indexOf(nbid) === -1) h.nbs.push(nbid); }
    });
    b4SaveHighlights(list);
  }
  window.bf4AddHlToNb = bf4AddHlToNb;
  function bf4DeleteHighlight(hid) {
    b4SaveHighlights(b4Highlights().filter(function (h) { return h.id !== hid; }));
    b4UnwrapHl(hid);
    if (STATE.deskView === "notebook") { var m = b4Main(); if (m) m.innerHTML = bf4RenderNotebook(); }
  }
  window.bf4DeleteHighlight = bf4DeleteHighlight;
  window.bf4RemoveFromNb = function (hid, nbid) {
    var list = b4Highlights();
    list.forEach(function (h) { if (h.id === hid) h.nbs = (h.nbs || []).filter(function (x) { return x !== nbid; }); });
    b4SaveHighlights(list);
    if (STATE.deskView === "notebook") { var m = b4Main(); if (m) m.innerHTML = bf4RenderNotebook(); }
  };

  /* ==========================================================================
     H2/H3. HIGHLIGHTS NOTEBOOK VIEW
     ========================================================================== */
  function bf4HlCard(h, inNb) {
    var c = BF4_COLORS[h.color] || BF4_COLORS.yellow;
    var nbs = b4Notebooks();
    var filed = (h.nbs || []).map(function (id) {
      var nb = nbs.find(function (x) { return x.id === id; });
      return nb ? nb.name : null;
    }).filter(Boolean);
    var html = '<div class="card" style="padding:14px; margin-bottom:10px;">' +
      '<blockquote class="bf4-hl-quote" style="background:' + c.bg + ';">' + b4Esc(h.text) + "</blockquote>" +
      '<div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-top:8px;">' +
      '<span class="bf4-dot-static" style="background:' + c.dot + ';" title="' + c.label + '"></span>' +
      '<span style="font-size:12px; color:var(--text-muted);">' + c.label + " · " + new Date(h.ts).toLocaleDateString() + "</span>" +
      '<span style="font-size:12.5px; color:var(--text-secondary);">' + b4Esc(h.label) + "</span></div>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;">' +
      '<button class="btn btn-sm btn-primary" onclick="bf4OpenSource(\'' + h.id + '\')">Open the lecture</button>';
    if (inNb) {
      html += '<button class="btn btn-sm" onclick="bf4RemoveFromNb(\'' + h.id + "','" + inNb + '\')">Remove from this notebook</button>';
    } else if (nbs.length) {
      html += '<select id="bf4-nbsel-' + h.id + '" class="bf4-select">' + nbs.map(function (nb) { return '<option value="' + nb.id + '">' + b4Esc(nb.name) + "</option>"; }).join("") + "</select>" +
        '<button class="btn btn-sm" onclick="bf4AddHlToNb(\'' + h.id + '\', document.getElementById(\'bf4-nbsel-' + h.id + '\').value); bfGo4(\'notebook\')">Add to notebook</button>';
    }
    html += '<button class="btn btn-sm" onclick="bf4DeleteHighlight(\'' + h.id + '\')">Remove highlight</button></div>';
    if (filed.length) html += '<div style="font-size:12px; color:var(--text-muted); margin-top:8px;">Filed in: ' + filed.map(b4Esc).join(" · ") + "</div>";
    html += "</div>";
    return html;
  }
  function bf4RenderNotebook() {
    var list = b4Highlights().slice().sort(function (a, b) { return b.ts - a.ts; });
    var nbs = b4Notebooks();
    var html = b4Head("HIGHLIGHTS & NOTEBOOKS", "Highlights Notebook",
      "Every passage you have highlighted, in one place — grouped by subject and lecture, with the color you chose and a way straight back to the lecture. Highlights live in this browser, so they are here when you come back.");
    html += '<div class="card" style="padding:16px; margin-bottom:14px;"><div class="serif-h3">Create your own notebook</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Group highlights your way — for example a notebook called &ldquo;Hearsay rules&rdquo; — then file highlights into it from the list below or by clicking any highlight in a lecture.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><input id="bf4-new-nb-name" class="search-input" style="flex:1; min-width:200px;" placeholder="Notebook name — e.g. Hearsay rules" />' +
      '<button class="btn btn-primary" onclick="bf4CreateNotebook()">Create notebook</button></div></div>';
    html += '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">' +
      '<button class="btn" onclick="bf4ExportHighlights(\'all\')">Export all highlights (print-ready file)</button>' +
      '<span class="pill-badge">' + list.length + " highlight" + (list.length === 1 ? "" : "s") + "</span>" +
      '<span class="pill-badge gold">' + nbs.length + " custom notebook" + (nbs.length === 1 ? "" : "s") + "</span></div>";
    if (!list.length) {
      html += '<div class="card" style="padding:18px;"><p style="font-size:14px; line-height:1.7;">No highlights yet. Open any lecture, select a passage in Resources, a case brief, or a lecture script, and pick a color from the bar that appears — the passage lands here automatically.</p>' +
        '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="openSubject(\'evidence\', 0, \'resources\')">Try it on an Evidence lecture</button> ' +
        '<button class="btn" onclick="bfGo4(\'hlguide\')">How the highlighter works</button></div></div>';
    }
    /* custom notebooks first */
    nbs.forEach(function (nb) {
      var items = list.filter(function (h) { return (h.nbs || []).indexOf(nb.id) !== -1; });
      html += '<div class="card" style="padding:16px; margin-bottom:14px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;">' +
        '<span class="serif-h3">' + b4Esc(nb.name) + '</span><span class="pill-badge">' + items.length + " highlight" + (items.length === 1 ? "" : "s") + "</span></div>" +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;">' +
        '<input id="bf4-rename-' + nb.id + '" class="search-input" style="flex:1; min-width:160px;" value="' + b4Esc(nb.name) + '" aria-label="Rename notebook" />' +
        '<button class="btn btn-sm" onclick="bf4RenameNotebook(\'' + nb.id + '\')">Rename</button>' +
        '<button class="btn btn-sm" onclick="bf4ExportHighlights(\'' + nb.id + '\')">Export (print-ready file)</button>' +
        '<button class="btn btn-sm" onclick="bf4DeleteNotebook(\'' + nb.id + '\')">Delete notebook</button></div>' +
        (items.length ? '<div style="margin-top:12px;">' + items.map(function (h) { return bf4HlCard(h, nb.id); }).join("") + "</div>"
          : '<p style="font-size:13px; color:var(--text-muted); margin-top:10px;">Empty for now — file highlights into it from &ldquo;All highlights&rdquo; below, or click a highlight inside any lecture.</p>') +
        "</div>";
    });
    /* all highlights grouped by subject, then lecture */
    if (list.length) {
      html += '<div class="eyebrow" style="margin:18px 0 10px;">ALL HIGHLIGHTS · BY SUBJECT AND LECTURE</div>';
      var bySubject = {};
      list.forEach(function (h) { (bySubject[h.subjectName || "BarForge"] = bySubject[h.subjectName || "BarForge"] || []).push(h); });
      Object.keys(bySubject).sort().forEach(function (sn) {
        html += '<div class="serif-h3" style="margin:14px 0 8px;">' + b4Esc(sn) + "</div>";
        var byLecture = {};
        bySubject[sn].forEach(function (h) { var k = h.chapterNum ? ("Ch. " + h.chapterNum + " — " + h.chapterTitle) : h.label; (byLecture[k] = byLecture[k] || []).push(h); });
        Object.keys(byLecture).forEach(function (lk) {
          html += '<div style="font-size:12.5px; font-weight:600; color:var(--text-muted); margin:10px 0 6px;">' + b4Esc(lk) + "</div>" +
            byLecture[lk].map(function (h) { return bf4HlCard(h, null); }).join("");
        });
      });
    }
    return html;
  }
  window.bf4CreateNotebook = function () {
    var input = document.getElementById("bf4-new-nb-name");
    var name = input ? input.value.trim() : "";
    if (!name) { if (input) input.focus(); return; }
    var nbs = b4Notebooks();
    nbs.push({ id: "nb-" + Date.now().toString(36), name: name, created: Date.now() });
    b4SaveNotebooks(nbs);
    bfGo4("notebook");
  };
  window.bf4RenameNotebook = function (nbid) {
    var input = document.getElementById("bf4-rename-" + nbid);
    var name = input ? input.value.trim() : "";
    if (!name) return;
    var nbs = b4Notebooks();
    nbs.forEach(function (nb) { if (nb.id === nbid) nb.name = name; });
    b4SaveNotebooks(nbs);
    bfGo4("notebook");
  };
  window.bf4DeleteNotebook = function (nbid) {
    b4SaveNotebooks(b4Notebooks().filter(function (nb) { return nb.id !== nbid; }));
    var list = b4Highlights();
    list.forEach(function (h) { h.nbs = (h.nbs || []).filter(function (x) { return x !== nbid; }); });
    b4SaveHighlights(list);
    bfGo4("notebook");
  };
  function bf4NotebookDoc(which) {
    var list = b4Highlights().slice().sort(function (a, b) { return a.ts - b.ts; });
    var title = "All Highlights";
    if (which !== "all") {
      var nb = b4Notebooks().find(function (x) { return x.id === which; });
      if (nb) { title = nb.name; list = list.filter(function (h) { return (h.nbs || []).indexOf(which) !== -1; }); }
    }
    var body = list.map(function (h) {
      var c = BF4_COLORS[h.color] || BF4_COLORS.yellow;
      return '<div style="margin:0 0 14px;"><div style="background:' + c.bg + '; padding:10px 12px; border-radius:4px; font-size:14px; line-height:1.6;">' + b4Esc(h.text) + "</div>" +
        '<div style="font-size:12px; color:#555; margin-top:4px;">' + b4Esc(h.label) + " · " + c.label + " · " + new Date(h.ts).toLocaleDateString() + "</div></div>";
    }).join("");
    return { title: title, html: '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge Highlights — ' + b4Esc(title) + '</title></head>' +
      '<body style="font-family:Georgia,serif; padding:36px; color:#1c1917; line-height:1.55;"><div><strong>BARFORGE · HIGHLIGHTS NOTEBOOK</strong></div>' +
      "<h1>" + b4Esc(title) + "</h1><p>" + list.length + " highlight(s) · exported " + new Date().toLocaleString() + "</p>" + (body || "<p>No highlights in this notebook yet.</p>") + "</body></html>" };
  }
  window.bf4ExportHighlights = function (which) {
    var doc = bf4NotebookDoc(which);
    b4Download("barforge-highlights-" + doc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".html", doc.html);
  };
  /* ---- highlighter guide view ---- */
  function bf4RenderHlGuide() {
    var html = b4Head("HIGHLIGHTS & NOTEBOOKS", "How the highlighter works",
      "Five colors, every readable page in BarForge, saved in this browser.");
    html += '<div class="card" style="padding:18px;">' +
      '<div class="serif-h3">Highlight in three steps</div>' +
      '<ol style="font-size:14px; line-height:1.75; padding-left:20px; margin-top:8px;">' +
      "<li><strong>Select any text</strong> — in Resources, a case brief, a lecture script, your notes, a glossary entry: anywhere in the main workspace.</li>" +
      "<li><strong>Pick a color</strong> from the bar that appears above your selection: " +
      BF4_COLOR_KEYS.map(function (c) { return '<span class="bf4-dot-static" style="background:' + BF4_COLORS[c].dot + ';" title="' + BF4_COLORS[c].label + '"></span> ' + BF4_COLORS[c].label; }).join(" · ") + ".</li>" +
      "<li><strong>Find it later</strong> in the Highlights Notebook, grouped by subject and lecture — or file it into your own notebook, like &ldquo;Hearsay rules&rdquo;.</li></ol>" +
      '<div class="serif-h3" style="margin-top:16px;">Managing highlights</div>' +
      '<ul style="font-size:14px; line-height:1.75; padding-left:20px; margin-top:8px;">' +
      "<li><strong>Click any highlight</strong> in a lecture to recolor it, file it into a notebook, or remove it.</li>" +
      "<li><strong>Notebooks</strong> can be renamed and deleted at any time; deleting a notebook never deletes the highlights themselves.</li>" +
      "<li><strong>Export</strong> the whole collection or a single notebook from the Highlights Notebook — the export is a print-ready file you keep, and it prints cleanly from any browser.</li>" +
      "<li>Highlights are stored in this browser (the same way your case progress is), so use the export if you want a copy elsewhere.</li></ul>" +
      '<div style="margin-top:14px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bfGo4(\'notebook\')">Open the Highlights Notebook</button>' +
      '<button class="btn" onclick="openSubject(\'civpro\', 0, \'resources\')">Open a lecture and try it</button></div></div>';
    return html;
  }

  /* ==========================================================================
     56. STUDY SESSION HISTORY — session tracking
     ========================================================================== */
  function b4SessionArchive(cur) {
    if (!cur || !cur.start) return;
    if ((cur.last - cur.start) < 45000 && !(cur.views || []).length) return;
    var sessions = b4Get("bf4-sessions", []);
    sessions.push(cur);
    if (sessions.length > 80) sessions = sessions.slice(sessions.length - 80);
    b4Set("bf4-sessions", sessions);
  }
  function b4SessionInit() {
    var now = Date.now();
    var cur = b4Get("bf4-session-cur", null);
    if (!cur || !cur.start || now - (cur.last || cur.start) > 30 * 60 * 1000) {
      if (cur) b4SessionArchive(cur);
      cur = { start: now, last: now, views: [] };
      b4Set("bf4-session-cur", cur);
    }
    return cur;
  }
  function b4CurrentViewLabel() {
    var v = STATE.deskView;
    if (v === "subject") {
      try { var s = getCurrentSubject(), c = getCurrentChapter(); return s.name + " Ch. " + c.num + " (" + STATE.workspaceTab + ")"; } catch (e) { return "Subject"; }
    }
    return v;
  }
  function b4RecordNav() {
    var cur = b4SessionInit();
    cur.last = Date.now();
    var label = b4CurrentViewLabel();
    var views = cur.views || (cur.views = []);
    if (!views.length || views[views.length - 1].label !== label) views.push({ label: label, ts: Date.now() });
    if (views.length > 120) cur.views = views.slice(views.length - 120);
    b4Set("bf4-session-cur", cur);
    /* studied-chapter record: powers the review scheduler + goal tracking */
    if (STATE.deskView === "subject") {
      var studied = b4Get("bf4-studied", {});
      var key = STATE.currentSubjectId + ":" + STATE.currentChapterIndex;
      var prev = studied[key] || {};
      studied[key] = { sid: STATE.currentSubjectId, idx: STATE.currentChapterIndex, first: prev.first || Date.now(), last: Date.now(), tab: STATE.workspaceTab };
      b4Set("bf4-studied", studied);
    }
  }
  function bf4RenderSessions() {
    var sessions = b4Get("bf4-sessions", []).slice().reverse();
    var cur = b4Get("bf4-session-cur", null);
    var html = b4Head("DEEP FOCUS · HISTORY", "Study Session History",
      "Every study session on this device: when it happened, how long it lasted, and what it covered. A session ends after 30 minutes away.");
    function sessionCard(s, isCurrent) {
      var covered = (s.views || []).map(function (v) { return v.label; });
      var uniq = [];
      covered.forEach(function (l) { if (uniq.indexOf(l) === -1) uniq.push(l); });
      return '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">' +
        '<span class="serif-h3">' + new Date(s.start).toLocaleString([], { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + "</span>" +
        '<span class="pill-badge' + (isCurrent ? " burgundy" : "") + '">' + (isCurrent ? "In progress · " : "") + b4FmtDur((s.last || s.start) - s.start) + "</span></div>" +
        '<div style="font-size:13px; color:var(--text-secondary); line-height:1.7; margin-top:6px;">Covered: ' + (uniq.length ? uniq.map(b4Esc).join(" · ") : "—") + "</div></div>";
    }
    if (cur && cur.start) html += sessionCard(cur, true);
    if (sessions.length) html += sessions.map(function (s) { return sessionCard(s, false); }).join("");
    else if (!cur) html += '<div class="card" style="padding:16px;">No sessions recorded yet.</div>';
    var days = {};
    b4AllAnswers().forEach(function (e) { days[e.day] = true; });
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Days with recorded answers: ' + Object.keys(days).length + '</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Question-level detail lives in the Question Lab and the Study Calendar; this page tracks whole sessions.</p></div>';
    return html;
  }

  /* ==========================================================================
     SHARED BF4 RUNNER — standard / strict-timer / switching modes.
     Every answer is logged (bf4-log) with subject + time; every question
     can be FLAGGED (62) for the Flagged Questions review — separate from
     the Deep Study bookmarks.
     ========================================================================== */
  var BF4RUN = null;
  var BF4_STRICT_SECONDS = 108; /* 1.8 minutes */
  window.bf4StartSet = function (title, tag, set, mode) {
    BF4RUN = { title: title, tag: tag, set: set, mode: mode || "standard", i: 0, startedAt: Date.now(), answered: false, picked: null, results: [], eliminated: {} };
    bf4RenderRunner();
  };
  function bf4Flags() { return b4Get("bf4-flags", {}); }
  function bf4IsFlagged(qid) { return !!bf4Flags()[qid]; }
  window.bf4ToggleFlag = function () {
    if (!BF4RUN) return;
    var q = BF4RUN.set[BF4RUN.i];
    var flags = bf4Flags();
    if (flags[q.id]) delete flags[q.id];
    else flags[q.id] = { id: q.id, tag: q.tag, subject: q.subject || null, stem: q.stem, options: q.options, correct: q.correct, explanation: q.explanation, ts: Date.now() };
    b4Set("bf4-flags", flags);
    bf4RenderRunnerSoft();
  };
  function bf4RenderRunner() {
    var main = b4Main(); if (!main || !BF4RUN) return;
    var r = BF4RUN;
    clearInterval(window.__bf4Timer);
    if (r.i >= r.set.length) { main.innerHTML = bf4RunnerDone(); window.scrollTo({ top: 0 }); return; }
    var q = r.set[r.i];
    var subjName = q.subject ? (b4Subject(q.subject) ? b4Subject(q.subject).name : q.subject) : "";
    var html = b4Head("DEEP FOCUS · " + r.tag.toUpperCase(), r.title,
      "Question " + (r.i + 1) + " of " + r.set.length + (r.mode === "strict" ? " · Strict timer: 1.8 minutes per question — when it runs out, the question is scored and the next one appears." : r.mode === "switching" ? " · Subjects switch every question, the way the real exam mixes them." : " · Press 1–" + q.options.length + " on the keyboard to answer."));
    html += '<div class="card" style="padding:18px;">';
    html += '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">' +
      '<span style="display:flex; gap:6px; flex-wrap:wrap;"><span class="pill-badge burgundy">' + b4Esc(q.tag || r.tag) + "</span>" +
      (subjName ? '<span class="pill-badge gold">' + b4Esc(subjName) + "</span>" : "") + "</span>" +
      '<span style="font-size:12.5px; color:var(--text-muted);">' + (r.mode === "strict" ? 'Time left: <strong id="bf4-q-timer">1:48</strong>' : 'Time on this question: <strong id="bf4-q-timer">0:00</strong>') + "</span>" +
      '<button class="btn btn-sm" onclick="bf4ToggleFlag()">' + (bf4IsFlagged(q.id) ? "⚑ Flagged" : "⚑ Flag for review") + "</button></div>";
    html += '<p style="font-size:15px; line-height:1.65; margin-top:12px;">' + b4Esc(q.stem) + "</p>";
    html += '<div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">';
    q.options.forEach(function (opt, idx) {
      var style = "";
      if (r.answered) {
        if (idx === q.correct) style = "background:rgba(46,125,50,.16); border-color:#2e7d32;";
        else if (idx === r.picked) style = "background:rgba(183,28,28,.14); border-color:#b71c1c;";
      }
      html += '<button class="btn" style="text-align:left; white-space:normal; line-height:1.5; ' + style + '" ' + (r.answered ? "disabled" : 'onclick="bf4Answer(' + idx + ')"') + ">" +
        "<strong>" + "ABCDEFGH"[idx] + ".</strong> " + b4Esc(opt) + "</button>";
    });
    html += "</div>";
    if (r.answered) {
      html += '<div style="margin-top:14px; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.65;">' +
        (r.timedOut ? "<strong>Time expired — scored as missed.</strong> " : (r.picked === q.correct ? "<strong>Correct.</strong> " : "<strong>Not correct.</strong> ")) + b4Esc(q.explanation) + "</div>" +
        '<div style="margin-top:12px;"><button class="btn btn-sm btn-primary" onclick="bf4NextQ()">' + (r.i + 1 >= r.set.length ? "Finish" : "Next question") + "</button></div>";
    }
    html += "</div>";
    main.innerHTML = html;
    window.__bf4Timer = setInterval(function () {
      var el = document.getElementById("bf4-q-timer");
      if (!el || !BF4RUN) { clearInterval(window.__bf4Timer); return; }
      if (BF4RUN.mode === "strict" && !BF4RUN.answered) {
        var left = BF4_STRICT_SECONDS - Math.floor((Date.now() - BF4RUN.startedAt) / 1000);
        if (left <= 0) { bf4Answer(-1, true); return; }
        el.textContent = Math.floor(left / 60) + ":" + ("0" + (left % 60)).slice(-2);
        el.style.color = left <= 20 ? "var(--status-red)" : "";
      } else {
        var s = Math.floor((Date.now() - BF4RUN.startedAt) / 1000);
        el.textContent = Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
      }
    }, 400);
  }
  function bf4RenderRunnerSoft() {
    var keep = BF4RUN ? BF4RUN.startedAt : Date.now();
    bf4RenderRunner();
    if (BF4RUN) BF4RUN.startedAt = keep;
  }
  window.bf4Answer = function (idx, timedOut) {
    if (!BF4RUN || BF4RUN.answered) return;
    var q = BF4RUN.set[BF4RUN.i];
    BF4RUN.answered = true; BF4RUN.picked = idx; BF4RUN.timedOut = !!timedOut;
    var ms = Date.now() - BF4RUN.startedAt;
    var correct = idx === q.correct;
    BF4RUN.results.push({ id: q.id, correct: correct, ms: ms, subject: q.subject || null, tag: q.tag || BF4RUN.tag, timedOut: !!timedOut });
    b4LogAdd({ ts: Date.now(), day: b4DayKey(Date.now()), qid: q.id, tag: q.tag || BF4RUN.tag, subject: q.subject || null, correct: correct, ms: ms, conf: "sure" });
    bf4RenderRunnerSoft();
  };
  window.bf4NextQ = function () {
    if (!BF4RUN) return;
    BF4RUN.i++; BF4RUN.answered = false; BF4RUN.picked = null; BF4RUN.timedOut = false; BF4RUN.startedAt = Date.now(); BF4RUN.eliminated = {};
    bf4RenderRunner();
  };
  function bf4RunnerDone() {
    var r = BF4RUN;
    var right = r.results.filter(function (x) { return x.correct; }).length;
    var avg = r.results.length ? Math.round(r.results.reduce(function (a, x) { return a + x.ms; }, 0) / r.results.length / 1000) : 0;
    var html = b4Head("DEEP FOCUS · SET COMPLETE", r.title + " — results",
      "Score " + right + " of " + r.results.length + " · average " + avg + " seconds per question" + (r.mode === "strict" ? " (exam pace is 108 seconds)" : "") + ". Flagged questions are waiting in Flagged Questions; your weakest doctrine is recalculated from every answer you record.");
    var bySubj = {};
    r.results.forEach(function (x) { if (x.subject) { bySubj[x.subject] = bySubj[x.subject] || { n: 0, c: 0 }; bySubj[x.subject].n++; if (x.correct) bySubj[x.subject].c++; } });
    var keys = Object.keys(bySubj);
    if (keys.length > 1) {
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">By subject</div>' +
        keys.map(function (k) { var s = bySubj[k]; var nm = b4Subject(k) ? b4Subject(k).name : k; return '<div style="font-size:13.5px; margin-top:6px;">' + b4Esc(nm) + ": <strong>" + s.c + " / " + s.n + "</strong> (" + Math.round(s.c / s.n * 100) + "%)</div>"; }).join("") + "</div>";
    }
    html += '<div class="card" style="padding:16px;"><div style="display:flex; gap:8px; flex-wrap:wrap;">' +
      '<button class="btn btn-primary" onclick="bfGo4(\'deepdive\')">Weakest-Doctrine Deep Dive</button>' +
      '<button class="btn" onclick="bfGo4(\'flags\')">Flagged Questions</button>' +
      '<button class="btn" onclick="bfGo4(\'rings\')">Mastery Rings</button></div></div>';
    return html;
  }

  /* ==========================================================================
     51. ESSAY BANK WITH GRADED SAMPLES — model answers at two score levels
     for the same prompt, with the grader's notes on the gap between them.
     ========================================================================== */
  var BF4_ESSAYS = [
    { subject: "Evidence", title: "The dying man's accusation",
      prompt: "V is shot outside a bar. Ninety seconds later, as an officer applies pressure to the wound, V whispers: 'Rico shot me — we argued about a dice game last week.' V survives, but at Rico's attempted-murder trial V refuses to testify despite a court order. The prosecution offers the officer's testimony about V's statement. Rico objects on hearsay and Confrontation Clause grounds. Discuss admissibility.",
      topScore: "6 / 6 — top-scoring model",
      top: "The statement is hearsay: an out-of-court statement offered to prove that Rico shot V. It therefore needs an exemption or exception, and in a criminal case it must separately survive Crawford.\n\nFRE 803(2) — excited utterance — is the strongest door. A shooting is a startling event; the statement relates to it; and ninety seconds later, while bleeding and being treated, V remained under the stress of excitement the event caused. The 803 family requires no showing of unavailability, so V's refusal is legally irrelevant to this exception — it matters only to the 804 family.\n\nThe dying-declaration route (FRE 804(b)(2)) fails twice. First, nothing shows V believed death was imminent, as the rule requires. Second, even with unavailability (V's refusal after a court order does make him unavailable under 804(a)(2)), the federal dying-declaration exception reaches only homicide prosecutions and civil cases — not an attempted-murder prosecution.\n\nStatement against interest (804(b)(3)) also fails: accusing Rico does not expose V to criminal liability, and under Williamson the statement is parsed declaration by declaration; nothing in it is genuinely self-inculpatory as to V.\n\nConfrontation: even admissible hearsay is barred if it is testimonial and the defendant had no prior chance to cross-examine. Under Davis and Bryant, the primary-purpose test asks whether the statement's purpose was to meet an ongoing emergency or to build a case. V spoke to an officer at an active scene while wounded and the shooter was at large — circumstances indicating an ongoing emergency, so the statement is non-testimonial and Crawford does not bar it. The dice-game remark is also part of the same excited utterance relating to the event.\n\nConclusion: admissible under FRE 803(2); the Confrontation Clause does not exclude it.",
      weakScore: "2 / 6 — weak model",
      weak: "This is hearsay because it was said outside of court. However, it should come in as a dying declaration because V had just been shot and could have died. People who think they are dying do not lie, so the statement is trustworthy. Also, V is unavailable because he refuses to testify, which means exceptions for unavailable witnesses apply. The statement is therefore admissible, and the Confrontation Clause is satisfied because the statement is reliable.",
      grader: ["The weak answer names the right family (804) but never tests 803(2) — the exception that actually decides the problem. Top answers run the doors in order: definition → exemptions → 803 → 804 → 807 → Crawford.",
        "It asserts the dying-declaration exception without its two limits: the declarant's belief in imminent death, and (federally) homicide/civil cases only. Attempted murder is neither.",
        "'Reliability' is not the Confrontation test after Crawford. The weak answer never mentions testimonial purpose, Davis, or the ongoing emergency — where the top answer wins the point.",
        "It treats unavailability as a master key. Unavailability opens only the 804 family; 803 exceptions do not ask about it at all."] },
    { subject: "Criminal Procedure", title: "The traffic stop that kept growing",
      prompt: "An officer lawfully stops a car for a broken tail light. Smelling alcohol, she orders the driver out and, while he stands by the patrol car, sees a pistol grip under the front seat. She seizes the pistol. Without Miranda warnings she asks, 'Whose gun is this?' The driver answers, 'Mine — and the trunk is full of stolen tools.' Discuss the stop, the seizure, and the statement.",
      topScore: "6 / 6 — top-scoring model",
      top: "The stop: a traffic stop is a seizure under the Fourth Amendment, lawful at its inception because the broken tail light supplied at least reasonable suspicion (in fact probable cause) of a traffic violation. Its mission includes ordinary inquiries and safety measures; under Rodriguez it may not be extended beyond that mission without reasonable suspicion or consent.\n\nOrdering the driver out: Pennsylvania v. Mimms permits an officer to order the driver out of a lawfully stopped car as a matter of course — no additional suspicion needed. The order was valid.\n\nThe pistol: plain view. The officer was lawfully positioned outside the car, the pistol grip's incriminating character was immediately apparent in context (a concealed weapon within reach in a car stopped at night), and she had lawful access. Seizure of the pistol was constitutional.\n\nThe statement: Miranda requires warnings before custodial interrogation. A routine traffic stop is ordinarily non-custodial under Berkemer — but this driver had been ordered out, stood by the patrol car, and the officer had just seized a gun from his car; a reasonable person in that position could well feel under arrest-level restraint, and the question was express interrogation designed to elicit an incriminating response. The unwarned answer ('Mine') is presumptively compelled and must be suppressed from the prosecution's case-in-chief, though under Harris it could impeach the driver if he testifies inconsistently, assuming voluntariness.\n\nThe trunk remark is part of the same unwarned statement and is suppressed with it; the tools themselves are physical fruits of a Miranda violation — under Patane, physical fruits of a voluntary but unwarned statement are admissible, so the tools likely come in if the statement was voluntary, while the words stay out.",
      weakScore: "2 / 6 — weak model",
      weak: "The stop was fine because the tail light was broken. The officer could order the driver out because officers can always do that during stops. The gun was in plain view so seizing it was fine. The statement is a problem because Miranda warnings were not given, so both the statement and everything found because of it, including the tools in the trunk, must be suppressed as fruit of the poisonous tree.",
      grader: ["The weak answer reaches several right conclusions with no doctrine attached: no Rodriguez mission limit, no Mimms, no plain-view elements. Graders award points for the elements, not the vibes.",
        "It assumes Miranda custody instead of analyzing it — Berkemer's traffic-stop rule and the facts that push this stop past it are the heart of the question.",
        "It applies 'fruit of the poisonous tree' to a Miranda violation. Patane holds physical fruits of a voluntary unwarned statement admissible; Harris preserves impeachment use. Both distinctions are standard scoring points the weak answer concedes away."] },
    { subject: "Contracts", title: "The 'satisfactory' warehouse",
      prompt: "A developer signs a written contract to buy a warehouse 'if the building passes inspection to Buyer's satisfaction.' The buyer's own inspector honestly reports serious structural defects, and the buyer refuses to close. The seller sues, arguing (1) the satisfaction clause made the buyer's promise illusory, and (2) the buyer acted in bad faith. Analyze.",
      topScore: "6 / 6 — top-scoring model",
      top: "Illusory promise: a satisfaction condition does not make a promise illusory. The buyer's discretion is bounded by the implied duty of good faith: he must actually inspect and honestly judge. Because his freedom is legally constrained, his promise is real consideration, and the contract is enforceable by both sides.\n\nWhich satisfaction standard? Satisfaction conditions split. Where satisfaction concerns personal taste, fancy, or judgment, the standard is subjective — honest dissatisfaction defeats the duty, however unreasonable. Where it concerns commercial quality, operative fitness, or mechanical utility, the standard is objective — would a reasonable person be satisfied? A warehouse's structural soundness is commercial fitness, so the objective standard governs.\n\nApplication: the inspector honestly reported serious structural defects. Under the objective standard, a reasonable buyer would not be satisfied with a structurally defective warehouse, so the condition failed without any breach by the buyer; his duty to close never matured, and the seller's claim fails. Good faith: there is no bad faith on these facts — the judgment came from the buyer's own inspector's honest report, not a pretext to escape a bargain that had turned sour. Had the buyer manufactured dissatisfaction (for example, refusing inspection, or rejecting trivial defects to chase a cheaper property), good faith would treat the condition as satisfied or excuse it, and the seller could recover.\n\nCondition or promise: the clause is an express condition precedent to the buyer's duty to close, not a promise by the buyer — its non-occurrence excuses his performance without making him a breacher, subject always to the good-faith limit above.",
      weakScore: "2 / 6 — weak model",
      weak: "The satisfaction clause does make the promise illusory, because the buyer can just say he is not satisfied and walk away, so there is no contract and the seller loses. Even if there were a contract, the buyer acted in bad faith by refusing to close after signing, so the seller should win damages. Either way the analysis is short because satisfaction clauses are unenforceable.",
      grader: ["The weak answer's first move — 'illusory' — is the classic trap. The good-faith duty constrains the discretion, which is exactly why the promise is not illusory. Top answers say so in the first paragraph.",
        "It never separates the subjective/objective satisfaction standards, which decide the case: structural soundness is commercial fitness, so the objective standard applies.",
        "It contradicts itself (no contract, yet breach damages) and never identifies the clause as a condition precedent whose honest non-occurrence excuses the buyer."] }
  ];
  function bf4RenderEssays() {
    var html = b4Head("DEEP FOCUS · ESSAY SKILL", "Essay Bank — Graded Samples",
      "Model answers to the same prompt at two score levels, with the grader's notes on exactly where the points were won and lost. Read the prompt, write your own answer, then compare against both.");
    BF4_ESSAYS.forEach(function (essay, ei) {
      html += '<div class="card" style="padding:18px; margin-bottom:14px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;"><span class="serif-h3">' + b4Esc(essay.title) + '</span><span class="pill-badge gold">' + b4Esc(essay.subject) + "</span></div>" +
        '<p style="font-size:14px; line-height:1.7; margin-top:8px;">' + b4Esc(essay.prompt) + "</p>" +
        '<div style="margin-top:12px; border:1px solid var(--status-green); border-radius:8px; padding:14px;"><div class="eyebrow" style="color:var(--status-green);">' + b4Esc(essay.topScore) + "</div>" +
        essay.top.split("\n\n").map(function (p) { return '<p style="font-size:13.5px; line-height:1.7; margin-top:8px;">' + b4Esc(p) + "</p>"; }).join("") + "</div>" +
        '<div style="margin-top:12px; border:1px solid var(--status-red); border-radius:8px; padding:14px;"><div class="eyebrow" style="color:var(--status-red);">' + b4Esc(essay.weakScore) + "</div>" +
        essay.weak.split("\n\n").map(function (p) { return '<p style="font-size:13.5px; line-height:1.7; margin-top:8px;">' + b4Esc(p) + "</p>"; }).join("") + "</div>" +
        '<div style="margin-top:12px;"><div class="eyebrow">WHY THE GAP — GRADER NOTES</div><ul style="font-size:13.5px; line-height:1.7; padding-left:18px; margin-top:6px;">' +
        essay.grader.map(function (g) { return "<li>" + b4Esc(g) + "</li>"; }).join("") + "</ul></div></div>";
    });
    return html;
  }

  /* ==========================================================================
     52. RULE STATEMENT BUILDER — write from memory, compare word for word
     ========================================================================== */
  function bf4RuleBank() {
    var out = [];
    try {
      (window.LECTURE_DOCTRINES || []).forEach(function (d) {
        if (d && d.r && d.t) out.push({ title: d.t, subject: d.s, rule: d.r });
      });
    } catch (e) {}
    out.push({ title: "Hearsay — the definition (FRE 801(c))", subject: "evidence", rule: "Hearsay is a statement that the declarant does not make while testifying at the current trial or hearing, and that a party offers in evidence to prove the truth of the matter asserted in the statement." });
    out.push({ title: "Negligence — the four elements", subject: "torts", rule: "Negligence requires duty, breach of duty, causation (actual cause and proximate cause), and damages. The plaintiff must prove each element by a preponderance of the evidence." });
    out.push({ title: "Miranda warnings", subject: "crim", rule: "Before custodial interrogation, a suspect must be warned that he has the right to remain silent, that anything he says can be used against him, that he has the right to an attorney, and that if he cannot afford an attorney one will be appointed for him." });
    return out;
  }
  var BF4_RULE_IDX = 0;
  var BF4_RULE_RESULT = null;
  function bf4RenderRuleBuilder() {
    var bank = bf4RuleBank();
    if (!bank.length) return b4Head("DEEP FOCUS", "Rule Statement Builder", "The rule bank is unavailable.");
    if (BF4_RULE_IDX >= bank.length) BF4_RULE_IDX = 0;
    var item = bank[BF4_RULE_IDX];
    var subjName = b4Subject(item.subject) ? b4Subject(item.subject).name : item.subject;
    var html = b4Head("DEEP FOCUS · RECALL", "Rule Statement Builder",
      "Pick a doctrine, write its rule statement from memory — no peeking — then compare word for word against the correct statement. Words you missed are marked; extra words are struck through.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><label style="font-size:12px; font-weight:600; letter-spacing:.04em; text-transform:uppercase; color:var(--text-secondary);">Doctrine</label>' +
      '<select id="bf4-rule-pick" class="bf4-select" style="display:block; width:100%; margin-top:6px;" onchange="bf4RulePick(this.value)">' +
      bank.map(function (r, i) { return '<option value="' + i + '"' + (i === BF4_RULE_IDX ? " selected" : "") + ">" + b4Esc((b4Subject(r.subject) ? b4Subject(r.subject).name : r.subject) + " — " + r.title) + "</option>"; }).join("") + "</select>" +
      '<div style="font-size:13px; color:var(--text-muted); margin-top:8px;">' + b4Esc(subjName) + " · " + bank.length + " rules in the bank</div></div>";
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Write the rule for: ' + b4Esc(item.title) + "</div>" +
      '<textarea id="bf4-rule-text" class="bf2-textarea" rows="4" placeholder="State the complete rule, with its elements and limits, in your own words — as you would write it on the exam.">' + (BF4_RULE_RESULT ? b4Esc(BF4_RULE_RESULT.mineRaw) : "") + "</textarea>" +
      '<div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bf4RuleCompare()">Compare word for word</button>' +
      '<button class="btn" onclick="bf4RuleReset()">Clear</button></div>';
    if (BF4_RULE_RESULT) {
      var res = BF4_RULE_RESULT;
      html += '<div style="margin-top:14px;"><div class="eyebrow">MATCH: ' + res.pct + "% OF THE RULE'S WORDS</div>" +
        '<div style="font-size:14px; line-height:1.8; margin-top:6px; padding:12px; border:1px solid var(--border-color); border-radius:8px;"><strong>Correct statement</strong> (words you missed are <span class="bf4-missed">underlined</span>):<br>' + res.correctHtml + "</div>" +
        '<div style="font-size:14px; line-height:1.8; margin-top:8px; padding:12px; border:1px solid var(--border-color); border-radius:8px;"><strong>Your version</strong> (words not in the rule are <span class="bf4-extra">struck through</span>):<br>' + res.mineHtml + "</div>" +
        '<p style="font-size:13px; color:var(--text-secondary); margin-top:8px;">' + (res.pct >= 85 ? "Exam-ready recall — the rule is in your hand, not just your head." : res.pct >= 55 ? "The skeleton is there. The underlined words are the elements and limits graders scan for — say the rule aloud once with them in, then try again." : "Too much is missing to score the issue yet. Read the correct statement, close this panel, and rewrite it from memory.") + "</p></div>";
    }
    html += "</div>";
    return html;
  }
  window.bf4RulePick = function (i) { BF4_RULE_IDX = parseInt(i, 10) || 0; BF4_RULE_RESULT = null; var m = b4Main(); if (m) m.innerHTML = bf4RenderRuleBuilder(); };
  window.bf4RuleReset = function () { BF4_RULE_RESULT = null; var m = b4Main(); if (m) m.innerHTML = bf4RenderRuleBuilder(); };
  function bf4Words(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9§\s-]/g, " ").split(/\s+/).filter(Boolean); }
  function bf4Lcs(a, b) {
    var m = a.length, n = b.length;
    var dp = []; for (var i = 0; i <= m; i++) { dp.push(new Array(n + 1).fill(0)); }
    for (var x = 1; x <= m; x++) for (var y = 1; y <= n; y++) dp[x][y] = a[x - 1] === b[y - 1] ? dp[x - 1][y - 1] + 1 : Math.max(dp[x - 1][y], dp[x][y - 1]);
    var matchedA = {}, matchedB = {}, i = m, j = n;
    while (i > 0 && j > 0) {
      if (a[i - 1] === b[j - 1]) { matchedA[i - 1] = true; matchedB[j - 1] = true; i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
    }
    return { matchedA: matchedA, matchedB: matchedB, count: dp[m][n] };
  }
  window.bf4RuleCompare = function () {
    var bank = bf4RuleBank();
    var item = bank[BF4_RULE_IDX];
    var ta = document.getElementById("bf4-rule-text");
    var mineRaw = ta ? ta.value : "";
    var correctWords = bf4Words(item.rule);
    var mineWords = bf4Words(mineRaw);
    var origCorrect = String(item.rule).split(/\s+/);
    var lcs = bf4Lcs(correctWords, mineWords);
    var correctHtml = origCorrect.map(function (w, i) {
      var key = bf4Words(w)[0];
      var matched = key && lcs.matchedA[correctWords.indexOf(key, 0)] !== undefined ? null : null;
      return matched;
    });
    /* rebuild with positional matching instead (duplicate words) */
    var posA = {}, posB = {}, aa = correctWords, bb = mineWords;
    var mm = aa.length, nn = bb.length;
    var dp = []; for (var i2 = 0; i2 <= mm; i2++) { dp.push(new Array(nn + 1).fill(0)); }
    for (var x = 1; x <= mm; x++) for (var y = 1; y <= nn; y++) dp[x][y] = aa[x - 1] === bb[y - 1] ? dp[x - 1][y - 1] + 1 : Math.max(dp[x - 1][y], dp[x][y - 1]);
    var i3 = mm, j3 = nn;
    while (i3 > 0 && j3 > 0) {
      if (aa[i3 - 1] === bb[j3 - 1]) { posA[i3 - 1] = true; posB[j3 - 1] = true; i3--; j3--; }
      else if (dp[i3 - 1][j3] >= dp[i3][j3 - 1]) i3--; else j3--;
    }
    var cHtml = origCorrect.map(function (w, idx) { return posA[idx] ? b4Esc(w) : '<span class="bf4-missed">' + b4Esc(w) + "</span>"; }).join(" ");
    var mineDisplay = mineRaw.trim().split(/\s+/).filter(Boolean);
    var mHtml = mineDisplay.map(function (w, idx) { return posB[idx] ? b4Esc(w) : '<span class="bf4-extra">' + b4Esc(w) + "</span>"; }).join(" ") || "<em>(nothing written)</em>";
    var pct = correctWords.length ? Math.round(dp[mm][nn] / correctWords.length * 100) : 0;
    BF4_RULE_RESULT = { pct: pct, correctHtml: cHtml, mineHtml: mHtml, mineRaw: mineRaw };
    b4LogAdd({ ts: Date.now(), day: b4DayKey(Date.now()), qid: "rulebuilder", tag: "Rule Builder", subject: item.subject, correct: pct >= 70, ms: 0, conf: "sure" });
    var mEl = b4Main(); if (mEl) mEl.innerHTML = bf4RenderRuleBuilder();
  };

  /* ==========================================================================
     53. FACT-PATTERN GENERATOR — new pattern on any doctrine, on demand.
     Built from the same doctrine library as the lecture banks: each entry
     carries fact templates with slots, a correct conclusion, and wrong
     options WITH the reason each fails.
     ========================================================================== */
  var BF4_GEN_NAMES = ["Ms. Alvarez", "Mr. Okafor", "Ms. Lindqvist", "Mr. Delgado", "Ms. Park", "Mr. Novak", "Ms. Haddad", "Mr. Brennan", "Ms. Whitfield", "Mr. Zielinski"];
  var BF4_GEN_COMPANIES = ["Meridian Freight Co.", "Halcyon Foods Inc.", "Northgate Logistics LLC", "Bexley Manufacturing Corp.", "Copperline Retail Group", "Alder & Vine LLP"];
  var BF4_GEN_STATES = ["Ohio", "Texas", "Georgia", "Colorado", "Arizona", "Illinois", "Washington", "North Carolina"];
  var BF4_GEN_AMTS = ["$40,000", "$82,500", "$120,000", "$260,000", "$61,000", "$310,000"];
  var BF4_GEN_IDX = 0;
  var BF4_GEN_CURRENT = null;
  function bf4GenFill(text) {
    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
    return String(text || "")
      .replace(/\{p\}/g, pick(BF4_GEN_NAMES)).replace(/\{d\}/g, pick(BF4_GEN_NAMES))
      .replace(/\{co\}/g, pick(BF4_GEN_COMPANIES))
      .replace(/\{state\}/g, pick(BF4_GEN_STATES))
      .replace(/\{amt\}/g, pick(BF4_GEN_AMTS));
  }
  function bf4GenBuild(idx) {
    var lib = (window.LECTURE_DOCTRINES || []).filter(function (d) { return d.f && d.f.length && d.c && d.w && d.w.length >= 3; });
    if (!lib.length) return null;
    var d = lib[idx % lib.length];
    var stem = bf4GenFill(d.f[Math.floor(Math.random() * d.f.length)]);
    var opts = [{ t: d.c, ok: true, why: d.cx || "" }];
    d.w.slice(0, 3).forEach(function (w) { opts.push({ t: w[0], ok: false, why: w[1] }); });
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
    return { doctrine: d, stem: stem, options: opts, correct: opts.findIndex(function (o) { return o.ok; }), answered: false, picked: null };
  }
  function bf4RenderFactGen() {
    var lib = (window.LECTURE_DOCTRINES || []).filter(function (d) { return d.f && d.f.length && d.c && d.w && d.w.length >= 3; });
    var html = b4Head("DEEP FOCUS · GENERATOR", "Fact-Pattern Generator",
      "A fresh practice fact pattern on the doctrine of your choice, generated on demand — new parties, new facts, same governing rule. Pick a doctrine and generate as many as you need.");
    if (!lib.length) return html + '<div class="card" style="padding:16px;">The doctrine library is unavailable.</div>';
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><label style="font-size:12px; font-weight:600; letter-spacing:.04em; text-transform:uppercase; color:var(--text-secondary);">Doctrine</label>' +
      '<select id="bf4-gen-pick" class="bf4-select" style="display:block; width:100%; margin-top:6px;" onchange="bf4GenPick(this.value)">' +
      lib.map(function (d, i) { return '<option value="' + i + '"' + (i === BF4_GEN_IDX ? " selected" : "") + ">" + b4Esc((b4Subject(d.s) ? b4Subject(d.s).name : d.s) + " — " + d.t) + "</option>"; }).join("") + "</select>" +
      '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf4GenNew()">Generate a new fact pattern</button></div></div>';
    var g = BF4_GEN_CURRENT;
    if (g) {
      html += '<div class="card" style="padding:18px;"><span class="pill-badge burgundy">' + b4Esc(g.doctrine.t) + "</span>" +
        '<p style="font-size:15px; line-height:1.7; margin-top:12px;">' + b4Esc(g.stem) + "</p>" +
        '<div style="display:flex; flex-direction:column; gap:8px; margin-top:12px;">' +
        g.options.map(function (o, idx) {
          var style = "";
          if (g.answered) {
            if (idx === g.correct) style = "background:rgba(46,125,50,.16); border-color:#2e7d32;";
            else if (idx === g.picked) style = "background:rgba(183,28,28,.14); border-color:#b71c1c;";
          }
          return '<button class="btn" style="text-align:left; white-space:normal; line-height:1.5; ' + style + '" ' + (g.answered ? "disabled" : 'onclick="bf4GenAnswer(' + idx + ')"') + "><strong>" + "ABCD"[idx] + ".</strong> " + b4Esc(o.t) + "</button>";
        }).join("") + "</div>";
      if (g.answered) {
        html += '<div style="margin-top:14px; padding:12px; border:1px solid var(--border-color); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.7;">' +
          "<strong>" + (g.picked === g.correct ? "Correct." : "Not correct.") + "</strong> " + b4Esc(g.doctrine.r) +
          '<div style="margin-top:8px;"><strong>Why each other option fails:</strong><ul style="padding-left:18px; margin-top:4px;">' +
          g.options.filter(function (o) { return !o.ok; }).map(function (o) { return "<li>" + b4Esc(o.why) + "</li>"; }).join("") + "</ul></div></div>" +
          '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf4GenNew()">Generate another on this doctrine</button></div>';
      }
      html += "</div>";
    } else {
      html += '<div class="card" style="padding:16px;"><p style="font-size:14px;">Choose a doctrine above and press Generate — the first pattern appears here.</p></div>';
    }
    return html;
  }
  window.bf4GenPick = function (i) { BF4_GEN_IDX = parseInt(i, 10) || 0; BF4_GEN_CURRENT = null; var m = b4Main(); if (m) m.innerHTML = bf4RenderFactGen(); };
  window.bf4GenNew = function () { BF4_GEN_CURRENT = bf4GenBuild(BF4_GEN_IDX); var m = b4Main(); if (m) { m.innerHTML = bf4RenderFactGen(); } };
  window.bf4GenAnswer = function (idx) {
    var g = BF4_GEN_CURRENT; if (!g || g.answered) return;
    g.answered = true; g.picked = idx;
    b4LogAdd({ ts: Date.now(), day: b4DayKey(Date.now()), qid: "factgen-" + Date.now(), tag: "Fact Pattern Generator", subject: g.doctrine.s, correct: idx === g.correct, ms: 0, conf: "sure" });
    var m = b4Main(); if (m) m.innerHTML = bf4RenderFactGen();
  };

  /* ==========================================================================
     54. ELIMINATION TRAINER — cross out wrong answers first, then commit.
     ========================================================================== */
  var BF4_ELIM = null;
  function bf4RenderElimination() {
    var html = b4Head("DEEP FOCUS · EXAM CRAFT", "Elimination Trainer",
      "On the real exam you rarely spot the right answer first — you kill the wrong ones. Cross out every option you can eliminate (with the ✕ button), then commit to what survives. The debrief grades your eliminations as well as your answer.");
    if (!BF4_ELIM) {
      html += '<div class="card" style="padding:16px;"><p style="font-size:14px; line-height:1.65;">Ten questions drawn from the hand-written lecture banks across all subjects.</p>' +
        '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf4ElimStart()">Start elimination training</button></div></div>';
      return html;
    }
    var e = BF4_ELIM;
    if (e.i >= e.set.length) {
      var right = e.results.filter(function (x) { return x.correct; }).length;
      var goodElims = e.results.reduce(function (a, x) { return a + x.goodElims; }, 0);
      var badElims = e.results.reduce(function (a, x) { return a + x.badElims; }, 0);
      html += '<div class="card" style="padding:18px;"><div class="serif-h3">Session complete: ' + right + " / " + e.results.length + " correct</div>" +
        '<p style="font-size:14px; line-height:1.7; margin-top:6px;">Wrong options correctly eliminated: <strong>' + goodElims + "</strong> · times you eliminated the CORRECT answer: <strong>" + badElims + "</strong>" +
        (badElims ? " — that is the expensive habit: never eliminate an option for a reason you cannot state as a rule." : " — clean process. Speed comes from trusting eliminations like these.") + "</p>" +
        '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf4ElimStart()">Run another set</button></div></div>';
      BF4_ELIM = null;
      return html;
    }
    var q = e.set[e.i];
    var elim = e.eliminated;
    html += '<div class="card" style="padding:18px;"><div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;"><span class="pill-badge burgundy">' + b4Esc(q.tag) + '</span><span style="font-size:12.5px; color:var(--text-muted);">Question ' + (e.i + 1) + " of " + e.set.length + " · " + Object.keys(elim).length + " eliminated</span></div>" +
      '<p style="font-size:15px; line-height:1.65; margin-top:12px;">' + b4Esc(q.stem) + "</p>" +
      '<div style="display:flex; flex-direction:column; gap:8px; margin-top:12px;">' +
      q.options.map(function (opt, idx) {
        var isElim = !!elim[idx];
        var style = "";
        if (e.answered) {
          if (idx === q.correct) style = "background:rgba(46,125,50,.16); border-color:#2e7d32;";
          else if (idx === e.picked) style = "background:rgba(183,28,28,.14); border-color:#b71c1c;";
        }
        return '<div style="display:flex; gap:8px; align-items:stretch;">' +
          '<button class="btn" style="flex:1; text-align:left; white-space:normal; line-height:1.5; ' + style + (isElim ? " opacity:.45;" : "") + '" ' + (e.answered ? "disabled" : 'onclick="bf4ElimChoose(' + idx + ')"') + '><span' + (isElim ? ' class="bf4-struck"' : "") + "><strong>" + "ABCDEFGH"[idx] + ".</strong> " + b4Esc(opt) + "</span></button>" +
          (e.answered ? "" : '<button class="btn btn-sm" title="Eliminate this option" onclick="bf4ElimToggle(' + idx + ')">' + (isElim ? "Undo" : "✕") + "</button>") + "</div>";
      }).join("") + "</div>";
    if (e.answered) {
      var good = Object.keys(elim).filter(function (k) { return parseInt(k, 10) !== q.correct; }).length;
      var bad = elim[q.correct] ? 1 : 0;
      html += '<div style="margin-top:14px; padding:12px; border:1px solid var(--border-color); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.65;">' +
        "<strong>" + (e.picked === q.correct ? "Correct." : "Not correct.") + "</strong> Eliminations: " + good + " good" + (bad ? ", and you eliminated the correct answer — reread why it survives" : "") + ".<br>" + b4Esc(q.explanation) + "</div>" +
        '<div style="margin-top:12px;"><button class="btn btn-sm btn-primary" onclick="bf4ElimNext()">' + (e.i + 1 >= e.set.length ? "Finish" : "Next question") + "</button></div>";
    } else {
      html += '<p style="font-size:12.5px; color:var(--text-muted); margin-top:10px;">Tap ✕ to eliminate an option; tap an option itself to commit to it as your answer.</p>';
    }
    html += "</div>";
    return html;
  }
  window.bf4ElimStart = function () {
    var pool = b4AllSubjectsPool(2);
    var set = b4SeededSample(pool, 10, Date.now() % 100000);
    BF4_ELIM = { set: set, i: 0, eliminated: {}, answered: false, picked: null, results: [] };
    var m = b4Main(); if (m) m.innerHTML = bf4RenderElimination();
  };
  window.bf4ElimToggle = function (idx) {
    if (!BF4_ELIM || BF4_ELIM.answered) return;
    if (BF4_ELIM.eliminated[idx]) delete BF4_ELIM.eliminated[idx]; else BF4_ELIM.eliminated[idx] = true;
    var m = b4Main(); if (m) m.innerHTML = bf4RenderElimination();
  };
  window.bf4ElimChoose = function (idx) {
    if (!BF4_ELIM || BF4_ELIM.answered) return;
    var e = BF4_ELIM, q = e.set[e.i];
    e.answered = true; e.picked = idx;
    var good = Object.keys(e.eliminated).filter(function (k) { return parseInt(k, 10) !== q.correct; }).length;
    var bad = e.eliminated[q.correct] ? 1 : 0;
    e.results.push({ correct: idx === q.correct, goodElims: good, badElims: bad });
    b4LogAdd({ ts: Date.now(), day: b4DayKey(Date.now()), qid: q.id, tag: q.tag, subject: q.subject, correct: idx === q.correct, ms: 0, conf: "sure" });
    var m = b4Main(); if (m) m.innerHTML = bf4RenderElimination();
  };
  window.bf4ElimNext = function () {
    if (!BF4_ELIM) return;
    BF4_ELIM.i++; BF4_ELIM.eliminated = {}; BF4_ELIM.answered = false; BF4_ELIM.picked = null;
    var m = b4Main(); if (m) m.innerHTML = bf4RenderElimination();
    window.scrollTo({ top: 0 });
  };

  /* ==========================================================================
     55. SUBJECT MASTERY RINGS — % complete (outer) + % correct (inner)
     ========================================================================== */
  function bf4SubjectStats(sid) {
    var subj = b4Subject(sid);
    var done = 0;
    try { done = Array.from(STATE.completedCases).filter(function (k) { return k.indexOf(sid + ":") === 0; }).length; } catch (e) {}
    var total = subj ? subj.totalAssignedCases : 0;
    var complete = total ? Math.round(done / total * 100) : 0;
    var answers = b4AllAnswers().filter(function (e) { return e.subject === sid; });
    var correct = answers.length ? Math.round(answers.filter(function (e) { return e.correct; }).length / answers.length * 100) : null;
    return { done: done, total: total, complete: complete, correct: correct, answered: answers.length };
  }
  function bf4RingSvg(complete, correct) {
    var circ = 2 * Math.PI * 26, circ2 = 2 * Math.PI * 18;
    return '<svg width="72" height="72" viewBox="0 0 72 72" class="ring-svg" aria-hidden="true">' +
      '<circle cx="36" cy="36" r="26" fill="none" stroke-width="6" class="ring-bg"></circle>' +
      '<circle cx="36" cy="36" r="26" fill="none" stroke-width="6" stroke-linecap="round" class="ring-fg" stroke-dasharray="' + (complete / 100 * circ).toFixed(1) + " " + circ.toFixed(1) + '"></circle>' +
      '<circle cx="36" cy="36" r="18" fill="none" stroke-width="5" class="ring-bg"></circle>' +
      (correct == null ? "" : '<circle cx="36" cy="36" r="18" fill="none" stroke-width="5" stroke-linecap="round" class="bf4-ring-correct" stroke-dasharray="' + (correct / 100 * circ2).toFixed(1) + " " + circ2.toFixed(1) + '"></circle>') +
      "</svg>";
  }
  function bf4RenderRings() {
    var html = b4Head("DEEP FOCUS · MASTERY", "Subject Mastery Rings",
      "One double ring per subject. The OUTER ring is completion — assigned cases finished. The INNER ring is accuracy — percent correct across every recorded answer in that subject (drills, trainers, and Deep Focus sets).");
    html += '<div class="card" style="padding:18px;"><div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:16px;">' +
      SUBJECTS_DATA.map(function (s) {
        var st = bf4SubjectStats(s.id);
        return '<div style="text-align:center;"><div style="position:relative; width:72px; height:72px; margin:0 auto;">' + bf4RingSvg(st.complete, st.correct) +
          '<span style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700;">' + st.complete + "%</span></div>" +
          '<div style="font-size:13px; font-weight:600; margin-top:6px;">' + b4Esc(s.name) + "</div>" +
          '<div style="font-size:11.5px; color:var(--text-muted);">' + st.done + "/" + st.total + " cases · " + (st.correct == null ? "no answers yet" : st.correct + "% correct (" + st.answered + " answered)") + "</div>" +
          '<button class="btn btn-sm" style="margin-top:6px;" onclick="openSubject(\'' + s.id + '\', 0, \'cases\')">Open subject</button></div>';
      }).join("") + "</div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:12px;">A subject is mastered when both rings close: everything finished AND answered correctly. Completion without accuracy is coverage; accuracy without completion is luck on a small sample.</p></div>';
    return html;
  }

  /* ==========================================================================
     57. WEAKEST-DOCTRINE DEEP DIVE
     ========================================================================== */
  function bf4Weakest() {
    var byTag = {};
    b4AllAnswers().forEach(function (e) {
      if (!e.tag) return;
      byTag[e.tag] = byTag[e.tag] || { tag: e.tag, subject: e.subject || null, n: 0, c: 0 };
      byTag[e.tag].n++; if (e.correct) byTag[e.tag].c++;
    });
    var rows = Object.keys(byTag).map(function (k) { var r = byTag[k]; r.acc = r.n ? r.c / r.n : 1; return r; })
      .filter(function (r) { return r.n >= 3; })
      .sort(function (a, b) { return a.acc - b.acc || b.n - a.n; });
    return rows.length ? rows[0] : null;
  }
  function bf4TagToChapter(tag) {
    var m = String(tag || "").match(/^([a-z]+) ch\.(\d+)$/);
    if (m) return { sid: m[1], idx: Math.max(0, parseInt(m[2], 10) - 1) };
    if (/hearsay|evidence/i.test(tag || "")) return { sid: "evidence", idx: 0 };
    if (/criminal|miranda/i.test(tag || "")) return { sid: "crim", idx: 0 };
    return null;
  }
  function bf4RenderDeepDive() {
    var w = bf4Weakest();
    var html = b4Head("DEEP FOCUS · TARGETED", "Weakest-Doctrine Deep Dive",
      "Your single weakest doctrine — measured from every recorded answer on this device — with its Resources, a drill set, and its case briefs in one place.");
    if (!w) {
      html += '<div class="card" style="padding:18px;"><p style="font-size:14px; line-height:1.7;">Not enough data yet: a doctrine needs at least 3 recorded answers before it can be named your weakest. Run this 10-question diagnostic across subjects and your weakest doctrine will be identified from the results.</p>' +
        '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf4StartDiagnostic()">Run the diagnostic set</button></div></div>';
      return html;
    }
    var loc = bf4TagToChapter(w.tag);
    var subjName = w.subject ? (b4Subject(w.subject) ? b4Subject(w.subject).name : w.subject) : (loc ? b4Subject(loc.sid).name : "Mixed");
    var briefs = [];
    try {
      var wantSid = w.subject || (loc ? loc.sid : null);
      briefs = (window.CASE_BRIEFS || []).filter(function (b) { return bf4BriefSubjectId(b.subject) === wantSid; }).slice(0, 5);
    } catch (e) {}
    html += '<div class="card" style="padding:18px; border-color:var(--status-red);"><div class="eyebrow" style="color:var(--status-red);">YOUR WEAKEST DOCTRINE</div>' +
      '<div class="serif-h2" style="margin-top:4px;">' + b4Esc(w.tag) + "</div>" +
      '<p style="font-size:14px; margin-top:6px;">' + b4Esc(subjName) + " · <strong>" + Math.round(w.acc * 100) + "% correct</strong> across " + w.n + " recorded answers. This is where the next hour of study buys the most points.</p>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">' +
      (loc ? '<button class="btn btn-primary" onclick="openSubject(\'' + loc.sid + "', " + loc.idx + ', \'resources\')">Open its Resources</button>' +
        '<button class="btn" onclick="openSubject(\'' + loc.sid + "', " + loc.idx + ', \'lectures\')">Watch the lecture</button>' : "") +
      '<button class="btn" onclick="bf4StartDeepDiveDrill()">Drill this doctrine (10 questions)</button>' +
      (loc ? '<button class="btn" onclick="openSubject(\'' + loc.sid + "', " + loc.idx + ', \'cases\')">Open its case briefs</button>' : "") +
      "</div></div>";
    if (briefs.length) {
      html += '<div class="card" style="padding:16px;"><div class="serif-h3">Briefs to re-read in this subject</div>' +
        briefs.map(function (b) {
          return '<div style="margin-top:10px;"><strong>' + b4Esc(b.name) + '</strong> <span style="color:var(--text-muted); font-size:12.5px;">' + b4Esc(b.cite) + "</span>" +
            '<div style="font-size:13px; line-height:1.6; color:var(--text-secondary);">' + b4Esc(b.rule) + "</div></div>";
        }).join("") + "</div>";
    }
    window.__bf4DeepDive = w;
    return html;
  }
  window.bf4StartDiagnostic = function () {
    var pool = b4AllSubjectsPool(2);
    bf4StartSet("Diagnostic — find your weakest doctrine", "Diagnostic", b4SeededSample(pool, 10, Date.now() % 100000), "standard");
  };
  window.bf4StartDeepDiveDrill = function () {
    var w = window.__bf4DeepDive || bf4Weakest();
    if (!w) { bf4StartDiagnostic(); return; }
    var loc = bf4TagToChapter(w.tag);
    var sid = w.subject || (loc ? loc.sid : "civpro");
    var pool = b4Pool(sid, 6, 3);
    if (!pool.length) pool = b4AllSubjectsPool(2);
    bf4StartSet("Deep dive — " + w.tag, "Deep Dive", b4SeededSample(pool, 10, Date.now() % 100000), "standard");
  };
  function bf4BriefSubjectId(subjectName) {
    var s = String(subjectName || "").toLowerCase();
    if (s.indexOf("civil") !== -1) return "civpro";
    if (s.indexOf("evidence") !== -1 || s === "evidence") return "evidence";
    if (s.indexOf("tort") !== -1) return "torts";
    if (s.indexOf("contract") !== -1) return "contracts";
    if (s.indexOf("crim") !== -1) return "crim";
    if (s.indexOf("business") !== -1 || s === "busassoc") return "busassoc";
    if (s.indexOf("constitutional") !== -1 || s === "conlaw") return "conlaw";
    if (s.indexOf("property") !== -1) return "property";
    if (s.indexOf("family") !== -1) return "family";
    return s;
  }

  /* ==========================================================================
     58. AUDIO SPEED CONTROL — read-aloud speed (Listen mode, chapter
     recaps, brief audio) and playbackRate for local media elements.
     ========================================================================== */
  var BF4_SPEED = parseFloat(b4Get("bf4-speed", 1)) || 1;
  function bf4ApplySpeedToMedia() {
    document.querySelectorAll("audio, video").forEach(function (m) { try { m.playbackRate = BF4_SPEED; } catch (e) {} });
  }
  function bf4InstallSpeedPatch() {
    if (!("speechSynthesis" in window) || window.__bf4SpeedPatched) return;
    window.__bf4SpeedPatched = true;
    var orig = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = function (u) {
      try { if (u) u.rate = (parseFloat(u.rate) || 1) * BF4_SPEED; } catch (e) {}
      return orig(u);
    };
  }
  window.bf4SetSpeed = function (rate) {
    BF4_SPEED = rate;
    b4Set("bf4-speed", rate);
    bf4ApplySpeedToMedia();
    if (STATE.deskView === "speed") { var m = b4Main(); if (m) m.innerHTML = bf4RenderSpeed(); }
    var lbl = document.getElementById("bf4-ctx-speed");
    if (lbl) lbl.textContent = rate + "x";
  };
  function bf4RenderSpeed() {
    var rates = [0.75, 1, 1.25, 1.5, 1.75, 2];
    var html = b4Head("DEEP FOCUS · AUDIO", "Audio Speed Control",
      "Set the speed once and it applies everywhere BarForge reads aloud: Listen mode on the Resources tab, chapter audio recaps, and case-brief read-alouds — plus any audio or video element BarForge itself plays. The setting is remembered in this browser.");
    html += '<div class="card" style="padding:18px;"><div class="serif-h3">Read-aloud speed: ' + BF4_SPEED + 'x</div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">' +
      rates.map(function (r) { return '<button class="btn' + (r === BF4_SPEED ? " btn-primary" : "") + '" onclick="bf4SetSpeed(' + r + ')">' + r + "x</button>"; }).join("") + "</div>" +
      '<p style="font-size:13.5px; line-height:1.7; color:var(--text-secondary); margin-top:12px;">A practical ladder: 1x while a doctrine is new, 1.25x–1.5x for review passes, 2x only for material you could already recite — if you cannot summarize the last minute back, slow down. For the @OwlOrder YouTube lectures themselves, use the speed control in the YouTube player (gear icon), which BarForge cannot set from outside the player.</p>' +
      '<div style="margin-top:10px;"><button class="btn" onclick="openSubject(\'civpro\', 0, \'resources\')">Open a lecture and listen</button></div></div>';
    return html;
  }

  /* ==========================================================================
     59. DISTRACTION-FREE READING MODE
     ========================================================================== */
  window.bf4ReadingOn = function () {
    document.body.classList.add("focus-mode", "bf4-reading");
    var m = b4Main(); if (STATE.deskView === "reading" && m) m.innerHTML = bf4RenderReading();
  };
  window.bf4ReadingOff = function () {
    document.body.classList.remove("focus-mode", "bf4-reading");
    var m = b4Main(); if (STATE.deskView === "reading" && m) m.innerHTML = bf4RenderReading();
  };
  function bf4RenderReading() {
    var on = document.body.classList.contains("bf4-reading");
    var html = b4Head("DEEP FOCUS · READING", "Distraction-Free Reading Mode",
      "A clean reading view for Resources: both sidebars disappear, the text column narrows to a comfortable measure, and the type gets larger. Nothing competes with the doctrine.");
    html += '<div class="card" style="padding:18px;"><div class="serif-h3">Reading mode is ' + (on ? "ON" : "OFF") + "</div>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">' +
      (on ? '<button class="btn btn-primary" onclick="bf4ReadingOff()">Exit reading mode</button>' : '<button class="btn btn-primary" onclick="bf4ReadingOn()">Enter reading mode</button>') +
      "</div>" +
      '<p style="font-size:13.5px; line-height:1.7; color:var(--text-secondary); margin-top:10px;">Pick a lecture below to open its Resources directly in reading mode. The floating &ldquo;Exit Focus Mode&rdquo; button (top right) also leaves reading mode. Your highlights still work while reading — select text as usual.</p></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Open a subject&rsquo;s Resources in reading mode</div><div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">' +
      SUBJECTS_DATA.map(function (s) { return '<button class="btn btn-sm" onclick="bf4ReadingOn(); openSubject(\'' + s.id + '\', 0, \'resources\')">' + b4Esc(s.name) + "</button>"; }).join("") + "</div></div>";
    return html;
  }

  /* ==========================================================================
     60. LECTURE HANDOUTS — print-friendly lectures as downloadable files.
     (The app frame cannot open a print dialog, so every handout is a
     print-ready HTML file the student downloads and prints from their
     browser — clean layout, no sidebars, no navigation.)
     ========================================================================== */
  function bf4RenderPrint() {
    var html = b4Head("DEEP FOCUS · HANDOUTS", "Lecture Handouts",
      "Print-friendly lectures, delivered as files: download any lecture as a clean handout — the lecture script where one exists, the full Resources breakdown, the New York distinction, and the assigned case brief — then open the file in any browser and print it from there. No sidebars, no navigation, nothing extra.");
    html += '<div class="card" style="padding:16px;"><div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:10px;">' +
      SUBJECTS_DATA.map(function (s) {
        return '<div style="border:1px solid var(--border-color); border-radius:8px; padding:12px;"><div style="font-weight:600; font-size:13.5px;">' + b4Esc(s.name) + '</div>' +
          '<div style="font-size:12px; color:var(--text-muted); margin:3px 0 8px;">' + s.totalChapters + ' chapters</div>' +
          '<select id="bf4-print-' + s.id + '" class="bf4-select" style="width:100%;">' + s.chapters.map(function (c, i) { return '<option value="' + i + '">Ch. ' + (c.num || i + 1) + " — " + b4Esc(String(c.title).slice(0, 44)) + "</option>"; }).join("") + "</select>" +
          '<div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;"><button class="btn btn-sm btn-primary" onclick="bf4PrintLecture(\'' + s.id + '\')">Download lecture handout</button>' +
          '<button class="btn btn-sm" onclick="bf4PrintResources(\'' + s.id + '\')">Download Resources handout</button></div></div>';
      }).join("") + "</div></div>";
    return html;
  }
  function bf4ChapterOf(sid) {
    var sel = document.getElementById("bf4-print-" + sid);
    var idx = sel ? parseInt(sel.value, 10) : 0;
    var subj = null;
    for (var i = 0; i < SUBJECTS_DATA.length; i++) { if (SUBJECTS_DATA[i].id === sid) subj = SUBJECTS_DATA[i]; }
    if (!subj) return null;
    return { subj: subj, ch: subj.chapters[idx] || subj.chapters[0] };
  }
  function bf4HandoutDoc(subj, ch, resourcesOnly) {
    var r = ch.resources || {};
    var pre = "<pre style='white-space:pre-wrap; font-family:Georgia,serif; font-size:14px;'>";
    var parts = "";
    if (!resourcesOnly) {
      if (ch.videoTitle) parts += "<p><em>Lecture: " + b4Esc(ch.videoTitle) + "</em></p>";
      if (ch.lectureScript) parts += "<h2>Lecture Script</h2>" + pre + b4Esc(ch.lectureScript) + "</pre>";
    }
    parts += "<h2>Resources — Plain English</h2><p>" + b4Esc(r.plainEnglish || "") + "</p>" +
      "<h2>Resources — Rules + Exceptions</h2>" + pre + b4Esc(r.rulesExceptions || "") + "</pre>" +
      "<h2>Resources — Landmark Cases</h2>" + pre + b4Esc(r.landmarkCases || "") + "</pre>" +
      "<h2>Resources — Worked Applications</h2>" + pre + b4Esc(r.workedApplications || "") + "</pre>" +
      "<h2>New York Distinction</h2><p>" + b4Esc(ch.nyNote || "") + "</p>";
    if (!resourcesOnly && ch.caseBrief && ch.caseBrief.name) {
      parts += "<h2>Assigned Case Brief</h2><p>" + b4Esc(ch.caseBrief.name) + (ch.caseBrief.cite ? " — " + b4Esc(ch.caseBrief.cite) : "") + "</p>";
    }
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge Handout — ' + b4Esc(subj.name) + " Ch. " + ch.num + "</title>" +
      "<style>@page{margin:2cm} body{font-family:Georgia,serif; color:#1c1917; line-height:1.65; padding:12px;} h1{font-size:22px; line-height:1.3;} h2{font-size:16px; margin-top:24px;}</style></head>" +
      '<body><div><strong>BARFORGE · LECTURE HANDOUT</strong></div><h1>' + b4Esc(subj.name) + " — Chapter " + ch.num + ": " + b4Esc(ch.title) + "</h1>" + parts + "</body></html>";
  }
  window.bf4PrintLecture = function (sid) {
    var f = bf4ChapterOf(sid);
    if (f) b4Download("barforge-handout-" + sid + "-ch" + f.ch.num + ".html", bf4HandoutDoc(f.subj, f.ch, false));
  };
  window.bf4PrintCurrent = function () { bfGo4("print"); };
  window.bf4PrintResources = function (sid) {
    var f = bf4ChapterOf(sid);
    if (f) b4Download("barforge-resources-" + sid + "-ch" + f.ch.num + ".html", bf4HandoutDoc(f.subj, f.ch, true));
  };

  /* ==========================================================================
     61. KEYBOARD SHORTCUTS
     ========================================================================== */
  var BF4_SHORTCUTS = [
    ["1 – 6", "Answer the current question (in any Deep Focus set)"],
    ["Enter / →", "Next question, once the current one is answered"],
    ["D", "Go to the Dashboard"],
    ["H", "Open the Highlights Notebook"],
    ["F", "Toggle focus mode (hide both sidebars)"],
    ["L", "Open the Lectures tab of the current subject"],
    ["R", "Open the Resources tab of the current subject"],
    ["T", "Open the Tests tab of the current subject"],
    ["← / →", "Previous / next chapter (subject views, when no question is open)"],
    ["?", "Open this shortcuts page"]
  ];
  function bf4RenderShortcuts() {
    var html = b4Head("DEEP FOCUS · SPEED", "Keyboard Shortcuts",
      "Navigate and answer without the mouse. Shortcuts never fire while you are typing in a box — your notes and essays are safe.");
    html += '<div class="card" style="padding:18px;">' + BF4_SHORTCUTS.map(function (row) {
      return '<div style="display:flex; gap:14px; padding:9px 0; border-bottom:1px solid var(--border-color); align-items:baseline;"><span class="bf4-kbd">' + b4Esc(row[0]) + '</span><span style="font-size:14px;">' + b4Esc(row[1]) + "</span></div>";
    }).join("") + "</div>";
    return html;
  }
  function bf4Keyboard(e) {
    var t = e.target;
    if (!t || t.matches("input, textarea, select") || t.isContentEditable) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (BF4RUN && b4Main() && document.getElementById("bf4-q-timer")) {
      if (/^[1-9]$/.test(k) && !BF4RUN.answered) {
        var idx = parseInt(k, 10) - 1;
        var q = BF4RUN.set[BF4RUN.i];
        if (q && idx < q.options.length) { bf4Answer(idx); e.preventDefault(); }
        return;
      }
      if ((k === "Enter" || k === "ArrowRight") && BF4RUN.answered) { bf4NextQ(); e.preventDefault(); return; }
    }
    if (BF4_ELIM && STATE.deskView === "elimination" && /^[1-9]$/.test(k) && !BF4_ELIM.answered) {
      var ei = parseInt(k, 10) - 1;
      var eq = BF4_ELIM.set[BF4_ELIM.i];
      if (eq && ei < eq.options.length) { bf4ElimChoose(ei); e.preventDefault(); }
      return;
    }
    switch (k) {
      case "d": case "D": switchDeskView("dashboard"); break;
      case "h": case "H": bfGo4("notebook"); break;
      case "f": case "F": if (typeof toggleFocusMode === "function") toggleFocusMode(); break;
      case "l": case "L": if (STATE.deskView === "subject") switchWorkspaceTab("lectures"); break;
      case "r": case "R": if (STATE.deskView === "subject") switchWorkspaceTab("resources"); break;
      case "t": case "T": if (STATE.deskView === "subject") switchWorkspaceTab("tests"); break;
      case "?": bfGo4("shortcuts"); break;
      case "ArrowRight": if (STATE.deskView === "subject" && !BF4RUN) stepChapter(1); break;
      case "ArrowLeft": if (STATE.deskView === "subject" && !BF4RUN) stepChapter(-1); break;
      default: return;
    }
    if (["d", "h", "f", "l", "r", "t", "?"].indexOf(k.toLowerCase()) !== -1 || k.indexOf("Arrow") === 0) e.preventDefault();
  }

  /* ==========================================================================
     62. FLAG QUESTIONS — flagged set, separate from bookmarks
     ========================================================================== */
  function bf4RenderFlags() {
    var flags = bf4Flags();
    var list = Object.keys(flags).map(function (k) { return flags[k]; }).sort(function (a, b) { return b.ts - a.ts; });
    var html = b4Head("DEEP FOCUS · REVIEW QUEUE", "Flagged Questions",
      "Questions you flagged inside Deep Focus sets, kept apart from the Deep Study bookmarks — flags mean &ldquo;I want to see this one again,&rdquo; nothing more. Review them as a set, or clear flags one by one.");
    if (!list.length) {
      html += '<div class="card" style="padding:18px;"><p style="font-size:14px; line-height:1.7;">Nothing flagged yet. In any Deep Focus set — switching drills, strict-timer sets, deep dives — press &ldquo;⚑ Flag for review&rdquo; on a question and it will wait for you here.</p>' +
        '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bfGo4(\'switching\')">Start a switching drill</button></div></div>';
      return html;
    }
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><strong>' + list.length + ' flagged question' + (list.length === 1 ? "" : "s") + '</strong>' +
      '<div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bf4ReviewFlagged()">Review all flagged as a set</button>' +
      '<button class="btn" onclick="bf4ClearFlags()">Clear all flags</button></div></div>';
    html += list.map(function (f) {
      return '<div class="card" style="padding:14px; margin-bottom:10px;"><span class="pill-badge">' + b4Esc(f.tag || "Flagged") + "</span>" +
        '<p style="font-size:14px; line-height:1.65; margin-top:8px;">' + b4Esc(f.stem) + "</p>" +
        '<div style="font-size:13px; color:var(--text-secondary); margin-top:6px;"><strong>Correct answer:</strong> ' + b4Esc(f.options[f.correct] || "") + "</div>" +
        '<div style="margin-top:8px;"><button class="btn btn-sm" onclick="bf4Unflag(\'' + f.id + '\')">Remove flag</button></div></div>';
    }).join("");
    return html;
  }
  window.bf4Unflag = function (qid) {
    var flags = bf4Flags(); delete flags[qid]; b4Set("bf4-flags", flags);
    var m = b4Main(); if (m) m.innerHTML = bf4RenderFlags();
  };
  window.bf4ClearFlags = function () { b4Set("bf4-flags", {}); var m = b4Main(); if (m) m.innerHTML = bf4RenderFlags(); };
  window.bf4ReviewFlagged = function () {
    var flags = bf4Flags();
    var set = Object.keys(flags).map(function (k) { var f = flags[k]; return { id: f.id, tag: f.tag, subject: f.subject, stem: f.stem, options: f.options, correct: f.correct, explanation: f.explanation }; });
    if (set.length) bf4StartSet("Flagged Questions — review", "Flagged", set, "standard");
  };

  /* ==========================================================================
     63. DAILY GOAL SETTER
     ========================================================================== */
  function bf4TodayProgress() {
    var today = b4DayKey(Date.now());
    var answers = b4AllAnswers().filter(function (e) { return e.day === today; }).length;
    var minutes = 0;
    var sessions = b4Get("bf4-sessions", []).concat([b4Get("bf4-session-cur", null)]).filter(Boolean);
    sessions.forEach(function (s) { if (b4DayKey(s.start) === today) minutes += Math.round(((s.last || s.start) - s.start) / 60000); });
    var studied = b4Get("bf4-studied", {});
    var lectures = Object.keys(studied).filter(function (k) { return b4DayKey(studied[k].last) === today; }).length;
    return { questions: answers, minutes: minutes, lectures: lectures };
  }
  function bf4RenderGoals() {
    var goals = b4Get("bf4-goals", { questions: 20, minutes: 60, lectures: 1 });
    var prog = bf4TodayProgress();
    var html = b4Head("DEEP FOCUS · DAILY TARGETS", "Daily Goal Setter",
      "Set a daily target for questions, study minutes, and lectures — then watch today's progress fill in as you work. Targets are saved in this browser and reset each day.");
    function bar(label, cur, goal, unit) {
      var pct = goal > 0 ? Math.min(100, Math.round(cur / goal * 100)) : 0;
      return '<div style="margin-top:14px;"><div style="display:flex; justify-content:space-between; font-size:13.5px;"><span>' + label + '</span><strong>' + cur + " / " + goal + " " + unit + " (" + pct + '%)</strong></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
        (pct >= 100 ? '<div style="font-size:12.5px; color:var(--status-green); font-weight:600;">Goal met — anything more today is compound interest.</div>' : "") + "</div>";
    }
    html += '<div class="card" style="padding:18px;"><div class="serif-h3">Today — ' + new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + "</div>" +
      bar("Questions answered", prog.questions, goals.questions, "questions") +
      bar("Study minutes (this device, sessions)", prog.minutes, goals.minutes, "min") +
      bar("Lectures opened", prog.lectures, goals.lectures, "lectures") + "</div>";
    html += '<div class="card" style="padding:18px;"><div class="serif-h3">Set your daily targets</div>' +
      '<div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:12px;">' +
      '<label style="font-size:12.5px; font-weight:600;">Questions / day<br><input id="bf4-goal-q" type="number" min="0" max="500" class="search-input" style="width:130px; margin-top:4px;" value="' + goals.questions + '"></label>' +
      '<label style="font-size:12.5px; font-weight:600;">Minutes / day<br><input id="bf4-goal-m" type="number" min="0" max="1440" class="search-input" style="width:130px; margin-top:4px;" value="' + goals.minutes + '"></label>' +
      '<label style="font-size:12.5px; font-weight:600;">Lectures / day<br><input id="bf4-goal-l" type="number" min="0" max="29" class="search-input" style="width:130px; margin-top:4px;" value="' + goals.lectures + '"></label></div>' +
      '<div style="margin-top:12px;"><button class="btn btn-primary" onclick="bf4SaveGoals()">Save targets</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:10px;">Minutes count the time BarForge sessions are active on this device; questions count every recorded answer across all drills and trainers.</p></div>';
    return html;
  }
  window.bf4SaveGoals = function () {
    var g = {
      questions: Math.max(0, parseInt((document.getElementById("bf4-goal-q") || {}).value, 10) || 0),
      minutes: Math.max(0, parseInt((document.getElementById("bf4-goal-m") || {}).value, 10) || 0),
      lectures: Math.max(0, parseInt((document.getElementById("bf4-goal-l") || {}).value, 10) || 0)
    };
    b4Set("bf4-goals", g);
    bfGo4("goals");
  };

  /* ==========================================================================
     64. MIXED-SUBJECT SWITCHING DRILLS
     ========================================================================== */
  function bf4RenderSwitching() {
    var html = b4Head("DEEP FOCUS · EXAM RHYTHM", "Mixed-Subject Switching Drills",
      "The real exam never lets you settle into one subject — a contracts question follows a hearsay problem follows a takings clause. This set rotates subjects every single question, drawn from the hand-written banks of all nine subjects.");
    html += '<div class="card" style="padding:16px;"><p style="font-size:14px; line-height:1.65;">Eighteen questions, two per subject, shuffled so the subject changes on every screen. Watch the gold subject badge — naming the subject in the first five seconds is the skill being trained.</p>' +
      '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf4StartSwitching()">Start switching drill</button></div></div>';
    return html;
  }
  window.bf4StartSwitching = function () {
    var set = [];
    try {
      SUBJECTS_DATA.forEach(function (s) {
        var pool = b4SeededSample(b4Pool(s.id, 4, 3), 2, (Date.now() % 90000) + s.id.length * 131);
        pool.forEach(function (q) { set.push(q); });
      });
    } catch (e) {}
    /* interleave so consecutive questions are never the same subject */
    set.sort(function (a, b) { return (a.subject < b.subject ? -1 : 1); });
    var interleaved = [];
    var groups = {};
    set.forEach(function (q) { (groups[q.subject] = groups[q.subject] || []).push(q); });
    var keys = Object.keys(groups), added = true;
    while (added) { added = false; keys.forEach(function (k) { if (groups[k].length) { interleaved.push(groups[k].shift()); added = true; } }); }
    bf4StartSet("Mixed-Subject Switching Drill", "Switching", interleaved, "switching");
  };

  /* ==========================================================================
     67. STRICT PER-QUESTION TIMER — 1.8 minutes, auto-advance
     ========================================================================== */
  function bf4RenderStrict() {
    var html = b4Head("DEEP FOCUS · EXAM PACE", "Strict Per-Question Timer",
      "Exactly the real exam's arithmetic: 1.8 minutes — 108 seconds — per question. The countdown is live on every question; when it reaches zero the question is scored as missed and the next one appears. No pausing, no going back: pace is a doctrine too.");
    html += '<div class="card" style="padding:16px;"><p style="font-size:14px; line-height:1.65;">Ten questions from across the subjects at strict exam pace.</p>' +
      '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="bf4StartStrict()">Start strict-timer set</button></div></div>';
    return html;
  }
  window.bf4StartStrict = function () {
    var pool = b4AllSubjectsPool(2);
    bf4StartSet("Strict Timer — 1.8 minutes per question", "Strict Timer", b4SeededSample(pool, 10, Date.now() % 100000), "strict");
  };

  /* ==========================================================================
     65. CASE TIMELINE — landmark cases per subject, chronological
     ========================================================================== */
  var BF4_TIMELINE_SID = "civpro";
  function bf4RenderTimeline() {
    var html = b4Head("DEEP FOCUS · HISTORY", "Case Timeline",
      "The landmark cases of each subject on one chronological line — because doctrine is easier to remember as a story: what the law was, which case changed it, and what came next.");
    html += '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">' +
      SUBJECTS_DATA.map(function (s) { return '<button class="btn btn-sm' + (s.id === BF4_TIMELINE_SID ? " btn-primary" : "") + '" onclick="bf4TimelinePick(\'' + s.id + '\')">' + b4Esc(s.name) + "</button>"; }).join("") + "</div>";
    var entries = [];
    try {
      (window.CASE_BRIEFS || []).forEach(function (b) {
        if (bf4BriefSubjectId(b.subject) !== BF4_TIMELINE_SID) return;
        var m = String(b.cite || "").match(/\((\d{4})\)/);
        entries.push({ name: b.name, cite: b.cite, year: m ? parseInt(m[1], 10) : null, rule: b.rule || "", sig: b.sig || "" });
      });
    } catch (e) {}
    entries.sort(function (a, b) { return (a.year || 9999) - (b.year || 9999); });
    var subj = b4Subject(BF4_TIMELINE_SID);
    html += '<div class="card" style="padding:18px;"><div class="serif-h3">' + b4Esc(subj ? subj.name : "") + " — " + entries.length + ' briefed cases</div><div class="bf4-timeline">' +
      entries.map(function (e) {
        return '<div class="bf4-tl-item"><span class="bf4-tl-year">' + (e.year || "—") + '</span><div><strong>' + b4Esc(e.name) + '</strong> <span style="color:var(--text-muted); font-size:12.5px;">' + b4Esc(e.cite) + "</span>" +
          '<div style="font-size:13px; line-height:1.6; color:var(--text-secondary);">' + b4Esc(e.rule) + "</div>" +
          (e.sig ? '<div style="font-size:12.5px; color:var(--text-muted);">' + b4Esc(e.sig) + "</div>" : "") + "</div></div>";
      }).join("") + "</div>" +
      '<div style="margin-top:12px;"><button class="btn btn-sm" onclick="openSubject(\'' + BF4_TIMELINE_SID + '\', 0, \'cases\')">Read the full briefs</button></div></div>';
    return html;
  }
  window.bf4TimelinePick = function (sid) { BF4_TIMELINE_SID = sid; var m = b4Main(); if (m) m.innerHTML = bf4RenderTimeline(); };

  /* ==========================================================================
     66. DOCTRINE MAP — how chapters and doctrine groups connect
     ========================================================================== */
  var BF4_MAP_SID = "evidence";
  var BF4_MAP_NOTES = {
    civpro: "Jurisdiction before merits, always: subject-matter power → personal power → notice → pleadings → discovery → judgment → preclusion. Erie waits at the end because it asks WHICH sovereign's law the court you chose must apply.",
    contracts: "Formation → defenses → terms → performance → breach → remedies. Every later node presupposes the one before: no remedies analysis survives a formation failure.",
    torts: "Intentional torts teach the elements in their purest form; negligence generalizes them (duty, breach, causation, damages); strict liability and the economic torts are the exceptions built on top.",
    busassoc: "Formation creates the entity; governance runs it; duties police the people inside it; securities law polices what it tells the market. Veil-piercing is the bridge back to personal liability.",
    crim: "Substantive law defines the crimes; procedure polices how the state may prove them — investigation (search, seizure, interrogation) before adjudication (bail to appeal).",
    evidence: "The gates run in order: relevance → character & policy bars → hearsay (definition → exemptions → 803 → 804 → 807) → confrontation → foundation → privilege. A failure at any gate ends the inquiry.",
    conlaw: "Structure before rights: judicial review and the powers of Congress, the President, and the states set the stage; only then do individual rights (due process, equal protection, speech, religion) limit what those actors may do.",
    property: "Estates define WHAT can be owned; servitudes and land-use rules define how it can be burdened; transactions and recording move it between owners; landlord-tenant splits its possession.",
    family: "Status first (marriage, parentage), then the incidents of status (support, custody, property), then dissolution — every doctrine hangs on a status determination made earlier."
  };
  function bf4RenderDoctrineMap() {
    var subj = b4Subject(BF4_MAP_SID) || SUBJECTS_DATA[0];
    var html = b4Head("DEEP FOCUS · CONNECTIONS", "Doctrine Map",
      "Each subject as a map: doctrine groups in the order the course builds them, chapters as nodes inside their group, arrows showing what each stage presupposes. Tap any node to open that chapter.");
    html += '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">' +
      SUBJECTS_DATA.map(function (s) { return '<button class="btn btn-sm' + (s.id === BF4_MAP_SID ? " btn-primary" : "") + '" onclick="bf4MapPick(\'' + s.id + '\')">' + b4Esc(s.name) + "</button>"; }).join("") + "</div>";
    var groups = [], byGroup = {};
    subj.chapters.forEach(function (c, i) {
      var g = c.group || "Chapters";
      if (!byGroup[g]) { byGroup[g] = []; groups.push(g); }
      byGroup[g].push({ c: c, i: i });
    });
    html += '<div class="card" style="padding:18px;"><div class="serif-h3">' + b4Esc(subj.name) + '</div>' +
      '<p style="font-size:13.5px; line-height:1.7; color:var(--text-secondary); margin-top:6px;">' + b4Esc(BF4_MAP_NOTES[subj.id] || "") + "</p>" +
      groups.map(function (g, gi) {
        return (gi ? '<div class="bf4-map-arrow">↓ builds on the stage above</div>' : "") +
          '<div class="bf4-map-group"><div class="eyebrow">' + b4Esc(g) + '</div><div class="bf4-map-row">' +
          byGroup[g].map(function (e, ei) {
            return (ei ? '<span class="bf4-map-link">→</span>' : "") +
              '<button class="bf4-map-node" onclick="openSubject(\'' + subj.id + "', " + e.i + ', \'lectures\')" title="' + b4Esc(e.c.title) + '"><strong>Ch. ' + (e.c.num || e.i + 1) + "</strong> " + b4Esc(String(e.c.title).slice(0, 52)) + "</button>";
          }).join("") + "</div></div>";
      }).join("") + "</div>";
    return html;
  }
  window.bf4MapPick = function (sid) { BF4_MAP_SID = sid; var m = b4Main(); if (m) m.innerHTML = bf4RenderDoctrineMap(); };

  /* ==========================================================================
     68. AUTO REVIEW SCHEDULER — forgetting-curve intervals 1/3/7/14/30 days
     ========================================================================== */
  var BF4_INTERVALS = [1, 3, 7, 14, 30];
  function bf4ReviewItems() {
    var studied = b4Get("bf4-studied", {});
    var reviews = b4Get("bf4-reviews", {});
    var now = Date.now();
    return Object.keys(studied).map(function (key) {
      var st = studied[key];
      var rv = reviews[key] || { stage: 0, last: null };
      var base = rv.last || st.last || st.first;
      var due = base + BF4_INTERVALS[Math.min(rv.stage, BF4_INTERVALS.length - 1)] * 24 * 3600 * 1000;
      var subj = b4Subject(st.sid);
      var ch = subj && subj.chapters[st.idx] ? subj.chapters[st.idx] : null;
      return { key: key, sid: st.sid, idx: st.idx, stage: rv.stage || 0, due: due, overdue: due <= now,
        label: (subj ? subj.name : st.sid) + " Ch. " + (ch ? (ch.num || st.idx + 1) : st.idx + 1) + (ch ? " — " + ch.title : "") };
    }).sort(function (a, b) { return a.due - b.due; });
  }
  function bf4RenderScheduler() {
    var items = bf4ReviewItems();
    var due = items.filter(function (x) { return x.overdue; });
    var upcoming = items.filter(function (x) { return !x.overdue; }).slice(0, 10);
    var html = b4Head("DEEP FOCUS · SPACED REVIEW", "Auto Review Scheduler",
      "Built on the forgetting curve: each chapter you open is scheduled for review after 1 day, then 3, 7, 14, and 30 days. Marking a chapter reviewed moves it to the next, longer interval — the same spacing idea as the flashcard scheduler, applied to whole lectures.");
    if (!items.length) {
      html += '<div class="card" style="padding:18px;"><p style="font-size:14px; line-height:1.7;">Nothing scheduled yet — the scheduler starts with the first chapter you open. Open any lecture and it will appear here, due for review tomorrow.</p>' +
        '<div style="margin-top:10px;"><button class="btn btn-primary" onclick="openSubject(\'civpro\', 0, \'resources\')">Open a lecture</button></div></div>';
      return html;
    }
    function row(x, isDue) {
      return '<div class="bf-task-row"><div><div style="font-size:14px; font-weight:600;">' + b4Esc(x.label) + '</div>' +
        '<div style="font-size:12.5px; color:var(--text-muted);">Stage ' + (x.stage + 1) + " of " + BF4_INTERVALS.length + " · " + (isDue ? "due now" : "due " + new Date(x.due).toLocaleDateString()) + "</div></div>" +
        '<div style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-sm" onclick="openSubject(\'' + x.sid + "', " + x.idx + ', \'resources\')">Open Resources</button>' +
        '<button class="btn btn-sm btn-primary" onclick="bf4MarkReviewed(\'' + x.key + '\')">Mark reviewed</button></div></div>';
    }
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Due for review (' + due.length + ")</div>" +
      (due.length ? due.map(function (x) { return row(x, true); }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:8px;">Nothing due today — the curve is being respected. Check tomorrow\'s list below.</p>') + "</div>";
    if (upcoming.length) {
      html += '<div class="card" style="padding:16px;"><div class="serif-h3">Coming up</div>' + upcoming.map(function (x) { return row(x, false); }).join("") + "</div>";
    }
    return html;
  }
  window.bf4MarkReviewed = function (key) {
    var reviews = b4Get("bf4-reviews", {});
    var rv = reviews[key] || { stage: 0, last: null };
    rv.stage = Math.min((rv.stage || 0) + 1, BF4_INTERVALS.length - 1);
    rv.last = Date.now();
    reviews[key] = rv;
    b4Set("bf4-reviews", reviews);
    var m = b4Main(); if (m) m.innerHTML = bf4RenderScheduler();
  };

  /* ==========================================================================
     69. COMPLETION CERTIFICATES
     ========================================================================== */
  function bf4RenderCertificates() {
    var name = b4Get("bf4-certname", "");
    var html = b4Head("DEEP FOCUS · MILESTONES", "Completion Certificates",
      "Finish every assigned case in a subject and its certificate unlocks — a downloadable record of the completed subject, with your name and the completion date.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><label style="font-size:12.5px; font-weight:600;">Name on the certificate<br>' +
      '<input id="bf4-cert-name" class="search-input" style="max-width:340px; margin-top:5px;" value="' + b4Esc(name) + '" placeholder="Your full name" /></label>' +
      '<div style="margin-top:10px;"><button class="btn" onclick="bf4SaveCertName()">Save name</button></div></div>';
    html += SUBJECTS_DATA.map(function (s) {
      var st = bf4SubjectStats(s.id);
      var done = st.complete >= 100;
      return '<div class="card" style="padding:16px; margin-bottom:10px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;">' +
        '<span class="serif-h3">' + b4Esc(s.name) + '</span><span class="pill-badge' + (done ? " gold" : "") + '">' + st.done + " / " + st.total + " cases · " + st.complete + "%</span></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + st.complete + '%;"></div></div>' +
        (done
          ? '<button class="btn btn-primary btn-sm" onclick="bf4DownloadCert(\'' + s.id + '\')">Download certificate</button>'
          : '<span style="font-size:12.5px; color:var(--text-muted);">' + (st.total - st.done) + " cases to go — the certificate unlocks at 100%.</span>") + "</div>";
    }).join("");
    return html;
  }
  window.bf4SaveCertName = function () {
    var el = document.getElementById("bf4-cert-name");
    if (el) b4Set("bf4-certname", el.value.trim());
    bfGo4("certificates");
  };
  window.bf4DownloadCert = function (sid) {
    var s = b4Subject(sid); if (!s) return;
    var name = b4Get("bf4-certname", "") || "BarForge Student";
    var date = new Date().toLocaleDateString([], { year: "numeric", month: "long", day: "numeric" });
    var html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge Certificate — ' + b4Esc(s.name) + '</title></head>' +
      '<body style="font-family:Georgia,serif; padding:56px; color:#1c1917; text-align:center;">' +
      '<div style="border:3px double #50594F; padding:48px 36px;">' +
      '<div style="letter-spacing:.18em; font-size:12px;">BARFORGE · BUILD KNOWLEDGE. PASS THE BAR.</div>' +
      '<h1 style="font-size:30px; margin:22px 0 4px;">Certificate of Completion</h1>' +
      '<p style="font-size:15px;">This certifies that</p>' +
      '<div style="font-size:26px; font-weight:700; margin:10px 0;">' + b4Esc(name) + "</div>" +
      '<p style="font-size:15px; line-height:1.7;">has completed all ' + s.totalAssignedCases + " assigned case briefs in<br><strong style='font-size:19px;'>" + b4Esc(s.name) + "</strong><br>BarForge — NextGen Bar Preparation for the July 2028 New York Bar Examination</p>" +
      '<p style="font-size:13px; color:#555; margin-top:26px;">Completed ' + date + "</p></div></body></html>";
    b4Download("barforge-certificate-" + sid + ".html", html);
  };

  /* ==========================================================================
     70. STUDY BUDDY MODE — export your progress; compare a buddy's file
     ========================================================================== */
  function bf4ProgressSnapshot() {
    var per = {};
    SUBJECTS_DATA.forEach(function (s) { var st = bf4SubjectStats(s.id); per[s.name] = { casesDone: st.done, casesTotal: st.total, accuracy: st.correct }; });
    var answers = b4AllAnswers();
    var acc = answers.length ? Math.round(answers.filter(function (e) { return e.correct; }).length / answers.length * 100) : null;
    var streak = 0;
    try { streak = computeStudyStreak(); } catch (e) {}
    return { app: "BarForge", exportedAt: new Date().toISOString(), name: b4Get("bf4-certname", ""),
      casesDoneTotal: (function () { try { return STATE.completedCases.size; } catch (e) { return 0; } })(),
      casesTotal: bfCaseTotals().total, answersRecorded: answers.length, accuracyPct: acc, studyStreakDays: streak,
      highlights: b4Highlights().length, perSubject: per };
  }
  function bf4RenderBuddy() {
    var mine = bf4ProgressSnapshot();
    var buddy = b4Get("bf4-buddy", null);
    var html = b4Head("DEEP FOCUS · TOGETHER", "Study Buddy Mode",
      "BarForge has no accounts, so progress travels the honest way: as a file. Export your progress file and send it to your study buddy; import theirs here and compare side by side — cases finished, accuracy, streaks, subject by subject.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Your progress file</div>' +
      '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px;">' + mine.casesDoneTotal + " of " + mine.casesTotal + " cases · " + mine.answersRecorded + " recorded answers" + (mine.accuracyPct == null ? "" : " · " + mine.accuracyPct + "% accuracy") + " · streak " + mine.studyStreakDays + " day(s) · " + mine.highlights + " highlights.</p>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-primary" onclick="bf4ExportBuddy()">Export my progress file</button>' +
      '<label class="btn" style="cursor:pointer;">Import a buddy&rsquo;s file<input type="file" accept=".json,application/json" style="display:none;" onchange="bf4ImportBuddy(this)"></label></div></div>';
    if (buddy) {
      function cmpRow(label, a, b) {
        return '<div class="bf-task-row"><span style="font-size:13.5px;">' + label + '</span><span style="font-size:13.5px;"><strong>You:</strong> ' + a + ' &nbsp;·&nbsp; <strong>' + b4Esc(buddy.name || "Buddy") + ":</strong> " + b + "</span></div>";
      }
      html += '<div class="card" style="padding:16px;"><div class="serif-h3">You vs. ' + b4Esc(buddy.name || "your buddy") + '</div>' +
        '<div style="font-size:12px; color:var(--text-muted);">Their file exported ' + b4Esc(String(buddy.exportedAt || "").slice(0, 10)) + "</div>" +
        cmpRow("Assigned cases complete", mine.casesDoneTotal + " / " + mine.casesTotal, (buddy.casesDoneTotal || 0) + " / " + (buddy.casesTotal || bfCaseTotals().total)) +
        cmpRow("Recorded answers", mine.answersRecorded, buddy.answersRecorded || 0) +
        cmpRow("Accuracy", (mine.accuracyPct == null ? "—" : mine.accuracyPct + "%"), (buddy.accuracyPct == null || buddy.accuracyPct === undefined ? "—" : buddy.accuracyPct + "%")) +
        cmpRow("Study streak", mine.studyStreakDays + " day(s)", (buddy.studyStreakDays || 0) + " day(s)") +
        cmpRow("Highlights saved", mine.highlights, buddy.highlights || 0) +
        SUBJECTS_DATA.map(function (s) {
          var a = mine.perSubject[s.name] || {}, b = (buddy.perSubject || {})[s.name] || {};
          return cmpRow(b4Esc(s.name) + " cases", (a.casesDone || 0) + " / " + (a.casesTotal || 0), (b.casesDone || 0) + " / " + (b.casesTotal || 0));
        }).join("") +
        '<div style="margin-top:10px;"><button class="btn btn-sm" onclick="bf4ClearBuddy()">Remove buddy file</button></div></div>';
    } else {
      html += '<div class="card" style="padding:16px;"><p style="font-size:13.5px; color:var(--text-secondary);">No buddy file imported yet. When your buddy exports theirs from this same page and sends it to you, import it here to compare.</p></div>';
    }
    return html;
  }
  window.bf4ExportBuddy = function () {
    b4Download("barforge-progress.json", JSON.stringify(bf4ProgressSnapshot(), null, 2), "application/json;charset=utf-8");
  };
  window.bf4ImportBuddy = function (input) {
    if (!input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (data && data.app === "BarForge") { b4Set("bf4-buddy", data); bfGo4("buddy"); }
      } catch (e) {}
    };
    reader.readAsText(input.files[0]);
  };
  window.bf4ClearBuddy = function () { b4Set("bf4-buddy", null); bfGo4("buddy"); };

  /* ==========================================================================
     VIEW REGISTRY + NAVIGATION + renderAll WRAP + INIT
     ========================================================================== */
  var BF4_VIEWS = { notebook: 1, hlguide: 1, essays: 1, rulebuilder: 1, factgen: 1, elimination: 1, rings: 1, sessions: 1, deepdive: 1, speed: 1, reading: 1, print: 1, shortcuts: 1, flags: 1, goals: 1, switching: 1, timeline: 1, doctrinemap: 1, stricttimer: 1, scheduler: 1, certificates: 1, buddy: 1 };
  window.BF4_VIEWS = BF4_VIEWS;
  window.bfGo4 = function (view) {
    BF4RUN = null;
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  function bf4RenderView(view) {
    if (view === "notebook") return bf4RenderNotebook();
    if (view === "hlguide") return bf4RenderHlGuide();
    if (view === "essays") return bf4RenderEssays();
    if (view === "rulebuilder") return bf4RenderRuleBuilder();
    if (view === "factgen") return bf4RenderFactGen();
    if (view === "elimination") return bf4RenderElimination();
    if (view === "rings") return bf4RenderRings();
    if (view === "sessions") return bf4RenderSessions();
    if (view === "deepdive") return bf4RenderDeepDive();
    if (view === "speed") return bf4RenderSpeed();
    if (view === "reading") return bf4RenderReading();
    if (view === "print") return bf4RenderPrint();
    if (view === "shortcuts") return bf4RenderShortcuts();
    if (view === "flags") return bf4RenderFlags();
    if (view === "goals") return bf4RenderGoals();
    if (view === "switching") return bf4RenderSwitching();
    if (view === "timeline") return bf4RenderTimeline();
    if (view === "doctrinemap") return bf4RenderDoctrineMap();
    if (view === "stricttimer") return bf4RenderStrict();
    if (view === "scheduler") return bf4RenderScheduler();
    if (view === "certificates") return bf4RenderCertificates();
    if (view === "buddy") return bf4RenderBuddy();
    return "";
  }
  function bf4UpdateNav() {
    Object.keys(BF4_VIEWS).forEach(function (v) {
      var el = document.getElementById("desk4-" + v);
      if (el) el.classList.toggle("active", STATE.deskView === v);
    });
    b4UpdateHlBadge();
  }
  /* Context bar injected on the Resources tab: speed, reading, print, highlight hint */
  function bf4InjectContextBar() {
    try {
      if (STATE.deskView !== "subject" || STATE.workspaceTab !== "resources") return;
      var main = b4Main();
      if (!main || document.getElementById("bf4-ctxbar")) return;
      var bar = document.createElement("div");
      bar.id = "bf4-ctxbar";
      bar.className = "bf4-ctxbar";
      bar.innerHTML = '<span><strong>Study tools:</strong> select any text to highlight it · read-aloud speed <strong id="bf4-ctx-speed">' + BF4_SPEED + 'x</strong></span>' +
        '<span style="display:flex; gap:6px; flex-wrap:wrap;">' +
        '<button class="btn btn-sm" onclick="bfGo4(\'speed\')">Speed</button>' +
        '<button class="btn btn-sm" onclick="bf4ReadingOn()">Reading mode</button>' +
        '<button class="btn btn-sm" onclick="bf4PrintCurrent()">Handout</button>' +
        '<button class="btn btn-sm" onclick="bfGo4(\'notebook\')">Highlights (' + b4Highlights().length + ")</button></span>";
      main.insertBefore(bar, main.firstChild);
    } catch (e) {}
  }
  var __b4OrigRenderAll = renderAll;
  renderAll = function () {
    __b4OrigRenderAll();
    if (BF4_VIEWS[STATE.deskView]) {
      var main = b4Main();
      if (main) main.innerHTML = bf4RenderView(STATE.deskView);
    }
    bf4UpdateNav();
    bf4InjectContextBar();
    try { b4RecordNav(); } catch (e) {}
    setTimeout(b4Rehydrate, 80);
    setTimeout(bf4ApplySpeedToMedia, 120);
  };

  /* ---- init ---- */
  function bf4Init() {
    b4EnsureHlDom();
    bf4InstallSpeedPatch();
    b4SessionInit();
    b4UpdateHlBadge();
    var selTimer = null;
    document.addEventListener("selectionchange", function () {
      clearTimeout(selTimer);
      selTimer = setTimeout(b4SelectionCheck, 220);
    });
    document.addEventListener("mouseup", function () { setTimeout(b4SelectionCheck, 30); });
    document.addEventListener("mousedown", function (e) {
      var tb = document.getElementById("bf4-hl-toolbar");
      if (tb && !tb.contains(e.target) && tb.style.display !== "none") { /* keep pending range until click lands */ }
      b4MarkClick(e);
    });
    document.addEventListener("keydown", bf4Keyboard);
    document.addEventListener("scroll", function () { bf4HideHlToolbar(); }, { passive: true });
    setInterval(function () {
      var cur = b4Get("bf4-session-cur", null);
      if (cur && document.visibilityState !== "hidden") { cur.last = Date.now(); b4Set("bf4-session-cur", cur); }
    }, 20000);
    setTimeout(b4Rehydrate, 300);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bf4Init);
  else bf4Init();
})();
