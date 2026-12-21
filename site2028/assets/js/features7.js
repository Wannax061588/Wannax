/* ============================================================================
   BarForge Everything Studio — the seventh improvement wave: all 150.
   Loads after features6.js. ADDITIVE ONLY: no existing content, questions,
   briefs, lectures, videos, or resources are changed. Everything new lives in
   ten new views (bfGo7) plus preference layers the student turns on.
   Student data is stored in this browser, like the rest of BarForge; group,
   partner, sharing, and sync features exchange through export / import
   files, the same pattern as Study Buddy mode. Question and explanation
   translation uses the free MyMemory service when the network allows it and
   falls back to a built-in legal glossary when it does not. Exam-day weather
   uses the free Open-Meteo service (forecasts reach ~16 days out, so the
   July 2028 forecast honestly cannot exist yet — the view says so and shows
   the current outlook for the test-center city instead).

   MAP OF THE 150
   Lecture Player ..... 1 queue · 2 autoplay · 3 shuffle · 4 repeat ·
                        5 chapter markers · 6 key moments · 7 difficulty ·
                        8 prerequisites · 9 learning path · 10 Q&A ·
                        11 feedback · 12 rating history · 13 recommendation
                        history · 14 speed presets · 15 discussion
   Question Lab ....... 16 explanation video · 17 Georgian/Russian
                        explanations · 18 translation · 19 difficulty
                        prediction · 20 per-question time limit ·
                        21 skip & return · 22 mark for review · 23 change
                        answer before submit · 24 confirmation ·
                        25–30 performance by subject / topic / difficulty /
                        time of day / type / lecture
   Brief Studio ....... 31 audio speed · 32 audio download · 33 print ·
                        34 share · 35 PDF export · 36 notes · 37 difficulty
                        rating · 38 bookmarks · 39 favorites · 40 search ·
                        41 filter by court · 42 filter by year ·
                        43 sort by date · 44 sort by name · 45 completion %
   Flashcard Studio ... 46 deck statistics · 47 image support · 48 tags ·
                        49 categories · 50 search · 51 shuffle ·
                        52 reverse mode · 53 timed mode · 54 mastery levels ·
                        55 due dates · 56 create from Resources ·
                        57 create from briefs · 58 create from questions ·
                        59 deck sharing · 60 deck import
   Essay Studio ....... 61 templates per subject · 62 samples by score ·
                        63 outline export · 64 autosave · 65 version
                        history · 66 word count goal · 67 paragraph timer ·
                        68 introduction examples · 69 conclusion examples ·
                        70 body paragraph examples · 71 transition phrases ·
                        72 legal phrases · 73 common mistakes · 74 checklist ·
                        75 peer grading
   Progress Studio .... 76 widgets · 77 past-self comparison · 78 goals per
                        subject · 79 milestones per subject · 80 falling-
                        behind alerts · 81 celebration · 82 report sharing ·
                        83 report print · 84 chart export · 85 data export ·
                        86 data import · 87 backup · 88 restore ·
                        89 sync across devices · 90 history
   Preferences ........ 91 font size · 92 font family · 93 alignment ·
                        94 letter spacing · 95 color blindness mode ·
                        96 TTS speed · 97 TTS voice · 98 TTS pitch ·
                        99 language (EN/KA/RU) · 100 timezone · 101 date
                        format · 102 time format · 103 notification sound ·
                        104 vibration · 105 brightness
   Together Studio .... 106 group chat · 107 group files · 108 group
                        calendar · 109 group goals · 110 group progress ·
                        111 leaderboard · 112 group challenges · 113 group
                        quizzes · 114 group discussions · 115 shared notes ·
                        116 partner chat · 117 partner files · 118 partner
                        progress comparison · 119 quiz duel · 120 partner
                        study sessions
   Resource Studio .... 121 read-aloud with follow-along highlighting ·
                        122 video version · 123 summary · 124 key points ·
                        125 comprehension check · 126 flashcards ·
                        127 margin notes · 128 highlight export ·
                        129 reading history · 130 search · 131 filter ·
                        132 sort · 133 export · 134 print · 135 share
   Exam Day HQ ........ 136 schedule · 137 tips · 138 packing list ·
                        139 prohibited items · 140 arrival reminder ·
                        141 seating info · 142 rules · 143 stress tips ·
                        144 sleep tips · 145 food tips · 146 hydration ·
                        147 last-minute review · 148 countdown ·
                        149 weather · 150 travel time
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- helpers ---------------- */
  function b7Esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;").replace(/"/g, "&quot;");
  }
  function b7Get(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function b7Set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function b7Main() { return document.getElementById("main-center-container"); }
  function b7Download(filename, text, mime) {
    try {
      var blob = new Blob([text], { type: mime || "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 400);
    } catch (e) {}
  }
  function b7Shuffle(arr, seed) {
    var a = arr.slice(), s = (seed || 7) % 2147483647; if (s <= 0) s += 2147483646;
    for (var i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; var j = s % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function b7PrintDoc(title, bodyHtml) {
    return "<!DOCTYPE html><html><head><meta charset='utf-8'><title>" + b7Esc(title) + "</title><style>" +
      "body{font-family:Georgia,serif;padding:36px;color:#1c1917;line-height:1.6}h1{font-size:23px}h2{font-size:16px;margin-top:18px;border-bottom:1px solid #ccc;padding-bottom:3px}p{font-size:13.5px}.box{background:#F7EFD2;border-left:4px solid #50594F;padding:10px 12px;margin:10px 0}" +
      "</style></head><body>" + bodyHtml + "<script>window.onload=function(){window.print();};<\/script></body></html>";
  }

  /* ---------------- preferences (91–105) ---------------- */
  var B7P = Object.assign({
    fontSize: "medium", fontFamily: "default", align: "left", spacing: "normal",
    cb: "off", ttsRate: 1, ttsPitch: 1, ttsVoice: "", lang: "en",
    tz: "America/New_York", dateFmt: "mdy", timeFmt: "12", sound: "chime", vibrate: true, brightness: 100
  }, b7Get("bf7-prefs", {}));
  function b7SavePrefs() { b7Set("bf7-prefs", B7P); }
  window.BF7P = B7P;
  function b7ApplyPrefs() {
    try {
      var b = document.body; if (!b) return;
      b.style.fontSize = B7P.fontSize === "small" ? "13.5px" : B7P.fontSize === "large" ? "17px" : "15px";
      if (B7P.fontFamily === "serif") b.style.fontFamily = "Georgia, 'Times New Roman', serif";
      else if (B7P.fontFamily === "atkinson") b.style.fontFamily = "'Atkinson Hyperlegible', Verdana, sans-serif";
      else if (B7P.fontFamily === "mono") b.style.fontFamily = "'JetBrains Mono', monospace";
      else b.style.fontFamily = "";
      var mc = document.querySelector(".main-center");
      if (mc) { mc.style.textAlign = B7P.align === "justify" ? "justify" : "left"; }
      b.style.letterSpacing = B7P.spacing === "wide" ? "0.03em" : B7P.spacing === "wider" ? "0.06em" : "";
      document.documentElement.setAttribute("data-bf7-cb", B7P.cb || "off");
      b.style.filter = B7P.brightness && B7P.brightness !== 100 ? "brightness(" + (B7P.brightness / 100) + ")" : "";
      document.documentElement.lang = B7P.lang === "ka" ? "ka" : B7P.lang === "ru" ? "ru" : "en";
    } catch (e) {}
  }
  function b7FmtDate(ts) {
    try {
      var opts = { timeZone: B7P.tz || undefined, hour12: B7P.timeFmt !== "24" };
      var d = new Date(ts);
      var date = B7P.dateFmt === "iso" ? d.toLocaleDateString("en-CA", { timeZone: B7P.tz })
        : B7P.dateFmt === "dmy" ? d.toLocaleDateString("en-GB", { timeZone: B7P.tz })
        : d.toLocaleDateString("en-US", { timeZone: B7P.tz });
      return date + " · " + d.toLocaleTimeString([], Object.assign(opts, { hour: "numeric", minute: "2-digit" }));
    } catch (e) { return new Date(ts).toLocaleString(); }
  }
  window.bf7FmtDate = b7FmtDate;
  /* 96–98. TTS with saved speed / pitch / voice */
  function b7Speak(text, rateOverride) {
    try {
      if (!("speechSynthesis" in window)) return false;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text || "").replace(/\s+/g, " ").slice(0, 1500));
      u.rate = rateOverride || B7P.ttsRate || 1;
      u.pitch = B7P.ttsPitch || 1;
      if (B7P.ttsVoice) {
        var vs = speechSynthesis.getVoices();
        for (var i = 0; i < vs.length; i++) if (vs[i].name === B7P.ttsVoice) { u.voice = vs[i]; break; }
      }
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  window.bf7Speak = b7Speak;
  window.bf7StopSpeak = function () { try { speechSynthesis.cancel(); } catch (e) {} };
  /* 103–104. Notification sound (WebAudio) + vibration */
  window.bf7Notify = function () {
    try {
      if (B7P.vibrate && navigator.vibrate) navigator.vibrate(120);
      if (B7P.sound === "off") return;
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ctx = new AC(), notes = B7P.sound === "bell" ? [880, 1320] : B7P.sound === "soft" ? [520] : [660, 880, 990];
      notes.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = f; o.type = "sine";
        g.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.14);
        g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.14 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.14 + 0.3);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + i * 0.14); o.stop(ctx.currentTime + i * 0.14 + 0.32);
      });
    } catch (e) {}
  };
  /* 99. UI language for the Everything Studio layer */
  var B7_I18N = {
    ka: { "Lecture Player": "ლექციების ფლეერი", "Question Lab": "კითხვების ლაბორატორია", "Brief Studio": "ქეისების სტუდია", "Flashcard Studio": "ბარათების სტუდია", "Essay Studio": "ესეების სტუდია", "Progress Studio": "პროგრესის სტუდია", "Preferences": "პარამეტრები", "Together Studio": "ერთად სწავლა", "Resource Studio": "რესურსების სტუდია", "Exam Day HQ": "გამოცდის დღე", "Play": "ჩართვა", "Save": "შენახვა", "Start": "დაწყება", "Back": "უკან" },
    ru: { "Lecture Player": "Плеер лекций", "Question Lab": "Лаборатория вопросов", "Brief Studio": "Студия брифов", "Flashcard Studio": "Студия карточек", "Essay Studio": "Студия эссе", "Progress Studio": "Студия прогресса", "Preferences": "Настройки", "Together Studio": "Учёба вместе", "Resource Studio": "Студия ресурсов", "Exam Day HQ": "День экзамена", "Play": "Играть", "Save": "Сохранить", "Start": "Начать", "Back": "Назад" }
  };
  function b7T(en) { var d = B7_I18N[B7P.lang]; return (d && d[en]) || en; }
  function b7Head(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + b7Esc(eyebrow) + '</div>' +
      '<h1 class="serif-h1">' + b7Esc(b7T(title)) + '</h1>' +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + "</p>" : "") + "</div>";
  }

  /* ---------------- data accessors ---------------- */
  function b7Subjects() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }
  function b7Subj(sid) { return b7Subjects().find(function (s) { return s.id === sid; }) || null; }
  function b7Lectures() {
    var out = [];
    b7Subjects().forEach(function (s) {
      (s.chapters || []).forEach(function (ch, idx) {
        if (ch.videoId) out.push({ key: s.id + ":" + idx, sid: s.id, sname: s.name, idx: idx, num: ch.num, title: ch.title, videoId: ch.videoId, videoTitle: ch.videoTitle || ch.title, duration: ch.duration || "", ch: ch });
      });
    });
    return out;
  }
  function b7Lec(key) { return b7Lectures().find(function (l) { return l.key === key; }) || null; }
  function b7Briefs() { try { return window.CASE_BRIEFS || []; } catch (e) { return []; } }
  function b7TopicOf(q) {
    var parts = String(q.badge || "").split("·").map(function (p) { return p.trim(); }).filter(Boolean);
    return parts.length ? parts[parts.length - 1] : "General";
  }
  function b7DiffOf(stem, options) {
    var words = String(stem || "").split(/\s+/).length + String((options || []).join(" ")).split(/\s+/).length;
    return words < 95 ? "Easy" : words < 165 ? "Medium" : "Hard";
  }
  function b7NormQ(q, lec) {
    return { id: String(q.id) + "@" + lec.key, sid: lec.sid, sname: lec.sname, lecKey: lec.key,
      lecture: lec.sname + " Ch. " + lec.num, topic: b7TopicOf(q),
      difficulty: b7DiffOf(q.stem, q.options),
      type: (q.correctIndices || []).length > 1 ? "Multi-select" : "Single best answer",
      stem: String(q.stem || "").replace(/^\d+\.\s*/, ""), options: q.options || [],
      correct: (q.correctIndices || [0])[0], explanation: q.explanation || "", videoId: lec.videoId };
  }
  function b7Pool(sidFilter, perChapter, seed) {
    var out = [];
    b7Lectures().forEach(function (lec) {
      if (sidFilter && sidFilter !== "mixed" && lec.sid !== sidFilter) return;
      var bank = null;
      try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(lec.sid, lec.num, lec.title || "") : null; } catch (e) {}
      if (bank && bank.length) bank.slice(0, perChapter || 2).forEach(function (q) { if (q && q.stem && q.options) out.push(b7NormQ(q, lec)); });
    });
    return b7Shuffle(out, seed || (Date.now() % 99991));
  }
  function b7ChapterPool(lec, n) {
    var bank = null;
    try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(lec.sid, lec.num, lec.title || "") : null; } catch (e) {}
    if (!bank) return [];
    return b7Shuffle(bank, Date.now() % 100000).slice(0, n || 5).map(function (q) { return b7NormQ(q, lec); });
  }
  /* ---------------- shared answer logs ---------------- */
  function b7LogAdd(entry) {
    var log = b7Get("bf7-log", []); log.push(entry);
    if (log.length > 6000) log = log.slice(log.length - 6000);
    b7Set("bf7-log", log);
  }
  function b7AllLogs() {
    var out = [];
    ["bf3-log", "bf4-log", "bf5-log", "bf6-log", "bf7-log"].forEach(function (k) {
      try { (b7Get(k, []) || []).forEach(function (e) { if (e && (e.correct === true || e.correct === false)) out.push(e); }); } catch (e) {}
    });
    out.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
    return out;
  }
  function b7DayKey(ts) { var d = new Date(ts); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  /* ---------------- translation (17, 18) ---------------- */
  var B7_GLOSS = {
    ka: { "court": "სასამართლო", "plaintiff": "მოსარჩელე", "defendant": "მოპასუხე", "jurisdiction": "იურისდიქცია", "negligence": "გაუფრთხილებლობა", "contract": "ხელშეკრულება", "evidence": "მტკიცებულება", "liability": "პასუხისმგებლობა", "damages": "ზიანი", "trial": "სასამართლო პროცესი", "judgment": "განაჩენი", "appeal": "აპელაცია", "statute": "კანონი", "duty": "მოვალეობა", "breach": "დარღვევა", "reasonable": "გონივრული", "hearsay": "გაგონილი ჩვენება", "witness": "მოწმე", "the correct answer is": "სწორი პასუხია" },
    ru: { "court": "суд", "plaintiff": "истец", "defendant": "ответчик", "jurisdiction": "юрисдикция", "negligence": "небрежность", "contract": "договор", "evidence": "доказательство", "liability": "ответственность", "damages": "убытки", "trial": "судебный процесс", "judgment": "решение суда", "appeal": "апелляция", "statute": "закон", "duty": "обязанность", "breach": "нарушение", "reasonable": "разумный", "hearsay": "свидетельство с чужих слов", "witness": "свидетель", "the correct answer is": "правильный ответ" }
  };
  function b7GlossTranslate(text, lang) {
    var out = String(text || ""), dict = B7_GLOSS[lang] || {};
    Object.keys(dict).sort(function (a, b) { return b.length - a.length; }).forEach(function (k) {
      out = out.replace(new RegExp("\\b" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi"), dict[k]);
    });
    return out;
  }
  window.bf7TranslateInto = function (elId, text, lang) {
    var el = document.getElementById(elId); if (!el) return;
    el.style.display = ""; el.innerHTML = "<em>Translating…</em>";
    var done = false;
    function fallback(note) {
      if (done) return; done = true;
      el.innerHTML = "<strong>" + (lang === "ka" ? "ქართული" : "Русский") + ":</strong> " + b7Esc(b7GlossTranslate(text, lang)) +
        '<div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">' + note + "</div>";
    }
    try {
      var url = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(String(text).slice(0, 450)) + "&langpair=en|" + lang;
      fetch(url).then(function (r) { return r.json(); }).then(function (j) {
        var t = j && j.responseData && j.responseData.translatedText;
        if (t && !done) { done = true; el.innerHTML = "<strong>" + (lang === "ka" ? "ქართული" : "Русский") + ":</strong> " + b7Esc(t) + '<div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">Translated with the free MyMemory service. Legal terms are double-checked against the rule in Resources — machine translation can miss a term of art.</div>'; }
        else fallback("Full translation service did not answer, so key legal terms were translated with the built-in glossary; the rest stays in English.");
      }).catch(function () { fallback("Translation service unreachable from this view, so key legal terms were translated with the built-in glossary; the rest stays in English."); });
      setTimeout(function () { fallback("Translation service timed out, so key legal terms were translated with the built-in glossary; the rest stays in English."); }, 6000);
    } catch (e) { fallback("Translation is not available in this view, so key legal terms were translated with the built-in glossary."); }
  };

  /* ==========================================================================
     LECTURE PLAYER — 1–15
     ========================================================================== */
  var B7PL = { subj: "civpro", sel: null };
  var B7YT = { player: null, ready: false, fallback: false };
  function b7Queue() { return b7Get("bf7-queue", []); }
  function b7PlayerSettings() { return Object.assign({ autoplay: true, shuffle: false, repeat: false, speed: 1 }, b7Get("bf7-player", {})); }
  function b7Difficulty(lec) {
    var words = 0;
    try { var r = lec.ch.resources || {}; words = [r.plainEnglish, r.rulesExceptions, r.landmarkCases, r.workedApplications].join(" ").split(/\s+/).length; } catch (e) {}
    var mins = parseInt(lec.duration, 10) || 10;
    var score = (mins >= 13 ? 2 : mins >= 11 ? 1 : 0) + (words >= 1600 ? 2 : words >= 900 ? 1 : 0);
    return { label: score >= 3 ? "Hard" : score >= 1 ? "Moderate" : "Easy", basis: mins + " min · ~" + words + " words of Resources" };
  }
  function b7Recommend() {
    var logs = b7AllLogs(), bySubj = {};
    logs.forEach(function (e) { if (!e.subject) return; bySubj[e.subject] = bySubj[e.subject] || { n: 0, c: 0 }; bySubj[e.subject].n++; if (e.correct) bySubj[e.subject].c++; });
    var worst = null;
    Object.keys(bySubj).forEach(function (sid) { var s = bySubj[sid]; if (s.n >= 5) { var acc = s.c / s.n; if (!worst || acc < worst.acc) worst = { sid: sid, acc: acc }; } });
    var lecs = b7Lectures();
    if (worst) { var hit = lecs.find(function (l) { return l.sid === worst.sid; }); if (hit) return { lec: hit, why: "Weakest subject by your answers (" + Math.round(worst.acc * 100) + "%): start its sequence here." }; }
    var watched = b7Get("bf7-watched", []);
    var next = lecs.find(function (l) { return watched.indexOf(l.key) < 0; });
    return next ? { lec: next, why: "Your next unwatched lecture in the guided sequence." } : null;
  }
  window.bf7PlSubj = function (v) { B7PL.subj = v; B7PL.sel = null; var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(); };
  window.bf7QueueAdd = function (key) { var q = b7Queue(); if (q.indexOf(key) < 0) { q.push(key); b7Set("bf7-queue", q); } var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true); };
  window.bf7QueueRemove = function (i) { var q = b7Queue(); q.splice(i, 1); b7Set("bf7-queue", q); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true); };
  window.bf7QueueClear = function () { b7Set("bf7-queue", []); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true); };
  window.bf7QueueMove = function (i, d) { var q = b7Queue(); var j = i + d; if (j < 0 || j >= q.length) return; var t = q[i]; q[i] = q[j]; q[j] = t; b7Set("bf7-queue", q); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true); };
  window.bf7PlayQueue = function () { var q = b7Queue(); if (!q.length) return; var st = b7PlayerSettings(); var order = st.shuffle ? b7Shuffle(q, Date.now() % 99991) : q; b7Set("bf7-now", order[0]); b7Set("bf7-order", order); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(); };
  window.bf7PlayKey = function (key) { b7Set("bf7-now", key); b7Set("bf7-order", [key]); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(); };
  window.bf7PlayNext = function () {
    var order = b7Get("bf7-order", b7Queue()), now = b7Get("bf7-now", null);
    var i = order.indexOf(now);
    var st = b7PlayerSettings();
    var nextKey = null;
    if (st.shuffle && order.length > 1) { do { nextKey = order[Math.floor(Math.random() * order.length)]; } while (nextKey === now); }
    else if (i >= 0 && i + 1 < order.length) nextKey = order[i + 1];
    if (nextKey) { b7Set("bf7-now", nextKey); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(); }
  };
  window.bf7ToggleSetting = function (k) { var st = b7PlayerSettings(); st[k] = !st[k]; b7Set("bf7-player", st); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true); };
  window.bf7SetSpeed = function (r) { var st = b7PlayerSettings(); st.speed = r; b7Set("bf7-player", st); b7YtCommand("setPlaybackRate", [r]); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true); };
  window.bf7SaveSpeedPreset = function () {
    var nameEl = document.getElementById("bf7-speed-name"), rateEl = document.getElementById("bf7-speed-rate");
    if (!nameEl || !rateEl || !nameEl.value.trim()) return;
    var presets = b7Get("bf7-speed-presets", []); presets.push({ name: nameEl.value.trim(), rate: parseFloat(rateEl.value) || 1 });
    b7Set("bf7-speed-presets", presets); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true);
  };
  window.bf7DelSpeedPreset = function (i) { var p = b7Get("bf7-speed-presets", []); p.splice(i, 1); b7Set("bf7-speed-presets", p); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true); };
  window.bf7Seek = function (frac) {
    try {
      if (B7YT.player && B7YT.player.getDuration) { B7YT.player.seekTo(B7YT.player.getDuration() * frac, true); B7YT.player.playVideo(); return; }
    } catch (e) {}
    var f = document.getElementById("bf7-yt-frame");
    if (f) f.contentWindow.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: [] }), "*");
  };
  window.bf7MarkWatched = function (key) {
    var w = b7Get("bf7-watched", []); if (w.indexOf(key) < 0) { w.push(key); b7Set("bf7-watched", w); }
    var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true);
  };
  window.bf7RateLecture = function (key, stars) {
    var h = b7Get("bf7-rating-history", []); h.push({ key: key, stars: stars, ts: Date.now() }); b7Set("bf7-rating-history", h);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true);
  };
  window.bf7AskQ = function (key) {
    var el = document.getElementById("bf7-qa-input"); if (!el || !el.value.trim()) return;
    var lec = b7Lec(key); var question = el.value.trim();
    var words = question.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(function (w) { return w.length > 3; });
    var text = "";
    try { var r = lec.ch.resources || {}; text = [r.plainEnglish, r.rulesExceptions, r.landmarkCases, r.workedApplications, lec.ch.examNote || ""].join("\n"); } catch (e) {}
    var best = "", bestScore = 0;
    text.split(/(?<=[.!?])\s+/).forEach(function (sent) {
      var sc = 0, low = sent.toLowerCase();
      words.forEach(function (w) { if (low.indexOf(w) >= 0) sc++; });
      if (sc > bestScore) { bestScore = sc; best = sent; }
    });
    var all = b7Get("bf7-qa", {}); all[key] = all[key] || [];
    all[key].push({ q: question, a: bestScore > 0 ? best : "No sentence in this lecture's Resources matched that wording. Try the doctrine's key terms, or raise it in the Discussion below — and check the Resources tab for this chapter.", ts: Date.now() });
    b7Set("bf7-qa", all);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true);
  };
  window.bf7PostDiscuss = function (key) {
    var el = document.getElementById("bf7-disc-input"); if (!el || !el.value.trim()) return;
    var all = b7Get("bf7-discuss", {}); all[key] = all[key] || [];
    all[key].push({ text: el.value.trim(), ts: Date.now() }); b7Set("bf7-discuss", all);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true);
  };
  window.bf7SaveFeedback = function (key) {
    var c = document.getElementById("bf7-fb-clarity"), p = document.getElementById("bf7-fb-pacing"), t = document.getElementById("bf7-fb-text");
    var all = b7Get("bf7-feedback", []); all.push({ key: key, clarity: c ? c.value : "", pacing: p ? p.value : "", text: t ? t.value.trim() : "", ts: Date.now() });
    b7Set("bf7-feedback", all); bf7Notify();
    var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true);
  };
  window.bf7ExportDiscuss = function (key) {
    var all = b7Get("bf7-discuss", {}), lec = b7Lec(key);
    var lines = (all[key] || []).map(function (d) { return "[" + b7FmtDate(d.ts) + "] " + d.text; }).join("\n");
    b7Download("barforge-discussion.txt", "Discussion — " + (lec ? lec.sname + " Ch. " + lec.num + " " + lec.title : key) + "\n\n" + (lines || "No posts yet."), "text/plain;charset=utf-8");
  };
  function b7YtCommand(func, args) {
    try { if (B7YT.player && B7YT.player[func]) { B7YT.player[func].apply(B7YT.player, args); return; } } catch (e) {}
    var f = document.getElementById("bf7-yt-frame");
    if (f) { try { f.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), "*"); } catch (e) {} }
  }
  function b7OnYtEnded() {
    var st = b7PlayerSettings(), now = b7Get("bf7-now", null);
    if (now) { var w = b7Get("bf7-watched", []); if (w.indexOf(now) < 0) { w.push(now); b7Set("bf7-watched", w); } }
    if (st.repeat) { try { if (B7YT.player) { B7YT.player.seekTo(0); B7YT.player.playVideo(); } } catch (e) {} return; }
    if (st.autoplay) bf7PlayNext();
  }
  function b7YtInit(keep) {
    setTimeout(function () {
      var holder = document.getElementById("bf7-yt-holder"); if (!holder) return;
      var nowKey = b7Get("bf7-now", null), lec = nowKey ? b7Lec(nowKey) : null;
      if (!lec) return;
      var st = b7PlayerSettings();
      function useFallback() {
        if (!document.getElementById("bf7-yt-holder")) return;
        holder.innerHTML = '<iframe id="bf7-yt-frame" src="https://www.youtube.com/embed/' + lec.videoId + '?enablejsapi=1&rel=0" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen title="' + b7Esc(lec.videoTitle) + '"></iframe>';
        setTimeout(function () { b7YtCommand("setPlaybackRate", [st.speed]); }, 1200);
      }
      if (window.YT && YT.Player) {
        try {
          holder.innerHTML = '<div id="bf7-yt-api"></div>';
          B7YT.player = new YT.Player("bf7-yt-api", {
            width: "100%", height: "100%", videoId: lec.videoId,
            playerVars: { rel: 0, playsinline: 1 },
            events: { onReady: function (ev) { try { ev.target.setPlaybackRate(st.speed); } catch (e) {} }, onStateChange: function (ev) { if (ev.data === 0) b7OnYtEnded(); } }
          });
          var apiDiv = document.getElementById("bf7-yt-api");
          if (apiDiv) { apiDiv.style.position = "absolute"; apiDiv.style.top = "0"; apiDiv.style.left = "0"; apiDiv.style.width = "100%"; apiDiv.style.height = "100%"; }
          return;
        } catch (e) {}
      }
      if (!window.__bf7YtLoading) {
        window.__bf7YtLoading = true;
        var tag = document.createElement("script"); tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
        var prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function () { if (prev) prev(); if (document.getElementById("bf7-yt-holder")) b7YtInit(); };
        setTimeout(function () { if (document.getElementById("bf7-yt-frame") == null && document.getElementById("bf7-yt-api") == null) useFallback(); }, 4500);
      }
      useFallback();
    }, 60);
  }
  function bf7RenderPlayer() {
    var lecs = b7Lectures(), queue = b7Queue(), st = b7PlayerSettings();
    var nowKey = b7Get("bf7-now", null), now = nowKey ? b7Lec(nowKey) : null;
    var watched = b7Get("bf7-watched", []);
    /* 13. Recommendation history — record today's recommendation */
    var rec = b7Recommend();
    if (rec) {
      var rh = b7Get("bf7-rec-history", []);
      if (!rh.length || rh[rh.length - 1].key !== rec.lec.key || b7DayKey(rh[rh.length - 1].ts) !== b7DayKey(Date.now())) {
        rh.push({ key: rec.lec.key, why: rec.why, ts: Date.now() }); b7Set("bf7-rec-history", rh.slice(-40));
      }
    }
    var html = b7Head("EVERYTHING STUDIO · LECTURES 1–15", "Lecture Player",
      "Queue lectures and play them in order, with autoplay, shuffle, and repeat. Jump by chapter markers and key moments, see difficulty and prerequisites before you start, follow the guided learning path, and keep Q&A, discussion, feedback, and your rating history on the same page.");
    /* Player stage */
    html += '<div class="media-stage"><div class="media-stage-header"><span style="font-weight:600;">' + (now ? b7Esc(now.sname + " · Ch. " + now.num + " — " + now.title) : "Nothing loaded — pick a lecture or play your queue") + '</span>' +
      (now ? '<span class="pill-badge gold">' + b7Esc(b7Difficulty(now).label) + " · " + b7Esc(b7Difficulty(now).basis) + "</span>" : "") + "</div>" +
      '<div class="video-aspect-box"><div id="bf7-yt-holder" style="position:absolute;top:0;left:0;width:100%;height:100%;">' +
      (now ? "" : '<div style="padding:26px; color:#e5e0d5; font-size:14px;">Add lectures to the queue below, then press Play queue — or open any lecture from the picker.</div>') + "</div></div>" +
      '<div class="media-stage-footer"><span style="display:flex; gap:6px; flex-wrap:wrap;">' +
      '<button class="btn btn-sm" onclick="bf7PlayNext()">Next in queue</button>' +
      '<button class="btn btn-sm' + (st.autoplay ? " btn-primary" : "") + '" onclick="bf7ToggleSetting(\'autoplay\')">Autoplay ' + (st.autoplay ? "on" : "off") + "</button>" +
      '<button class="btn btn-sm' + (st.shuffle ? " btn-primary" : "") + '" onclick="bf7ToggleSetting(\'shuffle\')">Shuffle ' + (st.shuffle ? "on" : "off") + "</button>" +
      '<button class="btn btn-sm' + (st.repeat ? " btn-primary" : "") + '" onclick="bf7ToggleSetting(\'repeat\')">Repeat ' + (st.repeat ? "on" : "off") + "</button>" +
      (now ? '<button class="btn btn-sm" onclick="bf7MarkWatched(\'' + now.key + '\')">' + (watched.indexOf(now.key) >= 0 ? "Watched ✓" : "Mark watched") + "</button>" : "") +
      '</span><span>Speed: ' + [0.75, 1, 1.25, 1.5, 2].map(function (r) { return '<button class="btn btn-sm' + (st.speed === r ? " btn-primary" : "") + '" onclick="bf7SetSpeed(' + r + ')">' + r + "x</button>"; }).join(" ") + "</span></div>" +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-top:10px;"><input id="bf7-speed-name" placeholder="Preset name (e.g. Commute)" style="font:inherit; font-size:12.5px; padding:6px 9px; border-radius:6px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-primary);">' +
      '<select id="bf7-speed-rate" class="bf4-select">' + [0.75, 1, 1.25, 1.5, 1.75, 2].map(function (r) { return '<option value="' + r + '">' + r + "x</option>"; }).join("") + '</select>' +
      '<button class="btn btn-sm" onclick="bf7SaveSpeedPreset()">' + b7T("Save") + ' speed preset</button>' +
      b7Get("bf7-speed-presets", []).map(function (p, i) { return '<span style="display:inline-flex; gap:4px; align-items:center;"><button class="btn btn-sm" onclick="bf7SetSpeed(' + p.rate + ')">' + b7Esc(p.name) + " · " + p.rate + 'x</button><button class="btn btn-sm" onclick="bf7DelSpeedPreset(' + i + ')" aria-label="Delete preset">×</button></span>'; }).join("") + "</div></div>";
    if (now) {
      var ch = now.ch, r = ch.resources || {};
      /* 8. Prerequisites */
      var subj = b7Subj(now.sid), prereqs = [];
      if (subj) subj.chapters.forEach(function (c, i) { if (i < now.idx && i >= now.idx - 2) prereqs.push({ idx: i, num: c.num, title: c.title }); });
      html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Before this lecture — prerequisites</div>' +
        (prereqs.length ? prereqs.map(function (p) { return '<div class="bf-task-row"><span style="font-size:13.5px;">Ch. ' + p.num + " — " + b7Esc(p.title) + '</span><button class="btn btn-sm" onclick="openSubject(\'' + now.sid + "'," + p.idx + ",'lectures')\">Open</button></div>"; }).join("") : '<p style="font-size:13.5px; margin-top:6px;">None — this is the first lecture of ' + b7Esc(now.sname) + ", so you can start cold.</p>") +
        '<div class="serif-h3" style="margin-top:14px;">Rate this lecture</div><div style="display:flex; gap:5px; margin-top:6px;">' +
        [1, 2, 3, 4, 5].map(function (n) { return '<button class="btn btn-sm" onclick="bf7RateLecture(\'' + now.key + "'," + n + ')">' + n + " ★</button>"; }).join("") + "</div></div>";
      /* 5. Chapter markers */
      var markers = [["Introduction", 0], ["Plain English", 0.08], ["Rules & Exceptions", 0.3], ["Landmark Cases", 0.55], ["Worked Applications", 0.75], ["NY Distinction", 0.9]];
      html += '<div class="card" style="padding:16px;"><div class="serif-h3">Chapter markers</div><p style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">Sections of this lecture, in teaching order — jump straight to the part you need.</p>' +
        markers.map(function (mk) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + mk[0] + '</span><button class="btn btn-sm" onclick="bf7Seek(' + mk[1] + ')">Jump · ' + Math.round(mk[1] * 100) + "%</button></div>"; }).join("") + "</div></div>";
      /* 6. Key moments */
      var moments = String(r.landmarkCases || "").split("\n").map(function (x) { return x.replace(/^•\s*/, "").trim(); }).filter(Boolean).slice(0, 5);
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Key moments</div>' +
        (moments.length ? moments.map(function (mo, i) { return '<div class="bf-task-row"><span style="font-size:13.5px; line-height:1.55;">' + b7Esc(mo.slice(0, 220)) + '</span><button class="btn btn-sm" onclick="bf7Seek(' + (0.5 + i * 0.09).toFixed(2) + ')">Jump to moment</button></div>'; }).join("") : '<p style="font-size:13.5px; margin-top:6px;">This lecture\'s key moments are its landmark cases — see the Resources tab for the full list.</p>') + "</div>";
      /* 10. Q&A + 15. Discussion */
      var qa = b7Get("bf7-qa", {})[now.key] || [], disc = b7Get("bf7-discuss", {})[now.key] || [];
      html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Lecture Q&amp;A</div>' +
        '<p style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">Ask about this lecture — the answer is pulled from this lecture\'s own Resources text.</p>' +
        '<textarea id="bf7-qa-input" class="bf2-textarea" rows="2" placeholder="e.g. When does supplemental jurisdiction fail?"></textarea>' +
        '<button class="btn btn-sm btn-primary" style="margin-top:6px;" onclick="bf7AskQ(\'' + now.key + '\')">Ask</button>' +
        qa.slice().reverse().map(function (x) { return '<div style="margin-top:10px; font-size:13.5px; line-height:1.6;"><strong>Q:</strong> ' + b7Esc(x.q) + '<br><strong>A:</strong> ' + b7Esc(x.a) + "</div>"; }).join("") + "</div>" +
        '<div class="card" style="padding:16px;"><div class="serif-h3">Lecture discussion</div>' +
        '<textarea id="bf7-disc-input" class="bf2-textarea" rows="2" placeholder="A point to discuss about this lecture…"></textarea>' +
        '<div style="display:flex; gap:6px; margin-top:6px;"><button class="btn btn-sm btn-primary" onclick="bf7PostDiscuss(\'' + now.key + '\')">Post</button><button class="btn btn-sm" onclick="bf7ExportDiscuss(\'' + now.key + '\')">Export discussion file</button></div>' +
        disc.slice().reverse().map(function (d) { return '<div style="margin-top:9px; font-size:13.5px; line-height:1.6; padding:8px 10px; border:1px solid var(--border-color); border-radius:6px;">' + b7Esc(d.text) + '<div style="font-size:11.5px; color:var(--text-muted);">' + b7FmtDate(d.ts) + "</div></div>"; }).join("") + "</div></div>";
      /* 11. Feedback */
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Lecture feedback</div>' +
        '<div class="bf2-quiz-form" style="margin-top:10px;"><label>Clarity<select id="bf7-fb-clarity">' + [5, 4, 3, 2, 1].map(function (n) { return "<option value='" + n + "'>" + n + " / 5</option>"; }).join("") + '</select></label>' +
        '<label>Pacing<select id="bf7-fb-pacing">' + ["Just right", "Too slow", "Too fast"].map(function (n) { return "<option>" + n + "</option>"; }).join("") + "</select></label></div>" +
        '<textarea id="bf7-fb-text" class="bf2-textarea" rows="2" placeholder="What helped, what was missing…"></textarea>' +
        '<button class="btn btn-sm btn-primary" style="margin-top:6px;" onclick="bf7SaveFeedback(\'' + now.key + '\')">Save feedback</button>' +
        (function () { var mine = b7Get("bf7-feedback", []).filter(function (f) { return f.key === now.key; }); return mine.length ? '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Your saved feedback on this lecture: ' + mine.length + " entr" + (mine.length === 1 ? "y" : "ies") + " · latest clarity " + b7Esc(mine[mine.length - 1].clarity) + "/5, pacing “" + b7Esc(mine[mine.length - 1].pacing) + "”.</p>" : ""; })() + "</div>";
    }
    /* 1. Queue */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;"><div class="serif-h3">Playback queue</div>' +
      '<span style="display:flex; gap:6px;"><button class="btn btn-sm btn-primary" onclick="bf7PlayQueue()">' + b7T("Play") + ' queue</button><button class="btn btn-sm" onclick="bf7QueueClear()">Clear queue</button></span></div>' +
      (queue.length ? queue.map(function (k, i) { var l = b7Lec(k); if (!l) return ""; return '<div class="bf-task-row"><span style="font-size:13.5px;">' + (i + 1) + ". " + b7Esc(l.sname) + " · Ch. " + l.num + " — " + b7Esc(l.title) + (watched.indexOf(k) >= 0 ? ' <span class="pill-badge gold">watched</span>' : "") + '</span><span style="display:flex; gap:4px;"><button class="btn btn-sm" onclick="bf7PlayKey(\'' + k + '\')">Play</button><button class="btn btn-sm" onclick="bf7QueueMove(' + i + ', -1)">↑</button><button class="btn btn-sm" onclick="bf7QueueMove(' + i + ', 1)">↓</button><button class="btn btn-sm" onclick="bf7QueueRemove(' + i + ')">Remove</button></span></div>'; }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">Queue is empty — add lectures from the picker below.</p>') + "</div>";
    /* Picker + difficulty (7) */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Add lectures</div>' +
      '<div style="margin-top:8px;"><select class="bf4-select" onchange="bf7PlSubj(this.value)">' + b7Subjects().map(function (s) { return '<option value="' + s.id + '"' + (B7PL.subj === s.id ? " selected" : "") + ">" + b7Esc(s.name) + "</option>"; }).join("") + "</select></div>" +
      lecs.filter(function (l) { return l.sid === B7PL.subj; }).map(function (l) { var d = b7Difficulty(l); return '<div class="bf-task-row"><span style="font-size:13.5px;">Ch. ' + l.num + " — " + b7Esc(l.title) + ' <span class="pill-badge' + (d.label === "Hard" ? " burgundy" : d.label === "Moderate" ? " gold" : "") + '">' + d.label + "</span> <span style='color:var(--text-muted); font-size:12px;'>" + b7Esc(d.basis) + "</span></span><span style='display:flex; gap:4px;'><button class='btn btn-sm' onclick='bf7PlayKey(\"" + l.key + "\")'>Play</button><button class='btn btn-sm' onclick='bf7QueueAdd(\"" + l.key + "\")'>+ Queue</button></span></div>"; }).join("") + "</div>";
    /* 9. Learning path */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Learning path — ' + b7Esc((b7Subj(B7PL.subj) || {}).name || "") + '</div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">The guided order for this subject. Your next step is highlighted; queue the whole remaining path in one tap.</p>' +
      (function () {
        var path = lecs.filter(function (l) { return l.sid === B7PL.subj; });
        var nextFound = false;
        var rows = path.map(function (l, i) {
          var done = watched.indexOf(l.key) >= 0;
          var isNext = !done && !nextFound; if (isNext) nextFound = true;
          return '<div class="bf-task-row"' + (isNext ? ' style="background:var(--accent-gold-bg); padding-left:8px; padding-right:8px; border-radius:6px;"' : "") + '><span style="font-size:13.5px;">' + (i + 1) + ". Ch. " + l.num + " — " + b7Esc(l.title) + (done ? ' <span class="pill-badge gold">done</span>' : isNext ? ' <span class="pill-badge burgundy">next step</span>' : "") + '</span><button class="btn btn-sm" onclick="bf7PlayKey(\'' + l.key + '\')">Play</button></div>';
        }).join("");
        return rows + '<div style="margin-top:10px;"><button class="btn btn-sm btn-primary" onclick="bf7QueuePath()">Queue the remaining path</button></div>';
      })() + "</div>";
    /* 12 + 13. Histories */
    var ratings = b7Get("bf7-rating-history", []);
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Your rating history</div>' +
      (ratings.length ? ratings.slice().reverse().slice(0, 12).map(function (x) { var l = b7Lec(x.key); return '<div class="bf-task-row"><span style="font-size:13px;">' + (l ? b7Esc(l.sname) + " Ch. " + l.num : x.key) + '</span><span style="font-size:13px;"><strong>' + x.stars + ' ★</strong> · <span style="color:var(--text-muted);">' + b7FmtDate(x.ts) + "</span></span></div>"; }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">Rate lectures above and the history builds here.</p>') + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Recommendation history</div>' +
      (function () { var rh = b7Get("bf7-rec-history", []); return rh.length ? rh.slice().reverse().slice(0, 10).map(function (x) { var l = b7Lec(x.key); return '<div style="margin-top:9px; font-size:13.5px; line-height:1.55;"><strong>' + (l ? b7Esc(l.sname) + " Ch. " + l.num + " — " + b7Esc(l.title) : x.key) + '</strong><br><span style="color:var(--text-secondary);">' + b7Esc(x.why) + '</span><br><span style="color:var(--text-muted); font-size:12px;">' + b7FmtDate(x.ts) + "</span></div>"; }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">Recommendations you are shown are recorded here.</p>'; })() + "</div></div>";
    return html;
  }
  window.bf7QueuePath = function () {
    var watched = b7Get("bf7-watched", []);
    var rest = b7Lectures().filter(function (l) { return l.sid === B7PL.subj && watched.indexOf(l.key) < 0; }).map(function (l) { return l.key; });
    b7Set("bf7-queue", rest); var m = b7Main(); if (m) m.innerHTML = bf7RenderPlayer(); b7YtInit(true);
  };

  /* ==========================================================================
     QUESTION LAB — 16–30
     A run keeps every answer editable until you confirm on the review
     screen (23, 24). Skipped and marked questions wait for you there (21, 22).
     ========================================================================== */
  var B7R = null;
  window.bf7QStart = function () {
    var subjEl = document.getElementById("bf7-q-subject"), lenEl = document.getElementById("bf7-q-len"), limEl = document.getElementById("bf7-q-limit");
    var sid = subjEl ? subjEl.value : "mixed";
    var len = lenEl ? Math.max(1, Math.min(30, parseInt(lenEl.value, 10) || 10)) : 10;
    var limit = limEl ? Math.max(0, parseInt(limEl.value, 10) || 0) : 0;
    var pool = b7Pool(sid, 2, Date.now() % 99991).slice(0, len);
    var st = document.getElementById("bf7-q-status");
    if (!pool.length) { if (st) st.textContent = "No questions available for that subject yet."; return; }
    B7R = { set: pool, answers: {}, marked: {}, cur: 0, phase: "run", limit: limit, qLeft: limit, subjectLabel: sid === "mixed" ? "All subjects" : (b7Subj(sid) || {}).name, results: null };
    b7RenderQRun();
  };
  function b7QTimerTick() {
    var el = document.getElementById("bf7-q-timer");
    if (!el || !B7R || B7R.phase !== "run") { clearInterval(window.__bf7QTimer); return; }
    if (B7R.limit > 0) {
      B7R.qLeft -= 0.5;
      el.textContent = Math.max(0, Math.ceil(B7R.qLeft)) + "s left for this question";
      if (B7R.qLeft <= 0) {
        if (B7R.answers[B7R.cur] == null) B7R.timedOut = B7R.timedOut || {}, B7R.timedOut[B7R.cur] = true;
        if (B7R.cur + 1 < B7R.set.length) { B7R.cur++; B7R.qLeft = B7R.limit; b7RenderQRun(); }
        else { B7R.phase = "review"; b7RenderQRun(); }
      }
    } else el.textContent = "No per-question limit";
  }
  function b7RenderQRun() {
    var main = b7Main(); if (!main || !B7R) return;
    var r = B7R;
    clearInterval(window.__bf7QTimer);
    if (r.phase === "run") {
      var q = r.set[r.cur];
      var html = b7Head("EVERYTHING STUDIO · QUESTION LAB", "Question Lab",
        "Question " + (r.cur + 1) + " of " + r.set.length + " · Predicted difficulty is shown before you answer. You can change any answer until you confirm on the review screen.");
      html += '<div class="card" style="padding:18px;">' +
        '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; justify-content:space-between;"><span style="display:flex; gap:6px; flex-wrap:wrap;"><span class="pill-badge burgundy">' + b7Esc(q.topic) + '</span><span class="pill-badge gold">Predicted: ' + b7Esc(q.difficulty) + '</span><span class="pill-badge">' + b7Esc(q.lecture) + '</span></span>' +
        '<span style="font-size:12.5px; color:var(--text-muted);" id="bf7-q-timer">' + (r.limit ? r.limit + "s left for this question" : "No per-question limit") + "</span></div>" +
        '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Prediction basis: reading load of the stem and answers — longer reads are harder to finish at exam pace. Your own history with this doctrine matters more; the breakdowns below show it.</p>' +
        '<p style="font-size:15px; line-height:1.65; margin-top:10px;">' + b7Esc(q.stem) + "</p>" +
        '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;"><button class="btn btn-sm" onclick="bf7TrCur(\'ka\')">Translate question · ქართული</button><button class="btn btn-sm" onclick="bf7TrCur(\'ru\')">Translate question · Русский</button></div>' +
        '<div id="bf7-q-tr" style="display:none; margin-top:8px; font-size:13.5px; line-height:1.65; padding:10px 12px; border:1px solid var(--border-color); border-radius:8px;"></div>' +
        '<div style="display:flex; flex-direction:column; gap:8px; margin-top:12px;">' +
        q.options.map(function (opt, idx) {
          var picked = r.answers[r.cur] === idx;
          return '<button class="btn" style="text-align:left; white-space:normal; line-height:1.5;' + (picked ? " border-color:var(--accent-burgundy); background:var(--bg-selected);" : "") + '" onclick="bf7QPick(' + idx + ')"><strong>' + "ABCDEFGH"[idx] + ".</strong> " + b7Esc(opt) + "</button>";
        }).join("") + "</div>" +
        '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:14px;">' +
        '<button class="btn btn-sm" onclick="bf7QMove(-1)"' + (r.cur === 0 ? " disabled" : "") + ">← Previous</button>" +
        '<button class="btn btn-sm" onclick="bf7QMove(1)">' + (r.cur + 1 >= r.set.length ? "Go to review →" : "Next →") + "</button>" +
        '<button class="btn btn-sm" onclick="bf7QSkip()">Skip &amp; return later</button>' +
        '<button class="btn btn-sm' + (r.marked[r.cur] ? " btn-primary" : "") + '" onclick="bf7QMark()">Mark for review' + (r.marked[r.cur] ? " ✓" : "") + "</button>" +
        '<button class="btn btn-sm btn-primary" onclick="bf7QReview()">Review &amp; confirm answers</button></div>' +
        '<div style="display:flex; gap:4px; flex-wrap:wrap; margin-top:12px;">' + r.set.map(function (_, i) {
          var stl = r.answers[i] != null ? " btn-primary" : r.marked[i] ? "" : "";
          return '<button class="btn btn-sm' + stl + '" style="' + (r.marked[i] ? "border-color:var(--status-amber); background:var(--status-amber-bg);" : "") + (i === r.cur ? " outline:2px solid var(--accent-burgundy);" : "") + '" onclick="bf7QGo(' + i + ')">' + (i + 1) + (r.marked[i] ? " ⚑" : "") + (r.answers[i] == null ? " ·" : "") + "</button>";
        }).join("") + "</div>" +
        '<p style="font-size:12px; color:var(--text-muted); margin-top:6px;">Grid key: filled = answered · ⚑ = marked for review · “·” = not answered yet.</p></div>';
      main.innerHTML = html;
      if (r.limit > 0) { window.__bf7QTimer = setInterval(b7QTimerTick, 500); }
      window.scrollTo({ top: 0 });
      return;
    }
    if (r.phase === "review") {
      var html2 = b7Head("EVERYTHING STUDIO · QUESTION LAB", "Review & confirm before submitting",
        "Nothing is final yet. Jump back to any question to change it, then confirm — only then are answers scored and logged.");
      html2 += '<div class="card" style="padding:16px;">' + r.set.map(function (q, i) {
        var a = r.answers[i];
        return '<div class="bf-task-row"><span style="font-size:13.5px;">Q' + (i + 1) + " · " + b7Esc(q.topic) + (r.marked[i] ? ' <span class="pill-badge gold">⚑ marked for review</span>' : "") + ((r.timedOut || {})[i] ? ' <span class="pill-badge burgundy">time ran out</span>' : "") + '<br><span style="color:var(--text-muted); font-size:12.5px;">' + (a == null ? "Not answered — skipped" : "Your answer: " + "ABCDEFGH"[a] + ". " + b7Esc(q.options[a]).slice(0, 110)) + '</span></span><button class="btn btn-sm" onclick="bf7QGo(' + i + ')">Change answer</button></div>';
      }).join("") +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px;"><button class="btn btn-primary" onclick="bf7QSubmit()">Confirm &amp; submit</button><button class="btn" onclick="bf7QBackToRun()">Keep working</button></div></div>';
      main.innerHTML = html2; window.scrollTo({ top: 0 });
      return;
    }
    /* done */
    var res = r.results, right = res.filter(function (x) { return x.correct; }).length;
    var pct = res.length ? Math.round(right / res.length * 100) : 0;
    var html3 = b7Head("EVERYTHING STUDIO · QUESTION LAB", "Results — " + pct + "%",
      right + " of " + res.length + " correct. Every explanation can be watched as the lecture video that teaches it, or read in Georgian or Russian.");
    html3 += res.map(function (x, i) {
      return '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="font-size:13px; font-weight:700;">' + (i + 1) + ". " + (x.correct ? "Correct" : "Not correct") + " · " + b7Esc(x.topic) + " · " + b7Esc(x.difficulty) + " · " + b7Esc(x.lecture) + "</div>" +
        '<p style="font-size:14px; line-height:1.65; margin-top:5px;">' + b7Esc(x.stem) + "</p>" +
        '<p style="font-size:13.5px; margin-top:4px;">Correct answer: <strong>' + "ABCDEFGH"[x.correctIdx] + ".</strong> " + b7Esc(x.options[x.correctIdx] || "") + "</p>" +
        '<p style="font-size:13.5px; line-height:1.65; margin-top:4px;">' + b7Esc(x.explanation) + "</p>" +
        '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;"><button class="btn btn-sm" onclick="bf7QVideo(' + i + ')">▶ Watch the explanation video</button>' +
        '<button class="btn btn-sm" onclick="bf7QTr(' + i + ',\'ka\')">Explanation · ქართული</button><button class="btn btn-sm" onclick="bf7QTr(' + i + ',\'ru\')">Explanation · Русский</button>' +
        '<button class="btn btn-sm" onclick="bf7Speak(window.__bf7LastExpl||\'\')">Listen</button></div>' +
        '<div id="bf7-q-vid-' + i + '" style="display:none; margin-top:10px;"><div class="video-aspect-box"><iframe src="https://www.youtube.com/embed/' + x.videoId + '?rel=0" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="encrypted-media; picture-in-picture" allowfullscreen title="Lecture video for this question"></iframe></div><p style="font-size:12px; color:var(--text-muted); margin-top:5px;">This is the full lecture that teaches this question\'s doctrine — the video explanation for the question.</p></div>' +
        '<div id="bf7-q-tr-' + i + '" style="display:none; margin-top:8px; font-size:13.5px; line-height:1.65; padding:10px 12px; border:1px solid var(--border-color); border-radius:8px;"></div></div>';
    }).join("");
    html3 += '<div class="card" style="padding:16px;"><button class="btn btn-primary" onclick="bfGo7(\'questions7\')">Back to Question Lab</button></div>';
    main.innerHTML = html3; window.scrollTo({ top: 0 });
  }
  window.bf7QPick = function (idx) { if (B7R && B7R.phase === "run") { B7R.answers[B7R.cur] = idx; b7RenderQRun(); } };
  window.bf7QMove = function (d) {
    if (!B7R) return;
    if (B7R.cur + d >= B7R.set.length) { B7R.phase = "review"; b7RenderQRun(); return; }
    B7R.cur = Math.max(0, B7R.cur + d); B7R.qLeft = B7R.limit; b7RenderQRun();
  };
  window.bf7QGo = function (i) { if (!B7R) return; B7R.cur = i; B7R.phase = "run"; B7R.qLeft = B7R.limit; b7RenderQRun(); };
  window.bf7QSkip = function () { if (!B7R) return; if (B7R.cur + 1 < B7R.set.length) { B7R.cur++; B7R.qLeft = B7R.limit; b7RenderQRun(); } else { B7R.phase = "review"; b7RenderQRun(); } };
  window.bf7QMark = function () { if (!B7R) return; B7R.marked[B7R.cur] = !B7R.marked[B7R.cur]; b7RenderQRun(); };
  window.bf7QReview = function () { if (B7R) { B7R.phase = "review"; b7RenderQRun(); } };
  window.bf7QBackToRun = function () { if (B7R) { B7R.phase = "run"; B7R.qLeft = B7R.limit; b7RenderQRun(); } };
  window.bf7TrCur = function (lang) { if (B7R) bf7TranslateInto("bf7-q-tr", B7R.set[B7R.cur].stem, lang); };
  window.bf7QVideo = function (i) { var el = document.getElementById("bf7-q-vid-" + i); if (el) el.style.display = el.style.display === "none" ? "" : "none"; };
  window.bf7QTr = function (i, lang) { if (B7R && B7R.results) { window.__bf7LastExpl = B7R.results[i].explanation; bf7TranslateInto("bf7-q-tr-" + i, "The correct answer is " + "ABCDEFGH"[B7R.results[i].correctIdx] + ". " + B7R.results[i].explanation, lang); } };
  window.bf7QSubmit = function () {
    if (!B7R) return;
    var now = Date.now();
    B7R.results = B7R.set.map(function (q, i) {
      var picked = B7R.answers[i] == null ? -1 : B7R.answers[i];
      var correct = picked === q.correct;
      b7LogAdd({ ts: now, day: b7DayKey(now), qid: q.id, subject: q.sid, topic: q.topic, difficulty: q.difficulty, type: q.type, lecture: q.lecture, correct: correct });
      return { stem: q.stem, options: q.options, correctIdx: q.correct, picked: picked, correct: correct, explanation: q.explanation, topic: q.topic, difficulty: q.difficulty, lecture: q.lecture, videoId: q.videoId };
    });
    B7R.phase = "done"; bf7Notify(); b7RenderQRun();
  };
  function b7Breakdown(logs, keyFn, label) {
    var map = {};
    logs.forEach(function (e) { var k = keyFn(e); if (k == null) return; map[k] = map[k] || { n: 0, c: 0 }; map[k].n++; if (e.correct) map[k].c++; });
    var rows = Object.keys(map).map(function (k) { var s = map[k]; return { k: k, n: s.n, acc: Math.round(s.c / s.n * 100) }; }).sort(function (a, b) { return a.acc - b.acc; });
    if (!rows.length) return '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">No data yet for this breakdown — it fills in as you answer.</p>';
    return rows.map(function (r) {
      return '<div style="margin-top:9px;"><div style="display:flex; justify-content:space-between; font-size:13px;"><span>' + b7Esc(r.k) + '</span><span><strong>' + r.acc + "%</strong> · " + r.n + ' answered</span></div><div class="bf-weak-track"><div class="bf-weak-fill' + (r.acc >= 70 ? " ok" : r.acc >= 55 ? " mid" : "") + '" style="width:' + r.acc + '%;"></div></div></div>';
    }).join("");
  }
  function bf7RenderQuestions() {
    var logs = b7AllLogs();
    var html = b7Head("EVERYTHING STUDIO · QUESTIONS 16–30", "Question Lab",
      "A test runner built the way the real exam demands: predict the difficulty, work against your own per-question limit, skip and come back, mark for review, change anything — and only lock it in when you confirm.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Start a run</div>' +
      '<div class="bf2-quiz-form" style="margin-top:12px;">' +
      '<label>Subject<select id="bf7-q-subject"><option value="mixed">All subjects</option>' + b7Subjects().map(function (s) { return '<option value="' + s.id + '">' + b7Esc(s.name) + "</option>"; }).join("") + "</select></label>" +
      '<label>Questions (1–30)<input id="bf7-q-len" type="number" min="1" max="30" value="10" style="font:inherit; padding:8px 10px; border:1px solid var(--border-color); border-radius:8px; background:var(--bg-card); color:var(--text-primary);"></label>' +
      '<label>Seconds per question (0 = no limit)<input id="bf7-q-limit" type="number" min="0" max="600" value="108" style="font:inherit; padding:8px 10px; border:1px solid var(--border-color); border-radius:8px; background:var(--bg-card); color:var(--text-primary);"></label></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">108 seconds is the real exam pace (1.8 minutes). When time runs out on a question it is marked and you move on — you can still change it from the review screen before you confirm.</p>' +
      '<div style="display:flex; gap:8px; align-items:center; margin-top:10px;"><button class="btn btn-primary" onclick="bf7QStart()">' + b7T("Start") + '</button><span id="bf7-q-status" style="font-size:12.5px; color:var(--status-red);"></span></div></div>';
    html += '<div class="serif-h3" style="margin:6px 0 4px;">Your performance, six ways</div>' +
      '<p style="font-size:12.5px; color:var(--text-muted);">Built from every answer logged in BarForge (' + logs.length + ' answers), weakest first.</p>';
    html += '<div class="bf-two-col" style="margin-top:10px;">' +
      '<div class="card" style="padding:16px;"><div class="serif-h3">By subject</div>' + b7Breakdown(logs, function (e) { return e.subject ? ((b7Subj(e.subject) || {}).name || e.subject) : null; }) + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">By topic / doctrine</div>' + b7Breakdown(logs, function (e) { return e.topic || e.tag || null; }) + "</div></div>";
    html += '<div class="bf-two-col">' +
      '<div class="card" style="padding:16px;"><div class="serif-h3">By difficulty</div>' + b7Breakdown(logs, function (e) { return e.difficulty || null; }) + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">By time of day</div>' + b7Breakdown(logs, function (e) { if (!e.ts) return null; var h = new Date(e.ts).getHours(); return h < 5 ? "Night (before 5am)" : h < 12 ? "Morning" : h < 17 ? "Afternoon" : h < 22 ? "Evening" : "Night"; }) + "</div></div>";
    html += '<div class="bf-two-col">' +
      '<div class="card" style="padding:16px;"><div class="serif-h3">By question type</div>' + b7Breakdown(logs, function (e) { return e.type || null; }) + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">By lecture</div>' + b7Breakdown(logs.filter(function (e) { return e.lecture; }), function (e) { return e.lecture; }) + '<p style="font-size:12px; color:var(--text-muted); margin-top:8px;">Lecture-level data comes from Question Lab runs, which tag every question with its lecture.</p></div></div>';
    return html;
  }

  /* ==========================================================================
     BRIEF STUDIO — 31–45
     ========================================================================== */
  var B7BF = { q: "", court: "all", year: "all", sort: "name", open: -1 };
  function b7BriefYear(b) { var m = String(b.cite || "").match(/\((\d{4})\)/); return m ? m[1] : ""; }
  function b7BriefCourt(b) {
    var c = String(b.cite || "");
    if (/U\.S\./.test(c)) return "U.S. Supreme Court";
    if (/F\.\s?(2d|3d|4th)|Cir\./.test(c)) return "Federal appellate";
    if (/F\.R\.D\.|F\. Supp/.test(c)) return "Federal trial";
    return "State & other courts";
  }
  window.bf7BfSet = function (k, v) { B7BF[k] = v; B7BF.open = -1; var m = b7Main(); if (m) m.innerHTML = bf7RenderBriefs(); };
  window.bf7BfOpen = function (i) { B7BF.open = B7BF.open === i ? -1 : i; var m = b7Main(); if (m) m.innerHTML = bf7RenderBriefs(); };
  window.bf7BfAudioSpeed = function (rate) {
    var f = document.getElementById("bf7-brief-frame");
    if (f) { try { f.contentWindow.postMessage(JSON.stringify({ event: "command", func: "setPlaybackRate", args: [rate] }), "*"); } catch (e) {} }
    var st = document.getElementById("bf7-brief-speed-note"); if (st) st.textContent = "Audio speed set to " + rate + "x (applies to the embedded Case Files player).";
  };
  window.bf7BfToggle = function (store, name) {
    var list = b7Get(store, []); var i = list.indexOf(name);
    if (i >= 0) list.splice(i, 1); else list.push(name);
    b7Set(store, list); var m = b7Main(); if (m) m.innerHTML = bf7RenderBriefs();
  };
  window.bf7BfRead = function (name) {
    var list = b7Get("bf6-briefs-read", []); var i = list.indexOf(name);
    if (i >= 0) list.splice(i, 1); else list.push(name);
    b7Set("bf6-briefs-read", list); var m = b7Main(); if (m) m.innerHTML = bf7RenderBriefs();
  };
  window.bf7BfNote = function (name, el) { var all = b7Get("bf7-brief-notes", {}); all[name] = el.value; b7Set("bf7-brief-notes", all); };
  window.bf7BfDiff = function (name, n) { var all = b7Get("bf7-brief-diff", {}); all[name] = n; b7Set("bf7-brief-diff", all); var m = b7Main(); if (m) m.innerHTML = bf7RenderBriefs(); };
  function b7BriefText(b) {
    return [b.name, b.cite || "", "Facts: " + (b.facts || ""), "Issue: " + (b.issue || ""), "Holding: " + (b.holding || ""), "Reasoning: " + (b.reasoning || ""), "Rule: " + (b.rule || "")].join("\n\n");
  }
  window.bf7BfDownload = function (i) { var b = b7Briefs()[i]; if (b) b7Download("brief-" + b.name.replace(/[^a-z0-9]+/gi, "-") + ".txt", b7BriefText(b), "text/plain;charset=utf-8"); };
  window.bf7BfPrint = function (i, pdf) {
    var b = b7Briefs()[i]; if (!b) return;
    var body = "<h1>" + b7Esc(b.name) + "</h1><p>" + b7Esc(b.cite || "") + " · " + b7Esc(b.subject || "") + "</p>" +
      [["Procedural history", b.ph], ["Facts", b.facts], ["Issue", b.issue], ["Holding", b.holding], ["Reasoning", b.reasoning], ["Rule", b.rule], ["Disposition", b.disposition], ["Significance", b.significance]].filter(function (p) { return p[1]; }).map(function (p) { return "<h2>" + p[0] + "</h2><p>" + b7Esc(p[1]) + "</p>"; }).join("");
    b7Download("brief-" + b.name.replace(/[^a-z0-9]+/gi, "-") + (pdf ? "-pdf" : "-print") + ".html", b7PrintDoc(b.name, body));
  };
  window.bf7BfShare = function (i) {
    var b = b7Briefs()[i]; if (!b) return;
    var summary = b.name + " — " + (b.cite || "") + "\nHolding: " + (b.holding || "");
    var st = document.getElementById("bf7-brief-share-note");
    function note(msg) { if (st) st.textContent = msg; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(summary).then(function () { note("Brief summary copied — paste it anywhere to share. The full brief file is downloading too."); }, function () { note("Copy was blocked in this view — the brief file is downloading instead."); });
    b7Download("brief-share-" + b.name.replace(/[^a-z0-9]+/gi, "-") + ".txt", b7BriefText(b), "text/plain;charset=utf-8");
  };
  function bf7RenderBriefs() {
    var briefs = b7Briefs();
    var read = b7Get("bf6-briefs-read", []);
    var pct = briefs.length ? Math.round(read.length / briefs.length * 100) : 0;
    var years = Array.from(new Set(briefs.map(b7BriefYear).filter(Boolean))).sort();
    var courts = Array.from(new Set(briefs.map(b7BriefCourt))).sort();
    var list = briefs.map(function (b, i) { return { b: b, i: i }; }).filter(function (x) {
      if (B7BF.court !== "all" && b7BriefCourt(x.b) !== B7BF.court) return false;
      if (B7BF.year !== "all" && b7BriefYear(x.b) !== B7BF.year) return false;
      if (B7BF.q) { var hay = (x.b.name + " " + (x.b.cite || "") + " " + (x.b.subject || "") + " " + (x.b.holding || "")).toLowerCase(); if (hay.indexOf(B7BF.q.toLowerCase()) < 0) return false; }
      return true;
    });
    list.sort(function (a, c) {
      if (B7BF.sort === "date") return (parseInt(b7BriefYear(a.b), 10) || 0) - (parseInt(b7BriefYear(c.b), 10) || 0);
      if (B7BF.sort === "date-desc") return (parseInt(b7BriefYear(c.b), 10) || 0) - (parseInt(b7BriefYear(a.b), 10) || 0);
      return String(a.b.name).localeCompare(String(c.b.name));
    });
    var notes = b7Get("bf7-brief-notes", {}), diffs = b7Get("bf7-brief-diff", {}), bms = b7Get("bf7-brief-bookmarks", []), favs = b7Get("bf7-brief-favs", []);
    var html = b7Head("EVERYTHING STUDIO · BRIEFS 31–45", "Brief Studio",
      "Every assigned brief, searchable and sortable, with audio speed control, your own notes and difficulty ratings, bookmarks and favorites — and print, share, and PDF-ready export on each one.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;"><div class="serif-h3">Your brief completion</div><span class="pill-badge gold">' + read.length + " of " + briefs.length + " read · " + pct + "%</span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted);">Bookmarks: ' + bms.length + " · Favorites: " + favs.length + " · Notes are saved per brief as you type.</p>" +
      '<div class="bf2-quiz-form" style="margin-top:10px;">' +
      '<label>Search briefs<input value="' + b7Esc(B7BF.q) + '" oninput="B7BF.q=this.value" onchange="bf7BfSet(\'q\', this.value)" placeholder="Case name, holding, subject…" style="font:inherit; padding:8px 10px; border:1px solid var(--border-color); border-radius:8px; background:var(--bg-card); color:var(--text-primary); text-transform:none; letter-spacing:0;"></label>' +
      '<label>Filter by court<select onchange="bf7BfSet(\'court\', this.value)"><option value="all">All courts</option>' + courts.map(function (c) { return '<option' + (B7BF.court === c ? " selected" : "") + ">" + b7Esc(c) + "</option>"; }).join("") + "</select></label>" +
      '<label>Filter by year<select onchange="bf7BfSet(\'year\', this.value)"><option value="all">All years</option>' + years.map(function (y) { return '<option' + (B7BF.year === y ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></label>" +
      '<label>Sort<select onchange="bf7BfSet(\'sort\', this.value)"><option value="name"' + (B7BF.sort === "name" ? " selected" : "") + '>By name (A–Z)</option><option value="date"' + (B7BF.sort === "date" ? " selected" : "") + '>By date (oldest first)</option><option value="date-desc"' + (B7BF.sort === "date-desc" ? " selected" : "") + ">By date (newest first)</option></select></label></div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Court is read from each brief\'s citation (U.S. Reports, Federal Reporter / Circuit, or state). Showing ' + Math.min(list.length, 40) + " of " + list.length + " matching briefs.</p></div>";
    html += list.slice(0, 40).map(function (x) {
      var b = x.b, open = B7BF.open === x.i;
      var row = '<div class="card" style="padding:14px 16px; margin-bottom:10px;"><div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:flex-start;">' +
        '<span style="font-size:14px;"><strong style="font-family:var(--font-serif);">' + b7Esc(b.name) + '</strong><br><span style="color:var(--text-muted); font-size:12.5px;">' + b7Esc(b.cite || "") + " · " + b7Esc(b.subject || "") + " · " + b7Esc(b7BriefCourt(b)) + (read.indexOf(b.name) >= 0 ? ' · <span class="bf-ok">read ✓</span>' : "") + "</span></span>" +
        '<span style="display:flex; gap:4px; flex-wrap:wrap;"><button class="btn btn-sm" onclick="bf7BfOpen(' + x.i + ')">' + (open ? "Close" : "Open brief") + '</button>' +
        '<button class="btn btn-sm' + (bms.indexOf(b.name) >= 0 ? " btn-primary" : "") + '" onclick="bf7BfToggle(\'bf7-brief-bookmarks\', \'' + b7Esc(b.name).replace(/'/g, "\\'") + '\')">Bookmark' + (bms.indexOf(b.name) >= 0 ? " ✓" : "") + "</button>" +
        '<button class="btn btn-sm' + (favs.indexOf(b.name) >= 0 ? " btn-primary" : "") + '" onclick="bf7BfToggle(\'bf7-brief-favs\', \'' + b7Esc(b.name).replace(/'/g, "\\'") + '\')">Favorite' + (favs.indexOf(b.name) >= 0 ? " ★" : "") + "</button>" +
        '<button class="btn btn-sm" onclick="bf7BfRead(\'' + b7Esc(b.name).replace(/'/g, "\\'") + '\')">' + (read.indexOf(b.name) >= 0 ? "Mark unread" : "Mark read") + "</button></span></div>";
      if (open) {
        row += [["Procedural history", b.ph], ["Facts", b.facts], ["Issue", b.issue], ["Holding", b.holding], ["Reasoning", b.reasoning], ["Rule", b.rule], ["Disposition", b.disposition], ["Significance", b.significance]].filter(function (p) { return p[1]; }).map(function (p) { return '<div style="margin-top:9px; font-size:13.5px; line-height:1.65;"><strong>' + p[0] + ":</strong> " + b7Esc(p[1]) + "</div>"; }).join("");
        if (b.audioId) {
          row += '<div class="video-aspect-box" style="margin-top:12px;"><iframe id="bf7-brief-frame" src="https://www.youtube.com/embed/' + b.audioId + '?enablejsapi=1&rel=0&autoplay=1" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="encrypted-media; picture-in-picture" allowfullscreen title="' + b7Esc(b.audioTitle || b.name) + '"></iframe></div>' +
            '<div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center; margin-top:8px;"><span style="font-size:12.5px; font-weight:600;">Brief audio speed:</span>' + [0.75, 1, 1.25, 1.5, 2].map(function (r) { return '<button class="btn btn-sm" onclick="bf7BfAudioSpeed(' + r + ')">' + r + "x</button>"; }).join("") +
            '<a class="btn btn-sm" href="https://www.youtube.com/watch?v=' + b.audioId + '" target="_blank" rel="noopener">Open audio on YouTube</a><span id="bf7-brief-speed-note" style="font-size:12px; color:var(--text-muted);"></span></div>' +
            '<p style="font-size:12px; color:var(--text-muted); margin-top:4px;">About audio download: YouTube does not permit downloading its audio, so the honest download here is the full brief text file — the audio itself opens on YouTube, where the channel keeps it.</p>';
        }
        row += '<div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:10px;">' +
          '<button class="btn btn-sm" onclick="bf7Speak(\'' + b7Esc((b.holding || "")).replace(/'/g, "\\'").slice(0, 500) + '\')">▶ Listen to the holding</button>' +
          '<button class="btn btn-sm" onclick="bf7BfDownload(' + x.i + ')">Download brief</button>' +
          '<button class="btn btn-sm" onclick="bf7BfPrint(' + x.i + ', false)">Print brief</button>' +
          '<button class="btn btn-sm" onclick="bf7BfPrint(' + x.i + ', true)">Export as PDF (print-ready file)</button>' +
          '<button class="btn btn-sm" onclick="bf7BfShare(' + x.i + ')">Share brief</button>' +
          '<span id="bf7-brief-share-note" style="font-size:12px; color:var(--text-muted); align-self:center;"></span></div>' +
          '<div style="display:flex; gap:5px; align-items:center; margin-top:10px; flex-wrap:wrap;"><span style="font-size:12.5px; font-weight:600;">Your difficulty rating:</span>' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="btn btn-sm' + (diffs[b.name] === n ? " btn-primary" : "") + '" onclick="bf7BfDiff(\'' + b7Esc(b.name).replace(/'/g, "\\'") + "'," + n + ')">' + n + "</button>"; }).join("") + '<span style="font-size:12px; color:var(--text-muted);">1 = easy read · 5 = brutal</span></div>' +
          '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Your notes on this brief<textarea class="bf2-textarea" rows="2" oninput="bf7BfNote(\'' + b7Esc(b.name).replace(/'/g, "\\'") + '\', this)" placeholder="Distinctions, traps, why this case matters…">' + b7Esc(notes[b.name] || "") + "</textarea></label>";
      }
      return row + "</div>";
    }).join("");
    return html;
  }
  window.B7BF = B7BF;

  /* ==========================================================================
     FLASHCARD STUDIO — 46–60
     Built-in decks are generated from each subject's own Resources rules;
     custom decks hold cards you create from Resources, briefs, questions,
     or by hand. Mastery and due dates follow a simple spaced schedule:
     level 0 → due now, 1 → +1 day, 2 → +3 days, 3 → +7 days.
     ========================================================================== */
  var B7FC = { deck: "civpro", order: null, i: 0, flipped: false, reverse: false, timed: 0, q: "", cat: "all", tag: "all" };
  function b7BuiltinDeck(sid) {
    var subj = b7Subj(sid); if (!subj) return [];
    var out = [];
    subj.chapters.forEach(function (ch) {
      var lines = String((ch.resources && ch.resources.rulesExceptions) || "").split("\n").map(function (x) { return x.replace(/^•\s*/, "").trim(); }).filter(function (x) { return x.length > 40; });
      lines.slice(0, 3).forEach(function (line, li) {
        out.push({ id: "bi-" + sid + "-" + ch.num + "-" + li, front: subj.name + " · Ch. " + ch.num + " — " + ch.title + "\nState the rule:", back: line, cat: subj.name, tags: [ch.title] });
      });
    });
    return out;
  }
  function b7CustomCards() { return b7Get("bf7-cards-custom", []); }
  function b7DeckCards(deckId) {
    if (deckId === "custom") return b7CustomCards();
    if (deckId === "all-custom") return b7CustomCards();
    return b7BuiltinDeck(deckId);
  }
  function b7DeckList() {
    var list = b7Subjects().map(function (s) { return { id: s.id, name: s.name + " — Rules deck" }; });
    list.push({ id: "custom", name: "Your created cards" });
    return list;
  }
  function b7Mastery() { return b7Get("bf7-card-mastery", {}); }
  function b7CardDue(m, id) { var rec = m[id]; if (!rec) return 0; return rec.due || 0; }
  window.bf7FcDeck = function (d) { B7FC.deck = d; B7FC.order = null; B7FC.i = 0; B7FC.flipped = false; var m = b7Main(); if (m) m.innerHTML = bf7RenderCards(); };
  window.bf7FcFlip = function () { B7FC.flipped = !B7FC.flipped; var m = b7Main(); if (m) m.innerHTML = bf7RenderCards(); b7FcTimedArm(); };
  window.bf7FcStep = function (d) { var cards = b7FcVisible(); if (!cards.length) return; B7FC.i = (B7FC.i + d + cards.length) % cards.length; B7FC.flipped = false; var m = b7Main(); if (m) m.innerHTML = bf7RenderCards(); b7FcTimedArm(); };
  window.bf7FcShuffle = function () { B7FC.order = b7Shuffle(b7FcVisible().map(function (_, i) { return i; }), Date.now() % 99991); B7FC.i = 0; B7FC.flipped = false; var m = b7Main(); if (m) m.innerHTML = bf7RenderCards(); b7FcTimedArm(); };
  window.bf7FcReverse = function () { B7FC.reverse = !B7FC.reverse; B7FC.flipped = false; var m = b7Main(); if (m) m.innerHTML = bf7RenderCards(); };
  window.bf7FcTimed = function (v) { B7FC.timed = parseInt(v, 10) || 0; var m = b7Main(); if (m) m.innerHTML = bf7RenderCards(); b7FcTimedArm(); };
  function b7FcTimedArm() {
    clearTimeout(window.__bf7FcTimer);
    if (B7FC.timed > 0 && !B7FC.flipped) {
      window.__bf7FcTimer = setTimeout(function () { if (!B7FC.flipped) bf7FcFlip(); }, B7FC.timed * 1000);
    }
  }
  window.bf7FcGrade = function (level) {
    var cards = b7FcVisible(); var card = cards[B7FC.i]; if (!card) return;
    var m = b7Mastery();
    var days = [0, 1, 3, 7][level] || 0;
    m[card.id] = { level: level, due: Date.now() + days * 86400000, ts: Date.now() };
    b7Set("bf7-card-mastery", m); bf7Notify();
    B7FC.flipped = false; if (B7FC.i + 1 < cards.length) B7FC.i++;
    var mm = b7Main(); if (mm) mm.innerHTML = bf7RenderCards(); b7FcTimedArm();
  };
  window.bf7FcTagSave = function (cardId) {
    var el = document.getElementById("bf7-fc-tags"); if (!el) return;
    var all = b7Get("bf7-card-tags", {}); all[cardId] = el.value.split(",").map(function (t) { return t.trim(); }).filter(Boolean);
    b7Set("bf7-card-tags", all); var m = b7Main(); if (m) m.innerHTML = bf7RenderCards();
  };
  window.bf7FcImage = function (input) {
    var cards = b7FcVisible(); var card = cards[B7FC.i]; if (!card || !input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      var all = b7Get("bf7-card-images", {}); all[card.id] = reader.result; b7Set("bf7-card-images", all);
      var m = b7Main(); if (m) m.innerHTML = bf7RenderCards();
    };
    reader.readAsDataURL(input.files[0]);
  };
  window.bf7FcCreateManual = function () {
    var f = document.getElementById("bf7-fc-front"), b = document.getElementById("bf7-fc-back"), c = document.getElementById("bf7-fc-cat"), t = document.getElementById("bf7-fc-newtags");
    if (!f || !b || !f.value.trim() || !b.value.trim()) return;
    var all = b7CustomCards();
    all.push({ id: "cu-" + Date.now(), front: f.value.trim(), back: b.value.trim(), cat: c ? c.value : "General", tags: t ? t.value.split(",").map(function (x) { return x.trim(); }).filter(Boolean) : [] });
    b7Set("bf7-cards-custom", all); B7FC.deck = "custom"; B7FC.order = null;
    var m = b7Main(); if (m) m.innerHTML = bf7RenderCards();
  };
  window.bf7FcFromResources = function () {
    var sel = document.getElementById("bf7-fc-src-ch"); if (!sel) return;
    var parts = sel.value.split(":"), subj = b7Subj(parts[0]); if (!subj) return;
    var ch = subj.chapters[parseInt(parts[1], 10)]; if (!ch) return;
    var all = b7CustomCards(); var n = 0;
    String((ch.resources && ch.resources.rulesExceptions) || "").split("\n").map(function (x) { return x.replace(/^•\s*/, "").trim(); }).filter(function (x) { return x.length > 40; }).forEach(function (line) {
      all.push({ id: "cu-" + Date.now() + "-" + n, front: subj.name + " · Ch. " + ch.num + " — " + ch.title + "\nState the rule:", back: line, cat: subj.name, tags: ["from-resources"] }); n++;
    });
    b7Set("bf7-cards-custom", all); B7FC.deck = "custom"; B7FC.order = null;
    var m = b7Main(); if (m) m.innerHTML = bf7RenderCards();
  };
  window.bf7FcFromBrief = function () {
    var sel = document.getElementById("bf7-fc-src-brief"); if (!sel) return;
    var b = b7Briefs()[parseInt(sel.value, 10)]; if (!b) return;
    var all = b7CustomCards();
    all.push({ id: "cu-" + Date.now(), front: "What did " + b.name + " hold?", back: (b.holding || "") + "\n\nRule: " + (b.rule || ""), cat: b.subject || "Cases", tags: ["from-brief"] });
    b7Set("bf7-cards-custom", all); B7FC.deck = "custom"; B7FC.order = null;
    var m = b7Main(); if (m) m.innerHTML = bf7RenderCards();
  };
  window.bf7FcFromQuestion = function () {
    var sel = document.getElementById("bf7-fc-src-ch"); if (!sel) return;
    var lec = b7Lec(sel.value); if (!lec) { var parts = sel.value.split(":"); lec = b7Lectures().find(function (l) { return l.sid === parts[0] && l.idx === parseInt(parts[1], 10); }); }
    if (!lec) return;
    var pool = b7ChapterPool(lec, 3); if (!pool.length) return;
    var all = b7CustomCards();
    pool.forEach(function (q, i) {
      all.push({ id: "cu-" + Date.now() + "-q" + i, front: q.stem, back: "Correct: " + "ABCDEFGH"[q.correct] + ". " + (q.options[q.correct] || "") + "\n\n" + q.explanation, cat: lec.sname, tags: ["from-question"] });
    });
    b7Set("bf7-cards-custom", all); B7FC.deck = "custom"; B7FC.order = null;
    var m = b7Main(); if (m) m.innerHTML = bf7RenderCards();
  };
  window.bf7FcShare = function () {
    var cards = b7DeckCards(B7FC.deck);
    b7Download("barforge-deck-" + B7FC.deck + ".json", JSON.stringify({ app: "BarForge", kind: "flashcard-deck", deck: B7FC.deck, cards: cards.map(function (c) { return { front: c.front, back: c.back, cat: c.cat, tags: c.tags || [] }; }) }, null, 2), "application/json;charset=utf-8");
  };
  window.bf7FcImport = function (input) {
    if (!input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        var cards = Array.isArray(data) ? data : data.cards || [];
        var all = b7CustomCards(); var n = 0;
        cards.forEach(function (c) { if (c && c.front && c.back) { all.push({ id: "cu-" + Date.now() + "-" + n, front: String(c.front), back: String(c.back), cat: c.cat || "Imported", tags: c.tags || ["imported"] }); n++; } });
        b7Set("bf7-cards-custom", all); B7FC.deck = "custom"; B7FC.order = null;
        var m = b7Main(); if (m) m.innerHTML = bf7RenderCards();
      } catch (e) {}
    };
    reader.readAsText(input.files[0]);
  };
  function b7FcVisible() {
    var cards = b7DeckCards(B7FC.deck).slice();
    var tagOverrides = b7Get("bf7-card-tags", {});
    cards.forEach(function (c) { if (tagOverrides[c.id]) c.tags = tagOverrides[c.id]; });
    if (B7FC.cat !== "all") cards = cards.filter(function (c) { return c.cat === B7FC.cat; });
    if (B7FC.tag !== "all") cards = cards.filter(function (c) { return (c.tags || []).indexOf(B7FC.tag) >= 0; });
    if (B7FC.q) cards = cards.filter(function (c) { return (c.front + " " + c.back).toLowerCase().indexOf(B7FC.q.toLowerCase()) >= 0; });
    if (B7FC.order) { var ordered = B7FC.order.map(function (i) { return cards[i]; }).filter(Boolean); if (ordered.length) return ordered; }
    return cards;
  }
  function bf7RenderCards() {
    var mastery = b7Mastery(), images = b7Get("bf7-card-images", {});
    var decks = b7DeckList();
    var statsRows = decks.map(function (d) {
      var cards = b7DeckCards(d.id);
      var mastered = cards.filter(function (c) { return mastery[c.id] && mastery[c.id].level >= 3; }).length;
      var due = cards.filter(function (c) { return b7CardDue(mastery, c.id) <= Date.now(); }).length;
      var avg = cards.length ? (cards.reduce(function (s, c) { return s + ((mastery[c.id] || {}).level || 0); }, 0) / cards.length).toFixed(1) : "0";
      return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b7Esc(d.name) + '</span><span style="font-size:12.5px; color:var(--text-secondary);">' + cards.length + " cards · " + mastered + " mastered · " + due + " due · avg level " + avg + "</span></div>";
    }).join("");
    var cards = b7FcVisible();
    var cats = Array.from(new Set(b7DeckCards(B7FC.deck).map(function (c) { return c.cat; }).filter(Boolean))).sort();
    var allTags = Array.from(new Set(b7DeckCards(B7FC.deck).reduce(function (a, c) { return a.concat(c.tags || []); }, []))).sort();
    var card = cards.length ? cards[Math.min(B7FC.i, cards.length - 1)] : null;
    var front = card ? (B7FC.reverse ? card.back : card.front) : "";
    var back = card ? (B7FC.reverse ? card.front : card.back) : "";
    var dueList = [];
    decks.forEach(function (d) { b7DeckCards(d.id).forEach(function (c) { var rec = mastery[c.id]; if (rec && rec.due > Date.now()) dueList.push({ front: c.front, due: rec.due, level: rec.level }); }); });
    dueList.sort(function (a, b) { return a.due - b.due; });
    var html = b7Head("EVERYTHING STUDIO · FLASHCARDS 46–60", "Flashcard Studio",
      "Decks with real statistics, tags and categories, images on cards, shuffle and reverse modes, a timed mode, and mastery levels with due dates. Create cards from Resources, from briefs, or from questions — and share or import whole decks as files.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Deck statistics</div>' + statsRows + "</div>";
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">' +
      '<select class="bf4-select" onchange="bf7FcDeck(this.value)">' + decks.map(function (d) { return '<option value="' + d.id + '"' + (B7FC.deck === d.id ? " selected" : "") + ">" + b7Esc(d.name) + "</option>"; }).join("") + "</select>" +
      '<select class="bf4-select" onchange="B7FC.cat=this.value; B7FC.i=0; var m=document.getElementById(\'main-center-container\'); if(m) m.innerHTML=bf7RenderCardsPub();"><option value="all">All categories</option>' + cats.map(function (c) { return '<option' + (B7FC.cat === c ? " selected" : "") + ">" + b7Esc(c) + "</option>"; }).join("") + "</select>" +
      '<select class="bf4-select" onchange="B7FC.tag=this.value; B7FC.i=0; var m=document.getElementById(\'main-center-container\'); if(m) m.innerHTML=bf7RenderCardsPub();"><option value="all">All tags</option>' + allTags.map(function (t) { return '<option' + (B7FC.tag === t ? " selected" : "") + ">" + b7Esc(t) + "</option>"; }).join("") + "</select>" +
      '<input placeholder="Search cards…" value="' + b7Esc(B7FC.q) + '" onchange="B7FC.q=this.value; B7FC.i=0; var m=document.getElementById(\'main-center-container\'); if(m) m.innerHTML=bf7RenderCardsPub();" style="font:inherit; font-size:13px; padding:7px 10px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);">' +
      '<button class="btn btn-sm" onclick="bf7FcShuffle()">Shuffle deck</button>' +
      '<button class="btn btn-sm' + (B7FC.reverse ? " btn-primary" : "") + '" onclick="bf7FcReverse()">Reverse mode ' + (B7FC.reverse ? "on" : "off") + "</button>" +
      '<select class="bf4-select" onchange="bf7FcTimed(this.value)"><option value="0">Timed mode off</option>' + [10, 20, 30].map(function (s) { return '<option value="' + s + '"' + (B7FC.timed === s ? " selected" : "") + ">Auto-flip after " + s + "s</option>"; }).join("") + "</select>" +
      '<button class="btn btn-sm" onclick="bf7FcShare()">Share this deck (file)</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Import deck<input type="file" accept=".json,application/json" style="display:none;" onchange="bf7FcImport(this)"></label></div>';
    if (card) {
      var rec = mastery[card.id] || { level: 0 };
      html += '<div class="flashcard-stage' + (B7FC.flipped ? " flipped" : "") + '" style="margin-top:14px;" onclick="bf7FcFlip()"><div style="display:flex; justify-content:space-between;"><span class="eyebrow">CARD ' + (Math.min(B7FC.i, cards.length - 1) + 1) + " OF " + cards.length + (B7FC.reverse ? " · REVERSED" : "") + '</span><span class="pill-badge">' + (B7FC.flipped ? "ANSWER" : "QUESTION") + " · mastery level " + rec.level + "/3</span></div>" +
        '<div style="padding:16px 0; font-size:16.5px; line-height:1.65; white-space:pre-wrap;">' + b7Esc(B7FC.flipped ? back : front) + "</div>" +
        (images[card.id] && B7FC.flipped ? '<img src="' + images[card.id] + '" alt="Your image attached to this card" style="max-width:100%; max-height:220px; border-radius:6px; border:1px solid var(--border-color);">' : "") +
        '<div style="font-size:12px; color:var(--text-muted);">Category: ' + b7Esc(card.cat || "General") + " · Tags: " + b7Esc((card.tags || []).join(", ") || "none") + (rec.due ? " · Due: " + b7FmtDate(rec.due) : " · Not scheduled yet") + "</div></div>" +
        '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;"><button class="btn btn-sm" onclick="bf7FcStep(-1)">← Previous</button><button class="btn btn-sm" onclick="bf7FcStep(1)">Next →</button>' +
        '<span style="font-size:12.5px; font-weight:600; margin-left:6px;">Grade my mastery:</span>' + [["Still learning", 0], ["Shaky · L1", 1], ["Solid · L2", 2], ["Mastered · L3", 3]].map(function (g) { return '<button class="btn btn-sm" onclick="bf7FcGrade(' + g[1] + ')">' + g[0] + "</button>"; }).join("") + "</div>" +
        '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-top:10px;"><input id="bf7-fc-tags" value="' + b7Esc((card.tags || []).join(", ")) + '" placeholder="Tags, comma separated" style="font:inherit; font-size:12.5px; padding:6px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary); flex:1; min-width:180px;"><button class="btn btn-sm" onclick="bf7FcTagSave(\'' + card.id + '\')">Save tags</button>' +
        '<label class="btn btn-sm" style="cursor:pointer;">Attach image<input type="file" accept="image/*" style="display:none;" onchange="bf7FcImage(this)"></label></div>';
    } else html += '<p style="font-size:13.5px; color:var(--text-muted); margin-top:12px;">No cards match — change the search, category, or tag, or create cards below.</p>';
    html += "</div>";
    /* creation 56–58 + manual */
    var chOpts = b7Subjects().map(function (s) { return s.chapters.map(function (ch, idx) { return '<option value="' + s.id + ":" + idx + '">' + b7Esc(s.name) + " · Ch. " + ch.num + " — " + b7Esc(ch.title) + "</option>"; }).join(""); }).join("");
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Create cards</div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:8px;">From a lecture (Resources or its questions)<select id="bf7-fc-src-ch" class="bf4-select" style="width:100%; margin-top:4px;">' + chOpts + "</select></label>" +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;"><button class="btn btn-sm" onclick="bf7FcFromResources()">Create from Resources</button><button class="btn btn-sm" onclick="bf7FcFromQuestion()">Create from questions</button></div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:12px;">From a brief<select id="bf7-fc-src-brief" class="bf4-select" style="width:100%; margin-top:4px;">' + b7Briefs().slice(0, 200).map(function (b, i) { return '<option value="' + i + '">' + b7Esc(b.name) + "</option>"; }).join("") + "</select></label>" +
      '<button class="btn btn-sm" style="margin-top:8px;" onclick="bf7FcFromBrief()">Create from this brief</button>' +
      '<div class="serif-h3" style="margin-top:16px;">Write your own</div>' +
      '<textarea id="bf7-fc-front" class="bf2-textarea" rows="2" placeholder="Front (question)"></textarea>' +
      '<textarea id="bf7-fc-back" class="bf2-textarea" rows="2" placeholder="Back (answer)"></textarea>' +
      '<div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;"><input id="bf7-fc-cat" value="General" style="font:inherit; font-size:12.5px; padding:6px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><input id="bf7-fc-newtags" placeholder="Tags, comma separated" style="font:inherit; font-size:12.5px; padding:6px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary); flex:1;"><button class="btn btn-sm btn-primary" onclick="bf7FcCreateManual()">Add card</button></div></div>' +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Due dates ahead</div>' +
      (dueList.length ? dueList.slice(0, 14).map(function (d) { return '<div class="bf-task-row"><span style="font-size:13px;">' + b7Esc(d.front.split("\n")[0].slice(0, 80)) + '</span><span style="font-size:12.5px;">L' + d.level + " · due " + b7FmtDate(d.due) + "</span></div>"; }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">Grade cards as you study and their next due dates collect here — level 1 returns tomorrow, level 2 in 3 days, level 3 in a week.</p>') + "</div></div>";
    return html;
  }
  window.bf7RenderCardsPub = bf7RenderCards;
  window.B7FC = B7FC;

  /* ==========================================================================
     ESSAY STUDIO — 61–75
     ========================================================================== */
  var B7ES = { subj: "torts", paraTimers: {} };
  function b7EssayTemplate(subj) {
    var issues = subj.chapters.slice(0, 8).map(function (c) { return c.title; });
    return "ISSUE SPOTTING CHECKLIST for " + subj.name + ":\n" + issues.map(function (t) { return "  – " + t; }).join("\n") +
      "\n\nINTRODUCTION\n[Name the claim/defense and the roadmap: which issues, in which order.]\n\nISSUE 1 — [doctrine]\nRule: [state the full rule with elements]\nAnalysis: [apply element by element to the facts; argue both sides where the facts cut both ways]\nConclusion: [likely outcome on this issue]\n\nISSUE 2 — [doctrine]\nRule:\nAnalysis:\nConclusion:\n\nOVERALL CONCLUSION\n[Bottom line for the client, with the strongest counterargument answered.]\n";
  }
  window.bf7EsSubj = function (v) { B7ES.subj = v; var m = b7Main(); if (m) m.innerHTML = bf7RenderEssays(); };
  window.bf7EsLoadTemplate = function () {
    var subj = b7Subj(B7ES.subj); if (!subj) return;
    var ta = document.getElementById("bf7-es-draft"); if (ta) { ta.value = b7EssayTemplate(subj); bf7EsAutosave(); }
  };
  window.bf7EsAutosave = function () {
    var ta = document.getElementById("bf7-es-draft"); if (!ta) return;
    var all = b7Get("bf7-essay-drafts", {}); all[B7ES.subj] = { text: ta.value, ts: Date.now() }; b7Set("bf7-essay-drafts", all);
    var wc = document.getElementById("bf7-es-wc");
    if (wc) { var n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; var goal = parseInt((document.getElementById("bf7-es-goal") || {}).value, 10) || 0; wc.textContent = n + " words" + (goal ? " · goal " + goal + " (" + Math.min(100, Math.round(n / goal * 100)) + "%)" : ""); }
    var st = document.getElementById("bf7-es-save-note"); if (st) st.textContent = "Autosaved " + b7FmtDate(Date.now());
  };
  window.bf7EsSaveVersion = function () {
    var ta = document.getElementById("bf7-es-draft"); if (!ta || !ta.value.trim()) return;
    var all = b7Get("bf7-essay-versions", {}); all[B7ES.subj] = all[B7ES.subj] || [];
    all[B7ES.subj].push({ text: ta.value, ts: Date.now() }); b7Set("bf7-essay-versions", all);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderEssays();
  };
  window.bf7EsRestore = function (idx) {
    var all = b7Get("bf7-essay-versions", {}); var v = (all[B7ES.subj] || [])[idx]; if (!v) return;
    var drafts = b7Get("bf7-essay-drafts", {}); drafts[B7ES.subj] = { text: v.text, ts: Date.now() }; b7Set("bf7-essay-drafts", drafts);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderEssays();
  };
  window.bf7EsOutlineExport = function () {
    var ta = document.getElementById("bf7-es-draft"); if (!ta) return;
    var lines = ta.value.split("\n").filter(function (l) { return /^[A-Z][A-Z \d—–-]+$/.test(l.trim()) || /^ISSUE \d/.test(l.trim()) || /^(Rule|Analysis|Conclusion):/.test(l.trim()); });
    b7Download("essay-outline-" + B7ES.subj + ".txt", "Essay outline — " + (b7Subj(B7ES.subj) || {}).name + "\n\n" + (lines.join("\n") || ta.value.slice(0, 1200)), "text/plain;charset=utf-8");
  };
  window.bf7EsParaTimer = function (n) {
    var t = B7ES.paraTimers[n];
    if (!t || !t.start) { B7ES.paraTimers[n] = { start: Date.now(), total: (t && t.total) || 0 }; }
    else { t.total += Date.now() - t.start; t.start = null; }
    var m = b7Main(); if (m) m.innerHTML = bf7RenderEssays();
  };
  window.bf7EsCheck = function (i) { var all = b7Get("bf7-essay-check", {}); all[i] = !all[i]; b7Set("bf7-essay-check", all); var m = b7Main(); if (m) m.innerHTML = bf7RenderEssays(); };
  window.bf7EsPeerExport = function () {
    var ta = document.getElementById("bf7-es-draft");
    var grades = [1, 2, 3, 4, 5].map(function (n) { var el = document.getElementById("bf7-peer-" + n); return el ? el.value : ""; });
    var comment = (document.getElementById("bf7-peer-comment") || {}).value || "";
    b7Download("peer-grade-" + B7ES.subj + ".txt", "Peer grading — " + (b7Subj(B7ES.subj) || {}).name + "\nIssue spotting: " + grades[0] + "/5 · Rule accuracy: " + grades[1] + "/5 · Application: " + grades[2] + "/5 · Counterarguments: " + grades[3] + "/5 · Organization: " + grades[4] + "/5\n\nComment:\n" + comment + "\n\n--- Essay graded ---\n" + (ta ? ta.value : ""), "text/plain;charset=utf-8");
  };
  function bf7RenderEssays() {
    var subj = b7Subj(B7ES.subj) || b7Subjects()[0];
    var draft = (b7Get("bf7-essay-drafts", {})[B7ES.subj] || {}).text || "";
    var versions = b7Get("bf7-essay-versions", {})[B7ES.subj] || [];
    var checks = b7Get("bf7-essay-check", {});
    var checkItems = ["Every spotted issue has its own IRAC block", "Each rule is stated fully before any application begins", "Facts are quoted or closely paraphrased — no invented facts", "Both sides argued wherever the facts cut both ways", "Each issue ends with a conclusion", "Defenses and counterarguments are answered, not ignored", "No issue is raised that the call of the question did not ask about", "Proofread once for names, dates, and statute numbers"];
    var html = b7Head("EVERYTHING STUDIO · ESSAYS 61–75", "Essay Studio",
      "A template for every subject, samples by score level, an autosaving draft with version history, a word-count goal, per-paragraph timers, model paragraphs and phrase banks — and a peer-grading sheet you can export for a partner.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;"><select class="bf4-select" onchange="bf7EsSubj(this.value)">' +
      b7Subjects().map(function (s) { return '<option value="' + s.id + '"' + (B7ES.subj === s.id ? " selected" : "") + ">" + b7Esc(s.name) + "</option>"; }).join("") + "</select>" +
      '<button class="btn btn-sm" onclick="bf7EsLoadTemplate()">Load the ' + b7Esc(subj ? subj.name : "") + ' template</button>' +
      '<button class="btn btn-sm" onclick="bf7EsOutlineExport()">Export outline</button>' +
      '<button class="btn btn-sm" onclick="bf7EsSaveVersion()">Save version</button>' +
      '<span id="bf7-es-save-note" style="font-size:12px; color:var(--text-muted);"></span></div>' +
      '<div style="display:flex; gap:8px; align-items:center; margin-top:10px; flex-wrap:wrap;"><label style="font-size:12.5px; font-weight:600;">Word count goal <input id="bf7-es-goal" type="number" value="900" min="100" step="50" oninput="bf7EsAutosave()" style="font:inherit; font-size:12.5px; padding:5px 8px; width:90px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"></label><span id="bf7-es-wc" style="font-size:12.5px;">0 words</span></div>' +
      '<textarea id="bf7-es-draft" class="bf2-textarea" rows="16" oninput="bf7EsAutosave()" placeholder="Your essay draft — it autosaves as you type.">' + b7Esc(draft) + "</textarea>" +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px; align-items:center;"><span style="font-size:12.5px; font-weight:600;">Paragraph timers:</span>' +
      [1, 2, 3, 4, 5].map(function (n) { var t = B7ES.paraTimers[n] || {}; var secs = Math.round(((t.total || 0) + (t.start ? Date.now() - t.start : 0)) / 1000); return '<button class="btn btn-sm' + (t.start ? " btn-primary" : "") + '" onclick="bf7EsParaTimer(' + n + ')">¶' + n + (t.start ? " · timing…" : secs ? " · " + Math.floor(secs / 60) + ":" + ("0" + (secs % 60)).slice(-2) : " · start") + "</button>"; }).join("") +
      '<span style="font-size:12px; color:var(--text-muted);">Exam pace: about 6 minutes per paragraph of a 30-minute essay.</span></div>' +
      (versions.length ? '<div style="margin-top:12px;"><div class="eyebrow">VERSION HISTORY</div>' + versions.map(function (v, i) { return '<div class="bf-task-row"><span style="font-size:13px;">Version ' + (i + 1) + " · " + b7FmtDate(v.ts) + " · " + (v.text.trim() ? v.text.trim().split(/\s+/).length : 0) + ' words</span><button class="btn btn-sm" onclick="bf7EsRestore(' + i + ')">Restore</button></div>'; }).join("") + "</div>" : "") + "</div>";
    /* 62 samples by score */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Samples by score — one negligence prompt, three levels</div>' +
      '<p style="font-size:13.5px; line-height:1.6; margin-top:6px;"><strong>Prompt:</strong> A shopper slips on a grape in a supermarket aisle. The grape had been on the floor “for a while,” no employee saw it, and the store sweeps the aisle hourly. Discuss the store\'s liability.</p>' +
      [["Score 6 — top answer", "Duty is undisputed: the shopper is an invitee, and the store owes reasonable care to inspect for and remedy dangerous conditions. The fight is breach, and breach turns on notice. Under the mode-of-operation line of cases, a store that sells loose produce in self-service areas creates the very risk of produce on the floor, so the plaintiff need not prove how long this grape lay there. Even under the traditional rule, “a while” plus hourly sweeps lets a jury infer constructive notice. Causation and damages (the fall, the fracture) are straightforward; comparative fault is weak on these facts because a shopper is not expected to scan the floor continuously. Conclusion: liability likely."],
       ["Score 3–4 — middle answer", "The store owed the shopper a duty of reasonable care because she was an invitee. The store may have breached if it knew or should have known about the grape. Because no employee saw it, the question is how long it was there. If it was there long enough, the store is liable for her injuries.", "What it loses: no mode-of-operation doctrine, no inference from the hourly sweep, no comparative-fault analysis, and conclusions asserted instead of argued."],
       ["Score 1–2 — weak answer", "The store is liable because the shopper fell in the store and got hurt. Stores are responsible for everything that happens on their property, so she should win and recover all her damages.", "What it loses: strict liability does not exist here; no elements, no notice analysis, no defenses."]]
      .map(function (s) { return '<div style="margin-top:12px;"><div style="font-size:14px; font-weight:700;">' + s[0] + '</div><p style="font-size:13.5px; line-height:1.65; margin-top:3px;">' + b7Esc(s[1]) + "</p>" + (s[2] ? '<p style="font-size:12.5px; color:var(--status-red); margin-top:2px;">' + b7Esc(s[2]) + "</p>" : "") + "</div>"; }).join("") + "</div>";
    /* 68–70 examples */
    html += '<div class="three-col-grid" style="margin-bottom:12px;">' +
      '<div class="card" style="padding:15px; margin-bottom:0;"><div class="eyebrow">INTRODUCTION EXAMPLE</div><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">“This case asks whether a supermarket is liable when a shopper slips on produce in a self-service aisle. The answer turns on notice: the shopper must show the store knew, or in the exercise of reasonable care should have known, of the grape — or that the store’s own mode of operation made the hazard foreseeable. Each element is addressed in turn.”</p></div>' +
      '<div class="card" style="padding:15px; margin-bottom:0;"><div class="eyebrow">BODY PARAGRAPH EXAMPLE</div><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">“The strongest evidence of constructive notice is the condition of the grape itself. A grape described as present ‘for a while,’ in an aisle the store chose to sweep only hourly, supports the inference that a reasonable inspection would have found it. The store will answer that hourly sweeps are reasonable as a matter of policy; but reasonableness is a jury question, and the jury may find that produce aisles demand more frequent inspection precisely because the hazard is continuous.”</p></div>' +
      '<div class="card" style="padding:15px; margin-bottom:0;"><div class="eyebrow">CONCLUSION EXAMPLE</div><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">“For these reasons, the shopper’s claim should survive summary judgment and likely succeed at trial: duty is clear, notice can be inferred from the grape’s condition and the sweep interval, and no defense on these facts reduces recovery below full compensation for the fracture.”</p></div></div>';
    /* 71–73 phrase banks + mistakes */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Transition phrases</div><ul style="margin:8px 0 0 18px; font-size:13.5px; line-height:1.8;">' +
      ["However, the analysis changes when…", "By contrast, where the defendant…", "Even assuming the plaintiff proves X, Y still fails because…", "The stronger argument is that…", "This inference is reinforced by…", "Turning to the second element…", "That conclusion does not end the inquiry…", "On balance, a court is likely to hold…"].map(function (p) { return "<li>" + p + "</li>"; }).join("") + '</ul><div class="serif-h3" style="margin-top:14px;">Legal phrases that earn points</div><ul style="margin:8px 0 0 18px; font-size:13.5px; line-height:1.8;">' +
      ["as a matter of law", "a question for the trier of fact", "in the exercise of reasonable care", "within the scope of employment", "but for the defendant's conduct", "more likely than not (preponderance)", "under the totality of the circumstances", "the burden then shifts to the defendant to show…"].map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul></div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Common mistakes to avoid</div><ul style="margin:8px 0 0 18px; font-size:13.5px; line-height:1.8;">' +
      ["Stating a conclusion with no rule behind it", "Reciting every rule you know instead of the ones the facts trigger", "Applying the law without quoting the specific fact it turns on", "Ignoring the defense's best argument", "Treating negligence as strict liability (“he was hurt, so defendant pays”)", "Spending half the time on a one-point issue", "Forgetting the call of the question (discuss ≠ advise ≠ predict)", "No conclusion — the grader cannot award what you never said"].map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
      '<div class="serif-h3" style="margin-top:14px;">Checklist before submitting</div>' +
      checkItems.map(function (c, i) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + (checks[i] ? "☑ " : "☐ ") + b7Esc(c) + '</span><button class="btn btn-sm" onclick="bf7EsCheck(' + i + ')">' + (checks[i] ? "Uncheck" : "Check") + "</button></div>"; }).join("") + "</div></div>";
    /* 75 peer grading */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Peer grading — grade a partner\'s essay</div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">Paste or write the essay in the draft box above, grade it here, and export the grading sheet as a file to send back.</p>' +
      '<div class="bf2-quiz-form" style="margin-top:10px;">' + ["Issue spotting", "Rule accuracy", "Application", "Counterarguments", "Organization"].map(function (label, i) { return '<label>' + label + '<select id="bf7-peer-' + (i + 1) + '">' + [5, 4, 3, 2, 1].map(function (n) { return "<option value='" + n + "'>" + n + " / 5</option>"; }).join("") + "</select></label>"; }).join("") + "</div>" +
      '<textarea id="bf7-peer-comment" class="bf2-textarea" rows="2" placeholder="The one change that would raise this essay the most…"></textarea>' +
      '<button class="btn btn-sm btn-primary" style="margin-top:8px;" onclick="bf7EsPeerExport()">Export grading sheet</button></div>';
    return html;
  }

  /* ==========================================================================
     PROGRESS STUDIO — 76–90
     Snapshots are recorded whenever this view opens (one per day), which is
     what makes past-self comparison and history honest: they show the days
     the app actually observed.
     ========================================================================== */
  function b7Snapshot() {
    var logs = b7AllLogs();
    return { day: b7DayKey(Date.now()), ts: Date.now(), cases: (function () { try { return STATE.completedCases.size; } catch (e) { return 0; } })(),
      answered: logs.length, correct: logs.filter(function (e) { return e.correct; }).length,
      briefsRead: b7Get("bf6-briefs-read", []).length,
      cardsMastered: Object.keys(b7Mastery()).filter(function (k) { return b7Mastery()[k].level >= 3; }).length };
  }
  function b7RecordSnapshot() {
    var snap = b7Snapshot(), all = b7Get("bf7-snapshots", []);
    if (all.length && all[all.length - 1].day === snap.day) all[all.length - 1] = snap; else all.push(snap);
    b7Set("bf7-snapshots", all.slice(-400));
    return all;
  }
  function b7AllData() {
    var out = {};
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && (k.indexOf("bf") === 0 || k.indexOf("barforge") === 0)) { try { out[k] = JSON.parse(localStorage.getItem(k)); } catch (e) { out[k] = localStorage.getItem(k); } } } } catch (e) {}
    return out;
  }
  window.bf7DataExport = function (kind) {
    var name = kind === "backup" ? "barforge-backup-" + b7DayKey(Date.now()) + ".json" : kind === "sync" ? "barforge-sync-file.json" : "barforge-progress-data.json";
    b7Download(name, JSON.stringify({ app: "BarForge", kind: kind, exportedAt: new Date().toISOString(), data: b7AllData() }, null, 2), "application/json;charset=utf-8");
  };
  window.bf7DataImport = function (input) {
    if (!input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        var data = parsed.data || parsed;
        Object.keys(data).forEach(function (k) { if (k.indexOf("bf") === 0 || k.indexOf("barforge") === 0) { try { localStorage.setItem(k, JSON.stringify(data[k])); } catch (e) {} } });
        var st = document.getElementById("bf7-import-note"); if (st) st.textContent = "Imported. Reloading views…";
        setTimeout(function () { try { renderAll(); } catch (e) {} }, 300);
      } catch (e) { var st2 = document.getElementById("bf7-import-note"); if (st2) st.textContent = ""; if (st2) st2.textContent = "That file could not be read as a BarForge data file."; }
    };
    reader.readAsText(input.files[0]);
  };
  window.bf7ReportExport = function (print) {
    var s = b7Snapshot(), logs = b7AllLogs();
    var acc = s.answered ? Math.round(s.correct / s.answered * 100) : 0;
    var body = "<h1>BarForge Progress Report</h1><p>Generated " + b7FmtDate(Date.now()) + "</p>" +
      "<p>Assigned cases complete: <strong>" + s.cases + " of " + bfCaseTotals().total + "</strong></p><p>Questions answered: <strong>" + s.answered + "</strong> · Accuracy: <strong>" + acc + "%</strong></p>" +
      "<p>Briefs read: <strong>" + s.briefsRead + "</strong> · Flashcards mastered: <strong>" + s.cardsMastered + "</strong></p>" +
      "<h2>By subject</h2>" + (function () { var m = {}; logs.forEach(function (e) { if (!e.subject) return; m[e.subject] = m[e.subject] || { n: 0, c: 0 }; m[e.subject].n++; if (e.correct) m[e.subject].c++; }); return Object.keys(m).map(function (k) { return "<p>" + b7Esc((b7Subj(k) || {}).name || k) + ": " + Math.round(m[k].c / m[k].n * 100) + "% (" + m[k].n + " answered)</p>"; }).join("") || "<p>No subject data yet.</p>"; })();
    b7Download(print ? "barforge-progress-report-print.html" : "barforge-progress-report.html", b7PrintDoc("BarForge Progress Report", body));
  };
  window.bf7ChartExport = function () {
    var logs = b7AllLogs(), weeks = {};
    logs.forEach(function (e) { var d = new Date(e.ts || 0); var monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)); var k = b7DayKey(monday.getTime()); weeks[k] = weeks[k] || { n: 0, c: 0 }; weeks[k].n++; if (e.correct) weeks[k].c++; });
    var keys = Object.keys(weeks).sort().slice(-12);
    var bars = keys.map(function (k, i) { var acc = Math.round(weeks[k].c / weeks[k].n * 100); return '<rect x="' + (30 + i * 52) + '" y="' + (170 - acc * 1.5) + '" width="34" height="' + (acc * 1.5) + '" fill="#50594F"/><text x="' + (34 + i * 52) + '" y="' + (162 - acc * 1.5) + '" font-size="11">' + acc + '%</text><text x="' + (30 + i * 52) + '" y="190" font-size="9">' + k.slice(5) + "</text>"; }).join("");
    b7Download("barforge-accuracy-chart.svg", '<svg xmlns="http://www.w3.org/2000/svg" width="680" height="200" style="background:#fff;font-family:sans-serif;"><text x="30" y="18" font-size="13" font-weight="bold">Weekly accuracy (%)</text>' + bars + "</svg>", "image/svg+xml;charset=utf-8");
  };
  window.bf7GoalSave = function (sid) {
    var el = document.getElementById("bf7-goal-" + sid); if (!el) return;
    var all = b7Get("bf7-goals-subj", {}); all[sid] = Math.max(1, Math.min(100, parseInt(el.value, 10) || 70)); b7Set("bf7-goals-subj", all);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderProgress();
  };
  function bf7RenderProgress() {
    var snaps = b7RecordSnapshot();
    var logs = b7AllLogs(), snap = snaps[snaps.length - 1];
    var acc = snap.answered ? Math.round(snap.correct / snap.answered * 100) : 0;
    var goals = b7Get("bf7-goals-subj", {});
    /* 80. alerts */
    var now = Date.now(), last7 = logs.filter(function (e) { return e.ts > now - 7 * 86400000; }), prev7 = logs.filter(function (e) { return e.ts <= now - 7 * 86400000 && e.ts > now - 14 * 86400000; });
    var accOf = function (arr) { return arr.length ? Math.round(arr.filter(function (e) { return e.correct; }).length / arr.length * 100) : null; };
    var alerts = [];
    if (accOf(last7) != null && accOf(prev7) != null && accOf(last7) < accOf(prev7) - 10) alerts.push("Accuracy fell from " + accOf(prev7) + "% to " + accOf(last7) + "% week over week — check the Weak Areas view and slow the pace before adding new material.");
    if (!last7.length) alerts.push("No answers logged in the last 7 days. Even one Daily Challenge keeps the retrieval habit alive.");
    /* 79 + 81. milestones & celebration */
    var bySubj = {};
    logs.forEach(function (e) { if (!e.subject) return; bySubj[e.subject] = bySubj[e.subject] || { n: 0, c: 0 }; bySubj[e.subject].n++; if (e.correct) bySubj[e.subject].c++; });
    var celebrated = b7Get("bf7-celebrated", []), newMilestones = [];
    var milestoneRows = b7Subjects().map(function (s) {
      var st = bySubj[s.id] || { n: 0, c: 0 }; var sacc = st.n ? Math.round(st.c / st.n * 100) : 0;
      var marks = [25, 50, 100, 200].filter(function (t) { return st.n >= t; }).map(function (t) { return t + " answered"; });
      if (sacc >= 70 && st.n >= 25) marks.push("70%+ accuracy");
      marks.forEach(function (mk) { var key = s.id + ":" + mk; if (celebrated.indexOf(key) < 0) { celebrated.push(key); newMilestones.push(s.name + " — " + mk); } });
      var goal = goals[s.id] || 70;
      return '<div class="card" style="padding:15px; margin-bottom:0;"><div style="font-family:var(--font-serif); font-size:15.5px; font-weight:600;">' + b7Esc(s.name) + '</div>' +
        '<div style="font-size:12.5px; color:var(--text-secondary); margin-top:3px;">' + st.n + " answered · " + sacc + "% · goal " + goal + '%</div><div class="bf-weak-track"><div class="bf-weak-fill' + (sacc >= goal ? " ok" : sacc >= goal - 15 ? " mid" : "") + '" style="width:' + sacc + '%;"></div></div>' +
        '<div style="font-size:12px; margin-top:5px;">' + (marks.length ? "Milestones: " + marks.join(" · ") : "Milestones: first at 25 answered") + '</div>' +
        '<div style="display:flex; gap:5px; align-items:center; margin-top:7px;"><input id="bf7-goal-' + s.id + '" type="number" min="1" max="100" value="' + goal + '" style="font:inherit; font-size:12.5px; padding:5px 8px; width:70px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><button class="btn btn-sm" onclick="bf7GoalSave(\'' + s.id + '\')">Set accuracy goal %</button></div></div>';
    }).join("");
    if (newMilestones.length) { b7Set("bf7-celebrated", celebrated); setTimeout(function () { bf7Notify(); }, 300); }
    /* 77. past-self */
    var monthAgo = snaps.filter(function (s) { return s.ts <= now - 25 * 86400000; }).pop() || snaps[0];
    var html = b7Head("EVERYTHING STUDIO · PROGRESS 76–90", "Progress Studio",
      "More widgets, goals and milestones for every subject, alerts when you fall behind — and your whole progress as files you can share, print, export, back up, restore, and carry to another device.");
    if (newMilestones.length) html += '<div class="bf5-reminder-banner" style="background:var(--accent-gold-bg); border-color:var(--accent-gold);"><span><strong>Milestone reached:</strong> ' + b7Esc(newMilestones.join(" · ")) + '. That is real, logged work — mark the day.</span><button class="btn btn-sm" onclick="bf7Notify()">Celebrate</button></div>';
    if (alerts.length) html += alerts.map(function (a) { return '<div class="bf5-reminder-banner"><span><strong>Falling-behind check:</strong> ' + b7Esc(a) + "</span></div>"; }).join("");
    /* 76 widgets */
    html += '<div class="three-col-grid" style="margin-bottom:12px;">' + [
      ["Questions answered", String(snap.answered)], ["Overall accuracy", acc + "%"], ["Cases complete", snap.cases + " / " + bfCaseTotals().total],
      ["Briefs read", snap.briefsRead + " / " + b7Briefs().length], ["Flashcards mastered", String(snap.cardsMastered)], ["Snapshots recorded", snaps.length + " days"],
      ["Answers this week", String(last7.length)], ["This week's accuracy", accOf(last7) == null ? "—" : accOf(last7) + "%"], ["Lectures watched", String(b7Get("bf7-watched", []).length)]
    ].map(function (w) { return '<div class="card" style="padding:14px; margin-bottom:0;"><div class="eyebrow">' + w[0].toUpperCase() + '</div><div style="font-family:var(--font-serif); font-size:22px; font-weight:700; margin-top:3px;">' + w[1] + "</div></div>"; }).join("") + "</div>";
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Compare with your past self</div>' +
      (monthAgo && monthAgo !== snap ? '<p style="font-size:13.5px; line-height:1.7; margin-top:5px;">Since <strong>' + b7Esc(monthAgo.day) + '</strong>: cases ' + monthAgo.cases + " → <strong>" + snap.cases + "</strong> · questions answered " + monthAgo.answered + " → <strong>" + snap.answered + "</strong> · briefs read " + monthAgo.briefsRead + " → <strong>" + snap.briefsRead + "</strong> · cards mastered " + monthAgo.cardsMastered + " → <strong>" + snap.cardsMastered + "</strong>.</p>"
        : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:5px;">Your first snapshot was recorded today. Come back over the coming weeks and this compares you with yourself a month ago — snapshots are taken whenever you open this view.</p>') + "</div>";
    html += '<div class="serif-h3" style="margin-bottom:4px;">Goals &amp; milestones by subject</div><div class="three-col-grid" style="margin-bottom:12px;">' + milestoneRows + "</div>";
    /* 82–89 files */
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Reports &amp; your data as files</div>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">' +
      '<button class="btn btn-sm" onclick="bf7ReportExport(false)">Share progress report (file)</button>' +
      '<button class="btn btn-sm" onclick="bf7ReportExport(true)">Print progress report</button>' +
      '<button class="btn btn-sm" onclick="bf7ChartExport()">Export accuracy chart (SVG)</button>' +
      '<button class="btn btn-sm" onclick="bf7DataExport(\'data\')">Export all progress data</button>' +
      '<button class="btn btn-sm" onclick="bf7DataExport(\'backup\')">Back up everything</button>' +
      '<button class="btn btn-sm" onclick="bf7DataExport(\'sync\')">Sync file for another device</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Import / restore / sync in<input type="file" accept=".json,application/json" style="display:none;" onchange="bf7DataImport(this)"></label></div>' +
      '<p id="bf7-import-note" style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Sync across devices works by file, because this app has no server: export the sync file here, open BarForge on the other device, and import it there. Import replaces the matching BarForge data on that device.</p></div>';
    /* 90 history */
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Progress history</div>' +
      (snaps.length ? snaps.slice().reverse().slice(0, 30).map(function (s) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b7Esc(s.day) + '</span><span style="font-size:12.5px;">Cases ' + s.cases + " · Answered " + s.answered + " · " + (s.answered ? Math.round(s.correct / s.answered * 100) : 0) + "% · Briefs " + s.briefsRead + " · Mastered " + s.cardsMastered + "</span></div>"; }).join("") : "") + "</div>";
    return html;
  }

  /* ==========================================================================
     PREFERENCES VIEW — 91–105
     ========================================================================== */
  window.bf7PrefSet = function (k, v) { B7P[k] = v; b7SavePrefs(); b7ApplyPrefs(); var m = b7Main(); if (m && STATE.deskView === "prefs7") m.innerHTML = bf7RenderPrefs(); };
  window.bf7PrefNum = function (k, v) { B7P[k] = parseFloat(v) || 1; b7SavePrefs(); };
  window.bf7PrefTest = function () { bf7Speak("This is your reading voice at the current speed and pitch. Negligence requires duty, breach, causation, and damages."); };
  function bf7RenderPrefs() {
    var voices = [];
    try { voices = speechSynthesis.getVoices(); } catch (e) {}
    var html = b7Head("EVERYTHING STUDIO · SETTINGS 91–105", "Preferences",
      "Reading, listening, language, and notification settings. Everything applies immediately and is remembered in this browser.");
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Reading</div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Font size preset<select class="bf4-select" style="width:100%; margin-top:4px;" onchange="bf7PrefSet(\'fontSize\', this.value)">' + [["small", "Small"], ["medium", "Medium"], ["large", "Large"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.fontSize === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Font family<select class="bf4-select" style="width:100%; margin-top:4px;" onchange="bf7PrefSet(\'fontFamily\', this.value)">' + [["default", "BarForge default (Inter)"], ["serif", "Serif (Georgia)"], ["atkinson", "Dyslexia-friendly (Atkinson Hyperlegible)"], ["mono", "Monospace (JetBrains Mono)"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.fontFamily === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Text alignment<select class="bf4-select" style="width:100%; margin-top:4px;" onchange="bf7PrefSet(\'align\', this.value)">' + [["left", "Left"], ["justify", "Justified"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.align === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Letter spacing<select class="bf4-select" style="width:100%; margin-top:4px;" onchange="bf7PrefSet(\'spacing\', this.value)">' + [["normal", "Normal"], ["wide", "Wide"], ["wider", "Wider"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.spacing === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Color blindness mode<select class="bf4-select" style="width:100%; margin-top:4px;" onchange="bf7PrefSet(\'cb\', this.value)">' + [["off", "Off — standard palette"], ["deuter", "Deuteranopia-friendly (blue/orange status)"], ["protan", "Protanopia-friendly (blue/yellow status)"], ["tritan", "Tritanopia-friendly (teal/pink status)"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.cb === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:12px;">In-app brightness · <span id="bf7-bright-val">' + B7P.brightness + '%</span><input type="range" min="60" max="120" value="' + B7P.brightness + '" style="width:100%;" oninput="B7P.brightness=parseInt(this.value,10); document.getElementById(\'bf7-bright-val\').textContent=this.value+\'%\'" onchange="bf7PrefSet(\'brightness\', parseInt(this.value,10))"></label>' +
      '<p style="font-size:12px; color:var(--text-muted);">Brightness dims or lifts the whole app view — useful for night reading without changing your device setting.</p></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Listening — text to speech</div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Speech speed · <span>' + B7P.ttsRate + 'x</span><input type="range" min="0.5" max="2" step="0.05" value="' + B7P.ttsRate + '" style="width:100%;" onchange="bf7PrefNum(\'ttsRate\', this.value); bf7PrefTest();"></label>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Speech pitch · <span>' + B7P.ttsPitch + '</span><input type="range" min="0.5" max="1.8" step="0.05" value="' + B7P.ttsPitch + '" style="width:100%;" onchange="bf7PrefNum(\'ttsPitch\', this.value); bf7PrefTest();"></label>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:10px;">Voice<select class="bf4-select" style="width:100%; margin-top:4px;" onchange="bf7PrefSet(\'ttsVoice\', this.value)"><option value="">Device default voice</option>' + voices.map(function (v) { return '<option value="' + b7Esc(v.name) + '"' + (B7P.ttsVoice === v.name ? " selected" : "") + ">" + b7Esc(v.name) + " (" + b7Esc(v.lang) + ")</option>"; }).join("") + "</select></label>" +
      '<div style="display:flex; gap:6px; margin-top:10px;"><button class="btn btn-sm" onclick="bf7PrefTest()">Test voice</button><button class="btn btn-sm" onclick="bf7StopSpeak()">Stop</button></div>' +
      '<div class="serif-h3" style="margin-top:16px;">Notifications</div>' +
      '<label style="display:block; font-size:12.5px; font-weight:600; margin-top:8px;">Notification sound<select class="bf4-select" style="width:100%; margin-top:4px;" onchange="bf7PrefSet(\'sound\', this.value); bf7Notify();">' + [["chime", "Chime (three notes)"], ["bell", "Bell (two notes)"], ["soft", "Soft (one note)"], ["off", "Off"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.sound === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label style="display:flex; gap:8px; align-items:center; font-size:13px; margin-top:10px;"><button class="btn btn-sm' + (B7P.vibrate ? " btn-primary" : "") + '" onclick="bf7PrefSet(\'vibrate\', !BF7P.vibrate)">Vibration ' + (B7P.vibrate ? "on" : "off") + '</button><span style="color:var(--text-muted); font-size:12.5px;">Phones only — desktop browsers ignore vibration.</span></label>' +
      '<button class="btn btn-sm" style="margin-top:8px;" onclick="bf7Notify()">Test sound + vibration</button></div></div>';
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Language, time &amp; formats</div>' +
      '<div class="bf2-quiz-form" style="margin-top:10px;">' +
      '<label>App language (Everything Studio)<select onchange="bf7PrefSet(\'lang\', this.value)">' + [["en", "English"], ["ka", "ქართული (Georgian)"], ["ru", "Русский (Russian)"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.lang === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label>Timezone<select onchange="bf7PrefSet(\'tz\', this.value)">' + ["America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "Europe/London", "Europe/Berlin", "Asia/Tbilisi", "Asia/Dubai", "Asia/Tokyo", "UTC"].map(function (z) { return '<option' + (B7P.tz === z ? " selected" : "") + ">" + z + "</option>"; }).join("") + "</select></label>" +
      '<label>Date format<select onchange="bf7PrefSet(\'dateFmt\', this.value)">' + [["mdy", "Month/Day/Year (US)"], ["dmy", "Day/Month/Year"], ["iso", "ISO (Year-Month-Day)"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.dateFmt === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<label>Time format<select onchange="bf7PrefSet(\'timeFmt\', this.value)">' + [["12", "12-hour (am/pm)"], ["24", "24-hour"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7P.timeFmt === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label></div>" +
      '<p style="font-size:13px; margin-top:10px;">Preview — dates in the Everything Studio now read like this: <strong>' + b7FmtDate(Date.now()) + '</strong>. Question and explanation translation into Georgian and Russian lives in the Question Lab; lecture and brief text stays in its original English, as written.</p></div>';
    return html;
  }

  /* ==========================================================================
     TOGETHER STUDIO — 106–120
     No live server exists in this app, so group and partner life runs on
     files: post here, export the pack, your partner imports it and their
     posts merge in. That pattern is stated on the page itself.
     ========================================================================== */
  function b7Pack(kind) {
    return { app: "BarForge", kind: kind, exportedAt: new Date().toISOString(),
      group: b7Get("bf7-group", null), chat: b7Get("bf7-groupchat", []), events: b7Get("bf7-group-events", []),
      goals: b7Get("bf7-group-goals", []), notes: b7Get("bf7-group-notes", []), threads: b7Get("bf7-group-threads", []),
      partnerChat: b7Get("bf7-partnerchat", []), snapshot: b7Snapshot(), sessions: b7Get("bf7-sessions", []) };
  }
  window.bf7PackExport = function () { b7Download("barforge-group-pack.json", JSON.stringify(b7Pack("group-pack"), null, 2), "application/json;charset=utf-8"); };
  window.bf7PackImport = function (input) {
    if (!input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var d = JSON.parse(reader.result);
        function mergeList(key, list) { if (!Array.isArray(list)) return; var cur = b7Get(key, []); var seen = {}; cur.forEach(function (x) { seen[JSON.stringify(x)] = 1; }); list.forEach(function (x) { if (!seen[JSON.stringify(x)]) cur.push(x); }); b7Set(key, cur); }
        mergeList("bf7-groupchat", d.chat); mergeList("bf7-group-events", d.events); mergeList("bf7-group-notes", d.notes); mergeList("bf7-group-threads", d.threads); mergeList("bf7-partnerchat", d.partnerChat); mergeList("bf7-sessions", d.sessions);
        if (d.goals) b7Set("bf7-group-goals", d.goals);
        if (d.snapshot) { var members = b7Get("bf7-members", []); members = members.filter(function (m) { return m.name !== (d.memberName || "Partner"); }); members.push({ name: d.memberName || "Partner", snapshot: d.snapshot, ts: Date.now() }); b7Set("bf7-members", members); }
        var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether();
      } catch (e) {}
    };
    reader.readAsText(input.files[0]);
  };
  window.bf7GroupCreate = function () { var el = document.getElementById("bf7-group-name"); if (!el || !el.value.trim()) return; b7Set("bf7-group", { name: el.value.trim(), created: Date.now() }); var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether(); };
  window.bf7ChatPost = function (which) {
    var el = document.getElementById(which === "group" ? "bf7-chat-in" : "bf7-pchat-in"); if (!el || !el.value.trim()) return;
    var key = which === "group" ? "bf7-groupchat" : "bf7-partnerchat";
    var list = b7Get(key, []); list.push({ text: el.value.trim(), ts: Date.now(), mine: true }); b7Set(key, list);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether();
  };
  window.bf7EventAdd = function () {
    var d = document.getElementById("bf7-ev-date"), t = document.getElementById("bf7-ev-title"); if (!d || !t || !t.value.trim()) return;
    var list = b7Get("bf7-group-events", []); list.push({ date: d.value, title: t.value.trim() }); b7Set("bf7-group-events", list);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether();
  };
  window.bf7EventsIcs = function () {
    var evs = b7Get("bf7-group-events", []);
    var ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\n" + evs.map(function (e, i) { return "BEGIN:VEVENT\r\nUID:bf7-" + i + "@barforge\r\nDTSTART;VALUE=DATE:" + String(e.date || "").replace(/-/g, "") + "\r\nSUMMARY:" + String(e.title || "").replace(/,/g, "\\,") + "\r\nEND:VEVENT"; }).join("\r\n") + "\r\nEND:VCALENDAR";
    b7Download("barforge-group-calendar.ics", ics, "text/calendar;charset=utf-8");
  };
  window.bf7GoalAdd = function (which) {
    var el = document.getElementById("bf7-goal-in"); if (!el || !el.value.trim()) return;
    var list = b7Get("bf7-group-goals", []); list.push({ text: el.value.trim(), done: false }); b7Set("bf7-group-goals", list);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether();
  };
  window.bf7GoalToggle = function (i) { var list = b7Get("bf7-group-goals", []); if (list[i]) list[i].done = !list[i].done; b7Set("bf7-group-goals", list); var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether(); };
  window.bf7NoteAdd = function () {
    var el = document.getElementById("bf7-note-in"); if (!el || !el.value.trim()) return;
    var list = b7Get("bf7-group-notes", []); list.push({ text: el.value.trim(), ts: Date.now() }); b7Set("bf7-group-notes", list);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether();
  };
  window.bf7ThreadAdd = function () {
    var el = document.getElementById("bf7-thread-in"); if (!el || !el.value.trim()) return;
    var list = b7Get("bf7-group-threads", []); list.push({ text: el.value.trim(), ts: Date.now(), replies: [] }); b7Set("bf7-group-threads", list);
    var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether();
  };
  window.bf7ChallengeAdd = function () {
    var t = document.getElementById("bf7-ch-target"), d = document.getElementById("bf7-ch-days"); if (!t) return;
    var list = b7Get("bf7-challenges", []); list.push({ target: parseInt(t.value, 10) || 50, days: parseInt(d.value, 10) || 7, start: Date.now(), startAnswered: b7AllLogs().length });
    b7Set("bf7-challenges", list); var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether();
  };
  window.bf7DuelStart = function () {
    var pool = b7Pool("mixed", 1, Date.now() % 99991).slice(0, 5);
    if (pool.length) { b7Set("bf7-duel-mine", null); bf6OrBf7Duel(pool); }
  };
  function bf6OrBf7Duel(pool) {
    /* Reuse the Question Lab runner shape: store duel set, jump there. */
    B7R = { set: pool, answers: {}, marked: {}, cur: 0, phase: "run", limit: 0, qLeft: 0, subjectLabel: "Quiz duel", results: null, duel: true };
    STATE.deskView = "questions7";
    try { renderAll(); } catch (e) {}
    b7RenderQRun();
  }
  window.bf7DuelPartner = function () {
    var el = document.getElementById("bf7-duel-partner"); if (!el) return;
    var mine = b7Get("bf7-duel-mine", null);
    var theirs = Math.max(0, Math.min(5, parseInt(el.value, 10) || 0));
    var note = document.getElementById("bf7-duel-note");
    if (note) note.textContent = mine == null ? "Finish a duel first (your score is recorded when you submit in the Question Lab), then enter your partner's score." : "You scored " + mine + "/5 · partner " + theirs + "/5 — " + (mine > theirs ? "you take this duel." : mine < theirs ? "your partner takes this duel. Re-read the missed doctrines before the rematch." : "a draw — run it again with five fresh questions.");
  };
  window.bf7SessionLog = function () {
    var el = document.getElementById("bf7-session-mins"); if (!el) return;
    var list = b7Get("bf7-sessions", []); list.push({ mins: Math.max(1, parseInt(el.value, 10) || 25), ts: Date.now(), withPartner: true });
    b7Set("bf7-sessions", list); bf7Notify(); var m = b7Main(); if (m) m.innerHTML = bf7RenderTogether();
  };
  function b7ChatHtml(list, emptyMsg) {
    if (!list.length) return '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">' + emptyMsg + "</p>";
    return list.slice().reverse().slice(0, 20).map(function (c) { return '<div style="margin-top:8px; font-size:13.5px; line-height:1.6; padding:8px 10px; border:1px solid var(--border-color); border-radius:6px;">' + b7Esc(c.text) + '<div style="font-size:11.5px; color:var(--text-muted);">' + b7FmtDate(c.ts) + "</div></div>"; }).join("");
  }
  function bf7RenderTogether() {
    var group = b7Get("bf7-group", null), members = b7Get("bf7-members", []), snap = b7Snapshot();
    var goals = b7Get("bf7-group-goals", []), evs = b7Get("bf7-group-events", []).slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
    var challenges = b7Get("bf7-challenges", []), sessions = b7Get("bf7-sessions", []);
    var board = [{ name: "You", answered: snap.answered, acc: snap.answered ? Math.round(snap.correct / snap.answered * 100) : 0, cases: snap.cases }]
      .concat(members.map(function (m) { var s = m.snapshot || {}; return { name: m.name, answered: s.answered || 0, acc: s.answered ? Math.round(s.correct / s.answered * 100) : 0, cases: s.cases || 0 }; }))
      .sort(function (a, b) { return b.answered - a.answered; });
    var html = b7Head("EVERYTHING STUDIO · TOGETHER 106–120", "Together Studio",
      "Study groups and a study partner, run on files: everything you post, schedule, and share here exports as one group pack. Send the file to your group; when they import it, their posts and progress merge with yours — and their pack does the same for you. No account, no server, nothing leaves the files you choose to send.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">' + (group ? "Group: " + b7Esc(group.name) : "Create your study group") + "</div>" +
      (group ? "" : '<div style="display:flex; gap:6px; margin-top:8px;"><input id="bf7-group-name" placeholder="Group name (e.g. NY 2028 Night Owls)" style="font:inherit; font-size:13px; padding:8px 10px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary); flex:1;"><button class="btn btn-sm btn-primary" onclick="bf7GroupCreate()">Create group</button></div>') +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-sm" onclick="bf7PackExport()">Share the group pack (file)</button><label class="btn btn-sm" style="cursor:pointer;">Import a group pack<input type="file" accept=".json,application/json" style="display:none;" onchange="bf7PackImport(this)"></label></div></div>';
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Group chat</div>' +
      '<textarea id="bf7-chat-in" class="bf2-textarea" rows="2" placeholder="Message the group…"></textarea><button class="btn btn-sm btn-primary" style="margin-top:6px;" onclick="bf7ChatPost(\'group\')">Post to group</button>' + b7ChatHtml(b7Get("bf7-groupchat", []), "No group messages yet.") + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Partner chat</div>' +
      '<textarea id="bf7-pchat-in" class="bf2-textarea" rows="2" placeholder="Message your partner…"></textarea><button class="btn btn-sm btn-primary" style="margin-top:6px;" onclick="bf7ChatPost(\'partner\')">Post to partner</button>' + b7ChatHtml(b7Get("bf7-partnerchat", []), "No partner messages yet — partner posts arrive when you import their pack.") + "</div></div>";
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Group calendar</div>' +
      '<div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;"><input id="bf7-ev-date" type="date" style="font:inherit; font-size:13px; padding:7px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><input id="bf7-ev-title" placeholder="Session title" style="font:inherit; font-size:13px; padding:7px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary); flex:1;"><button class="btn btn-sm" onclick="bf7EventAdd()">Add</button><button class="btn btn-sm" onclick="bf7EventsIcs()">Export .ics</button></div>' +
      (evs.length ? evs.map(function (e) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b7Esc(e.title) + '</span><span style="font-size:12.5px; color:var(--text-muted);">' + b7Esc(e.date) + "</span></div>"; }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">No shared sessions scheduled.</p>') +
      '<div class="serif-h3" style="margin-top:16px;">Shared goals</div>' +
      '<div style="display:flex; gap:6px; margin-top:8px;"><input id="bf7-goal-in" placeholder="A goal the whole group shares…" style="font:inherit; font-size:13px; padding:7px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary); flex:1;"><button class="btn btn-sm" onclick="bf7GoalAdd()">Add goal</button></div>' +
      (goals.length ? goals.map(function (g, i) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + (g.done ? "☑ " : "☐ ") + b7Esc(g.text) + '</span><button class="btn btn-sm" onclick="bf7GoalToggle(' + i + ')">' + (g.done ? "Reopen" : "Done") + "</button></div>"; }).join("") : "") + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Group progress &amp; leaderboard</div>' +
      board.map(function (r, i) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + (i + 1) + ". <strong>" + b7Esc(r.name) + '</strong></span><span style="font-size:12.5px;">' + r.answered + " answered · " + r.acc + "% · " + r.cases + " cases</span></div>"; }).join("") +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Members appear when you import their group pack (it carries their progress snapshot).</p>' +
      '<div class="serif-h3" style="margin-top:14px;">Group challenges</div>' +
      '<div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap; align-items:center;"><input id="bf7-ch-target" type="number" value="50" style="font:inherit; font-size:13px; padding:7px 9px; width:80px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><span style="font-size:13px;">questions in</span><input id="bf7-ch-days" type="number" value="7" style="font:inherit; font-size:13px; padding:7px 9px; width:64px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><span style="font-size:13px;">days</span><button class="btn btn-sm" onclick="bf7ChallengeAdd()">Start challenge</button></div>' +
      challenges.map(function (c) { var done = b7AllLogs().length - (c.startAnswered || 0); return '<div class="bf-task-row"><span style="font-size:13.5px;">' + done + " / " + c.target + " questions · started " + b7FmtDate(c.start) + '</span><span class="pill-badge' + (done >= c.target ? " gold" : "") + '">' + (done >= c.target ? "Complete ✓" : Math.round(done / c.target * 100) + "%") + "</span></div>"; }).join("") +
      '<div style="margin-top:10px; display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-sm" onclick="bfGo7(\'questions7\')">Run a group quiz (Question Lab)</button><span style="font-size:12.5px; color:var(--text-muted); align-self:center;">Everyone runs the same subject set, then compares scores in chat.</span></div></div></div>';
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Group discussions</div>' +
      '<textarea id="bf7-thread-in" class="bf2-textarea" rows="2" placeholder="Open a discussion topic…"></textarea><button class="btn btn-sm btn-primary" style="margin-top:6px;" onclick="bf7ThreadAdd()">Open topic</button>' +
      b7Get("bf7-group-threads", []).slice().reverse().map(function (t) { return '<div style="margin-top:9px; font-size:13.5px; line-height:1.6; padding:8px 10px; border:1px solid var(--border-color); border-radius:6px;">' + b7Esc(t.text) + '<div style="font-size:11.5px; color:var(--text-muted);">' + b7FmtDate(t.ts) + " · replies travel in the group pack</div></div>"; }).join("") +
      '<div class="serif-h3" style="margin-top:16px;">Shared notes</div>' +
      '<textarea id="bf7-note-in" class="bf2-textarea" rows="2" placeholder="A note the whole group can use…"></textarea><button class="btn btn-sm" style="margin-top:6px;" onclick="bf7NoteAdd()">Add shared note</button>' +
      b7Get("bf7-group-notes", []).slice().reverse().slice(0, 10).map(function (n) { return '<div style="margin-top:8px; font-size:13.5px; line-height:1.6;">' + b7Esc(n.text) + "</div>"; }).join("") + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Partner — duel &amp; study sessions</div>' +
      '<p style="font-size:13.5px; line-height:1.6; margin-top:4px;"><strong>Quiz duel:</strong> five fresh mixed questions in the Question Lab. Your score is recorded when you submit; enter your partner\'s score from their run to settle it.</p>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px; align-items:center;"><button class="btn btn-sm btn-primary" onclick="bf7DuelStart()">Start a duel</button><input id="bf7-duel-partner" type="number" min="0" max="5" placeholder="Partner /5" style="font:inherit; font-size:13px; padding:7px 9px; width:110px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><button class="btn btn-sm" onclick="bf7DuelPartner()">Settle duel</button></div>' +
      '<p id="bf7-duel-note" style="font-size:12.5px; color:var(--text-muted); margin-top:6px;"></p>' +
      '<div class="serif-h3" style="margin-top:14px;">Partner progress comparison</div>' +
      (members.length ? '<p style="font-size:13.5px; margin-top:4px;">You: ' + snap.answered + " answered · " + (snap.answered ? Math.round(snap.correct / snap.answered * 100) : 0) + "% · " + snap.cases + ' cases<br>Partner (' + b7Esc(members[members.length - 1].name) + "): " + (members[members.length - 1].snapshot.answered || 0) + " answered · " + ((members[members.length - 1].snapshot.answered) ? Math.round(members[members.length - 1].snapshot.correct / members[members.length - 1].snapshot.answered * 100) : 0) + "% · " + (members[members.length - 1].snapshot.cases || 0) + " cases</p>" : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:4px;">Import your partner\'s pack and their progress lines up next to yours here.</p>') +
      '<div class="serif-h3" style="margin-top:14px;">Study together — session log</div>' +
      '<div style="display:flex; gap:6px; margin-top:8px; align-items:center;"><input id="bf7-session-mins" type="number" value="50" style="font:inherit; font-size:13px; padding:7px 9px; width:90px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary);"><span style="font-size:13px;">minutes together</span><button class="btn btn-sm" onclick="bf7SessionLog()">Log session</button></div>' +
      (sessions.length ? sessions.slice().reverse().slice(0, 8).map(function (s) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + s.mins + ' minutes</span><span style="font-size:12.5px; color:var(--text-muted);">' + b7FmtDate(s.ts) + "</span></div>"; }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">Sit down together (in person or on a call), study, then log the session — it travels in the pack.</p>') + "</div></div>";
    return html;
  }

  /* ==========================================================================
     RESOURCE STUDIO — 121–135
     ========================================================================== */
  var B7RS = { sid: "civpro", idx: 0, part: "rulesExceptions", q: "", subjFilter: "all", partFilter: "all", sort: "chapter", playing: false };
  var B7RS_PARTS = [["plainEnglish", "Plain English"], ["rulesExceptions", "Rules + Exceptions"], ["landmarkCases", "Landmark Cases"], ["workedApplications", "Worked Applications"]];
  window.bf7RsPick = function (v) { var p = v.split(":"); B7RS.sid = p[0]; B7RS.idx = parseInt(p[1], 10) || 0; bf7StopRead(); var m = b7Main(); if (m) m.innerHTML = bf7RenderResources(); b7RsRecord(); };
  window.bf7RsPart = function (p) { B7RS.part = p; bf7StopRead(); var m = b7Main(); if (m) m.innerHTML = bf7RenderResources(); };
  function b7RsCtx() { var s = b7Subj(B7RS.sid); if (!s) return null; var ch = s.chapters[B7RS.idx]; if (!ch) return null; return { subj: s, ch: ch, key: B7RS.sid + ":" + B7RS.idx }; }
  function b7RsRecord() {
    var ctx = b7RsCtx(); if (!ctx) return;
    var hist = b7Get("bf7-read-history", []); hist.unshift({ key: ctx.key, label: ctx.subj.name + " · Ch. " + ctx.ch.num + " — " + ctx.ch.title, ts: Date.now() });
    b7Set("bf7-read-history", hist.slice(0, 60));
  }
  function b7Sentences(text) { return String(text || "").replace(/•\s*/g, "").split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 12; }); }
  var B7READ = { sents: [], i: 0, on: false };
  window.bf7ReadAloud = function () {
    var ctx = b7RsCtx(); if (!ctx) return;
    var sents = b7Sentences((ctx.ch.resources || {})[B7RS.part]);
    if (!sents.length || !("speechSynthesis" in window)) return;
    bf7StopRead();
    B7READ = { sents: sents, i: 0, on: true };
    b7ReadStep();
    var m = b7Main(); if (m) m.innerHTML = bf7RenderResources();
  };
  function b7ReadStep() {
    if (!B7READ.on || B7READ.i >= B7READ.sents.length) { B7READ.on = false; return; }
    document.querySelectorAll(".bf7-sent").forEach(function (el, i) { el.classList.toggle("bf7-sent-cur", i === B7READ.i); });
    var u = new SpeechSynthesisUtterance(B7READ.sents[B7READ.i]);
    u.rate = B7P.ttsRate || 1; u.pitch = B7P.ttsPitch || 1;
    if (B7P.ttsVoice) { var vs = speechSynthesis.getVoices(); for (var i = 0; i < vs.length; i++) if (vs[i].name === B7P.ttsVoice) { u.voice = vs[i]; break; } }
    u.onend = function () { if (B7READ.on) { B7READ.i++; if (B7READ.i < B7READ.sents.length) b7ReadStep(); else { B7READ.on = false; var m = b7Main(); if (m && STATE.deskView === "resources7") m.innerHTML = bf7RenderResources(); } } };
    try { speechSynthesis.speak(u); } catch (e) { B7READ.on = false; }
  }
  window.bf7StopRead = function () { B7READ.on = false; try { speechSynthesis.cancel(); } catch (e) {} };
  function bf7StopRead() { window.bf7StopRead(); }
  window.bf7RsMargin = function (part, idx, el) { var ctx = b7RsCtx(); if (!ctx) return; var all = b7Get("bf7-margin", {}); all[ctx.key + "|" + part + "|" + idx] = el.value; b7Set("bf7-margin", all); };
  window.bf7RsCheck = function () {
    var ctx = b7RsCtx(); if (!ctx) return;
    var lec = b7Lectures().find(function (l) { return l.key === ctx.key; }); if (!lec) return;
    var pool = b7ChapterPool(lec, 3);
    var box = document.getElementById("bf7-rs-check"); if (!box) return;
    if (!pool.length) { box.innerHTML = '<p style="font-size:13.5px;">No questions are attached to this chapter yet.</p>'; return; }
    box.innerHTML = pool.map(function (q, i) {
      return '<div style="margin-top:10px;"><p style="font-size:14px; line-height:1.6;">' + (i + 1) + ". " + b7Esc(q.stem) + "</p>" + q.options.map(function (o, oi) { return '<button class="btn btn-sm" style="margin:3px 4px 0 0;" onclick="bf7RsCheckPick(this, ' + (oi === q.correct) + ')">' + "ABCDEFGH"[oi] + ". " + b7Esc(o).slice(0, 90) + "</button>"; }).join("") + '<div style="font-size:13px; margin-top:5px; display:none;" class="bf7-rs-expl">' + b7Esc(q.explanation) + "</div></div>";
    }).join("");
  };
  window.bf7RsCheckPick = function (btn, right) {
    btn.style.borderColor = right ? "var(--status-green)" : "var(--status-red)";
    btn.style.background = right ? "var(--status-green-bg)" : "var(--status-red-bg)";
    var expl = btn.parentElement.querySelector(".bf7-rs-expl"); if (expl) expl.style.display = "";
  };
  window.bf7RsMakeCards = function () {
    var ctx = b7RsCtx(); if (!ctx) return;
    var all = b7CustomCards(); var n = 0;
    String((ctx.ch.resources || {}).rulesExceptions || "").split("\n").map(function (x) { return x.replace(/^•\s*/, "").trim(); }).filter(function (x) { return x.length > 40; }).forEach(function (line) {
      all.push({ id: "cu-" + Date.now() + "-r" + n, front: ctx.subj.name + " · Ch. " + ctx.ch.num + " — " + ctx.ch.title + "\nState the rule:", back: line, cat: ctx.subj.name, tags: ["from-resources"] }); n++;
    });
    b7Set("bf7-cards-custom", all); bf7Notify();
    var st = document.getElementById("bf7-rs-note"); if (st) st.textContent = n + " flashcards created from this chapter — find them in the Flashcard Studio, “Your created cards”.";
  };
  window.bf7RsExport = function (mode) {
    var ctx = b7RsCtx(); if (!ctx) return;
    var r = ctx.ch.resources || {};
    var text = ctx.subj.name + " · Ch. " + ctx.ch.num + " — " + ctx.ch.title + "\n\n" + B7RS_PARTS.map(function (p) { return p[1].toUpperCase() + "\n" + (r[p[0]] || ""); }).join("\n\n") + "\n\nNY DISTINCTION\n" + (ctx.ch.nyNote || "");
    if (mode === "print") b7Download("resources-print.html", b7PrintDoc(ctx.ch.title, "<h1>" + b7Esc(ctx.ch.title) + "</h1><pre style='white-space:pre-wrap; font-family:Georgia,serif; font-size:13.5px;'>" + b7Esc(text) + "</pre>"));
    else if (mode === "share") {
      if (navigator.clipboard) navigator.clipboard.writeText(text.slice(0, 4000)).catch(function () {});
      b7Download("resources-share.txt", text, "text/plain;charset=utf-8");
      var st = document.getElementById("bf7-rs-note"); if (st) st.textContent = "Resource text copied (first part) and the full file is downloading — send the file to share everything.";
    } else b7Download("resources-" + ctx.key.replace(":", "-") + ".txt", text, "text/plain;charset=utf-8");
  };
  window.bf7RsHlExport = function () {
    var hls = b7Get("bf4-highlights", []);
    var text = hls.map(function (h) { return "[" + (h.color || "") + "] " + (h.text || h.quote || "") + (h.label ? " — " + h.label : ""); }).join("\n");
    b7Download("barforge-highlights.txt", text || "No highlights saved yet — select text in any Resources or brief and pick a color.", "text/plain;charset=utf-8");
  };
  function bf7RenderResources() {
    var ctx = b7RsCtx();
    var html = b7Head("EVERYTHING STUDIO · RESOURCES 121–135", "Resource Studio",
      "Read Resources with the voice following along sentence by sentence, watch the video version, get the summary and key points, check your understanding, take margin notes, and search, filter, sort, export, print, or share any chapter.");
    /* 130–132 search / filter / sort */
    var allCh = [];
    b7Subjects().forEach(function (s) { s.chapters.forEach(function (ch, idx) { allCh.push({ sid: s.id, idx: idx, sname: s.name, ch: ch }); }); });
    var results = allCh.filter(function (x) {
      if (B7RS.subjFilter !== "all" && x.sid !== B7RS.subjFilter) return false;
      if (!B7RS.q) return false;
      var r = x.ch.resources || {};
      var hay = (x.ch.title + " " + (B7RS.partFilter === "all" ? [r.plainEnglish, r.rulesExceptions, r.landmarkCases, r.workedApplications].join(" ") : (r[B7RS.partFilter] || ""))).toLowerCase();
      return hay.indexOf(B7RS.q.toLowerCase()) >= 0;
    });
    results.sort(function (a, b) { if (B7RS.sort === "title") return a.ch.title.localeCompare(b.ch.title); if (B7RS.sort === "length") { var la = JSON.stringify(a.ch.resources || {}).length, lb = JSON.stringify(b.ch.resources || {}).length; return lb - la; } return a.sname.localeCompare(b.sname) || a.ch.num - b.ch.num; });
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Search all Resources</div>' +
      '<div class="bf2-quiz-form" style="margin-top:10px;"><label>Search text<input value="' + b7Esc(B7RS.q) + '" onchange="B7RS.q=this.value; var m=document.getElementById(\'main-center-container\'); if(m) m.innerHTML=bf7RenderResourcesPub();" placeholder="e.g. supplemental jurisdiction" style="font:inherit; padding:8px 10px; border:1px solid var(--border-color); border-radius:8px; background:var(--bg-card); color:var(--text-primary); text-transform:none; letter-spacing:0;"></label>' +
      '<label>Filter — subject<select onchange="B7RS.subjFilter=this.value; var m=document.getElementById(\'main-center-container\'); if(m) m.innerHTML=bf7RenderResourcesPub();"><option value="all">All subjects</option>' + b7Subjects().map(function (s) { return '<option value="' + s.id + '"' + (B7RS.subjFilter === s.id ? " selected" : "") + ">" + b7Esc(s.name) + "</option>"; }).join("") + "</select></label>" +
      '<label>Filter — part<select onchange="B7RS.partFilter=this.value; var m=document.getElementById(\'main-center-container\'); if(m) m.innerHTML=bf7RenderResourcesPub();"><option value="all">All four parts</option>' + B7RS_PARTS.map(function (p) { return '<option value="' + p[0] + '"' + (B7RS.partFilter === p[0] ? " selected" : "") + ">" + p[1] + "</option>"; }).join("") + "</select></label>" +
      '<label>Sort results<select onchange="B7RS.sort=this.value; var m=document.getElementById(\'main-center-container\'); if(m) m.innerHTML=bf7RenderResourcesPub();">' + [["chapter", "By subject & chapter"], ["title", "By title"], ["length", "By length (longest first)"]].map(function (o) { return '<option value="' + o[0] + '"' + (B7RS.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label></div>" +
      (B7RS.q ? (results.length ? results.slice(0, 15).map(function (x) { return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + b7Esc(x.sname) + " · Ch. " + x.ch.num + "</strong> — " + b7Esc(x.ch.title) + '</span><button class="btn btn-sm" onclick="bf7RsPick(\'' + x.sid + ":" + x.idx + '\')">Read</button></div>'; }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:8px;">No chapter\'s Resources match that search under these filters.</p>') : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Type a term and press Enter — every chapter\'s four Resources parts are searched.</p>') + "</div>";
    if (!ctx) return html + '<div class="card" style="padding:16px;">Pick a lecture below to begin.</div>';
    var r = ctx.ch.resources || {};
    var sents = b7Sentences(r[B7RS.part]);
    var margins = b7Get("bf7-margin", {});
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">' +
      '<select class="bf4-select" onchange="bf7RsPick(this.value)">' + allCh.map(function (x) { return '<option value="' + x.sid + ":" + x.idx + '"' + (ctx.key === x.sid + ":" + x.idx ? " selected" : "") + ">" + b7Esc(x.sname) + " · Ch. " + x.ch.num + " — " + b7Esc(x.ch.title) + "</option>"; }).join("") + "</select>" +
      B7RS_PARTS.map(function (p) { return '<button class="btn btn-sm' + (B7RS.part === p[0] ? " btn-primary" : "") + '" onclick="bf7RsPart(\'' + p[0] + '\')">' + p[1] + "</button>"; }).join("") + "</div>" +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">' +
      '<button class="btn btn-sm btn-primary" onclick="bf7ReadAloud()">▶ Read aloud — follow along</button><button class="btn btn-sm" onclick="bf7StopRead()">Stop</button>' +
      '<button class="btn btn-sm" onclick="bf7RsCheck()">Comprehension check</button>' +
      '<button class="btn btn-sm" onclick="bf7RsMakeCards()">Make flashcards from this</button>' +
      '<button class="btn btn-sm" onclick="bf7RsExport(\'file\')">Export</button><button class="btn btn-sm" onclick="bf7RsExport(\'print\')">Print</button><button class="btn btn-sm" onclick="bf7RsExport(\'share\')">Share</button>' +
      '<button class="btn btn-sm" onclick="bf7RsHlExport()">Export my highlights</button></div>' +
      '<span id="bf7-rs-note" style="font-size:12.5px; color:var(--text-muted);"></span>' +
      '<div id="bf7-rs-check" style="margin-top:6px;"></div></div>';
    /* 123 summary + 124 key points */
    var plainSents = b7Sentences(r.plainEnglish);
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Summary</div><p style="font-size:13.5px; line-height:1.65; margin-top:5px;">' + b7Esc(plainSents.slice(0, 2).join(" ")) + '</p><p style="font-size:13px; line-height:1.6; margin-top:6px; color:var(--text-secondary);">' + b7Esc(ctx.ch.examNote || "") + "</p></div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Key points</div><ul style="margin:6px 0 0 18px; font-size:13.5px; line-height:1.7;">' + String(r.rulesExceptions || "").split("\n").map(function (x) { return x.replace(/^•\s*/, "").trim(); }).filter(Boolean).slice(0, 6).map(function (x) { return "<li>" + b7Esc(x.slice(0, 240)) + "</li>"; }).join("") + "</ul></div></div>";
    /* 122 video version */
    if (ctx.ch.videoId) html += '<div class="media-stage"><div class="media-stage-header"><span style="font-weight:600;">Video version of these Resources</span></div><div class="video-aspect-box"><iframe src="https://www.youtube.com/embed/' + ctx.ch.videoId + '?rel=0" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="encrypted-media; picture-in-picture" allowfullscreen title="Lecture video"></iframe></div></div>';
    /* 121 + 127 reading with margin notes */
    html += '<div class="card" style="padding:18px;"><div class="serif-h3">' + B7RS_PARTS.find(function (p) { return p[0] === B7RS.part; })[1] + " — " + b7Esc(ctx.ch.title) + "</div>" +
      sents.map(function (s, i) {
        var note = margins[ctx.key + "|" + B7RS.part + "|" + i] || "";
        return '<div style="margin-top:10px;"><p style="font-size:14.5px; line-height:1.75;"><span class="bf7-sent' + (B7READ.on && B7READ.i === i ? " bf7-sent-cur" : "") + '">' + b7Esc(s) + '</span></p>' +
          '<input value="' + b7Esc(note) + '" placeholder="Margin note on this sentence…" onchange="bf7RsMargin(\'' + B7RS.part + "'," + i + ', this)" style="width:100%; font:inherit; font-size:12.5px; padding:5px 9px; border:1px dashed var(--border-color); border-radius:6px; background:var(--bg-canvas); color:var(--text-secondary);"></div>';
      }).join("") + "</div>";
    /* 129 reading history */
    var hist = b7Get("bf7-read-history", []);
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Your Resources reading history</div>' +
      (hist.length ? hist.slice(0, 12).map(function (h) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + b7Esc(h.label) + '</span><span style="font-size:12.5px; color:var(--text-muted);">' + b7FmtDate(h.ts) + "</span></div>"; }).join("") : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">Chapters you open in this studio collect here.</p>') + "</div>";
    return html;
  }
  window.bf7RenderResourcesPub = bf7RenderResources;
  window.B7RS = B7RS;

  /* ==========================================================================
     EXAM DAY HQ — 136–150
     Exam: NY NextGen UBE, July 25–26, 2028 (the countdown target used
     across BarForge). Times below are a planning template — the page says
     to confirm the official BOLE schedule, because BOLE sets the real one.
     ========================================================================== */
  var B7_EXAM_TS = new Date("2028-07-25T09:00:00-04:00").getTime();
  window.bf7PackToggle = function (i) { var all = b7Get("bf7-pack", {}); all[i] = !all[i]; b7Set("bf7-pack", all); var m = b7Main(); if (m) m.innerHTML = bf7RenderExamDay(); b7ExamTimer(); };
  window.bf7TravelSave = function () {
    var d = document.getElementById("bf7-tv-dist"), mode = document.getElementById("bf7-tv-mode"), buf = document.getElementById("bf7-tv-buffer");
    if (!d) return;
    b7Set("bf7-travel", { dist: parseFloat(d.value) || 0, mode: mode ? mode.value : "transit", buffer: parseInt(buf.value, 10) || 30 });
    var m = b7Main(); if (m) m.innerHTML = bf7RenderExamDay(); b7ExamTimer();
  };
  window.bf7SeatSave = function () {
    var c = document.getElementById("bf7-seat-center"), s = document.getElementById("bf7-seat-seat");
    b7Set("bf7-seat", { center: c ? c.value.trim() : "", seat: s ? s.value.trim() : "" });
    var m = b7Main(); if (m) m.innerHTML = bf7RenderExamDay(); b7ExamTimer();
  };
  window.bf7ArrivalIcs = function () {
    var travel = b7TravelMins();
    var start = new Date("2028-07-25T09:00:00-04:00");
    var arrive = new Date(start.getTime() - 45 * 60000);
    var leave = new Date(arrive.getTime() - travel * 60000);
    function stamp(d) { return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"; }
    var ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:bf7-arrival@barforge\r\nDTSTART:" + stamp(leave) + "\r\nDTEND:" + stamp(arrive) + "\r\nSUMMARY:Leave for the bar exam — arrive 45 min early\r\nDESCRIPTION:Travel " + travel + " min. Doors and check-in per BOLE instructions.\r\nBEGIN:VALARM\r\nTRIGGER:-PT30M\r\nACTION:DISPLAY\r\nDESCRIPTION:Leave now for the bar exam\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR";
    b7Download("barforge-exam-arrival.ics", ics, "text/calendar;charset=utf-8");
  };
  function b7TravelMins() {
    var t = b7Get("bf7-travel", { dist: 6, mode: "transit", buffer: 30 });
    var mph = { drive: 22, rideshare: 20, transit: 12, walk: 3 }[t.mode] || 12;
    return Math.round(t.dist / mph * 60) + (t.buffer || 0);
  }
  window.bf7Weather = function () {
    var cityEl = document.getElementById("bf7-wx-city"), out = document.getElementById("bf7-wx-out");
    if (!out) return;
    var city = cityEl && cityEl.value.trim() ? cityEl.value.trim() : "New York";
    out.innerHTML = "<em>Looking up " + b7Esc(city) + "…</em>";
    fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1")
      .then(function (r) { return r.json(); })
      .then(function (g) {
        var place = g && g.results && g.results[0];
        if (!place) { out.innerHTML = "That city was not found — try the test-center city name on its own."; return null; }
        return fetch("https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude + "&longitude=" + place.longitude + "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&current=temperature_2m,weather_code&timezone=auto&forecast_days=7").then(function (r) { return r.json(); }).then(function (w) { return { place: place, w: w }; });
      })
      .then(function (res) {
        if (!res) return;
        var w = res.w, cur = w.current || {}, daily = w.daily || {};
        var lines = (daily.time || []).map(function (d, i) { return d + ": high " + Math.round(daily.temperature_2m_max[i]) + "°C / low " + Math.round(daily.temperature_2m_min[i]) + "°C · rain chance " + (daily.precipitation_probability_max[i] == null ? "—" : daily.precipitation_probability_max[i] + "%"); });
        out.innerHTML = "<strong>" + b7Esc(res.place.name) + "</strong> — right now " + (cur.temperature_2m != null ? Math.round(cur.temperature_2m) + "°C" : "—") + ".<br>" + lines.map(b7Esc).join("<br>") +
          '<div style="font-size:12px; color:var(--text-muted); margin-top:5px;">Live data from Open-Meteo. Forecasts only reach about 16 days out, so the exam-day forecast for July 2028 cannot exist yet — check back in July 2028 and plan layers and rain gear from the real number then.</div>';
      })
      .catch(function () { out.innerHTML = "Weather service is unreachable from this view. Check the forecast for your test-center city in the final two weeks before the exam."; });
  };
  function b7ExamTimer() {
    clearInterval(window.__bf7ExamTimer);
    window.__bf7ExamTimer = setInterval(function () {
      var el = document.getElementById("bf7-exam-count"); if (!el) { clearInterval(window.__bf7ExamTimer); return; }
      var left = Math.max(0, B7_EXAM_TS - Date.now());
      var d = Math.floor(left / 86400000), h = Math.floor(left % 86400000 / 3600000), mi = Math.floor(left % 3600000 / 60000), s = Math.floor(left % 60000 / 1000);
      el.textContent = d + " days · " + h + " h · " + mi + " min · " + s + " s";
    }, 1000);
  }
  function bf7RenderExamDay() {
    var pack = b7Get("bf7-pack", {});
    var packItems = ["Government-issued photo ID (the one BOLE has on file)", "BOLE admission ticket (printed, both days)", "Clear zip-top bag for permitted items", "Analog wristwatch (no smart features) if you want your own time check", "Earplugs (foam, no wires) if your center allows them", "Lunch plan: food bought ahead or a card for a nearby spot", "Transit card / rideshare app ready, with the route saved", "Layers: a sweater — test rooms run cold", "Water bottle for outside the room (centers restrict in-room items)"];
    var travel = b7Get("bf7-travel", { dist: 6, mode: "transit", buffer: 30 });
    var seat = b7Get("bf7-seat", {});
    var travelMins = b7TravelMins();
    var leaveBy = new Date(B7_EXAM_TS - (45 + travelMins) * 60000);
    var html = b7Head("EVERYTHING STUDIO · EXAM DAY 136–150", "Exam Day HQ",
      "Everything for July 25–26, 2028 in one place: the schedule, the rules, what to pack and what never to bring, when to leave, and how to take care of sleep, food, water, and nerves.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px; text-align:center;"><div class="eyebrow">COUNTDOWN TO DAY 1 · JULY 25, 2028</div><div id="bf7-exam-count" style="font-family:var(--font-serif); font-size:26px; font-weight:700; margin-top:4px;">—</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Your arrival plan: leave by <strong>' + leaveBy.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + '</strong> to arrive 45 minutes early (' + travelMins + ' min of travel + buffer). <button class="btn btn-sm" onclick="bf7ArrivalIcs()">Add leave-by reminder (.ics)</button></p></div>';
    /* 136 schedule + 142 rules */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Exam day schedule — planning template</div>' +
      [["7:30", "Wake, breakfast, final bag check (no new studying)"], ["Leave-by", "Your computed time above — earlier beats exactly-on-time"], ["8:15", "Arrive at the test center; check in, find your seat, settle"], ["9:00–12:30", "Morning session (Day 1: written components; Day 2: multiple-choice sessions per the NextGen format)"], ["12:30–1:30", "Lunch break — leave the room, eat, do not autopsy the morning"], ["1:30–5:00", "Afternoon session"], ["Evening", "Light dinner, lay out Day 2 materials, no full review — rest is the work"]]
      .map(function (r) { return '<div class="bf-task-row"><span style="font-size:13.5px;"><strong>' + r[0] + '</strong></span><span style="font-size:13px; text-align:right;">' + r[1] + "</span></div>"; }).join("") +
      '<p style="font-size:12px; color:var(--text-muted); margin-top:8px;">Confirm the official session times, reporting time, and your assigned center on the <a href="https://www.nybarexam.org" target="_blank" rel="noopener">New York BOLE site</a> — BOLE sets the real schedule and it controls over any template.</p></div>' +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Rules for the day</div><ul style="margin:8px 0 0 18px; font-size:13.5px; line-height:1.8;">' +
      ["Arrive at the reporting time on your admission ticket — latecomers may not be admitted once instructions begin", "ID is checked at the door and can be re-checked at any break", "Nothing electronic in the exam room: phones stay off and stored where BOLE directs — a phone that buzzes can end your exam", "Only items on BOLE's permitted list cross the door; everything else stays in the storage area", "You may not leave the floor during a session except as the proctors allow, and the clock does not stop", "No talking, no gestures, no looking at another candidate's work — irregularities are reported to character & fitness", "If something goes wrong (illness, noise, a broken seat), tell a proctor immediately and note the time — contemporaneous reports are the ones that count"].map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      '<div class="serif-h3" style="margin-top:14px;">Your seating</div>' +
      '<p style="font-size:13px; line-height:1.6; margin-top:4px;">BOLE assigns centers and seats; you learn your seat at check-in — there is nothing to book in advance. Save yours here the moment you know it:</p>' +
      '<div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;"><input id="bf7-seat-center" value="' + b7Esc(seat.center || "") + '" placeholder="Test center" style="font:inherit; font-size:13px; padding:7px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary); flex:1;"><input id="bf7-seat-seat" value="' + b7Esc(seat.seat || "") + '" placeholder="Seat / section" style="font:inherit; font-size:13px; padding:7px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary); flex:1;"><button class="btn btn-sm" onclick="bf7SeatSave()">Save</button></div></div></div>';
    /* 138 packing + 139 prohibited */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Packing list</div>' +
      packItems.map(function (p, i) { return '<div class="bf-task-row"><span style="font-size:13.5px;">' + (pack[i] ? "☑ " : "☐ ") + b7Esc(p) + '</span><button class="btn btn-sm" onclick="bf7PackToggle(' + i + ')">' + (pack[i] ? "Unpack" : "Packed") + "</button></div>"; }).join("") + "</div>" +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Prohibited — never bring these in</div><ul style="margin:8px 0 0 18px; font-size:13.5px; line-height:1.8;">' +
      ["Cell phones, smartwatches, fitness trackers, earbuds — anything that transmits", "Notes, outlines, books, or scratch paper of your own (the center supplies what is allowed)", "Digital watches and timers", "Bags, backpacks, and coats inside the exam room (storage area only)", "Food and drinks inside the exam room, beyond what BOLE expressly permits", "Hats and hoods (religious and medical exceptions are arranged with BOLE in advance)", "Weapons of any kind"].map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">BOLE publishes the controlling permitted/prohibited list for each administration — check it the week before; it changes.</p></div></div>';
    /* 150 travel + 149 weather */
    html += '<div class="bf-two-col"><div class="card" style="padding:16px;"><div class="serif-h3">Travel time to the test center</div>' +
      '<div class="bf2-quiz-form" style="margin-top:10px;"><label>Distance (miles)<input id="bf7-tv-dist" type="number" min="0" step="0.5" value="' + travel.dist + '"></label>' +
      '<label>How you travel<select id="bf7-tv-mode">' + [["transit", "Public transit (door-to-door pace)"], ["drive", "Drive yourself"], ["rideshare", "Rideshare / taxi"], ["walk", "Walk"]].map(function (o) { return '<option value="' + o[0] + '"' + (travel.mode === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + '</select></label>' +
      '<label>Safety buffer (minutes)<input id="bf7-tv-buffer" type="number" min="0" step="5" value="' + travel.buffer + '"></label></div>' +
      '<button class="btn btn-sm btn-primary" style="margin-top:10px;" onclick="bf7TravelSave()">Save travel plan</button>' +
      '<p style="font-size:13.5px; line-height:1.65; margin-top:10px;">Estimated travel: <strong>' + travelMins + ' minutes</strong> including your buffer. On exam morning, check the live transit/traffic picture and leave earlier if the line is disrupted — the estimate is a floor, not a promise. Do a rehearsal run to the center on a weekday morning at the same hour in the weeks before.</p></div>' +
      '<div class="card" style="padding:16px;"><div class="serif-h3">Exam day weather</div>' +
      '<div style="display:flex; gap:6px; margin-top:8px;"><input id="bf7-wx-city" value="' + b7Esc(seat.center || "New York") + '" style="font:inherit; font-size:13px; padding:7px 9px; border:1px solid var(--border-color); border-radius:6px; background:var(--bg-card); color:var(--text-primary); flex:1;"><button class="btn btn-sm" onclick="bf7Weather()">Check the outlook</button></div>' +
      '<div id="bf7-wx-out" style="font-size:13.5px; line-height:1.7; margin-top:10px;">Enter your test-center city for the current 7-day outlook. The July 2028 exam-day forecast itself does not exist yet — forecasts reach about 16 days — so plan layers for a cold room and check the real number in exam week.</div></div></div>';
    /* 137, 143–147 tips */
    var tipCards = [
      ["Exam day tips", ["Do a full rehearsal: same wake time, same route, same breakfast, one week out", "Lay out everything the night before — the morning should run on rails", "Answer every question; an unanswered item is a guaranteed zero, a reasoned guess is not", "If a session goes badly, it is still one session — the exam is long and everyone has a bad stretch", "Use breaks to reset, not to compare answers"]],
      ["Stress management", ["Box breathing between sessions: in 4, hold 4, out 4, hold 4 — three rounds", "Name the feeling, then shrink the task: “just the next question”", "A racing heart is fuel, not a verdict — reframe arousal as readiness", "If panic spikes, put the pen down, unclench your jaw, drop your shoulders, and take one slow breath before the next item"]],
      ["Sleep before the exam", ["Protect the two nights before, not just the night before — sleep debt is cumulative", "Keep your normal wake time in the final week; do not flip your schedule", "Screens off an hour before bed; if you cannot sleep after 20 minutes, get up and read something dull until drowsy", "No all-night review the night before: the marginal rule learned costs more than the alertness lost"]],
      ["Food — what to eat", ["Breakfast you have eaten before: protein, slow carbs, nothing experimental", "Lunch light and familiar — heavy meals pull blood and focus in the afternoon session", "Caffeine at your normal dose and normal time; exam day is not the day to double it", "Pack the lunch the night before so the break is for eating, not queuing"]],
      ["Hydration", ["Start the day hydrated; sip steadily rather than flooding at the door", "Go easy during sessions — bathroom trips cost clock time", "Rehydrate at lunch, especially in late-July heat", "If your center allows a bottle outside the room, stage it with your lunch"]],
      ["Last-minute review", ["The last 48 hours are for your own weak-area lists, rule cards, and mistakes — not new subjects", "Re-read your wrong-answer journal; those are the cheapest points available", "Stop studying by early evening the night before; a calm brain outperforms a crammed one", "One page only on exam morning: your personal trap list. Nothing else."]]
    ];
    html += '<div class="three-col-grid">' + tipCards.map(function (c) { return '<div class="card" style="padding:15px; margin-bottom:0;"><div class="serif-h3" style="font-size:16px;">' + c[0] + '</div><ul style="margin:8px 0 0 18px; font-size:13px; line-height:1.75;">' + c[1].map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>"; }).join("") + "</div>";
    return html;
  }

  /* ==========================================================================
     NAVIGATION + RENDER WIRING
     ========================================================================== */
  var BF7_VIEWS = { player7: 1, questions7: 1, briefs7: 1, cards7: 1, essays7: 1, progress7: 1, prefs7: 1, together7: 1, resources7: 1, examday7: 1 };
  window.BF7_VIEWS = BF7_VIEWS;
  window.bfGo7 = function (view) {
    B7R = null; bf7StopRead();
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  function bf7RenderView(view) {
    if (view === "player7") return bf7RenderPlayer();
    if (view === "questions7") return bf7RenderQuestions();
    if (view === "briefs7") return bf7RenderBriefs();
    if (view === "cards7") return bf7RenderCards();
    if (view === "essays7") return bf7RenderEssays();
    if (view === "progress7") return bf7RenderProgress();
    if (view === "prefs7") return bf7RenderPrefs();
    if (view === "together7") return bf7RenderTogether();
    if (view === "resources7") return bf7RenderResources();
    if (view === "examday7") return bf7RenderExamDay();
    return "";
  }
  function bf7UpdateNav() {
    Object.keys(BF7_VIEWS).forEach(function (v) {
      var el = document.getElementById("desk7-" + v);
      if (el) el.classList.toggle("active", STATE.deskView === v);
    });
  }
  var __b7OrigRenderAll = renderAll;
  renderAll = function () {
    __b7OrigRenderAll();
    if (BF7_VIEWS[STATE.deskView]) {
      var main = b7Main();
      if (main) main.innerHTML = bf7RenderView(STATE.deskView);
      if (STATE.deskView === "player7") b7YtInit();
      if (STATE.deskView === "examday7") b7ExamTimer();
      if (STATE.deskView === "resources7") b7RsRecord();
    }
    bf7UpdateNav();
  };
  function bf7Init() {
    b7ApplyPrefs();
    try { if ("speechSynthesis" in window) speechSynthesis.getVoices(); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bf7Init);
  else bf7Init();
  /* Duel score hook: when a duel run is submitted, remember the score. */
  var __b7OrigSubmit = window.bf7QSubmit;
  window.bf7QSubmit = function () {
    var wasDuel = B7R && B7R.duel;
    __b7OrigSubmit();
    if (wasDuel && B7R && B7R.results) b7Set("bf7-duel-mine", B7R.results.filter(function (x) { return x.correct; }).length);
  };
})();

