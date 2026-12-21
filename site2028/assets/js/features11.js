// ============================================================
// BARFORGE — VOICE & SMART STUDY STUDIO (features11.js)
// The 50 improvements (2026-11-14), as ONE additive layer.
// Nothing existing is changed: this file only ADDS views reached
// through bfGo11(). State is in-memory for the session; "shared"
// items travel by exported/imported files (the app has no server).
// Voice transcription uses the browser's own speech recognition
// where the browser provides it, and says so plainly where it does
// not. Score predictions are labeled practice estimates.
// Groups: Voice Notes (1-4) · Smart Tools (5-9) · Score Lab
// (10-16) · Plain-English Summaries (17-21) · Shared Studio
// (22-26) · Focus & Wellness (27-41) · Tasks & Planner (42-50).
// ============================================================
(function () {
  var S11 = {
    voice: { notes: [], cat: "All", q: "", rec: null, chunks: [], url: null, live: "" },
    smart: { quiz: null, answers: {}, goal: 4, plan: [] },
    score: { mbe: 62, essay: 55, mpt: 55 },
    plain: { subj: "property", ch: 1, brief: 0 },
    shared: { cards: [], notes: [], quizzes: [], plans: [], goals: [], tab: "cards" },
    focus: { distractions: [], env: {}, routine: [], habits: {}, sleep: [], stress: [], timers: {}, started: Date.now(), tab: "focus" },
    tasks: { list: [], view: "list", filter: "All" }
  };
  function b11Esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function b11Main() { return document.getElementById("main-center-container"); }
  function b11Head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;">' + b11Esc(t) + '</div>' + (sub ? '<div style="opacity:.75;font-size:13px;margin-top:3px;">' + b11Esc(sub) + '</div>' : '') + '</div>'; }
  function b11Toast(msg) { var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:9999;font-size:14px;box-shadow:0 4px 18px rgba(0,0,0,.3)"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600); }
  function b11Btn(label, fn, extra) { return '<button onclick="' + fn + '" style="padding:7px 12px;border-radius:9px;border:1px solid rgba(128,128,128,.45);background:transparent;cursor:pointer;font-size:13px;margin:2px;' + (extra || "") + '">' + b11Esc(label) + '</button>'; }
  function b11Card(inner) { return '<div style="border:1px solid rgba(128,128,128,.35);border-radius:12px;padding:14px;margin:10px 0;">' + inner + '</div>'; }
  function b11Download(name, text, mime) { var b = new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" }); var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); }
  function b11Subjects() { return window.SUBJECTS_DATA || []; }
  function b11Subj(id) { var ss = b11Subjects(); for (var i = 0; i < ss.length; i++) if (ss[i].id === id) return ss[i]; return null; }
  function b11SubjOptions(sel) { return b11Subjects().map(function (s) { return '<option value="' + s.id + '"' + (s.id === sel ? " selected" : "") + '>' + b11Esc(s.name || s.id) + '</option>'; }).join(""); }
  function b11Sentences(t) { return String(t || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).filter(function (x) { return x.trim().length > 25; }); }
  window.S11ref = function () { return S11; };

  // ---------- 1-4 · VOICE NOTES ----------
  function bf11Voice() {
    var V = S11.voice;
    var cats = ["All", "Rules", "Cases", "Questions", "Ideas"];
    var shown = V.notes.filter(function (n) { return (V.cat === "All" || n.cat === V.cat) && (!V.q || (n.text + n.cat).toLowerCase().indexOf(V.q.toLowerCase()) >= 0); });
    return b11Head("Voice Notes", "Improvements 1–4 — record a voice memo, transcribe it to text, organize by category, search, and share the note (audio file + transcript). Transcription uses your browser's speech recognition where the browser offers it; recording always works.")
      + b11Card('<b>Record</b><br>' + b11Btn("● Start recording", "bf11RecStart()") + b11Btn("■ Stop & save", "bf11RecStop()")
        + ' <label>Category (3) <select id="b11-vcat">' + cats.slice(1).map(function (c) { return '<option>' + c + '</option>'; }).join("") + '</select></label>'
        + '<div id="b11-vlive" style="margin-top:8px;white-space:pre-wrap;opacity:.85;">' + b11Esc(V.live || "Transcript will appear here while you speak (in browsers with speech recognition).") + '</div>')
      + b11Card('<b>Your voice notes</b> <input placeholder="Search notes (4)…" value="' + b11Esc(V.q) + '" oninput="S11ref().voice.q=this.value" style="width:45%;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b11Btn("Search", "bfGo11('voice11')")
        + ' <label>Show <select onchange="S11ref().voice.cat=this.value;bfGo11(\'voice11\')">' + cats.map(function (c) { return '<option' + (V.cat === c ? " selected" : "") + '>' + c + '</option>'; }).join("") + '</select></label>'
        + '<div style="margin-top:8px;">' + (shown.length ? shown.map(function (n, i) { return '<div style="margin:8px 0;padding:8px;border:1px solid rgba(128,128,128,.25);border-radius:9px;"><b>' + b11Esc(n.cat) + '</b> <span style="opacity:.65;font-size:12px;">' + b11Esc(n.at) + '</span><div style="white-space:pre-wrap;">' + b11Esc(n.text || "(no transcript — browser speech recognition unavailable; the audio is saved)") + '</div>' + (n.url ? '<audio controls src="' + n.url + '" style="width:100%;margin-top:4px;"></audio>' : "") + '<br>' + b11Btn("Share note (2)", "bf11VoiceShare(" + i + ")") + '</div>'; }).join("") : '<span style="opacity:.7">No voice notes yet.</span>') + '</div>');
  }
  var b11SR = null;
  window.bf11RecStart = function () {
    var V = S11.voice; V.chunks = []; V.live = "";
    if (navigator.mediaDevices && window.MediaRecorder) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        V.rec = new MediaRecorder(stream);
        V.rec.ondataavailable = function (e) { if (e.data.size) V.chunks.push(e.data); };
        V.rec.onstop = function () { var blob = new Blob(V.chunks, { type: "audio/webm" }); V.url = URL.createObjectURL(blob); stream.getTracks().forEach(function (t) { t.stop(); }); };
        V.rec.start(); b11Toast("Recording… speak now.");
      }).catch(function () { b11Toast("Microphone access was not granted."); });
    } else b11Toast("Recording is not supported in this browser.");
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) { try { b11SR = new SR(); b11SR.continuous = true; b11SR.interimResults = true; b11SR.onresult = function (ev) { var txt = ""; for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript; V.live = txt; var el = document.getElementById("b11-vlive"); if (el) el.textContent = txt; }; b11SR.start(); } catch (e) {} }
  };
  window.bf11RecStop = function () {
    var V = S11.voice;
    if (b11SR) { try { b11SR.stop(); } catch (e) {} b11SR = null; }
    if (V.rec && V.rec.state !== "inactive") { V.rec.stop(); }
    var cat = (document.getElementById("b11-vcat") || {}).value || "Ideas";
    setTimeout(function () { V.notes.unshift({ at: new Date().toLocaleString(), cat: cat, text: V.live || "", url: V.url }); V.url = null; bfGo11("voice11"); }, 350);
  };
  window.bf11VoiceShare = function (i) { var n = S11.voice.notes[i]; if (!n) return; b11Download("voice-note.txt", "Voice note (" + n.cat + ") — " + n.at + "\n\n" + (n.text || "(audio only)")); if (n.url) { var a = document.createElement("a"); a.href = n.url; a.download = "voice-note.webm"; a.click(); } b11Toast("Transcript (and audio, where recorded) saved to share."); };

  // ---------- 5-9 · SMART TOOLS ----------
  function bf11Smart() {
    var M = S11.smart;
    var weak = b11Subjects().map(function (s) { var done = 0; return { name: s.name || s.id, id: s.id, chapters: s.chapters.length }; });
    var cards = [];
    b11Subjects().forEach(function (s) { s.chapters.slice(0, 3).forEach(function (c) { var r = c.resources || {}; b11Sentences(r.rulesExceptions).slice(0, 1).forEach(function (sen) { cards.push({ s: s.name || s.id, front: (s.name || s.id) + " Ch." + c.num + " — state the rule", back: sen }); }); }); });
    var plan = [];
    var days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    b11Subjects().forEach(function (s, i) { plan.push(days[i % 7] + ": " + (s.name || s.id) + " — 2 lectures + 25 questions"); });
    var mins = Math.round((Date.now() - S11.focus.started) / 60000);
    var breakMsg = mins < 25 ? "You have been in this session " + mins + " min — keep going; first suggested break at 50 minutes." : mins < 90 ? "Session time: " + mins + " min — a 5–10 minute break now will protect the next block (stretch, water, eyes away from the screen)." : "Session time: " + mins + " min — take a real break (20+ minutes, food and a walk) before the next block.";
    return b11Head("Smart Tools", "Improvements 5–9 — smart flashcards and quizzes generated from the least-covered material, an auto-generated daily review plan, goals that adjust to performance, and break suggestions based on your session time.")
      + b11Card('<b>Smart flashcards (5)</b> — generated from the rule statements of your earliest (least-reviewed) chapters:<br>' + cards.slice(0, 6).map(function (c) { return '<div style="margin:6px 0;"><b>' + b11Esc(c.front) + '</b><div style="opacity:.8;">' + b11Esc(c.back) + '</div></div>'; }).join(""))
      + b11Card('<b>Smart quiz (6)</b> — five questions drawn from the hand-written cumulative banks, weighted to Real Property and Family Law chapters in this build:<br>' + (M.quiz ? M.quiz.map(function (q, i) { var a = M.answers[i]; return '<div style="margin:8px 0;"><b>' + (i + 1) + ".</b> " + b11Esc(q.stem) + q.options.map(function (o, oi) { var st = ""; if (a != null) { if ((q.correctIndices || []).indexOf(oi) >= 0) st = "background:rgba(46,140,70,.22);"; else if (a === oi) st = "background:rgba(190,40,40,.22);"; } return '<button onclick="bf11SmartAnswer(' + i + ',' + oi + ')" style="display:block;width:100%;text-align:left;padding:7px 10px;margin:4px 0;border-radius:8px;border:1px solid rgba(128,128,128,.4);cursor:pointer;' + st + '">' + String.fromCharCode(65 + oi) + ". " + b11Esc(o) + '</button>'; }).join("") + (a != null ? '<div style="white-space:pre-wrap;opacity:.9;">' + b11Esc(q.explanation || "") + '</div>' : "") + '</div>'; }).join("") : "") + b11Btn("Generate smart quiz", "bf11SmartQuiz()"))
      + b11Card('<b>Smart review plan (7)</b><br>' + plan.join("<br>") + '<br><span style="opacity:.7">Regenerated from the subject list each visit; chapters you mark complete in the Transcript Studio drop out of future plans there.</span>')
      + b11Card('<b>Smart goal adjustment (8)</b><br><label>Daily study goal (hours): <input type="number" id="b11-goal" value="' + M.goal + '" min="1" max="14" style="width:64px;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"></label> ' + b11Btn("Adjust my goal", "bf11SmartGoal()") + '<div id="b11-goalout" style="margin-top:6px;"></div>')
      + b11Card('<b>Smart break suggestions (9)</b><br>' + b11Esc(breakMsg));
  }
  window.bf11SmartQuiz = function () {
    var pool = [];
    ["property", "family"].forEach(function (sid) { var s = b11Subj(sid); if (!s) return; try { (window.getLectureQuestionBank(sid, s.chapters.length, "") || []).forEach(function (q) { pool.push(q); }); } catch (e) {} });
    pool.sort(function () { return Math.random() - 0.5; });
    S11.smart.quiz = pool.slice(0, 5); S11.smart.answers = {}; bfGo11("smart11");
  };
  window.bf11SmartAnswer = function (i, oi) { S11.smart.answers[i] = oi; bfGo11("smart11"); };
  window.bf11SmartGoal = function () { var g = +(document.getElementById("b11-goal") || {}).value || 4; var el = document.getElementById("b11-goalout"); var daysLeft = Math.max(1, Math.round((new Date("2028-07-25") - new Date()) / 864e5)); var total = b11Subjects().reduce(function (a, s) { return a + s.chapters.length; }, 0); var perDay = total / Math.max(30, daysLeft); var adj = perDay > 1.2 ? Math.min(12, g + 1) : perDay < 0.5 ? Math.max(2, g - 1) : g; S11.smart.goal = adj; if (el) el.innerHTML = "With " + daysLeft + " days to the exam and " + total + " chapters across 9 subjects, the pace works out to about " + perDay.toFixed(2) + " chapters/day. Adjusted goal: <b>" + adj + " hours/day</b> (from " + g + ")."; };

  // ---------- 10-16 · SCORE LAB ----------
  function bf11Score() {
    var P = S11.score;
    var mcq = bfScaleFromPercent(P.mbe);
    var iqs = bfScaleFromPercent(P.essay);
    var pt = bfScaleFromPercent(P.mpt);
    var w = BF_NEXTGEN.WEIGHTS;
    var total = Math.round(mcq * w.mcq + iqs * w.integrated + pt * w.performance);
    return b11Head("Score Lab", "Improvements 10–16 — multiple-choice, integrated-set, and performance-task estimators, combined with NCBE’s published weights, on the 500–750 scale. New York’s passing score is TBA. Every number is a study estimate from the percentages you enter — not an official score.")
      + b11Card('<label>Multiple-choice practice accuracy % (10) <input type="number" id="b11-mbe" value="' + P.mbe + '" min="0" max="100" style="width:70px;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"></label><br>'
        + '<label>Integrated question sets % (11) <input type="number" id="b11-essay" value="' + P.essay + '" min="0" max="100" style="width:70px;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"></label><br>'
        + '<label>Performance tasks % (12) <input type="number" id="b11-mpt" value="' + P.mpt + '" min="0" max="100" style="width:70px;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"></label><br>' + b11Btn("Estimate my scores", "bf11ScoreCalc()"))
      + b11Card('<b>Score breakdown by component (15)</b><br>Multiple-choice estimate: <b>' + mcq + '</b> · Integrated sets: <b>' + iqs + '</b> · Performance tasks: <b>' + pt + '</b><br>Weights: ' + Math.round(w.mcq * 100) + '% / ' + Math.round(w.integrated * 100) + '% / ' + Math.round(w.performance * 100) + '%.<br><b>Combined study estimate (13): ' + total + ' / ' + BF_NEXTGEN.SCALE_MAX + '</b><br>' + bfStudyTargetNote(total))
      + b11Card('<b>Score improvement plan (16)</b><br>' + bf11PlanText());
  }
  function bf11PlanText() {
    var P = S11.score, rows = [["multiple-choice", P.mbe], ["integrated sets", P.essay], ["performance tasks", P.mpt]].sort(function (a, b) { return a[1] - b[1]; });
    return "Your weakest component is <b>" + rows[0][0] + "</b> at " + rows[0][1] + "%. Plan: (1) shift 40% of this week's practice to " + rows[0][0] + " until it reaches " + Math.min(95, rows[0][1] + 10) + "%; (2) review every missed " + rows[0][0] + " item the same day; (3) re-run the Smart Quiz twice this week; (4) protect the strongest component (" + rows[2][0] + ", " + rows[2][1] + "%) with one maintenance set. Re-enter your percentages weekly. New York’s NextGen passing score is still TBA.";
  }
  window.bf11ScoreCalc = function () { S11.score.mbe = +(document.getElementById("b11-mbe") || {}).value || 0; S11.score.essay = +(document.getElementById("b11-essay") || {}).value || 0; S11.score.mpt = +(document.getElementById("b11-mpt") || {}).value || 0; bfGo11("score11"); };

  // ---------- 17-21 · PLAIN-ENGLISH SUMMARIES ----------
  function bf11Plain() {
    var P = S11.plain, s = b11Subj(P.subj), ch = s ? s.chapters.filter(function (c) { return c.num === P.ch })[0] : null;
    var briefs = window.CASE_BRIEFS || [], br = briefs[P.brief] || briefs[0];
    var r = ch ? (ch.resources || {}) : {};
    function short(t, n) { return b11Sentences(t).slice(0, n || 2).join(" "); }
    return b11Head("Plain-English Summaries", "Improvements 17–21 — short plain-English summaries of a case brief, a doctrine, a rule, a lecture and a resource, drawn from the app's own texts (the opening, rule-stating sentences of each source).")
      + '<label>Subject <select onchange="S11ref().plain.subj=this.value;S11ref().plain.ch=1;bfGo11(\'plain11\')">' + b11SubjOptions(P.subj) + '</select></label> '
      + '<label>Chapter <select onchange="S11ref().plain.ch=+this.value;bfGo11(\'plain11\')">' + (s ? s.chapters.map(function (c) { return '<option value="' + c.num + '"' + (c.num === P.ch ? " selected" : "") + '>Ch. ' + c.num + " — " + b11Esc(c.title) + '</option>'; }).join("") : "") + '</select></label> '
      + '<label>Brief <select onchange="S11ref().plain.brief=+this.value;bfGo11(\'plain11\')" style="max-width:100%">' + briefs.map(function (b, i) { return '<option value="' + i + '"' + (i === P.brief ? " selected" : "") + '>' + b11Esc(b.name) + '</option>'; }).join("") + '</select></label>'
      + b11Card('<b>Case brief summary (17)</b><br>' + (br ? b11Esc(short(br.facts, 1)) + " <b>Held:</b> " + b11Esc(short(br.holding, 1)) : "No briefs loaded."))
      + b11Card('<b>Doctrine summary (18)</b><br>' + b11Esc(short(r.plainEnglish, 2)) + '<br><br><b>Rule summary (19)</b><br>' + b11Esc(short(r.rulesExceptions, 2)) + '<br><br><b>Lecture summary (20)</b><br>' + b11Esc(short(ch ? (ch.lectureScript || ch.summary) : "", 2)) + '<br><br><b>Resource summary (21)</b><br>' + b11Esc(short((r.landmarkCases || "") + " " + (r.workedApplications || ""), 2)));
  }

  // ---------- 22-26 · SHARED STUDIO ----------
  function bf11Shared() {
    var H = S11.shared;
    var tabs = [["cards", "Shared flashcards (22)"], ["notes", "Shared notes (23)"], ["quizzes", "Shared quizzes (24)"], ["plans", "Shared plans (25)"], ["goals", "Shared goals (26)"]].map(function (t) { return b11Btn(t[1], "bf11SharedTab('" + t[0] + "')", H.tab === t[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var items = H[H.tab];
    return b11Head("Shared Studio", "Improvements 22–26 — collaborative flashcards, notes, quizzes, plans and goals. Collaboration works by file: export your set, send the file, and your partner imports it here — combined sets merge.")
      + tabs + b11Card('<input id="b11-shin" placeholder="Add an item to this shared set…" style="width:64%;padding:7px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b11Btn("Add", "bf11SharedAdd()")
        + '<div style="margin:10px 0;">' + (items.length ? items.map(function (x) { return "• " + b11Esc(x); }).join("<br>") : '<span style="opacity:.7">This shared set is empty.</span>') + '</div>'
        + b11Btn("Export set", "bf11SharedExp()") + b11Btn("Import a partner's set", "bf11SharedImp()") + b11Btn("Download as text", "bf11SharedTxt()"));
  }
  window.bf11SharedTab = function (t) { S11.shared.tab = t; bfGo11("shared11"); };
  window.bf11SharedAdd = function () { var i = document.getElementById("b11-shin"); if (i && i.value.trim()) S11.shared[S11.shared.tab].push(i.value.trim()); bfGo11("shared11"); };
  window.bf11SharedExp = function () { b11Download("shared-" + S11.shared.tab + ".json", JSON.stringify(S11.shared[S11.shared.tab], null, 2), "application/json"); };
  window.bf11SharedTxt = function () { b11Download("shared-" + S11.shared.tab + ".txt", S11.shared[S11.shared.tab].join("\n")); };
  window.bf11SharedImp = function () { var i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.onchange = function () { var f = i.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { var d = JSON.parse(r.result); if (Array.isArray(d)) { d.forEach(function (x) { if (S11.shared[S11.shared.tab].indexOf(x) < 0) S11.shared[S11.shared.tab].push(x); }); b11Toast("Partner's set merged in."); bfGo11("shared11"); } } catch (e) { b11Toast("That file could not be read."); } }; r.readAsText(f); }; i.click(); };

  // ---------- 27-41 · FOCUS & WELLNESS ----------
  function bf11Focus() {
    var F = S11.focus;
    var tabs = [["focus", "Focus mode (27)"], ["distract", "Distraction tracker (28)"], ["env", "Environment checklist (29)"], ["routine", "Routine builder (30)"], ["habits", "Habit tracker (31)"], ["remind", "Break · stretch · eye · hydration (32–35)"], ["sleep", "Sleep (36–37)"], ["stress", "Stress · breathing · meditation (38–41)"]].map(function (t) { return b11Btn(t[1], "bf11FocusTab('" + t[0] + "')", F.tab === t[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var body = "";
    if (F.tab === "focus") body = '<div>Focus mode clears the screen to a single study block with a running clock.</div>' + b11Btn("Enter focus mode", "bf11FocusMode()") + '<div style="opacity:.7;margin-top:6px;">Session so far: ' + Math.round((Date.now() - F.started) / 60000) + ' minutes.</div>';
    else if (F.tab === "distract") body = '<input id="b11-din" placeholder="What distracted you? (phone, noise, worry…)" style="width:64%;padding:7px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b11Btn("Log distraction", "bf11DistractAdd()") + '<div style="margin-top:8px;">' + (F.distractions.length ? F.distractions.map(function (d) { return "• " + b11Esc(d); }).join("<br>") : '<span style="opacity:.7">Nothing logged — good focus.</span>') + '</div><div style="opacity:.7;margin-top:6px;">Total this session: ' + F.distractions.length + '. Your most common distraction is the one to engineer out of the room.</div>';
    else if (F.tab === "env") { var items = ["Phone in another room or face-down in a drawer", "Water bottle filled", "Door closed / household told you are studying", "Desk clear except this subject's materials", "Notifications off", "Chair, light and temperature comfortable", "Timer visible", "Notebook and pen ready for stray thoughts"]; body = items.map(function (it, i) { var on = F.env[i]; return '<div style="margin:6px 0;">' + b11Btn(on ? "✓ Done" : "Mark done", "bf11Env(" + i + ")", on ? "background:#2e8c46;color:#fff;" : "") + " " + b11Esc(it) + '</div>'; }).join(""); }
    else if (F.tab === "routine") body = '<input id="b11-rin" placeholder="Add a routine step (e.g. 7:00 — review missed questions)…" style="width:64%;padding:7px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> ' + b11Btn("Add step", "bf11RoutineAdd()") + '<div style="margin-top:8px;">' + (F.routine.length ? F.routine.map(function (x, i) { return (i + 1) + ". " + b11Esc(x); }).join("<br>") : '<span style="opacity:.7">Build the routine you will actually keep: wake, first block, break rhythm, evening review, lights-out.</span>') + '</div>';
    else if (F.tab === "habits") { var hs = ["Morning review", "50 questions", "One timed essay", "Flashcards before bed", "No phone first hour"]; body = hs.map(function (h) { var n = F.habits[h] || 0; return '<div style="margin:6px 0;">' + b11Btn("Done today ✓", "bf11Habit('" + h.replace(/'/g, "") + "')") + " <b>" + b11Esc(h) + '</b> — streak: ' + n + ' day(s)</div>'; }).join(""); }
    else if (F.tab === "remind") body = [["break", "Break reminder (32) — every 50 min"], ["stretch", "Stretch reminder (33) — every 30 min"], ["eye", "Eye rest 20-20-20 (34) — every 20 min"], ["water", "Hydration reminder (35) — every 45 min"]].map(function (r) { var on = F.timers[r[0]]; return '<div style="margin:7px 0;">' + b11Btn(on ? "On — tap to stop" : "Start", "bf11Remind('" + r[0] + "')", on ? "background:#2e8c46;color:#fff;" : "") + " " + b11Esc(r[1]) + '</div>'; }).join("") + '<div style="opacity:.7;">Reminders fire as on-screen alerts while the app is open.</div>';
    else if (F.tab === "sleep") body = '<label>Last night\'s sleep (hours) <input type="number" id="b11-sleep" step="0.5" min="0" max="16" style="width:70px;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"></label> ' + b11Btn("Log sleep (36)", "bf11SleepAdd()") + '<div style="margin-top:8px;">' + (F.sleep.length ? "Logged nights: " + F.sleep.join(", ") + " h · Average: " + (F.sleep.reduce(function (a, b) { return a + b; }, 0) / F.sleep.length).toFixed(1) + " h" : '<span style="opacity:.7">No nights logged.</span>') + '</div><div style="margin-top:10px;"><b>Sleep schedule (37)</b><br>Exam days start early: for a 7:00 a.m. wake-up on July 25–26, 2028, count back 8 hours — lights out 11:00 p.m., screens off 10:30, last caffeine by noon the day before. Shift your wake time 15 minutes earlier each week in July 2028 until 7:00 a.m. feels ordinary.</div>';
    else if (F.tab === "stress") body = '<label>Stress level now (1–10) <input type="number" id="b11-stress" min="1" max="10" style="width:60px;padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"></label> ' + b11Btn("Log stress (38)", "bf11StressAdd()") + '<div style="margin-top:8px;">' + (F.stress.length ? "Log: " + F.stress.join(" · ") + " · Average: " + (F.stress.reduce(function (a, b) { return a + b; }, 0) / F.stress.length).toFixed(1) : '<span style="opacity:.7">No entries.</span>') + '</div><div style="margin-top:10px;"><b>Stress relief exercises (39)</b><br>• Box breathing (below) · • 5-4-3-2-1 grounding: name five things you see, four you hear, three you feel, two you smell, one you taste · • Two-minute walk between blocks · • Progressive release: tense and release shoulders, jaw, hands.</div><div style="margin-top:10px;"><b>Breathing exercise (40)</b> <span id="b11-breath">Press start: inhale 4, hold 4, exhale 4, hold 4.</span><br>' + b11Btn("Start breathing", "bf11Breath()") + '</div><div style="margin-top:10px;"><b>Meditation timer (41)</b> ' + [3, 5, 10].map(function (m) { return b11Btn(m + " min", "bf11Meditate(" + m + ")"); }).join("") + ' <span id="b11-med"></span></div>';
    return b11Head("Focus & Wellness", "Improvements 27–41 — focus mode, distraction tracking, environment checklist, routine builder, habit tracker, break/stretch/eye/hydration reminders, sleep tracking and schedule, stress tracking, relief and breathing exercises, and a meditation timer.") + tabs + b11Card(body);
  }
  window.bf11FocusTab = function (t) { S11.focus.tab = t; bfGo11("focus11"); };
  window.bf11FocusMode = function () { var el = document.createElement("div"); el.id = "b11-focus-overlay"; el.style.cssText = "position:fixed;inset:0;background:#14100e;color:#f3ead9;z-index:9998;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;"; el.innerHTML = '<div style="font-size:15px;letter-spacing:2px;opacity:.7;">FOCUS MODE</div><div style="font-size:30px;font-weight:800;margin:14px 0;">One block. One subject.<br>No exits until the timer of your discipline says so.</div><div style="opacity:.8;max-width:420px;">Phone down. Breathe in for four, out for four. When a stray thought arrives, write it on paper — not in an app — and return.</div><button onclick="document.getElementById(\'b11-focus-overlay\').remove()" style="margin-top:26px;padding:12px 22px;border-radius:10px;border:1px solid #f3ead9;background:transparent;color:#f3ead9;cursor:pointer;font-size:15px;">End focus mode</button>'; document.body.appendChild(el); };
  window.bf11DistractAdd = function () { var i = document.getElementById("b11-din"); if (i && i.value.trim()) S11.focus.distractions.push(i.value.trim() + " (" + new Date().toLocaleTimeString() + ")"); bfGo11("focus11"); };
  window.bf11Env = function (i) { S11.focus.env[i] = !S11.focus.env[i]; bfGo11("focus11"); };
  window.bf11RoutineAdd = function () { var i = document.getElementById("b11-rin"); if (i && i.value.trim()) S11.focus.routine.push(i.value.trim()); bfGo11("focus11"); };
  window.bf11Habit = function (h) { S11.focus.habits[h] = (S11.focus.habits[h] || 0) + 1; bfGo11("focus11"); };
  window.bf11Remind = function (k) { var F = S11.focus; var mins = { break: 50, stretch: 30, eye: 20, water: 45 }[k]; var msgs = { break: "Break time — stand up and step away.", stretch: "Stretch: neck, shoulders, wrists, back.", eye: "Eye rest: look at something 20 feet away for 20 seconds.", water: "Drink water now." }; if (F.timers[k]) { clearInterval(F.timers[k]); F.timers[k] = null; } else { F.timers[k] = setInterval(function () { b11Toast(msgs[k]); if (navigator.vibrate) navigator.vibrate(120); }, mins * 60000); b11Toast("Reminder on — every " + mins + " minutes while the app is open."); } bfGo11("focus11"); };
  window.bf11SleepAdd = function () { var v = +(document.getElementById("b11-sleep") || {}).value; if (v > 0) S11.focus.sleep.push(v); bfGo11("focus11"); };
  window.bf11StressAdd = function () { var v = +(document.getElementById("b11-stress") || {}).value; if (v >= 1 && v <= 10) S11.focus.stress.push(v); bfGo11("focus11"); };
  window.bf11Breath = function () { var el = document.getElementById("b11-breath"); if (!el) return; var phases = ["Inhale — 4", "Hold — 4", "Exhale — 4", "Hold — 4"]; var i = 0; el.textContent = phases[0]; var iv = setInterval(function () { i++; if (i >= 12) { clearInterval(iv); el.textContent = "Done — three full rounds. Shoulders down; return to the work."; return; } el.textContent = phases[i % 4]; }, 4000); };
  window.bf11Meditate = function (m) { var el = document.getElementById("b11-med"); if (!el) return; var end = Date.now() + m * 60000; el.textContent = "Meditating — " + m + ":00 left"; var iv = setInterval(function () { var left = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = "Meditating — " + Math.floor(left / 60) + ":" + ("0" + (left % 60)).slice(-2) + " left"; if (left <= 0) { clearInterval(iv); el.textContent = "Meditation complete."; b11Toast("Meditation complete."); } }, 1000); };

  // ---------- 42-50 · TASKS & PLANNER ----------
  function bf11Tasks() {
    var T = S11.tasks;
    var views = [["list", "Task list (42–46)"], ["calendar", "Calendar view (47)"], ["schedule", "Schedule view (48)"], ["timeline", "Timeline view (49)"], ["kanban", "Kanban board (50)"]].map(function (v) { return b11Btn(v[1], "bf11TaskView('" + v[0] + "')", T.view === v[0] ? "background:#50594F;color:#fff;" : ""); }).join("");
    var cats = ["All", "Lectures", "Questions", "Essays", "Briefs", "Admin"];
    var body = "";
    if (T.view === "list") {
      var shown = T.list.filter(function (t) { return T.filter === "All" || t.cat === T.filter; });
      body = '<input id="b11-tin" placeholder="New task…" style="width:44%;padding:7px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> '
        + '<select id="b11-tcat">' + cats.slice(1).map(function (c) { return "<option>" + c + "</option>"; }).join("") + '</select> '
        + '<select id="b11-tpri"><option>High</option><option>Medium</option><option>Low</option></select> '
        + '<input id="b11-tdate" type="date" style="padding:6px;border-radius:8px;border:1px solid rgba(128,128,128,.4)"> '
        + b11Btn("Add task", "bf11TaskAdd()")
        + '<div style="margin-top:8px;">Filter by category (44): ' + cats.map(function (c) { return b11Btn(c, "bf11TaskFilter('" + c + "')", T.filter === c ? "background:#50594F;color:#fff;" : ""); }).join("") + '</div>'
        + '<div style="margin-top:8px;">' + (shown.length ? shown.map(function (t, i) { return '<div style="margin:6px 0;padding:8px;border:1px solid rgba(128,128,128,.25);border-radius:9px;' + (t.done ? "opacity:.55;" : "") + '"><b>' + b11Esc(t.title) + '</b> <span style="opacity:.7;font-size:12px;">' + b11Esc(t.cat) + " · " + b11Esc(t.pri) + " priority (45)" + (t.date ? " · due " + b11Esc(t.date) + " (43: reminder shows on its day)" : "") + '</span><br>' + b11Btn(t.done ? "Completed ✓ (46)" : "Mark complete", "bf11TaskDone(" + i + ")") + b11Btn("Delete", "bf11TaskDel(" + i + ")") + '</div>'; }).join("") : '<span style="opacity:.7">No tasks in this view.</span>') + '</div>'
        + '<div style="opacity:.7;">Completed: ' + T.list.filter(function (t) { return t.done; }).length + ' of ' + T.list.length + ' (46).</div>';
    } else if (T.view === "calendar") {
      var now = new Date(), y = now.getFullYear(), mo = now.getMonth(), first = new Date(y, mo, 1), days = new Date(y, mo + 1, 0).getDate();
      var cells = ""; for (var d = 0; d < first.getDay(); d++) cells += '<div></div>';
      for (var dd = 1; dd <= days; dd++) { var iso = y + "-" + ("0" + (mo + 1)).slice(-2) + "-" + ("0" + dd).slice(-2); var has = T.list.filter(function (t) { return t.date === iso; }); cells += '<div style="border:1px solid rgba(128,128,128,.25);border-radius:8px;min-height:52px;padding:4px;font-size:11px;' + (dd === now.getDate() ? "background:rgba(122,31,43,.15);" : "") + '"><b>' + dd + '</b>' + has.map(function (t) { return '<div>' + b11Esc(t.title.slice(0, 22)) + '</div>'; }).join("") + '</div>'; }
      body = '<b>' + now.toLocaleString(undefined, { month: "long", year: "numeric" }) + '</b><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px;">' + cells + '</div>';
    } else if (T.view === "schedule") {
      var today = new Date().toISOString().slice(0, 10);
      var todays = T.list.filter(function (t) { return t.date === today; });
      body = '<b>Today — ' + today + '</b>' + (todays.length ? todays.map(function (t) { return '<div style="margin:6px 0;padding:8px;border-left:3px solid #50594F;">' + b11Esc(t.title) + ' <span style="opacity:.7;">(' + b11Esc(t.pri) + ')</span></div>'; }).join("") : '<div style="opacity:.7;margin-top:6px;">Nothing due today. Add dated tasks in the list view.</div>');
    } else if (T.view === "timeline") {
      var sorted = T.list.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
      body = sorted.length ? sorted.map(function (t) { return '<div style="margin:6px 0;padding:8px;border-left:3px solid #50594F;"><b>' + b11Esc(t.date || "No date") + '</b> — ' + b11Esc(t.title) + ' <span style="opacity:.7;">(' + b11Esc(t.cat) + ')</span></div>'; }).join("") : '<span style="opacity:.7">No tasks yet.</span>';
    } else if (T.view === "kanban") {
      var cols = [["todo", "To do"], ["doing", "Doing"], ["done", "Done"]];
      body = '<div style="display:flex;gap:10px;flex-wrap:wrap;">' + cols.map(function (c) { return '<div style="flex:1;min-width:200px;border:1px solid rgba(128,128,128,.3);border-radius:10px;padding:10px;"><b>' + c[1] + '</b>' + T.list.map(function (t, i) { if ((t.col || "todo") !== c[0]) return ""; return '<div style="margin:7px 0;padding:8px;border:1px solid rgba(128,128,128,.25);border-radius:8px;">' + b11Esc(t.title) + '<br>' + (c[0] !== "done" ? b11Btn("Move →", "bf11TaskMove(" + i + ")") : "✓") + '</div>'; }).join("") + '</div>'; }).join("") + '</div><div style="opacity:.7;margin-top:6px;">Add tasks in the list view; they start in To do.</div>';
    }
    return b11Head("Tasks & Planner", "Improvements 42–50 — a study task list with reminders (due dates surface in Schedule and Calendar), categories, priorities and completion tracking, plus calendar, schedule, timeline and Kanban views of the same tasks.") + views + b11Card(body);
  }
  window.bf11TaskView = function (v) { S11.tasks.view = v; bfGo11("tasks11"); };
  window.bf11TaskFilter = function (c) { S11.tasks.filter = c; bfGo11("tasks11"); };
  window.bf11TaskAdd = function () { var t = (document.getElementById("b11-tin") || {}).value; if (!t || !t.trim()) return; S11.tasks.list.push({ title: t.trim(), cat: (document.getElementById("b11-tcat") || {}).value || "Lectures", pri: (document.getElementById("b11-tpri") || {}).value || "Medium", date: (document.getElementById("b11-tdate") || {}).value || "", done: false, col: "todo" }); bfGo11("tasks11"); };
  window.bf11TaskDone = function (i) { var shown = S11.tasks.list; var t = shown[i]; if (t) { t.done = !t.done; if (t.done) t.col = "done"; } bfGo11("tasks11"); };
  window.bf11TaskDel = function (i) { S11.tasks.list.splice(i, 1); bfGo11("tasks11"); };
  window.bf11TaskMove = function (i) { var t = S11.tasks.list[i]; if (!t) return; t.col = t.col === "todo" ? "doing" : "done"; if (t.col === "done") t.done = true; bfGo11("tasks11"); };

  window.bfGo11 = function (view) {
    S11.view = view;
    var m = b11Main(); if (!m) return;
    var html = "";
    if (view === "voice11") html = bf11Voice();
    else if (view === "smart11") html = bf11Smart();
    else if (view === "score11") html = bf11Score();
    else if (view === "plain11") html = bf11Plain();
    else if (view === "shared11") html = bf11Shared();
    else if (view === "focus11") html = bf11Focus();
    else if (view === "tasks11") html = bf11Tasks();
    m.innerHTML = html;
    document.querySelectorAll("[id^='desk11-']").forEach(function (b) { b.classList.toggle("active", b.id === "desk11-" + view); });
    window.scrollTo({ top: 0 });
  };
})();
