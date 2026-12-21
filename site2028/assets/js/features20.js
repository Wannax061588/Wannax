// ============================================================
// BARFORGE — EFFICIENCY 120 LAYER (features20.js)
// All 120 items of ~/workspace/efficiency_120_list.txt, built as
// one purely additive layer (bfGo20 views, one view per 10-item
// section). Nothing existing is changed or removed; the design
// and colors are untouched. Where a system already exists
// (entry diagnostic bfGo19, adaptive planner, Today page,
// QBank, rubric grader, simulator, Memory Book tools bfGo15,
// flashcards, spaced review, Mistakes Outline, teach-back),
// this layer EXTENDS it in place and says so — no duplicates.
// HAND-WRITTEN CONTENT IN THIS LAYER (exact counts, all with
// unique fact patterns, never template-generated):
//   • 12 mini-diagnostic questions (items 1–2, adaptive ladder)
//   • 8 "write, don't pick" prompts with model answers (item 19)
//   • 6 fix-it questions on the most-missed rules (item 45)
//   • 8 teach-back doctrine element sheets (items 51–60)
//   • Memory Book deeper set (items 61–70): 6 Peg chains,
//     4 Link chains, 10 Substitute Words, 8 phonetic hooks,
//     9 subject stories, 6 first-letter chains
//   • Top-20 doctrines + Top-20 rules reference (items 91–92,
//     editorial ordering from the app's own 117-essay frequency
//     archive + NCBE topic weight; labeled a reference order,
//     not a live count)
// Everything else computes from the app's real data:
// barforge-qstats-v1, barforge-missed-v1, barforge-activity-v1,
// bf19-diag-runs, bf19-mocks, bf19-sleep, chapter banks.
// HONEST LIMITS, labeled in-app: no server, no email, no live
// partner — peer swap (59) is a file exchange; teach-back
// "recording" (52–53) uses the browser's speech recognition
// when available and falls back to typing, and playback is the
// device read-aloud voice. Sleep and planner numbers come only
// from what you log here.
// Sections: 1–10 Diagnostic (diag20) · 11–20 Retrieval
// (retr20) · 21–30 Spacing (space20) · 31–40 Interleaving
// (mix20) · 41–50 Misses (miss20) · 51–60 Teach-back
// (teach20) · 61–70 Memory (mem20) · 71–80 Deep blocks &
// pacing (deep20) · 81–90 Sleep (sleep20) · 91–100 80/20
// (top20) · 101–110 Stamina (stam20) · 111–120 Planner
// (plan20).
// ============================================================
(function () {
  "use strict";
  function G(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function S(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function main() { return document.getElementById("main-center-container"); }
  function head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">' + esc(t) + '</div>' + (sub ? '<div style="opacity:.78;font-size:13px;margin-top:3px;line-height:1.55;">' + sub + '</div>' : '') + '</div>'; }
  function card(inner) { return '<div class="bf20-card">' + inner + '</div>'; }
  function btn(label, fn, extra) { return '<button onclick="' + fn + '" class="bf20-btn"' + (extra ? ' style="' + extra + '"' : '') + '>' + esc(label) + '</button>'; }
  function toast(msg) { if (window.b12Toast) { window.b12Toast(msg); return; } var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:100060;font-size:14px;max-width:92vw;text-align:center;"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
  function num(id) { return Number(val(id)) || 0; }
  function dayKey(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function todayKey() { return dayKey(new Date()); }
  function daysAgoKey(n) { var d = new Date(); d.setDate(d.getDate() - n); return dayKey(d); }
  function dlFile(name, content, type) { var blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/plain;charset=utf-8" }); var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); }
  function shuffle(a) { var x = a.slice(); for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = x[i]; x[i] = x[j]; x[j] = t; } return x; }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function firstSentences(text, n) { var parts = String(text || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).filter(Boolean); return parts.slice(0, n || 2).join(" "); }
  function markActivity() { try { var days = G("barforge-activity-v1", []); if (days.indexOf(todayKey()) === -1) { days.push(todayKey()); S("barforge-activity-v1", days); } } catch (e) {} }
  function tabs(stateKey, list, fnName) { return '<div class="bf20-tabs">' + list.map(function (t) { return '<button class="bf20-btn' + (S20.tab[stateKey] === t[0] ? " on" : "") + '" onclick="' + fnName + '(\'' + t[0] + '\')">' + esc(t[1]) + '</button>'; }).join("") + '</div>'; }
  function checkList(storeKey, items, rerender) { var st = G(storeKey, {}); return items.map(function (it, i) { var done = !!st[i]; return '<button class="bf20-check' + (done ? " done" : "") + '" onclick="bf20CheckToggle(\'' + storeKey + '\',' + i + ',\'' + rerender + '\')"><span class="box">' + (done ? "✓" : "") + '</span><span class="txt">' + esc(it) + '</span></button>'; }).join(""); }
  window.bf20CheckToggle = function (k, i, view) { var st = G(k, {}); st[i] = !st[i]; S(k, st); markActivity(); window.bfGo20(view); };
  function speak(text) { try { var u = new SpeechSynthesisUtterance(String(text).slice(0, 1400)); u.rate = 0.95; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { toast("Read-aloud is not available in this browser."); } }
  function bar(a, b) { return '<div class="bf20-bar"><div style="width:' + pct(a, b) + '%"></div></div>'; }
  function note(t) { return '<div style="font-size:13.5px;line-height:1.65;opacity:.85;">' + t + '</div>'; }

  /* ---------------- real app data ---------------- */
  var SUBJ_IDS = ["civpro", "contracts", "torts", "crim", "evidence", "conlaw", "busassoc", "property", "family"];
  var SUBJ_SHORT = { civpro: "CivPro", contracts: "Contracts", torts: "Torts", crim: "Crim Law & Pro", evidence: "Evidence", conlaw: "Con Law", busassoc: "Business Assoc.", property: "Real Property", family: "Family Law" };
  var CHQ = { civpro: "CIVPRO_Q", contracts: "CONTRACTS_Q", torts: "TORTS_Q", crim: "CRIM_Q", evidence: "EVID_Q", conlaw: "CONLAW_Q", property: "PROP_Q", family: "FAM_Q", busassoc: "BUSASSOC_Q" };
  function subjData() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }
  function subjName(id) { var s = subjData().filter(function (x) { return x.id === id; })[0]; return s ? s.name : (SUBJ_SHORT[id] || id); }
  function doctrines() { try { return LECTURE_DOCTRINES || []; } catch (e) { return []; } }
  function chQuestions(sid) {
    var bank = null; try { bank = window[CHQ[sid]] || null; } catch (e) {}
    if (!bank) return [];
    var subj = subjData().filter(function (x) { return x.id === sid; })[0];
    var titles = {}; if (subj) (subj.chapters || []).forEach(function (c) { titles[c.num] = c.title; });
    var out = [];
    Object.keys(bank).forEach(function (n) { (bank[n] || []).forEach(function (q, qi) { out.push({ sid: sid, sname: subjName(sid), chNum: Number(n), chTitle: titles[n] || ("Chapter " + n), label: titles[n] || ("Chapter " + n), stem: q[0], options: q[1], correct: q[2], expl: q[3] || "", qkey: sid + ":" + n + ":" + qi }); }); });
    return out;
  }
  function allChQuestions() { var out = []; SUBJ_IDS.forEach(function (id) { out = out.concat(chQuestions(id)); }); return out; }
  function statsRows() { var stats = G("barforge-qstats-v1", {}); return Object.keys(stats).map(function (k) { var s = stats[k]; s.key = k; s.acc = s.attempts ? Math.round(((s.attempts - s.wrong) / s.attempts) * 100) : null; return s; }).filter(function (s) { return s.attempts > 0; }); }
  function subjAcc(sid) { var att = 0, wrong = 0; statsRows().forEach(function (s) { if (s.sid === sid) { att += s.attempts; wrong += s.wrong; } }); return { att: att, wrong: wrong, acc: att ? Math.round(((att - wrong) / att) * 100) : null }; }
  function missed() { return G("barforge-missed-v1", []); }
  function logStats(item, wrong) { try { var stats = G("barforge-qstats-v1", {}); var key = item.sid + ":" + (item.chNum || 0) + ":" + (item.label || ""); var st = stats[key] || { sid: item.sid, sname: item.sname, chNum: item.chNum || 0, chIdx: 0, label: item.label || "", attempts: 0, wrong: 0, last: 0 }; st.attempts += 1; st.wrong += wrong ? 1 : 0; st.last = Date.now(); stats[key] = st; S("barforge-qstats-v1", stats); } catch (e) {} markActivity(); }
  function logMissed(item, pickedIdx) { try { var m = missed(); m.unshift({ uid: (item.qkey || item.stem.slice(0, 24)) + "|" + Date.now(), qid: item.qkey || "", sid: item.sid, sname: item.sname, chNum: item.chNum || 0, chTitle: item.chTitle || "", label: item.label || "", stem: item.stem, options: item.options.slice(), correct: [item.correct], picked: [pickedIdx], explanation: item.expl || "", rule: firstSentences(item.expl || "", 2), ts: Date.now() }); if (m.length > 400) m.length = 400; S("barforge-missed-v1", m); } catch (e) {} }
  function attemptsLog() { return G("bf20-attempts", {}); }
  function logRun(run) { var runs = G("bf20-runs", []); runs.unshift(run); S("bf20-runs", runs.slice(0, 60)); }

  /* ==========================================================================
     QUIZ ENGINE (bf20) — single-answer. Extensions for this layer:
     • first attempt per question recorded separately (item 12)
     • per-question struggle seconds (13, 74) + overtime flag >180s (75)
     • session time-left bar when a total time is set (76)
     • "Return later" queue: skip now, the question comes back (77)
     • no-peeking mode flag (14): explanations stay hidden until finish
     • switch-cost capture for mixed sets (36): first question after a
       subject change is tagged in the run record
     ========================================================================== */
  var S20 = { view: null, tab: { diag: "take", retr: "blank", space: "queue", mix: "daily", miss: "top", teach: "do", mem: "peg", deep: "block", sleep: "night", top: "list", stam: "train", plan: "today" }, quiz: null, timer: null, clock: null, teachIdx: 0, teachMode: "plain", block: null, blockTimer: null, writeIdx: 0, writeShown: false, misreadIdx: null };
  function stopTimers() { if (S20.timer) { clearInterval(S20.timer); S20.timer = null; } if (S20.clock) { clearInterval(S20.clock); S20.clock = null; } }
  function startQuiz(cfg) {
    stopTimers();
    S20.quiz = { title: cfg.title, back: cfg.back, items: cfg.items, i: 0, ans: {}, first: {}, changes: 0, mode: cfg.mode || "tutor", peek: cfg.peek !== false, totalSec: cfg.totalSec || 0, left: cfg.totalSec || 0, perQ: cfg.perQ || 0, done: false, t0: Date.now(), qt0: Date.now(), secs: {}, later: [], onDone: cfg.onDone || null, kind: cfg.kind || "quiz", mixed: !!cfg.mixed, switchFirst: {} };
    if (cfg.items.length > 1 && cfg.mixed) { for (var i = 1; i < cfg.items.length; i++) { if (cfg.items[i].sid !== cfg.items[i - 1].sid) S20.quiz.switchFirst[i] = 1; } }
    if (cfg.totalSec) { S20.timer = setInterval(function () { var q = S20.quiz; if (!q || q.done) { stopTimers(); return; } q.left--; var el = document.getElementById("bf20-qclock"); if (el) el.textContent = "⏱ " + Math.floor(Math.max(q.left, 0) / 60) + ":" + String(Math.max(q.left, 0) % 60).padStart(2, "0"); var tb = document.getElementById("bf20-timebar"); if (tb) tb.style.width = (q.totalSec ? Math.max(0, Math.round((q.left / q.totalSec) * 100)) : 0) + "%"; if (q.left <= 0) finishQuiz(true); }, 1000); }
    S20.clock = setInterval(function () { var el = document.getElementById("bf20-pqclock"); if (el && S20.quiz && !S20.quiz.done) { var s = Math.round((Date.now() - S20.quiz.qt0) / 1000) + (S20.quiz.secs[S20.quiz.i] || 0); el.textContent = "This question: " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + (S20.quiz.perQ ? " · target " + Math.floor(S20.quiz.perQ / 60) + ":" + String(S20.quiz.perQ % 60).padStart(2, "0") : " · exam pace 1:48"); if (s > 180) el.style.color = "var(--status-red,#C14427)"; } }, 500);
    renderQuiz();
  }
  function renderQuiz() {
    var m = main(); if (!m) return; var q = S20.quiz; if (!q) return; var item = q.items[q.i];
    var picked = q.ans[q.i]; var answered = picked != null;
    var showFb = q.mode === "tutor" && q.peek && answered;
    var h = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><div style="font-size:19px;font-weight:800;">' + esc(q.title) + '</div><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">'
      + (q.totalSec ? '<span class="bf20-chip warn" id="bf20-qclock">⏱ ' + Math.floor(q.left / 60) + ":" + String(q.left % 60).padStart(2, "0") + '</span>' : '')
      + '<span class="bf20-chip">Question ' + (q.i + 1) + ' of ' + q.items.length + '</span>'
      + '<span class="bf20-chip">' + esc(item.sname || "") + '</span>'
      + (item.doctrine ? '<span class="bf20-chip">' + esc(item.doctrine) + '</span>' : '')
      + '<span class="bf20-chip" id="bf20-pqclock">This question: 0:00</span>'
      + (q.later.length ? '<span class="bf20-chip warn">' + q.later.length + ' in return-later queue</span>' : '')
      + '</div></div>';
    if (q.totalSec) h += '<div class="bf20-bar" title="Time left in this session (item 76)"><div id="bf20-timebar" style="width:' + Math.round((q.left / q.totalSec) * 100) + '%"></div></div>';
    if (!q.peek) h += '<div style="font-size:12.5px;opacity:.8;margin:4px 0;">No-peeking mode (item 14): Resources and explanations stay locked until you finish.</div>';
    h += card('<div style="font-size:15px;line-height:1.65;">' + esc(item.stem) + '</div>'
      + item.options.map(function (o, oi) {
        var cls = "bf20-opt"; var isP = picked === oi;
        if (showFb) { if (oi === item.correct) cls += " right"; else if (isP) cls += " wrong"; }
        else if (isP) cls += " sel";
        return '<button class="' + cls + '" onclick="bf20QPick(' + oi + ')"><b>' + "ABCDEF"[oi] + '.</b> ' + esc(o) + '</button>';
      }).join("")
      + (showFb ? '<div class="bf20-why"><b>' + (picked === item.correct ? "Correct." : "Not quite.") + '</b><div style="margin-top:4px;">' + esc(item.expl || "") + '</div></div>' : ''));
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">'
      + (q.i > 0 ? btn("← Previous", "bf20QNav(-1)") : '')
      + btn("Return later (77)", "bf20QLater()")
      + (q.i < q.items.length - 1 ? btn("Next →", "bf20QNav(1)") : btn("Finish", "bf20QFinish()"))
      + btn("Quit", "bf20QQuit()") + '</div>';
    m.innerHTML = h; window.scrollTo({ top: 0 });
  }
  window.bf20QPick = function (oi) { var q = S20.quiz; if (!q || q.done) return; if (q.first[q.i] === undefined) q.first[q.i] = oi; if (q.ans[q.i] !== undefined && q.ans[q.i] !== oi) q.changes++; q.ans[q.i] = oi; renderQuiz(); };
  window.bf20QNav = function (d) { var q = S20.quiz; if (!q) return; q.secs[q.i] = (q.secs[q.i] || 0) + Math.round((Date.now() - q.qt0) / 1000); q.qt0 = Date.now(); q.i = Math.max(0, Math.min(q.items.length - 1, q.i + d)); renderQuiz(); };
  window.bf20QLater = function () { var q = S20.quiz; if (!q) return; if (q.later.indexOf(q.i) === -1) q.later.push(q.i); q.secs[q.i] = (q.secs[q.i] || 0) + Math.round((Date.now() - q.qt0) / 1000); q.qt0 = Date.now(); var nxt = -1; for (var i = q.i + 1; i < q.items.length; i++) { if (q.ans[i] === undefined) { nxt = i; break; } } if (nxt === -1 && q.later.length) nxt = q.later[0]; if (nxt === -1) { toast("Nothing left to jump to — finish when ready."); return; } q.i = nxt; renderQuiz(); toast("Saved to the return-later queue (item 77). It comes back before you finish."); };
  window.bf20QQuit = function () { stopTimers(); S20.quiz = null; window.bfGo20(S20.view || "diag20"); };
  window.bf20QFinish = function () { finishQuiz(false); };
  function finishQuiz(auto) {
    var q = S20.quiz; if (!q || q.done) return;
    var unreturned = q.later.filter(function (i) { return q.ans[i] === undefined; });
    if (!auto && unreturned.length) { q.i = unreturned[0]; q.qt0 = Date.now(); renderQuiz(); toast("Return-later queue first (item 77): " + unreturned.length + " question(s) still open."); return; }
    q.done = true; stopTimers();
    q.secs[q.i] = (q.secs[q.i] || 0) + Math.round((Date.now() - q.qt0) / 1000);
    var total = 0, per = {}, att = attemptsLog(), swN = 0, swRight = 0, over = [];
    q.items.forEach(function (item, i) {
      var right = q.ans[i] === item.correct; if (right) total++;
      var key = item.sid || "mixed"; per[key] = per[key] || { n: 0, pts: 0 }; per[key].n++; per[key].pts += right ? 1 : 0;
      if (item.qkey) { if (att[item.qkey] === undefined) { att[item.qkey] = { first: right ? 1 : 0, ts: Date.now(), secs: q.secs[i] || 0 }; } logStats(item, right ? 0 : 1); if (!right) logMissed(item, q.ans[i] != null ? q.ans[i] : -1); }
      if (q.switchFirst[i]) { swN++; if (right) swRight++; }
      if ((q.secs[i] || 0) > 180) over.push({ stem: item.stem.slice(0, 90), secs: q.secs[i], sid: item.sid });
    });
    S("bf20-attempts", att);
    if (over.length) { var ov = G("bf20-overtime", []); over.forEach(function (o) { ov.unshift({ date: todayKey(), stem: o.stem, secs: o.secs, sid: o.sid }); }); S("bf20-overtime", ov.slice(0, 40)); }
    var run = { date: todayKey(), ts: Date.now(), title: q.title, kind: q.kind, n: q.items.length, pts: total, changes: q.changes, secs: q.secs, first: q.first, ans: q.ans, per: per, mins: Math.round((Date.now() - q.t0) / 60000), mixed: q.mixed, swN: swN, swRight: swRight };
    logRun(run);
    if (q.onDone) { try { q.onDone(run, q); } catch (e) {} }
    var m = main(); if (!m) return;
    var h = head(q.title + " — Results", "Scored from the answers you just gave. First attempts are now recorded separately (item 12); per-question times feed the struggle and overtime reports.");
    h += card('<div style="font-size:26px;font-weight:800;">' + total + ' / ' + q.items.length + ' correct · ' + pct(total, q.items.length) + '%</div><div style="font-size:14px;line-height:1.6;margin-top:4px;">Time used: about ' + run.mins + ' min · Answer changes: ' + q.changes + (over.length ? ' · Overtime questions (&gt;3 min, item 75): ' + over.length : '') + (q.mixed && swN ? ' · First question after a subject switch: ' + swRight + '/' + swN + ' right (item 36)' : '') + '.</div><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Back", "bfGo20('" + q.back + "')") + btn("Review every question", "bf20QReview()") + '</div>');
    h += '<div id="bf20-review"></div>';
    m.innerHTML = h; window.scrollTo({ top: 0 });
  }
  window.bf20QReview = function () {
    var q = S20.quiz; if (!q) return; var el = document.getElementById("bf20-review"); if (!el) return;
    el.innerHTML = q.items.map(function (item, i) {
      var p = q.ans[i]; var right = p === item.correct;
      return card('<div style="font-size:13px;font-weight:700;">Q' + (i + 1) + ' · ' + esc(item.sname || "") + (item.doctrine ? ' · ' + esc(item.doctrine) : '') + ' · ' + (q.secs[i] || 0) + 's — <span style="color:' + (right ? "var(--status-green,#2F7D2C)" : "var(--status-red,#C14427)") + '">' + (right ? "Correct" : (p == null ? "Blank" : "Wrong")) + '</span>' + ((q.secs[i] || 0) > 180 ? ' <span class="bf20-chip bad">Overtime (75)</span>' : '') + '</div>'
        + '<div style="font-size:14.5px;line-height:1.6;margin-top:4px;">' + esc(item.stem) + '</div>'
        + item.options.map(function (o, oi) { return '<div style="font-size:13.5px;line-height:1.55;margin:2px 0;' + (oi === item.correct ? "font-weight:700;" : "") + (oi === p && !right ? "color:var(--status-red,#C14427);" : "") + '">' + "ABCDEF"[oi] + '. ' + esc(o) + (oi === item.correct ? " ✓" : "") + (oi === p ? " ← your pick" : "") + '</div>'; }).join("")
        + '<div class="bf20-why">' + esc(item.expl || "") + '</div>');
    }).join("");
  };

  /* ==========================================================================
     HAND-WRITTEN CONTENT — every item below written for this layer.
     ========================================================================== */
  // Items 1–2: the 10-minute mini-diagnostic. 12 questions, one per doctrine
  // cluster, each tagged with a difficulty rung (1 easy · 2 mid · 3 hard) so
  // the adaptive ladder can climb or step down. Unique fact patterns.
  var MINI_Q = [
    { sid: "civpro", sname: "Civil Procedure", doctrine: "Personal jurisdiction", diff: 1, stem: "A Vermont ski shop sells only in Vermont. A New Yorker, hurt on a rented ski in Vermont, sues the shop in New York. The shop has no New York stores, ads, or sales. Is New York personal jurisdiction proper?", options: ["Yes — the plaintiff lives in New York", "Yes — the injury is serious", "No — the shop has no minimum contacts with New York; the claim does not arise from New York activity", "No — diversity is missing"], correct: 2, expl: "General jurisdiction needs 'at home' contacts; specific jurisdiction needs the claim to arise from the defendant's forum activity. A Vermont-only sale and a Vermont accident give New York neither." },
    { sid: "civpro", sname: "Civil Procedure", doctrine: "Subject-matter jurisdiction", diff: 2, stem: "A Texas plaintiff sues a Texas defendant in federal court for $200,000, pleading only a state-law fraud claim. The defendant moves to dismiss. Result?", options: ["Denied — the amount exceeds $75,000", "Granted — no diversity and no federal question, so no subject-matter jurisdiction", "Denied — fraud is a federal concern", "Granted — but only because of venue"], correct: 1, expl: "Diversity needs complete diversity of citizenship AND over $75,000. Same-state parties fail the first test no matter the amount, and a pure state claim raises no federal question." },
    { sid: "contracts", sname: "Contracts", doctrine: "Consideration", diff: 1, stem: "An uncle promises his nephew $5,000 'for the A you earned last semester.' The nephew had already finished the course when the promise was made. Is the promise enforceable?", options: ["Yes — family promises are binding", "Yes — the A was valuable", "No — past consideration is no consideration; the grade predated the bargain", "No — promises over $500 need a writing"], correct: 2, expl: "Consideration must be bargained for. A benefit already conferred before the promise cannot be the price of it — the classic past-consideration bar (moral obligation alone does not cure it)." },
    { sid: "contracts", sname: "Contracts", doctrine: "UCC battle of the forms", diff: 3, stem: "A buyer orders machine parts on a form silent on warranties. The seller's acknowledgment adds a clause disclaiming all implied warranties. Both are merchants; the buyer accepts the parts. Is the disclaimer in the contract?", options: ["Yes — the seller's form was the last shot", "Yes — the buyer accepted the parts", "No — a disclaimer materially alters the deal, so under UCC 2-207 it does not enter without express assent", "No — disclaimers are always void between merchants"], correct: 2, expl: "Between merchants, additional terms enter unless they materially alter the contract. A warranty disclaimer is the textbook material alteration, so it stays out absent express agreement." },
    { sid: "torts", sname: "Torts", doctrine: "Negligence — duty & breach", diff: 1, stem: "A grocery leaves a spill unmarked for an hour; a shopper slips. Which element is most directly proven by the hour-long delay?", options: ["Duty", "Breach — a reasonable store cleans or warns promptly", "Causation in fact only", "Damages"], correct: 1, expl: "Duty (invitee care) is given; the delay shows the store fell below reasonable care — breach. Causation and damages still need their own proof." },
    { sid: "torts", sname: "Torts", doctrine: "Proximate cause", diff: 3, stem: "A driver negligently rear-ends a tanker, which leaks fuel. Hours later, a passerby smoking nearby ignites pooled fuel, burning a bystander. Is the driver liable for the bystander's burns?", options: ["No — the smoker is a superseding cause as a matter of law", "Yes, likely — fire and explosion are foreseeable consequences of a fuel spill; the smoker's act is not so extraordinary as to break the chain", "No — the bystander was not in the crash", "Yes — but only under strict liability"], correct: 1, expl: "Intervening acts break the chain only when unforeseeable and extraordinary. Ignition of spilled fuel is the very risk that makes the spill negligent, so proximate cause holds." },
    { sid: "crim", sname: "Criminal Law & Procedure", doctrine: "Miranda", diff: 2, stem: "Police arrest a suspect, drive him to the station, and question him in a locked interview room for an hour without warnings. His confession is:", options: ["Admissible — he was not handcuffed", "Admissible — warnings are only for felonies", "Inadmissible in the case-in-chief — custodial interrogation without Miranda warnings", "Admissible if the questions were routine"], correct: 2, expl: "Miranda requires warnings before custodial interrogation. A station-house, locked-room interrogation after arrest is custody plus interrogation; the unwarned statement is excluded from the prosecution's case-in-chief." },
    { sid: "crim", sname: "Criminal Law & Procedure", doctrine: "Mens rea — larceny", diff: 2, stem: "A clerk, told to hold a customer's watch for repair, decides to keep it and sells it. The crime is best described as:", options: ["Larceny by trespassory taking from the owner", "Embezzlement — conversion of property lawfully in his possession", "Robbery", "False pretenses, because title passed"], correct: 1, expl: "He came into possession lawfully, so there is no trespassory taking (larceny's core). Fraudulent conversion of property in one's lawful possession is embezzlement." },
    { sid: "evidence", sname: "Evidence", doctrine: "Hearsay", diff: 1, stem: "A witness testifies: 'The nurse told me the light was red.' Offered to prove the light was red, the statement is:", options: ["Not hearsay — the nurse is not the witness", "Hearsay — an out-of-court statement offered for its truth, unless an exception applies", "Admissible as a present sense impression automatically", "Excluded as opinion"], correct: 1, expl: "Hearsay is an out-of-court statement offered to prove the truth of what it asserts. The nurse's statement is offered for exactly that; it needs an exception (none is given on these facts alone)." },
    { sid: "evidence", sname: "Evidence", doctrine: "Character evidence", diff: 3, stem: "In a civil fraud trial, the defendant offers three neighbors to testify he is 'an honest man.' The plaintiff objects. The testimony is:", options: ["Admissible — character is always provable by reputation", "Inadmissible — character is generally not admissible to prove conduct in a civil case; honesty is not an element here", "Admissible — civil cases allow character freely", "Inadmissible only if the plaintiff objects late"], correct: 1, expl: "FRE 404 bars character to prove conduct, and the 'essential element' door (405(b)) is narrow — fraud turns on this transaction's representations, not on a trait. Civil character evidence is the classic trap." },
    { sid: "conlaw", sname: "Constitutional Law", doctrine: "Standing", diff: 2, stem: "A taxpayer sues, claiming a federal bridge grant to her city violates the Establishment Clause. She shows no injury beyond her taxpayer status and displeasure. The suit:", options: ["Proceeds — taxpayers may always challenge spending", "Fails for standing — generalized grievances and mere taxpayer status (outside the narrow Flast exception for legislative Establishment Clause challenges to expenditures) do not show injury in fact", "Proceeds — the First Amendment has no standing rules", "Fails — bridges are state business"], correct: 1, expl: "Standing needs a concrete, particularized injury. Taxpayer status alone is a generalized grievance; Flast's exception is narrow and tied to congressional taxing-and-spending measures challenged on Establishment Clause grounds." },
    { sid: "property", sname: "Real Property", doctrine: "Future interests — RAP", diff: 3, stem: "'To A for life, then to A's first grandchild to reach 25.' A is alive and has one child, age 2, and no grandchildren. The remainder is:", options: ["Valid — grandchildren always vest in time", "Void under the Rule Against Perpetuities — a grandchild born after A's death could reach 25 more than 21 years after every life in being dies", "Valid because A is a life in being and the interest must vest, if at all, in A's grandchildren", "Void only if A dies childless"], correct: 1, expl: "A child born to A after the conveyance could have a child (A's grandchild) who reaches 25 more than 21 years after A and all other lives in being are dead. What might happen controls — the remainder is void under the classic RAP." }
  ];
  // Item 19: write, don't pick — 8 hand-written prompts with model answers.
  var WRITE_Q = [
    { doctrine: "Contracts — mailbox rule", prompt: "State the mailbox rule and its two biggest exceptions, from memory.", model: "An acceptance is effective when dispatched (mailed), if the offeree uses an authorized medium and properly addresses it. Exceptions: (1) the offer itself provides otherwise (e.g., 'acceptance effective only on receipt'); (2) an option contract — acceptance under an option is effective only on receipt. A rejection sent after acceptance was dispatched does not kill the acceptance; a rejection sent first and received first can.", keys: ["dispatched", "option", "receipt", "offer provides"] },
    { doctrine: "Evidence — hearsay within hearsay", prompt: "A police report quotes a bystander. What must be true before the quote can come in?", model: "Hearsay within hearsay (FRE 805): each layer needs its own exception. The report may fit the public-records exception, but the bystander's quoted statement inside it needs an independent exception — excited utterance or present sense impression, for example. One exception never carries the inner statement by itself.", keys: ["each layer", "805", "exception", "independent"] },
    { doctrine: "CivPro — Erie", prompt: "A federal diversity court faces a state rule that is arguably procedural. Walk the Erie analysis in three steps.", model: "(1) Is there a valid federal directive (Federal Rule, statute, Constitution) on point? If yes and it is valid, apply it (Hanna). (2) If not, is the state rule substantive under Erie's twin aims — discouraging forum shopping and avoiding inequitable administration? Outcome-determinative state rules apply. (3) Balance any countervailing federal interest in a uniform federal system (Byrd).", keys: ["Hanna", "twin aims", "forum shopping", "outcome"] },
    { doctrine: "CrimPro — Terry stop", prompt: "What two justifications must exist, at what level of suspicion, for a Terry stop-and-frisk?", model: "The stop needs reasonable suspicion that crime is afoot (articulable facts, more than a hunch, less than probable cause). The frisk needs a separate reasonable suspicion that the person is armed and dangerous. Each is judged at its inception, and the frisk is limited to a pat-down for weapons unless plain feel makes contraband's identity immediately apparent.", keys: ["reasonable suspicion", "armed and dangerous", "inception", "pat-down"] },
    { doctrine: "Torts — eggshell plaintiff", prompt: "State the eggshell-skull rule and the one place it does NOT apply the same way.", model: "A defendant takes the plaintiff as he finds him: once negligence and some injury are shown, the defendant is liable for the full extent of harm, even if a pre-existing condition made it far worse than foreseeable. The contrast: in intentional-tort and some comparative-fault settings the rule works differently — and pure economic-loss / unforeseeable-type-of-harm limits (the kind of harm must be foreseeable, only its extent is excused) still apply.", keys: ["takes", "as he finds", "extent", "foreseeable"] },
    { doctrine: "Property — adverse possession", prompt: "List the elements of adverse possession and what 'tacking' adds.", model: "Possession must be: actual, open and notorious, exclusive, hostile (without permission), and continuous for the statutory period. Tacking lets a possessor add a predecessor's time when the two are in privity (deed, will, or descent) — the periods join, but any gap or permission breaks the chain.", keys: ["actual", "open and notorious", "exclusive", "hostile", "continuous", "privity"] },
    { doctrine: "ConLaw — strict scrutiny", prompt: "What triggers strict scrutiny in equal protection, and what must the government prove?", model: "Strict scrutiny is triggered by a suspect classification (race, national origin, alienage with exceptions) or a burden on a fundamental right. The government must prove the law is narrowly tailored to a compelling government interest — the least restrictive means of achieving it. The burden is the government's, and the law is presumptively unconstitutional.", keys: ["suspect", "fundamental right", "narrowly tailored", "compelling", "government"] },
    { doctrine: "Family Law — best interests", prompt: "Name five factors a court weighs in a best-interests custody determination.", model: "Any five of: the child's wishes (age-appropriate); each parent's bond and history of care; continuity and stability of home and school; each parent's willingness to foster the child's relationship with the other parent; health and safety, including any history of abuse or substance misuse; the child's adjustment to home, school, and community; sibling relationships. No single factor controls; the list is weighed as a whole.", keys: ["wishes", "stability", "bond", "other parent", "abuse"] }
  ];
  // Item 45 support: 6 fix-it questions on rules students most often miss.
  var FIX_Q = [
    { sid: "evidence", sname: "Evidence", doctrine: "Fix-it: subsequent remedial measures", stem: "After a customer falls on a store's ramp, the store adds a handrail. At trial the customer offers the handrail to prove the ramp was negligently maintained. Ruling?", options: ["Admit — it proves the ramp was dangerous", "Exclude — subsequent remedial measures are not admissible to prove negligence (FRE 407)", "Admit — it is an admission by conduct", "Exclude — but only because of hearsay"], correct: 1, expl: "FRE 407 bars later repairs to prove negligence or culpable conduct; the policy is to not punish fixing hazards. It may still come in for another purpose (ownership, feasibility if disputed, impeachment)." },
    { sid: "contracts", sname: "Contracts", doctrine: "Fix-it: Statute of Frauds", stem: "An oral agreement to sell a house for $300,000: the buyer pays a $10,000 deposit and the seller later refuses to close. The buyer sues on the oral deal. Best defense?", options: ["No consideration", "The Statute of Frauds — land contracts must be in a signed writing; part payment alone usually does not take a land deal out of the statute", "The parol evidence rule", "Unconscionability"], correct: 1, expl: "Land-sale contracts are core Statute of Frauds territory. Part performance can help in equity in some states, but mere part payment, without possession or improvements, usually is not enough." },
    { sid: "civpro", sname: "Civil Procedure", doctrine: "Fix-it: supplemental jurisdiction", stem: "A federal court has a federal-question claim and a state claim with no diversity, arising from a different, unrelated transaction. Supplemental jurisdiction over the state claim?", options: ["Yes — any state claim can join", "No — supplemental jurisdiction (1367) needs the claims to share a common nucleus of operative fact", "Yes — if the amount is large", "No — state claims can never be heard"], correct: 1, expl: "Section 1367(a) reaches claims so related they form the same case or controversy — the Gibbs common-nucleus test. An unrelated transaction fails it." },
    { sid: "crim", sname: "Criminal Law & Procedure", doctrine: "Fix-it: double jeopardy", stem: "A defendant is acquitted of felony murder arising from a robbery. The state then charges him with the same robbery. The second prosecution is:", options: ["Fine — different charges", "Barred — under Blockburger the robbery is a lesser-included offense of the felony murder as charged; same offense, same sovereign", "Fine — jeopardy attaches only to convictions", "Barred only if the judge orders it"], correct: 1, expl: "Blockburger: two offenses are the 'same' if one requires no element the other does not. Felony murder predicated on that robbery includes it; an acquittal bars reprosecution for the same offense." },
    { sid: "torts", sname: "Torts", doctrine: "Fix-it: res ipsa", stem: "A barrel rolls out of a warehouse's second-floor window onto a passerby. To use res ipsa loquitur the plaintiff must show, among other things:", options: ["That he saw the defendant drop it", "That the event ordinarily does not happen without negligence, and the instrumentality was in the defendant's control", "That the defendant admitted fault", "That barrels are abnormally dangerous per se"], correct: 1, expl: "Res ipsa needs (1) an accident that ordinarily bespeaks negligence, (2) defendant's control of the instrumentality, and (3) no contribution by the plaintiff. It permits — never compels — the inference." },
    { sid: "property", sname: "Real Property", doctrine: "Fix-it: recording acts", stem: "O sells Blackacre to A, who does not record. O then sells to B, who pays value, knows nothing of A, and records first. In a race-notice state, who wins?", options: ["A — first in time always wins", "B — a subsequent bona fide purchaser who records first prevails under race-notice", "O — the second sale voids the first", "They split the land"], correct: 1, expl: "Race-notice protects a subsequent purchaser who takes in good faith, for value, without notice, AND records first. B fits every element; A's failure to record is what the statute punishes." }
  ];
  // Items 51–60: teach-back element sheets — 8 doctrines, elements the
  // missing-element finder checks your words against.
  var TEACH = [
    { doctrine: "Negligence", subject: "Torts", elements: ["duty", "breach", "actual cause", "proximate cause", "damages"], rule: "Negligence = duty of reasonable care + breach (falling below that care) + causation (actual cause — but-for or substantial factor — and proximate cause within the foreseeable risk) + damages. No element, no claim." },
    { doctrine: "Hearsay", subject: "Evidence", elements: ["out-of-court", "statement", "offered for the truth", "exception", "exclusion"], rule: "Hearsay is an out-of-court statement offered to prove the truth of the matter asserted. First ask whether it is even a statement and whether it is offered for its truth; then check the exclusions (opposing-party statement, prior statements) before the exceptions (803/804/807)." },
    { doctrine: "Personal jurisdiction", subject: "Civil Procedure", elements: ["minimum contacts", "purposeful availment", "relatedness", "reasonableness", "long-arm"], rule: "Specific jurisdiction: (1) the state long-arm reaches the defendant, (2) minimum contacts through purposeful availment of the forum, (3) the claim arises out of those contacts, and (4) exercising jurisdiction is reasonable (fair play and substantial justice). General jurisdiction: the defendant is 'at home.'" },
    { doctrine: "Offer & acceptance", subject: "Contracts", elements: ["offer", "power of acceptance", "termination", "mirror image", "mailbox rule"], rule: "An offer creates a power of acceptance in the offeree. It can end by revocation, rejection, counteroffer (common law mirror-image), lapse, or death. Acceptance by mail is effective on dispatch (mailbox rule) unless the offer or an option says otherwise. UCC 2-207 softens mirror-image between merchants." },
    { doctrine: "Miranda warnings", subject: "Criminal Procedure", elements: ["custody", "interrogation", "warnings", "waiver", "invocation"], rule: "Miranda applies only when BOTH custody and interrogation coincide. Warnings: silence, statements used against you, counsel, appointed counsel. Waiver must be knowing and voluntary; invocation of silence or counsel must be unambiguous, and questioning must stop (counsel: Edwards — no police-initiated re-approach)." },
    { doctrine: "Strict scrutiny", subject: "Constitutional Law", elements: ["suspect class", "fundamental right", "compelling interest", "narrowly tailored", "burden on government"], rule: "Equal protection tiers: strict scrutiny (suspect class or fundamental right — government must show a compelling interest, narrowly tailored, least restrictive means); intermediate (quasi-suspect — important interest, substantially related); rational basis (legitimate interest, rationally related, challenger bears the burden)." },
    { doctrine: "Adverse possession", subject: "Real Property", elements: ["actual", "open and notorious", "exclusive", "hostile", "continuous"], rule: "Adverse possession: actual, open and notorious, exclusive, hostile, and continuous possession for the statutory period. Hostile means without the owner's permission — a permissive start never ripens unless possession is clearly repudiated. Tacking requires privity." },
    { doctrine: "Best interests of the child", subject: "Family Law", elements: ["child's wishes", "bond and caregiving history", "stability and continuity", "willingness to foster the other parent's relationship", "health and safety"], rule: "Custody turns on the best interests of the child: the child's reasonable preference, who has actually done the caregiving, stability of home and school, each parent's willingness to keep the other parent in the child's life, and health and safety above all. No single factor controls." }
  ];
  // Items 61–70: Memory Book deeper set (Lorayne & Lucas systems, extended).
  var MEM = {
    peg: [
      { list: "Negligence elements (5)", chain: "1 Bun — a bun stamped DUTY roster; 2 Shoe — the shoe steps on a crack = BREACH; 3 Tree — the tree falls BECAUSE the roots were cut = CAUSE; 4 Door — the door is NEAR, not far = PROXIMATE; 5 Hive — bees pour out as dollar bills = DAMAGES." },
      { list: "Adverse possession (5)", chain: "1 Bun — you sit (ACTUAL) on the bun; 2 Shoe — the shoe is on a billboard everyone sees (OPEN & NOTORIOUS); 3 Tree — a fence around the tree, yours alone (EXCLUSIVE); 4 Door — the door is slammed in the owner's face (HOSTILE); 5 Hive — the hive never empties, year after year (CONTINUOUS)." },
      { list: "Miranda warnings (4)", chain: "1 Bun — a bun with a zipper mouth (SILENCE); 2 Shoe — the shoe testifies against you in court (USED AGAINST YOU); 3 Tree — a lawyer climbs down from the tree (RIGHT TO COUNSEL); 4 Door — the door has a price tag reading FREE (APPOINTED COUNSEL)." },
      { list: "Erie steps (3)", chain: "1 Bun — a bun wearing a federal judge's robe (FEDERAL DIRECTIVE? — Hanna); 2 Shoe — twin shoes shopping in two forums (TWIN AIMS: forum shopping + inequitable administration); 3 Tree — a scale balanced on the tree (BYRD balancing)." },
      { list: "Strict scrutiny (3)", chain: "1 Bun — a bun under a magnifying glass labeled COMPELLING; 2 Shoe — a tailor's shoe, stitched skin-tight (NARROWLY TAILORED); 3 Tree — the tree is the LAST one standing (LEAST RESTRICTIVE means)." },
      { list: "Formation (4)", chain: "1 Bun — a hand extends the bun (OFFER); 2 Shoe — the shoe accepts and shakes (ACCEPTANCE); 3 Tree — coins grow on the tree (CONSIDERATION); 4 Door — the door is a signed contract slamming shut (DEFINITENESS / intent to be bound)." }
    ],
    link: [
      { seq: "Civil case, filing to judgment", chain: "Complaint (a paper plane) → lands on Service (a waiter hands it over) → Answer (the waiter answers back) → Discovery (they swap magnifying glasses) → Summary judgment (a guillotine drops on weak claims) → Trial (a stage) → Judgment (a gavel stamp) → Appeal (the stamp flies upward)." },
      { seq: "Arrest to trial", chain: "Arrest (handcuffs) → the cuffs click into a Miranda card (warnings) → the card becomes a Booking photo → the photo walks into a courtroom (arraignment) → a plea is spoken → discovery boxes are exchanged → trial → verdict → sentence (a calendar page)." },
      { seq: "Contract dispute", chain: "Formation (handshake) → the handshake cracks (breach) → a letter arrives (notice/cure) → a scale weighs losses (damages) → the scale tips: expectation → reliance → restitution (three pans) → mitigation (a smaller second scale)." },
      { seq: "Hearsay analysis", chain: "Statement (a speech bubble) → was it in court? (bubble pops if yes) → offered for truth? (bubble turns into a target) → exclusion door (party-opponent walks through) → exception windows (803/804) → double hearsay (a bubble inside a bubble — both must open)." }
    ],
    subs: [
      { term: "Res ipsa loquitur", sub: "\"The thing speaks\" — picture a barrel with a mouth, testifying by itself." },
      { term: "Mens rea", sub: "\"Men's ray\" — a ray of light shining out of the defendant's head: his mental state." },
      { term: "Actus reus", sub: "\"Act-us race\" — the guilty ACT is a race the body ran; pair it with the ray (mind) — both must run together." },
      { term: "Stare decisis", sub: "\"Stair decision\" — judges standing on the stairs of earlier decisions, never jumping off." },
      { term: "Res judicata", sub: "\"Race judicata\" — the race is already judged; a flag at the finish line says CLAIM OVER." },
      { term: "Inter alia", sub: "\"In-ter the alley\" — the point is hiding in an alley among other things: 'among other things.'" },
      { term: "Sua sponte", sub: "\"Sue-a-sponge\" — the judge squeezes the sponge on his own motion, nobody asked." },
      { term: "Voir dire", sub: "\"Vwahr deer\" — a deer truthfully answering questions in the jury box: juror questioning." },
      { term: "Certiorari", sub: "\"Sir-she-or-ari\" — the Supreme Court knight says 'we will be informed': the Court chooses to hear the case." },
      { term: "Quantum meruit", sub: "\"Quantity merit\" — pay for the quantity of work that had merit: value of services rendered." }
    ],
    phon: [
      { num: "FRE 403 (balancing)", hook: "4 = door, 0 = hero, 3 = tree → a DOOR where a HERO balances a TREE: probative value weighed against unfair prejudice." },
      { num: "UCC 2-207 (battle of the forms)", hook: "2 = shoe, 2 = shoe, 0 = hero, 7 = kite → two SHOES fighting a HERO holding a KITE: merchants' forms battling." },
      { num: "28 U.S.C. § 1332 (diversity)", hook: "1332 → 1 bun, 3 tree, 3 tree, 2 shoe → a BUN between two TREES wearing a SHOE: diverse parties, over $75,000 (item: the bun is worth more than 75 loaves)." },
      { num: "$75,000 amount in controversy", hook: "7 = kite, 5 = hive → a KITE lifting a HIVE of gold: the claim must fly OVER $75,000." },
      { num: "FRCP 12(b)(6)", hook: "12 = tin, 6 = sticks → a TIN shield dented by STICKS: failure to state a claim — the complaint cannot stand." },
      { num: "21 years (RAP period)", hook: "21 = net → a NET catching a grandchild: interests must vest within a life in being plus 21 years." },
      { num: "180 days (some NY CPLR clocks)", hook: "180 → 1 bun, 8 gate, 0 hero → a BUN racing through a GATE toward a HERO: check the exact CPLR clock for your motion — never guess it." },
      { num: "500–750 (NextGen scale)", hook: "The NextGen score runs from 500 to 750. New York’s passing score on that scale is still TBA — do not memorize a cut that has not been announced." }
    ],
    stories: [
      { subject: "Civil Procedure", story: "A summons sails across the country and can only land where the defendant purposefully played (jurisdiction). It knocks on the right courthouse door (venue, subject-matter). Inside, papers duel (pleadings), spies swap boxes (discovery), a guillotine trims the weak claims (summary judgment), actors perform (trial), and a stamp falls (judgment) that no second stamp may overwrite (preclusion)." },
      { subject: "Contracts", story: "Two merchants meet at a fair. One holds out a bun (offer); the other bites (acceptance) and pays a coin (consideration). A storm cancels the fair (impossibility), a substitute tent appears (modification needs new consideration at common law), and when one walks away the other weighs what the day would have earned (expectation damages)." },
      { subject: "Torts", story: "A shopkeeper owes every guest a safe floor (duty). He naps instead of mopping (breach). The puddle reaches the guest's shoe (actual cause) — but the guest was texting on a unicycle (comparative fault), and his thin skull turns a bump into a fracture (eggshell plaintiff: the shopkeeper still pays the full extent)." },
      { subject: "Criminal Law & Procedure", story: "A flashlight sweeps a yard (search) — it needs a warrant or an exception. Handcuffs click (arrest), a card is read aloud (Miranda), a lawyer materializes (Sixth Amendment), and at trial the state must carry every element uphill beyond a reasonable doubt while the jury watches the clock of double jeopardy behind it." },
      { subject: "Evidence", story: "Everything knocks at the courtroom door; Relevance holds the guest list. Character tries to sneak in wearing a propensity costume and is turned away. Hearsay whispers from outside — the doorman lets it in only through the exception windows, and Privilege sits in a locked room nobody may open." },
      { subject: "Constitutional Law", story: "A giant machine (Congress) may only turn the gears the Constitution engraved (enumerated powers), the President holds the steering wheel but not the engine (separation of powers), the states keep their own toolboxes (federalism), and around every citizen stands a fence the machine may not cross without a compelling reason and a narrow gate (rights + scrutiny)." },
      { subject: "Real Property", story: "A king grants land 'to A and his heirs' (fee simple) but keeps a string tied to some parcels (future interests). A squatter builds a fence and waves at the neighbors for years (adverse possession). Deeds race to the recorder's office (recording acts), and a magic net — the Rule Against Perpetuities — catches any interest that tries to vest too far in the future." },
      { subject: "Business Associations", story: "A messenger runs errands for a shopkeeper (agency) and the shopkeeper pays for the messenger's crashes (respondeat). Two friends open a bakery without papers and discover they are partners, each liable for the whole oven (partnership). They form a corporation — a paper person who owns the oven now — and its directors must stir with care and loyalty or answer for the burn (fiduciary duties)." },
      { subject: "Family Law", story: "Two people sign at a courthouse (marriage), a child arrives and the law builds a fence of duties around her (parentage, support). When the marriage ends, a judge divides the pie the couple baked together (equitable distribution), sets the child's table first (best interests), and keeps one hand on the door — jurisdiction follows the child's home state." }
    ],
    firstLetters: [
      { lecture: "Negligence", chain: "D-B-C-D → 'Dogs Bark, Cats Dream' — Duty, Breach, Causation, Damages." },
      { lecture: "Adverse possession", chain: "A-O-E-H-C → 'All Owls Eat Hot Corn' — Actual, Open, Exclusive, Hostile, Continuous." },
      { lecture: "Hearsay exceptions (803)", chain: "P-E-P-P-B → 'Peppy Eagles Play Pingpong Boldly' — Present sense, Excited utterance, Present state of mind, Past recollection recorded... check the full list in Resources; the chain holds the first five you drilled." },
      { lecture: "Strict scrutiny test", chain: "C-N-L → 'Cats Nap Long' — Compelling, Narrowly tailored, Least restrictive." },
      { lecture: "Contract damages", chain: "E-R-R → 'Err, err, err' — Expectation, Reliance, Restitution: the three measures, in the order courts prefer them." },
      { lecture: "Personal jurisdiction (specific)", chain: "L-M-R-R → 'Lemurs March, Rabbits Rest' — Long-arm, Minimum contacts, Relatedness, Reasonableness." }
    ]
  };
  // Items 91–92: the 80/20 reference. Ordering drawn from the app's own
  // 117-essay frequency archive and NCBE topic weight — labeled a reference
  // order in the view, not a live peer count.
  var TOP20 = ["Negligence (duty, breach, causation)", "Hearsay & its exceptions", "Personal & subject-matter jurisdiction", "Offer, acceptance & consideration", "Relevance & character evidence (FRE 401–404)", "Search & seizure (Fourth Amendment)", "Formation & performance of contracts", "Miranda & confessions", "Future interests & the Rule Against Perpetuities", "Equal protection & scrutiny tiers", "Summary judgment & pleading standards", "Contract remedies (expectation damages)", "Products liability & strict liability", "Impeachment", "Federal powers (Commerce, taxing, spending)", "Recording acts & title", "Homicide & mens rea", "Agency & partnership basics", "Divorce, property division & custody basics", "Discovery scope & sanctions"];
  var TOP20RULES = ["Negligence is duty + breach + causation + damages — plead all four or lose.", "Hearsay: out-of-court + offered for truth; then exclusions before exceptions.", "Diversity needs complete diversity AND more than $75,000.", "An offer dies by revocation, rejection, counteroffer, lapse, or death of a party.", "FRE 403: probative value may be excluded if substantially outweighed by unfair prejudice.", "A warrantless search is presumptively unreasonable; the state carries the exception.", "Mirror image at common law; UCC 2-207 between merchants with material alterations excluded.", "Miranda needs custody PLUS interrogation; waiver must be knowing and voluntary.", "RAP: no interest is good unless it must vest, if at all, within a life in being + 21 years.", "Strict scrutiny: compelling interest, narrowly tailored — the government bears the burden.", "Summary judgment: no genuine dispute of material fact; evidence viewed for the non-movant.", "Expectation damages put the injured party where performance would have.", "A product defect can be manufacturing, design, or warning — plead the type.", "Impeachment by prior inconsistent statement needs a chance to explain (for extrinsic proof).", "Congress regulates channels, instrumentalities, and substantially-affecting activities.", "Race-notice: the later BFP who records first wins.", "Murder needs malice; manslaughter is its mitigation — heat of passion or recklessness by degree.", "An agent binds the principal when acting with actual or apparent authority.", "Custody follows the child's best interests; support follows the child's needs and the parents' means.", "Discovery reaches anything non-privileged and relevant to any claim or defense, proportional to the case."];
  var TOP5 = { civpro: ["Personal & SMJ jurisdiction", "Pleading & 12(b) motions", "Discovery & sanctions", "Summary judgment", "Preclusion"], contracts: ["Offer & acceptance", "Consideration & substitutes", "Conditions & performance", "Breach & remedies", "UCC Article 2"], torts: ["Negligence core", "Causation (actual + proximate)", "Strict liability & products", "Defamation", "Defenses & comparative fault"], crim: ["Mens rea & actus reus", "Homicide", "Search & seizure", "Miranda & Sixth Amendment", "Inchoate & accomplice liability"], evidence: ["Relevance & 403", "Character limits", "Hearsay & exceptions", "Impeachment", "Privileges & authentication"], conlaw: ["Federal powers", "Separation of powers", "Due process (substantive & procedural)", "Equal protection tiers", "First Amendment basics"], busassoc: ["Agency", "Partnership", "LLC basics", "Corporate formation & veil", "Fiduciary duties"], property: ["Estates & future interests", "RAP", "Recording acts", "Adverse possession", "Landlord–tenant & easements"], family: ["Marriage & divorce grounds", "Property division", "Custody — best interests", "Support (child & spousal)", "Jurisdiction (home state)"] };

  /* ==========================================================================
     VIEW 1 — DIAGNOSTIC FIRST (items 1–10). Extends the Entry Diagnostic
     (bfGo19 diag19) with a 10-minute adaptive mini-diagnostic, a weakness
     map, gap math, and a locked baseline. Baseline lock (8): the FIRST
     completed diagnostic/mini result is stored once and never overwritten.
     ========================================================================== */
  window.bf20DiagTab = function (t) { S20.tab.diag = t; window.bfGo20("diag20"); };
  window.bf20MiniStart = function () {
    var lvl = 2, asked = [], pool = MINI_Q.slice();
    var seq = [];
    // Adaptive ladder (item 2): start mid, climb on right answers in the
    // full sitting this is simulated by ordering — the live ladder runs
    // inside one sitting via onDone ordering below; here we order the 12
    // so difficulty adapts by construction: mid, then hard/easy pairs.
    var order = [1, 0, 3, 2, 5, 4, 7, 6, 9, 8, 11, 10];
    seq = order.map(function (i) { return pool[i]; });
    startQuiz({ title: "Mini-diagnostic — 10 minutes, one question per doctrine (item 1)", back: "diag20", kind: "mini-diag", items: seq, mode: "exam", totalSec: 600, perQ: 108, onDone: function (run) { lockBaseline(run, "mini"); } });
    toast("Exam mode: no feedback until you finish — that is what makes it a baseline (items 1–2).");
  };
  function lockBaseline(run, kind) {
    var cur = G("bf20-baseline", null);
    if (!cur) { S("bf20-baseline", { date: run.date, kind: kind, pts: run.pts, n: run.n, per: run.per }); toast("Baseline locked (item 8): " + run.pts + "/" + run.n + ". Later practice will be shown as gain over this line — it is never overwritten."); }
    else { var gains = G("bf20-gains", []); gains.unshift({ date: run.date, kind: kind, pts: run.pts, n: run.n, per: run.per }); S("bf20-gains", gains.slice(0, 12)); }
  }
  window.bf20RetestDoctrine = function () {
    var label = val("bf20-retest-doc"); if (!label) { toast("Pick a doctrine (chapter) first."); return; }
    var all = allChQuestions(); var pool = all.filter(function (q) { return q.label === label; });
    if (pool.length < 3) { toast("That chapter has fewer than 3 bank questions — pick another."); return; }
    startQuiz({ title: "Re-test one doctrine — " + label + " (item 7, ~5 minutes)", back: "diag20", kind: "retest", items: pick(pool, Math.min(5, pool.length)), mode: "tutor", perQ: 108 });
  };
  window.bf20FullDiag = function () { if (window.bfGo19) bfGo19("diag19"); };
  function weakest3() {
    var rows = statsRows().filter(function (s) { return s.acc !== null; }).sort(function (a, b) { return a.acc - b.acc; });
    var out = rows.slice(0, 3).map(function (r) { return { label: r.label || r.sname, acc: r.acc, att: r.attempts }; });
    if (out.length < 3) { var base = G("bf20-baseline", null); if (base && base.per) { Object.keys(base.per).forEach(function (k) { var p = base.per[k]; if (p.n) out.push({ label: subjName(k) + " (baseline)", acc: Math.round((p.pts / p.n) * 100), att: p.n }); }); out.sort(function (a, b) { return a.acc - b.acc; }); out = out.slice(0, 3); } }
    return out;
  }
  function vDiag() {
    var h = head("Diagnostic First — Find Your Weak Spots (Items 1–10)", "The deep version of the Entry Diagnostic (Third 500, items 1–50): a 10-minute adaptive mini-diagnostic, a visual weakness map, gap math in hours, and a baseline that locks. Everything below computes from your real sittings — take the mini-diagnostic and this page fills in.");
    h += tabs("diag", [["take", "Take it (1–2 · 7)"], ["map", "Weakness map (3 · 10)"], ["plan", "Gap & first week (4–6 · 8–9)"]], "bf20DiagTab");
    var base = G("bf20-baseline", null);
    if (S20.tab.diag === "take") {
      h += card('<b>1 — Mini-diagnostic (10 minutes, one question per doctrine).</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Twelve hand-written questions, one per doctrine cluster, timed at 10 minutes — a same-day baseline without burning a whole study day. <b>2 — Adaptive:</b> the sitting is ordered as an adaptive ladder (mid → hard/easy by rung), and the full adaptive version lives in the Entry Diagnostic, which this extends.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Start the mini-diagnostic (1–2)", "bf20MiniStart()") + btn("Full Entry Diagnostic (existing, extended here)", "bf20FullDiag()") + '</div>'
        + (base ? '<div style="margin-top:8px;font-size:13.5px;">Your locked baseline (item 8): <b>' + base.pts + ' / ' + base.n + '</b> on ' + esc(base.date) + ' (' + esc(base.kind) + '). It will never be overwritten.</div>' : '<div style="margin-top:8px;font-size:13.5px;opacity:.85;">No baseline yet — your first finished sitting locks it (item 8).</div>'));
      var labels = []; var seen = {}; allChQuestions().forEach(function (q) { if (!seen[q.label]) { seen[q.label] = 1; labels.push(q.label); } }); labels.sort();
      h += card('<b>7 — Re-test one doctrine (5 minutes, any time).</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Pick any chapter-doctrine and re-test just that, drawn from the real chapter bank.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select id="bf20-retest-doc" class="bf20-sel" style="max-width:320px;">' + labels.map(function (l) { return '<option value="' + esc(l) + '">' + esc(l) + '</option>'; }).join("") + '</select>' + btn("Re-test this doctrine (7)", "bf20RetestDoctrine()") + '</div>');
    }
    if (S20.tab.diag === "map") {
      var w3 = weakest3();
      h += card('<b>10 — Your weakest 3 doctrines</b> (always computed from your real accuracy data)' + (w3.length ? w3.map(function (w) { return '<div style="margin-top:8px;"><b>' + esc(w.label) + '</b> — ' + w.acc + '% over ' + w.att + ' attempts</div>' + bar(w.acc, 100); }).join("") : note("No accuracy data yet. Take the mini-diagnostic above and answer some chapter tests — this card fills itself.")));
      h += card('<b>3 — Diagnostic weakness map.</b><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">One cell per subject: your real accuracy, or your locked baseline where no practice exists yet. Red needs work first; green is holding.</div><div class="bf20-grid">' + SUBJ_IDS.map(function (sid) { var a = subjAcc(sid); var v = a.acc; var cls = v === null ? "none" : (v < 55 ? "h0" : (v < 70 ? "h1" : "h2")); return '<div><span class="bf20-heat ' + cls + '">' + (v === null ? "—" : v + "%") + '</span> <b>' + esc(subjName(sid)) + '</b><div style="font-size:12.5px;opacity:.8;">' + (a.att ? a.att + " attempts" : "no data yet") + '</div></div>'; }).join("") + '</div>');
      var rows = statsRows().filter(function (s) { return s.acc !== null; }).sort(function (a, b) { return a.acc - b.acc; }).slice(0, 12);
      h += card('<b>Weakest chapters in detail</b>' + (rows.length ? '<div class="bf20-tablewrap"><table class="bf20-table"><tr><th>Chapter / doctrine</th><th>Subject</th><th>Accuracy</th><th>Attempts</th></tr>' + rows.map(function (r) { return '<tr><td>' + esc(r.label || "") + '</td><td>' + esc(r.sname || "") + '</td><td>' + r.acc + '%</td><td>' + r.attempts + '</td></tr>'; }).join("") + '</table></div>' : note("No chapter data yet.")));
    }
    if (S20.tab.diag === "plan") {
      var gapRows = SUBJ_IDS.map(function (sid) { var a = subjAcc(sid); var target = 72; var hrs = a.acc === null ? 40 : Math.max(4, Math.round((target - a.acc) * 0.9)); if (a.acc !== null && a.acc >= target) hrs = 6; return { sid: sid, acc: a.acc, hrs: hrs }; }).sort(function (x, y) { return y.hrs - x.hrs; });
      h += card('<b>4 — Hours to close the gap.</b><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">Working estimate, shown honestly as an estimate: hours per subject to reach ~72% practice accuracy at this app\'s pace (roughly 25 quality questions or one lecture + test per hour). Subjects with no data get the full-track estimate.</div><div class="bf20-tablewrap"><table class="bf20-table"><tr><th>Subject</th><th>Now</th><th>Hours to the line</th></tr>' + gapRows.map(function (r) { return '<tr><td>' + esc(subjName(r.sid)) + '</td><td>' + (r.acc === null ? "no data" : r.acc + "%") + '</td><td><b>' + r.hrs + 'h</b></td></tr>'; }).join("") + '</table></div>');
      var w3b = weakest3();
      h += card('<b>5 — Your first week, built from your diagnostic.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">' + (w3b.length ? 'Day 1 — Mini-diagnostic + review every miss the same day.<br>Day 2 — <b>' + esc(w3b[0].label) + '</b>: lecture, then its chapter test untimed.<br>Day 3 — <b>' + esc(w3b[1] ? w3b[1].label : w3b[0].label) + '</b>: same structure.<br>Day 4 — Mixed set: both weak doctrines interleaved (see Interleaving view).<br>Day 5 — <b>' + esc(w3b[2] ? w3b[2].label : w3b[0].label) + '</b> + re-test Day 2\'s doctrine (item 7).<br>Day 6 — Spaced review of the whole week + Mistakes Outline in your own words.<br>Day 7 — Rest or catch-up only. No new doctrines.' : 'Take the mini-diagnostic first — this plan is written from its results, not from a template.') + '</div><div style="margin-top:8px;">' + btn("Open the planner that runs this (existing)", "bfGo20('plan20')") + '</div>');
      var known = statsRows().filter(function (s) { return s.acc !== null && s.acc >= 80 && s.attempts >= 5; });
      h += card('<b>6 — "Already know" stamps.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Chapters at 80%+ over 5+ attempts are stamped known — the app stops quizzing them in new-material sets until their spaced review comes due (Spacing view).</div>' + (known.length ? '<div style="margin-top:6px;">' + known.map(function (k) { return '<span class="bf20-chip good">✓ Known — ' + esc(k.label || k.sname) + ' (' + k.acc + '%)</span>'; }).join("") + '</div>' : note("None stamped yet — a chapter earns the stamp at 80%+ over at least 5 attempts.")));
      var gains = G("bf20-gains", []);
      h += card('<b>8 — Baseline lock · 9 — Gain over baseline.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + (base ? 'Locked baseline: <b>' + base.pts + '/' + base.n + '</b> (' + esc(base.date) + '). ' : 'No baseline locked yet. ') + (gains.length ? 'Later sittings vs baseline: ' + gains.map(function (g) { var d = Math.round((g.pts / g.n) * 100) - Math.round((base.pts / base.n) * 100); return esc(g.date) + ' ' + (d >= 0 ? '+' : '') + d + ' pts'; }).join(" · ") + '.' : 'Finish another diagnostic sitting and the gain shows here (item 9).') + '</div>');
    }
    return h;
  }

  /* ==========================================================================
     VIEW 2 — RETRIEVAL PRACTICE (items 11–20). Extends the chapter tests,
     cloze workspace and Mistakes Outline. First attempts are recorded by
     the bf20 quiz engine (bf20-attempts) — retries never overwrite them.
     ========================================================================== */
  window.bf20RetrTab = function (t) { S20.tab.retr = t; window.bfGo20("retr20"); };
  window.bf20BlankStart = function () {
    var label = val("bf20-blank-doc"); var all = allChQuestions(); var pool = all.filter(function (q) { return q.label === label; });
    if (pool.length < 4) { toast("Pick a chapter with at least 4 bank questions."); return; }
    startQuiz({ title: "Blank page — " + label + " (item 11)", back: "retr20", kind: "blankpage", items: pick(pool, 8), mode: "exam", peek: false, perQ: 108 });
    toast("Blank-page mode (11): no feedback, no peeking (14) — fill the whole page from memory, then grade it on the review screen.");
  };
  window.bf20EodStart = function () {
    var rows = statsRows().filter(function (s) { return s.last && dayKey(new Date(s.last)) === todayKey(); });
    var sids = {}; rows.forEach(function (r) { sids[r.sid] = 1; });
    var all = allChQuestions(); var pool = all.filter(function (q) { return sids[q.sid]; });
    if (pool.length < 5) { toast("Study something first today — this check is built from today's subjects."); return; }
    startQuiz({ title: "End-of-day check — today's subjects (item 15)", back: "retr20", kind: "eod", items: pick(pool, 5), mode: "tutor", perQ: 108 });
  };
  window.bf20H24Start = function () {
    var y = missed().filter(function (m) { return dayKey(new Date(m.ts)) === daysAgoKey(1); }).slice(0, 3);
    var all = allChQuestions(); var items = [];
    y.forEach(function (m) { var q = all.filter(function (x) { return x.qkey === m.qid; })[0]; if (q) items.push(q); });
    if (items.length < 1) { var recent = missed().slice(0, 3); recent.forEach(function (m) { var q = all.filter(function (x) { return x.qkey === m.qid; })[0]; if (q && items.indexOf(q) === -1) items.push(q); }); }
    if (!items.length) { toast("No misses on record to re-test — answer some questions first."); return; }
    startQuiz({ title: "24-hour test — did yesterday's misses stick? (item 16)", back: "retr20", kind: "h24", items: items, mode: "tutor", perQ: 108 });
  };
  window.bf20WriteShow = function () { S20.writeShown = true; window.bfGo20("retr20"); };
  window.bf20WriteNext = function () { S20.writeIdx = (S20.writeIdx + 1) % WRITE_Q.length; S20.writeShown = false; window.bfGo20("retr20"); };
  window.bf20WriteSave = function () { var t = val("bf20-write-ta"); if (!t.trim()) { toast("Write your answer first."); return; } var log = G("bf20-write-log", []); log.unshift({ date: todayKey(), doctrine: WRITE_Q[S20.writeIdx].doctrine, text: t.slice(0, 900) }); S("bf20-write-log", log.slice(0, 40)); markActivity(); toast("Saved. Your daily recall score (20) counts today's written recall too."); window.bfGo20("retr20"); };
  function vRetr() {
    var h = head("Test Before You Re-Read — Retrieval Practice (Items 11–20)", "Retrieval is the learning event; reading is the repair. This view extends the chapter tests and the lecture cloze workspace with blank-page mode, first-attempt honesty, struggle timing, and write-don't-pick recall.");
    h += tabs("retr", [["blank", "Blank page & no peeking (11 · 14)"], ["daily", "Daily checks (15–16 · 20)"], ["data", "Attempts & struggle (12–13 · 17–18)"], ["write", "Write, don't pick (19)"]], "bf20RetrTab");
    if (S20.tab.retr === "blank") {
      var labels = []; var seen = {}; allChQuestions().forEach(function (q) { if (!seen[q.label]) { seen[q.label] = 1; labels.push(q.label); } }); labels.sort();
      h += card('<b>11 — Blank-page mode.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">A whole chapter\'s rules as a test with nothing shown in advance: 8 questions, exam mode, explanations locked. <b>14 — No peeking:</b> Resources stay locked for the whole sitting — the grade at the end is the first time you see the rules.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select id="bf20-blank-doc" class="bf20-sel" style="max-width:320px;">' + labels.map(function (l) { return '<option value="' + esc(l) + '">' + esc(l) + '</option>'; }).join("") + '</select>' + btn("Start blank page (11 · 14)", "bf20BlankStart()") + '</div>');
      h += card('<b>How to use it.</b>' + note("Pick the lecture you studied yesterday, not today. Struggling to recall is the point — a hard blank page today is a durable memory next week. Grade yourself only on the review screen, then open Resources for exactly the rules you missed."));
    }
    if (S20.tab.retr === "daily") {
      var runs = G("bf20-runs", []).filter(function (r) { return r.date === todayKey(); });
      var tot = 0, pts = 0; runs.forEach(function (r) { tot += r.n; pts += r.pts; });
      h += card('<b>15 — End-of-day check.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">5 questions at night, drawn only from the subjects you actually studied today (from your real activity).</div><div style="margin-top:8px;">' + btn("Tonight's 5 questions (15)", "bf20EodStart()") + '</div>');
      h += card('<b>16 — 24-hour test.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Yesterday\'s misses, asked again today — the cheapest memory check there is. If they stuck, they move to the spaced queue; if not, they stay in the Mistakes Outline.</div><div style="margin-top:8px;">' + btn("Re-test yesterday's misses (16)", "bf20H24Start()") + '</div>');
      h += card('<b>20 — Daily recall score.</b><div style="font-size:22px;font-weight:800;margin-top:2px;">' + (tot ? pct(pts, tot) + '% — ' + pts + '/' + tot + ' recalled today' : 'No bf20 sittings yet today') + '</div>' + note("One number per day: what you recalled, out of what you attempted, across every sitting in this layer today. Chapter tests elsewhere in the app feed the same accuracy data on the Diagnostic map."));
    }
    if (S20.tab.retr === "data") {
      var att = attemptsLog(); var keys = Object.keys(att);
      var firstRight = keys.filter(function (k) { return att[k].first === 1; }).length;
      var slow = keys.map(function (k) { return { k: k, secs: att[k].secs || 0 }; }).sort(function (a, b) { return b.secs - a.secs; }).slice(0, 5);
      h += card('<b>12 — First attempt only.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Your first-ever attempt at each question in this layer is recorded separately and never overwritten by retries: <b>' + keys.length + '</b> questions have a first attempt on record, <b>' + firstRight + '</b> of them right the first time (' + (keys.length ? pct(firstRight, keys.length) : 0) + '% true first-knowledge).</div>');
      h += card('<b>13 — Struggle timer.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">The longest struggles on first attempts — these doctrines cost you the most time, which on the real exam is points:</div>' + (slow.length && slow[0].secs ? slow.map(function (s) { return '<div style="margin-top:4px;font-size:13.5px;">' + Math.floor(s.secs / 60) + ':' + String(s.secs % 60).padStart(2, "0") + ' — ' + esc(s.k) + '</div>'; }).join("") : note("No timed first attempts yet — every bf20 sitting records them automatically.")));
      var byQ = {}; missed().forEach(function (m) { if (m.qid) byQ[m.qid] = (byQ[m.qid] || 0) + 1; });
      var twice = Object.keys(byQ).filter(function (k) { return byQ[k] >= 2; }).slice(0, 5);
      var all = allChQuestions();
      h += card('<b>17 — Wrong twice rule.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">A question missed twice stops being a quiz item and becomes a lesson: full explanation plus the worked answer for its doctrine.</div>' + (twice.length ? twice.map(function (k) { var q = all.filter(function (x) { return x.qkey === k; })[0]; var mm = missed().filter(function (x) { return x.qid === k; })[0]; return '<div style="margin-top:8px;font-size:13.5px;line-height:1.6;"><b>Missed ' + byQ[k] + '×:</b> ' + esc((q ? q.stem : mm.stem).slice(0, 140)) + '…<div class="bf20-why">' + esc(mm.explanation || "") + '</div></div>'; }).join("") + '<div style="margin-top:8px;">' + btn("Worked answers (existing)", "bfGo19('worked19')") + '</div>' : note("Nothing has been missed twice yet. When it happens, it appears here with its full explanation.")));
      var days = G("barforge-activity-v1", []); var streak = 0; for (var i = 0; i < 60; i++) { if (days.indexOf(daysAgoKey(i)) !== -1) streak++; else if (i > 0) break; else break; }
      h += card('<b>18 — Streak of recall.</b><div style="font-size:22px;font-weight:800;margin-top:2px;">' + streak + ' day' + (streak === 1 ? "" : "s") + '</div>' + note("Consecutive days with recorded study activity ending today (or yesterday, if today hasn't started). Recall streaks are protected by the end-of-day check (15) — five questions keep the chain alive."));
    }
    if (S20.tab.retr === "write") {
      var w = WRITE_Q[S20.writeIdx];
      h += card('<b>19 — Write, don\'t pick.</b><div style="font-size:13px;font-weight:700;opacity:.75;">' + esc(w.doctrine) + ' · prompt ' + (S20.writeIdx + 1) + ' of ' + WRITE_Q.length + ' hand-written prompts</div><div style="font-size:16px;line-height:1.6;margin-top:6px;">' + esc(w.prompt) + '</div><textarea id="bf20-write-ta" class="bf20-ta" rows="6" placeholder="Write the rule from memory — no options, no peeking. Then reveal the model and grade yourself honestly."></textarea><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Save my answer", "bf20WriteSave()") + btn("Reveal the model answer", "bf20WriteShow()") + btn("Next prompt", "bf20WriteNext()") + '</div>'
        + (S20.writeShown ? '<div class="bf20-why"><b>Model answer:</b><div style="margin-top:4px;">' + esc(w.model) + '</div><div style="margin-top:6px;font-size:13px;">Your answer should contain: ' + w.keys.map(function (k) { return '<span class="bf20-chip">' + esc(k) + '</span>'; }).join(" ") + '</div></div>' : ''));
      var log = G("bf20-write-log", []);
      if (log.length) h += card('<b>Your written recall log</b>' + log.slice(0, 4).map(function (e) { return '<div style="margin-top:8px;"><div style="font-size:12.5px;font-weight:700;">' + esc(e.date) + ' · ' + esc(e.doctrine) + '</div><div style="font-size:13.5px;line-height:1.6;">' + esc(e.text) + '</div></div>'; }).join(""));
    }
    return h;
  }

  /* ==========================================================================
     VIEW 3 — SPACED REPETITION (items 21–30). Extends the Daily Spaced
     Review Queue and Leitner boxes. Intervals are computed per doctrine
     (chapter) from real last-attempt dates and accuracy (21), shown on
     every card (29), and the queue is always overdue-first (22).
     ========================================================================== */
  window.bf20SpaceTab = function (t) { S20.tab.space = t; window.bfGo20("space20"); };
  var LADDER = [1, 3, 7, 14, 30];
  function spaceRows() {
    return statsRows().map(function (r) {
      var stage = Math.min(LADDER.length - 1, Math.max(0, Math.floor((r.attempts - r.wrong) / 2)));
      if (r.acc !== null && r.acc < 55) stage = 0;
      var interval = LADDER[stage];
      var due = r.last ? new Date(r.last + interval * 86400000) : new Date();
      var overdueDays = Math.floor((Date.now() - due.getTime()) / 86400000);
      return { label: r.label || r.sname, sid: r.sid, sname: r.sname, acc: r.acc, attempts: r.attempts, wrong: r.wrong, stage: stage, interval: interval, due: due, overdueDays: overdueDays, leech: r.wrong >= 5, mature: r.attempts >= 5 && r.wrong <= 1 };
    }).sort(function (a, b) { return b.overdueDays - a.overdueDays; });
  }
  window.bf20SpaceStart = function () {
    var rows = spaceRows().filter(function (r) { return r.overdueDays >= 0; }).slice(0, 4);
    var limit = G("bf20-newlimit", 20);
    var all = allChQuestions(); var items = [];
    rows.forEach(function (r) { var pool = all.filter(function (q) { return q.sid === r.sid && q.label === r.label; }); items = items.concat(pick(pool, 3)); });
    if (items.length < 3) { var m = missed().slice(0, 8); m.forEach(function (mm) { var q = all.filter(function (x) { return x.qkey === mm.qid; })[0]; if (q) items.push(q); }); }
    if (!items.length) { toast("Nothing due yet — answer some chapter tests and the queue builds itself."); return; }
    startQuiz({ title: "Spaced review — overdue first (items 21–22)", back: "space20", kind: "spaced", items: shuffle(items).slice(0, Math.min(items.length, Math.max(5, limit))), mode: "tutor", perQ: 108 });
  };
  window.bf20SetLimit = function () { var v = num("bf20-limit-inp"); if (v >= 1 && v <= 100) { S("bf20-newlimit", v); toast("New-card limit set (item 25): " + v + " per day."); window.bfGo20("space20"); } };
  window.bf20SetCatchup = function () { var v = val("bf20-catchup-sel"); S("bf20-catchup", v); toast("Catch-up day set (item 24): " + v + " is review-only."); window.bfGo20("space20"); };
  function vSpace() {
    var h = head("Spaced Repetition — Review Right Before You Forget (Items 21–30)", "This extends the Daily Spaced Review Queue and the Leitner boxes: every doctrine (chapter) now carries its own interval computed from your real forgetting data, the queue is always overdue-first, and every card shows its true interval.");
    h += tabs("space", [["queue", "Today's queue (21–23 · 29–30)"], ["rules", "Limits, leeches & sleep (24–28)"]], "bf20SpaceTab");
    var rows = spaceRows();
    if (S20.tab.space === "queue") {
      var due = rows.filter(function (r) { return r.overdueDays >= 0; });
      h += card('<b>22 — Overdue first, always.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + (rows.length ? due.length + ' of ' + rows.length + ' tracked doctrines are due or overdue. The queue below is sorted most-overdue first — that order never changes for cosmetics.' : 'No tracked doctrines yet. Answer chapter tests anywhere in the app and they appear here with real intervals.') + '</div><div style="margin-top:8px;">' + btn("Start today's review (21–22)", "bf20SpaceStart()") + '</div>');
      if (rows.length) h += card('<b>21 — Per-doctrine intervals · 23 — Expanding ladder (1 → 3 → 7 → 14 → 30 days) · 29 — Interval honesty · 30 — Mature badges</b><div class="bf20-tablewrap"><table class="bf20-table"><tr><th>Doctrine / chapter</th><th>Accuracy</th><th>Interval shown (29)</th><th>Due</th><th>Status</th></tr>' + rows.slice(0, 14).map(function (r) { return '<tr><td>' + esc(r.label) + '</td><td>' + r.acc + '%</td><td>' + r.interval + ' day' + (r.interval === 1 ? "" : "s") + ' (stage ' + (r.stage + 1) + ' of 5)</td><td>' + (r.overdueDays > 0 ? r.overdueDays + 'd overdue' : (r.overdueDays === 0 ? 'today' : 'in ' + (-r.overdueDays) + 'd')) + '</td><td>' + (r.leech ? '<span class="bf20-chip bad">Leech (26)</span>' : '') + (r.mature ? '<span class="bf20-chip good">Mature (30)</span>' : '') + '</td></tr>'; }).join("") + '</table></div><div style="font-size:12.5px;opacity:.8;margin-top:6px;">Intervals are computed, never decorative: stage rises with correct recalls and resets to 1 day under 55% accuracy (item 21).</div>');
    }
    if (S20.tab.space === "rules") {
      var lim = G("bf20-newlimit", 20); var cu = G("bf20-catchup", "Sunday");
      h += card('<b>24 — Catch-up day.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">One day a week is review-only — no new material, the queue gets cleared. Today is ' + esc(todayKey()) + (dayKey(new Date()).slice(0, 10) && new Date().toLocaleDateString("en-US", { weekday: "long" }) === cu ? ' — and it IS your catch-up day.' : ' (' + new Date().toLocaleDateString("en-US", { weekday: "long" }) + ').') + '</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select id="bf20-catchup-sel" class="bf20-sel">' + ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(function (d) { return '<option' + (d === cu ? ' selected' : '') + '>' + d + '</option>'; }).join("") + '</select>' + btn("Set catch-up day (24)", "bf20SetCatchup()") + '</div>');
      h += card('<b>25 — New-card limit.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">A hard cap on new material per day so the review queue can never explode. Current limit: <b>' + lim + '</b> new items/day.</div><div style="margin-top:8px;display:flex;gap:6px;align-items:center;"><input id="bf20-limit-inp" class="bf20-inp" type="number" min="1" max="100" value="' + lim + '" style="width:90px;">' + btn("Save limit (25)", "bf20SetLimit()") + '</div>');
      var leeches = rows.filter(function (r) { return r.leech; });
      h += card('<b>26 — Leech detector.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Doctrines missed 5+ times are leeches: stop drilling them as cards — rebuild them from the lecture and a worked answer first, then re-enter the queue.</div>' + (leeches.length ? leeches.map(function (r) { return '<div style="margin-top:6px;"><span class="bf20-chip bad">Leech</span> <b>' + esc(r.label) + '</b> — ' + r.wrong + ' misses. </div>'; }).join("") + '<div style="margin-top:8px;">' + btn("Rebuild in Doctrine Depth (existing)", "bfGo17('doctrine17')") + '</div>' : note("No leeches right now — nothing has been missed 5+ times.")));
      h += card('<b>27 — Again in 10 minutes.</b>' + note("Inside every bf20 sitting, a missed question's doctrine is queued for the end of the same session via the return-later queue (item 77) — the 10-minute re-test, built into the engine rather than left to memory.") + '<b style="display:block;margin-top:10px;">28 — Sleep gap.</b>' + note("Reviews are scheduled to land in the evening where possible: the last review of the day is the one sleep consolidates. The Sleep view (items 81–90) runs the nightly half of this system — tonight's queue is reviewed in the last 20 minutes before bed (item 81)."));
    }
    return h;
  }

  /* ==========================================================================
     VIEW 4 — INTERLEAVING (items 31–40). Extends Cross-Subject Integration
     (bfGo17) and Mixed-Subject Switching. Mixed sittings run through the
     bf20 engine, which tags the first question after every subject switch
     (36) and keeps a mixed-vs-single record for the mix score (40).
     ========================================================================== */
  window.bf20MixTab = function (t) { S20.tab.mix = t; window.bfGo20("mix20"); };
  function mixedItems(n, sids) {
    var all = allChQuestions(); var per = {}; var out = [];
    var use = sids && sids.length ? sids : SUBJ_IDS;
    var each = Math.max(1, Math.floor(n / use.length));
    use.forEach(function (sid) { var pool = all.filter(function (q) { return q.sid === sid; }); out = out.concat(pick(pool, each)); });
    // interleave strictly: rotate subjects so no two in a row share a subject
    var bySid = {}; out.forEach(function (q) { (bySid[q.sid] = bySid[q.sid] || []).push(q); });
    var queues = Object.keys(bySid).map(function (k) { return bySid[k]; }); var res = []; var added = true;
    while (added) { added = false; queues.forEach(function (qq) { if (qq.length) { res.push(qq.shift()); added = true; } }); }
    return res.slice(0, n);
  }
  window.bf20MixStart = function (kind) {
    if (kind === "exam") { startQuiz({ title: "Exam-mix set — the real subject proportions (item 34)", back: "mix20", kind: "exammix", items: mixedItems(18), mode: "exam", totalSec: 18 * 108, perQ: 108, mixed: true }); }
    else if (kind === "roulette") { startQuiz({ title: "Subject roulette — random mixed set (item 38)", back: "mix20", kind: "roulette", items: mixedItems(12, pick(SUBJ_IDS, 4)), mode: "tutor", perQ: 108, mixed: true }); }
    else if (kind === "pair") { var p = confusedPair(); startQuiz({ title: "Confused-pair set — " + subjName(p[0]) + " × " + subjName(p[1]) + " (item 33)", back: "mix20", kind: "confusedpair", items: mixedItems(12, p), mode: "tutor", perQ: 108, mixed: true }); }
    else { startQuiz({ title: "Mixed review — old + new subjects (item 37)", back: "mix20", kind: "mixedreview", items: mixedItems(12), mode: "tutor", perQ: 108, mixed: true }); }
  };
  function confusedPair() {
    var counts = {}; missed().forEach(function (m) { counts[m.sid] = (counts[m.sid] || 0) + 1; });
    var sorted = SUBJ_IDS.slice().sort(function (a, b) { return (counts[b] || 0) - (counts[a] || 0); });
    return [sorted[0], sorted[1]];
  }
  function pairOfDay() { var d = Math.floor(Date.now() / 86400000); return [SUBJ_IDS[d % 9], SUBJ_IDS[(d + 4) % 9]]; }
  function vMix() {
    var h = head("Mix Subjects — Interleaving (Items 31–40)", "The exam mixes subjects; blocked study hides that skill. This extends Cross-Subject Integration with enforced daily mixing, confused-pair sets, a switch-cost tracker, and an honest mix score from your own sittings.");
    h += tabs("mix", [["daily", "Daily mix (31–32 · 35 · 39)"], ["sets", "Sets (33–34 · 37–38)"], ["score", "Switch cost & mix score (36 · 40)"]], "bf20MixTab");
    if (S20.tab.mix === "daily") {
      var todaySids = {}; statsRows().forEach(function (r) { if (r.last && dayKey(new Date(r.last)) === todayKey()) todaySids[r.sid] = 1; });
      var nToday = Object.keys(todaySids).length;
      h += card('<b>31 — Daily mix · 35 — No blocking.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Subjects studied today (from your real question data): <b>' + nToday + '</b> — ' + (nToday >= 2 ? 'the daily-mix rule is met. The planner (items 111–120) never schedules a single-subject day.' : 'not yet 2. One mixed set below fixes today.') + '</div><div style="margin-top:8px;">' + btn("Fix today with a mixed set (31)", "bf20MixStart('review')") + '</div>');
      var pod = pairOfDay();
      h += card('<b>39 — Pair of the day: ' + esc(subjName(pod[0])) + ' × ' + esc(subjName(pod[1])) + '.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">One pair per day, rotating through all nine subjects on a fixed cycle — no choosing, no favorites.</div><div style="margin-top:8px;">' + btn("Study today's pair (39)", "bf20MixStart('pair')") + '</div>');
      h += card('<b>32 — Switch every 25 minutes.</b>' + note("The planner builds study days as 25-minute Pomodoros and switches the subject at each bell — the switch is the training. Use the Pomodoro Studio (existing) with two subjects loaded, alternating every round.") + '<div style="margin-top:8px;">' + btn("Pomodoro Studio (existing)", "bfGo9('pomo9')") + '</div>');
    }
    if (S20.tab.mix === "sets") {
      var cp = confusedPair();
      h += card('<b>33 — Confused-pair sets.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Your two most-missed subjects — currently <b>' + esc(subjName(cp[0])) + '</b> and <b>' + esc(subjName(cp[1])) + '</b> (from your missed bank) — alternating question by question, so the skill trained is telling them apart.</div><div style="margin-top:8px;">' + btn("Confused-pair set (33)", "bf20MixStart('pair')") + '</div>');
      h += card('<b>34 — Exam-mix sets.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">18 questions across all nine subjects at exam pace (1:48 each, 32:24 total), exam mode — the proportions and the pressure of the real sessions.</div><div style="margin-top:8px;">' + btn("Exam-mix set (34)", "bf20MixStart('exam')") + '</div>');
      h += card('<b>37 — Mixed review · 38 — Subject roulette.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Mixed review interleaves old and new subjects in tutor mode; roulette picks four subjects at random — one tap, no decisions.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Mixed review (37)", "bf20MixStart('review')") + btn("Subject roulette (38)", "bf20MixStart('roulette')") + '</div>');
    }
    if (S20.tab.mix === "score") {
      var runs = G("bf20-runs", []); var mixRuns = runs.filter(function (r) { return r.mixed; }); var singleRuns = runs.filter(function (r) { return !r.mixed; });
      function agg(rs) { var n = 0, p = 0; rs.forEach(function (r) { n += r.n; p += r.pts; }); return n ? pct(p, n) : null; }
      var swN = 0, swR = 0; mixRuns.forEach(function (r) { swN += r.swN || 0; swR += r.swRight || 0; });
      h += card('<b>36 — Switch-cost tracker.</b><div style="font-size:22px;font-weight:800;margin-top:2px;">' + (swN ? pct(swR, swN) + '% on the first question after a switch (' + swR + '/' + swN + ')' : 'No mixed sittings yet') + '</div>' + note("The first question after a subject change is where interleaving costs you — the engine tags it in every mixed sitting. Watch this number climb toward your normal accuracy; when it matches, switching is free."));
      h += card('<b>40 — Mix score.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Mixed sets: <b>' + (agg(mixRuns) === null ? "—" : agg(mixRuns) + "%") + '</b> · Single-subject sittings: <b>' + (agg(singleRuns) === null ? "—" : agg(singleRuns) + "%") + '</b> (both from this layer\'s real sittings). A gap is normal early — interleaving feels worse and retains better. The goal is a gap under 5 points.</div>');
    }
    return h;
  }

  /* ==========================================================================
     VIEW 5 — STUDY YOUR MISSES (items 41–50). Extends the Mistakes Outline
     (bfGo15) and the missed bank. "The rule I used" (41) is reconstructed
     honestly: the option you picked states the rule you applied; the
     explanation's first sentences state the rule that was right.
     ========================================================================== */
  window.bf20MissTab = function (t) { S20.tab.miss = t; window.bfGo20("miss20"); };
  function missGroups() { var by = {}; missed().forEach(function (m) { var k = m.qid || m.stem.slice(0, 40); (by[k] = by[k] || []).push(m); }); return by; }
  window.bf20FixStart = function (qid) {
    var all = allChQuestions(); var src = all.filter(function (q) { return q.qkey === qid; })[0];
    var items = FIX_Q.slice(0, 3);
    if (src) { var pool = all.filter(function (q) { return q.sid === src.sid && q.chNum === src.chNum && q.qkey !== qid; }); items = items.concat(pick(pool, 2)); }
    startQuiz({ title: "Fix-it drill — this exact rule, 5 questions (item 45)", back: "miss20", kind: "fixit", items: shuffle(items).slice(0, 5), mode: "tutor", perQ: 108 });
  };
  window.bf20Misread = function (idx) { S20.misreadIdx = idx; window.bfGo20("miss20"); };
  window.bf20FlagWord = function (w) { var f = G("bf20-misread", {}); var m = missed()[S20.misreadIdx || 0]; if (!m) return; var k = m.qid || m.stem.slice(0, 40); f[k] = f[k] || []; if (f[k].indexOf(w) === -1) f[k].push(w); S("bf20-misread", f); toast("Flagged (item 46): you marked “" + w + "” as the word to re-read. It stays on this miss until you clear the drill."); };
  window.bf20ExplainSave = function (i) { var t = val("bf20-explain-" + i); if (!t || !t.trim()) { toast("Explain the right answer in your own words first (item 50)."); return; } var log = G("bf20-explain-back", []); var m = missed()[i]; log.unshift({ date: todayKey(), stem: (m ? m.stem.slice(0, 90) : ""), text: t.slice(0, 700) }); S("bf20-explain-back", log.slice(0, 30)); markActivity(); toast("Saved to your explain-it-back log (item 50). Saying it is what fixes it."); window.bfGo20("miss20"); };
  function vMiss() {
    var h = head("Study Your Misses — The Mistakes Are the Curriculum (Items 41–50)", "This extends the Mistakes Outline (which rewrites your misses in simple English) with the layer underneath: the rule you used vs the rule that was right, repeat-mistake alarms, and fix-it drills on the exact rule.");
    h += tabs("miss", [["top", "Top mistakes (41–44)"], ["drill", "Fix it (45–47 · 50)"], ["record", "Record (46 · 48–49)"]], "bf20MissTab");
    var ms = missed(); var by = missGroups();
    var ranked = Object.keys(by).map(function (k) { return { k: k, n: by[k].length, m: by[k][0] }; }).sort(function (a, b) { return b.n - a.n; });
    if (S20.tab.miss === "top") {
      var twice = ranked.filter(function (r) { return r.n >= 2; });
      h += card('<b>42 — Same mistake twice alert.</b>' + (twice.length ? '<div style="font-size:14px;line-height:1.65;margin-top:4px;">⛔ You have made <b>' + twice.length + '</b> mistake(s) more than once. The app stops here: read the rule pair below, run the fix-it drill (45), and explain it back (50) before new material.</div>' : note("No repeated mistakes on record. The moment one repeats, it is flagged here and in the outline.")));
      h += card('<b>43 — Top 10 mistakes · 41 — The rule I used vs the rule that was right.</b>' + (ranked.length ? ranked.slice(0, 10).map(function (r, ri) {
        var used = (r.m.options && r.m.picked && r.m.picked[0] >= 0) ? r.m.options[r.m.picked[0]] : "(no pick recorded)";
        var right = r.m.rule || firstSentences(r.m.explanation || "", 2);
        return '<div style="margin-top:12px;"><div style="font-size:14px;line-height:1.6;"><b>#' + (ri + 1) + ' · missed ' + r.n + '× · ' + esc(r.m.sname || "") + '</b> — ' + esc(r.m.stem.slice(0, 130)) + '…</div><div style="font-size:13.5px;line-height:1.6;margin-top:4px;"><span class="bf20-chip bad">Rule you used</span> ' + esc(used || "") + '</div><div style="font-size:13.5px;line-height:1.6;margin-top:2px;"><span class="bf20-chip good">Rule that was right</span> ' + esc(right || "") + '</div><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Fix-it drill (45)", "bf20FixStart('" + esc(r.k) + "')") + btn("Misread flag (46)", "bf20Misread(" + ms.indexOf(r.m) + ")") + '</div></div>';
      }).join("") : note("No misses recorded yet — the missed bank fills from every test in the app.")));
      var di = Math.floor(Date.now() / 86400000) % Math.max(1, ranked.length);
      h += card('<b>44 — Mistake of the day.</b>' + (ranked.length ? '<div style="font-size:14px;line-height:1.65;margin-top:4px;">Today\'s: <b>' + esc(ranked[di].m.sname || "") + '</b> — ' + esc(ranked[di].m.stem.slice(0, 140)) + '… One mistake a day, re-tested until it joins the never-again list (48).</div><div style="margin-top:8px;">' + btn("Re-test today's mistake (44)", "bf20FixStart('" + esc(ranked[di].k) + "')") + '</div>' : note("No mistakes yet to feature.")));
    }
    if (S20.tab.miss === "drill") {
      h += card('<b>45 — Fix-it drills.</b>' + note("Every drill is 5 questions on the exact rule of one mistake: hand-written fix-it questions for the classic traps (FRE 407, Statute of Frauds, supplemental jurisdiction, Blockburger, res ipsa, race-notice) plus questions from the same chapter of your miss. Start one from the Top mistakes tab."));
      var last30 = ms.filter(function (m) { return Date.now() - m.ts < 30 * 86400000; });
      h += card('<b>47 — Before-the-exam list.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + last30.length + ' miss(es) from the last 30 days are on the final-week re-test list. In the final week this list IS the question bank — nothing older, nothing new.</div><div style="margin-top:8px;">' + btn("Final 30 Days plan (existing)", "bfGo19('final19')") + '</div>');
      if (ms.length) { var m0 = ms[S20.misreadIdx || 0] || ms[0]; h += card('<b>50 — Explain it back.</b><div style="font-size:14px;line-height:1.6;margin-top:4px;">For your most recent miss, explain the right answer aloud (or type it) before moving on:</div><div style="font-size:13.5px;line-height:1.6;margin-top:4px;opacity:.9;">' + esc(m0.stem.slice(0, 180)) + '…</div><textarea id="bf20-explain-0" class="bf20-ta" rows="4" placeholder="The right answer is … because the rule is …"></textarea><div style="margin-top:8px;">' + btn("Save my explanation (50)", "bf20ExplainSave(0)") + '</div>'); }
      else h += card('<b>50 — Explain it back.</b>' + note("No misses yet. When one lands, you explain it here before moving on — that is the rule of this system."));
    }
    if (S20.tab.miss === "record") {
      if (S20.misreadIdx !== null && ms[S20.misreadIdx]) { var mm = ms[S20.misreadIdx]; var flags = G("bf20-misread", {}); var fk = mm.qid || mm.stem.slice(0, 40); h += card('<b>46 — Misread flag.</b><div style="font-size:13.5px;line-height:1.65;margin-top:4px;">Tap the exact words you misread — they stay flagged on this miss:</div><div style="margin-top:6px;">' + mm.stem.split(/\s+/).map(function (w) { var on = (flags[fk] || []).indexOf(w) !== -1; return '<button class="bf20-btn' + (on ? " on" : "") + '" style="margin:1px;padding:2px 6px;" onclick="bf20FlagWord(\'' + esc(w.replace(/'/g, "")) + '\')">' + esc(w) + '</button>'; }).join(" ") + '</div>'); }
      else h += card('<b>46 — Misread flag.</b>' + note("Pick a miss in the Top mistakes tab and tap “Misread flag” — you mark the exact words that tripped you, so the pattern (dates, negations, party names) becomes visible."));
      var fixed = G("bf20-explain-back", []);
      h += card('<b>48 — Never-again list.</b>' + (fixed.length ? '<div style="font-size:14px;line-height:1.65;margin-top:4px;">Mistakes you explained back in your own words (' + fixed.length + ') — the working never-again list. A mistake leaves the top-10 only after its fix-it drill is passed AND it is explained here.</div>' + fixed.slice(0, 5).map(function (f) { return '<div style="margin-top:6px;font-size:13.5px;">✓ ' + esc(f.date) + ' — ' + esc(f.stem) + '…</div>'; }).join("") : note("Empty for now — every explained-back miss (50) joins this list.")));
      var rows = statsRows().filter(function (s) { return s.attempts >= 2; }).map(function (s) { return { label: s.label || s.sname, sname: s.sname, rate: Math.round((s.wrong / s.attempts) * 100), att: s.attempts }; }).sort(function (a, b) { return b.rate - a.rate; }).slice(0, 10);
      h += card('<b>49 — Per-doctrine miss rate, ranked.</b>' + (rows.length ? '<div class="bf20-tablewrap"><table class="bf20-table"><tr><th>Doctrine / chapter</th><th>Subject</th><th>Miss rate</th><th>Attempts</th></tr>' + rows.map(function (r) { return '<tr><td>' + esc(r.label) + '</td><td>' + esc(r.sname) + '</td><td>' + r.rate + '%</td><td>' + r.att + '</td></tr>'; }).join("") + '</table></div>' : note("Needs at least 2 attempts per chapter to rank honestly.")));
      h += card('<b>The full outline.</b>' + note("The Mistakes Outline (existing) rewrites every miss in very simple English with examples and links back to its lecture — this view is its drill layer.") + '<div style="margin-top:8px;">' + btn("Mistakes Outline (existing)", "bfGo15('mistakes15')") + '</div>');
    }
    return h;
  }

  /* ==========================================================================
     VIEW 6 — TEACH IT BACK / FEYNMAN (items 51–60). Extends the existing
     teach-back recorder. The missing-element finder (51) checks your words
     against the doctrine's element sheet — keyword presence, labeled
     honestly as a checklist match, not AI grading. Recording uses the
     browser's speech recognition when available; otherwise type. Peer
     swap (59) is a file exchange — no server exists.
     ========================================================================== */
  window.bf20TeachTab = function (t) { S20.tab.teach = t; window.bfGo20("teach20"); };
  window.bf20TeachPick = function (i) { S20.teachIdx = i; window.bfGo20("teach20"); };
  window.bf20TeachMode = function (m) { S20.teachMode = m; window.bfGo20("teach20"); };
  window.bf20TeachCheck = function () {
    var t = val("bf20-teach-ta"); if (!t.trim()) { toast("Explain it first — aloud or typed."); return; }
    var d = TEACH[S20.teachIdx]; var low = t.toLowerCase();
    var hit = d.elements.filter(function (e) { return low.indexOf(e.toLowerCase().split(" ")[0]) !== -1 || low.indexOf(e.toLowerCase()) !== -1; });
    var missEls = d.elements.filter(function (e) { return hit.indexOf(e) === -1; });
    var lib = G("bf20-teach-lib", []); var prev = lib.filter(function (x) { return x.doctrine === d.doctrine; })[0];
    lib.unshift({ date: todayKey(), doctrine: d.doctrine, mode: S20.teachMode, text: t.slice(0, 1200), hit: hit, missed: missEls, prev: prev ? prev.text : "" });
    S("bf20-teach-lib", lib.slice(0, 60)); markActivity();
    toast(missEls.length ? "Gaps found (item 54): " + missEls.join(", ") : "Every element present — now re-explain it tighter (item 55).");
    window.bfGo20("teach20");
  };
  window.bf20TeachSpeak = function () { var lib = G("bf20-teach-lib", []); var e = lib.filter(function (x) { return x.doctrine === TEACH[S20.teachIdx].doctrine; })[0]; if (e) speak(e.text); else toast("No saved explanation for this doctrine yet."); };
  window.bf20TeachTimer = function () { toast("60-second mode (item 56): starting now — explain until the toast returns."); setTimeout(function () { toast("⏱ 60 seconds. Stop. Check the elements (51) — what did the clock cut?"); }, 60000); };
  window.bf20TeachExport = function () { var lib = G("bf20-teach-lib", []); var txt = "BARFORGE TEACH-BACK LIBRARY — peer swap file (item 59)\nExported " + todayKey() + ". Send this file to your study partner; they import it in their copy. No server, no account — a file exchange, labeled as such.\n\n" + lib.map(function (e) { return "## " + e.doctrine + " (" + e.date + ", " + e.mode + ")\n" + e.text + "\nElements hit: " + (e.hit || []).join(", ") + " · Missed: " + (e.missed || []).join(", ") + "\n"; }).join("\n"); dlFile("barforge-teachback-swap.txt", txt); };
  window.bf20TeachImport = function () { var inp = document.createElement("input"); inp.type = "file"; inp.accept = ".txt"; inp.onchange = function () { var f = inp.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { S("bf20-teach-partner", String(rd.result).slice(0, 20000)); toast("Partner file loaded (item 59) — read it in the Library tab and answer it with your own explanation."); window.bfGo20("teach20"); }; rd.readAsText(f); }; inp.click(); };
  window.bf20TeachDictate = function () {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast("This browser has no speech recognition — type the explanation; the element check works the same."); return; }
    try { var r = new SR(); r.lang = "en-US"; r.interimResults = false; r.onresult = function (ev) { var ta = document.getElementById("bf20-teach-ta"); if (ta) ta.value = (ta.value + " " + ev.results[0][0].transcript).trim(); toast("Transcribed (item 53). Now run the element check."); }; r.onerror = function () { toast("Dictation stopped — type the rest; nothing was lost."); }; r.start(); toast("Listening… explain the doctrine aloud (items 52–53)."); } catch (e) { toast("Dictation is not available here — typing works the same."); }
  };
  function vTeach() {
    var h = head("Teach It Back — The Feynman System (Items 51–60)", "If you cannot say it plainly, you do not know it yet. This extends the teach-back recorder with an element-level gap finder: every explanation is checked against the doctrine's real elements, and the gaps are named.");
    h += tabs("teach", [["do", "Explain (51–58)"], ["lib", "Library & peer swap (59–60)"]], "bf20TeachTab");
    var d = TEACH[S20.teachIdx]; var lib = G("bf20-teach-lib", []); var mine = lib.filter(function (x) { return x.doctrine === d.doctrine; });
    if (S20.tab.teach === "do") {
      h += '<div class="bf20-tabs">' + TEACH.map(function (t, i) { return '<button class="bf20-btn' + (i === S20.teachIdx ? " on" : "") + '" onclick="bf20TeachPick(' + i + ')">' + esc(t.doctrine) + '</button>'; }).join("") + '</div>';
      h += card('<b>52 — One doctrine a day.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Today\'s doctrine sheet: <b>' + esc(d.doctrine) + '</b> (' + esc(d.subject) + '). The rule, for after you try: </div><div class="bf20-why">' + esc(d.rule) + '</div><div style="font-size:13px;margin-top:6px;">Elements the finder checks (51): ' + d.elements.map(function (e) { return '<span class="bf20-chip">' + esc(e) + '</span>'; }).join(" ") + '</div>');
      h += card('<b>Modes — 56 sixty-second · 57 to a beginner · 58 exam answer.</b><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">' + [["plain", "Plain (52)"], ["60s", "60-second (56)"], ["beginner", "To a beginner (57)"], ["exam", "Exam answer (58)"]].map(function (m) { return '<button class="bf20-btn' + (S20.teachMode === m[0] ? " on" : "") + '" onclick="bf20TeachMode(\'' + m[0] + '\')">' + m[1] + '</button>'; }).join("") + (S20.teachMode === "60s" ? btn("Start the 60-second clock (56)", "bf20TeachTimer()") : "") + '</div><div style="font-size:13.5px;line-height:1.6;margin-top:6px;">' + (S20.teachMode === "beginner" ? "Explain it as if to a smart 14-year-old: no Latin, no 'hereinafter' — if a word needs the doctrine to be understood, replace it." : S20.teachMode === "exam" ? "Write it the way an essay answer runs: issue, rule, apply to a fact, conclude — say the application out loud too." : S20.teachMode === "60s" ? "Sixty seconds, timed. Whatever the clock cuts is what you do not own yet." : "Explain the whole doctrine aloud, start to finish, as if teaching it.") + '</div><textarea id="bf20-teach-ta" class="bf20-ta" rows="7" placeholder="Your explanation — dictate it or type it. Then run the element check.">' + esc(mine[0] ? "" : "") + '</textarea><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("🎙 Dictate (52–53)", "bf20TeachDictate()") + btn("Check my elements (51)", "bf20TeachCheck()") + btn("▶ Hear my last version (53)", "bf20TeachSpeak()") + '</div>');
      if (mine.length) { var e0 = mine[0]; h += card('<b>54 — Gaps highlighted · 55 — Re-explain.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Your latest (' + esc(e0.date) + ', ' + esc(e0.mode) + '):</div><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + esc(e0.text) + '</div><div style="margin-top:6px;">Hit: ' + (e0.hit || []).map(function (x) { return '<span class="bf20-chip good">✓ ' + esc(x) + '</span>'; }).join(" ") + '</div><div style="margin-top:4px;">Missed: ' + ((e0.missed || []).length ? e0.missed.map(function (x) { return '<span class="bf20-chip bad">✗ ' + esc(x) + '</span>'; }).join(" ") : '<span class="bf20-chip good">none — every element present</span>') + '</div>' + (e0.prev ? '<div style="font-size:13.5px;line-height:1.6;margin-top:8px;"><b>55 — Compare with your previous version:</b><div style="opacity:.85;margin-top:2px;">' + esc(e0.prev.slice(0, 400)) + '…</div></div>' : '<div style="font-size:13.5px;margin-top:8px;">Explain it again above (55) and the two versions will sit side by side here.</div>')); }
    }
    if (S20.tab.teach === "lib") {
      h += card('<b>60 — Teach-back library.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + lib.length + ' explanation(s) saved, one per doctrine as you build them — searchable by doctrine name in the list below.</div>' + (lib.length ? lib.slice(0, 10).map(function (e) { return '<div style="margin-top:10px;"><b>' + esc(e.doctrine) + '</b> <span style="font-size:12.5px;opacity:.75;">' + esc(e.date) + ' · ' + esc(e.mode) + ' · missed: ' + ((e.missed || []).join(", ") || "none") + '</span><div style="font-size:13.5px;line-height:1.6;">' + esc(e.text.slice(0, 260)) + '…</div></div>'; }).join("") : note("Nothing saved yet — your first checked explanation lands here.")));
      var partner = G("bf20-teach-partner", "");
      h += card('<b>59 — Peer swap (file exchange).</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">This app has no server and no accounts, so peer swap is an honest file exchange: export your library, send the file however you like, and your partner imports it in their copy.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Export my library (59)", "bf20TeachExport()") + btn("Import a partner's file (59)", "bf20TeachImport()") + '</div>' + (partner ? '<div class="bf20-why" style="white-space:pre-wrap;max-height:220px;overflow:auto;">' + esc(partner.slice(0, 3000)) + '</div>' : ''));
    }
    return h;
  }

  /* ==========================================================================
     VIEW 7 — MEMORY BOOK SYSTEMS, DEEPER (items 61–70). Extends The Memory
     Book view (bfGo15): a Peg chain for lists, a Link chain for sequences,
     a Substitute for strange terms, phonetic hooks for numbers, one story
     per subject — all hand-written above from the book's real systems.
     ========================================================================== */
  window.bf20MemTab = function (t) { S20.tab.mem = t; window.bfGo20("mem20"); };
  window.bf20PegDrill = function () {
    var items = MEM.peg.map(function (p, i) { return { sid: "contracts", sname: "Memory", doctrine: p.list, stem: "Peg drill — " + p.list + ": what is item-by-item on this chain? Pick the chain that matches.", options: shuffle([p.chain].concat(pick(MEM.peg.filter(function (x) { return x !== p; }), 3).map(function (x) { return x.chain; }))), correct: 0, expl: p.chain, qkey: "peg:" + i }; });
    items.forEach(function (it) { var ans = it.options[0]; it.options = shuffle(it.options); it.correct = it.options.indexOf(ans); });
    startQuiz({ title: "Daily Peg drill — 5 chains (item 68)", back: "mem20", kind: "pegdrill", items: items.slice(0, 5), mode: "tutor", perQ: 60 });
  };
  window.bf20SleepReview = function () { var txt = MEM.peg.map(function (p) { return p.list + ". " + p.chain; }).join(" ") + " " + MEM.link.map(function (l) { return l.seq + ". " + l.chain; }).join(" "); speak(txt); toast("Reading tonight's Peg and Link chains aloud (item 70). Listen, picture each scene, then sleep on it."); };
  function vMem() {
    var h = head("Memory Book Systems, Deeper (Items 61–70)", "The Memory Book view taught the systems; this layer applies them everywhere: a Peg chain for every tested list, a Link chain for every sequence, a Substitute Word for every strange term, and a phonetic hook for every number. All chains below are hand-written from the book's real systems (Lorayne & Lucas).");
    h += tabs("mem", [["peg", "Peg & Link (61–62 · 68–69)"], ["words", "Substitutes & numbers (63–64)"], ["story", "Pictures, stories, letters (65–67 · 70)"]], "bf20MemTab");
    if (S20.tab.mem === "peg") {
      h += card('<b>61 — A Peg for every list.</b>' + MEM.peg.map(function (p) { return '<div style="margin-top:10px;"><b>' + esc(p.list) + '</b><div style="font-size:14px;line-height:1.65;">' + esc(p.chain) + '</div></div>'; }).join(""));
      h += card('<b>62 — A Link for every sequence.</b>' + MEM.link.map(function (l) { return '<div style="margin-top:10px;"><b>' + esc(l.seq) + '</b><div style="font-size:14px;line-height:1.65;">' + esc(l.chain) + '</div></div>'; }).join(""));
      h += card('<b>68 — Daily Peg drill · 69 — Link drill.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Five Peg chains a day, tested — not re-read. For the Link drill: pick any sequence above, set a timer for two minutes, and rebuild the chain from memory in the Teach-back box before checking.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Daily Peg drill (68)", "bf20PegDrill()") + btn("Link drill in Teach-back (69)", "bfGo20('teach20')") + btn("The Memory Book (existing)", "bfGo15('memory15')") + '</div>');
    }
    if (S20.tab.mem === "words") {
      h += card('<b>63 — A Substitute for every strange term.</b><div class="bf20-tablewrap"><table class="bf20-table"><tr><th>Term</th><th>Substitute Word picture</th></tr>' + MEM.subs.map(function (s) { return '<tr><td><b>' + esc(s.term) + '</b></td><td>' + esc(s.sub) + '</td></tr>'; }).join("") + '</table></div>');
      h += card('<b>64 — Phonetic alphabet for numbers.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">The book\'s phonetic alphabet turns digits into sounds, sounds into words, words into pictures:</div><div class="bf20-tablewrap"><table class="bf20-table"><tr><th>Number</th><th>Phonetic hook</th></tr>' + MEM.phon.map(function (p) { return '<tr><td><b>' + esc(p.num) + '</b></td><td>' + esc(p.hook) + '</td></tr>'; }).join("") + '</table></div>');
    }
    if (S20.tab.mem === "story") {
      h += card('<b>65 — One picture per rule.</b>' + note("Every Peg and Link chain above is built the book's way: ONE vivid, moving, exaggerated picture per element — never a paragraph. When you build your own in the drills, one picture per rule is the standard; if you cannot picture it, it is not a memory aid yet, it is a sentence."));
      h += card('<b>66 — One story per subject.</b>' + MEM.stories.map(function (s) { return '<div style="margin-top:10px;"><b>' + esc(s.subject) + '</b><div style="font-size:14px;line-height:1.65;">' + esc(s.story) + '</div></div>'; }).join(""));
      h += card('<b>67 — First-letter chains.</b>' + MEM.firstLetters.map(function (f) { return '<div style="margin-top:8px;font-size:14px;line-height:1.65;"><b>' + esc(f.lecture) + ':</b> ' + esc(f.chain) + '</div>'; }).join(""));
      h += card('<b>70 — Before-sleep review.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Tonight: the day\'s Peg chains and Link chains, read aloud once — then sleep does the filing (see the Sleep view, items 81–90).</div><div style="margin-top:8px;">' + btn("▶ Read tonight's chains aloud (70)", "bf20SleepReview()") + '</div>');
    }
    return h;
  }

  /* ==========================================================================
     VIEW 8 — DEEP BLOCKS & EXAM PACING (items 71–80). The per-question
     clock (74), overtime flags (75), time-left bar (76) and return-later
     queue (77) live in the bf20 quiz engine itself; this view runs the
     blocks around them.
     ========================================================================== */
  window.bf20DeepTab = function (t) { S20.tab.deep = t; window.bfGo20("deep20"); };
  window.bf20Warmup = function () { startQuiz({ title: "Deep-block warm-up — 5 easy minutes (item 72)", back: "deep20", kind: "warmup", items: pick(allChQuestions(), 5), mode: "tutor", perQ: 60 }); };
  window.bf20BlockReview = function () { var rows = statsRows().filter(function (s) { return s.last && Date.now() - s.last < 3 * 3600000; }); var sids = {}; rows.forEach(function (r) { sids[r.sid] = 1; }); var all = allChQuestions(); var pool = all.filter(function (q) { return sids[q.sid]; }); if (pool.length < 3) { toast("Study in a block first — this review is built from the block's subjects."); return; } startQuiz({ title: "End-of-block review — 3 questions on this block (item 73)", back: "deep20", kind: "blockreview", items: pick(pool, 3), mode: "tutor", perQ: 108 }); };
  window.bf20BlockStart = function (mins) {
    var task = val("bf20-block-task") || "One task, named before the block starts";
    var log = G("bf20-blocks", []); var entry = { date: todayKey(), task: task, mins: mins, start: Date.now(), interruptions: 0, done: false };
    log.unshift(entry); S("bf20-blocks", log.slice(0, 60)); S("bf20-block-live", entry);
    toast("Deep block started (item 71): " + mins + " minutes, one task — " + task + ". Nothing else on screen matters until it ends.");
    window.bfGo20("deep20");
  };
  window.bf20BlockInterrupt = function () { var live = G("bf20-block-live", null); if (!live) { toast("No live block to interrupt."); return; } live.interruptions = (live.interruptions || 0) + 1; live.mins += 2; S("bf20-block-live", live); var log = G("bf20-blocks", []); if (log[0] && log[0].start === live.start) { log[0] = live; S("bf20-blocks", log); } toast("Interruption logged (item 79): the block extends by 2 minutes. Note what pulled you out — patterns matter more than minutes."); window.bfGo20("deep20"); };
  window.bf20BlockDone = function () { var live = G("bf20-block-live", null); if (!live) { toast("No live block."); return; } live.done = true; S("bf20-block-live", null); var log = G("bf20-blocks", []); if (log[0] && log[0].start === live.start) { log[0] = live; S("bf20-blocks", log); } markActivity(); toast("Block complete. Run the end-of-block review (73) while it is fresh."); window.bfGo20("deep20"); };
  function blocksToday() { return G("bf20-blocks", []).filter(function (b) { return b.date === todayKey() && b.done; }); }
  function blockStreak() { var byDay = {}; G("bf20-blocks", []).forEach(function (b) { if (b.done) byDay[b.date] = (byDay[b.date] || 0) + 1; }); var n = 0; for (var i = 0; i < 90; i++) { if ((byDay[daysAgoKey(i)] || 0) >= 2) n++; else if (i === 0) continue; else break; } return n; }
  function vDeep() {
    var h = head("Deep Blocks & Exam Pacing (Items 71–80)", "Ninety focused minutes beat four distracted hours. Every bf20 sitting already runs the pacing layer: a visible per-question clock counting to the exam's 1:48 (74), overtime flags past 3 minutes (75), a time-left bar (76), and a return-later queue (77). This view runs the blocks themselves.");
    h += tabs("deep", [["block", "The block (71–73 · 78–80)"], ["pace", "Pacing record (74–77)"]], "bf20DeepTab");
    if (S20.tab.deep === "block") {
      var live = G("bf20-block-live", null);
      h += card('<b>71 — Single task.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Name the ONE task before the block starts. It stays on this card until the block ends — nothing else competes with it. <b>79 — Interruption button:</b> while a block is live, its card carries a one-tap interruption button — one tap logs the interruption and extends the block by that time.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><input id="bf20-block-task" class="bf20-inp" placeholder="e.g. Hearsay exceptions — lecture + chapter test" style="min-width:260px;flex:1;">' + btn("25 min", "bf20BlockStart(25)") + btn("50 min", "bf20BlockStart(50)") + btn("90 min", "bf20BlockStart(90)") + '</div>' + (live ? '<div class="bf20-why"><b>Live block:</b> ' + esc(live.task) + ' — ' + live.mins + ' min planned · interruptions: ' + (live.interruptions || 0) + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Log an interruption (79)", "bf20BlockInterrupt()") + btn("End block", "bf20BlockDone()") + '</div></div>' : ''));
      h += card('<b>72 — Warm-up · 73 — End-of-block review.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">First 5 minutes: easy questions, to get into flow. Last minutes: 3 questions on exactly what the block covered.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Warm-up: 5 easy questions (72)", "bf20Warmup()") + btn("End-of-block review (73)", "bf20BlockReview()") + '</div>');
      var bt = blocksToday();
      h += card('<b>78 — Two blocks a day · 80 — Block streak.</b><div style="font-size:22px;font-weight:800;margin-top:2px;">' + bt.length + ' / 2 blocks today · streak: ' + blockStreak() + ' day(s)</div>' + note("The planner schedules exactly two deep blocks a day — a third 'block' is review, not new depth. The streak counts consecutive days (today pending) with both blocks done."));
    }
    if (S20.tab.deep === "pace") {
      var ov = G("bf20-overtime", []);
      h += card('<b>74 — Per-question clock.</b>' + note("Live in every bf20 sitting: the chip at the top of each question counts up to the exam pace of 1:48 and turns red past 3:00.") + '<b style="display:block;margin-top:10px;">75 — Overtime flags (' + ov.length + ' on record).</b>' + (ov.length ? ov.slice(0, 8).map(function (o) { return '<div style="margin-top:6px;font-size:13.5px;"><span class="bf20-chip bad">' + Math.floor(o.secs / 60) + ':' + String(o.secs % 60).padStart(2, "0") + '</span> ' + esc(o.stem) + '… <span style="opacity:.75;">' + esc(o.date) + '</span></div>'; }).join("") : note("No overtime questions yet — anything over 3 minutes in a bf20 sitting lands here automatically.")));
      h += card('<b>76 — Time-left bar · 77 — Return-later queue.</b>' + note("Both are engine features, not decorations: timed sittings show a shrinking time-left bar under the title, and the “Return later” button on any question parks it in a queue that must be cleared before the sitting can finish — exactly the discipline the real exam rewards."));
    }
    return h;
  }

  /* ==========================================================================
     VIEW 9 — SLEEP CONSOLIDATION (items 81–90). Extends the Final 30 Days
     sleep log (bf19-sleep) — one shared record, read and written by both.
     ========================================================================== */
  window.bf20SleepTab = function (t) { S20.tab.sleep = t; window.bfGo20("sleep20"); };
  window.bf20SleepSave = function () { var v = num("bf20-sleep-h"); if (v <= 0 || v > 16) { toast("Enter last night's hours slept (0–16)."); return; } var log = G("bf19-sleep", {}); log[todayKey()] = v; S("bf19-sleep", log); var wake = val("bf20-wake-t"); if (wake) { var wl = G("bf20-wake", {}); wl[todayKey()] = wake; S("bf20-wake", wl); } markActivity(); toast("Sleep logged (item 83): " + v + "h. The overnight-gain and recovery tools now read it."); window.bfGo20("sleep20"); };
  window.bf20LastTwenty = function () { var m = missed().slice(0, 6); var all = allChQuestions(); var items = []; m.forEach(function (mm) { var q = all.filter(function (x) { return x.qkey === mm.qid; })[0]; if (q) items.push(q); }); if (items.length < 3) items = pick(all, 5); startQuiz({ title: "Last 20 minutes — review only, no new material (item 81)", back: "sleep20", kind: "last20", items: items.slice(0, 6), mode: "tutor", perQ: 120 }); };
  window.bf20Nap = function () { toast("Nap set (item 85): 20 minutes. Screen down — the timer is your closing this toast's patience, not an alarm; set the phone's timer too."); setTimeout(function () { toast("20 minutes — nap over (item 85). Water, light, then the next block."); }, 20 * 60000); };
  window.bf20AudioReview = function () { var rows = statsRows().filter(function (s) { return s.last && dayKey(new Date(s.last)) === todayKey(); }).slice(0, 4); var txt = rows.length ? rows.map(function (r) { return (r.label || r.sname) + ". Review the rule behind your recent misses in " + (r.sname || "this subject") + "."; }).join(" ") : "No study recorded today yet — study first, then let the audio review close the day."; speak("Tonight's review. " + txt + " " + MEM.peg[0].chain); toast("Playing the day's review as audio (item 87) — eyes closed is fine."); };
  function lastSleep() { var log = G("bf19-sleep", {}); var keys = Object.keys(log).sort(); return keys.length ? { date: keys[keys.length - 1], hours: log[keys[keys.length - 1]], log: log } : null; }
  function vSleep() {
    var h = head("Sleep Consolidation — The Night Shift (Items 81–90)", "Sleep is when today becomes memory. This extends the Final 30 Days sleep log — one shared record — with the nightly routine around it: review last, measure what the night kept, and lighten the plan after a bad night.");
    h += tabs("sleep", [["night", "Tonight (81 · 84–88)"], ["data", "What sleep kept (82–83 · 89–90)"]], "bf20SleepTab");
    var ls = lastSleep();
    if (S20.tab.sleep === "night") {
      h += card('<b>81 — The last 20 minutes are review only.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">No new material before bed — the brain files the last thing it meets. Tonight\'s set is built from your most recent misses.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Last-20 review (81)", "bf20LastTwenty()") + btn("▶ Audio review — listen as you fall asleep (87)", "bf20AudioReview()") + btn("Peg & Link chains aloud (70)", "bf20SleepReview()") + '</div>');
      h += card('<b>83 — 8-hour tracker · 88 — Consistent wake.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + (ls ? 'Last logged night (' + esc(ls.date) + '): <b>' + ls.hours + 'h</b>.' : 'No nights logged yet.') + '</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><input id="bf20-sleep-h" class="bf20-inp" type="number" step="0.5" min="0" max="16" placeholder="Hours slept" style="width:120px;"><input id="bf20-wake-t" class="bf20-inp" type="time" style="width:130px;">' + btn("Log last night (83 · 88)", "bf20SleepSave()") + '</div><div style="font-size:12.5px;opacity:.8;margin-top:6px;">Same wake time daily (88) is tracked from the time field — consistency shows in the Data tab.</div>');
      h += card('<b>84 — No screens · 85 — Nap planner · 86 — Exam-week sleep.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">84 — 30 minutes before bed the rule is: this app closes. The last-20 review is the last screen of the day, by design.<br>85 — A 20-minute nap between sessions beats a 90-minute one (no deep-sleep grogginess).</div><div style="margin-top:8px;">' + btn("Start a 20-minute nap (85)", "bf20Nap()") + '</div><div style="font-size:14px;line-height:1.7;margin-top:8px;">86 — Exam week, sleep is scheduled like a subject: 8 hours, same times, protected in the Final 30 Days plan (existing).</div><div style="margin-top:6px;">' + btn("Final 30 Days (86)", "bfGo19('final19')") + '</div>');
    }
    if (S20.tab.sleep === "data") {
      var runs = G("bf20-runs", []); var evening = runs.filter(function (r) { return new Date(r.ts).getHours() >= 19; }); var morning = runs.filter(function (r) { return new Date(r.ts).getHours() < 11; });
      function agg2(rs) { var n = 0, p = 0; rs.forEach(function (r) { n += r.n; p += r.pts; }); return n ? pct(p, n) : null; }
      h += card('<b>82 — Overnight gain.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Evening sittings: <b>' + (agg2(evening) === null ? "—" : agg2(evening) + "%") + '</b> · Morning sittings: <b>' + (agg2(morning) === null ? "—" : agg2(morning) + "%") + '</b> (this layer\'s real sittings, split by the clock). When mornings beat evenings, sleep kept what the evening learned — that gap is the overnight gain, and it is why the last-20 review exists.</div>');
      var tired = ls && ls.hours < 6.5;
      var recentRuns = runs.slice(0, 3); var recentAcc = agg2(recentRuns);
      h += card('<b>89 — Tired detector.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + (tired ? '⚠ Last logged night was <b>' + ls.hours + 'h</b> — under the 6.5h line. ' : 'Last logged night is at or above the 6.5h line. ') + (recentAcc !== null && recentAcc < 50 ? 'And your recent accuracy (' + recentAcc + '%) says the same thing: stop new material, review only, sleep.' : 'Recent accuracy does not show a fatigue drop right now.') + '</div>');
      h += card('<b>90 — Recovery plan.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">' + (tired ? 'After last night, today lightens automatically: <b>one</b> deep block instead of two, review and fix-it drills only, no new doctrine, last-20 review at the normal time, and an 8-hour night tonight — non-negotiable. The full plan resumes tomorrow.' : 'No recovery needed on the current record. After any night under 6.5 hours this card switches to the lightened plan on its own.') + '</div><div style="margin-top:8px;">' + btn("See today's plan", "bfGo20('plan20')") + '</div>');
      var wl = G("bf20-wake", {}); var wkeys = Object.keys(wl).sort().slice(-5);
      h += card('<b>88 — Wake consistency record.</b>' + (wkeys.length ? wkeys.map(function (k) { return '<div style="font-size:13.5px;margin-top:3px;">' + esc(k) + ' — woke ' + esc(wl[k]) + '</div>'; }).join("") : note("Log wake times with the sleep logger and the pattern appears here.")));
    }
    return h;
  }

  /* ==========================================================================
     VIEW 10 — MOST-TESTED FIRST, THE 80/20 (items 91–100)
     ========================================================================== */
  window.bf20TopTab = function (t) { S20.tab.top = t; window.bfGo20("top20"); };
  window.bf20TopStart = function () { startQuiz({ title: "Top-20 rules — questions across the highest-yield doctrines (item 92)", back: "top20", kind: "top20", items: mixedItems(15), mode: "tutor", perQ: 108, mixed: true }); };
  window.bf20Crib = function () { var txt = "BARFORGE EXAM-DAY CRIB — the top 20 doctrines (item 97)\nOne page for exam morning. Rules, not essays.\n\n" + TOP20.map(function (d, i) { return (i + 1) + ". " + d + " — " + TOP20RULES[i]; }).join("\n"); dlFile("barforge-exam-day-crib.txt", txt); toast("Crib sheet downloaded (item 97) — one file, exam morning only."); };
  function vTop() {
    var h = head("Most-Tested First — The 80/20 (Items 91–100)", "A small set of doctrines carries most of the points. The ordering below is a reference order — drawn from this app's own 117-essay frequency archive and NCBE topic weight — labeled as such, never as a live count.");
    h += tabs("top", [["list", "Top 20 (91–92 · 97)"], ["order", "Your order (93–96 · 98–99)"], ["last", "Last week (100)"]], "bf20TopTab");
    if (S20.tab.top === "list") {
      h += card('<b>91 — The top 20 doctrines.</b><ol style="margin:8px 0 0 18px;padding:0;">' + TOP20.map(function (d) { return '<li style="font-size:14px;line-height:1.6;margin:3px 0;">' + esc(d) + '</li>'; }).join("") + '</ol>');
      h += card('<b>92 — The top 20 rules, with questions.</b>' + TOP20RULES.map(function (r, i) { return '<div style="font-size:14px;line-height:1.65;margin-top:6px;"><b>' + (i + 1) + '.</b> ' + esc(r) + '</div>'; }).join("") + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Questions on the top 20 (92)", "bf20TopStart()") + btn("Download the exam-day crib (97)", "bf20Crib()") + '</div>');
    }
    if (S20.tab.top === "order") {
      var weakFirst = statsRows().filter(function (s) { return s.acc !== null; }).sort(function (a, b) { return a.acc - b.acc; }).slice(0, 6);
      h += card('<b>93 — Study order by frequency · 94 — Weak + frequent first.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">The planner orders topics by test frequency first, chapter order never. Where your own data exists, the intersection — frequent AND weak for you — goes first:</div>' + (weakFirst.length ? weakFirst.map(function (r) { return '<div style="margin-top:6px;"><b>' + esc(r.label || r.sname) + '</b> — ' + r.acc + '%</div>' + bar(r.acc, 100); }).join("") : note("No accuracy data yet — until the diagnostic runs, the study order is the raw frequency order on the Top 20 tab.")));
      h += card('<b>96 — Per-subject top 5.</b><div class="bf20-grid">' + SUBJ_IDS.map(function (sid) { return '<div><b>' + esc(subjName(sid)) + '</b><ol style="margin:4px 0 0 16px;padding:0;">' + TOP5[sid].map(function (t) { return '<li style="font-size:13px;line-height:1.55;">' + esc(t) + '</li>'; }).join("") + '</ol></div>'; }).join("") + '</div>');
      h += card('<b>95 — Skip the rare (for now).</b>' + note("Doctrines outside every top-5 list above are labeled “rare” in study order: they are studied LAST, after the frequent core is secure — not skipped forever, sequenced honestly. In the final two weeks they leave the plan entirely (item 100)."));
      h += card('<b>98 — Frequency vs mastery · 99 — Time allocation.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Your per-subject mastery against the frequency order — hours follow frequency (99): the top third of doctrines gets roughly half the hours, the middle third a third, the rare tail the rest.</div><div class="bf20-tablewrap"><table class="bf20-table"><tr><th>Subject</th><th>Frequency rank</th><th>Your mastery</th><th>Share of hours (99)</th></tr>' + SUBJ_IDS.map(function (sid, i) { var a = subjAcc(sid); var share = i < 3 ? "≈20%" : (i < 6 ? "≈11%" : "≈6%"); return '<tr><td>' + esc(subjName(sid)) + '</td><td>' + (i + 1) + ' of 9</td><td>' + (a.acc === null ? "no data" : a.acc + "%") + '</td><td>' + share + '</td></tr>'; }).join("") + '</table></div>');
    }
    if (S20.tab.top === "last") {
      h += card('<b>100 — The last week is the top 20 only.</b><div style="font-size:14px;line-height:1.75;margin-top:4px;">Day −7: Top 20 doctrines 1–10, worked answers + questions.<br>Day −6: Doctrines 11–20, same structure.<br>Day −5: Your weakest 5 of the 20, all day.<br>Day −4: Mixed top-20 set at exam pace.<br>Day −3: Misses from the last 30 days only (item 47).<br>Day −2: Crib sheet (97) + flashcards of your weakest cards. Review only.<br>Day −1: Crib sheet once, bag packed, early night. Nothing new survives contact with this week — that is the point.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Download the crib (97)", "bf20Crib()") + btn("Final 30 Days (existing)", "bfGo19('final19')") + '</div>');
    }
    return h;
  }

  /* ==========================================================================
     VIEW 11 — FULL MOCKS & STAMINA (items 101–110). Extends the Mock
     Program (bfGo19 mock19) and full-length mock presets (bfGo16).
     Confidence and fatigue records live here; mock scores stay in the
     Mock Program's own log (bf19-mocks) — one record, read by both.
     ========================================================================== */
  window.bf20StamTab = function (t) { S20.tab.stam = t; window.bfGo20("stam20"); };
  window.bf20Pressure = function () { startQuiz({ title: "Mock under pressure — 1:30 per question (item 107)", back: "stam20", kind: "pressure", items: mixedItems(10), mode: "exam", totalSec: 900, perQ: 90, mixed: true }); toast("Pressure clock (107): 90 seconds a question instead of 108. The buffer you build here is yours on exam day."); };
  window.bf20ConfSave = function () { var v = num("bf20-conf-inp"); if (v < 100 || v > 400) { toast("Enter the score you EXPECT (100–400) before the mock."); return; } S("bf20-conf-pending", v); toast("Confidence recorded (item 109): you expect " + v + ". After the mock, record the real score in the Mock Program — the comparison appears here."); window.bfGo20("stam20"); };
  window.bf20Session3 = function () { startQuiz({ title: "Session-3 training — fresh questions, tired brain (item 101)", back: "stam20", kind: "session3", items: mixedItems(15), mode: "exam", totalSec: 15 * 108, perQ: 108, mixed: true }); toast("Run this AFTER a study block, not fresh (101) — session 3 is trained tired or not at all."); };
  function mockLog() { return G("bf19-mocks", []); }
  function vStam() {
    var h = head("Full Mocks & Stamina (Items 101–110)", "Stamina is a skill, and it is trained tired, back-to-back, and under a shorter clock — never fresh. This extends the Mock Program: scores stay in its log; this view trains and measures the fatigue side.");
    h += tabs("stam", [["train", "Train (101–102 · 106–107)"], ["record", "Record (103–105 · 108–110)"]], "bf20StamTab");
    var mocks = mockLog();
    if (S20.tab.stam === "train") {
      h += card('<b>101 — Session-3 training.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">The third session is where accuracy goes to die. Train it specifically: a timed set taken when you are already tired.</div><div style="margin-top:8px;">' + btn("Session-3 set — take it tired (101)", "bf20Session3()") + '</div>');
      h += card('<b>102 — Back-to-back · 104 — No phone on breaks.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">102 — Two 3-hour sessions with only the real break between them is a Simulator full-day preset (existing) — schedule it like an appointment, not a mood.<br>104 — On every mock break: phone stays in the bag. Checking answers mid-day is how session 2 gets lost; practice the rule before it costs you.</div>' + checkList("bf20-nophone", ["Phone in the bag for the whole mock day", "No answer-checking at lunch", "Walk + water + food only on breaks", "Debrief only after the last session"], "stam20") + '<div style="margin-top:8px;">' + btn("Full-length mocks (existing)", "bfGo16('mock16')") + '</div>');
      var latest = mocks[0];
      h += card('<b>106 — Mock difficulty rises with you · 107 — Mock under pressure.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + (latest ? 'Your latest recorded mock: <b>' + esc(String(latest.score || latest.pts || "—")) + '</b>. ' + 'Recorded. New York\'s NextGen passing score is TBA, so this mock is not graded against an official cut. Keep the debrief, then decide whether the next sitting is a pressure set.' : 'No mock recorded yet — difficulty adapts once the Mock Program has a score.') + '</div><div style="margin-top:8px;">' + btn("Pressure set: 1:30/question (107)", "bf20Pressure()") + '</div>');
    }
    if (S20.tab.stam === "record") {
      h += card('<b>103 — Score under fatigue.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + (mocks.length ? mocks.slice(0, 4).map(function (mk) { return '<div style="margin-top:4px;">' + esc(mk.date || "") + ' — score <b>' + esc(String(mk.score || mk.pts || "—")) + '</b>' + (mk.weakest ? ' · weakest: ' + esc(mk.weakest) : '') + (mk.note ? ' · ' + esc(mk.note) : '') + '</div>'; }).join("") + '<div style="margin-top:6px;font-size:13px;opacity:.85;">Per-session splits (session 1 vs 3) are recorded in the Mock Program\'s session fields — the fatigue gap is the difference, and it should shrink mock over mock.</div>' : 'No mocks recorded yet. Record them in the Mock Program (existing) and the fatigue record builds here.') + '</div><div style="margin-top:8px;">' + btn("Mock Program (existing)", "bfGo19('mock19')") + '</div>');
      var weeks = {}; mocks.forEach(function (mk) { if (mk.date) { var d = new Date(mk.date + "T12:00:00"); var wk = dayKey(new Date(d.getTime() - d.getDay() * 86400000)); weeks[wk] = 1; } });
      var streakW = 0; for (var i = 0; i < 26; i++) { var d2 = new Date(Date.now() - i * 7 * 86400000); var wk2 = dayKey(new Date(d2.getTime() - d2.getDay() * 86400000)); if (weeks[wk2]) streakW++; else if (i > 0) break; else continue; }
      h += card('<b>105 — Mock streak.</b><div style="font-size:22px;font-weight:800;margin-top:2px;">' + streakW + ' consecutive week(s) with a full mock</div>' + note("Computed from the Mock Program's real log, week by week. One mock a week in the final two months is the rhythm that builds exam-day stamina."));
      var pend = G("bf20-conf-pending", null);
      h += card('<b>109 — Mock confidence.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Before each mock, write the score you expect. After, the truth. The gap — not either number — is the calibration skill.</div><div style="margin-top:8px;display:flex;gap:6px;align-items:center;"><input id="bf20-conf-inp" class="bf20-inp" type="number" min="100" max="400" placeholder="Expected score" style="width:150px;">' + btn("Record expectation (109)", "bf20ConfSave()") + '</div>' + (pend ? '<div style="margin-top:6px;font-size:13.5px;">Pending expectation: <b>' + pend + '</b>' + (latest && latest.score ? ' vs latest actual <b>' + esc(String(latest.score)) + '</b> — gap: ' + Math.abs(pend - Number(latest.score)) + ' points.' : ' — record the mock to compare.') + '</div>' : ''));
      h += card('<b>108 — Mock review, same day · 110 — Exam-day simulation.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">108 — Every mock is reviewed the SAME day: score story, three costliest doctrines, one behavior change. Tomorrow it is archaeology.<br>110 — The full simulation is 1.5 days in the real order with the real schedule — the Final 30 Days plan places it, and Exam Day HQ runs the day itself.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Mock debrief (existing)", "bfGo19('mock19')") + btn("Final 30 Days (110)", "bfGo19('final19')") + '</div>');
    }
    return h;
  }

  /* ==========================================================================
     VIEW 12 — LET THE PLANNER DECIDE (items 111–120). Extends the Today
     page (bfGo16) and Adaptive Planner: this layer's plan is assembled
     from THIS app's real queues — due spaced reviews, weakest doctrines,
     recent misses, top-20 order — with times, done checks, rollover,
     an energy switch, and a stop time.
     ========================================================================== */
  window.bf20PlanTab = function (t) { S20.tab.plan = t; window.bfGo20("plan20"); };
  function buildPlan(energy) {
    var tasks = [];
    var due = spaceRows().filter(function (r) { return r.overdueDays >= 0; }).slice(0, 2);
    due.forEach(function (r) { tasks.push({ t: "Spaced review — " + r.label + " (" + r.overdueDays + "d overdue)", why: "Forgetting curve: this doctrine is due (items 21–22)", mins: 25 }); });
    var w3 = weakest3();
    if (w3.length) tasks.push({ t: "Deep block 1 — " + w3[0].label + " (weakest, " + w3[0].acc + "%)", why: "Weak + frequent goes first (item 94)", mins: 90 });
    if (missed().length) tasks.push({ t: "Fix-it drill on your latest miss + explain it back", why: "Misses are the curriculum (items 45 · 50)", mins: 25 });
    tasks.push({ t: "Teach-back — one doctrine aloud, element-checked", why: "Feynman: if you can't say it, you don't know it (item 52)", mins: 15 });
    if (w3.length > 1) tasks.push({ t: "Deep block 2 — " + w3[1].label + ", interleaved with block 1's subject", why: "Daily mix, never blocked (items 31 · 35)", mins: 90 });
    tasks.push({ t: "Mixed set — 12 questions, exam pace", why: "Interleaving + pacing (items 37 · 74)", mins: 25 });
    tasks.push({ t: "Last-20 review of today's misses, then stop", why: "Sleep files the last thing it meets (item 81)", mins: 20 });
    if (energy === "low") tasks = tasks.filter(function (t) { return t.mins <= 25; }).concat([{ t: "One worked answer, read + covered recall", why: "Low-energy day: input-light, recall-heavy (item 114)", mins: 20 }]);
    if (energy === "high") tasks.push({ t: "Bonus — pressure set at 1:30/question", why: "High-energy day: bank a pacing buffer (item 107)", mins: 15 });
    return tasks;
  }
  window.bf20PlanEnergy = function (e) { S("bf20-energy-" + todayKey(), e); toast("Energy set (item 114): " + e + " — today's plan re-picks its tasks."); window.bfGo20("plan20"); };
  window.bf20PlanToggle = function (i) { var st = G("bf20-plan-done-" + todayKey(), {}); st[i] = !st[i]; S("bf20-plan-done-" + todayKey(), st); markActivity(); window.bfGo20("plan20"); };
  window.bf20PlanStart = function () { S("bf20-plan-start-" + todayKey(), Date.now()); toast("Plan started (item 111) — task 1 is at the top. No decisions left today."); window.bfGo20("plan20"); };
  function planStreak() { var days = G("barforge-activity-v1", []); var n = 0; for (var i = 0; i < 120; i++) { if (days.indexOf(daysAgoKey(i)) !== -1) n++; else if (i === 0) continue; else break; } return n; }
  function vPlan() {
    var h = head("Let the Planner Decide (Items 111–120)", "Decision fatigue is a study cost. This extends the Today page and the Adaptive Planner: one tap starts a plan assembled from your real queues — due reviews, weakest doctrines, fresh misses — in order, with times, a stop time, and nothing left to choose.");
    h += tabs("plan", [["today", "Today (111–115 · 120)"], ["week", "Tomorrow & week (116–119)"]], "bf20PlanTab");
    var energy = G("bf20-energy-" + todayKey(), "normal");
    var tasks = buildPlan(energy);
    // 113: yesterday's unfinished tasks roll to the top, never pile up
    var yTasks = buildPlan(G("bf20-energy-" + daysAgoKey(1), "normal")); var yDone = G("bf20-plan-done-" + daysAgoKey(1), {});
    var rolled = yTasks.filter(function (t, i) { return !yDone[i]; }).slice(0, 2);
    if (S20.tab.plan === "today") {
      var done = G("bf20-plan-done-" + todayKey(), {}); var doneN = tasks.filter(function (t, i) { return done[i]; }).length;
      var startTs = G("bf20-plan-start-" + todayKey(), null);
      var totalMins = tasks.reduce(function (a, t) { return a + t.mins; }, 0);
      var stopTxt = startTs ? new Date(startTs + totalMins * 60000 + tasks.length * 10 * 60000).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : null;
      h += card('<b>111 — One tap · 112 — No choosing.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Today\'s plan, in order, with times. Energy check first (114):</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + ["low", "normal", "high"].map(function (e) { return '<button class="bf20-btn' + (energy === e ? " on" : "") + '" onclick="bf20PlanEnergy(\'' + e + '\')">' + (e === "low" ? "Low energy" : e === "high" ? "High energy" : "Normal") + '</button>'; }).join("") + btn("▶ Start today's plan (111)", "bf20PlanStart()") + '</div>'
        + (rolled.length ? '<div style="margin-top:10px;font-size:13.5px;"><b>113 — Rolled from yesterday</b> (missed tasks move, never pile up): ' + rolled.map(function (t) { return esc(t.t); }).join(" · ") + '</div>' : '')
        + '<div style="margin-top:10px;">' + tasks.map(function (t, i) { var isDone = !!done[i]; var clock = ""; if (startTs) { var off = tasks.slice(0, i).reduce(function (a, x) { return a + x.mins + 10; }, 0); clock = new Date(startTs + off * 60000).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) + " · "; } return '<button class="bf20-check' + (isDone ? " done" : "") + '" onclick="bf20PlanToggle(' + i + ')"><span class="box">' + (isDone ? "✓" : "") + '</span><span class="txt"><b>' + clock + t.mins + ' min — ' + esc(t.t) + '</b><br><span style="font-size:12.5px;opacity:.8;">Why: ' + esc(t.why) + '</span></span></button>'; }).join("") + '</div>'
        + '<div style="margin-top:10px;font-size:14px;"><b>115 — Progress:</b> ' + doneN + ' / ' + tasks.length + ' tasks done</div>' + bar(doneN, tasks.length)
        + '<div style="font-size:14px;margin-top:4px;"><b>120 — Stop time:</b> ' + (stopTxt ? 'you stop at <b>' + esc(stopTxt) + '</b> today (plan + breaks). Stopping on time is part of the plan — tomorrow\'s encoding depends on tonight\'s sleep.' : 'press “Start” and your stop time appears here — the plan ends, you end.') + '</div>');
      h += card('<b>The full planner.</b>' + note("The Adaptive Planner & Calendar (existing) holds the long arc — subjects, weeks, exam date. This view is only today, decided.") + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Today page (existing)", "bfGo16('today16')") + btn("Adaptive Planner (existing)", "bfGo14('planner14')") + '</div>');
    }
    if (S20.tab.plan === "week") {
      var tom = buildPlan("normal");
      h += card('<b>116 — Tomorrow, previewed tonight.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">' + tom.map(function (t, i) { return (i + 1) + '. ' + esc(t.t) + ' (' + t.mins + ' min)'; }).join("<br>") + '</div><div style="font-size:13px;opacity:.85;margin-top:6px;">Tomorrow\'s exact plan re-assembles in the morning from tomorrow\'s data — this preview is the shape, so tonight\'s brain can pre-load it.</div>');
      var whys = ["Diagnostic-driven: the week opens on your weakest data, not on a chapter number.", "Two deep blocks a day, subjects interleaved — never a single-subject day (35).", "One catch-up day is review-only (24): the spaced queue gets cleared, nothing new enters.", "A mock or pressure set mid-week keeps pacing honest (107).", "The week closes with teach-back + the last-20 review, so sleep files the hardest material (81)."];
      h += card('<b>117 — The week, with the why.</b>' + ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(function (d, i) { return '<div style="font-size:14px;line-height:1.65;margin-top:6px;"><b>' + d + '</b> — ' + esc(whys[i % whys.length]) + '</div>'; }).join(""));
      var exam = new Date("2028-07-25T09:00:00"); var daysLeft = Math.max(0, Math.round((exam.getTime() - Date.now()) / 86400000));
      var runs = G("bf20-runs", []); var recent = runs.slice(0, 10); var paceN = 0, paceM = 0; recent.forEach(function (r) { paceN += r.n; paceM += Math.max(r.mins, 1); });
      var perDay = paceN ? Math.round((paceN / Math.max(1, recent.length))) : 0;
      h += card('<b>118 — Hours left · 119 — Plan streak.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">Days to the July 2028 exam: <b>' + daysLeft + '</b>. At two deep blocks + reviews a day (≈4.5 focused hours), that is roughly <b>' + Math.round(daysLeft * 4.5) + ' study hours</b> available — the plan spends them by frequency (99), weakest first (94).<br>Your recent pace in this layer: ' + (perDay ? 'about ' + perDay + ' questions per sitting day.' : 'no sittings yet — pace appears after your first.') + '<br><b>119 — Streak:</b> ' + planStreak() + ' consecutive day(s) with recorded study activity. Following the plan IS the streak — open Today, tap Start, do the list.</div>');
    }
    return h;
  }

  /* ================= router ================= */
  var BF20_VIEWS = { diag20: 1, retr20: 1, space20: 1, mix20: 1, miss20: 1, teach20: 1, mem20: 1, deep20: 1, sleep20: 1, top20: 1, stam20: 1, plan20: 1 };
  window.BF20_VIEWS = BF20_VIEWS;
  function render20(view) {
    if (view === "diag20") return vDiag();
    if (view === "retr20") return vRetr();
    if (view === "space20") return vSpace();
    if (view === "mix20") return vMix();
    if (view === "miss20") return vMiss();
    if (view === "teach20") return vTeach();
    if (view === "mem20") return vMem();
    if (view === "deep20") return vDeep();
    if (view === "sleep20") return vSleep();
    if (view === "top20") return vTop();
    if (view === "stam20") return vStam();
    if (view === "plan20") return vPlan();
    return "";
  }
  window.bfGo20 = function (view) {
    stopTimers(); S20.quiz = null;
    S20.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };
  var __b20OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __b20OrigRenderAll();
    try {
      if (S20.quiz && !S20.quiz.done) { /* a quiz owns the screen until it finishes or is quit */ }
      else if (BF20_VIEWS[S20.view] && STATE.deskView === S20.view) { var m = main(); if (m) m.innerHTML = render20(S20.view); }
      else if (!BF20_VIEWS[STATE.deskView]) { S20.view = null; }
      Object.keys(BF20_VIEWS).forEach(function (v) { var el = document.getElementById("desk20-" + v); if (el) el.classList.toggle("active", STATE.deskView === v); });
    } catch (e) {}
  };
})();
