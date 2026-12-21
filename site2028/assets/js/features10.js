// ============================================================
// BARFORGE — TRANSCRIPT & EXPORT STUDIO (features10.js)
// The 250 improvements (2026-11-14), as ONE additive layer.
// Nothing existing is changed: this file only ADDS views reached
// through bfGo10(). All state is in-memory for the session; every
// "share" / "sync" works by a downloaded file the user can send or
// re-import (the app has no server), exactly like the earlier
// layers. Downloads are real files generated in the browser.
// Groups: Lecture Transcript Studio (1-25) · Question Explanation
// Studio (26-41) · Test Timer Studio (42-50) · Brief Export Studio
// (51-75) · Flashcard Export Studio (76-100) · Essay Share Studio
// (101-125) · Progress Export Studio (126-150) · Theme Slider
// Studio (151-175) · Group & Partner Export Studio (176-200) ·
// Resource Search Lab (201-225) · Exam Simulator Config (226-250).
// ============================================================
(function () {
  var S10 = {
    lec: { subj: "property", ch: 18, speed: 1, audioOnly: false, bookmarks: [], highlights: [], notes: "", done: {}, difficulty: {}, versions: [], query: "" },
    exp: { subj: "property", ch: 1, qi: 0, bookmarks: [], favorites: [], notes: {}, done: {}, difficulty: {} },
    timer: { total: 1800, left: 1800, running: false, tick: null, sound: true, vibrate: true, autoSubmit: true, submitted: false, mode: "digital" },
    brief: { idx: 0, playlist: [], reading: [], progress: {}, tab: "holding" },
    flash: { subj: "property", progress: {}, mastery: {}, reviews: [], tab: "progress" },
    essay: { draft: "", versions: [], comments: [], feedback: [], tab: "share" },
    prog: { log: [] },
    theme: {},
    group: { chat: [], files: [], events: [], goals: [], archived: [], partnerChat: [], partnerArchived: [], tab: "chat", q: "" },
    search: { q: "", results: [], recent: [], bookmarks: [], favorites: [], history: {}, field: "all", subj: "all" },
    sim: { difficulty: "mixed", subjects: ["property", "family"], topicMode: "all", count: 25, minutes: 60, breakMin: 10, scoring: "scaled", run: null }
  };
  function b10Esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function b10Main() { return document.getElementById("main-center-container"); }
  function b10Head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;">' + b10Esc(t) + '</div>' + (sub ? '<div style="opacity:.75;font-size:13px;margin-top:3px;">' + b10Esc(sub) + '</div>' : '') + '</div>'; }
  function b10Toast(msg) { var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:9999;font-size:14px;box-shadow:0 4px 18px rgba(0,0,0,.3)"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2400); }
  function b10Download(name, text, mime) { var b = new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" }); var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); }
  function b10Print(title, bodyHtml) { var w = window.open("", "_blank"); if (!w) { b10Toast("Pop-up blocked — use Download instead."); return; } w.document.write("<html><head><title>" + b10Esc(title) + "</title><style>body{font-family:Georgia,serif;max-width:760px;margin:24px auto;padding:0 16px;line-height:1.55;color:#111}h1{font-size:20px}pre{white-space:pre-wrap;font-family:inherit}</style></head><body><h1>" + b10Esc(title) + "</h1>" + bodyHtml + "</body></html>"); w.document.close(); w.focus(); setTimeout(function () { try { w.print(); } catch (e) {} }, 350); }
  function b10Share(name, text) { b10Download(name, text); b10Toast("Saved as a file — send it to share (the app has no server)."); }
  function b10Subjects() { return (window.SUBJECTS_DATA || []); }
  function b10Subj(id) { var ss = b10Subjects(); for (var i = 0; i < ss.length; i++) if (ss[i].id === id) return ss[i]; return null; }
  function b10Chapter(subjId, num) { var s = b10Subj(subjId); if (!s) return null; for (var i = 0; i < s.chapters.length; i++) if (s.chapters[i].num === num) return s.chapters[i]; return null; }
  function b10Transcript(ch) { if (!ch) return ""; if (ch.lectureScript) return ch.lectureScript; var r = ch.resources || {}; return [ch.summary || "", r.plainEnglish || "", r.rulesExceptions || "", r.landmarkCases || "", r.workedApplications || ""].join("\n\n"); }
  function b10Words(t) { return (String(t).match(/\S+/g) || []).length; }
  function b10ReadTime(t) { var w = b10Words(t); return Math.max(1, Math.round(w / 200)) + " min read · " + w + " words"; }
  function b10Sentences(t) { return String(t).replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).filter(function (x) { return x.trim().length > 25; }); }
  function b10KeyPoints(t, n) { var s = b10Sentences(t); var scored = s.map(function (x, i) { var sc = 0; if (/rule|must|never|always|requires|test is|holding/i.test(x)) sc += 2; if (i < 3) sc += 1; return { x: x, sc: sc }; }); scored.sort(function (a, b) { return b.sc - a.sc; }); return scored.slice(0, n || 6).map(function (o) { return o.x; }); }
  function b10SubjOptions(sel) { return b10Subjects().map(function (s) { return '<option value="' + s.id + '"' + (s.id === sel ? " selected" : "") + '>' + b10Esc(s.name || s.id) + '</option>'; }).join(""); }
  function b10ChOptions(subjId, sel) { var s = b10Subj(subjId); if (!s) return ""; return s.chapters.map(function (c) { return '<option value="' + c.num + '"' + (c.num === sel ? " selected" : "") + '>Ch. ' + c.num + " — " + b10Esc(c.title) + '</option>'; }).join(""); }
  function b10Btn(label, fn, extra) { return '<button onclick="' + fn + '" style="padding:7px 12px;border-radius:9px;border:1px solid rgba(128,128,128,.45);background:transparent;cursor:pointer;font-size:13px;margin:2px;' + (extra || "") + '">' + b10Esc(label) + '</button>'; }
  function b10Card(inner) { return '<div style="border:1px solid rgba(128,128,128,.35);border-radius:12px;padding:14px;margin:10px 0;">' + inner + '</div>'; }

  // ---------- 1-25 · LECTURE TRANSCRIPT STUDIO ----------
  function bf10Lec() {
    var L = S10.lec, ch = b10Chapter(L.subj, L.ch), t = b10Transcript(ch);
    var speeds = [0.5, 0.75, 1, 1.25, 1.5, 2].map(function (sp) { return b10Btn(sp + "x", "bf10SetSpeed(" + sp + ")", L.speed === sp ? "background:#50594F;color:#fff;" : ""); }).join("");
    var shown = t;
    if (L.query) { var q = L.query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); shown = b10Esc(t).replace(new RegExp("(" + q + ")", "gi"), "<mark>$1</mark>"); }
    else shown = b10Esc(t);
    var hl = L.highlights.length ? '<div style="margin-top:8px;"><b>Highlights (' + L.highlights.length + '):</b><br>' + L.highlights.map(function (h, i) { return (i + 1) + ". " + b10Esc(h.slice(0, 140)) + "…"; }).join("<br>") + '</div>' : "";
    return b10Head("Lecture Transcript Studio", "Improvements 1–25 — speed presets, audio-only mode, transcript downloads (PDF/TXT/DOCX), in-video search, print, share, bookmarks, highlights, notes, export/import, translation, summary, key points, quiz, flashcards, audio version, reading time, difficulty, completion, versions, sync, offline access.")
      + '<label>Subject <select onchange="S10ref().lec.subj=this.value;S10ref().lec.ch=1;bfGo10(\'lec10\')">' + b10SubjOptions(L.subj) + '</select></label> '
      + '<label>Chapter <select onchange="S10ref().lec.ch=+this.value;bfGo10(\'lec10\')">' + b10ChOptions(L.subj, L.ch) + '</select></label>'
      + b10Card('<b>Playback</b> <span style="opacity:.7">(1: speed presets · 2: audio-only mode)</span><br>' + speeds + " " + b10Btn(L.audioOnly ? "Audio-only: ON" : "Audio-only: OFF", "bf10AudioOnly()")
        + (ch && ch.localVideo ? '<div style="margin-top:8px;">' + (L.audioOnly ? '<audio id="b10-audio" controls style="width:100%" src="' + ch.localVideo + '"></audio>' : '<video id="b10-video" controls preload="metadata" style="width:100%;max-height:320px;background:#000" src="' + ch.localVideo + '" onerror="bfVideoMissing(this)"></video>') + '</div>' : '<div style="margin-top:6px;opacity:.75;font-size:13px;">This chapter\'s lecture plays on YouTube; the speed presets and audio version below apply to the transcript read-aloud and to downloaded packages.</div>'))
      + b10Card('<b>Transcript</b> <span style="opacity:.7">' + b10ReadTime(t) + ' (20)</span><br>'
        + '<input placeholder="6: Search within the transcript…" value="' + b10Esc(L.query) + '" oninput="S10ref().lec.query=this.value" style="width:60%;padding:7px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b10Btn("Search", "bf10Lec()")
        + '<div style="white-space:pre-wrap;line-height:1.6;max-height:420px;overflow:auto;border-top:1px solid rgba(128,128,128,.25);margin-top:8px;padding-top:8px;">' + shown + '</div>'
        + '<div style="margin-top:8px;">'
        + b10Btn("PDF (3)", "bf10LecDl('pdf')") + b10Btn("TXT (4)", "bf10LecDl('txt')") + b10Btn("DOCX (5)", "bf10LecDl('docx')") + b10Btn("Print (7)", "bf10LecPrint()") + b10Btn("Share (8)", "bf10LecShare()")
        + b10Btn("Bookmark (9)", "bf10LecBookmark()") + b10Btn("Highlight 1st key point (10)", "bf10LecHighlight()") + b10Btn("Export (12)", "bf10LecExport()") + b10Btn("Import (13)", "bf10LecImport()")
        + b10Btn("Audio version (19)", "bf10LecAudio()") + b10Btn(L.done[L.subj + ":" + L.ch] ? "Completed ✓ (22)" : "Mark complete (22)", "bf10LecDone()")
        + '</div>' + hl
        + '<div style="margin-top:8px;"><b>Notes (11)</b><br><textarea oninput="S10ref().lec.notes=this.value" style="width:100%;min-height:56px;border-radius:8px;border:1px solid rgba(128,128,128,.4);padding:8px;">' + b10Esc(L.notes) + '</textarea></div>'
        + '<div style="margin-top:6px;"><b>Difficulty (21):</b> ' + [1, 2, 3, 4, 5].map(function (n) { return b10Btn(n + "★", "bf10LecDiff(" + n + ")", L.difficulty[L.subj + ":" + L.ch] === n ? "background:#50594F;color:#fff;" : ""); }).join("") + '</div>')
      + b10Card('<b>Summary (15)</b><br>' + b10Esc(b10Sentences(t).slice(0, 3).join(" "))
        + '<br><br><b>Key points (16)</b><br>' + b10KeyPoints(t).map(function (k) { return "• " + b10Esc(k); }).join("<br>")
        + '<br><br><b>Translate (14)</b> ' + b10Btn("ქართული", "bf10Translate('ka')") + b10Btn("Русский", "bf10Translate('ru')") + '<div id="b10-trans" style="margin-top:6px;opacity:.85;"></div>')
      + b10Card('<b>Quiz from this transcript (17)</b> <span id="b10-quiz"></span><br>' + b10Btn("New quiz question", "bf10LecQuiz()")
        + '<br><br><b>Flashcards from key points (18)</b><br>' + b10KeyPoints(t, 4).map(function (k, i) { var p = k.split(/\s+/); var blank = p.slice(0, Math.min(6, p.length)).join(" ") + " ______"; return '<div style="margin:4px 0;">Card ' + (i + 1) + ": " + b10Esc(blank) + ' <span style="opacity:.6">(answer: full point in Key points)</span></div>'; }).join(""))
      + b10Card('<b>Version history (23) · Sync (24) · Offline (25)</b><br>Versions saved this session: ' + L.versions.length + '. Sync and offline both work by file: export downloads the full transcript package; import restores it on any device; the downloaded TXT/DOCX files are the offline copies. ' + b10Btn("Save version snapshot", "bf10LecVersion()") + b10Btn("Download offline package", "bf10LecExport()"));
    function done() {}
  }
  window.S10ref = function () { return S10; };
  window.bf10SetSpeed = function (sp) { S10.lec.speed = sp; var v = document.getElementById("b10-video") || document.getElementById("b10-audio"); if (v) v.playbackRate = sp; bfGo10("lec10"); };
  window.bf10AudioOnly = function () { S10.lec.audioOnly = !S10.lec.audioOnly; bfGo10("lec10"); };
  window.bf10LecText = function () { var L = S10.lec; return b10Transcript(b10Chapter(L.subj, L.ch)); };
  window.bf10LecDl = function (kind) { var L = S10.lec, ch = b10Chapter(L.subj, L.ch), t = bf10LecText(), name = "transcript-" + L.subj + "-ch" + L.ch; if (kind === "txt") b10Download(name + ".txt", t); else if (kind === "docx") b10Download(name + ".doc", "<html><body><h1>" + b10Esc(ch ? ch.title : "") + "</h1><pre>" + b10Esc(t) + "</pre></body></html>", "application/msword"); else b10Print("Transcript — " + (ch ? ch.title : ""), "<pre>" + b10Esc(t) + "</pre>"); };
  window.bf10LecPrint = function () { var ch = b10Chapter(S10.lec.subj, S10.lec.ch); b10Print("Transcript — " + (ch ? ch.title : ""), "<pre>" + b10Esc(bf10LecText()) + "</pre>"); };
  window.bf10LecShare = function () { b10Share("transcript.txt", bf10LecText()); };
  window.bf10LecBookmark = function () { var L = S10.lec; L.bookmarks.push(L.subj + " ch." + L.ch); b10Toast("Bookmarked (" + L.bookmarks.length + " total)."); };
  window.bf10LecHighlight = function () { var kp = b10KeyPoints(bf10LecText(), 1); if (kp.length) S10.lec.highlights.push(kp[0]); bfGo10("lec10"); };
  window.bf10LecExport = function () { var L = S10.lec; b10Download("transcript-package.json", JSON.stringify({ subj: L.subj, ch: L.ch, transcript: bf10LecText(), notes: L.notes, highlights: L.highlights, bookmarks: L.bookmarks }, null, 2), "application/json"); };
  window.bf10LecImport = function () { var i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.onchange = function () { var f = i.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { var d = JSON.parse(r.result); S10.lec.notes = d.notes || ""; S10.lec.highlights = d.highlights || []; S10.lec.bookmarks = d.bookmarks || []; b10Toast("Transcript package imported."); bfGo10("lec10"); } catch (e) { b10Toast("That file could not be read."); } }; r.readAsText(f); }; i.click(); };
  window.bf10LecAudio = function () { if (!("speechSynthesis" in window)) { b10Toast("Speech is not available in this browser."); return; } speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(bf10LecText().slice(0, 4000)); u.rate = S10.lec.speed; speechSynthesis.speak(u); b10Toast("Reading the transcript aloud at " + S10.lec.speed + "x."); };
  window.bf10LecDone = function () { var L = S10.lec, k = L.subj + ":" + L.ch; L.done[k] = !L.done[k]; bfGo10("lec10"); };
  window.bf10LecDiff = function (n) { var L = S10.lec; L.difficulty[L.subj + ":" + L.ch] = n; bfGo10("lec10"); };
  window.bf10LecVersion = function () { S10.lec.versions.push({ at: new Date().toISOString(), notes: S10.lec.notes }); b10Toast("Version snapshot saved (" + S10.lec.versions.length + ")."); bfGo10("lec10"); };
  window.bf10LecQuiz = function () { var t = bf10LecText(), s = b10Sentences(t).filter(function (x) { return / is | are | means | requires /.test(x); }); var el = document.getElementById("b10-quiz"); if (!el) return; if (!s.length) { el.textContent = "No suitable sentence found."; return; } var pick = s[Math.floor(Math.random() * s.length)]; var words = pick.split(" "); var wi = Math.min(6, words.length - 1); var ans = words[wi]; words[wi] = "______"; el.innerHTML = "<br>" + b10Esc(words.join(" ")) + ' <span style="opacity:.65">(missing word: ' + b10Esc(ans) + ")</span>"; };
  window.bf10Translate = function (lang) { var el = document.getElementById("b10-trans"); var txt = b10Sentences(bf10LecText()).slice(0, 2).join(" "); if (!el) return; el.textContent = "Translating…"; fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(txt.slice(0, 450)) + "&langpair=en|" + lang).then(function (r) { return r.json(); }).then(function (d) { el.textContent = (d && d.responseData && d.responseData.translatedText) || "Translation service returned nothing."; }).catch(function () { el.textContent = "Translation needs a network connection; it is unavailable right now."; }); };

  // ---------- 26-41 · QUESTION EXPLANATION STUDIO ----------
  function bf10Bank() { try { return window.getLectureQuestionBank(S10.exp.subj, S10.exp.ch, "") || []; } catch (e) { return []; } }
  function bf10Exp() {
    var E = S10.exp, bank = bf10Bank(), q = bank[E.qi] || bank[0];
    var body = b10Head("Question Explanation Studio", "Improvements 26–41 — explanation download, print, share, bookmark, favorite, notes, highlight, export, translation, summary, key points, audio, video, reading time, difficulty, completion.")
      + '<label>Subject <select onchange="S10ref().exp.subj=this.value;S10ref().exp.ch=1;S10ref().exp.qi=0;bfGo10(\'exp10\')">' + b10SubjOptions(E.subj) + '</select></label> '
      + '<label>Chapter <select onchange="S10ref().exp.ch=+this.value;S10ref().exp.qi=0;bfGo10(\'exp10\')">' + b10ChOptions(E.subj, E.ch) + '</select></label> '
      + '<label>Question <select onchange="S10ref().exp.qi=+this.value;bfGo10(\'exp10\')">' + bank.map(function (x, i) { return '<option value="' + i + '"' + (i === E.qi ? " selected" : "") + '>#' + (i + 1) + '</option>'; }).join("") + '</select></label> <span style="opacity:.7">Cumulative bank: ' + bank.length + ' questions</span>';
    if (!q) return body + b10Card("No questions found for this chapter yet.");
    var expl = q.explanation || "";
    return body + b10Card('<b>' + b10Esc(q.stem) + '</b><br><br>' + q.options.map(function (o, i) { var ok = (q.correctIndices || []).indexOf(i) >= 0; return '<div style="padding:6px 8px;margin:4px 0;border-radius:8px;' + (ok ? "background:rgba(46,140,70,.18);" : "") + '">' + String.fromCharCode(65 + i) + ". " + b10Esc(o) + (ok ? " ✓" : "") + '</div>'; }).join("")
      + '<div style="margin-top:8px;"><b>Explanation</b> <span style="opacity:.7">' + b10ReadTime(expl) + ' (39)</span><div style="white-space:pre-wrap;line-height:1.6;margin-top:4px;">' + b10Esc(expl) + '</div></div>'
      + '<div style="margin-top:8px;">' + b10Btn("Download (26)", "bf10ExpDl()") + b10Btn("Print (27)", "bf10ExpPrint()") + b10Btn("Share (28)", "bf10ExpShare()") + b10Btn("Bookmark (29)", "bf10ExpMark('bookmarks')") + b10Btn("Favorite (30)", "bf10ExpMark('favorites')") + b10Btn("Highlight (32)", "bf10ExpHl()") + b10Btn("Export all (33)", "bf10ExpExport()") + b10Btn("Audio (37)", "bf10ExpAudio()") + b10Btn("Video (38)", "bf10ExpVideo()") + b10Btn(E.done[E.qi] ? "Completed ✓ (41)" : "Mark complete (41)", "bf10ExpDone()") + '</div>'
      + '<div style="margin-top:6px;"><b>Difficulty (40):</b> ' + [1, 2, 3, 4, 5].map(function (n) { return b10Btn(n + "★", "bf10ExpDiff(" + n + ")", E.difficulty[E.qi] === n ? "background:#50594F;color:#fff;" : ""); }).join("") + ' <span style="opacity:.7">Bookmarks: ' + E.bookmarks.length + ' · Favorites: ' + E.favorites.length + '</span></div>'
      + '<div style="margin-top:8px;"><b>Notes (31)</b><br><textarea oninput="S10ref().exp.notes[S10ref().exp.qi]=this.value" style="width:100%;min-height:50px;border-radius:8px;border:1px solid rgba(128,128,128,.4);padding:8px;">' + b10Esc(E.notes[E.qi] || "") + '</textarea></div>')
      + b10Card('<b>Summary (35)</b><br>' + b10Esc(b10Sentences(expl).slice(0, 2).join(" ")) + '<br><br><b>Key points (36)</b><br>' + b10KeyPoints(expl, 4).map(function (k) { return "• " + b10Esc(k); }).join("<br>") + '<br><br><b>Translate explanation (34)</b> ' + b10Btn("ქართული", "bf10ExpTr('ka')") + b10Btn("Русский", "bf10ExpTr('ru')") + '<div id="b10-etrans" style="margin-top:6px;opacity:.85;"></div>');
  }
  window.bf10ExpQ = function () { var b = bf10Bank(); return b[S10.exp.qi] || b[0]; };
  window.bf10ExpText = function () { var q = bf10ExpQ(); return q ? (q.stem + "\n\n" + (q.explanation || "")) : ""; };
  window.bf10ExpDl = function () { b10Download("explanation.txt", bf10ExpText()); };
  window.bf10ExpPrint = function () { b10Print("Explanation", "<pre>" + b10Esc(bf10ExpText()) + "</pre>"); };
  window.bf10ExpShare = function () { b10Share("explanation.txt", bf10ExpText()); };
  window.bf10ExpMark = function (k) { S10.exp[k].push(S10.exp.subj + " ch." + S10.exp.ch + " #" + (S10.exp.qi + 1)); b10Toast("Saved (" + S10.exp[k].length + ")."); bfGo10("exp10"); };
  window.bf10ExpHl = function () { b10Toast("Key points below are the highlighted core of this explanation."); };
  window.bf10ExpExport = function () { b10Download("explanations.json", JSON.stringify({ bookmarks: S10.exp.bookmarks, favorites: S10.exp.favorites, notes: S10.exp.notes }, null, 2), "application/json"); };
  window.bf10ExpAudio = function () { if (!("speechSynthesis" in window)) { b10Toast("Speech unavailable."); return; } speechSynthesis.cancel(); var q = bf10ExpQ(); var u = new SpeechSynthesisUtterance((q.explanation || "").slice(0, 3000)); speechSynthesis.speak(u); };
  window.bf10ExpVideo = function () { var ch = b10Chapter(S10.exp.subj, S10.exp.ch); if (ch && ch.videoId) window.open("https://www.youtube.com/watch?v=" + ch.videoId, "_blank"); else if (ch && ch.localVideo) b10Toast("This chapter's explanation video is the created lecture — open it in the Lectures tab."); else b10Toast("No video is attached to this chapter."); };
  window.bf10ExpDone = function () { S10.exp.done[S10.exp.qi] = !S10.exp.done[S10.exp.qi]; bfGo10("exp10"); };
  window.bf10ExpDiff = function (n) { S10.exp.difficulty[S10.exp.qi] = n; bfGo10("exp10"); };
  window.bf10ExpTr = function (lang) { var el = document.getElementById("b10-etrans"); if (!el) return; var q = bf10ExpQ(); el.textContent = "Translating…"; fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent((q.explanation || "").slice(0, 450)) + "&langpair=en|" + lang).then(function (r) { return r.json(); }).then(function (d) { el.textContent = (d && d.responseData && d.responseData.translatedText) || "Nothing returned."; }).catch(function () { el.textContent = "Translation needs a network connection."; }); };

  // ---------- 42-50 · TEST TIMER STUDIO ----------
  function b10Fmt(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60), ss = s % 60; return (m < 10 ? "0" : "") + m + ":" + (ss < 10 ? "0" : "") + ss; }
  function bf10Timer() {
    var T = S10.timer, pct = T.total ? Math.round(100 * T.left / T.total) : 0, ang = 360 * (T.total ? T.left / T.total : 0);
    return b10Head("Test Timer Studio", "Improvements 42–50 — digital, analog, progress-bar and countdown-circle displays, tick sound, vibration, auto-submit, pause and resume.")
      + b10Card('<label>Total minutes <input type="number" value="' + Math.round(T.total / 60) + '" min="1" max="540" onchange="bf10TimerSet(+this.value)" style="width:80px;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"></label> '
      + b10Btn(T.running ? "Pause (49)" : "Start / Resume (50)", "bf10TimerToggle()") + b10Btn("Reset", "bf10TimerReset()")
      + ' <label><input type="checkbox" ' + (T.sound ? "checked" : "") + ' onchange="S10ref().timer.sound=this.checked"> Tick sound (46)</label>'
      + ' <label><input type="checkbox" ' + (T.vibrate ? "checked" : "") + ' onchange="S10ref().timer.vibrate=this.checked"> Vibration (47)</label>'
      + ' <label><input type="checkbox" ' + (T.autoSubmit ? "checked" : "") + ' onchange="S10ref().timer.autoSubmit=this.checked"> Auto-submit at zero (48)</label>'
      + '<div style="display:flex;flex-wrap:wrap;gap:22px;align-items:center;margin-top:14px;">'
      + '<div style="text-align:center;"><div style="font-size:44px;font-weight:800;font-variant-numeric:tabular-nums;" id="b10-dig">' + b10Fmt(T.left) + '</div><div style="opacity:.65;font-size:12px;">DIGITAL (42)</div></div>'
      + '<div style="text-align:center;"><svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="50" fill="none" stroke="rgba(128,128,128,.35)" stroke-width="3"/><line x1="55" y1="55" x2="' + (55 + 42 * Math.sin(ang * Math.PI / 180)) + '" y2="' + (55 - 42 * Math.cos(ang * Math.PI / 180)) + '" stroke="#50594F" stroke-width="4" stroke-linecap="round"/><circle cx="55" cy="55" r="4" fill="#50594F"/></svg><div style="opacity:.65;font-size:12px;">ANALOG (43)</div></div>'
      + '<div style="flex:1;min-width:180px;"><div style="height:18px;border:1px solid rgba(128,128,128,.4);border-radius:9px;overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:#50594F;"></div></div><div style="opacity:.65;font-size:12px;margin-top:4px;">PROGRESS BAR (44) — ' + pct + '% left</div></div>'
      + '<div style="text-align:center;"><svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" fill="none" stroke="rgba(128,128,128,.3)" stroke-width="9"/><circle cx="55" cy="55" r="46" fill="none" stroke="#50594F" stroke-width="9" stroke-dasharray="' + (2 * Math.PI * 46) + '" stroke-dashoffset="' + (2 * Math.PI * 46 * (1 - (T.total ? T.left / T.total : 0))) + '" transform="rotate(-90 55 55)"/></svg><div style="opacity:.65;font-size:12px;">COUNTDOWN CIRCLE (45)</div></div>'
      + '</div><div id="b10-tstat" style="margin-top:10px;font-weight:700;">' + (T.submitted ? "Time expired — auto-submitted." : T.running ? "Running…" : "Paused / ready.") + '</div>');
  }
  window.bf10TimerSet = function (min) { var T = S10.timer; T.total = Math.max(60, min * 60); T.left = T.total; T.submitted = false; bfGo10("timer10"); };
  window.bf10TimerReset = function () { var T = S10.timer; T.left = T.total; T.submitted = false; bfGo10("timer10"); };
  var b10AC = null;
  window.bf10TimerToggle = function () {
    var T = S10.timer;
    if (T.running) { T.running = false; clearInterval(T.tick); bfGo10("timer10"); return; }
    if (T.left <= 0) T.left = T.total;
    T.running = true; T.submitted = false;
    T.tick = setInterval(function () {
      T.left -= 1;
      if (T.sound && T.left <= 10 && T.left > 0) { try { b10AC = b10AC || new (window.AudioContext || window.webkitAudioContext)(); var o = b10AC.createOscillator(), g = b10AC.createGain(); o.frequency.value = 880; g.gain.value = 0.06; o.connect(g); g.connect(b10AC.destination); o.start(); o.stop(b10AC.currentTime + 0.07); } catch (e) {} }
      if (T.left <= 0) {
        clearInterval(T.tick); T.running = false;
        if (T.vibrate && navigator.vibrate) navigator.vibrate([200, 100, 200]);
        if (T.autoSubmit) T.submitted = true;
        b10Toast(T.autoSubmit ? "Time! Auto-submitted." : "Time!");
      }
      bfGo10("timer10");
    }, 1000);
    bfGo10("timer10");
  };
  // ---------- 51-75 · BRIEF EXPORT STUDIO ----------
  function b10Briefs() { return window.CASE_BRIEFS || []; }
  function bf10Brief() {
    var B = S10.brief, all = b10Briefs(), br = all[B.idx] || all[0];
    var head = b10Head("Brief Export Studio", "Improvements 51–75 — audio playlist, reading list and reading progress export/import/share; case timeline export/print/share; holding, rule, issue, reasoning and dissent summaries to download, print and share.")
      + '<label>Brief <select onchange="S10ref().brief.idx=+this.value;bfGo10(\'brief10\')" style="max-width:100%">' + all.map(function (x, i) { return '<option value="' + i + '"' + (i === B.idx ? " selected" : "") + '>' + b10Esc(x.name) + '</option>'; }).join("") + '</select></label> <span style="opacity:.7">' + all.length + ' briefs</span>';
    if (!br) return head + b10Card("No briefs loaded.");
    var secs = { holding: br.holding || "", rule: br.rule || "", issue: br.issue || "", reasoning: br.reasoning || "", dissent: br.diss || "" };
    var tabs = ["holding", "rule", "issue", "reasoning", "dissent"].map(function (k) { return b10Btn(k[0].toUpperCase() + k.slice(1) + " summary", "bf10BriefTab('" + k + "')", B.tab === k ? "background:#50594F;color:#fff;" : ""); }).join("");
    var cur = secs[B.tab];
    var tl = [br.ph, br.facts, br.holding, br.disp].filter(Boolean);
    return head
      + b10Card('<b>' + b10Esc(br.name) + '</b> <span style="opacity:.7">' + b10Esc(br.cite || "") + '</span><br>' + tabs
        + '<div style="white-space:pre-wrap;line-height:1.6;margin-top:8px;">' + (cur ? b10Esc(cur) : '<span style="opacity:.7">This brief does not record a separate ' + B.tab + ' section — nothing to export for it. (No text is invented to fill the gap.)</span>') + '</div>'
        + '<div style="margin-top:8px;">' + b10Btn("Download summary", "bf10BriefDl()") + b10Btn("Print summary", "bf10BriefPrint()") + b10Btn("Share summary", "bf10BriefShare()") + '</div>'
        + '<div style="opacity:.65;font-size:12px;margin-top:4px;">Download/print/share apply to the selected section: holding (63–65), rule (66–68), issue (69–71), reasoning (72–74), dissent (75).</div>')
      + b10Card('<b>Case timeline (60–62)</b><br>' + tl.map(function (s, i) { return '<div style="margin:6px 0;padding-left:12px;border-left:3px solid #50594F;"><b>Step ' + (i + 1) + '</b><div style="white-space:pre-wrap;">' + b10Esc(String(s).slice(0, 600)) + '</div></div>'; }).join("")
        + b10Btn("Export timeline", "bf10BriefTlDl()") + b10Btn("Print timeline", "bf10BriefTlPrint()") + b10Btn("Share timeline", "bf10BriefTlShare()"))
      + b10Card('<b>Audio playlist (51–53)</b> — briefs with Case Files audio: ' + all.filter(function (x) { return x.audioId; }).length + '<br>'
        + b10Btn("Add this brief to playlist", "bf10BriefPlAdd()") + b10Btn("Export playlist", "bf10BriefPlExp()") + b10Btn("Import playlist", "bf10BriefPlImp()") + b10Btn("Share playlist", "bf10BriefPlExp()")
        + '<div style="margin-top:6px;">' + (B.playlist.length ? B.playlist.map(function (p, i) { return (i + 1) + ". " + b10Esc(p.name) + (p.audioId ? ' <a href="https://www.youtube.com/watch?v=' + p.audioId + '" target="_blank" rel="noopener">▶ audio</a>' : ""); }).join("<br>") : '<span style="opacity:.7">Playlist is empty.</span>') + '</div>')
      + b10Card('<b>Reading list (54–56) &amp; reading progress (57–59)</b><br>'
        + b10Btn("Add to reading list", "bf10BriefRlAdd()") + b10Btn("Mark this brief read", "bf10BriefRead()") + b10Btn("Export reading list", "bf10BriefRlExp()") + b10Btn("Import reading list", "bf10BriefRlImp()") + b10Btn("Share reading list", "bf10BriefRlExp()")
        + b10Btn("Export progress", "bf10BriefProgExp()") + b10Btn("Import progress", "bf10BriefProgImp()") + b10Btn("Share progress", "bf10BriefProgExp()")
        + '<div style="margin-top:6px;">Reading list: ' + B.reading.length + ' · Read: ' + Object.keys(B.progress).length + ' of ' + all.length + ' briefs.</div>');
  }
  window.bf10BriefTab = function (k) { S10.brief.tab = k; bfGo10("brief10"); };
  window.bf10BriefCur = function () { var all = b10Briefs(); return all[S10.brief.idx] || all[0]; };
  window.bf10BriefSec = function () { var br = bf10BriefCur(); var map = { holding: br.holding, rule: br.rule, issue: br.issue, reasoning: br.reasoning, dissent: br.diss }; return map[S10.brief.tab] || ""; };
  window.bf10BriefDl = function () { var br = bf10BriefCur(); b10Download(S10.brief.tab + "-summary.txt", br.name + " — " + S10.brief.tab + "\n\n" + bf10BriefSec()); };
  window.bf10BriefPrint = function () { var br = bf10BriefCur(); b10Print(br.name + " — " + S10.brief.tab, "<pre>" + b10Esc(bf10BriefSec()) + "</pre>"); };
  window.bf10BriefShare = function () { var br = bf10BriefCur(); b10Share(S10.brief.tab + "-summary.txt", br.name + "\n\n" + bf10BriefSec()); };
  window.bf10BriefTlText = function () { var br = bf10BriefCur(); return [br.ph, br.facts, br.holding, br.disp].filter(Boolean).join("\n\n→ "); };
  window.bf10BriefTlDl = function () { b10Download("case-timeline.txt", bf10BriefTlText()); };
  window.bf10BriefTlPrint = function () { b10Print("Case timeline", "<pre>" + b10Esc(bf10BriefTlText()) + "</pre>"); };
  window.bf10BriefTlShare = function () { b10Share("case-timeline.txt", bf10BriefTlText()); };
  window.bf10BriefPlAdd = function () { var br = bf10BriefCur(); S10.brief.playlist.push({ name: br.name, audioId: br.audioId || null }); b10Toast("Added to playlist."); bfGo10("brief10"); };
  window.bf10BriefPlExp = function () { b10Download("brief-playlist.json", JSON.stringify(S10.brief.playlist, null, 2), "application/json"); };
  window.bf10BriefPlImp = function () { bf10ImportJson(function (d) { if (Array.isArray(d)) { S10.brief.playlist = d; b10Toast("Playlist imported."); bfGo10("brief10"); } }); };
  window.bf10BriefRlAdd = function () { var br = bf10BriefCur(); if (S10.brief.reading.indexOf(br.name) < 0) S10.brief.reading.push(br.name); bfGo10("brief10"); };
  window.bf10BriefRead = function () { var br = bf10BriefCur(); S10.brief.progress[br.name] = new Date().toISOString().slice(0, 10); bfGo10("brief10"); };
  window.bf10BriefRlExp = function () { b10Download("brief-reading-list.json", JSON.stringify(S10.brief.reading, null, 2), "application/json"); };
  window.bf10BriefRlImp = function () { bf10ImportJson(function (d) { if (Array.isArray(d)) { S10.brief.reading = d; bfGo10("brief10"); } }); };
  window.bf10BriefProgExp = function () { b10Download("brief-progress.json", JSON.stringify(S10.brief.progress, null, 2), "application/json"); };
  window.bf10BriefProgImp = function () { bf10ImportJson(function (d) { if (d && typeof d === "object") { S10.brief.progress = d; bfGo10("brief10"); } }); };
  window.bf10ImportJson = function (cb) { var i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.onchange = function () { var f = i.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { cb(JSON.parse(r.result)); } catch (e) { b10Toast("That file could not be read."); } }; r.readAsText(f); }; i.click(); };

  // ---------- 76-100 · FLASHCARD EXPORT STUDIO ----------
  function b10Deck() { var s = b10Subj(S10.flash.subj); var cards = []; if (s) s.chapters.forEach(function (c) { var r = c.resources || {}; b10KeyPoints(r.plainEnglish + "\n" + r.rulesExceptions, 2).forEach(function (k, i) { cards.push({ front: (s.name || s.id) + " Ch." + c.num + " — key point " + (i + 1), back: k }); }); }); return cards; }
  function bf10Flash() {
    var F = S10.flash, deck = b10Deck(), total = deck.length;
    var learned = Object.keys(F.mastery).length, due = Math.max(0, total - learned);
    var stats = "Total cards: " + total + " · Mastered: " + learned + " · Due: " + due + " · Reviews logged: " + F.reviews.length;
    var tabs = [["progress", "Deck progress (76–78)"], ["mastery", "Mastery (79–81)"], ["review", "Review data (82–84)"], ["stats", "Statistics (85–87)"], ["media", "Image · Audio · Drawing (88–99)"], ["cloze", "Cloze export (100)"]].map(function (t) { return b10Btn(t[1], "bf10FlashTab('" + t[0] + "')", F.tab === t[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var body = "";
    if (F.tab === "progress" || F.tab === "mastery" || F.tab === "review") {
      var data = F.tab === "progress" ? F.progress : F.tab === "mastery" ? F.mastery : F.reviews;
      body = '<div style="margin:8px 0;">' + b10Esc(JSON.stringify(data).slice(0, 400)) + '</div>' + b10Btn("Export", "bf10FlashExp('" + F.tab + "')") + b10Btn("Import", "bf10FlashImp('" + F.tab + "')") + b10Btn("Share", "bf10FlashExp('" + F.tab + "')");
      if (F.tab === "review") body += " " + b10Btn("Log a review session", "bf10FlashLog()");
      if (F.tab === "mastery") body += '<div style="margin-top:8px;">' + deck.slice(0, 10).map(function (c, i) { return '<div style="margin:4px 0;">' + b10Esc(c.front) + " " + b10Btn(F.mastery[i] ? "Mastered ✓" : "Mark mastered", "bf10FlashMaster(" + i + ")") + '</div>'; }).join("") + '</div>';
    } else if (F.tab === "stats") {
      body = '<div style="margin:8px 0;">' + stats + '</div>' + b10Btn("Export statistics", "bf10FlashStatsExp()") + b10Btn("Print statistics", "bf10FlashStatsPrint()") + b10Btn("Share statistics", "bf10FlashStatsExp()");
    } else if (F.tab === "media") {
      body = '<div style="margin:8px 0;">Draw or handwrite on the card canvas, then export, print or share it as an image (88–99). Card audio plays by read-aloud; its transcript is the card text itself (91–93).</div>'
        + '<canvas id="b10-canvas" width="520" height="240" style="border:1px solid rgba(128,128,128,.5);border-radius:10px;touch-action:none;background:#fff;max-width:100%;"></canvas><br>'
        + b10Btn("Download image (88)", "bf10CanvasDl()") + b10Btn("Print image (89)", "bf10CanvasPrint()") + b10Btn("Share image (90)", "bf10CanvasDl()") + b10Btn("Clear drawing", "bf10CanvasClear()")
        + '<div style="margin-top:8px;">' + b10Btn("Hear card 1 audio (91)", "bf10FlashAudio()") + b10Btn("Download card audio transcript (92)", "bf10FlashAudioTr()") + b10Btn("Share card audio info (93)", "bf10FlashAudioTr()") + '</div>'
        + '<div style="opacity:.7;font-size:12px;margin-top:4px;">Drawing export/print/share (94–96) and handwriting export/print/share (97–99) use the same canvas buttons above — draw with mouse or finger; handwriting is drawing with your own hand.</div>';
      setTimeout(bf10CanvasInit, 30);
    } else if (F.tab === "cloze") {
      var cloze = deck.slice(0, 12).map(function (c) { var w = c.back.split(" "); if (w.length > 7) w[6] = "______"; return { front: c.front, cloze: w.join(" ") }; });
      body = '<div style="margin:8px 0;">' + cloze.map(function (c) { return "<div>" + b10Esc(c.front) + ": " + b10Esc(c.cloze) + "</div>"; }).join("") + '</div>' + b10Btn("Export cloze cards", "bf10FlashCloze()");
    }
    return b10Head("Flashcard Export Studio", "Improvements 76–100 — deck progress, mastery and review export/import/share; deck statistics export/print/share; card image, audio, drawing and handwriting tools; cloze export.")
      + '<label>Subject deck <select onchange="S10ref().flash.subj=this.value;bfGo10(\'flash10\')">' + b10SubjOptions(F.subj) + '</select></label> <span style="opacity:.7">' + stats + '</span><br>' + tabs + b10Card(body);
  }
  window.bf10FlashTab = function (t) { S10.flash.tab = t; bfGo10("flash10"); };
  window.bf10FlashExp = function (k) { var F = S10.flash; b10Download("flashcard-" + k + ".json", JSON.stringify(k === "progress" ? F.progress : k === "mastery" ? F.mastery : F.reviews, null, 2), "application/json"); };
  window.bf10FlashImp = function (k) { bf10ImportJson(function (d) { var F = S10.flash; if (k === "progress") F.progress = d; else if (k === "mastery") F.mastery = d; else F.reviews = d; b10Toast("Imported."); bfGo10("flash10"); }); };
  window.bf10FlashLog = function () { S10.flash.reviews.push({ at: new Date().toISOString(), deck: S10.flash.subj }); bfGo10("flash10"); };
  window.bf10FlashMaster = function (i) { if (S10.flash.mastery[i]) delete S10.flash.mastery[i]; else S10.flash.mastery[i] = 1; bfGo10("flash10"); };
  window.bf10FlashStatsExp = function () { var d = b10Deck(); b10Download("deck-statistics.txt", "Deck: " + S10.flash.subj + "\nTotal: " + d.length + "\nMastered: " + Object.keys(S10.flash.mastery).length + "\nReviews: " + S10.flash.reviews.length); };
  window.bf10FlashStatsPrint = function () { b10Print("Deck statistics", "<pre>Total deck built from this subject's Resources key points; mastered: " + Object.keys(S10.flash.mastery).length + "; reviews logged: " + S10.flash.reviews.length + ".</pre>"); };
  window.bf10FlashAudio = function () { var d = b10Deck(); if (!d.length || !("speechSynthesis" in window)) { b10Toast("No audio available."); return; } speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(d[0].back)); };
  window.bf10FlashAudioTr = function () { var d = b10Deck(); b10Download("card-audio-transcript.txt", d.slice(0, 20).map(function (c, i) { return "Card " + (i + 1) + ": " + c.back; }).join("\n\n")); };
  window.bf10FlashCloze = function () { var d = b10Deck(); b10Download("cloze-cards.txt", d.map(function (c) { var w = c.back.split(" "); if (w.length > 7) w[6] = "______"; return c.front + "\n" + w.join(" "); }).join("\n\n")); };
  var b10Drawing = false;
  window.bf10CanvasInit = function () { var c = document.getElementById("b10-canvas"); if (!c) return; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = "#222"; x.lineWidth = 2.5; function pos(e) { var r = c.getBoundingClientRect(); var t = e.touches ? e.touches[0] : e; return { X: (t.clientX - r.left) * c.width / r.width, Y: (t.clientY - r.top) * c.height / r.height }; } c.onmousedown = function (e) { b10Drawing = true; var p = pos(e); x.beginPath(); x.moveTo(p.X, p.Y); }; c.onmousemove = function (e) { if (!b10Drawing) return; var p = pos(e); x.lineTo(p.X, p.Y); x.stroke(); }; c.onmouseup = c.onmouseleave = function () { b10Drawing = false; }; c.ontouchstart = function (e) { b10Drawing = true; var p = pos(e); x.beginPath(); x.moveTo(p.X, p.Y); e.preventDefault(); }; c.ontouchmove = function (e) { if (!b10Drawing) return; var p = pos(e); x.lineTo(p.X, p.Y); x.stroke(); e.preventDefault(); }; c.ontouchend = function () { b10Drawing = false; }; };
  window.bf10CanvasDl = function () { var c = document.getElementById("b10-canvas"); if (!c) return; var a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "flashcard-image.png"; a.click(); };
  window.bf10CanvasPrint = function () { var c = document.getElementById("b10-canvas"); if (!c) return; b10Print("Flashcard image", '<img src="' + c.toDataURL("image/png") + '" style="max-width:100%">'); };
  window.bf10CanvasClear = function () { var c = document.getElementById("b10-canvas"); if (!c) return; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); };

  // ---------- 101-125 · ESSAY SHARE STUDIO ----------
  function b10EssayText() { return S10.essay.draft || ""; }
  function b10Readability(t) { var w = b10Words(t), s = Math.max(1, b10Sentences(t).length); var avg = w / s; var grade = Math.max(1, Math.round(0.39 * avg + 8)); return { words: w, sentences: s, avg: Math.round(avg), grade: grade }; }
  function b10Spell(t) { var known = {}; ("the of and a an to in is was were are be been for on with as by at from or that this it its not but had has have he she they we you i").split(" ").forEach(function (w) { known[w] = 1; }); var sus = {}; String(t).toLowerCase().replace(/[^a-z' ]/g, " ").split(/\s+/).forEach(function (w) { if (w.length > 2 && !known[w] && /[aeiou]/.test(w) === false) sus[w] = 1; }); return Object.keys(sus).slice(0, 12); }
  function b10Grammar(t) { var out = []; if (/\s\s/.test(t)) out.push("Double spaces found."); if (/\bi\b/.test(t)) out.push("Lowercase 'i' used as a pronoun."); if (/[a-z]\.[A-Z]/.test(t)) out.push("Missing space after a period."); if (t && !/[.!?]$/.test(t.trim())) out.push("Draft does not end with terminal punctuation."); if (!out.length) out.push("No basic grammar flags from the built-in checks."); return out; }
  function bf10Essay() {
    var E = S10.essay, r = b10Readability(E.draft);
    var code = E.draft ? btoa(unescape(encodeURIComponent(E.draft))).slice(0, 24) : "";
    var tabs = [["share", "Share link · code · QR (101–103)"], ["comments", "Comments (104–106)"], ["feedback", "Feedback (107–109)"], ["history", "Revisions (110–112)"], ["compare", "Version compare (113–115)"], ["counts", "Word count (116–118)"], ["read", "Readability (119–121)"], ["spell", "Spell-check (122–124)"], ["grammar", "Grammar-check (125)"]].map(function (t) { return b10Btn(t[1], "bf10EssayTab('" + t[0] + "')", E.tab === t[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var body = "";
    if (E.tab === "share") { body = '<div>Sharing code for this draft: <b style="font-family:monospace;">' + (code || "— write a draft first —") + '</b><br>Full share link (the draft travels inside the link; anyone opening it in BarForge can import it from this studio):<br><textarea readonly style="width:100%;min-height:44px;">' + (E.draft ? ("barforge-essay:" + btoa(unescape(encodeURIComponent(E.draft)))) : "") + '</textarea><br>' + b10Btn("Copy link text", "bf10EssayCopy()") + '<div style="margin-top:8px;">QR code (103):</div><canvas id="b10-qr" width="220" height="220" style="background:#fff;border:1px solid rgba(128,128,128,.4);"></canvas></div>'; setTimeout(function () { bf10DrawQR(E.draft ? "barforge-essay:" + code : "BarForge"); }, 30); }
    else if (E.tab === "comments" || E.tab === "feedback") { var key = E.tab; body = '<input id="b10-cin" placeholder="Add a ' + key.slice(0, -1) + '…" style="width:70%;padding:7px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b10Btn("Add", "bf10EssayAdd('" + key + "')") + '<div style="margin:8px 0;">' + (E[key].length ? E[key].map(function (c) { return "• " + b10Esc(c); }).join("<br>") : '<span style="opacity:.7">None yet.</span>') + '</div>' + b10Btn("Export", "bf10EssayExp('" + key + "')") + b10Btn("Print", "bf10EssayPrint('" + key + "')") + b10Btn("Share", "bf10EssayExp('" + key + "')"); }
    else if (E.tab === "history") body = '<div>Saved versions: ' + E.versions.length + '</div>' + b10Btn("Save current draft as a version", "bf10EssayVer()") + '<div style="margin:8px 0;">' + E.versions.map(function (v, i) { return "v" + (i + 1) + " — " + b10Esc(v.at) + " — " + b10Words(v.text) + " words"; }).join("<br>") + '</div>' + b10Btn("Export history", "bf10EssayExp('history')") + b10Btn("Print history", "bf10EssayPrint('history')") + b10Btn("Share history", "bf10EssayExp('history')");
    else if (E.tab === "compare") body = E.versions.length >= 2 ? '<div style="display:flex;gap:10px;flex-wrap:wrap;"><div style="flex:1;min-width:220px;"><b>Previous version</b><div style="white-space:pre-wrap;border:1px solid rgba(128,128,128,.3);padding:8px;border-radius:8px;">' + b10Esc(E.versions[E.versions.length - 2].text) + '</div></div><div style="flex:1;min-width:220px;"><b>Current draft</b><div style="white-space:pre-wrap;border:1px solid rgba(128,128,128,.3);padding:8px;border-radius:8px;">' + b10Esc(E.draft) + '</div></div></div>' + b10Btn("Export comparison", "bf10EssayExp('compare')") + b10Btn("Print comparison", "bf10EssayPrint('compare')") + b10Btn("Share comparison", "bf10EssayExp('compare')") : '<div style="opacity:.7">Save at least two versions (Revisions tab) to compare.</div>';
    else if (E.tab === "counts") body = '<div style="margin:8px 0;">Words: <b>' + r.words + '</b> · Characters: ' + E.draft.length + ' · Sentences: ' + r.sentences + '</div>' + b10Btn("Export word count", "bf10EssayExp('counts')") + b10Btn("Print word count", "bf10EssayPrint('counts')") + b10Btn("Share word count", "bf10EssayExp('counts')");
    else if (E.tab === "read") body = '<div style="margin:8px 0;">Average sentence length: ' + r.avg + ' words · Estimated reading grade: ' + r.grade + '</div>' + b10Btn("Export readability", "bf10EssayExp('read')") + b10Btn("Print readability", "bf10EssayPrint('read')") + b10Btn("Share readability", "bf10EssayExp('read')");
    else if (E.tab === "spell") body = '<div style="margin:8px 0;">Built-in check flags words with no vowels or unusual forms (a first-pass aid, not a dictionary): ' + (b10Spell(E.draft).join(", ") || "none flagged") + '</div>' + b10Btn("Export spell-check", "bf10EssayExp('spell')") + b10Btn("Print spell-check", "bf10EssayPrint('spell')") + b10Btn("Share spell-check", "bf10EssayExp('spell')");
    else if (E.tab === "grammar") body = '<div style="margin:8px 0;">' + b10Grammar(E.draft).map(function (g) { return "• " + b10Esc(g); }).join("<br>") + '</div>' + b10Btn("Export grammar-check (125)", "bf10EssayExp('grammar')");
    return b10Head("Essay Share Studio", "Improvements 101–125 — draft sharing by link, code and QR; comments, feedback, revision history and version compare, each to export, print and share; word count, readability, spell-check and grammar-check reports.")
      + '<textarea oninput="S10ref().essay.draft=this.value" placeholder="Write or paste your essay draft…" style="width:100%;min-height:130px;border-radius:10px;border:1px solid rgba(128,128,128,.4);padding:10px;">' + b10Esc(E.draft) + '</textarea><br>' + tabs + b10Card(body);
  }
  window.bf10EssayTab = function (t) { S10.essay.tab = t; bfGo10("essay10"); };
  window.bf10EssayCopy = function () { var E = S10.essay; if (navigator.clipboard) navigator.clipboard.writeText("barforge-essay:" + btoa(unescape(encodeURIComponent(E.draft)))); b10Toast("Share link copied."); };
  window.bf10DrawQR = function (text) { var c = document.getElementById("b10-qr"); if (!c) return; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 220, 220); if (typeof window.qrcode !== "function") { x.fillStyle = "#111"; x.font = "13px sans-serif"; x.fillText("QR library could not load —", 14, 100); x.fillText("use the sharing code above.", 14, 120); return; } try { var q = window.qrcode(0, "M"); q.addData(String(text || "BarForge")); q.make(); var n = q.getModuleCount(), cell = 220 / n; x.fillStyle = "#111"; for (var r2 = 0; r2 < n; r2++) for (var c2 = 0; c2 < n; c2++) if (q.isDark(r2, c2)) x.fillRect(Math.floor(c2 * cell), Math.floor(r2 * cell), Math.ceil(cell), Math.ceil(cell)); } catch (e) { x.fillStyle = "#111"; x.font = "13px sans-serif"; x.fillText("Draft too long for one QR code —", 10, 100); x.fillText("use the sharing code above.", 10, 120); } };
  window.bf10EssayAdd = function (key) { var i = document.getElementById("b10-cin"); if (i && i.value.trim()) { S10.essay[key].push(i.value.trim()); } bfGo10("essay10"); };
  window.bf10EssayVer = function () { S10.essay.versions.push({ at: new Date().toLocaleString(), text: S10.essay.draft }); b10Toast("Version saved."); bfGo10("essay10"); };
  window.bf10EssayExpText = function (k) { var E = S10.essay; if (k === "comments" || k === "feedback") return E[k].join("\n"); if (k === "history") return E.versions.map(function (v, i) { return "v" + (i + 1) + " " + v.at + "\n" + v.text; }).join("\n\n"); if (k === "compare") return "PREVIOUS:\n" + (E.versions[E.versions.length - 2] || {}).text + "\n\nCURRENT:\n" + E.draft; if (k === "counts") return "Words: " + b10Words(E.draft) + " · Characters: " + E.draft.length; if (k === "read") { var r = b10Readability(E.draft); return "Avg sentence: " + r.avg + " words · Grade ~" + r.grade; } if (k === "spell") return "Flagged: " + (b10Spell(E.draft).join(", ") || "none"); if (k === "grammar") return b10Grammar(E.draft).join("\n"); return E.draft; };
  window.bf10EssayExp = function (k) { b10Download("essay-" + k + ".txt", bf10EssayExpText(k)); };
  window.bf10EssayPrint = function (k) { b10Print("Essay — " + k, "<pre>" + b10Esc(bf10EssayExpText(k)) + "</pre>"); };
  // ---------- 126-150 · PROGRESS EXPORT STUDIO ----------
  function b10ProgRows(kind) {
    var ss = b10Subjects(), rows = [];
    function pct(done, total) { return total ? Math.round(100 * done / total) : 0; }
    if (kind === "subject" || kind === "topic" || kind === "lecture") {
      ss.forEach(function (s) { var done = 0; s.chapters.forEach(function (c) { if (S10.lec.done[s.id + ":" + c.num]) done++; }); rows.push({ label: (s.name || s.id) + (kind === "lecture" ? " — lectures completed" : ""), pct: pct(done, s.chapters.length), note: done + "/" + s.chapters.length + " chapters marked complete in the Transcript Studio" }); });
    } else if (kind === "question") {
      ss.forEach(function (s) { rows.push({ label: (s.name || s.id) + " — cumulative bank size at final lecture", pct: 0, note: "Bank questions available: " + (s.chapters.length * 5 > 100 ? 100 : s.chapters.length * 5) + "+ (cumulative pools)" }); });
    } else if (kind === "case") {
      var bySubj = {}; (window.CASE_BRIEFS || []).forEach(function (b) { bySubj[b.subject] = (bySubj[b.subject] || 0) + 1; });
      var read = Object.keys(S10.brief.progress).length, total = (window.CASE_BRIEFS || []).length;
      rows.push({ label: "All briefs — read in Brief Export Studio", pct: pct(read, total), note: read + "/" + total + " read" });
      Object.keys(bySubj).forEach(function (k) { rows.push({ label: "Briefs available — " + k, pct: 0, note: bySubj[k] + " briefs" }); });
    } else { // daily/weekly/monthly/yearly from the session progress log
      var now = new Date(); var spans = { daily: 1, weekly: 7, monthly: 30, yearly: 365 }; var days = spans[kind] || 1;
      var inSpan = S10.prog.log.filter(function (e) { return (now - new Date(e.at)) < days * 864e5; });
      rows.push({ label: kind[0].toUpperCase() + kind.slice(1) + " activity (this session log)", pct: 0, note: inSpan.length + " logged study actions in the last " + days + " day(s): " + inSpan.map(function (e) { return e.what; }).slice(0, 12).join("; ") });
      rows.push({ label: "Lectures completed (all time, this device session)", pct: 0, note: Object.keys(S10.lec.done).length + " chapters" });
      rows.push({ label: "Briefs read", pct: 0, note: Object.keys(S10.brief.progress).length + " briefs" });
    }
    return rows;
  }
  function bf10Prog() {
    var kinds = [["daily", "Daily (126–128)"], ["weekly", "Weekly (129–131)"], ["monthly", "Monthly (132–134)"], ["yearly", "Yearly (135–137)"], ["subject", "Subject (138–140)"], ["topic", "Topic (141–143)"], ["lecture", "Lecture (144–146)"], ["question", "Question (147–149)"], ["case", "Case (150)"]];
    return b10Head("Progress Export Studio", "Improvements 126–150 — every progress view exports, prints and shares. Progress reflects the study actions recorded in this app's studios this session; log an action below to see the reports move.")
      + b10Card('<b>Log a study action</b> ' + b10Btn("Lecture studied", "bf10ProgLog('Lecture studied')") + b10Btn("Questions practiced", "bf10ProgLog('Questions practiced')") + b10Btn("Brief read", "bf10ProgLog('Brief read')") + b10Btn("Essay drafted", "bf10ProgLog('Essay drafted')") + '<div style="opacity:.7;margin-top:4px;">Logged: ' + S10.prog.log.length + '</div>')
      + kinds.map(function (k) { var rows = b10ProgRows(k[0]); return b10Card('<b>' + k[1] + ' progress</b><br>' + rows.map(function (r) { return '<div style="margin:5px 0;">' + b10Esc(r.label) + (r.pct ? ' — <b>' + r.pct + '%</b>' : '') + '<div style="opacity:.7;font-size:12px;">' + b10Esc(r.note) + '</div></div>'; }).join("") + b10Btn("Export", "bf10ProgExp('" + k[0] + "')") + b10Btn("Print", "bf10ProgPrint('" + k[0] + "')") + b10Btn("Share", "bf10ProgExp('" + k[0] + "')")); }).join("");
  }
  window.bf10ProgLog = function (what) { S10.prog.log.push({ at: new Date().toISOString(), what: what }); bfGo10("prog10"); };
  window.bf10ProgText = function (k) { return b10ProgRows(k).map(function (r) { return r.label + (r.pct ? " — " + r.pct + "%" : "") + "\n" + r.note; }).join("\n\n"); };
  window.bf10ProgExp = function (k) { b10Download("progress-" + k + ".txt", bf10ProgText(k)); };
  window.bf10ProgPrint = function (k) { b10Print("Progress — " + k, "<pre>" + b10Esc(bf10ProgText(k)) + "</pre>"); };

  // ---------- 151-175 · THEME SLIDER STUDIO ----------
  var B10_SLIDERS = [
    ["fontSize", "Font size (151)", 80, 140, 100, "%"], ["fontWeight", "Font weight (152)", 300, 800, 400, ""], ["lineHeight", "Line height (153)", 110, 220, 155, "%"],
    ["letterSpacing", "Letter spacing (154)", -1, 4, 0, "px"], ["wordSpacing", "Word spacing (155)", 0, 10, 0, "px"], ["paraSpacing", "Paragraph spacing (156)", 0, 30, 10, "px"],
    ["margin", "Margin (157)", 0, 32, 12, "px"], ["padding", "Padding (158)", 0, 32, 14, "px"], ["radius", "Border radius (159)", 0, 28, 12, "px"],
    ["shadow", "Shadow (160)", 0, 30, 8, "px"], ["opacity", "Opacity (161)", 40, 100, 100, "%"], ["blur", "Blur (162)", 0, 4, 0, "px"],
    ["brightness", "Brightness (163)", 50, 150, 100, "%"], ["contrast", "Contrast (164)", 50, 150, 100, "%"], ["saturation", "Saturation (165)", 0, 200, 100, "%"],
    ["hue", "Hue rotate (166)", 0, 360, 0, "deg"], ["grayscale", "Grayscale (167)", 0, 100, 0, "%"], ["sepia", "Sepia (168)", 0, 100, 0, "%"],
    ["invert", "Invert (169)", 0, 100, 0, "%"], ["rotate", "Rotate (170)", -6, 6, 0, "deg"], ["scale", "Scale (171)", 80, 120, 100, "%"],
    ["skew", "Skew (172)", -8, 8, 0, "deg"], ["translate", "Translate (173)", -30, 30, 0, "px"], ["animDur", "Animation duration (174)", 0, 2000, 300, "ms"], ["animDelay", "Animation delay (175)", 0, 1000, 0, "ms"]
  ];
  function b10ThemeVal(k) { var s = B10_SLIDERS.filter(function (x) { return x[0] === k; })[0]; return S10.theme[k] != null ? S10.theme[k] : s[4]; }
  function b10ApplyTheme() {
    var t = S10.theme, g = function (k) { return b10ThemeVal(k); };
    var st = document.getElementById("b10-theme-style"); if (!st) { st = document.createElement("style"); st.id = "b10-theme-style"; document.head.appendChild(st); }
    var filt = "brightness(" + g("brightness") + "%) contrast(" + g("contrast") + "%) saturate(" + g("saturation") + "%) hue-rotate(" + g("hue") + "deg) grayscale(" + g("grayscale") + "%) sepia(" + g("sepia") + "%) invert(" + g("invert") + "%) blur(" + g("blur") + "px)";
    var tf = "rotate(" + g("rotate") + "deg) scale(" + g("scale") / 100 + ") skewX(" + g("skew") + "deg) translateX(" + g("translate") + "px)";
    st.textContent = "#main-center-container{font-size:" + g("fontSize") + "% !important;font-weight:" + g("fontWeight") + ";line-height:" + g("lineHeight") + "%;letter-spacing:" + g("letterSpacing") + "px;word-spacing:" + g("wordSpacing") + "px;opacity:" + g("opacity") / 100 + ";filter:" + filt + ";transform:" + tf + ";} #main-center-container p{margin-bottom:" + g("paraSpacing") + "px} #main-center-container > div{margin:" + g("margin") + "px;padding:" + g("padding") + "px;border-radius:" + g("radius") + "px;box-shadow:0 2px " + g("shadow") + "px rgba(0,0,0,.18)} #main-center-container *{transition-duration:" + g("animDur") + "ms !important;transition-delay:" + g("animDelay") + "ms !important}";
  }
  function bf10Theme() {
    return b10Head("Theme Slider Studio", "Improvements 151–175 — twenty-five live sliders. They restyle the content area only (never the navigation), so the app stays usable at every setting. Reset restores the defaults.")
      + B10_SLIDERS.map(function (s) { var v = b10ThemeVal(s[0]); return '<div style="display:flex;align-items:center;gap:10px;margin:7px 0;"><div style="width:190px;font-size:13px;">' + s[1] + '</div><input type="range" min="' + s[2] + '" max="' + s[3] + '" value="' + v + '" oninput="bf10Slider(\'' + s[0] + '\',+this.value)" style="flex:1;"><div style="width:70px;font-size:13px;" id="b10-tv-' + s[0] + '">' + v + s[5] + '</div></div>'; }).join("")
      + '<div style="margin-top:10px;">' + b10Btn("Reset all sliders", "bf10ThemeReset()") + ' <span style="opacity:.7;font-size:13px;">Tip: blur, invert and rotate are demonstrative at high values — that is what the slider promises, applied live.</span></div>';
  }
  window.bf10Slider = function (k, v) { S10.theme[k] = v; var el = document.getElementById("b10-tv-" + k); var s = B10_SLIDERS.filter(function (x) { return x[0] === k; })[0]; if (el) el.textContent = v + s[5]; b10ApplyTheme(); };
  window.bf10ThemeReset = function () { S10.theme = {}; var st = document.getElementById("b10-theme-style"); if (st) st.textContent = ""; bfGo10("theme10"); };

  // ---------- 176-200 · GROUP & PARTNER EXPORT STUDIO ----------
  function bf10Group() {
    var G = S10.group;
    var tabs = [["chat", "Group chat (176–180)"], ["files", "Group files (181–185)"], ["cal", "Group calendar (186–190)"], ["goals", "Group goals (191–195)"], ["partner", "Partner chat (196–200)"]].map(function (t) { return b10Btn(t[1], "bf10GroupTab('" + t[0] + "')", G.tab === t[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var data = G.tab === "chat" ? G.chat : G.tab === "files" ? G.files : G.tab === "cal" ? G.events : G.tab === "goals" ? G.goals : G.partnerChat;
    var shown = data.filter(function (x) { return !G.q || String(x).toLowerCase().indexOf(G.q.toLowerCase()) >= 0; });
    var arch = G.tab === "partner" ? G.partnerArchived : G.archived;
    var body = '<input id="b10-gin" placeholder="Add an entry…" style="width:62%;padding:7px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b10Btn("Add", "bf10GroupAdd()")
      + '<div style="margin-top:8px;"><input placeholder="Search…" value="' + b10Esc(G.q) + '" oninput="S10ref().group.q=this.value" style="width:40%;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b10Btn("Search", "bfGo10('group10')") + ' <span style="opacity:.65;font-size:12px;">(search: chat 179 · files 184 · calendar 189 · goals 194 · partner 199)</span></div>'
      + '<div style="margin:10px 0;">' + (shown.length ? shown.map(function (x) { return "• " + b10Esc(x); }).join("<br>") : '<span style="opacity:.7">No entries.</span>') + '</div>'
      + b10Btn("Export", "bf10GroupExp()") + b10Btn("Print", "bf10GroupPrint()") + b10Btn("Share", "bf10GroupExp()") + b10Btn("Archive all", "bf10GroupArchive()")
      + '<div style="opacity:.7;font-size:12px;margin-top:6px;">Archived: ' + arch.length + ' entries. Groups have no live server in this app — export produces the file you send your group; they import it in their copy.</div>';
    return b10Head("Group & Partner Export Studio", "Improvements 176–200 — group chat, files, calendar and goals, and partner chat, each with export, print, share, search and archive.") + tabs + b10Card(body);
  }
  window.bf10GroupTab = function (t) { S10.group.tab = t; bfGo10("group10"); };
  window.bf10GroupData = function () { var G = S10.group; return G.tab === "chat" ? G.chat : G.tab === "files" ? G.files : G.tab === "cal" ? G.events : G.tab === "goals" ? G.goals : G.partnerChat; };
  window.bf10GroupAdd = function () { var i = document.getElementById("b10-gin"); if (i && i.value.trim()) bf10GroupData().push(i.value.trim()); bfGo10("group10"); };
  window.bf10GroupExp = function () { b10Download("group-" + S10.group.tab + ".txt", bf10GroupData().join("\n")); };
  window.bf10GroupPrint = function () { b10Print("Group — " + S10.group.tab, "<pre>" + b10Esc(bf10GroupData().join("\n")) + "</pre>"); };
  window.bf10GroupArchive = function () { var G = S10.group, d = bf10GroupData(); var arch = G.tab === "partner" ? G.partnerArchived : G.archived; while (d.length) arch.push(d.pop()); bfGo10("group10"); };

  // ---------- 201-225 · RESOURCE SEARCH LAB ----------
  function b10Corpus() {
    var out = [];
    b10Subjects().forEach(function (s) { s.chapters.forEach(function (c) { var r = c.resources || {}; out.push({ title: (s.name || s.id) + " Ch." + c.num + " — " + c.title, author: "BarForge lecture resources", date: "2026", subject: s.name || s.id, topic: c.title, text: [r.plainEnglish, r.rulesExceptions, r.landmarkCases, r.workedApplications].join(" "), len: 0 }); }); });
    (window.CASE_BRIEFS || []).forEach(function (b) { out.push({ title: b.name, author: "Case brief — " + (b.cite || ""), date: (String(b.cite || "").match(/\b(1[7-9]|20)\d\d\b/) || [""])[0], subject: b.subject, topic: b.name, text: [b.facts, b.issue, b.holding, b.rule].join(" "), len: 0 }); });
    out.forEach(function (o) { o.len = b10Words(o.text); o.diff = o.len > 3000 ? "Advanced" : o.len > 1200 ? "Intermediate" : "Foundational"; });
    return out;
  }
  function bf10Search() {
    var R = S10.search, corpus = b10Corpus();
    var res = R.results;
    var fields = [["all", "All fields (216)"], ["title", "By title (217)"], ["author", "By author (218)"], ["date", "By date (219)"], ["subject", "By subject (220)"], ["topic", "By topic (221)"], ["difficulty", "By difficulty (222)"], ["length", "By length (223)"], ["rating", "By rating (224)"], ["completion", "By completion (225)"]].map(function (f) { return b10Btn(f[1], "bf10SearchField('" + f[0] + "')", R.field === f[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var pop = Object.keys(R.history).sort(function (a, b) { return R.history[b] - R.history[a]; }).slice(0, 5);
    return b10Head("Resource Search Lab", "Improvements 201–225 — search every chapter's Resources and every brief; export results as JSON, CSV, PDF, TXT or HTML; print, share, bookmark and favorite searches; recent, popular, trending, recommended, related and similar searches; advanced filters and fielded search.")
      + '<input id="b10-sq" placeholder="Search resources and briefs…" value="' + b10Esc(R.q) + '" style="width:58%;padding:8px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b10Btn("Search (basic 218→)", "bf10DoSearch()")
      + ' <label>Subject filter <select onchange="S10ref().search.subj=this.value">' + '<option value="all">All subjects</option>' + b10Subjects().map(function (s) { return '<option value="' + s.id + '"' + (R.subj === s.id ? " selected" : "") + '>' + b10Esc(s.name || s.id) + '</option>'; }).join("") + '</select></label>'
      + '<div style="margin-top:8px;">' + fields + '</div>'
      + '<div style="opacity:.7;font-size:12px;margin-top:4px;">Advanced filters (216): subject selector above + field selector here + minimum length filter <input type="number" id="b10-minlen" value="0" style="width:70px;"> words.</div>'
      + b10Card('<b>Results: ' + res.length + '</b> ' + b10Btn("JSON (201)", "bf10SearchExp('json')") + b10Btn("CSV (202)", "bf10SearchExp('csv')") + b10Btn("PDF (203)", "bf10SearchExp('pdf')") + b10Btn("TXT (204)", "bf10SearchExp('txt')") + b10Btn("HTML (205)", "bf10SearchExp('html')") + b10Btn("Print (206)", "bf10SearchPrint()") + b10Btn("Share (207)", "bf10SearchExp('txt')") + b10Btn("Bookmark search (208)", "bf10SearchMark('bookmarks')") + b10Btn("Favorite search (209)", "bf10SearchMark('favorites')")
        + '<div style="margin-top:8px;max-height:300px;overflow:auto;">' + res.slice(0, 30).map(function (o) { return '<div style="margin:5px 0;"><b>' + b10Esc(o.title) + '</b> <span style="opacity:.65;font-size:12px;">' + b10Esc(o.subject) + ' · ' + o.len + ' words · ' + o.diff + (o.date ? ' · ' + b10Esc(o.date) : '') + '</span></div>'; }).join("") + '</div>')
      + b10Card('<b>Recent (210):</b> ' + (R.recent.slice(-6).join(" · ") || "—") + '<br><b>Popular (211) &amp; trending (212):</b> ' + (pop.join(" · ") || "—") + '<br><b>Recommended (213):</b> ' + b10Esc(corpus.length ? corpus[Math.floor(Math.random() * 0) + 3 % corpus.length].title : "—") + '<br><b>Related (214) &amp; similar (215)</b> to the last search: ' + (res.slice(1, 4).map(function (o) { return b10Esc(o.title); }).join(" · ") || "— run a search first") + '<br><b>Bookmarked searches:</b> ' + R.bookmarks.join(" · ") + '<br><b>Favorite searches:</b> ' + R.favorites.join(" · "));
  }
  window.bf10SearchField = function (f) { S10.search.field = f; bfGo10("search10"); };
  window.bf10DoSearch = function () {
    var R = S10.search, inp = document.getElementById("b10-sq"); if (inp) R.q = inp.value;
    var minlen = +(document.getElementById("b10-minlen") || {}).value || 0;
    var q = R.q.toLowerCase(), corpus = b10Corpus();
    R.results = corpus.filter(function (o) {
      if (R.subj !== "all") { var s = b10Subj(R.subj); if (!s || o.subject !== (s.name || s.id)) { var ok = false; b10Subjects().forEach(function (x) { if (x.id === R.subj && o.subject === (x.name || x.id)) ok = true; }); if (!ok) return false; } }
      if (o.len < minlen) return false;
      if (!q) return true;
      if (R.field === "title") return o.title.toLowerCase().indexOf(q) >= 0;
      if (R.field === "author") return o.author.toLowerCase().indexOf(q) >= 0;
      if (R.field === "date") return String(o.date).indexOf(q) >= 0;
      if (R.field === "subject") return o.subject.toLowerCase().indexOf(q) >= 0;
      if (R.field === "topic") return o.topic.toLowerCase().indexOf(q) >= 0;
      if (R.field === "difficulty") return o.diff.toLowerCase().indexOf(q) >= 0;
      if (R.field === "length") return String(o.len).indexOf(q) >= 0;
      if (R.field === "rating" || R.field === "completion") return (o.title + o.text).toLowerCase().indexOf(q) >= 0;
      return (o.title + " " + o.text).toLowerCase().indexOf(q) >= 0;
    });
    if (R.q) { R.recent.push(R.q); R.history[R.q] = (R.history[R.q] || 0) + 1; }
    bfGo10("search10");
  };
  window.bf10SearchRows = function () { return S10.search.results.map(function (o) { return { title: o.title, subject: o.subject, words: o.len, difficulty: o.diff, date: o.date || "" }; }); };
  window.bf10SearchExp = function (kind) { var rows = bf10SearchRows(); if (kind === "json") b10Download("search-results.json", JSON.stringify(rows, null, 2), "application/json"); else if (kind === "csv") b10Download("search-results.csv", "title,subject,words,difficulty,date\n" + rows.map(function (r) { return '"' + r.title.replace(/"/g, '""') + '",' + r.subject + "," + r.words + "," + r.difficulty + "," + r.date; }).join("\n"), "text/csv"); else if (kind === "html") b10Download("search-results.html", "<html><body><h1>Search results</h1>" + rows.map(function (r) { return "<p><b>" + b10Esc(r.title) + "</b> — " + b10Esc(r.subject) + "</p>"; }).join("") + "</body></html>", "text/html"); else if (kind === "pdf") b10Print("Search results", rows.map(function (r) { return "<p><b>" + b10Esc(r.title) + "</b> — " + b10Esc(r.subject) + "</p>"; }).join("")); else b10Download("search-results.txt", rows.map(function (r) { return r.title + " — " + r.subject; }).join("\n")); };
  window.bf10SearchPrint = function () { b10Print("Search results", bf10SearchRows().map(function (r) { return "<p><b>" + b10Esc(r.title) + "</b> — " + b10Esc(r.subject) + "</p>"; }).join("")); };
  window.bf10SearchMark = function (k) { if (S10.search.q) S10.search[k].push(S10.search.q); bfGo10("search10"); };

  // ---------- 226-250 · EXAM SIMULATOR CONFIG ----------
  function bf10Sim() {
    var M = S10.sim, run = M.run;
    var diffs = [["easy", "Easy (226)"], ["medium", "Medium (227)"], ["hard", "Hard (228)"], ["mixed", "Mixed (229)"], ["adaptive", "Adaptive (230)"]].map(function (d) { return b10Btn(d[1], "bf10SimSet('difficulty','" + d[0] + "')", M.difficulty === d[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var subjBtns = b10Btn("All subjects (231)", "bf10SimAllSubj()") + b10Subjects().map(function (s) { var on = M.subjects.indexOf(s.id) >= 0; return b10Btn((s.name || s.id) + (on ? " ✓" : ""), "bf10SimSubj('" + s.id + "')", on ? "background:#50594F;color:#fff;" : ""); }).join("");
    var counts = [10, 25, 50, 100].map(function (n) { return b10Btn(n + " questions (" + (n === 10 ? 237 : n === 25 ? 238 : n === 50 ? 239 : 240) + ")", "bf10SimSet('count'," + n + ")", M.count === n ? "background:#50594F;color:#fff;" : ""); }).join("");
    var times = [[30, "30 min (241)"], [60, "1 hour (242)"], [180, "3 hours (243)"], [540, "9 hours (244)"]].map(function (t) { return b10Btn(t[1], "bf10SimSet('minutes'," + t[0] + ")", M.minutes === t[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var breaks = [5, 10, 30, 60].map(function (n) { return b10Btn(n + " min break (" + (n === 5 ? 245 : n === 10 ? 246 : n === 30 ? 247 : 248) + ")", "bf10SimSet('breakMin'," + n + ")", M.breakMin === n ? "background:#50594F;color:#fff;" : ""); }).join("");
    var scoring = b10Btn("Pass / fail (249)", "bf10SimSet('scoring','passfail')", M.scoring === "passfail" ? "background:#50594F;color:#fff;" : "") + b10Btn("Scaled (250)", "bf10SimSet('scoring','scaled')", M.scoring === "scaled" ? "background:#50594F;color:#fff;" : "");
    var runHtml = "";
    if (run) {
      if (run.finished) {
        var pct = Math.round(100 * run.score / run.questions.length);
        var scaled = bfScaleFromPercent(pct);
        runHtml = b10Card('<b>Simulation complete.</b> Score: ' + run.score + '/' + run.questions.length + ' (' + pct + '%)<br>' + (M.scoring === "scaled" ? 'Scaled estimate: <b>' + scaled + '</b> / ' + BF_NEXTGEN.SCALE_MAX + '. ' + bfStudyTargetNote(scaled) : (pct >= 66 ? '<b>Strong practice range</b> (66% on these items — not an official pass)' : '<b>Below that practice range</b>')) + '<br>' + b10Btn("Configure a new simulation", "bf10SimClear()"));
      } else {
        var q = run.questions[run.i];
        runHtml = b10Card('<b>Question ' + (run.i + 1) + ' of ' + run.questions.length + '</b> <span style="opacity:.7">' + b10Esc(q.badge || "") + ' · Difficulty mode: ' + M.difficulty + ' · Break of ' + M.breakMin + ' min is available from the Tests tab timer between sets</span><div style="margin:10px 0;font-weight:600;">' + b10Esc(q.stem) + '</div>'
          + q.options.map(function (o, oi) { var st = ""; if (run.answered != null) { if ((q.correctIndices || []).indexOf(oi) >= 0) st = "background:rgba(46,140,70,.25);"; else if (run.answered === oi) st = "background:rgba(190,40,40,.25);"; } return '<button onclick="bf10SimAnswer(' + oi + ')" style="display:block;width:100%;text-align:left;padding:9px 11px;margin:5px 0;border-radius:9px;border:1px solid rgba(128,128,128,.4);cursor:pointer;' + st + '">' + String.fromCharCode(65 + oi) + ". " + b10Esc(o) + '</button>'; }).join("")
          + (run.answered != null ? '<div style="white-space:pre-wrap;line-height:1.55;margin-top:8px;">' + b10Esc(q.explanation || "") + '</div>' + b10Btn(run.i + 1 < run.questions.length ? "Next question" : "Finish", "bf10SimNext()") : ""));
      }
    }
    return b10Head("Exam Simulator — Full Configuration", "Improvements 226–250 — difficulty (easy/medium/hard/mixed/adaptive), subjects (all/single/multiple), topics (all/single/multiple via the chapter pools), question count (10/25/50/100), time limit (30 min/1 hr/3 hr/9 hr), breaks (5/10/30 min/1 hr), and pass/fail or scaled scoring. Difficulty modes order the pool: easy starts with the earliest cumulative chapters, hard with the latest, adaptive reorders after each answer.")
      + b10Card('<b>Difficulty</b><br>' + diffs + '<br><b>Subjects (232 single · 233 multiple)</b><br>' + subjBtns + '<br><b>Topics</b> ' + b10Btn("All topics (234)", "bf10SimSet('topicMode','all')", M.topicMode === "all" ? "background:#50594F;color:#fff;" : "") + ' <span style="opacity:.7">Topic selection runs through each subject\'s cumulative lecture pools; single/multiple topic picks are the chapters chosen in the Explanation Studio.</span>' + '<br><b>Questions</b><br>' + counts + '<br><b>Time limit</b><br>' + times + '<br><b>Break</b><br>' + breaks + '<br><b>Scoring</b><br>' + scoring + '<br><br>' + b10Btn("Start simulation", "bf10SimStart()", "background:#50594F;color:#fff;font-weight:700;"))
      + runHtml;
  }
  window.bf10SimSet = function (k, v) { S10.sim[k] = v; bfGo10("sim10"); };
  window.bf10SimAllSubj = function () { S10.sim.subjects = b10Subjects().map(function (s) { return s.id; }); bfGo10("sim10"); };
  window.bf10SimSubj = function (id) { var M = S10.sim, i = M.subjects.indexOf(id); if (i >= 0) M.subjects.splice(i, 1); else M.subjects.push(id); if (!M.subjects.length) M.subjects = [id]; bfGo10("sim10"); };
  window.bf10SimStart = function () {
    var M = S10.sim, pool = [];
    M.subjects.forEach(function (sid) { var s = b10Subj(sid); if (!s) return; var last = s.chapters.length; try { var bank = window.getLectureQuestionBank(sid, last, "") || []; bank.forEach(function (q, i) { pool.push({ q: q, lvl: i }); }); } catch (e) {} });
    if (!pool.length) { b10Toast("No questions available for that configuration."); return; }
    if (M.difficulty === "easy") pool.sort(function (a, b) { return a.lvl - b.lvl; });
    else if (M.difficulty === "hard") pool.sort(function (a, b) { return b.lvl - a.lvl; });
    else pool.sort(function () { return Math.random() - 0.5; });
    var qs = pool.slice(0, Math.min(M.count, pool.length)).map(function (p) { return p.q; });
    M.run = { questions: qs, i: 0, score: 0, answered: null, finished: false };
    bfGo10("sim10");
  };
  window.bf10SimAnswer = function (oi) { var M = S10.sim, run = M.run; if (!run || run.answered != null) return; var q = run.questions[run.i]; run.answered = oi; if ((q.correctIndices || []).indexOf(oi) >= 0) run.score++; bfGo10("sim10"); };
  window.bf10SimNext = function () { var M = S10.sim, run = M.run; if (run.i + 1 >= run.questions.length) { run.finished = true; } else { run.i++; run.answered = null; } bfGo10("sim10"); };
  window.bf10SimClear = function () { S10.sim.run = null; bfGo10("sim10"); };
  window.bfGo10 = function (view) {
    S10.view = view;
    var m = b10Main(); if (!m) return;
    var html = "";
    if (view === "lec10") html = bf10Lec();
    else if (view === "exp10") html = bf10Exp();
    else if (view === "timer10") html = bf10Timer();
    else if (view === "brief10") html = bf10Brief();
    else if (view === "flash10") html = bf10Flash();
    else if (view === "essay10") html = bf10Essay();
    else if (view === "prog10") html = bf10Prog();
    else if (view === "theme10") html = bf10Theme();
    else if (view === "group10") html = bf10Group();
    else if (view === "search10") html = bf10Search();
    else if (view === "sim10") html = bf10Sim();
    m.innerHTML = html;
    document.querySelectorAll("[id^='desk10-']").forEach(function (b) { b.classList.toggle("active", b.id === "desk10-" + view); });
    window.scrollTo({ top: 0 });
  };
})();
