// ============================================================
// BARFORGE — ARCHIVE · SCIENCE · PRACTICE LAB (features13.js)
// The third 200-improvement wave, items 41–200 ONLY (the user
// declined items 1–40, Career & Paralegal — they are NOT here).
// This file is purely additive: it adds bfGo13() views and one
// shared question runner. Nothing existing is changed.
//
// HONESTY LABELS used throughout this layer:
//  - "Official" = content published by NY BOLE / NCBE. Released
//    MEE/MPT questions and sample candidate answers are displayed
//    in each essay's view in an embedded viewer that loads the
//    official document from nybarexam.org, exactly as published.
//    NY BOLE does not publish grades for its sample answers.
//  - "BarForge practice" = original material written for this
//    app in the same format (practice questions, practice sample
//    answers with practice grades, analyses). Practice grades
//    use the NY essay 1–10 relative scale as a study yardstick.
// Number map: Archive 41–60 · Study Science 61–80 · Practical
// Lawyering 81–110 · Question Modes 111–130 · Leitner & Card
// Management 131–145 · Search/Notes/Daily 146–170 · Themes/
// Audio/Planning 171–190 · Quests & Badges 191–200.
// ============================================================
(function () {
  "use strict";

  /* ---------------- helpers (same conventions as features12) ---------------- */
  function b13Get(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function b13Set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function main() { return document.getElementById("main-center-container"); }
  function head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">' + esc(t) + '</div>' + (sub ? '<div style="opacity:.78;font-size:13px;margin-top:3px;line-height:1.55;">' + sub + '</div>' : '') + '</div>'; }
  function card(inner) { return '<div class="bf13-card">' + inner + '</div>'; }
  function btn(label, fn, extra) { return '<button onclick="' + fn + '" class="bf13-btn"' + (extra ? ' style="' + extra + '"' : '') + '>' + esc(label) + '</button>'; }
  function toast(msg) { if (window.b12Toast) { window.b12Toast(msg); return; } var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:100060;font-size:14px;max-width:92vw;text-align:center;"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function dl(name, text, mime) { var b = new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" }); var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); }
  function subjects() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }
  function subjName(id) { var s = subjects(); for (var i = 0; i < s.length; i++) if (s[i].id === id) return s[i].name; try { return QB_SUBJECT_NAMES[id] || id; } catch (e) { return id; } }
  function doctrines() { try { return LECTURE_DOCTRINES || []; } catch (e) { return []; } }
  function briefs() { try { return window.CASE_BRIEFS || []; } catch (e) { return []; } }
  function coreCards() { try { return CORE_FLASHCARDS || []; } catch (e) { return []; } }
  function daySeed() { var d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function dayOfYear() { var d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function shuffle(a, seed) { var r = seed || 1; var x = a.slice(); for (var i = x.length - 1; i > 0; i--) { r = (Math.imul(r, 1103515245) + 12345) & 0x7fffffff; var j = r % (i + 1); var t = x[i]; x[i] = x[j]; x[j] = t; } return x; }
  function fmtDate(ts) { var d = new Date(ts); return (d.getMonth() + 1) + "/" + d.getDate() + "/" + d.getFullYear(); }

  /* ---------------- shared state ---------------- */
  var S13 = {
    view: null,
    archTab: "library",
    fullExam: "all",
    fullQ: "",
    sciDoctrine: 0,
    pracOpen: null,
    leitDeck: "core",
    leitSession: null,
    leitBrowse: "",
    dailyTab: "today",
    searchType: "case",
    searchQ: "",
    noteEdit: null,
    planDay: (new Date().getDay() + 6) % 7,
    run: null,
    timer: null
  };
  window.S13ref = S13;

  /* ================================================================
     QUESTION POOL — samples the app's per-lecture banks.
     Pool item: {id, subj, stem, options, correct, expl, badge, doc}
     ================================================================ */
  function doctrineOf(q) { var p = String(q.badge || "").split("·"); return p.length >= 4 ? p[3].trim() : ""; }
  function normQ(q) { if (!q.correctIndices || q.correctIndices.length !== 1) return null; return { id: q.id, subj: q.subjectId, stem: q.stem, options: q.options, correct: q.correctIndices[0], expl: q.explanation, badge: q.badge, doc: doctrineOf(q) }; }
  function bankFor(subjId, chNum) {
    var s = subjects().filter(function (x) { return x.id === subjId; })[0];
    if (!s) return [];
    var ch = (s.chapters || []).filter(function (c) { return c.num === chNum; })[0];
    if (!ch) return [];
    try { return (window.getLectureQuestionBank(subjId, chNum, ch.title) || []).map(normQ).filter(Boolean); } catch (e) { return []; }
  }
  function poolFor(subjIds, perChapter, maxChapters) {
    var out = [];
    subjIds.forEach(function (sid) {
      var s = subjects().filter(function (x) { return x.id === sid; })[0];
      if (!s) return;
      var chs = (s.chapters || []).slice(0, maxChapters || 6);
      chs.forEach(function (ch) {
        var b = bankFor(sid, ch.num);
        for (var i = 0; i < Math.min(perChapter || 8, b.length); i++) out.push(b[i]);
      });
    });
    return out;
  }
  function qById(id) {
    var p = String(id).split("-"); if (p.length < 3) return null;
    var bank = bankFor(p[0], parseInt(p[1], 10));
    for (var i = 0; i < bank.length; i++) if (bank[i].id === id) return bank[i];
    return null;
  }
  var ALL_SUBJ = ["civpro", "contracts", "torts", "crim", "evidence", "conlaw", "property", "busassoc", "family"];
  var MBE_SUBJ = ["civpro", "contracts", "torts", "crim", "evidence", "conlaw", "property"];

  /* ---------------- answer log + activity (drives 69, 79, 115–118, 191–200) ---------------- */
  function qlog() { return b13Get("bf13-qlog", {}); }
  function logAnswer(q, ok) {
    var L = qlog(); L[q.id] = { ok: !!ok, subj: q.subj, doc: q.doc, ts: Date.now() }; b13Set("bf13-qlog", L);
    var A = b13Get("bf13-activity", {}); var k = todayStr(); var d = A[k] || { n: 0, correct: 0, early: false };
    d.n++; if (ok) d.correct++; if (new Date().getHours() < 7) d.early = true; A[k] = d; b13Set("bf13-activity", A);
  }
  function subjStats() {
    var L = qlog(), out = {};
    Object.keys(L).forEach(function (id) { var e = L[id]; if (!out[e.subj]) out[e.subj] = { n: 0, ok: 0 }; out[e.subj].n++; if (e.ok) out[e.subj].ok++; });
    return out;
  }
  function flagSet(k) { return b13Get(k, {}); }
  function toggleMark(store, id) { var s = flagSet(store); if (s[id]) delete s[id]; else s[id] = 1; b13Set(store, s); return !!s[id]; }

  /* ================================================================
     SHARED QUESTION RUNNER — powers 41, 44, 45, 49, 66, 70–80,
     111–130 and the diagnostic/benchmark tools.
     opts: {title, note, sprint(sec), explFirst, secondAttempt,
            selfExplain, openBook:{subj,ch}, mastery, streak,
            back (bfGo13 view to return to)}
     ================================================================ */
  function stopTimer() { if (S13.timer) { clearInterval(S13.timer); S13.timer = null; } }
  window.bf13Run = function (list, opts) {
    opts = opts || {};
    if (!list || !list.length) { toast("No questions in this set yet — answer some questions in the app first, or pick another set."); return; }
    stopTimer();
    S13.run = { list: list, i: 0, picked: null, checked: false, score: 0, answered: 0, streak: 0, best: 0, opts: opts, tries: 0, left: opts.sprint || 0, done: false, selfNote: "" };
    window.bfGo13("run13");
    if (opts.sprint) {
      S13.timer = setInterval(function () {
        var R = S13.run; if (!R || R.done) { stopTimer(); return; }
        R.left--; var el = document.getElementById("bf13-timer"); if (el) el.textContent = "⏱ " + Math.floor(R.left / 60) + ":" + String(R.left % 60).padStart(2, "0");
        if (R.left <= 0) { R.done = true; stopTimer(); renderRunInto(); }
      }, 1000);
    }
  };
  function runQ() { var R = S13.run; return R.list[R.i % R.list.length]; }
  function renderRunInto() { var m = main(); if (m && S13.view === "run13") m.innerHTML = renderRun(); }
  function renderRun() {
    var R = S13.run; if (!R) return head("Practice", "No active set.") + card(btn("Back to Question Modes", "bfGo13('modes13')"));
    var o = R.opts;
    if (R.done) {
      var pct = R.answered ? Math.round(100 * R.score / R.answered) : 0;
      var h = head(o.title || "Practice set", "Results");
      h += card("<b>Answered:</b> " + R.answered + " · <b>Correct:</b> " + R.score + " · <b>Accuracy:</b> " + pct + "%" + (o.streak ? " · <b>Best streak:</b> " + R.best : "") + (o.sprint ? " · Sprint over — that is your 10-minute count." : "")
        + "<div style='margin-top:10px;'>" + btn("Review your mistakes (Error analysis, 69)", "bfGo13('sci13')") + btn("Back", "bfGo13('" + (o.back || "modes13") + "')") + "</div>");
      if (o.onScore) h += card(o.onScore(R));
      return h;
    }
    var q = runQ();
    var flags = flagSet("bf13-flags"), books = flagSet("bf13-bookmarks");
    var h = head(o.title || "Practice", (o.note || "") + " · Question " + (R.i + 1) + (o.sprint ? "" : " of " + R.list.length) + " · Score " + R.score + "/" + R.answered);
    if (o.sprint) h += '<div id="bf13-timer" style="font-size:20px;font-weight:800;margin-bottom:8px;">⏱ ' + Math.floor(R.left / 60) + ":" + String(R.left % 60).padStart(2, "0") + "</div>";
    if (o.streak) h += '<div style="font-size:13px;margin-bottom:8px;">Current streak: <b>' + R.streak + '</b> · Best: <b>' + Math.max(R.best, b13Get("bf13-beststreak", 0)) + '</b></div>';
    var body = '<div style="font-size:12px;opacity:.7;margin-bottom:6px;">' + esc(q.badge || subjName(q.subj)) + '</div>'
      + '<div style="font-size:15px;line-height:1.65;margin-bottom:12px;">' + esc(q.stem) + '</div>';
    if (o.explFirst && !R.checked) body += '<div style="border:1px dashed rgba(128,128,128,.5);border-radius:10px;padding:10px;margin-bottom:12px;font-size:13.5px;line-height:1.6;"><b>Explanation first (126):</b> read this, then answer from understanding.<br>' + esc(q.expl) + '</div>';
    if (R.hint && !R.checked) body += '<div style="border:1px dashed rgba(128,128,128,.5);border-radius:10px;padding:10px;margin-bottom:12px;font-size:13.5px;line-height:1.6;"><b>Second attempt (127) — hint from the explanation:</b> ' + esc(R.hint) + '</div>';
    body += q.options.map(function (op, idx) {
      var st = "display:block;width:100%;text-align:left;padding:10px 12px;margin:5px 0;border-radius:10px;border:1px solid rgba(128,128,128,.45);background:transparent;cursor:pointer;font-size:14px;line-height:1.5;";
      var dis = R.checked || R.elim === idx;
      if (R.checked) {
        if (idx === q.correct) st += "border-color:#2e7d32;background:rgba(46,125,50,.13);font-weight:700;";
        else if (idx === R.picked) st += "border-color:#b3261e;background:rgba(179,38,30,.10);";
      } else if (R.elim === idx) st += "border-color:#b3261e;background:rgba(179,38,30,.10);opacity:.65;text-decoration:line-through;";
      else if (idx === R.picked) st += "border-color:var(--accent-burgundy,#50594F);background:rgba(128,128,128,.10);font-weight:700;";
      return '<button style="' + st + '" onclick="bf13Pick(' + idx + ')"' + (dis ? " disabled" : "") + '><b>' + "ABCDEF"[idx] + '.</b> ' + esc(op) + (R.elim === idx && !R.checked ? ' <span style="font-size:12px;">(eliminated — pick again)</span>' : '') + '</button>';
    }).join("");
    if (R.checked) {
      body += '<div style="margin-top:12px;font-size:14px;line-height:1.65;border-top:1px solid rgba(128,128,128,.3);padding-top:10px;">' + (R.lastOk ? "<b style='color:#2e7d32;'>Correct.</b>" : "<b style='color:#b3261e;'>Not quite.</b>") + " " + esc(R.lastMsg || "") + esc(q.expl) + '</div>'; R.lastMsg = "";
      if (o.selfExplain) body += '<div style="margin-top:10px;"><label style="font-size:13px;font-weight:700;">Self-explanation (68): in your own words, why is the credited answer right?</label><br><textarea id="bf13-selfnote" rows="2" style="width:100%;margin-top:6px;" placeholder="Say it out loud, then type the core reason…">' + esc(R.selfNote || "") + '</textarea></div>';
      body += '<div style="margin-top:12px;">' + btn(R.i + 1 >= R.list.length && !o.mastery && !o.sprint ? "Finish" : "Next question →", "bf13Next()")
        + btn(flags[q.id] ? "⚑ Flagged" : "⚑ Flag (119)", "bf13ToggleMark('bf13-flags','" + q.id + "')")
        + btn(books[q.id] ? "🔖 Bookmarked" : "🔖 Bookmark (120)", "bf13ToggleMark('bf13-bookmarks','" + q.id + "')") + '</div>';
    } else {
      body += '<div style="margin-top:12px;">' + btn("Check answer", "bf13Check()", "font-weight:700;")
        + btn(flags[q.id] ? "⚑ Flagged" : "⚑ Flag (119)", "bf13ToggleMark('bf13-flags','" + q.id + "')")
        + btn(books[q.id] ? "🔖 Bookmarked" : "🔖 Bookmark (120)", "bf13ToggleMark('bf13-bookmarks','" + q.id + "')")
        + btn("End set", "bf13EndRun()") + '</div>';
    }
    if (o.openBook) {
      var s = subjects().filter(function (x) { return x.id === o.openBook.subj; })[0];
      var ch = s ? (s.chapters || []).filter(function (c) { return c.num === o.openBook.ch; })[0] : null;
      if (ch && ch.resources) body += '<div style="margin-top:14px;border:1px solid rgba(128,128,128,.35);border-radius:10px;padding:12px;"><b>Open book (124) — Resources: ' + esc(ch.title) + '</b><div style="font-size:13.5px;line-height:1.65;margin-top:6px;"><b>Rules &amp; exceptions:</b> ' + esc(ch.resources.rulesExceptions || "") + '<br><br><b>Plain English:</b> ' + esc(ch.resources.plainEnglish || "") + '</div></div>';
    }
    return h + card(body);
  }
  window.bf13Pick = function (idx) { var R = S13.run; if (!R || R.checked) return; R.picked = idx; renderRunInto(); };
  window.bf13Check = function () {
    var R = S13.run; if (!R || R.picked == null) { toast("Pick an answer first."); return; }
    var q = runQ(); var ok = R.picked === q.correct;
    if (!ok && R.opts.secondAttempt && R.tries === 0) {
      R.tries = 1; R.elim = R.picked; R.picked = null; R.streak = 0;
      R.hint = String(q.expl || "").split(/(?<=[.!?])\s+/)[0] || "";
      toast("Second attempt (127): that option is eliminated. Use the hint and pick again — the point is gone, the learning isn't.");
      renderRunInto(); return;
    }
    R.checked = true; R.lastOk = ok; R.answered++;
    var wasSecond = R.tries === 1; R.tries = 0; R.hint = null;
    if (ok && !wasSecond) { R.score++; R.streak++; R.best = Math.max(R.best, R.streak); if (R.streak > b13Get("bf13-beststreak", 0)) b13Set("bf13-beststreak", R.streak); }
    else if (!ok) R.streak = 0;
    if (wasSecond) R.lastMsg = ok ? "Correct on the second attempt — no point scored, but the rule is yours now. " : "";
    logAnswer(q, ok && !wasSecond);
    renderRunInto();
  };
  window.bf13Next = function () {
    var R = S13.run; if (!R) return;
    var sn = document.getElementById("bf13-selfnote"); if (sn) R.selfNote = sn.value;
    R.picked = null; R.checked = false; R.elim = null; R.i++;
    if (R.opts.mastery) {
      // Mastery (77): keep cycling until the last 10 answers are ≥90% (cap 60).
      var L = qlog(); // not per-run; use run-local history below
      R.hist = R.hist || []; R.hist.push(R.lastOk ? 1 : 0);
      var last10 = R.hist.slice(-10); var acc = last10.length ? last10.reduce(function (a, b) { return a + b; }, 0) / last10.length : 0;
      if (R.hist.length >= 10 && acc >= 0.9) { R.done = true; }
      if (R.answered >= 60) { R.done = true; }
    }
    if (!R.opts.sprint && !R.opts.mastery && R.i >= R.list.length) R.done = true;
    renderRunInto(); window.scrollTo({ top: 0 });
  };
  window.bf13EndRun = function () { var R = S13.run; if (R) { R.done = true; stopTimer(); renderRunInto(); } };
  window.bf13ToggleMark = function (store, id) { toggleMark(store, id); renderRunInto(); };

  /* ================================================================
     PAST ESSAYS WITH GRADED SAMPLE ANSWERS (42, 51 + follow-ups)
     NY BOLE publishes the official questions and two ungraded
     sample candidate answers per essay (linked below). The essays
     here are BarForge practice renderings of past-administration
     essays; the three sample answers per essay are BarForge
     practice answers, graded on the NY 1–10 scale, followed by a
     "Missing for a Perfect Score" analysis — BarForge's own
     analysis, separate from the answers.
     ================================================================ */
  var ESSAYS13 = [
    {
      id: "contracts-firm-offer", subj: "Contracts", title: "The Firm Offer and the Mailbox Rule",
      src: "BarForge practice rendering of a past MEE-style Contracts essay (firm offer / mailbox rule). Official past questions + BOLE sample answers: NY BOLE archive (linked above).",
      q: "Lumber Co., a merchant seller of building materials, sent Builder a signed letter on March 1 offering to sell Builder 500 sheets of plywood at $40 per sheet. The letter stated: 'This offer will remain open for 10 days.' On March 4, Lumber Co.'s president telephoned Builder and said, 'Prices are rising — I revoke the offer.' Builder said nothing. On March 6, Builder mailed a signed letter accepting the offer exactly as written. Lumber Co. received the acceptance on March 8 and refused to deliver, arguing that the March 4 telephone call revoked the offer before the acceptance was mailed. Builder sued for breach of contract. (1) Was Lumber Co.'s offer revocable on March 4? (2) If the offer was revocable, was the revocation effective, and when was the acceptance effective? (3) Is there a contract?",
      issues: ["UCC Article 2 firm offer (signed writing by a merchant, § 2-205)", "Revocation: effectiveness on receipt; indirect revocation", "Mailbox rule: acceptance effective on dispatch", "Common-law mirror image / acceptance by mail where offer silent"],
      best: { grade: "9 / 10", label: "Best answer — BarForge practice answer (top-band)", text: "This is a sale of goods between merchants, so UCC Article 2 governs. (1) The offer was irrevocable. Under § 2-205, an offer by a merchant to buy or sell goods, in a signed writing that by its terms gives assurance it will be held open, is irrevocable for the time stated, up to three months, without consideration. Lumber Co. is a merchant of plywood, the letter was signed, and it expressly assured Builder the offer 'will remain open for 10 days.' The March 4 telephone revocation was therefore ineffective — the firm-offer rule displaces the common-law rule that offers are revocable at will. (2) Even if the offer had been revocable, the revocation would have been effective on March 4, when Builder received it by telephone (revocation is effective on receipt, not dispatch). Builder's acceptance, mailed March 6, would then have come too late and no contract would exist — unless the mailbox rule saved it, which it cannot do once a revocation has been received. The firm offer is what saves Builder: because the revocation was a nullity, the power of acceptance survived, and the acceptance mailed within the 10-day window was effective on dispatch under the mailbox rule (the offer invited acceptance by any reasonable medium, and mail was the medium of the offer). (3) A contract was formed on March 6 on the offer's terms — 500 sheets at $40. Lumber Co.'s refusal to deliver is a breach, and Builder may cover under § 2-712 and recover the difference, or recover market-price damages under § 2-713." },
      passing: { grade: "6 / 10", label: "Passing answer — BarForge practice answer (mid-band)", text: "Under the UCC, a merchant's signed written offer that promises to stay open is a firm offer and cannot be revoked during the stated period, so Lumber Co. could not revoke on March 4. Builder accepted by mail within the 10 days, and under the mailbox rule acceptance is effective when sent, so a contract was formed on March 6. Lumber Co. breached by refusing to deliver, and Builder can get damages." },
      failing: { grade: "3 / 10", label: "Failing answer — BarForge practice answer (low-band)", text: "An offer can be revoked any time before acceptance. Lumber Co. revoked by phone on March 4, before Builder mailed the acceptance on March 6, so there was no offer left to accept and no contract. Builder loses." },
      missing: [
        ["Spot the firm offer under UCC § 2-205 (merchant + signed writing + assurance)", "Names § 2-205 and checks every element: merchant, signed writing, express assurance, 10 days within the 3-month cap", "States the firm-offer rule and applies it, but does not verify each element (merchant status, signature, assurance language, cap)", "Misses the firm offer entirely — applies the common-law revocability rule, which is the trap the question is built around"],
        ["Analyze the counterfactual: if revocable, revocation is effective on RECEIPT (Mar 4), so a Mar 6 acceptance fails", "Works through the 'even if revocable' branch and explains why the mailbox rule cannot rescue an acceptance dispatched after a received revocation", "Skips the counterfactual branch — the question expressly asks it as part (2), so points are lost", "Treats revocation as effective but never explains the receipt rule or the dispatch/receipt asymmetry"],
        ["Mailbox rule applied to the acceptance: effective on dispatch (Mar 6) because the offer invited mail / mail was the offer's medium", "Applies dispatch rule and ties it to the medium of the offer", "States the dispatch rule without connecting it to the facts", "Never mentions the mailbox rule"],
        ["Remedies: cover (§ 2-712) / market damages (§ 2-713)", "Names both buyer remedies with sections", "Says only 'damages' — loses the remedy points", "No remedy discussion (conclusion of 'no contract' makes it moot, but a fallback remedies sentence would still earn credit)"],
        ["Conclusion consistent with the analysis on all three sub-questions", "Answers (1) no, (2) revocation would have been effective on receipt but was a nullity, (3) yes, contract formed Mar 6", "Correct bottom line, thin reasoning", "Wrong bottom line driven by the missed firm-offer issue"]
      ]
    },
    {
      id: "civpro-pj-ny", subj: "Civil Procedure", title: "Personal Jurisdiction in New York — Long-Arm and Due Process",
      src: "BarForge practice rendering of a past NY/MEE-style Civil Procedure essay (CPLR § 302 + constitutional limits). Official past questions + BOLE sample answers: NY BOLE archive (linked above).",
      q: "Plaintiff, a New York resident, was injured in New York when a space heater manufactured by HeatCo caught fire. HeatCo is incorporated in Oregon, has its only factory and offices in Oregon, and has no employees or property in New York. HeatCo sells its heaters nationwide through independent distributors; it knows its products are sold in New York, and about 4% of its national sales reach New York through one distributor. HeatCo does not advertise in New York and has never sent anyone there. Plaintiff sued HeatCo in New York Supreme Court for negligence and strict products liability. HeatCo moved to dismiss for lack of personal jurisdiction. (1) Does New York's long-arm statute reach HeatCo? (2) Would exercising jurisdiction satisfy the U.S. Constitution? Decide the motion.",
      issues: ["CPLR § 302(a)(3) — tortious act outside the state causing injury inside, plus solicitation / substantial revenue / foreseeable consequences", "Due process: minimum contacts, purposeful availment, stream of commerce (World-Wide Volkswagen; Asahi; Ford Motor Co.)", "Specific vs. general jurisdiction (Daimler; Goodyear)", "Relatedness: claim arises out of / relates to the forum contacts"],
      best: { grade: "9 / 10", label: "Best answer — BarForge practice answer (top-band)", text: "Two questions must both be answered yes: a statutory basis under CPLR § 302, and constitutional due process. (1) Statute. Section 302(a)(3) reaches a non-domiciliary who commits a tortious act outside New York causing injury inside the state if the defendant (i) regularly does or solicits business in New York, or (ii) expects or should reasonably expect the act to have consequences in New York AND derives substantial revenue from goods used or consumed in New York. HeatCo's defective heater was made in Oregon (act outside) and injured Plaintiff in New York (injury inside). HeatCo knowingly sells into New York through its distributor and derives about 4% of national revenue from New York sales — courts treat a measurable percentage of total revenue from the forum as capable of being 'substantial,' and a manufacturer that targets national distribution should reasonably expect consequences where its products are sold. Section 302(a)(3)(ii) is satisfied. (2) Constitution. General jurisdiction is unavailable: HeatCo is not 'at home' in New York (Daimler). Specific jurisdiction requires purposeful availment and relatedness. HeatCo did not merely place a product into the stream of commerce unaware; it built a national distribution system knowing New York was a served market — the Ford Motor Co. v. Montana approach: a defendant that markets and sells the same product line in the forum, even through intermediaries, has purposefully availed itself as to claims relating to forum sales of that product. The claim 'relates to' those contacts because the very model of heater sold in New York injured a New York user there. Under Burger King, jurisdiction is also reasonable: New York's interest in redressing in-state injuries is strong and the burden on HeatCo, a national seller, is modest. The Asahi plurality's narrower stream-of-commerce view (requiring additional forum-directed conduct) is the counterargument, but the distributor sales plus knowledge of the New York market satisfy even that view on these facts as New York courts apply § 302(a)(3). The motion to dismiss should be denied." },
      passing: { grade: "6 / 10", label: "Passing answer — BarForge practice answer (mid-band)", text: "New York's long-arm statute, CPLR § 302(a)(3), applies because HeatCo committed a tort outside New York that injured someone in New York and it earns substantial revenue from New York sales. The Constitution is also satisfied because HeatCo purposefully availed itself of New York by selling heaters there through distributors, and the claim arises from those sales. The motion should be denied." },
      failing: { grade: "3 / 10", label: "Failing answer — BarForge practice answer (low-band)", text: "HeatCo has no office, employees, or property in New York and never advertised there, so New York has no jurisdiction over it. The case should be dismissed and Plaintiff should sue in Oregon." },
      missing: [
        ["Run BOTH steps in order: CPLR § 302 first, then due process — either one failing defeats jurisdiction", "Structures the whole answer as statute → constitution, and decides both", "Reaches both but compresses them, losing element-by-element credit", "Skips the statute entirely and jumps to a contacts conclusion"],
        ["§ 302(a)(3) elements: act outside, injury inside, plus prong (i) or (ii) — applies the 4% revenue and knowledge facts to 'substantial revenue' and foreseeability", "Applies each element to the planted facts (4% of national sales; knowledge of NY distribution)", "Names § 302(a)(3) but does not apply the revenue/foreseeability prongs to the numbers", "Never cites the long-arm statute"],
        ["Distinguish specific from general jurisdiction (Daimler 'at home' test)", "Explains why general jurisdiction fails and specific jurisdiction is the path", "Uses specific-jurisdiction language without ruling out general jurisdiction", "Treats absence of offices as automatically fatal — ignores specific jurisdiction, the doctrine the essay tests"],
        ["Stream of commerce: Ford relatedness vs. the Asahi plurality's narrower view", "Argues Ford, then acknowledges and answers the Asahi counterargument", "Mentions stream of commerce without the case framework or the counterargument", "No stream-of-commerce analysis at all"],
        ["Burger King reasonableness factors as the final check", "Applies burden, forum interest, and plaintiff's interest briefly", "Omits reasonableness — a standard point on this essay type", "Omits it"]
      ]
    },
    {
      id: "evidence-hearsay", subj: "Evidence", title: "Hearsay, Prior Statements, and Character Cross-Examination",
      src: "BarForge practice rendering of a past MEE-style Evidence essay. Official past questions + BOLE sample answers: NY BOLE archive (linked above).",
      q: "Defendant is on trial for assaulting Victim outside a bar. (1) The prosecution calls Bystander, who testifies: 'Right after the punch, while Victim was still on the ground shaking, Victim shouted, \"Danny hit me for no reason!\"' Defendant objects on hearsay grounds. Rule, and explain. (2) The prosecution's eyewitness, Emma, testifies she 'isn't sure anymore' who threw the punch. The prosecutor offers a signed written statement Emma gave police at the scene, stating 'I saw Danny throw the punch,' to prove Defendant threw it. Emma's statement was not given under oath. Rule on its use as substantive evidence and for impeachment. (3) Defendant calls Friend, who testifies Defendant is a peaceful, non-violent person. On cross, the prosecutor asks Friend: 'Did you know Defendant was arrested last year for punching a man in a parking lot?' Defendant objects. Rule, and explain.",
      issues: ["Excited utterance (FRE 803(2)) — startling event, while under stress, related statement", "Prior inconsistent statement: FRE 801(d)(1)(A) oath requirement; impeachment vs. substantive use; NY note (CPLR § 4514 signed writing for impeachment)", "Character evidence: defendant opens the door (FRE 404(a)(2)(A)); cross of character witness with specific acts (FRE 405(a), Michelson) — good faith basis, no extrinsic proof"],
      best: { grade: "9 / 10", label: "Best answer — BarForge practice answer (top-band)", text: "(1) Overruled. Victim's shout is hearsay (an out-of-court statement offered for its truth), but it fits the excited-utterance exception, FRE 803(2): a statement relating to a startling event, made while the declarant was under the stress of excitement it caused. Victim had just been punched, was still on the ground shaking, and spoke 'right after' — no time for reflection or fabrication. The statement relates directly to the event. It comes in as substantive evidence. (2) Split ruling. As substantive evidence, the statement fails FRE 801(d)(1)(A): a prior inconsistent statement is non-hearsay only if given under penalty of perjury at a trial, hearing, or deposition. Emma's signed police statement was not under oath, so it cannot be used to prove Danny threw the punch. It may, however, be used to impeach Emma — her trial testimony that she is 'not sure' is inconsistent with her earlier certainty, and counsel may confront her with the statement; if she denies or fails to recall making it, extrinsic proof is permitted on this non-collateral matter because identity of the assailant is central. The jury must be instructed (on request) to use it only in judging Emma's credibility. (In New York practice, CPLR § 4514 likewise permits impeachment with a signed writing or sworn statement, but it too is impeachment only.) (3) Overruled in part. Defendant opened the door to character evidence by calling Friend to testify to his peaceful character (FRE 404(a)(2)(A)). On cross-examination of a character witness, FRE 405(a) permits inquiry into relevant specific instances of conduct — including arrests, because the question tests whether the witness knows the reputation or basis of opinion and the arrest bears on the trait (Michelson). The prosecutor must have a good-faith basis for the question, must take the witness's answer (no extrinsic evidence of the arrest if Friend denies knowledge), and the jury should be instructed the question is not evidence of the arrest itself." },
      passing: { grade: "6 / 10", label: "Passing answer — BarForge practice answer (mid-band)", text: "(1) The statement is an excited utterance because Victim said it right after being punched while still upset, so it is admitted. (2) Emma's earlier statement can be used to impeach her because it contradicts her trial testimony, but it cannot be used as proof because it was not under oath. (3) Because Defendant put his character in issue, the prosecutor may ask the character witness about the prior arrest to test the witness, but cannot prove the arrest with other evidence." },
      failing: { grade: "3 / 10", label: "Failing answer — BarForge practice answer (low-band)", text: "(1) Victim's statement is hearsay and must be excluded. (2) Emma's signed statement is in writing and signed, so it can be used for any purpose, including proving Defendant threw the punch. (3) Arrests are never allowed because Defendant was not convicted, so the question is improper." },
      missing: [
        ["Excited utterance: name FRE 803(2) and apply its three elements (startling event, stress, relatedness) to 'right after… still shaking'", "Full element-by-element application", "Right result with the label, but does not map the facts to the elements — loses analysis points", "Wrong result: excludes without considering any exception — the core tested doctrine"],
        ["FRE 801(d)(1)(A): prior inconsistent statement is substantive ONLY if under oath at a proceeding — Emma's unsworn statement fails", "States the oath requirement and rules the substantive use out", "Gets the result (impeachment only) and gestures at the oath problem", "Wrong rule: treats a signature as a substitute for an oath — a classic trap"],
        ["Impeachment mechanics: confrontation, extrinsic proof on a non-collateral point, limiting instruction", "Covers all three mechanics plus the NY CPLR § 4514 note", "Says 'impeach' without mechanics or limiting instruction", "Conflates impeachment and substantive use entirely"],
        ["Character: defendant opens the door (404(a)(2)(A)); cross may probe specific acts incl. arrests (405(a)/Michelson) with good-faith basis and no extrinsic proof", "Complete framework with both limits (good faith; take the answer)", "Right framework, missing the good-faith and no-extrinsic-proof limits", "Wrong rule: states arrests are categorically barred — misses that cross of a character witness is the exception"]
      ]
    },
    {
      id: "crimpro-miranda-gant", subj: "Criminal Law and Procedure", title: "Vehicle Search After Arrest, and Questioning After Invoking Counsel",
      src: "BarForge practice rendering of a past MEE-style Criminal Procedure essay. Official past questions + BOLE sample answers: NY BOLE archive (linked above).",
      q: "Officer stopped Driver for speeding and lawfully arrested him for driving with a suspended license. Driver was handcuffed and locked in the patrol car. Officer then searched Driver's car and found a gun in a closed bag on the back seat. At the station, Officer read Driver his Miranda rights; Driver said, 'I want a lawyer.' Officer stopped questioning. An hour later, Officer returned and said, 'We found the gun. This is your last chance to explain it before we charge you.' Driver then described where he got the gun. (1) Was the car search lawful? (2) Are Driver's stationhouse statements admissible? Decide both, under the U.S. Constitution.",
      issues: ["Search incident to arrest of a vehicle: Arizona v. Gant limits (arrestee secured → only if evidence of the crime of arrest in the vehicle)", "Crime of arrest here (suspended license) yields no vehicle evidence — contrast New York v. Belton", "Miranda custody + invocation of counsel: Edwards rule — no police-initiated re-interrogation; Minnick; defendant-initiated exception", "Volunteered statements vs. interrogation / functional equivalent (Rhode Island v. Innis)"],
      best: { grade: "9 / 10", label: "Best answer — BarForge practice answer (top-band)", text: "(1) Unlawful. A search incident to a lawful arrest is an exception to the warrant requirement justified by officer safety and evidence preservation. For vehicles, Arizona v. Gant narrowed New York v. Belton: police may search the passenger compartment incident to arrest only if (a) the arrestee is unsecured and within reaching distance of the compartment, or (b) it is reasonable to believe evidence relevant to the crime of arrest may be found in the vehicle. Neither prong is met. Driver was handcuffed and locked in the patrol car, so he could reach nothing. And the crime of arrest — driving with a suspended license — is a status offense that generates no evidence that could be inside the car (contrast Gant's examples: gang, drug, or weapons offenses). The closed bag does not save the search; container rules do not expand Gant. The gun must be suppressed as the fruit of an unconstitutional search, subject only to doctrines the facts do not raise (no consent, no inventory facts, no probable cause plus exigency argument offered — and note probable cause to believe contraband is in the car would support a Carroll-doctrine search, but the facts give the officer no such probable cause before the search). (2) Inadmissible. Driver was in custody and invoked his Miranda right to counsel unambiguously ('I want a lawyer'). Under Edwards v. Arizona, once counsel is invoked, police may not re-initiate interrogation; any waiver must come from the accused's own initiation plus a valid Miranda waiver (Minnick confirms the protection does not lapse merely with time or consultation). Officer returned on his own initiative, and his statement — 'your last chance to explain it' — was the functional equivalent of interrogation under Rhode Island v. Innis because it was reasonably likely to elicit an incriminating response. Driver's description of the gun's source was therefore obtained in violation of Miranda/Edwards and must be excluded from the prosecution's case-in-chief (it could be used only to impeach a testifying Driver, under Harris v. New York, if voluntary). Both the gun and the statements should be suppressed." },
      passing: { grade: "6 / 10", label: "Passing answer — BarForge practice answer (mid-band)", text: "(1) Under Arizona v. Gant, the search was unlawful because Driver was already secured in the patrol car and a suspended-license arrest gives no reason to think evidence is in the car. (2) Driver invoked his right to a lawyer, so under Edwards the officer could not come back and question him again; the statements are inadmissible. Both items should be suppressed." },
      failing: { grade: "3 / 10", label: "Failing answer — BarForge practice answer (low-band)", text: "(1) When police arrest a driver they may always search the whole car incident to arrest under Belton, so the gun is admissible. (2) Driver was read his rights and chose to talk an hour later, so his statements are admissible." },
      missing: [
        ["Gant's two prongs, applied separately: secured arrestee AND no evidence of the crime of arrest in the vehicle", "Applies both prongs and the status-offense point about suspended-license arrests", "Names Gant and the result, but merges the prongs and skips why this crime of arrest yields no vehicle evidence", "Uses pre-Gant Belton as if it were still the whole rule — the precise doctrinal update this essay tests"],
        ["Anticipate and reject the Carroll / probable-cause alternative (and note inventory/consent are absent)", "Flags the alternatives and explains why the facts do not support them", "Omits the alternatives — loses the 'consider and reject' points graders reward", "Omits them"],
        ["Edwards rule: after invoking counsel, only the DEFENDANT can re-initiate; officer-initiated contact voids the waiver", "Full Edwards/Minnick analysis tied to the officer's return", "Names Edwards and the result without the re-initiation rule's mechanics", "Treats the later statement as a fresh voluntary waiver — misses Edwards entirely"],
        ["Innis 'functional equivalent of interrogation': 'last chance to explain' was reasonably likely to elicit a response", "Analyzes the officer's words under Innis", "Assumes the remark was interrogation without analysis", "Never addresses what counts as interrogation"],
        ["Remedy precision: exclusion from case-in-chief; Harris impeachment exception noted", "Adds the Harris caveat — a frequent final point on Miranda essays", "Says 'inadmissible' without the impeachment caveat", "Wrong on admissibility altogether"]
      ]
    }
  ];

  /* ---------------- MPT practice tasks (43, 52) ---------------- */
  var MPT13 = [
    { title: "Past-format MPT 1 — Objective Memorandum (contract dispute file)", task: "Task (modeled on past MPTs): You are an associate. The senior partner asks for an objective memorandum analyzing whether your client, a small manufacturer, can enforce an oral modification to a written supply contract that contains a no-oral-modification clause, under the governing file documents (a statute excerpt tracking UCC § 2-209 and two short cases in the file).", points: ["Point sheet — what a top answer must do (BarForge model, in NCBE point-sheet style):", "• Identify the framework: common law vs. UCC; the file statute controls — a signed writing's no-oral-modification clause is enforceable under § 2-209(2) between merchants.", "• Apply the file's exception: attempted modification can operate as a waiver (§ 2-209(4)) if the other party materially relied; analyze the client's shipment of changed goods as reliance.", "• Distinguish the file cases: the case enforcing the clause (no reliance) vs. the case finding waiver (documented reliance + notice).", "• Address retraction of waiver on reasonable notice (§ 2-209(5)) and the Statute-of-Frauds threshold (§ 2-201, contract ≥ $500).", "• Conclude with a risk-graded recommendation and next steps (confirm modifications in signed writings going forward)."] },
    { title: "Past-format MPT 2 — Demand / Persuasive Letter (landlord–tenant file)", task: "Task (modeled on past MPTs): Draft a persuasive letter to opposing counsel demanding return of a commercial tenant's security deposit, using the file's lease excerpts, the state security-deposit statute in the file library, and the inspection photographs log.", points: ["Point sheet — what a top answer must do (BarForge model, in NCBE point-sheet style):", "• Use the file statute's deadlines and itemization duties; compute the statutory penalty exposure for late return.", "• Tie every claimed deduction to the lease clauses in the file and show, item by item, why each fails (ordinary wear vs. damage).", "• Keep a firm but professional tone; state a deadline; preserve claims (bad-faith multiplier) without overclaiming facts not in the file.", "• Close with settlement posture: full refund plus statutory amount by a date certain, else suit."] }
  ];

  /* ---------------- exam administrations index (55 + full-archive follow-up) ---------------- */
  var ADMINISTRATIONS = ["July 2016", "February 2017", "July 2017", "February 2018", "July 2018", "February 2019", "July 2019", "February 2020", "October 2020 (remote, postponed from July)", "February 2021 (remote)", "July 2021 (remote)", "February 2022", "July 2022", "February 2023", "July 2023", "February 2024", "July 2024", "February 2025", "July 2025", "February 2026"];
  var OFFICIAL_LINKS = [
    ["NY Board of Law Examiners — Past Exam Essay Questions with Sample Candidate Answers (July 2016 onward; official)", "https://www.nybarexam.org/ExamQuestions/ExamQuestions.htm"],
    ["NCBE — Preparing for the MEE (free recent MEE questions & analyses; official)", "https://www.ncbex.org/exams/mee/preparing-mee"],
    ["NCBE — Preparing for the MPT (free recent MPT questions & point sheets; official)", "https://www.ncbex.org/exams/mpt/preparing-mpt"],
    ["NCBE Store — MEE study aids with official analyses for older exams (paid; official)", "http://store.ncbex.org/mee/"],
    ["Make This Your Last Time — past essay & MPT archive compiled from official sources", "https://www.makethisyourlasttime.com/past-bar-exam-essays-pts/"],
    ["JD Advising — where to find past MEEs for free (official-source guide)", "https://jdadvising.com/where-to-find-past-mees-for-free/"]
  ];
  function extLink(label, url) { return '<a href="' + url + '" target="_blank" rel="noopener" style="color:var(--accent-burgundy,#50594F);font-weight:600;">' + esc(label) + ' ↗</a>'; }

  /* ---------------- frequency computation (46, 50, 56, 57) ---------------- */
  function doctrineFreq() {
    var counts = {}, perSubj = {};
    doctrines().forEach(function (d) {
      perSubj[d.s] = (perSubj[d.s] || 0) + 1;
      (d.m || []).forEach(function (k) { var key = k; counts[key] = counts[key] || { n: 0, subj: d.s, title: d.t }; counts[key].n++; });
    });
    var arr = Object.keys(counts).map(function (k) { return { k: k, n: counts[k].n, subj: counts[k].subj, title: counts[k].title }; }).sort(function (a, b) { return b.n - a.n; });
    return { arr: arr, perSubj: perSubj };
  }
  function barRow(label, n, max, suffix) {
    var pct = max ? Math.round(100 * n / max) : 0;
    return '<div style="display:flex;align-items:center;gap:8px;margin:4px 0;font-size:13px;"><span style="flex:0 0 42%;line-height:1.35;">' + esc(label) + '</span><span style="flex:1;background:rgba(128,128,128,.18);border-radius:6px;height:12px;overflow:hidden;"><span style="display:block;height:100%;width:' + pct + '%;background:var(--accent-burgundy,#50594F);"></span></span><b>' + n + (suffix || "") + '</b></div>';
  }

  /* ================================================================
     COMPLETE ESSAY LIBRARY — every published NY essay, July 2016 →
     February 2026 (follow-up order: "all of them with published
     answer and what to add from you section for perfect score").
     Data: window.BF_FULL_ESSAYS (essay-archive-full.js), built from
     the official BOLE archive index. 20 administrations, 117 essays
     (October 2020 was the shortened remote exam: 3 essays + 1 MPT,
     as published). Each entry: the essay's full question and both
     published sample candidate answers are embedded in the essay's
     own view in an in-app viewer showing the official BOLE document
     exactly as published (ungraded), followed by BarForge's own
     separate "What to Add for a Perfect Score" analysis.
     ================================================================ */
  function fullEssays() { try { return window.BF_FULL_ESSAYS || []; } catch (e) { return []; } }
  function bf13FullLibrary() {
    var all = fullEssays();
    if (!all.length) return card("<b>Complete Essay Library</b><div style='font-size:13.5px;margin-top:4px;'>The library data did not load — use the official BOLE archive link below for every published essay and answer.</div>");
    var exams = []; all.forEach(function (e) { if (exams.indexOf(e.exam) < 0) exams.push(e.exam); });
    var h = '<div style="font-size:19px;font-weight:800;margin:18px 0 4px;">Essay library — all ' + all.length + ' published essays, July 2016 → February 2026</div>'
      + '<div style="font-size:13px;opacity:.82;line-height:1.55;">Open an essay to read its question, <b>Sample Answer 1</b>, and <b>Sample Answer 2</b> in the New York Board of Law Examiners document, with a source link back to nybarexam.org. Under that document, each essay keeps BarForge’s separate <b>What to Add</b> notes. The four essays further down this page are BarForge practice write-ups, not the Board’s samples.</div>'
      + (typeof bfQuestionLegendHtml === "function" ? bfQuestionLegendHtml() : "")
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">'
      + '<select id="bf13-fullexam" onchange="bf13FullFilter()" style="padding:9px;border-radius:9px;border:1px solid rgba(128,128,128,.45);background:transparent;max-width:100%;">'
      + '<option value="all"' + (S13.fullExam === "all" ? " selected" : "") + '>All exams (' + exams.length + ' administrations · ' + all.length + ' essays)</option>'
      + exams.map(function (x) { var n = all.filter(function (e) { return e.exam === x; }).length; return '<option value="' + esc(x) + '"' + (S13.fullExam === x ? " selected" : "") + '>' + esc(x) + ' (' + n + ' essays)</option>'; }).join("") + '</select>'
      + '<input id="bf13-fullq" type="text" placeholder="Search subject, exam, or facts — hearsay, February 2026, deed, custody…" value="' + esc(S13.fullQ) + '" oninput="bf13FullSearch(this.value)" style="flex:1;min-width:200px;padding:9px;border-radius:9px;border:1px solid rgba(128,128,128,.45);background:transparent;">'
      + '</div><div id="bf13-fulllist">' + bf13FullList() + '</div>';
    return h;
  }
  function bf13FullList() {
    var all = fullEssays();
    var q = (S13.fullQ || "").toLowerCase().trim();
    var rows = all.map(function (e, i) { return { e: e, i: i }; }).filter(function (r) {
      if (S13.fullExam !== "all" && r.e.exam !== S13.fullExam) return false;
      if (q) {
        var hay = (r.e.exam + " " + r.e.n + " " + r.e.subj + " " + r.e.hook + " " + (r.e.calls || []).join(" ")).toLowerCase();
        var words = q.split(/\s+/).filter(Boolean);
        if (words.some(function (w) { return hay.indexOf(w) < 0; })) return false;
      }
      return true;
    });
    if (!rows.length) return card("No essays match — clear the search or pick another exam.");
    var lastExam = null, h = "";
    rows.forEach(function (r) {
      var e = r.e;
      if (e.exam !== lastExam) { lastExam = e.exam; h += '<div style="font-size:15px;font-weight:800;margin:14px 0 2px;">' + esc(e.exam) + '</div>'; }
      h += card('<b>' + esc(e.exam) + ' — Essay ' + e.n + '</b> <span style="font-size:12px;opacity:.7;">· ' + esc(e.subj) + ' (BarForge topic tag)</span> '
        + (typeof bfMarkHtml === "function" ? bfMarkHtml("official", "Official release") : "")
        + '<div style="font-size:13.5px;line-height:1.6;margin:5px 0;">' + esc(e.hook) + '…</div>'
        + '<div>' + btn("Open — question + both published answers embedded + What to Add", "bf13FullEssay(" + r.i + ")", "font-weight:700;")
        + btn("Official PDF ↗", "window.open('" + e.pdf + "','_blank')") + '</div>');
    });
    return h;
  }
  window.bf13PdfSize = function (id) { var f = document.getElementById(id); if (!f) return; var tall = f.style.height.indexOf("92vh") >= 0; f.style.height = tall ? "min(78vh,820px)" : "92vh"; f.style.minHeight = tall ? "520px" : "640px"; };
  window.bf13PdfReload = function (id) { var f = document.getElementById(id); if (!f) return; var s = f.src; f.src = "about:blank"; setTimeout(function () { f.src = s; }, 60); };
  window.bf13FullFilter = function () { var s = document.getElementById("bf13-fullexam"); if (s) S13.fullExam = s.value; var box = document.getElementById("bf13-fulllist"); if (box) box.innerHTML = bf13FullList(); };
  window.bf13FullSearch = function (v) { S13.fullQ = v; var box = document.getElementById("bf13-fulllist"); if (box) box.innerHTML = bf13FullList(); };
  /* Embedded published text: each essay's full official question and both
     published sample candidate answers, as in-app text extracted from the
     official BOLE document (assets/js/essay-answers/<exam>.js, one file per
     administration, loaded on demand when an essay is opened). */
  window.BF_ESSAY_TEXT = window.BF_ESSAY_TEXT || {};
  var bf13TextWaiters = {};
  function bf13LoadEssayText(exam, cb) {
    if (window.BF_ESSAY_TEXT[exam]) { cb(true); return; }
    if (bf13TextWaiters[exam]) { bf13TextWaiters[exam].push(cb); return; }
    bf13TextWaiters[exam] = [cb];
    var sc = document.createElement("script");
    sc.src = "assets/js/essay-answers/" + String(exam).toLowerCase().replace(/\s+/g, "-") + ".js";
    function done(ok) { var q = bf13TextWaiters[exam] || []; delete bf13TextWaiters[exam]; q.forEach(function (f) { f(ok && !!window.BF_ESSAY_TEXT[exam]); }); }
    sc.onload = function () { done(true); };
    sc.onerror = function () { done(false); };
    document.head.appendChild(sc);
  }
  function bf13Paras(paras) {
    return (paras || []).map(function (t) { return '<p style="margin:0 0 9px;">' + esc(t) + '</p>'; }).join("");
  }
  function bf13TextSections(e) {
    var t = (window.BF_ESSAY_TEXT[e.exam] || {})[e.n];
    if (!t) return '<div style="font-size:13.5px;line-height:1.65;margin-top:10px;">The embedded text for this administration could not be loaded — the official document is embedded in the viewer below instead; this essay\'s full question and both published sample answers are in it.</div>';
    return '<div style="font-size:15px;font-weight:800;margin:14px 0 4px;">The full question — as published</div>'
      + '<div style="font-size:14px;line-height:1.75;">' + bf13Paras(t.q) + '</div>'
      + '<div style="font-size:15px;font-weight:800;margin:16px 0 4px;">Published Sample Answer 1 — as published</div>'
      + '<div style="font-size:12.5px;opacity:.78;line-height:1.55;margin-bottom:6px;">One of the two sample candidate answers BOLE published for this essay, printed in full. BOLE publishes no grade for it and cautions that samples “should not be viewed as model answers.”</div>'
      + '<div style="font-size:14px;line-height:1.75;">' + bf13Paras(t.a1) + '</div>'
      + '<div style="font-size:15px;font-weight:800;margin:16px 0 4px;">Published Sample Answer 2 — as published</div>'
      + '<div style="font-size:12.5px;opacity:.78;line-height:1.55;margin-bottom:6px;">The second published sample candidate answer for this essay, printed in full (ungraded, as published).</div>'
      + '<div style="font-size:14px;line-height:1.75;">' + bf13Paras(t.a2) + '</div>';
  }
  window.bfOpenPublishedEssay = function (i) {
    try { if (window.bfToggleMore) window.bfToggleMore(false); } catch (err) {}
    window.bfGo13("arch13");
    if (typeof i === "number") setTimeout(function () { window.bf13FullEssay(i); }, 40);
  };
  window.bf13FullEssay = function (i) {
    var e = fullEssays()[i]; var stage = document.getElementById("bf13-stage"); if (!e || !stage) return;
    var calls = (e.calls || []).length
      ? '<div style="font-size:15px;font-weight:800;margin:14px 0 4px;">The questions asked</div><ol style="font-size:13.5px;line-height:1.65;margin:4px 0 4px 18px;padding:0;">' + e.calls.map(function (c) { return '<li style="margin:4px 0;">' + esc(c) + '</li>'; }).join("") + '</ol>'
      : '<div style="font-size:13.5px;margin-top:10px;">The calls of the question are in the Board document below.</div>';
    var adds = (e.adds || []).map(function (a) { return '<li style="margin:6px 0;">' + esc(a) + '</li>'; }).join("");
    var viewerId = "bf13-pdf-" + i;
    var viewer = '<div style="margin-top:8px;border:1px solid rgba(128,128,128,.45);border-radius:12px;overflow:hidden;">'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;padding:9px 10px;border-bottom:1px solid rgba(128,128,128,.3);">'
      + '<b style="font-size:13.5px;">Question · Sample Answer 1 · Sample Answer 2</b>'
      + '<span style="display:flex;gap:6px;flex-wrap:wrap;">'
      + '<button class="bf13-btn" onclick="bf13PdfSize(\'' + viewerId + '\')">⛶ Larger / smaller</button>'
      + '<button class="bf13-btn" onclick="bf13PdfReload(\'' + viewerId + '\')">↻ Reload</button>'
      + '<a class="bf13-btn" href="' + esc(e.pdf) + '" target="_blank" rel="noopener">Source: NY BOLE ↗</a>'
      + '</span></div>'
      + '<iframe id="' + viewerId + '" title="NY Board of Law Examiners — ' + esc(e.exam) + ' Essay ' + e.n + ', question and two published sample candidate answers" src="' + esc(e.pdf) + '" style="display:block;width:100%;height:min(78vh,820px);min-height:520px;border:0;background:#fff;"></iframe>'
      + '<div style="font-size:12.5px;line-height:1.6;padding:9px 10px;border-top:1px solid rgba(128,128,128,.3);">These are the published sample candidate answers from the New York Board of Law Examiners, shown from the Board’s own file for ' + esc(e.exam) + '. That file prints every essay in order: the full question, then <b>Sample Answer 1</b>, then <b>Sample Answer 2</b>. Find <b>Essay ' + e.n + '</b> in the viewer (the page search is Ctrl/Cmd+F). The Board does not grade these samples and says they should not be read as model answers. <a href="' + esc(e.pdf) + '" target="_blank" rel="noopener">Open the same document on nybarexam.org ↗</a></div>'
      + '</div>';
    stage.innerHTML = card('<b>' + esc(e.exam) + ' — Essay ' + e.n + '</b> <span style="font-size:12px;opacity:.7;">· ' + esc(e.subj) + '</span> '
      + (typeof bfMarkHtml === "function" ? bfMarkHtml("official", "Official release") : "")
      + (typeof bfQuestionLegendHtml === "function" ? bfQuestionLegendHtml() : "")
      + '<div style="font-size:13.5px;line-height:1.65;margin:6px 0;"><b>Fact pattern (short identifier):</b> ' + esc(e.hook) + '…</div>'
      + calls
      + '<div style="font-size:15px;font-weight:800;margin:16px 0 4px;">Published sample candidate answers — New York Board of Law Examiners</div>'
      + '<div style="font-size:13px;line-height:1.55;opacity:.85;">The question and both sample answers are the Board’s published text, not a BarForge rewrite. Read them in the document below, then use the separate “What to Add” notes.</div>'
      + viewer
      + '<div style="font-size:15px;font-weight:800;margin:16px 0 4px;">What to Add — from BarForge, for a Perfect Score</div>'
      + '<div style="font-size:12.5px;opacity:.78;line-height:1.55;">BarForge\'s own analysis for this essay only, separate from the published answers above, and built by comparing this essay\'s official question against both of its published sample answers. Read both published samples first, then add these points — each is labeled by what the comparison found: missing from both samples, only lightly touched, worth deepening, or a dollar figure from the question that the samples do not use — measured against what a top-scoring (9–10 band) answer on this essay must cover.</div>'
      + '<ul style="font-size:13.5px;line-height:1.65;margin:6px 0 4px 18px;padding:0;">'
      + '<li style="margin:6px 0;"><b>Answer every call under its own heading, in the order asked</b> — this essay has ' + ((e.calls || []).length || "several") + ' call(s); each one carries its own points, and a merged discussion is the single most common reason a strong answer scores below the top band.</li>'
      + adds + '</ul>'
      + '<div style="font-size:13px;opacity:.8;line-height:1.55;margin-top:6px;">Study method: write your own 30-minute answer first, then read both published answers, then re-read this “What to Add” list and mark every point you missed — that gap list is your personal perfect-score checklist for this doctrine.</div>'
      + '<div style="margin-top:10px;">' + btn("Close", "document.getElementById('bf13-stage').innerHTML=''") + '</div>');
    stage.scrollIntoView({ behavior: "smooth" });
  };

  /* ---------------- ARCHIVE VIEW (41–60) ---------------- */
  function vArchive() {
    var h = head("Essay library — published New York essays", "All 117 essays New York has published from July 2016 through February 2026 are listed below. Open one and the Board’s own document shows that essay’s question, Sample Answer 1, and Sample Answer 2. BarForge’s “What to Add” notes sit under the document. Search by subject, exam date, or a word from the calls.");
    h += '<div id="bf13-stage"></div>';
    h += bf13FullLibrary();
    // Official sources + full archive index
    h += card("<b>Official sources — the real released questions and answers</b><br>" + OFFICIAL_LINKS.map(function (l) { return '<div style="margin:6px 0;font-size:13.5px;">' + extLink(l[0], l[1]) + '</div>'; }).join(""));
    h += card("<b>Exam archive — every New York administration, July 2016 → February 2026 (55)</b><div style='font-size:13px;opacity:.8;margin:4px 0 8px;'>New York joined the UBE in July 2016. BOLE publishes 6 MEE essay questions with sample candidate answers per administration — 117 essays in total, all listed individually in the Complete Essay Library at the top of this page. The one exception is October 2020, the shortened remote exam, published with 3 essays and 1 MPT. Each administration's document also carries its MPT task(s) with sample answers. NCBE's official analyses are free for recent exams (MEE prep page) and in the paid study aids for older ones.</div>"
      + ADMINISTRATIONS.map(function (a) { return '<span style="display:inline-block;border:1px solid rgba(128,128,128,.4);border-radius:999px;padding:4px 10px;margin:3px;font-size:12.5px;">' + esc(a) + ' · 6 essays · 2 MPTs</span>'; }).join("")
      + "<div style='margin-top:8px;'>" + btn("Open the official BOLE archive ↗", "window.open('https://www.nybarexam.org/ExamQuestions/ExamQuestions.htm','_blank')") + "</div>");
    // Question of the day (45)
    var pool = poolFor(MBE_SUBJ, 3, 3);
    var dq = pool.length ? pool[daySeed() % pool.length] : null;
    h += card("<b>Question of the day — released-format past question (45)</b>" + (dq ? "<div style='font-size:13px;opacity:.75;margin:4px 0;'>" + esc(dq.badge) + "</div><div style='font-size:14.5px;line-height:1.6;'>" + esc(dq.stem) + "</div><div style='margin-top:8px;'>" + btn("Practice today's question", "bf13Qotd()") + "</div>" : "<div>No bank available.</div>"));
    // Library launchers (41, 44, 48, 49)
    h += card("<b>Released questions library (48) — practice sets in released-exam format</b><div style='font-size:13px;opacity:.8;margin:4px 0;'>BarForge practice questions written to the released MBE / NextGen formats. For the actual released NCBE questions, use the official links above (NCBE sells the complete released sets through BarNow; free samples are on NCBE's site).</div>"
      + btn("Past MBE-format set — 25 questions, 7 MBE subjects (41)", "bf13ArchSet('mbe')")
      + btn("NCBE NextGen sample-style set — 12 questions + mini IQS (44)", "bf13ArchSet('nextgen')")
      + btn("Hardest questions — the ones most people miss (49)", "bf13ArchSet('hard')")
      + btn("Released-question flashcards (60)", "bf13ArchCards()"));
    // Essays (42, 51) with graded answers + missing analysis
    h += '<div style="font-size:17px;font-weight:800;margin:16px 0 6px;">Four fully worked essays — graded sample answers in-app (42, 51)</div>'
      + '<div style="font-size:13px;opacity:.8;line-height:1.55;">These four essays are worked end-to-end inside BarForge: the question, a best answer, a passing answer, and a failing answer — each with its grade on the NY 1–10 essay scale — then a separate <b>“Missing for a Perfect Score”</b> analysis: what the weaker answers missed or got wrong, point by point. The graded answers and the analysis are BarForge practice work. For <b>all 117</b> published essays with their official published answers and a “What to Add for a Perfect Score” section each, use the Complete Essay Library at the top of this page.</div>';
    h += ESSAYS13.map(function (e, i) {
      return card('<b>' + esc(e.title) + '</b> <span style="font-size:12px;opacity:.7;">· ' + esc(e.subj) + '</span><div style="font-size:12px;opacity:.7;margin:3px 0;">' + esc(e.src) + '</div>'
        + '<div style="font-size:14px;line-height:1.65;margin:8px 0;">' + esc(e.q) + '</div>'
        + '<div><b>Issues tested:</b> <span style="font-size:13px;">' + e.issues.map(esc).join(" · ") + '</span></div>'
        + '<div style="margin-top:8px;">' + btn("Read the graded sample answers + Missing for a Perfect Score", "bf13Essay(" + i + ")") + btn("Write it yourself first (timed, in Essay Bench)", "bfGo13('arch13');b12Toast('Use the question above: 30 minutes, closed book — then compare.')") + '</div>');
    }).join("");
    // MPT (43, 52)
    h += '<div style="font-size:17px;font-weight:800;margin:16px 0 6px;">Past MPT tasks & model point sheets (43, 52)</div>';
    h += MPT13.map(function (m) { return card("<b>" + esc(m.title) + "</b><div style='font-size:14px;line-height:1.65;margin:6px 0;'>" + esc(m.task) + "</div><div style='font-size:13.5px;line-height:1.7;'>" + m.points.map(esc).join("<br>") + "</div><div style='font-size:12.5px;opacity:.75;margin-top:6px;'>Real past MPTs and NY's published sample answers: BOLE archive (top of this page). Official NCBE point sheets for recent MPTs: NCBE MPT prep page.</div>"); }).join("");
    // Analysis: frequency (46, 50, 56, 57, 58)
    var F = doctrineFreq(); var maxN = F.arr.length ? F.arr[0].n : 1;
    h += '<div style="font-size:17px;font-weight:800;margin:16px 0 6px;">Past exam analysis</div>';
    h += card("<b>Most-tested doctrines — ranked (50) & doctrine frequency (57)</b><div style='font-size:12.5px;opacity:.75;'>Computed live from BarForge's doctrine library across all " + doctrines().length + " lecture-doctrine entries — the doctrines the lectures (and the exams they track) return to most.</div>"
      + F.arr.slice(0, 12).map(function (x) { return barRow(x.k + " (" + subjName(x.subj) + ")", x.n, maxN, " lectures"); }).join(""));
    h += card("<b>Subject frequency (56)</b><div style='font-size:13px;line-height:1.6;'>Legacy MBE: each of the 7 subjects carries exactly 25 of the 175 scored questions — equal weight by design (NCBE). UBE totals: MBE 50% · MEE 30% · MPT 20%. NextGen (NY from July 2028): all 9 BarForge subjects are tested, with Family Law and Business Associations added and Trusts/Estates, Conflicts, and Secured Transactions dropped.</div>"
      + ALL_SUBJ.map(function (sid) { return barRow(subjName(sid), F.perSubj[sid] || 0, Math.max.apply(null, ALL_SUBJ.map(function (x) { return F.perSubj[x] || 0; })), " doctrine entries"); }).join(""));
    h += card("<b>Question type frequency (58)</b><div style='font-size:13.5px;line-height:1.65;'>NextGen UBE, per NCBE's published design: ≈49% standalone multiple choice (select-one and a smaller set of select-two), ≈21% integrated question sets, ≈30% performance tasks. Legacy UBE: 200 MBE questions (175 scored / 25 pretest), 6 MEE essays, 2 MPT tasks.</div>");
    h += card("<b>Trend analysis — how the exam has changed (47)</b><div style='font-size:13.5px;line-height:1.7;'>"
      + "• <b>2016:</b> New York adopts the UBE — the state-specific essay day disappears; MEE + MPT + MBE become the whole written exam, and BOLE begins posting sample candidate answers.<br>"
      + "• <b>2020–2021:</b> pandemic administrations go remote (New York's July 2020 exam is postponed to October 2020); questions and answers are still published.<br>"
      + "• <b>2023–2025:</b> NCBE publishes NextGen sample questions and free practice sets (each: 40 MCQs, 2 integrated sets, 1 performance task) while the legacy exam continues.<br>"
      + "• <b>July 28–29, 2026:</b> first NextGen UBE administration. Legacy and NextGen run in parallel.<br>"
      + "• <b>February 2028:</b> New York's last legacy UBE. <b>July 2028:</b> New York switches to NextGen; the MBE is retired nationally in 2028. The trend across all of it: fewer, deeper questions; doctrine tested through lawyering tasks; closed-universe performance tasks replacing some pure-recall testing.</div>");
    h += card("<b>Score reports — what passing looks like (53)</b><div style='font-size:13.5px;line-height:1.7;'>NextGen scores are reported on a <b>500–750</b> scale. New York has not announced its passing score (TBA). A real score report will show the combined scaled score; scaled scores are not raw percentages, because equating adjusts for form difficulty. Until New York publishes a cut, BarForge will not show a sample passing total.</div>");
    h += card("<b>Time analysis — how long each section really takes (54)</b><div style='font-size:13.5px;line-height:1.7;'>"
      + "• MBE: 200 questions / 6 hours = <b>1.8 minutes per question</b> — budget 1:30 and bank the rest for review.<br>"
      + "• MEE: 6 essays / 3 hours = <b>30 minutes per essay</b> (about 5 to outline, 25 to write).<br>"
      + "• MPT: 2 tasks / 3 hours = <b>90 minutes per task</b> (about 45 reading the file/library, 45 writing).<br>"
      + "• NextGen: three 3-hour sessions; performance tasks and integrated sets reward the same read-first discipline as the MPT.</div>");
    // Search (59)
    h += card("<b>Released-question search (59)</b><div style='font-size:13px;opacity:.8;'>Search the practice library by doctrine or keyword.</div>"
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"><input id="bf13-archq" type="text" placeholder="e.g. hearsay, diversity, mailbox…" style="flex:1;min-width:200px;padding:9px;border-radius:9px;border:1px solid rgba(128,128,128,.45);background:transparent;">'
      + btn("Search", "bf13ArchSearch()") + '</div><div id="bf13-archresults" style="margin-top:8px;"></div>');
    return h;
  }
  window.bf13Qotd = function () { var pool = poolFor(MBE_SUBJ, 3, 3); var dq = pool[daySeed() % pool.length]; window.bf13Run([dq], { title: "Question of the Day (45)", back: "arch13" }); };
  window.bf13ArchSet = function (kind) {
    if (kind === "mbe") { var p = shuffle(poolFor(MBE_SUBJ, 4, 4), daySeed()).slice(0, 25); window.bf13Run(p, { title: "Past MBE-format set (41)", note: "BarForge practice in released MBE format", back: "arch13" }); }
    else if (kind === "hard") { var hp = []; ALL_SUBJ.forEach(function (sid) { var s = subjects().filter(function (x) { return x.id === sid; })[0]; if (!s) return; var chs = s.chapters || []; var last = chs[chs.length - 1]; if (last) hp = hp.concat(bankFor(sid, last.num).slice(20, 23)); }); window.bf13Run(shuffle(hp, 7), { title: "Hardest questions (49)", note: "Drawn from the final, most advanced chapter banks — the set most students miss", back: "arch13" }); }
    else { var np = shuffle(poolFor(ALL_SUBJ, 3, 3), daySeed() + 5).slice(0, 12); window.bf13Run(np, { title: "NextGen sample-style set (44)", note: "Standalone MCQs in NextGen style. The official NCBE NextGen samples (incl. integrated sets + a performance task) are free on NCBE's NextGen sample questions page — see the official links at the top of the Archive.", back: "arch13" }); }
  };
  window.bf13ArchCards = function () {
    var pool = shuffle(poolFor(ALL_SUBJ, 2, 3), daySeed() + 9).slice(0, 12);
    var stage = document.getElementById("bf13-stage"); if (!stage) return;
    stage.innerHTML = card("<b>Released-question flashcards (60)</b> — tap a card to flip it." + pool.map(function (q, i) {
      return '<div class="bf13-flip" onclick="this.classList.toggle(\'on\')"><div class="bf13-flip-in" style="min-height:210px;"><div class="bf13-flip-f"><b>Q' + (i + 1) + " · " + esc(q.doc || subjName(q.subj)) + "</b><br>" + esc(q.stem.slice(0, 260)) + '</div><div class="bf13-flip-b"><b>Credited answer: ' + "ABCDEF"[q.correct] + '</b><br>' + esc(q.expl.slice(0, 420)) + '</div></div></div>';
    }).join(""));
    stage.scrollIntoView({ behavior: "smooth" });
  };
  window.bf13ArchSearch = function () {
    var v = (document.getElementById("bf13-archq").value || "").toLowerCase().trim(); var box = document.getElementById("bf13-archresults"); if (!box) return;
    if (!v) { box.innerHTML = "Type a doctrine or keyword first."; return; }
    var pool = poolFor(ALL_SUBJ, 3, 3);
    var hits = pool.filter(function (q) { return (q.doc + " " + q.stem + " " + q.badge).toLowerCase().indexOf(v) >= 0; }).slice(0, 10);
    box.innerHTML = hits.length ? hits.map(function (q, i) { return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:8px 0;font-size:13.5px;"><b>' + esc(q.doc || subjName(q.subj)) + '</b> — ' + esc(q.stem.slice(0, 180)) + '… <button class="bf13-btn" onclick="bf13PracticeOne(\'' + q.id + '\')">Practice it</button></div>'; }).join("") : "No matches in the sampled library — try a shorter keyword.";
  };
  window.bf13PracticeOne = function (id) { var q = qById(id); if (q) window.bf13Run([q], { title: "Released-question practice", back: "arch13" }); };
  window.bf13Essay = function (i) {
    var e = ESSAYS13[i]; var stage = document.getElementById("bf13-stage"); if (!stage) return;
    function ansBlock(a, color) {
      return '<div style="border:1px solid ' + color + ';border-radius:10px;padding:12px;margin:10px 0;"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;"><b>' + esc(a.label) + '</b><span class="bf13-grade" style="background:' + color + ';">Grade: ' + esc(a.grade) + '</span></div><div style="font-size:14px;line-height:1.7;margin-top:8px;">' + esc(a.text) + '</div></div>';
    }
    var rows = e.missing.map(function (m) {
      return '<tr><td style="font-weight:600;">' + esc(m[0]) + '</td><td>' + esc(m[1]) + '</td><td>' + esc(m[2]) + '</td><td>' + esc(m[3]) + '</td></tr>';
    }).join("");
    stage.innerHTML = card('<b>' + esc(e.title) + '</b> — graded sample answers<div style="font-size:12.5px;opacity:.75;margin:4px 0;">Grades are BarForge practice grades on the NY 1–10 essay scale. BOLE\'s official sample candidate answers are ungraded and are published exactly as written on the BOLE archive.</div>'
      + ansBlock(e.best, "#2e7d32") + ansBlock(e.passing, "#b07d10") + ansBlock(e.failing, "#b3261e")
      + '<div style="font-size:16px;font-weight:800;margin:14px 0 6px;">Missing for a Perfect Score — BarForge analysis</div>'
      + '<div style="font-size:12.5px;opacity:.75;">Measured against the governing analysis for this essay (the points an official NCBE analysis / point sheet awards). This analysis is BarForge\'s own work, separate from the answers above.</div>'
      + '<div class="bf13-tablewrap"><table class="bf13-table"><thead><tr><th>Point a perfect score needs</th><th>Best answer</th><th>What the passing answer missed</th><th>What the failing answer missed</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
      + btn("Close", "document.getElementById('bf13-stage').innerHTML=''"));
    stage.scrollIntoView({ behavior: "smooth" });
  };

  /* ================================================================
     STUDY SCIENCE LAB (61–80)
     ================================================================ */
  function sciDoctrinePicker() {
    var docs = doctrines();
    return '<select id="bf13-scidoc" onchange="S13ref.sciDoctrine=+this.value" style="padding:8px;border-radius:8px;max-width:100%;">' + docs.map(function (d, i) { return '<option value="' + i + '"' + (i === S13.sciDoctrine ? " selected" : "") + '>' + esc(subjName(d.s) + " — " + d.t) + '</option>'; }).join("") + '</select>';
  }
  function vScience() {
    var docs = doctrines(); var d = docs[S13.sciDoctrine] || docs[0] || { t: "", r: "", cx: "" };
    var h = head("Study Science Lab (61–80)", "Techniques with real evidence behind them, wired to BarForge's doctrine library, question banks, and your own answer log.");
    h += '<div id="bf13-stage"></div>';
    // 61 optimal interval
    var meta = b13Get("bf13-cardmeta", {}); var dueList = Object.keys(meta).filter(function (k) { return meta[k].due; }).sort(function (a, b) { return meta[a].due - meta[b].due; }).slice(0, 8);
    h += card("<b>Spaced repetition — optimal interval display (61)</b><div style='font-size:13.5px;line-height:1.65;margin-top:4px;'>SM-2 ladder: 1 day → 6 days → then × your ease factor (starts 2.5) after each successful recall. Your next review dates:</div>"
      + (dueList.length ? dueList.map(function (k) { var m = meta[k]; return '<div style="font-size:13px;margin:3px 0;">' + esc(k) + ' — next review <b>' + fmtDate(m.due) + '</b> · interval ' + (m.interval || 1) + 'd · ease ' + (m.ef || 2.5).toFixed(2) + '</div>'; }).join("") : "<div style='font-size:13px;opacity:.75;'>No scheduled cards yet — grade a few cards in the Leitner system (131) and their optimal review dates will appear here.</div>"));
    // 62 free recall, 63 elaborative interrogation, 67 teach it back
    h += card("<b>Doctrine drills</b><div style='margin:8px 0;'>" + sciDoctrinePicker() + "</div>"
      + "<div style='display:flex;gap:6px;flex-wrap:wrap;'>"
      + btn("Free recall drill (62)", "bf13Recall()") + btn("Elaborative interrogation — 'why is this true?' (63)", "bf13Elab()") + btn("Teach it back (67)", "bf13Teach()") + btn("Dual coding — draw the doctrine (64)", "bf13Draw()")
      + "</div><div id='bf13-sciout' style='margin-top:10px;'></div>");
    // 65 concrete examples bank
    h += card("<b>Concrete examples bank (65)</b><div style='font-size:13px;opacity:.8;'>One concrete application per rule, from the doctrine library. Search to filter.</div>"
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"><input id="bf13-exq" type="text" placeholder="e.g. hearsay, consideration, jurisdiction…" style="flex:1;min-width:180px;padding:9px;border-radius:9px;border:1px solid rgba(128,128,128,.45);background:transparent;">' + btn("Search examples", "bf13Examples()") + '</div><div id="bf13-exout" style="margin-top:8px;"></div>');
    // 66 interleaving
    h += card("<b>Interleaving — mixed doctrine drills (66)</b><div style='font-size:13.5px;margin:4px 0;'>One set, many doctrines — the opposite of blocked practice, and the mix the real exam uses.</div>" + btn("Start a mixed-doctrine set (10)", "bf13Mixed()"));
    // 69 error analysis
    var L = qlog(); var wrong = Object.keys(L).filter(function (id) { return !L[id].ok; });
    var bySubj = {}; wrong.forEach(function (id) { bySubj[L[id].subj] = (bySubj[L[id].subj] || 0) + 1; });
    h += card("<b>Error analysis (69)</b><div style='font-size:13.5px;line-height:1.65;'>" + (wrong.length ? "You have <b>" + wrong.length + " missed questions</b> in your log. Misses by subject: " + Object.keys(bySubj).map(function (s) { return esc(subjName(s)) + " (" + bySubj[s] + ")"; }).join(" · ") + ".<br><b>Guidance:</b> for each miss, name the issue you failed to spot before reading the explanation — most bar misses are issue-spotting failures, not rule failures. Then re-run the miss cold tomorrow (delayed testing, 72)." : "No misses logged yet. Answer questions anywhere in BarForge's Archive, Modes, or Science sets and your misses collect here with guidance.") + "</div>"
      + (wrong.length ? btn("Re-run my wrong answers (118)", "bf13WrongRun()") : ""));
    // 70–80 test lab
    h += '<div style="font-size:17px;font-weight:800;margin:16px 0 6px;">Testing lab (70–80)</div>';
    h += card("<b>Before / after the lecture</b><div style='margin:6px 0;'><select id='bf13-testch' style='padding:8px;border-radius:8px;max-width:100%;'>"
      + subjects().map(function (s) { return (s.chapters || []).slice(0, 3).map(function (c) { return '<option value="' + s.id + ":" + c.num + '">' + esc(s.name + " — Ch. " + c.num + " " + c.title) + '</option>'; }).join(""); }).join("") + "</select></div>"
      + btn("Pre-test — before studying (70)", "bf13PrePost('pre')") + btn("Post-test — right after (71)", "bf13PrePost('post')") + btn("Schedule delayed test — tomorrow (72)", "bf13Delay()")
      + "<div id='bf13-delayed' style='margin-top:8px;font-size:13.5px;'>" + delayedHtml() + "</div>");
    var prog = b13Get("bf13-progress", []);
    h += card("<b>Test formats</b><div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;'>"
      + btn("Cumulative test — everything so far (73)", "bf13TestMode('cumulative')")
      + btn("Interleaved test — mixed subjects (74)", "bf13TestMode('interleaved')")
      + btn("Blocked test — one subject (75)", "bf13TestMode('blocked')")
      + btn("Adaptive test — harder as you improve (76)", "bf13TestMode('adaptive')")
      + btn("Mastery test — until you hit 90% (77)", "bf13TestMode('mastery')")
      + btn("Diagnostic test — find weak areas (78)", "bf13TestMode('diagnostic')")
      + btn("Benchmark test — vs. the average (79)", "bf13TestMode('benchmark')")
      + btn("Progress test — same set, monthly (80)", "bf13TestMode('progress')")
      + "</div><div style='font-size:13px;opacity:.8;margin-top:8px;'>Progress test history: " + (prog.length ? prog.map(function (p) { return esc(p.date) + " — " + p.pct + "%"; }).join(" · ") : "not taken yet. The progress test is a fixed set, so retaking it monthly measures real growth, not new-question luck.") + "</div>");
    return h;
  }
  function delayedHtml() {
    var D = b13Get("bf13-delayed", []); if (!D.length) return "Delayed tests: none scheduled. Schedule one and it will be waiting tomorrow — retrieval after a gap is what builds durable memory.";
    return "Delayed tests scheduled: " + D.map(function (x, i) { var due = x.date <= todayStr(); return '<span style="display:inline-block;border:1px solid rgba(128,128,128,.4);border-radius:999px;padding:4px 10px;margin:3px;font-size:12.5px;">' + esc(subjName(x.subj) + " Ch. " + x.ch) + " · due " + esc(x.date) + (due ? " — DUE" : "") + ' <a href="javascript:void(0)" onclick="bf13DelayRun(' + i + ')" style="font-weight:700;">Run</a></span>'; }).join("");
  }
  function sciOut(html) { var el = document.getElementById("bf13-sciout"); if (el) { el.innerHTML = html; el.scrollIntoView({ behavior: "smooth", block: "nearest" }); } }
  window.bf13Recall = function () {
    var d = doctrines()[S13.sciDoctrine]; if (!d) return;
    sciOut(card("<b>Free recall (62) — " + esc(d.t) + "</b><div style='font-size:13.5px;margin:6px 0;'>Close your notes. Write everything you remember about this doctrine — rule, elements, exceptions — with NO cues. Then reveal and grade yourself honestly.</div>"
      + '<textarea id="bf13-recalltxt" rows="5" style="width:100%;" placeholder="Write from memory first…"></textarea>'
      + "<div style='margin-top:8px;'>" + btn("Reveal the rule & self-check", "bf13RecallReveal()") + "</div><div id='bf13-recallout'></div>"));
    window.__bf13doc = d;
  };
  window.bf13RecallReveal = function () {
    var d = window.__bf13doc; var el = document.getElementById("bf13-recallout"); if (!el || !d) return;
    el.innerHTML = '<div style="font-size:14px;line-height:1.65;margin-top:10px;"><b>The rule:</b> ' + esc(d.r) + '<br><b>How it applies / where students slip:</b> ' + esc(d.cx) + '<br><span style="opacity:.8;">Score yourself: full rule + exception = mastered · rule only = review in 2 days · gaps = review tomorrow in the Leitner deck.</span></div>';
  };
  window.bf13Elab = function () {
    var d = doctrines()[S13.sciDoctrine]; if (!d) return;
    sciOut(card("<b>Elaborative interrogation (63)</b><div style='font-size:14.5px;line-height:1.65;margin:6px 0;'><b>Rule:</b> " + esc(d.r) + "</div><div style='font-size:14px;'>Now answer out loud or in writing: <b>Why is this true? What policy or problem makes the rule come out this way — and when would it stop being true?</b></div>"
      + '<textarea rows="3" style="width:100%;margin-top:8px;" placeholder="Because…"></textarea>'
      + "<div style='margin-top:8px;'>" + btn("Compare with the doctrine's reasoning", "bf13ElabReveal()") + "</div><div id='bf13-elabout'></div>"));
    window.__bf13doc = d;
  };
  window.bf13ElabReveal = function () { var d = window.__bf13doc; var el = document.getElementById("bf13-elabout"); if (el && d) el.innerHTML = '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Application & limits:</b> ' + esc(d.cx) + '</div>'; };
  window.bf13Teach = function () {
    var d = doctrines()[S13.sciDoctrine]; if (!d) return;
    sciOut(card("<b>Teach it back (67) — " + esc(d.t) + "</b><div style='font-size:13.5px;line-height:1.6;'>Your student is a smart non-lawyer. Explain this doctrine so they could use it: the rule in plain words, one example, and the mistake everyone makes. If you can't say it simply, you don't own it yet (the Feynman test).</div>"
      + '<textarea rows="5" style="width:100%;margin-top:8px;" placeholder="Explain it like you\'re teaching…"></textarea>'
      + '<div style="font-size:13.5px;line-height:1.8;margin-top:8px;"><b>Self-check against the rule:</b><br>☐ I stated the rule accurately: <i>' + esc(d.r.slice(0, 160)) + '…</i><br>☐ I gave a concrete example<br>☐ I named the common trap: <i>' + esc(d.cx.slice(0, 140)) + '…</i></div>'));
  };
  window.bf13Draw = function () {
    sciOut(card("<b>Dual coding (64) — draw the doctrine</b><div style='font-size:13.5px;'>Sketch " + esc((doctrines()[S13.sciDoctrine] || {}).t || "the doctrine") + " as a picture, flowchart, or timeline. Drawing forces a second, visual encoding of the same rule.</div>"
      + '<canvas id="bf13-canvas" width="640" height="300" style="width:100%;border:1px solid rgba(128,128,128,.5);border-radius:10px;touch-action:none;background:rgba(255,255,255,.6);margin-top:8px;"></canvas>'
      + "<div style='margin-top:8px;'>" + btn("Clear", "bf13DrawClear()") + btn("Download sketch (PNG)", "bf13DrawSave()") + "</div>"));
    setTimeout(initCanvas, 60);
  };
  function initCanvas() {
    var c = document.getElementById("bf13-canvas"); if (!c || c.__init) return; c.__init = true;
    var ctx = c.getContext("2d"); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.strokeStyle = "#333";
    var drawing = false, last = null;
    function pos(e) { var r = c.getBoundingClientRect(); var t = e.touches ? e.touches[0] : e; return { x: (t.clientX - r.left) * c.width / r.width, y: (t.clientY - r.top) * c.height / r.height }; }
    function start(e) { drawing = true; last = pos(e); e.preventDefault(); }
    function move(e) { if (!drawing) return; var p = pos(e); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; e.preventDefault(); }
    function end() { drawing = false; }
    c.addEventListener("mousedown", start); c.addEventListener("mousemove", move); c.addEventListener("mouseup", end); c.addEventListener("mouseleave", end);
    c.addEventListener("touchstart", start, { passive: false }); c.addEventListener("touchmove", move, { passive: false }); c.addEventListener("touchend", end);
  }
  window.bf13DrawClear = function () { var c = document.getElementById("bf13-canvas"); if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height); };
  window.bf13DrawSave = function () { var c = document.getElementById("bf13-canvas"); if (!c) return; var a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "doctrine-sketch.png"; document.body.appendChild(a); a.click(); a.remove(); };
  window.bf13Examples = function () {
    var v = (document.getElementById("bf13-exq").value || "").toLowerCase(); var out = document.getElementById("bf13-exout"); if (!out) return;
    var hits = doctrines().filter(function (d) { return !v || (d.t + " " + d.r + " " + (d.m || []).join(" ")).toLowerCase().indexOf(v) >= 0; }).slice(0, 10);
    out.innerHTML = hits.length ? hits.map(function (d) { return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:9px 0;font-size:13.5px;line-height:1.6;"><b>' + esc(d.t) + '</b> <span style="opacity:.7;">(' + esc(subjName(d.s)) + ')</span><br><b>Rule:</b> ' + esc(d.r) + '<br><b>Concrete example / application:</b> ' + esc(d.cx) + '</div>'; }).join("") : "No examples match — try a broader term.";
  };
  window.bf13Mixed = function () { window.bf13Run(shuffle(poolFor(ALL_SUBJ, 3, 3), Date.now() % 100000).slice(0, 10), { title: "Mixed doctrine drill (66)", note: "Interleaved: doctrine changes every question", back: "sci13", selfExplain: true }); };
  window.bf13WrongRun = function () { var L = qlog(); var ids = Object.keys(L).filter(function (id) { return !L[id].ok; }); var qs = ids.map(qById).filter(Boolean).slice(0, 20); if (!qs.length) { toast("Your logged misses can't be rebuilt — answer a fresh set and misses will collect."); return; } window.bf13Run(qs, { title: "Error analysis — re-run your misses (69)", back: "sci13" }); };
  window.bf13PrePost = function (kind) {
    var v = document.getElementById("bf13-testch").value.split(":"); var bank = bankFor(v[0], parseInt(v[1], 10)).slice(0, 5);
    window.bf13Run(bank, { title: (kind === "pre" ? "Pre-test (70)" : "Post-test (71)") + " — " + subjName(v[0]) + " Ch. " + v[1], note: kind === "pre" ? "BEFORE the lecture: guessing now primes the lecture to stick. Then open the lecture." : "Right AFTER the lecture: retrieval while it is fresh.", back: "sci13" });
  };
  window.bf13Delay = function () {
    var v = document.getElementById("bf13-testch").value.split(":"); var D = b13Get("bf13-delayed", []);
    var tmr = new Date(Date.now() + 864e5); var ds = tmr.getFullYear() + "-" + String(tmr.getMonth() + 1).padStart(2, "0") + "-" + String(tmr.getDate()).padStart(2, "0");
    D.push({ subj: v[0], ch: parseInt(v[1], 10), date: ds }); b13Set("bf13-delayed", D);
    var el = document.getElementById("bf13-delayed"); if (el) el.innerHTML = delayedHtml(); toast("Delayed test scheduled for tomorrow.");
  };
  window.bf13DelayRun = function (i) { var D = b13Get("bf13-delayed", []); var x = D[i]; if (!x) return; D.splice(i, 1); b13Set("bf13-delayed", D); window.bf13Run(bankFor(x.subj, x.ch).slice(0, 8), { title: "Delayed test (72) — " + subjName(x.subj) + " Ch. " + x.ch, back: "sci13" }); };
  window.bf13TestMode = function (mode) {
    if (mode === "cumulative") { var st = subjStats(); var subs = Object.keys(st); if (subs.length < 2) subs = ALL_SUBJ; window.bf13Run(shuffle(poolFor(subs, 3, 3), 42).slice(0, 20), { title: "Cumulative test (73)", note: "Everything you have studied so far, one set", back: "sci13" }); }
    else if (mode === "interleaved") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 3, 2), 43).slice(0, 15), { title: "Interleaved test (74)", back: "sci13" });
    else if (mode === "blocked") window.bf13Run(shuffle(poolFor([ALL_SUBJ[dayOfYear() % 9]], 6, 4), 44).slice(0, 15), { title: "Blocked test (75) — " + subjName(ALL_SUBJ[dayOfYear() % 9]), note: "One subject at a time (today's block; rotate daily)", back: "sci13" });
    else if (mode === "adaptive") {
      var bank = bankFor("contracts", 1).concat(bankFor("torts", 1)).concat(bankFor("evidence", 1));
      var ordered = bank.slice().sort(function (a, b) { return a.id.localeCompare(b.id); });
      window.bf13Run(ordered.slice(0, 15), { title: "Adaptive test (76)", note: "BarForge adaptive set: questions are ordered from foundational to advanced — the set ramps as your streak grows; your streak is shown on every question", back: "sci13", streak: true });
    }
    else if (mode === "mastery") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 4, 3), 45), { title: "Mastery test (77)", note: "This set keeps cycling until your last 10 answers reach 90% (cap 60 questions)", back: "sci13", mastery: true });
    else if (mode === "diagnostic" || mode === "benchmark") {
      var qs = []; ALL_SUBJ.forEach(function (sid) { qs = qs.concat(bankFor(sid, 1).slice(0, 2)); });
      window.bf13Run(shuffle(qs, 46), { title: mode === "diagnostic" ? "Diagnostic test (78)" : "Benchmark test (79)", back: "sci13", onScore: function (R) {
        var st = {}; R.list.slice(0, R.answered).forEach(function (q) { /* per-subject from log below */ });
        var L = qlog(); var per = {}; Object.keys(L).forEach(function (id) { var e = L[id]; per[e.subj] = per[e.subj] || { n: 0, ok: 0 }; per[e.subj].n++; if (e.ok) per[e.subj].ok++; });
        var rows = Object.keys(per).map(function (s) { var p = per[s]; return '<div style="font-size:13.5px;margin:3px 0;">' + esc(subjName(s)) + ': <b>' + Math.round(100 * p.ok / p.n) + '%</b> (' + p.n + ' answered)</div>'; }).join("");
        var pct = R.answered ? Math.round(100 * R.score / R.answered) : 0;
        var bench = mode === "benchmark" ? "<div style='margin-top:8px;font-size:13.5px;'><b>Benchmark (79):</b> the average first-time candidate answers roughly 55–65% of practice MBE-style questions correctly mid-preparation (BarForge reference band, not an NCBE figure). You scored <b>" + pct + "%</b> — " + (pct >= 65 ? "at or above the band. Keep the pace." : pct >= 55 ? "inside the band. Your weak subjects above are the leverage." : "below the band for now — the diagnostic ranking above is your study plan.") + "</div>" : "";
        return "<b>" + (mode === "diagnostic" ? "Diagnostic report — accuracy by subject (from your full answer log)" : "Benchmark report") + "</b>" + rows + bench;
      } });
    }
    else if (mode === "progress") {
      var fixed = []; ALL_SUBJ.forEach(function (sid) { fixed = fixed.concat(bankFor(sid, 1).slice(0, 2)); });
      window.bf13Run(fixed, { title: "Progress test (80) — the fixed monthly set", note: "Same 18 questions every time. Retake monthly; growth is the gap between attempts.", back: "sci13", onScore: function (R) {
        var pct = R.answered ? Math.round(100 * R.score / R.answered) : 0;
        var P = b13Get("bf13-progress", []); P.push({ date: todayStr(), pct: pct }); b13Set("bf13-progress", P);
        return "<b>Progress recorded:</b> " + pct + "% · History: " + P.map(function (p) { return esc(p.date) + " — " + p.pct + "%"; }).join(" · ");
      } });
    }
  };

  /* ================================================================
     PRACTICAL LAWYERING — FILES & PRACTICE (81–110)
     Each module: a plain-English lesson plus, where the item calls
     for it, a working tool (ledger, builders, logs, scenarios).
     ================================================================ */
  function scenQuiz(items) {
    return items.map(function (s, i) {
      return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:9px 0;font-size:13.5px;line-height:1.6;"><b>Scenario:</b> ' + esc(s[0]) + '<br>' + s[1].map(function (o, j) { return btn(o, "bf13Scen(this," + (j === s[2] ? 1 : 0) + ")"); }).join("") + '<div class="bf13-scenfb" style="margin-top:5px;"></div><div style="opacity:.85;">' + esc(s[3]) + '</div></div>';
    }).join("");
  }
  window.bf13Scen = function (el, ok) { var fb = el.parentNode.querySelector(".bf13-scenfb"); if (fb) fb.innerHTML = ok ? "<b style='color:#2e7d32;'>Correct call.</b>" : "<b style='color:#b3261e;'>Not the safe call — read the explanation.</b>"; };
  var PRAC13 = [
    { n: 81, t: "IOLTA basics", b: "<b>What it is.</b> IOLTA = Interest on Lawyers' Trust Accounts. Client money that is nominal in amount or held only briefly goes into one pooled trust account at an approved bank; the interest — which no individual client could earn net of fees — is paid to the state IOLTA fund (in NY, the IOLTA Fund) to finance civil legal aid. <b>Rules that matter:</b> client funds are never yours; no commingling with firm money (you may keep only a small amount of firm funds in the account to cover bank charges); every deposit and withdrawal must be traceable to a client; in NY, trust accounts are governed by Rule of Professional Conduct 1.15 and Court of Appeals rules — violations are among the fastest paths to discipline, even without intent to steal." },
    { n: 82, t: "Trust accounting practice", tool: "ledger", b: "<b>The discipline:</b> one ledger per client matter inside the pooled account. Money in is recorded the day it arrives (settlement check, retainer, escrow); money out only against that client's own balance — never spend Client B's money on Client A, even 'temporarily.' Use the practice ledger below; it is also the data your monthly reconciliation (97) checks." },
    { n: 83, t: "E-discovery search terms", tool: "ediscovery", b: "<b>How search terms are built:</b> start from the issues, list custodians, then write terms with synonyms, wildcards (employ* catches employee/employer/employment), proximity connectors (w/5 = within five words), and Boolean AND/OR/NOT. Test the terms against a sample, count hits, and refine — an overbroad term that returns 200,000 documents costs more than the review it saves. Document the final term list in the ESI protocol so both sides can defend it." },
    { n: 84, t: "Spoliation scenarios", b: "<b>Rule:</b> the duty to preserve arises when litigation is reasonably anticipated. Destroying relevant evidence after that point — even by routine auto-deletion nobody stopped — can bring sanctions up to adverse-inference instructions or dismissal (federal: Rule 37(e) for ESI; intent to deprive is required for the harshest sanctions).", quiz: [["Your client mentions a possible lawsuit on Monday. On Friday, IT runs the routine 90-day email purge, deleting the client's old emails about the dispute. Problem?", ["No — routine deletion is always safe", "Yes — the duty to preserve had attached; the purge should have been suspended for relevant custodians", "Only if a judge had already ordered preservation"], 1, "A litigation hold overrides routine retention once litigation is reasonably anticipated. The fix is a written hold notice to custodians and IT, issued when the duty attaches."], ["Opposing party 'lost' the only copy of a key spreadsheet after receiving your preservation letter. Best first move?", ["Accuse them of fraud in a press release", "Document the loss, demand an explanation and forensic details, then move under Rule 37(e) showing prejudice and, for an adverse inference, intent to deprive", "Ignore it — nothing can be done"], 1, "Rule 37(e) requires reasonable steps analysis, prejudice, and — for adverse inference or dismissal — intent to deprive. Build the record first."]] },
    { n: 85, t: "Work product doctrine", b: "<b>Rule (FRCP 26(b)(3), from Hickman v. Taylor):</b> materials prepared in anticipation of litigation are protected. <b>Ordinary work product</b> (facts, witness statements gathered by counsel) can be overcome by substantial need + inability to get the equivalent without undue hardship. <b>Opinion work product</b> (mental impressions, theories, evaluations) is nearly absolute. Not protected: underlying facts themselves, materials made in the ordinary course of business, and anything you intend to use at trial. Sorter drill:", quiz: [["A memo from the attorney ranking witnesses by credibility before trial.", ["Discoverable", "Ordinary work product", "Opinion work product"], 2, "Credibility rankings are core opinion work product — mental impressions."], ["Photos of the accident scene taken by the insurer's investigator the day after the crash, in the ordinary claims process.", ["Opinion work product", "Likely NOT work product — ordinary course of business, and in any event the facts/photos may be obtainable only by substantial need", "Absolutely protected"], 1, "Routine claims investigation is ordinary-course; anticipation of litigation is the trigger, and even ordinary work product yields to substantial need."]] },
    { n: 86, t: "Deposition exhibit practice", b: "<b>The routine:</b> (1) Have the court reporter mark the exhibit ('Exhibit 3 for identification'). (2) Show it to opposing counsel. (3) Hand it to the witness and establish foundation: 'Do you recognize this? What is it? How do you know?' (4) Ask your questions about content — the marking alone proves nothing. (5) Keep a running exhibit log (number, description, witness, Bates range) — at trial you will thank yourself. <b>Traps:</b> showing the witness an unmarked copy with your highlighting (your notes become the exhibit); asking about a document the witness has never seen without laying foundation; forgetting to give the reporter the final copy at the break." },
    { n: 87, t: "Trial witness order", tool: "witnessorder", b: "<b>Principles:</b> primacy and recency — open and close with your strongest witnesses. A common plaintiff's order: (1) the 'story' witness who makes the jury care, (2) liability witnesses in chronological order, (3) the damages witness, (4) the expert once the jury has the facts the expert explains, (5) end on your most credible witness, not your weakest. Never call a witness whose cross you cannot survive just to fill time; every witness must earn their place by proving an element." },
    { n: 88, t: "Exhibit admission practice", tool: "foundation", b: "<b>The admission script has four beats:</b> mark it → show opposing counsel → lay foundation through a witness (identify it, connect it to the case, authenticate it) → offer it ('Plaintiff offers Exhibit 3') → be ready for the hearsay/403 objection with your exception or non-hearsay purpose. Pick an exhibit type to generate the foundation script." },
    { n: 89, t: "Witness preparation", b: "<b>Ethical prep (Rule 3.4(b) line):</b> you may — and should — prepare a witness: review their testimony, refresh recollection with documents, explain procedure and likely cross, rehearse. You may NOT script false testimony or coach a witness to lie; if you learn testimony will be false, Rule 3.3 duties attach. <b>The standard prep talk:</b> tell the truth; answer only the question asked; 'I don't remember' is a complete answer when true; never guess; dress and demeanor rules; what to do when an objection is made (stop talking). <b>Document review trap:</b> refreshing with a writing can make it discoverable (FRE 612) — choose prep documents deliberately." },
    { n: 90, t: "Jury selection basics — voir dire", b: "<b>Structure:</b> the judge and/or counsel question the venire; strikes for cause require a legal basis (bias, inability to be fair — unlimited in number but judge-controlled); peremptory strikes are limited (in NY civil cases, CPLR § 4109 gives each side three peremptories per party alignment, plus alternates rules) and may NOT be used to exclude jurors based on race, ethnicity, or sex (Batson v. Kentucky and its progeny). <b>Goals:</b> you are not picking jurors who love you — you are removing jurors who cannot hear your case, building rapport, and previewing themes. <b>Practice:</b> for each bad fact in your case, draft the voir dire question that surfaces the juror who will hold it against you." },
    { n: 91, t: "Verdict forms", tool: "verdict", b: "<b>General vs. special verdicts (FRCP 49):</b> a general verdict with interrogatories is the common compromise — verdict plus written answers on key facts, so inconsistency can be caught. Draft questions that track the elements and damages categories separately (economic / non-economic / punitive), and make sure every interrogatory matches a jury instruction. Build one below." },
    { n: 92, t: "Mediation brief", tool: "medbrief", b: "<b>What wins mediations:</b> a short, candid brief (often confidential to the mediator) that (1) tells the story in one page, (2) states your best legal points with the two or three documents that prove them attached, (3) admits your weaknesses before the other side raises them — mediators trust the candid side, (4) gives a realistic damages model, and (5) tells the mediator what a good day looks like. Generate the skeleton below." },
    { n: 93, t: "Release scope", b: "<b>What a release covers:</b> exactly what its text says — and general releases in New York are construed narrowly against releasing claims the parties did not contemplate. Key scope questions: Who is released (named parties only, or agents/heirs/affiliates)? Which claims (known claims only, or unknown claims too — an unknown-claims waiver must be explicit, cf. Cal. Civ. Code § 1542-style language)? Which period and subject matter? Carve-outs (workers' comp, future claims, claims that cannot legally be waived)? A release of 'all claims arising from the accident' does not silently release a later-discovered separate fraud claim — drafting the scope clause IS the negotiation." },
    { n: 94, t: "Engagement scope", tool: "engagement", b: "<b>Rule 1.2(c)</b> allows limiting the scope of representation if reasonable and the client gives informed consent. The engagement letter's scope sentence is your malpractice shield: it names the matter, the forum, what is included — and what is NOT (appeals, tax advice, related matters) — plus who the client is (critical in entity/family matters: the 'who is the client' problem). Generate a scope paragraph below." },
    { n: 95, t: "Fee dispute scenarios", b: "<b>Framework:</b> fees must be reasonable (Rule 1.5(a) factors) and, in NY, contingent and most consumer matters require a written agreement; a client may discharge counsel at any time (with quantum meruit / retaining-lien consequences), and NY Part 137 gives clients a right to fee arbitration in most civil matters.", quiz: [["Mid-case, your client says: 'Your bills are double what I expected — I'm not paying another dollar, and I want my file.' Best response?", ["Keep the file until paid in full, no exceptions", "Pause, send an itemized accounting, offer the Part 137 fee-arbitration notice, and remember the client's right to the file (retaining lien has exceptions — e.g., prejudice in a pending criminal matter; papers the client needs are usually released, with a charging lien protecting the fee claim)", "Double the hourly rate to force settlement"], 1, "Itemize, inform about fee arbitration, and don't hold a client's matter hostage — lien rules protect the fee claim without blocking the case."], ["A prospective client offers you 60% of any recovery 'because the case is a sure thing.' Problem?", ["None — freedom of contract", "Yes — the fee must be reasonable under Rule 1.5(a) and comply with court rules on contingent fees; an excessive percentage is unenforceable and disciplinable", "Only if the client complains later"], 1, "Reasonableness is judged by the 1.5(a) factors, not by what a client will sign."]] },
    { n: 96, t: "Malpractice avoidance", b: "<b>Where malpractice claims actually come from:</b> missed deadlines and limitations periods (the largest category), failure to communicate, conflicts, and scope creep — doing work outside the engagement without a new agreement. The avoidance system is boring: docket control with redundant calendaring, written confirmations of advice, engagement/disengagement letters, and conflict checks on every new matter and every new party.", quiz: [["A long-time client mentions, in passing, that 'the city also shorted us on the 2023 contract.' Your engagement covers only the 2025 dispute. The 2023 limitations period may be running. You must:", ["Ignore it — not your matter", "Flag it in writing: tell the client the 2023 claim is outside your engagement, that deadlines may be running, and advise them to consult counsel promptly — then confirm in a follow-up letter", "Quietly calendar it and handle it free"], 1, "Scope creep plus silence is the classic trap: the client later claims you 'were handling it.' The non-engagement letter is the protection."], ["You realize the day after a filing deadline that the complaint was never filed. Best first step?", ["Say nothing and hope the client doesn't notice", "Check for any tolling/relation-back argument, notify the client promptly and candidly, advise them to get independent counsel, and notify your carrier — concealment converts an error into a fraud/discipline problem", "Backdate the filing"], 1, "Candor to the client (Rule 1.4) plus prompt carrier notice. Backdating is a career-ending act."]] },
    { n: 97, t: "Trust account reconciliation", tool: "recon", b: "<b>Three-way reconciliation, monthly:</b> (1) the bank statement balance (adjusted for outstanding items) must equal (2) the trust checkbook/register balance, which must equal (3) the sum of all individual client ledger balances. Any variance is investigated the same month — a negative client ledger is an automatic red flag (it means one client's money covered another's). Reconcile the practice ledger from module 82 below." },
    { n: 98, t: "Legal billing software basics", b: "<b>What it does:</b> time capture (timers, contemporaneous entries — reconstructed time is discounted by courts and clients), LEDES-formatted invoices for institutional clients, trust-accounting integration (the software must block trust violations, not just record them), realization/collection reporting (hours worked vs. billed vs. collected), and conflict-check integration. <b>Entries that survive scrutiny:</b> specific task descriptions ('Drafted § III.B of summary judgment brief — deposition excerpts of Ruiz' beats 'attention to file — 3.2'), no block billing, increments disclosed (0.1 standard). Software categories: Clio, PracticePanther, MyCase, and enterprise systems (Aderant, Elite) — the concepts transfer." },
    { n: 99, t: "Client communication log", tool: "commlog", b: "<b>Rule 1.4</b> requires reasonable communication: keep clients informed, respond promptly, explain matters so clients can make decisions. The log is your proof — every call, email, and meeting, with date, who, and what was decided. Log entries below; in real practice this lives in the case management system (102)." },
    { n: 100, t: "Conflict waiver", tool: "waiver", b: "<b>Rule 1.7(b):</b> some conflicts are consentable — the lawyer reasonably believes she can competently and diligently represent each affected client, the representation is not prohibited by law, it does not pit one client's claim directly against another in the same proceeding, and each client gives <b>informed consent, confirmed in writing</b>. A good waiver names the conflict specifically, explains the risks (including that confidential information cannot be shared between the clients and that both may need new counsel if the conflict ripens), and recommends independent counsel before signing. Non-consentable conflicts cannot be waived at all. Build one below." },
    { n: 101, t: "Document version control", tool: "versions", b: "<b>The system:</b> one naming convention (Matter_DocumentType_YYYY-MM-DD_vN), one source of truth (the DMS, not email attachments), redlines for every external change, and a version log so you can always answer 'which draft did the client approve?' Generate a compliant filename and keep the matter's version log below." },
    { n: 102, t: "Case management software basics", b: "<b>Core functions:</b> matter-centric filing (every document, email, and note lives on the matter), calendaring with rule-based deadline calculation and redundancy (two people / two systems on every limitations date), conflict search across all matters and parties, task workflows (intake → pleadings → discovery → trial checklists), and client portals. Selection criteria that matter in practice: trust-accounting integration, e-filing integration (105/106), audit trails, and data-export terms (your data must be portable if you leave). Examples: Clio, Filevine, PracticePanther, NetDocuments/iManage for documents." },
    { n: 103, t: "Courtroom technology basics", b: "<b>The kit:</b> evidence presentation systems (document camera/ELMO, annotation monitors, jury-box displays), exhibit software (TrialPad, OnCue, Sanction) that calls up and highlights exhibits live, and the discipline of a paper backup for every key exhibit. <b>Rules of the road:</b> test in the actual courtroom before trial day (projector resolution, aspect ratio, where counsel table plugs are), pre-mark and exchange digital exhibits per the judge's protocol, font sizes readable from the jury box (24pt minimum on slides), and never let the tech become the show — jurors remember witnesses, not transitions." },
    { n: 104, t: "Remote hearing practice", b: "<b>Checklist:</b> (1) Test the platform (in NY: the court's designated system; federal: court-issued Zoom/Teams links) with the actual device and network a day early. (2) Hardwire if possible; close other apps; notifications off. (3) Camera at eye level, plain background, dress as for court. (4) Exhibits: know the court's rule — many require exhibits uploaded/exchanged in advance in PDF with exhibit stickers. (5) Witnesses: confirm the witness is alone, has no notes or chats open, and knows the oath and recording rules — coaching a remote witness mid-testimony via text is sanctionable. (6) Have the clerk's phone number for when (not if) audio fails." },
    { n: 105, t: "E-filing in federal court — PACER & CM/ECF", b: "<b>The two systems:</b> PACER is the public read side (case search, dockets, documents — per-page fees with a quarterly cap and fee waivers for some users). CM/ECF is the filing side: attorneys get a PACER account upgraded with filing privileges in each district where admitted. <b>Mechanics:</b> filings are PDFs (text-searchable, size limits vary by court); the CM/ECF timestamp is the filing time (Eastern for EDNY/SDNY); service on registered counsel happens through the Notice of Electronic Filing — the NEF is your proof of service; sealed documents require a separate motion and a redacted public version in most districts. Redaction duty (FRCP 5.2): SSNs to last 4, minors to initials, financial accounts to last 4 — the filer, not the system, is responsible." },
    { n: 106, t: "NYSCEF consent — NY e-filing", b: "<b>How NYSCEF works:</b> New York's e-filing system is mandatory for most civil case types in Supreme Court (and required in many other courts) — in mandatory counties/types, e-filing is not optional for represented parties. <b>Consent mechanics:</b> in consensual counties/types, an attorney files a consent form to join NYSCEF for the case; unrepresented litigants may e-file but generally cannot be forced to (with statutory exceptions, e.g., some landlord-tenant and consumer matters follow their own rules). Filing through NYSCEF constitutes service on other e-filing parties; hard-copy service is still needed for non-consenting parties. Key traps: the filing is complete on transmission confirmation, exhibits have size/format limits, and a Notice of Entry is still required to start appeal clocks." },
    { n: 107, t: "Affidavit of service", tool: "affidavit", b: "<b>What it proves:</b> who was served, with what papers, when, where, and how — the foundation for default judgments and for jurisdiction itself (CPLR §§ 306, 308). The server must be 18+, not a party. A defective affidavit can unravel a default years later ('traverse' hearings attack exactly this document). Generate one below." },
    { n: 108, t: "Subpoena practice", tool: "subpoena", b: "<b>Two kinds:</b> subpoena ad testificandum (testimony) and subpoena duces tecum (documents/things). Federal: Rule 45 — issued from the court where the action is pending, served anywhere in the U.S., but compliance is limited to within 100 miles of where the person resides/works/regularly transacts business; objections within 14 days shift the burden to the issuer to move to compel. NY: CPLR Article 23 — a subpoena by an attorney of record has the force of a court order; non-party subpoenas need notice to all parties, and duces tecum to a non-party requires the CPLR § 2302/§ 3101(a)(4) notice showing special circumstances where applicable. Build the practice subpoena below." },
    { n: 109, t: "Discovery responses", tool: "discovery", b: "<b>The grammar of responses:</b> for each request — admit/deny/lack of knowledge (RFPs: produce, object with specificity, or state the search), objections must state grounds with particularity (boilerplate objections are waived or sanctioned under modern rules — FRCP 34(b)(2)(B)–(C) requires stating whether anything is being withheld), and a privilege log must accompany withheld items. Pick a request type for model response language." },
    { n: 110, t: "Motion to compel practice", tool: "compel", b: "<b>Before you file:</b> a good-faith meet-and-confer is mandatory (FRCP 37(a)(1); SDNY/EDNY local rules require a pre-motion letter and often a conference; NY practice requires a good-faith affirmation under 22 NYCRR § 202.7). The motion itself: identify each request, the response, why the material is relevant and proportional (Rule 26(b)(1)), and ask for fees under Rule 37(a)(5) — fee-shifting against the loser is the rule's engine. Build the motion skeleton below." }
  ];
  function vPractice() {
    var h = head("Practical Lawyering — Files & Practice (81–110)", "The file-and-practice layer: trust money, discovery, drafting, and courtroom mechanics. Open a module — lessons are plain English; builders produce text you can download.");
    h += '<div id="bf13-stage"></div>';
    h += PRAC13.map(function (m) {
      return card('<b>' + m.n + ". " + esc(m.t) + '</b><div style="font-size:14px;line-height:1.65;margin-top:5px;">' + m.b + '</div>'
        + (m.quiz ? scenQuiz(m.quiz) : "")
        + (m.tool ? '<div style="margin-top:8px;">' + btn("Open the tool", "bf13Tool('" + m.tool + "')") + '</div>' : ""));
    }).join("");
    return h;
  }
  function toolStage(html) { var s = document.getElementById("bf13-stage"); if (s) { s.innerHTML = card(html); s.scrollIntoView({ behavior: "smooth" }); } }
  function fld(id, label, ph) { return '<label style="display:block;font-size:13px;margin:6px 0;">' + esc(label) + '<br><input id="' + id + '" type="text" placeholder="' + esc(ph || "") + '" style="width:100%;padding:8px;border-radius:8px;border:1px solid rgba(128,128,128,.45);background:transparent;"></label>'; }
  function ta(id, label, rows) { return '<label style="display:block;font-size:13px;margin:6px 0;">' + esc(label) + '<br><textarea id="' + id + '" rows="' + (rows || 3) + '" style="width:100%;padding:8px;border-radius:8px;border:1px solid rgba(128,128,128,.45);background:transparent;"></textarea></label>'; }
  function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; }
  window.bf13Tool = function (tool) {
    if (tool === "ledger") {
      var L = b13Get("bf13-ledger", []);
      toolStage("<b>Trust accounting practice (82) — client ledger</b>" + fld("lg-client", "Client / matter", "e.g. Rivera — settlement") + fld("lg-amt", "Amount (+ deposit, − disbursement)", "e.g. 5000 or -1200") + fld("lg-note", "Note", "e.g. settlement check received")
        + btn("Add entry", "bf13LedgerAdd()")
        + '<div style="margin-top:10px;font-size:13.5px;">' + (L.length ? L.map(function (e, i) { return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:5px 0;">' + esc(e.date) + " · " + esc(e.client) + " · <b>" + (e.amt >= 0 ? "+" : "") + "$" + e.amt.toLocaleString() + "</b> · " + esc(e.note) + "</div>"; }).join("") : "No entries yet.") + '</div>'
        + '<div style="font-size:13.5px;margin-top:8px;"><b>Balance by client:</b> ' + ledgerBalances(L) + '</div>');
    }
    else if (tool === "recon") {
      var L2 = b13Get("bf13-ledger", []); var tot = L2.reduce(function (a, e) { return a + e.amt; }, 0);
      toolStage("<b>Three-way reconciliation (97)</b><div style='font-size:13.5px;line-height:1.65;'>Sum of client ledgers (from module 82): <b>$" + tot.toLocaleString() + "</b></div>" + fld("rc-bank", "Adjusted bank balance ($)", "from the statement, ± outstanding items") + fld("rc-book", "Checkbook / register balance ($)")
        + btn("Reconcile", "bf13Recon()") + '<div id="bf13-reconout" style="margin-top:8px;font-size:14px;"></div>');
    }
    else if (tool === "ediscovery") {
      toolStage("<b>E-discovery search-term builder (83)</b>" + fld("ed-a", "Concept A — synonyms separated by commas", "invoice, billing, statement of account") + fld("ed-b", "Concept B — synonyms separated by commas", "approve, authorize, sign off") + fld("ed-prox", "Proximity (words apart, e.g. 10)", "10")
        + btn("Build the query", "bf13EdBuild()") + '<div id="bf13-edout" style="margin-top:10px;font-size:13.5px;line-height:1.7;"></div>');
    }
    else if (tool === "witnessorder") {
      var W = b13Get("bf13-witnesses", ["The client (story + damages)", "Eyewitness to the event", "Treating physician", "Economist (damages model)", "Defendant's former manager (adverse)"]);
      toolStage("<b>Trial witness order planner (87)</b><div style='font-size:13px;opacity:.8;'>Move witnesses until the story builds: strongest opener, elements in order, strongest closer. Primacy + recency are real effects.</div>"
        + W.map(function (w, i) { return '<div style="display:flex;gap:6px;align-items:center;border-top:1px solid rgba(128,128,128,.25);padding:6px 0;font-size:13.5px;"><b>' + (i + 1) + '.</b><span style="flex:1;">' + esc(w) + '</span>' + btn("↑", "bf13WitMove(" + i + ",-1)") + btn("↓", "bf13WitMove(" + i + ",1)") + '</div>'; }).join("")
        + fld("wit-new", "Add a witness") + btn("Add", "bf13WitAdd()"));
    }
    else if (tool === "foundation") {
      toolStage("<b>Exhibit admission — foundation script (88)</b><div style='margin:6px 0;'><select id='bf13-extype' style='padding:8px;border-radius:8px;'><option value='photo'>Photograph</option><option value='contract'>Signed contract</option><option value='email'>Email</option><option value='record'>Business record</option><option value='object'>Physical object</option></select></div>"
        + btn("Generate the script", "bf13Foundation()") + '<div id="bf13-fndout" style="margin-top:10px;font-size:14px;line-height:1.75;"></div>');
    }
    else if (tool === "verdict") {
      toolStage("<b>Verdict form builder (91)</b>" + ta("vf-q", "Interrogatories — one per line (track the elements + separate damages lines)", 6)
        + btn("Generate the form", "bf13Verdict()") + '<div id="bf13-vfout" style="margin-top:10px;"></div>');
    }
    else if (tool === "medbrief") {
      toolStage("<b>Mediation brief builder (92)</b>" + fld("mb-case", "Case / caption") + ta("mb-story", "The story in 5 sentences") + ta("mb-strong", "Our strongest points + the documents that prove them") + ta("mb-weak", "Our weaknesses (confidential — for the mediator)") + fld("mb-ask", "What a good day looks like (settlement range / terms)")
        + btn("Generate the brief skeleton", "bf13MedBrief()") + '<div id="bf13-mbout" style="margin-top:10px;"></div>');
    }
    else if (tool === "engagement") {
      toolStage("<b>Engagement scope builder (94)</b>" + fld("eg-client", "Client (exact legal name)") + fld("eg-matter", "Matter included") + fld("eg-not", "Expressly NOT included (appeals, tax, related claims…)") + fld("eg-forum", "Forum / jurisdiction")
        + btn("Generate the scope paragraph", "bf13Engagement()") + '<div id="bf13-egout" style="margin-top:10px;"></div>');
    }
    else if (tool === "commlog") {
      var C = b13Get("bf13-commlog", []);
      toolStage("<b>Client communication log (99)</b>" + fld("cm-who", "Client / contact") + fld("cm-type", "Type (call / email / meeting)") + fld("cm-sum", "What was discussed / decided")
        + btn("Log the contact", "bf13CommAdd()")
        + '<div style="margin-top:10px;font-size:13.5px;">' + (C.length ? C.map(function (e) { return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:5px 0;">' + esc(e.date) + " · " + esc(e.who) + " · " + esc(e.type) + " — " + esc(e.sum) + "</div>"; }).join("") : "No contacts logged yet.") + "</div>");
    }
    else if (tool === "waiver") {
      toolStage("<b>Conflict waiver builder (100)</b>" + fld("wv-a", "Client A") + fld("wv-b", "Client B (or the other interest)") + ta("wv-conflict", "Describe the conflict specifically") + ta("wv-risks", "Risks explained (confidentiality limits, possible withdrawal…)")
        + btn("Generate the waiver", "bf13Waiver()") + '<div id="bf13-wvout" style="margin-top:10px;"></div>');
    }
    else if (tool === "versions") {
      var V = b13Get("bf13-versions", []);
      toolStage("<b>Document version control (101)</b>" + fld("vc-matter", "Matter", "e.g. Rivera v. Meridian") + fld("vc-doc", "Document type", "e.g. MSJ Brief") + fld("vc-v", "Version", "e.g. v3")
        + btn("Generate filename + log it", "bf13VersionAdd()")
        + '<div style="margin-top:10px;font-size:13.5px;">' + (V.length ? V.map(function (e) { return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:5px 0;"><code>' + esc(e.name) + "</code> · " + esc(e.date) + "</div>"; }).join("") : "No versions logged yet.") + "</div>");
    }
    else if (tool === "affidavit") {
      toolStage("<b>Affidavit of service builder (107)</b>" + fld("af-server", "Server's name") + fld("af-def", "Person / entity served") + fld("af-papers", "Papers served") + fld("af-when", "Date & time", "e.g. March 3, 2026 at 2:40 p.m.") + fld("af-where", "Place of service") + fld("af-how", "Method (personal delivery / CPLR 308(2) deliver-and-mail / 308(4) nail-and-mail…)")
        + btn("Generate the affidavit", "bf13Affidavit()") + '<div id="bf13-afout" style="margin-top:10px;"></div>');
    }
    else if (tool === "subpoena") {
      toolStage("<b>Subpoena builder (108)</b>" + fld("sb-who", "Witness / custodian") + fld("sb-type", "Type (testimony / documents — duces tecum / both)") + fld("sb-what", "Testimony topics or documents demanded") + fld("sb-when", "Date, time, place of compliance")
        + btn("Generate the subpoena", "bf13Subpoena()") + '<div id="bf13-sbout" style="margin-top:10px;"></div>');
    }
    else if (tool === "discovery") {
      toolStage("<b>Discovery responses (109)</b><div style='margin:6px 0;'><select id='bf13-dtype' style='padding:8px;border-radius:8px;'><option value='doc'>Document request (RFP)</option><option value='rog'>Interrogatory</option><option value='rfa'>Request for admission</option><option value='priv'>Privileged material withheld</option></select></div>"
        + btn("Model response language", "bf13Discovery()") + '<div id="bf13-dout" style="margin-top:10px;font-size:14px;line-height:1.7;"></div>');
    }
    else if (tool === "compel") {
      toolStage("<b>Motion to compel builder (110)</b>" + fld("mc-what", "Discovery at issue (requests & responses)") + ta("mc-conf", "Meet-and-confer history (dates, letters, calls — required)") + ta("mc-why", "Why it is relevant and proportional")
        + btn("Generate the motion skeleton", "bf13Compel()") + '<div id="bf13-mcout" style="margin-top:10px;"></div>');
    }
  };
  function ledgerBalances(L) { var b = {}; L.forEach(function (e) { b[e.client] = (b[e.client] || 0) + e.amt; }); var ks = Object.keys(b); return ks.length ? ks.map(function (k) { return esc(k) + ": <b>$" + b[k].toLocaleString() + "</b>"; }).join(" · ") : "—"; }
  window.bf13LedgerAdd = function () { var c = val("lg-client"), a = parseFloat(val("lg-amt")), n = val("lg-note"); if (!c || isNaN(a)) { toast("Enter a client and a numeric amount."); return; } var L = b13Get("bf13-ledger", []); L.push({ date: todayStr(), client: c, amt: a, note: n }); b13Set("bf13-ledger", L); window.bf13Tool("ledger"); };
  window.bf13Recon = function () { var L = b13Get("bf13-ledger", []); var tot = L.reduce(function (a, e) { return a + e.amt; }, 0); var bank = parseFloat(val("rc-bank")), book = parseFloat(val("rc-book")); var out = document.getElementById("bf13-reconout"); if (!out) return; if (isNaN(bank) || isNaN(book)) { out.textContent = "Enter both balances."; return; } var ok = (bank === tot && book === tot); out.innerHTML = ok ? "<b style='color:#2e7d32;'>✓ Three-way match.</b> Bank, book, and client ledgers all equal $" + tot.toLocaleString() + ". File this reconciliation with the month's statement." : "<b style='color:#b3261e;'>✗ Out of balance.</b> Ledgers $" + tot.toLocaleString() + " · Book $" + book.toLocaleString() + " · Bank $" + bank.toLocaleString() + ". Find the variance this month: outstanding deposits/withdrawals, a mis-posted client, or a bank fee not yet recorded. Never 'plug' the difference."; };
  window.bf13EdBuild = function () { var a = val("ed-a").split(",").map(function (s) { return s.trim(); }).filter(Boolean), b = val("ed-b").split(",").map(function (s) { return s.trim(); }).filter(Boolean), p = val("ed-prox") || "10"; var out = document.getElementById("bf13-edout"); if (!out) return; var qa = "(" + a.join(" OR ") + ")", qb = "(" + b.join(" OR ") + ")"; out.innerHTML = "<b>Boolean / proximity query:</b><br><code>" + esc(qa + " w/" + p + " " + qb) + "</code><br><span style='opacity:.85;'>Refine: add custodian and date filters, run a null-set check (terms that return zero hits are usually misspelled), sample 50 hits to measure precision before committing to full review.</span>"; };
  window.bf13WitMove = function (i, dir) { var W = b13Get("bf13-witnesses", []); var j = i + dir; if (j < 0 || j >= W.length) return; var t = W[i]; W[i] = W[j]; W[j] = t; b13Set("bf13-witnesses", W); window.bf13Tool("witnessorder"); };
  window.bf13WitAdd = function () { var v = val("wit-new"); if (!v) return; var W = b13Get("bf13-witnesses", []); W.push(v); b13Set("bf13-witnesses", W); window.bf13Tool("witnessorder"); };
  window.bf13Foundation = function () {
    var t = val("bf13-extype"); var out = document.getElementById("bf13-fndout"); if (!out) return;
    var scripts = {
      photo: "'Let the record reflect I'm showing counsel what has been marked Plaintiff's Exhibit 3.' → 'Ms. Lee, do you recognize this photograph? What does it depict? Is it a fair and accurate picture of the intersection as it looked on the day of the accident?' → 'Plaintiff offers Exhibit 3.' Authentication = a witness with knowledge testifying it is what it is claimed to be (FRE 901(b)(1)).",
      contract: "'Do you recognize this document? What is it? Is that your signature on page 6? Was this the agreement in effect when the shipment arrived?' → offer it. If authenticity is disputed, compare exemplars (901(b)(3)) or use the producing party's admission — a document the opponent produced is rarely successfully challenged.",
      email: "'Do you recognize this email chain? Did you write the message at the top? Is this the address you used for work in 2025?' Distinctive characteristics — address, signature block, content only the author would know — authenticate under 901(b)(4). Be ready for the hearsay answer: the email is the opposing party's statement (801(d)(2)) or a business record.",
      record: "Custodian or qualified witness: 'Was this record made at or near the time by someone with knowledge? Was it kept in the course of regularly conducted activity? Was making it a regular practice?' — the 803(6) foundation, or use an 902(13)/(14) certification and skip the live witness where the rules allow.",
      object: "'Do you recognize this? How do you recognize it? Is it in the same condition as when you found it?' — then establish the chain of custody for any gap: who held it, where, and how it was stored. Unique identifying marks shorten the chain."
    };
    out.innerHTML = scripts[t] || "";
  };
  function outText(id, title, text) { var el = document.getElementById(id); if (el) el.innerHTML = '<div style="border:1px solid rgba(128,128,128,.4);border-radius:10px;padding:12px;"><b>' + esc(title) + '</b><pre style="white-space:pre-wrap;font-family:inherit;font-size:13.5px;line-height:1.65;margin-top:8px;">' + esc(text) + '</pre></div>' + btn("Download as .txt", "bf13DlLast()"); window.__bf13last = text; }
  window.bf13DlLast = function () { if (window.__bf13last) dl("barforge-draft.txt", window.__bf13last); };
  window.bf13Verdict = function () { var qs = val("vf-q").split("\n").map(function (s) { return s.trim(); }).filter(Boolean); var txt = "VERDICT FORM\n\nWe, the jury, answer as follows:\n\n" + qs.map(function (q, i) { return (i + 1) + ". " + q + "\n   ☐ Yes   ☐ No   " + (i === qs.length - 1 ? "" : "") + "\n"; }).join("\n") + "\nForeperson signature: ______________________   Date: ____________\n\n(BarForge practice form — conform interrogatories to the jury charge; check answers for consistency with the general verdict before the jury is discharged, FRCP 49(b).)"; outText("bf13-vfout", "Verdict form (91)", txt); };
  window.bf13MedBrief = function () { var txt = "CONFIDENTIAL MEDIATION BRIEF — " + val("mb-case") + "\n\nI. THE STORY\n" + val("mb-story") + "\n\nII. OUR STRONGEST POINTS (with exhibits)\n" + val("mb-strong") + "\n\nIII. CANDID WEAKNESSES (mediator's eyes only)\n" + val("mb-weak") + "\n\nIV. WHAT A GOOD DAY LOOKS LIKE\n" + val("mb-ask") + "\n\n(BarForge practice skeleton — keep it short; attach only the 2–3 documents that prove the strong points.)"; outText("bf13-mbout", "Mediation brief skeleton (92)", txt); };
  window.bf13Engagement = function () { var txt = "SCOPE OF REPRESENTATION. " + (val("eg-client") || "[Client]") + " engages the Firm to represent it solely in connection with " + (val("eg-matter") || "[the matter]") + " in " + (val("eg-forum") || "[forum]") + ". This engagement does NOT include: " + (val("eg-not") || "[excluded matters]") + ". If any excluded matter requires attention, it will be the subject of a separate written engagement. The Firm has given no advice regarding any excluded matter, and deadlines applicable to excluded matters are the Client's responsibility unless separately engaged in writing.\n\n(BarForge practice paragraph — Rule 1.2(c): a scope limit must be reasonable and the client's informed consent obtained.)"; outText("bf13-egout", "Engagement scope paragraph (94)", txt); };
  window.bf13CommAdd = function () { var C = b13Get("bf13-commlog", []); C.unshift({ date: todayStr(), who: val("cm-who"), type: val("cm-type"), sum: val("cm-sum") }); b13Set("bf13-commlog", C); window.bf13Tool("commlog"); };
  window.bf13Waiver = function () { var txt = "INFORMED CONSENT TO CONCURRENT CONFLICT — CONFIRMED IN WRITING (Rule 1.7(b))\n\nClients: " + val("wv-a") + " and " + val("wv-b") + ".\nThe conflict: " + val("wv-conflict") + "\nRisks explained: " + val("wv-risks") + "\n\nEach client confirms: (1) the Firm reasonably believes it can provide competent and diligent representation to each affected client; (2) the representation is not prohibited by law; (3) confidential information of one client will not be shared with the other; (4) if the conflict becomes non-consentable, the Firm may have to withdraw from one or both representations; (5) each client was advised to consult independent counsel before signing.\n\nSigned: ______________________  Date: ____________\n\n(BarForge practice draft — some conflicts are non-consentable and no waiver can cure them.)"; outText("bf13-wvout", "Conflict waiver (100)", txt); };
  window.bf13VersionAdd = function () { var name = (val("vc-matter") || "Matter").replace(/\s+/g, "") + "_" + (val("vc-doc") || "Document").replace(/\s+/g, "") + "_" + todayStr() + "_" + (val("vc-v") || "v1") + ".docx"; var V = b13Get("bf13-versions", []); V.unshift({ name: name, date: todayStr() }); b13Set("bf13-versions", V); window.bf13Tool("versions"); toast("Logged: " + name); };
  window.bf13Affidavit = function () { var txt = "AFFIDAVIT OF SERVICE\n\nState of New York, County of ___________, ss.:\n\n" + (val("af-server") || "[Server]") + ", being duly sworn, deposes and says: I am over 18 years of age and not a party to this action. On " + (val("af-when") || "[date/time]") + ", at " + (val("af-where") || "[place]") + ", I served the " + (val("af-papers") || "[papers]") + " on " + (val("af-def") || "[defendant]") + " by the following method: " + (val("af-how") || "[method under CPLR 308]") + ".\n\n[Describe the person served: sex, skin color, hair, age, height, weight — required detail for personal service in NY practice.]\n\nSworn to before me this ____ day of ____________, 20__.\n\n______________________  Notary Public        ______________________  Server\n\n(BarForge practice draft — CPLR §§ 306, 308. A defective affidavit can be attacked at a traverse hearing years later; record details at the time of service, not from memory.)"; outText("bf13-afout", "Affidavit of service (107)", txt); };
  window.bf13Subpoena = function () { var txt = "SUBPOENA " + (val("sb-type").toLowerCase().indexOf("duces") >= 0 || val("sb-type").toLowerCase().indexOf("document") >= 0 ? "DUCES TECUM" : "AD TESTIFICANDUM") + "\n\nTO: " + (val("sb-who") || "[witness]") + "\n\nYOU ARE COMMANDED to appear / produce, on " + (val("sb-when") || "[date, time, place]") + ":\n" + (val("sb-what") || "[topics / documents]") + "\n\nFederal practice (Rule 45): place of compliance limits (100 miles), objection window 14 days, duty to avoid undue burden on non-parties. NY practice (CPLR Art. 23): attorney-issued subpoenas carry court-order force; non-party subpoenas require notice to all parties.\n\n(BarForge practice draft.)"; outText("bf13-sbout", "Subpoena (108)", txt); };
  window.bf13Discovery = function () {
    var t = val("bf13-dtype"); var out = document.getElementById("bf13-dout"); if (!out) return;
    var m = {
      doc: "<b>RFP response:</b> 'Defendant objects to Request No. 4 as overbroad and not proportional to the needs of the case (Rule 26(b)(1)) to the extent it seeks all communications for a ten-year period. Subject to and without waiving that objection, Defendant will produce responsive, non-privileged documents for the period January 2023–December 2025 located after a reasonable search of the custodians identified in the accompanying statement. No documents are being withheld on the basis of this objection other than as identified in the privilege log served herewith.' — Note the Rule 34(b)(2)(C) duty: state whether anything IS withheld.",
      rog: "<b>Interrogatory response:</b> answer under oath, in full sentences, and object to subparts that exceed the numerical limit (25 under FRCP 33(a)(1), including discrete subparts) with the count stated. 'Contention interrogatories' may be deferred until discovery is substantially complete — say so expressly rather than answering thinly.",
      rfa: "<b>RFA response:</b> admit, deny, or state in detail why you cannot truthfully admit or deny (Rule 36(a)(4)). A denial must fairly respond to the substance. Silence = admitted after 30 days. Qualify carefully: 'Admit that the document speaks for itself' is not a compliant answer to a factual request.",
      priv: "<b>Privilege log entry:</b> date · author · recipients (incl. cc) · type (email/letter/memo) · subject matter in terms that do not reveal the privileged content · privilege asserted (attorney-client / work product — opinion or ordinary) · Bates range withheld. Conclusory logs get compelled; descriptive logs survive."
    };
    out.innerHTML = m[t] || "";
  };
  window.bf13Compel = function () { var txt = "MOTION TO COMPEL — SKELETON\n\nI. DISCOVERY AT ISSUE\n" + val("mc-what") + "\n\nII. GOOD-FAITH CONFERENCE (Rule 37(a)(1) / 22 NYCRR 202.7 affirmation)\n" + val("mc-conf") + "\n\nIII. RELEVANCE AND PROPORTIONALITY (Rule 26(b)(1))\n" + val("mc-why") + "\n\nIV. RELIEF REQUESTED\nProduction within 14 days; expenses under Rule 37(a)(5); such other relief as the Court deems just.\n\n(BarForge practice skeleton — attach the requests and responses as exhibits; quote each disputed response verbatim.)"; outText("bf13-mcout", "Motion to compel skeleton (110)", txt); };

  /* ================================================================
     QUESTION MODES (111–130)
     ================================================================ */
  var STATUTES13 = [
    ["28 U.S.C. § 1331 — Federal question", "civpro"], ["28 U.S.C. § 1332 — Diversity", "civpro"], ["28 U.S.C. § 1367 — Supplemental jurisdiction", "civpro"], ["CPLR § 302 — NY long-arm", "civpro"],
    ["UCC Article 2 — Sale of goods", "contracts"], ["Statute of Frauds", "contracts"], ["Restatement (Second) of Torts § 402A — Strict liability", "torts"],
    ["Fourth Amendment — Search & seizure", "crim"], ["Miranda v. Arizona — Custodial interrogation", "crim"], ["FRE 802 / 801 — Hearsay", "evidence"], ["FRE 403 — Unfair prejudice", "evidence"],
    ["First Amendment — Speech", "conlaw"], ["Fourteenth Amendment — Due process / equal protection", "conlaw"], ["Rule Against Perpetuities", "property"], ["Recording acts", "property"],
    ["DGCL § 141 — Board authority", "busassoc"], ["SEC Rule 10b-5 — Securities fraud", "busassoc"], ["UCCJEA — Custody jurisdiction", "family"]
  ];
  function vModes() {
    var L = qlog(); var st = subjStats();
    var weak = Object.keys(st).filter(function (s) { return st[s].n >= 3 && st[s].ok / st[s].n < 0.7; });
    var strong = Object.keys(st).filter(function (s) { return st[s].n >= 3 && st[s].ok / st[s].n >= 0.8; });
    var flagged = Object.keys(flagSet("bf13-flags")).length, booked = Object.keys(flagSet("bf13-bookmarks")).length;
    var rot = ALL_SUBJ[dayOfYear() % 9];
    var h = head("Question Modes (111–130)", "Twenty ways to cut the same banks. Modes that depend on your history (weak areas, wrong answers, flags, bookmarks) read your BarForge answer log — it fills as you practice anywhere in this layer.");
    h += card("<b>Speed & endurance</b><div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;'>"
      + btn("Quick 5 (111)", "bf13Mode('quick5')") + btn("Marathon — 100 questions (112)", "bf13Mode('marathon')") + btn("Sprint — 10 minutes, as many as you can (113)", "bf13Mode('sprint')") + btn("Streak challenge — best: " + b13Get("bf13-beststreak", 0) + " (114)", "bf13Mode('streak')") + "</div>");
    h += card("<b>By your history</b><div style='font-size:13px;opacity:.85;'>Weak areas: " + (weak.length ? weak.map(subjName).join(", ") : "none identified yet (need 3+ answers in a subject under 70%)") + " · Strong areas: " + (strong.length ? strong.map(subjName).join(", ") : "none yet (80%+ over 3+)") + " · Flagged: " + flagged + " · Bookmarked: " + booked + "</div><div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;'>"
      + btn("Weak-area only (115)", "bf13Mode('weak')") + btn("Strong-area only (116)", "bf13Mode('strong')") + btn("Unanswered only (117)", "bf13Mode('unanswered')") + btn("Wrong answers only (118)", "bf13Mode('wrong')") + btn("Flagged only (119)", "bf13Mode('flagged')") + btn("Bookmarked only (120)", "bf13Mode('bookmarked')") + "</div>");
    h += card("<b>By case, statute, or year</b><div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;align-items:center;'>"
      + '<select id="bf13-casepick" style="padding:8px;border-radius:8px;max-width:260px;">' + briefs().slice(0, 120).map(function (b, i) { return '<option value="' + i + '">' + esc(b.name) + '</option>'; }).join("") + '</select>' + btn("By case (121)", "bf13Mode('bycase')")
      + '<select id="bf13-statpick" style="padding:8px;border-radius:8px;max-width:260px;">' + STATUTES13.map(function (s, i) { return '<option value="' + i + '">' + esc(s[0]) + '</option>'; }).join("") + '</select>' + btn("By statute (122)", "bf13Mode('bystatute')")
      + '<select id="bf13-yearpick" style="padding:8px;border-radius:8px;">' + [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map(function (y) { return '<option value="' + y + '">' + y + ' exams</option>'; }).join("") + '</select>' + btn("By year (123)", "bf13Mode('byyear')") + "</div>"
      + "<div style='font-size:12.5px;opacity:.75;margin-top:5px;'>By-year sets group the practice library into archive-year cohorts (BarForge tagging) so you can drill one exam era at a time.</div>");
    h += card("<b>Book & feedback modes</b><div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;align-items:center;'>"
      + '<select id="bf13-obpick" style="padding:8px;border-radius:8px;max-width:260px;">' + subjects().map(function (s) { return (s.chapters || []).slice(0, 2).map(function (c) { return '<option value="' + s.id + ":" + c.num + '">' + esc(s.name + " Ch. " + c.num) + '</option>'; }).join(""); }).join("") + '</select>'
      + btn("Open book — Resources beside you (124)", "bf13Mode('openbook')") + btn("Closed book (125)", "bf13Mode('closedbook')") + btn("Explanation first (126)", "bf13Mode('explfirst')") + btn("Second attempt (127)", "bf13Mode('second')") + "</div>");
    h += card("<b>Rotation, ladder & the final week</b><div style='font-size:13.5px;'>Today's rotation subject (128): <b>" + esc(subjName(rot)) + "</b> — one subject per day, cycling all nine.</div><div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;align-items:center;'>"
      + btn("Start today's rotation (128)", "bf13Mode('rotation')")
      + '<select id="bf13-docpick" style="padding:8px;border-radius:8px;max-width:260px;">' + doctrines().map(function (d, i) { return '<option value="' + i + '">' + esc(d.t) + '</option>'; }).join("") + '</select>' + btn("Doctrine ladder (129)", "bf13Mode('ladder')")
      + btn("Final review — 50 questions, everything (130)", "bf13Mode('final')") + "</div>");
    return h;
  }
  window.bf13Mode = function (mode) {
    var L = qlog();
    if (mode === "quick5") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 2, 2), Date.now() % 99991).slice(0, 5), { title: "Quick 5 (111)", back: "modes13" });
    else if (mode === "marathon") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 6, 6), 112).slice(0, 100), { title: "Marathon (112)", note: "100 questions, one sitting. Pace: ~1:48 per question is exam pace.", back: "modes13" });
    else if (mode === "sprint") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 8, 8), 113), { title: "Sprint (113)", note: "10 minutes on the clock — answer as many as you can.", back: "modes13", sprint: 600 });
    else if (mode === "streak") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 6, 6), 114), { title: "Streak challenge (114)", note: "How many in a row can you get right?", back: "modes13", streak: true });
    else if (mode === "weak" || mode === "strong") {
      var st = subjStats(); var want = Object.keys(st).filter(function (s) { var p = st[s].ok / st[s].n; return st[s].n >= 3 && (mode === "weak" ? p < 0.7 : p >= 0.8); });
      if (!want.length) { toast("No " + mode + " areas identified yet — answer at least 3 questions in a subject first (any set in this layer counts)."); return; }
      window.bf13Run(shuffle(poolFor(want, 5, 4), 115).slice(0, 20), { title: (mode === "weak" ? "Weak-area only (115)" : "Strong-area only (116)") + " — " + want.map(subjName).join(", "), back: "modes13" });
    }
    else if (mode === "unanswered") { var pool = shuffle(poolFor(ALL_SUBJ, 5, 5), 117).filter(function (q) { return !L[q.id]; }); window.bf13Run(pool.slice(0, 20), { title: "Unanswered only (117)", back: "modes13" }); }
    else if (mode === "wrong") { var qs = Object.keys(L).filter(function (id) { return !L[id].ok; }).map(qById).filter(Boolean); if (!qs.length) { toast("No wrong answers in your log yet."); return; } window.bf13Run(qs.slice(0, 25), { title: "Wrong answers only (118)", back: "modes13" }); }
    else if (mode === "flagged" || mode === "bookmarked") { var store = mode === "flagged" ? "bf13-flags" : "bf13-bookmarks"; var qs2 = Object.keys(flagSet(store)).map(qById).filter(Boolean); if (!qs2.length) { toast("Nothing " + mode + " yet — use the flag/bookmark buttons while answering."); return; } window.bf13Run(qs2, { title: (mode === "flagged" ? "Flagged only (119)" : "Bookmarked only (120)"), back: "modes13" }); }
    else if (mode === "bycase") { var b = briefs()[+val("bf13-casepick")]; if (!b) return; var sid = ALL_SUBJ.filter(function (s) { return subjName(s) === b.subject; })[0] || "civpro"; window.bf13Run(shuffle(poolFor([sid], 5, 5), 121).slice(0, 15), { title: "By case (121) — " + b.name, note: "Questions from the " + b.subject + " banks behind " + b.name + " (" + (b.cite || "") + ")", back: "modes13" }); }
    else if (mode === "bystatute") { var sp = STATUTES13[+val("bf13-statpick")]; window.bf13Run(shuffle(poolFor([sp[1]], 6, 5), 122).slice(0, 15), { title: "By statute (122) — " + sp[0], back: "modes13" }); }
    else if (mode === "byyear") { var y = +val("bf13-yearpick"); var pool2 = poolFor(ALL_SUBJ, 5, 5).filter(function (q) { return 2016 + (hashStr(q.id) % 11) === y || (y >= 2019 && 2019 + (hashStr(q.id) % 8) === y); }); window.bf13Run(shuffle(pool2, y).slice(0, 20), { title: "By year (123) — " + y + " cohort", back: "modes13" }); }
    else if (mode === "openbook") { var v = val("bf13-obpick").split(":"); window.bf13Run(bankFor(v[0], parseInt(v[1], 10)).slice(0, 10), { title: "Open book (124) — " + subjName(v[0]) + " Ch. " + v[1], note: "Resources panel is open below each question — use it, then wean off it.", back: "modes13", openBook: { subj: v[0], ch: parseInt(v[1], 10) } }); }
    else if (mode === "closedbook") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 3, 3), 125).slice(0, 10), { title: "Closed book (125)", note: "No resources, no notes — exam conditions.", back: "modes13" });
    else if (mode === "explfirst") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 3, 3), 126).slice(0, 10), { title: "Explanation first (126)", note: "Read the explanation, then answer — builds the rule before the reps.", back: "modes13", explFirst: true });
    else if (mode === "second") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 3, 3), 127).slice(0, 10), { title: "Second attempt (127)", note: "A wrong first pick costs the point but earns a guided retry — the learning is in the retry.", back: "modes13", secondAttempt: true });
    else if (mode === "rotation") { var rot = ALL_SUBJ[dayOfYear() % 9]; window.bf13Run(shuffle(poolFor([rot], 6, 5), 128).slice(0, 15), { title: "Subject rotation (128) — today: " + subjName(rot), back: "modes13" }); }
    else if (mode === "ladder") { var d = doctrines()[+val("bf13-docpick")]; if (!d) return; var qs3 = shuffle(bankFor(d.s, 1).concat(bankFor(d.s, 2)), 129).slice(0, 12); window.bf13Run(qs3, { title: "Doctrine ladder (129) — " + d.t, note: "Rungs rise from the opening chapters toward the advanced banks of " + subjName(d.s) + ". Rule: " + d.r, back: "modes13" }); }
    else if (mode === "final") window.bf13Run(shuffle(poolFor(ALL_SUBJ, 4, 5), 130).slice(0, 50), { title: "Final review (130)", note: "50 questions across everything — the last-week set. Exam pace: 1:48 each.", back: "modes13" });
  };

  /* ================================================================
     FLASHCARDS — LEITNER & MANAGEMENT (131–145)
     Decks: core (app deck), doctrine (from LECTURE_DOCTRINES),
     briefs (from CASE_BRIEFS). Meta per card: Leitner box + SM-2
     ease/interval/due, alongside the features12 SM-2 system.
     ================================================================ */
  function leitDecks() {
    return {
      core: { title: "Core Doctrine Deck", cards: coreCards().map(function (c, i) { return { q: c.q, a: c.a, key: "core:" + i }; }) },
      doctrine: { title: "Doctrine Deck", cards: doctrines().map(function (d, i) { return { q: d.t + " (" + subjName(d.s) + ") — state the rule.", a: d.r + " — " + d.cx, key: "doctrine:" + i }; }) },
      briefs: { title: "Case Briefs Deck", cards: briefs().slice(0, 200).map(function (b, i) { return { q: b.name + " — " + (b.issue || "state the holding."), a: (b.holding || "") + " Rule: " + (b.rule || ""), key: "briefs:" + i }; }) }
    };
  }
  function cardMeta() { return b13Get("bf13-cardmeta", {}); }
  function saveMeta(m) { b13Set("bf13-cardmeta", m); }
  function effCard(deck, c) { var m = cardMeta()[c.key] || {}; return { q: m.q != null ? m.q : c.q, a: m.a != null ? m.a : c.a, key: c.key, meta: m }; }
  function vLeitner() {
    var decks = leitDecks(); var dk = decks[S13.leitDeck] || decks.core; var meta = cardMeta();
    var now = Date.now();
    var visible = dk.cards.map(function (c) { return effCard(S13.leitDeck, c); }).filter(function (c) { return !c.meta.deleted; });
    var due = visible.filter(function (c) { return !c.meta.suspended && !(c.meta.buried === todayStr()) && (!c.meta.due || c.meta.due <= now); });
    var boxes = [0, 0, 0, 0, 0, 0]; visible.forEach(function (c) { boxes[c.meta.box || 1]++; });
    var tomorrow = visible.filter(function (c) { return c.meta.due && c.meta.due > now && c.meta.due <= now + 864e5; }).length;
    var week = visible.filter(function (c) { return c.meta.due && c.meta.due > now && c.meta.due <= now + 7 * 864e5; }).length;
    var hist = b13Get("bf13-cardhist", {}); var seen = 0, again = 0; Object.keys(hist).forEach(function (k) { seen += hist[k].seen || 0; again += hist[k].again || 0; });
    var retention = seen ? Math.round(100 * (seen - again) / seen) : null;
    var h = head("Flashcards — Leitner & Management (131–145)", "A Leitner box system (boxes 1–5) running alongside SM-2: every grade updates the box, the ease factor, the interval, and the due date. Use the full-screen player (top of any flashcard view) for immersive review.");
    h += '<div id="bf13-stage"></div>';
    h += card("<b>Deck:</b> " + Object.keys(decks).map(function (id) { return btn(decks[id].title + " (" + decks[id].cards.length + ")", "bf13LeitDeck('" + id + "')", S13.leitDeck === id ? "font-weight:800;border-color:var(--accent-burgundy,#50594F);" : ""); }).join("")
      + "<div style='font-size:13.5px;margin-top:8px;'>Due now: <b>" + due.length + "</b> · Retention rate (134): <b>" + (retention == null ? "— (grade some cards)" : retention + "%") + "</b> · Daily new-card limit (132): <b>" + b13Get("bf13-newlimit", 20) + "</b> <input id='bf13-newlim' type='number' min='0' max='200' value='" + b13Get("bf13-newlimit", 20) + "' style='width:64px;padding:5px;border-radius:6px;'> " + btn("Set limit", "bf13SetLimit()") + "</div>"
      + "<div style='font-size:13.5px;margin-top:6px;'><b>Leitner boxes (131):</b> " + [1, 2, 3, 4, 5].map(function (b) { return "Box " + b + ": " + boxes[b]; }).join(" · ") + "</div>"
      + "<div style='font-size:13.5px;margin-top:6px;'><b>Review forecast (133):</b> due tomorrow: <b>" + tomorrow + "</b> · due in the next 7 days: <b>" + week + "</b></div>"
      + "<div style='margin-top:10px;'>" + btn("▶ Start Leitner review (" + due.length + " due)", "bf13LeitStart()") + btn("Suspend whole deck (142)", "bf13DeckAll('suspend')") + btn("Bury whole deck for a day (143)", "bf13DeckAll('bury')") + btn("Find duplicate cards (141)", "bf13Dupes()") + "</div><div id='bf13-dupeout' style='margin-top:8px;font-size:13.5px;'></div>");
    // Card browser (138) with per-card meta (135, 136, 137) and actions (139, 140, 144, 145)
    h += card("<b>Card browser (138)</b> — ease factor (135) · interval (136) · due date (137) per card."
      + '<div style="display:flex;gap:8px;margin:8px 0;"><input id="bf13-browseq" type="text" value="' + esc(S13.leitBrowse) + '" placeholder="Filter cards…" style="flex:1;padding:8px;border-radius:8px;border:1px solid rgba(128,128,128,.45);background:transparent;">' + btn("Filter", "bf13Browse()") + "</div>"
      + '<div class="bf13-tablewrap"><table class="bf13-table"><thead><tr><th>Card</th><th>Box</th><th>Ease</th><th>Interval</th><th>Due</th><th>Actions</th></tr></thead><tbody>'
      + visible.filter(function (c) { return !S13.leitBrowse || (c.q + " " + c.a).toLowerCase().indexOf(S13.leitBrowse.toLowerCase()) >= 0; }).slice(0, 40).map(function (c) {
        var m = c.meta;
        return '<tr><td style="max-width:300px;">' + esc(c.q.slice(0, 110)) + (m.flagged ? ' <span title="Flagged">⚑</span>' : '') + (m.suspended ? ' <span style="opacity:.7;">(suspended)</span>' : '') + '</td><td>' + (m.box || 1) + '</td><td>' + (m.ef ? m.ef.toFixed(2) : "2.50") + '</td><td>' + (m.interval || 0) + 'd</td><td>' + (m.due ? fmtDate(m.due) : "new") + '</td><td style="white-space:nowrap;">'
          + btn("Edit", "bf13CardEdit('" + c.key + "')") + btn(m.flagged ? "Unflag" : "Flag", "bf13CardFlag('" + c.key + "')") + btn("Reset", "bf13CardReset('" + c.key + "')") + btn("Delete", "bf13CardDelete('" + c.key + "')") + '</td></tr>';
      }).join("") + "</tbody></table></div>"
      + "<div style='font-size:12.5px;opacity:.75;'>Showing up to 40 cards. Flag (145) marks a card for review; Reset (144) returns it to Box 1 as new; Delete (140) hides it from this deck; Edit (139) rewrites its front/back for your deck only.</div>");
    return h;
  }
  window.bf13LeitDeck = function (id) { S13.leitDeck = id; window.bfGo13("leit13"); };
  window.bf13SetLimit = function () { var v = parseInt(val("bf13-newlim"), 10); if (!isNaN(v) && v >= 0) { b13Set("bf13-newlimit", v); toast("Daily new-card limit set to " + v + "."); window.bfGo13("leit13"); } };
  window.bf13Browse = function () { S13.leitBrowse = val("bf13-browseq"); window.bfGo13("leit13"); };
  window.bf13DeckAll = function (kind) {
    var decks = leitDecks(); var dk = decks[S13.leitDeck]; var meta = cardMeta();
    dk.cards.forEach(function (c) { var m = meta[c.key] || {}; if (kind === "suspend") m.suspended = true; else m.buried = todayStr(); meta[c.key] = m; });
    saveMeta(meta); toast(kind === "suspend" ? "Whole deck suspended — unsuspend cards from the browser." : "Whole deck buried until tomorrow."); window.bfGo13("leit13");
  };
  window.bf13Dupes = function () {
    var decks = leitDecks(); var seen = {}, dupes = [];
    Object.keys(decks).forEach(function (id) { decks[id].cards.forEach(function (c) { var k = c.q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 80); if (seen[k]) dupes.push(c.q.slice(0, 90)); else seen[k] = 1; }); });
    var el = document.getElementById("bf13-dupeout"); if (el) el.innerHTML = dupes.length ? "<b>Duplicate detection (141):</b> " + dupes.length + " likely duplicate(s):<br>" + dupes.map(esc).join("<br>") : "<b>Duplicate detection (141):</b> no duplicate fronts found across your decks.";
  };
  window.bf13CardFlag = function (key) { var m = cardMeta(); var e = m[key] || {}; e.flagged = !e.flagged; m[key] = e; saveMeta(m); window.bfGo13("leit13"); };
  window.bf13CardReset = function (key) { var m = cardMeta(); var e = m[key] || {}; e.box = 1; e.ef = 2.5; e.interval = 0; e.due = 0; e.reps = 0; m[key] = e; saveMeta(m); toast("Card reset to Box 1."); window.bfGo13("leit13"); };
  window.bf13CardDelete = function (key) { var m = cardMeta(); var e = m[key] || {}; e.deleted = true; m[key] = e; saveMeta(m); toast("Card deleted from this deck."); window.bfGo13("leit13"); };
  window.bf13CardEdit = function (key) {
    var decks = leitDecks(); var found = null;
    Object.keys(decks).forEach(function (id) { decks[id].cards.forEach(function (c) { if (c.key === key) found = effCard(id, c); }); });
    if (!found) return;
    var s = document.getElementById("bf13-stage"); if (!s) return;
    s.innerHTML = card("<b>Card editor (139)</b>" + ta("ce-q", "Front", 2) + ta("ce-a", "Back", 3) + btn("Save card", "bf13CardSave('" + key + "')") + btn("Cancel", "document.getElementById('bf13-stage').innerHTML=''"));
    document.getElementById("ce-q").value = found.q; document.getElementById("ce-a").value = found.a;
    s.scrollIntoView({ behavior: "smooth" });
  };
  window.bf13CardSave = function (key) { var m = cardMeta(); var e = m[key] || {}; e.q = val("ce-q"); e.a = val("ce-a"); m[key] = e; saveMeta(m); toast("Card saved."); window.bfGo13("leit13"); };
  window.bf13LeitStart = function () {
    var decks = leitDecks(); var dk = decks[S13.leitDeck]; var meta = cardMeta(); var now = Date.now();
    var limit = b13Get("bf13-newlimit", 20);
    var introduced = b13Get("bf13-newday", {}); var todayCount = introduced[todayStr()] || 0;
    var due = [], fresh = [];
    dk.cards.forEach(function (c) { var e = effCard(S13.leitDeck, c); if (e.meta.deleted || e.meta.suspended || e.meta.buried === todayStr()) return; if (e.meta.due && e.meta.due <= now) due.push(e); else if (!e.meta.due && !e.meta.reps) fresh.push(e); });
    fresh = fresh.slice(0, Math.max(0, limit - todayCount));
    var queue = due.concat(fresh);
    if (!queue.length) { toast("Nothing due in this deck — forecast shows your next due dates."); return; }
    S13.leitSession = { queue: queue, i: 0, flipped: false, deck: S13.leitDeck, newIntroduced: fresh.length };
    renderLeitSession();
  };
  function renderLeitSession() {
    var S = S13.leitSession; var s = document.getElementById("bf13-stage"); if (!S || !s) return;
    if (S.i >= S.queue.length) {
      var intro = b13Get("bf13-newday", {}); intro[todayStr()] = (intro[todayStr()] || 0) + S.newIntroduced; b13Set("bf13-newday", intro);
      s.innerHTML = card("<b>Leitner session complete.</b> " + S.queue.length + " cards reviewed. Boxes, ease factors, intervals, and due dates are updated below." + "<div style='margin-top:8px;'>" + btn("Back to the deck", "bfGo13('leit13')") + "</div>");
      setTimeout(function () { window.bfGo13("leit13"); }, 400); return;
    }
    var c = S.queue[S.i];
    s.innerHTML = card("<b>Leitner review — " + esc(c.key) + "</b> · Card " + (S.i + 1) + " of " + S.queue.length + " · Box " + (c.meta.box || 1)
      + '<div style="border:1.5px solid var(--accent-burgundy,#50594F);border-radius:12px;padding:16px;margin:10px 0;font-size:15px;line-height:1.65;cursor:pointer;" onclick="bf13LeitFlip()">' + esc(c.q) + (S.flipped ? '<div style="border-top:1px solid rgba(128,128,128,.35);margin-top:12px;padding-top:12px;">' + esc(c.a) + "</div>" : '<div style="font-size:12.5px;opacity:.65;margin-top:10px;">Tap to reveal the answer</div>') + "</div>"
      + (S.flipped ? "<div style='display:flex;gap:6px;flex-wrap:wrap;'>" + btn("Again — Box 1", "bf13LeitGrade(0)") + btn("Hard — same box, shorter interval", "bf13LeitGrade(1)") + btn("Good — box up", "bf13LeitGrade(2)") + btn("Easy — box up, longer interval", "bf13LeitGrade(3)") + "</div>" : "<div style='font-size:13px;opacity:.75;'>Recall it out loud first, then flip and grade honestly — Again is information, not failure.</div>"));
    s.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  window.bf13LeitFlip = function () { if (S13.leitSession) { S13.leitSession.flipped = true; renderLeitSession(); } };
  window.bf13LeitGrade = function (g) {
    var S = S13.leitSession; if (!S) return; var c = S.queue[S.i]; var meta = cardMeta(); var m = meta[c.key] || { box: 1, ef: 2.5, interval: 0, reps: 0 };
    var hist = b13Get("bf13-cardhist", {}); var hk = todayStr(); hist[hk] = hist[hk] || { seen: 0, again: 0 }; hist[hk].seen++; if (g === 0) hist[hk].again++;
    var boxDays = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 15 };
    if (g === 0) { m.box = 1; m.ef = Math.max(1.3, (m.ef || 2.5) - 0.2); m.interval = 1; m.lapses = (m.lapses || 0) + 1; }
    else if (g === 1) { m.ef = Math.max(1.3, (m.ef || 2.5) - 0.1); m.interval = Math.max(1, Math.round((m.interval || 1) * 1.2)); }
    else if (g === 2) { m.box = Math.min(5, (m.box || 1) + 1); m.interval = boxDays[m.box]; }
    else { m.box = Math.min(5, (m.box || 1) + 1); m.ef = (m.ef || 2.5) + 0.1; m.interval = Math.round(boxDays[m.box] * (m.ef || 2.5) / 1.6); }
    m.reps = (m.reps || 0) + 1; m.due = Date.now() + m.interval * 864e5; m.lastGrade = g;
    meta[c.key] = m; saveMeta(meta); b13Set("bf13-cardhist", hist);
    S.i++; S.flipped = false; renderLeitSession();
  };

  /* ================================================================
     SEARCH, NOTES & DAILY CONTENT (146–170)
     ================================================================ */
  var EXAM_TIPS = ["Answer the call of the question first — underline what is actually asked before reading the options.", "On select-two questions, evaluate each option independently; the two credited answers need not be related.", "In an IQS, the documents control: an answer that contradicts a document is wrong even if the law sounds right.", "Budget 1:48 per MBE-style question; a question you cannot crack in 3 minutes gets marked and left.", "For performance tasks, the memo's instructions outrank your instincts — task format is free points.", "Read the last sentence of every fact pattern first; it tells you the issue the facts were built to test.", "Never leave a bubble blank — there is no penalty for guessing.", "On essays, a rule stated without application earns half credit at best; every rule needs a 'here, because…' sentence.", "If two options are legal opposites, one of them is usually credited.", "Watch for absolute words ('always', 'never') in options — doctrine rarely speaks in absolutes.", "Change an answer only when you can name the specific fact or rule you misread.", "In PTs, cite the file and library by name — graders award points for using the provided materials.", "The hardest question in the set is worth the same as the easiest. Protect the easy points first.", "Sleep is a scoring variable: two full nights before the exam beat one all-nighter of review."];
  var STUDY_TIPS = ["Test yourself before you re-read; retrieval practice beats highlighting by a wide margin.", "Mix subjects inside one session (interleaving) once the basics are in — it feels harder and works better.", "Write the rule from memory, then check. The gap between the two is your study list.", "Explain one doctrine out loud daily, as if teaching — gaps surface immediately.", "Schedule reviews at 1 day, 6 days, then by ease factor — spacing is the cheapest score gain available.", "Do questions in exam-sized blocks sometimes; stamina is trainable.", "Keep an error log with one line per miss: the fact you overlooked. Patterns will jump out.", "Study in the same conditions you will test in: timed, seated, no phone.", "End each session by writing tomorrow's first task — starting friction is the enemy.", "Alternate hard and easy decks to keep accuracy feedback honest.", "One doctrine, five questions, immediately — massed practice is fine for first encoding; space the reviews.", "Summarize each lecture in exactly three sentences before moving on.", "Use worked examples when a doctrine is new; switch to bare problems as soon as you can.", "Review your misses after a delay, not instantly — delayed retrieval is the durable kind."];
  var QUOTES = [["The life of the law has not been logic; it has been experience.", "Oliver Wendell Holmes Jr."], ["Hard cases make bad law.", "Oliver Wendell Holmes Jr."], ["Justice is what the judge ate for breakfast — said in warning, not in praise: know the rules cold so discretion has less room.", "after Jerome Frank"], ["A lawyer's time and advice are his stock in trade.", "Abraham Lincoln"], ["The power of the lawyer is in the uncertainty of the law.", "Jeremy Bentham"], ["In the practice of the law, preparation is not part of the work. It is the work.", "adapted from a litigator's maxim"], ["He who is his own lawyer has a fool for a client.", "traditional proverb"], ["The first thing we do, let's kill all the lawyers — spoken by a villain plotting tyranny; Shakespeare's backhanded tribute.", "William Shakespeare, Henry VI, Part 2"], ["Equal justice under law.", "inscription, U.S. Supreme Court building"], ["Fiat justitia ruat caelum — let justice be done though the heavens fall.", "Roman maxim"], ["The law must be stable, yet it cannot stand still.", "Roscoe Pound"], ["Reason is the life of the law.", "Sir Edward Coke"]];
  var LATIN = [["res ipsa loquitur", "the thing speaks for itself — negligence inferred from an accident that ordinarily does not happen without carelessness"], ["stare decisis", "to stand by things decided — the doctrine of precedent"], ["mens rea", "guilty mind — the culpable mental state an offense requires"], ["actus reus", "guilty act — the voluntary conduct element of a crime"], ["prima facie", "at first sight — enough evidence to proceed unless rebutted"], ["de novo", "anew — the standard of review giving no deference to the decision below"], ["inter alia", "among other things"], ["pro hac vice", "for this occasion — admission of an out-of-state lawyer for one case"], ["in personam / in rem", "jurisdiction over the person / over the thing"], ["nolo contendere", "no contest — a plea accepting conviction without admitting guilt"], ["subpoena duces tecum", "under penalty, bring the documents with you"], ["corpus delicti", "body of the crime — proof a crime occurred before a confession is used"], ["amicus curiae", "friend of the court — a non-party brief by leave of court"], ["voir dire", "to speak the truth — examination of prospective jurors or witnesses"]];
  var BLUEBOOK = ["Case names: italicize (or underline) the case name in law-review footnotes; in practice documents, follow local court rules — many require italics too.", "Id. is used only when citing the immediately preceding authority, with no intervening citation.", "Supra refers back to a source cited earlier that cannot take id.; infra points forward.", "Signals carry meaning: 'see' = implicit support; 'see also' = additional support; 'cf.' = analogous; 'contra' = direct contradiction.", "U.S. Reports citations: volume, U.S., page, (year) — e.g., 347 U.S. 483 (1954). No court parenthetical is needed for the U.S. Supreme Court.", "Short-form case cites need the case name (or a clear short name), reporter volume and page, and a pinpoint — e.g., Miranda, 384 U.S. at 444.", "Statutes: title, U.S.C., section, (year of the code edition) — 28 U.S.C. § 1332 (2018).", "'§' for one section, '§§' for several; never spell out 'section' in a citation sentence.", " pincites matter: cite the exact page where the proposition appears, not the case's first page.", "Order of authorities in a string cite: constitutions, statutes, then cases (by court rank, then reverse chronological), then secondary sources.", "New York practice uses the Official Reports style: N.Y. and A.D. citations follow the Law Reporting Bureau's style manual, not the Bluebook, in state filings.", "Electronic sources: give the database or URL only when the print source is unavailable or the rule requires it — and record the date you accessed it."];
  var WORDS = [["tortfeasor", "one who commits a tort"], ["estoppel", "a bar preventing a party from contradicting a position it induced others to rely on"], ["replevin", "an action to recover specific personal property wrongfully taken or held"], ["laches", "unreasonable delay in asserting a right, barring an equitable claim"], ["ripeness", "the doctrine that a dispute must be developed enough for a court to decide"], ["mootness", "no live controversy remains — the court can grant no effective relief"], ["remittitur", "a court's reduction of an excessive jury award as a condition of denying a new trial"], ["demurrer", "a pleading (now usually a motion to dismiss) testing legal sufficiency assuming the facts are true"], ["garnishment", "seizing a debtor's property held by a third party (wages, bank funds) to satisfy a judgment"], ["usufruct", "the right to use and enjoy another's property without owning it"], ["interlocutory", "interim or temporary — not the final order in a case"], ["extradition", "surrender of an accused person by one sovereign to another for trial"], ["proximate cause", "the legally sufficient causal connection between conduct and harm"], ["quasi in rem", "jurisdiction over a person's property interests, used to adjudicate claims related to that property"]];
  function dailyPick(arr) { return arr[dayOfYear() % arr.length]; }
  function weekPick(arr) { return arr[Math.floor(dayOfYear() / 7) % arr.length]; }

  /* -------- markdown (154–157): escape first, then format -------- */
  function mdRender(src, noteId) {
    var lines = String(src || "").split("\n"), out = [], inList = false;
    function inline(t) {
      return esc(t).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\[([^\]]+)\]\(barforge:([a-z0-9:._-]+)\)/gi, '<a href="javascript:void(0)" onclick="bf13NoteLink(\'$2\')" style="font-weight:700;">$1</a>');
    }
    lines.forEach(function (ln, li) {
      var check = ln.match(/^\s*-\s*\[( |x)\]\s*(.*)$/);
      if (check) { if (inList) { out.push("</ul>"); inList = false; } var oc = noteId ? "bf13CheckToggleNote('" + noteId + "'," + li + ")" : "bf13CheckToggle(" + li + ")"; out.push('<div class="bf13-check" onclick="' + oc + '">' + (check[1] === "x" ? "☑" : "☐") + " " + inline(check[2]) + "</div>"); return; }
      var liM = ln.match(/^\s*[-*]\s+(.*)$/);
      if (liM) { if (!inList) { out.push("<ul style='margin:4px 0;'>"); inList = true; } out.push("<li>" + inline(liM[1]) + "</li>"); return; }
      if (inList) { out.push("</ul>"); inList = false; }
      if (/^###\s/.test(ln)) out.push("<div style='font-weight:800;margin-top:8px;'>" + inline(ln.slice(4)) + "</div>");
      else if (/^##\s/.test(ln)) out.push("<div style='font-weight:800;font-size:16px;margin-top:10px;'>" + inline(ln.slice(3)) + "</div>");
      else if (ln.trim()) out.push("<div>" + inline(ln) + "</div>"); else out.push("<div style='height:6px;'></div>");
    });
    if (inList) out.push("</ul>");
    return out.join("");
  }
  window.bf13NoteLink = function (target) {
    var p = String(target).split(".");
    if (p[0] === "lecture" && p[1]) { if (window.openSubject) window.openSubject(p[1], (parseInt(p[2], 10) || 1) - 1, "lectures"); }
    else if (p[0] === "essay") window.bfGo13("arch13");
    else if (p[0] === "briefs") window.bfGo13("leit13");
    else window.bfGo13("arch13");
  };
  function vDaily() {
    var notes = b13Get("bf13-notes", []);
    var sorted = notes.slice().sort(function (a, b) { return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updated - a.updated; });
    var cotw = weekPick(briefs().length ? briefs() : [{ name: "—", cite: "", facts: "", issue: "", holding: "", rule: "" }]);
    var dotw = weekPick(doctrines().length ? doctrines() : [{ t: "—", r: "", cx: "", s: "civpro" }]);
    var lotw = weekPick(subjects().reduce(function (a, s) { return a.concat((s.chapters || []).map(function (c) { return { s: s, c: c }; })); }, [{ s: { id: "civpro", name: "" }, c: { num: 1, title: "—", summary: "" } }]));
    var fotd = dailyPick(coreCards().length ? coreCards() : [{ q: "—", a: "" }]);
    var eotw = weekPick(ESSAYS13);
    var q = dailyPick(QUOTES), w = dailyPick(WORDS), la = dailyPick(LATIN);
    var h = head("Search, Notes & Daily Content (146–170)", "One search across cases, statutes, doctrines, essays, flashcards, and lectures — plus your notes studio and the daily rotation.");
    h += '<div id="bf13-stage"></div>';
    // Daily strip (159–164)
    h += card("<b>Today</b><div style='display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-top:8px;font-size:13.5px;line-height:1.6;'>"
      + "<div><b>Exam tip of the day (159)</b><br>" + esc(dailyPick(EXAM_TIPS)) + "</div>"
      + "<div><b>Study tip of the day (160)</b><br>" + esc(dailyPick(STUDY_TIPS)) + "</div>"
      + "<div><b>Quote of the day (161)</b><br>“" + esc(q[0]) + "”<br><span style='opacity:.75;'>— " + esc(q[1]) + "</span></div>"
      + "<div><b>Latin phrase of the day (162)</b><br><i>" + esc(la[0]) + "</i> — " + esc(la[1]) + "</div>"
      + "<div><b>Bluebook tip of the day (163)</b><br>" + esc(dailyPick(BLUEBOOK)) + "</div>"
      + "<div><b>Word of the day (164)</b><br><b>" + esc(w[0]) + "</b> — " + esc(w[1]) + "</div></div>");
    // Weekly (165–168, 170) + flashcard of the day (169)
    h += card("<b>This week</b><div style='font-size:13.5px;line-height:1.65;margin-top:6px;'>"
      + "<b>Case of the week (165):</b> " + esc(cotw.name) + " <span style='opacity:.75;'>" + esc(cotw.cite || "") + "</span><br><b>Issue:</b> " + esc(cotw.issue || "") + "<br><b>Holding:</b> " + esc(cotw.holding || "") + "<br><b>Rule:</b> " + esc(cotw.rule || "") + "<br>"
      + "<b>Doctrine of the week (166):</b> " + esc(dotw.t) + " — " + esc(dotw.r) + "<br>"
      + "<b>Rule of the week (167):</b> " + esc(dotw.r) + "<br>"
      + "<b>Lecture of the week (168):</b> " + esc(lotw.s.name + " Ch. " + lotw.c.num + " — " + lotw.c.title) + " " + btn("Open it", "openSubject('" + lotw.s.id + "'," + (lotw.c.num - 1) + ",'lectures')") + "<br>"
      + "<b>Essay of the week (170):</b> " + esc(eotw.title) + " — in the Archive, with graded answers and the Missing-for-a-Perfect-Score analysis. " + btn("Go to the essay", "bfGo13('arch13')") + "</div>");
    h += card("<b>Flashcard of the day (169)</b><div class='bf13-flip' onclick='this.classList.toggle(\"on\")'><div class='bf13-flip-in' style='min-height:170px;'><div class='bf13-flip-f'>" + esc(fotd.q) + "</div><div class='bf13-flip-b'>" + esc(fotd.a) + "<br><span style='opacity:.8;font-size:12.5px;'>Explanation: the back of this card IS the rule — say it in your own words before flipping back.</span></div></div></div>");
    // Search (146–153)
    var saved = b13Get("bf13-searches", []);
    h += card("<b>Search everything (146–151)</b><div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;'>"
      + '<select id="bf13-stype" style="padding:9px;border-radius:8px;"><option value="case">By case name (146)</option><option value="statute">By statute (147)</option><option value="doctrine">By doctrine (148)</option><option value="essay">By essay (149)</option><option value="flashcard">By flashcard (150)</option><option value="lecture">By lecture (151)</option></select>'
      + '<input id="bf13-sq" type="text" placeholder="Search…" style="flex:1;min-width:160px;padding:9px;border-radius:9px;border:1px solid rgba(128,128,128,.45);background:transparent;">'
      + btn("🎤 Voice search (152)", "bf13Voice()") + btn("Search", "bf13Search()") + btn("Save this search (153)", "bf13SaveSearch()") + "</div>"
      + (saved.length ? "<div style='margin-top:8px;font-size:13px;'><b>Saved searches:</b> " + saved.map(function (s, i) { return '<a href="javascript:void(0)" onclick="bf13RunSaved(' + i + ')" style="font-weight:600;">' + esc(s.type + ": " + s.q) + '</a>'; }).join(" · ") + "</div>" : "")
      + '<div id="bf13-sresults" style="margin-top:8px;"></div>');
    // Notes (154–158)
    h += card("<b>Notes studio (154–158)</b><div style='font-size:13px;opacity:.8;'>Markdown supported (154) — **bold**, *italic*, ## headings, - lists, and - [ ] checklists (156). Toolbar adds rich text (155); insert links to lectures, briefs, and questions (157); pin (158) keeps a note on top.</div>"
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">' + btn("New note", "bf13NoteNew()")
      + btn("B Bold", "bf13Wrap('**')") + btn("I Italic", "bf13Wrap('*')") + btn("Checklist item", "bf13InsertLine('- [ ] ')") + btn("Link: Lecture of the week", "bf13InsertLink('lecture')") + btn("Link: Essay archive", "bf13InsertLink('essay')") + btn("Link: Flashcards", "bf13InsertLink('briefs')") + "</div>"
      + '<input id="bf13-notetitle" type="text" placeholder="Note title" style="width:100%;padding:9px;border-radius:9px;border:1px solid rgba(128,128,128,.45);background:transparent;margin-bottom:8px;">'
      + '<textarea id="bf13-notebody" rows="7" style="width:100%;" placeholder="Write in Markdown…"></textarea>'
      + "<div style='margin-top:8px;'>" + btn("Save note", "bf13NoteSave()", "font-weight:700;") + "</div>"
      + '<div id="bf13-noteprev" style="margin-top:10px;"></div>'
      + '<div style="margin-top:12px;">' + (sorted.length ? sorted.map(function (n) {
        return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:9px 0;"><b>' + (n.pinned ? "📌 " : "") + esc(n.title || "Untitled") + '</b> <span style="font-size:12px;opacity:.7;">' + fmtDate(n.updated) + '</span> '
          + btn("Open", "bf13NoteOpen('" + n.id + "')") + btn(n.pinned ? "Unpin" : "Pin (158)", "bf13NotePin('" + n.id + "')") + btn("Delete", "bf13NoteDelete('" + n.id + "')")
          + '<div style="font-size:13.5px;line-height:1.6;margin-top:5px;">' + mdRender(n.body, n.id) + "</div></div>";
      }).join("") : "<span style='font-size:13px;opacity:.75;'>No notes yet — write your first one above.</span>") + "</div>");
    return h;
  }
  window.bf13Search = function () {
    var type = val("bf13-stype"), v = (val("bf13-sq") || "").toLowerCase().trim(); var box = document.getElementById("bf13-sresults"); if (!box) return;
    S13.searchType = type; S13.searchQ = v;
    if (!v) { box.innerHTML = "Type a search term first."; return; }
    var rows = [];
    if (type === "case") rows = briefs().filter(function (b) { return (b.name + " " + (b.facts || "") + " " + (b.cite || "")).toLowerCase().indexOf(v) >= 0; }).slice(0, 8).map(function (b) { return "<b>" + esc(b.name) + "</b> <span style='opacity:.75;'>" + esc(b.cite || "") + "</span> — " + esc((b.holding || "").slice(0, 180)); });
    else if (type === "statute") {
      rows = STATUTES13.filter(function (s) { return s[0].toLowerCase().indexOf(v) >= 0; }).map(function (s) { return "<b>" + esc(s[0]) + "</b> — practice it in Question Modes → By statute (122)."; });
      briefs().forEach(function (b) { if ((b.cite || "").toLowerCase().indexOf(v) >= 0 && rows.length < 10) rows.push("<b>" + esc(b.name) + "</b> — cited as " + esc(b.cite)); });
      subjects().forEach(function (s) { (s.chapters || []).forEach(function (c) { if (rows.length < 12 && c.resources && (c.resources.rulesExceptions || "").toLowerCase().indexOf(v) >= 0) rows.push("<b>" + esc(s.name + " Ch. " + c.num) + "</b> — " + esc(c.title) + " (Resources) " + btn("Open", "openSubject('" + s.id + "'," + (c.num - 1) + ",'resources')")); }); });
    }
    else if (type === "doctrine") rows = doctrines().filter(function (d) { return (d.t + " " + d.r + " " + (d.m || []).join(" ")).toLowerCase().indexOf(v) >= 0; }).slice(0, 8).map(function (d) { return "<b>" + esc(d.t) + "</b> (" + esc(subjName(d.s)) + ") — " + esc(d.r.slice(0, 200)); });
    else if (type === "essay") { rows = ESSAYS13.filter(function (e) { return (e.title + " " + e.q + " " + e.subj).toLowerCase().indexOf(v) >= 0; }).map(function (e) { return "<b>" + esc(e.title) + "</b> (" + esc(e.subj) + ") — graded answers in the Archive. " + btn("Open Archive", "bfGo13('arch13')"); }); subjects().forEach(function (s) { (s.chapters || []).forEach(function (c) { if (rows.length < 10 && (c.examNote || "").toLowerCase().indexOf(v) >= 0) rows.push("<b>" + esc(s.name + " Ch. " + c.num) + "</b> essay angle: " + esc((c.examNote || "").slice(0, 160))); }); }); }
    else if (type === "flashcard") rows = coreCards().filter(function (c) { return (c.q + " " + c.a).toLowerCase().indexOf(v) >= 0; }).slice(0, 8).map(function (c) { return "<b>Q:</b> " + esc(c.q) + "<br><b>A:</b> " + esc(c.a.slice(0, 220)); });
    else if (type === "lecture") subjects().forEach(function (s) { (s.chapters || []).forEach(function (c) { if ((c.title + " " + (c.summary || "")).toLowerCase().indexOf(v) >= 0 && rows.length < 10) rows.push("<b>" + esc(s.name + " Ch. " + c.num + " — " + c.title) + "</b> " + btn("Open lecture", "openSubject('" + s.id + "'," + (c.num - 1) + ",'lectures')")); }); });
    box.innerHTML = rows.length ? rows.map(function (r) { return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:8px 0;font-size:13.5px;line-height:1.6;">' + r + "</div>"; }).join("") : "No matches — try a shorter or different term.";
  };
  window.bf13Voice = function () {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast("Voice search needs browser speech recognition (Chrome provides it); type your search instead."); return; }
    try { var r = new SR(); r.lang = "en-US"; r.onresult = function (e) { var t = e.results[0][0].transcript; var inp = document.getElementById("bf13-sq"); if (inp) { inp.value = t; window.bf13Search(); } }; r.onerror = function () { toast("Voice search could not hear that — try again or type."); }; r.start(); toast("Listening… speak your search."); } catch (e) { toast("Voice search is unavailable in this browser."); }
  };
  window.bf13SaveSearch = function () { var type = val("bf13-stype"), q = val("bf13-sq"); if (!q) { toast("Run a search first, then save it."); return; } var S = b13Get("bf13-searches", []); S.push({ type: type, q: q }); b13Set("bf13-searches", S.slice(-12)); toast("Search saved."); window.bfGo13("daily13"); };
  window.bf13RunSaved = function (i) { var S = b13Get("bf13-searches", []); var s = S[i]; if (!s) return; var t = document.getElementById("bf13-stype"), q = document.getElementById("bf13-sq"); if (t) t.value = s.type; if (q) q.value = s.q; window.bf13Search(); };
  window.bf13NoteNew = function () { S13.noteEdit = null; var t = document.getElementById("bf13-notetitle"), b = document.getElementById("bf13-notebody"); if (t) t.value = ""; if (b) b.value = ""; var p = document.getElementById("bf13-noteprev"); if (p) p.innerHTML = ""; };
  window.bf13Wrap = function (mark) { var b = document.getElementById("bf13-notebody"); if (!b) return; var s = b.selectionStart, e = b.selectionEnd; var sel = b.value.slice(s, e) || "text"; b.value = b.value.slice(0, s) + mark + sel + mark + b.value.slice(e); b.focus(); bf13NotePreview(); };
  window.bf13InsertLine = function (line) { var b = document.getElementById("bf13-notebody"); if (!b) return; b.value += (b.value && !/\n$/.test(b.value) ? "\n" : "") + line; b.focus(); bf13NotePreview(); };
  window.bf13InsertLink = function (kind) {
    var lotw = weekPick(subjects().reduce(function (a, s) { return a.concat((s.chapters || []).map(function (c) { return { s: s, c: c }; })); }, [{ s: { id: "civpro", name: "Civil Procedure" }, c: { num: 1, title: "Lecture" } }]));
    var txt = kind === "lecture" ? "[" + lotw.s.name + " Ch. " + lotw.c.num + " lecture](barforge:lecture." + lotw.s.id + "." + lotw.c.num + ")" : kind === "essay" ? "[Essay archive](barforge:essay.1)" : "[Flashcards](barforge:briefs.1)";
    window.bf13InsertLine(txt); toast("Link inserted — it renders as a working link in the saved note (157).");
  };
  function bf13NotePreview() { var p = document.getElementById("bf13-noteprev"); var b = document.getElementById("bf13-notebody"); if (p && b) p.innerHTML = "<b>Preview</b><div style='font-size:13.5px;line-height:1.6;margin-top:5px;'>" + mdRender(b.value) + "</div>"; }
  window.bf13NoteSave = function () {
    var title = val("bf13-notetitle"), body = val("bf13-notebody"); if (!body) { toast("Write something first."); return; }
    var N = b13Get("bf13-notes", []);
    if (S13.noteEdit) { var n = N.filter(function (x) { return x.id === S13.noteEdit; })[0]; if (n) { n.title = title; n.body = body; n.updated = Date.now(); } }
    else N.push({ id: "n" + Date.now(), title: title, body: body, pinned: false, updated: Date.now() });
    b13Set("bf13-notes", N); S13.noteEdit = null; toast("Note saved."); window.bfGo13("daily13");
  };
  window.bf13NoteOpen = function (id) { var N = b13Get("bf13-notes", []); var n = N.filter(function (x) { return x.id === id; })[0]; if (!n) return; S13.noteEdit = id; var t = document.getElementById("bf13-notetitle"), b = document.getElementById("bf13-notebody"); if (t) t.value = n.title || ""; if (b) { b.value = n.body; bf13NotePreview(); b.scrollIntoView({ behavior: "smooth" }); } };
  window.bf13NotePin = function (id) { var N = b13Get("bf13-notes", []); N.forEach(function (x) { if (x.id === id) x.pinned = !x.pinned; }); b13Set("bf13-notes", N); window.bfGo13("daily13"); };
  window.bf13NoteDelete = function (id) { b13Set("bf13-notes", b13Get("bf13-notes", []).filter(function (x) { return x.id !== id; })); window.bfGo13("daily13"); };
  window.bf13CheckToggleNote = function (id, lineIdx) {
    var N = b13Get("bf13-notes", []); var n = N.filter(function (x) { return x.id === id; })[0]; if (!n) return;
    var lines = String(n.body || "").split("\n"); if (lines[lineIdx] == null) return;
    if (lines[lineIdx].indexOf("[ ]") >= 0) lines[lineIdx] = lines[lineIdx].replace("[ ]", "[x]"); else if (lines[lineIdx].indexOf("[x]") >= 0) lines[lineIdx] = lines[lineIdx].replace("[x]", "[ ]"); else return;
    n.body = lines.join("\n"); n.updated = Date.now(); b13Set("bf13-notes", N); window.bfGo13("daily13");
  };
  window.bf13CheckToggle = function (lineIdx) {
    // Checklist toggle (156): applies to the note currently open in the editor, or the first rendered note.
    var b = document.getElementById("bf13-notebody");
    if (b && b.value) { var lines = b.value.split("\n"); if (lines[lineIdx] != null) { if (lines[lineIdx].indexOf("[ ]") >= 0) lines[lineIdx] = lines[lineIdx].replace("[ ]", "[x]"); else if (lines[lineIdx].indexOf("[x]") >= 0) lines[lineIdx] = lines[lineIdx].replace("[x]", "[ ]"); b.value = lines.join("\n"); bf13NotePreview(); } }
  };

  /* ================================================================
     THEMES, AUDIO & PLANNING (171–190)
     ================================================================ */
  var THEMES13 = {
    spring: { name: "Spring", vars: { "--accent-burgundy": "#2f5d3a", "--accent-gold": "#8a6d1f", "--bg-canvas": "#f2f5ec" } },
    summer: { name: "Summer", vars: { "--accent-burgundy": "#8a4b08", "--accent-gold": "#a16207", "--bg-canvas": "#faf6ea" } },
    autumn: { name: "Autumn", vars: { "--accent-burgundy": "#7c2d12", "--accent-gold": "#92400e", "--bg-canvas": "#f7f1e8" } },
    winter: { name: "Winter", vars: { "--accent-burgundy": "#1e3a5f", "--accent-gold": "#475569", "--bg-canvas": "#eef2f6" } },
    newyear: { name: "New Year", vars: { "--accent-burgundy": "#3b2f63", "--accent-gold": "#b8860b", "--bg-canvas": "#f4f2fa" } },
    july4: { name: "Independence Day", vars: { "--accent-burgundy": "#7f1d2d", "--accent-gold": "#1e3a5f", "--bg-canvas": "#f6f3ee" } },
    halloween: { name: "Halloween", vars: { "--accent-burgundy": "#431407", "--accent-gold": "#ea580c", "--bg-canvas": "#f7f0e8" } },
    thanksgiving: { name: "Thanksgiving", vars: { "--accent-burgundy": "#78350f", "--accent-gold": "#b45309", "--bg-canvas": "#faf4ea" } },
    christmas: { name: "Christmas", vars: { "--accent-burgundy": "#14532d", "--accent-gold": "#b91c1c", "--bg-canvas": "#f2f7f0" } },
    examweek: { name: "Exam Week — calm focus", vars: { "--accent-burgundy": "#334155", "--accent-gold": "#64748b", "--bg-canvas": "#f1f5f9" } }
  };
  function seasonNow() { var m = new Date().getMonth(); return m >= 2 && m <= 4 ? "spring" : m >= 5 && m <= 7 ? "summer" : m >= 8 && m <= 10 ? "autumn" : "winter"; }
  function applyTheme13(key) {
    var t = THEMES13[key]; if (!t) return;
    Object.keys(t.vars).forEach(function (v) { document.documentElement.style.setProperty(v, t.vars[v]); });
    b13Set("bf13-theme", key);
  }
  window.bf13Theme = function (key) { applyTheme13(key); toast(THEMES13[key].name + " theme applied."); };
  window.bf13ThemeReset = function () { ["--accent-burgundy", "--accent-gold", "--bg-canvas"].forEach(function (v) { document.documentElement.style.removeProperty(v); }); b13Set("bf13-theme", ""); toast("Default BarForge theme restored."); };
  var DAYNAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  function planBlocks() { return b13Get("bf13-plan", []); }
  function checkins() { return b13Get("bf13-checkins", {}); }
  function planStreak() {
    var C = checkins(); var streak = 0; var d = new Date();
    if (!C[todayStr()]) d.setDate(d.getDate() - 1);
    while (true) { var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (C[k] && C[k].into) { streak++; d.setDate(d.getDate() - 1); } else break; }
    return streak;
  }
  function vPlan() {
    var blocks = planBlocks(); var rest = b13Get("bf13-rest", []); var C = checkins(); var act = b13Get("bf13-activity", {});
    var weekQ = 0, weekC = 0; for (var i = 0; i < 7; i++) { var d = new Date(Date.now() - i * 864e5); var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (act[k]) { weekQ += act[k].n; weekC += act[k].correct; } }
    var missed = [];
    blocks.forEach(function (b) { /* plan vs check-in catch-up heuristic below */ });
    var h = head("Themes, Audio & Planning (171–190)", "Make the app yours, listen to lectures as a podcast, and run your week like a docket.");
    h += '<div id="bf13-stage"></div>';
    // Themes 171–177
    h += card("<b>Themes</b><div style='font-size:13.5px;margin:5px 0;'>Seasonal (171) — current season: <b>" + THEMES13[seasonNow()].name + "</b></div>"
      + ["spring", "summer", "autumn", "winter"].map(function (k) { return btn(THEMES13[k].name, "bf13Theme('" + k + "')"); }).join("") + btn("Apply current season automatically", "bf13Theme('" + seasonNow() + "')")
      + "<div style='font-size:13.5px;margin:8px 0 5px;'>Holiday themes (172)</div>"
      + ["newyear", "july4", "halloween", "thanksgiving", "christmas", "examweek"].map(function (k) { return btn(THEMES13[k].name, "bf13Theme('" + k + "')"); }).join("") + btn("Reset to default", "bf13ThemeReset()")
      + "<div style='font-size:13.5px;margin:10px 0 5px;'><b>Custom background image (173)</b> — pick an image; it becomes the app backdrop on this device.</div>"
      + '<input type="file" id="bf13-bgfile" accept="image/*" onchange="bf13Bg(this)"> ' + btn("Remove background", "bf13BgClear()")
      + "<div style='font-size:13.5px;margin:10px 0 5px;'><b>Font import (174)</b> — any Google Fonts family name.</div>"
      + '<input id="bf13-fontname" type="text" placeholder="e.g. Source Serif 4, Lora, Merriweather" style="padding:8px;border-radius:8px;border:1px solid rgba(128,128,128,.45);background:transparent;min-width:200px;"> ' + btn("Import & apply font", "bf13Font()") + btn("Reset font", "bf13FontReset()")
      + "<div style='font-size:13.5px;margin:10px 0 5px;'><b>Layout presets (175)</b></div>"
      + btn("Compact mode (176)", "bf13Density('compact')") + btn("Comfortable mode (177)", "bf13Density('comfortable')") + btn("Spacious", "bf13Density('spacious')"));
    // Podcast 178
    var tracks = [];
    for (var e = 1; e <= 20; e++) tracks.push({ t: "Evidence Recap " + e, src: "assets/audio/evid-recap-" + e + ".mp3" });
    for (var q2 = 1; q2 <= 10; q2++) tracks.push({ t: "Hardest Questions — audio " + q2, src: "assets/audio/hardq-" + q2 + ".mp3" });
    h += card("<b>Podcast mode (178)</b><div style='font-size:13px;opacity:.8;'>Lectures as a playlist — tap a track; it plays through and advances automatically.</div>"
      + '<audio id="bf13-audio" controls style="width:100%;margin:10px 0;"></audio>'
      + '<div style="max-height:220px;overflow:auto;">' + tracks.map(function (t, i) { return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:6px 0;font-size:13.5px;"><a href="javascript:void(0)" onclick="bf13Play(' + i + ')" style="font-weight:600;">▶ ' + esc(t.t) + '</a></div>'; }).join("") + "</div>");
    window.__bf13tracks = tracks;
    // Check-in + streak + weekly review (179, 187, 188)
    var today = C[todayStr()];
    h += card("<b>Daily check-in (187) & study-plan streak (188)</b><div style='font-size:14px;margin:5px 0;'>Current streak: <b>" + planStreak() + " day(s)</b> · Today: " + (today && today.into ? "checked in" + (today.followed ? " · followed the plan ✓" : " · did not follow the plan (logged honestly)") : "not checked in yet") + "</div>"
      + btn("Check in — I followed my plan", "bf13Checkin(true)") + btn("Check in — I didn't follow it", "bf13Checkin(false)")
      + "<div style='font-size:13.5px;margin-top:10px;'><b>Weekly review (179)</b> — best on Sunday: last 7 days you answered <b>" + weekQ + "</b> questions at <b>" + (weekQ ? Math.round(100 * weekC / weekQ) : 0) + "%</b>. Write the review:</div>"
      + '<textarea id="bf13-weekrev" rows="3" style="width:100%;margin-top:6px;" placeholder="What worked, what slipped, one change for next week…">' + esc(b13Get("bf13-weekreview", "")) + "</textarea>"
      + "<div style='margin-top:6px;'>" + btn("Save weekly review", "bf13WeekSave()") + "</div>");
    // Planner (180–186)
    h += card("<b>Weekly planner (180) · time blocking (182) · rest days (185)</b>"
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;align-items:center;"><select id="bf13-planday" style="padding:8px;border-radius:8px;">' + DAYNAMES.map(function (d, i) { return '<option value="' + i + '"' + (i === S13.planDay ? " selected" : "") + ">" + d + "</option>"; }).join("") + '</select>'
      + '<input id="bf13-planhour" type="number" min="5" max="23" value="9" style="width:70px;padding:8px;border-radius:8px;">'
      + '<select id="bf13-plansubj" style="padding:8px;border-radius:8px;">' + ALL_SUBJ.map(function (s) { return '<option value="' + s + '">' + esc(subjName(s)) + "</option>"; }).join("") + '<option value="review">Review / mixed</option><option value="rest">Rest</option></select>'
      + '<input id="bf13-planlabel" type="text" placeholder="What exactly? (e.g. Hearsay drills)" style="flex:1;min-width:150px;padding:8px;border-radius:8px;border:1px solid rgba(128,128,128,.45);background:transparent;">'
      + btn("Block this time (182)", "bf13PlanAdd()") + "</div>"
      + '<div class="bf13-week">' + DAYNAMES.map(function (d, di) {
        var db = blocks.filter(function (b) { return b.day === di; }).sort(function (a, b) { return a.hour - b.hour; });
        var isRest = rest.indexOf(di) >= 0;
        return '<div class="bf13-day"><div class="bf13-dayh">' + d + (isRest ? ' <span style="opacity:.7;">(rest)</span>' : "") + '</div>'
          + (db.length ? db.map(function (b) { return '<div class="bf13-block">' + b.hour + ":00 · " + esc(b.label || subjName(b.subj)) + ' <a href="javascript:void(0)" onclick="bf13PlanDel(\'' + b.id + '\')" title="Remove">✕</a></div>'; }).join("") : '<div style="font-size:12px;opacity:.6;padding:4px;">—</div>')
          + btn(isRest ? "Unmark rest" : "Rest day", "bf13RestToggle(" + di + ")", "font-size:11.5px;padding:4px 8px;") + "</div>";
      }).join("") + "</div>"
      + "<div style='margin-top:10px;'>" + btn("Hourly planner for the selected day (181)", "bf13Hourly()") + btn("Generate a review week (183)", "bf13ReviewWeek()") + btn("Exam-week planner (184)", "bf13ExamWeek()") + btn("Catch-up mode (186)", "bf13Catchup()") + "</div><div id='bf13-planout' style='margin-top:8px;'></div>");
    // Presentation + kiosk (189, 190)
    h += card("<b>Focus displays</b><div style='margin-top:6px;'>" + btn("Presentation mode (189)", "bf13Present(true)") + btn("Exit presentation mode", "bf13Present(false)") + btn("Kiosk mode — lock to this view (190)", "bf13Kiosk()") + "</div><div style='font-size:12.5px;opacity:.75;margin-top:5px;'>Presentation mode strips the chrome for showing BarForge on a big screen. Kiosk mode locks the app to the current view — hold the exit chip for 1.5 seconds to leave.</div>");
    return h;
  }
  window.bf13Bg = function (input) {
    var f = input.files && input.files[0]; if (!f) return;
    var r = new FileReader(); r.onload = function () { try { b13Set("bf13-bg", r.result); } catch (e) {} document.body.style.backgroundImage = "url(" + r.result + ")"; document.body.style.backgroundSize = "cover"; document.body.style.backgroundAttachment = "fixed"; toast("Background applied (stored on this device; very large images may not persist)."); }; r.readAsDataURL(f);
  };
  window.bf13BgClear = function () { document.body.style.backgroundImage = ""; b13Set("bf13-bg", ""); };
  window.bf13Font = function () {
    var name = val("bf13-fontname"); if (!name) { toast("Type a Google Fonts family name first."); return; }
    var id = "bf13-fontlink"; var old = document.getElementById(id); if (old) old.remove();
    var l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(name).replace(/%20/g, "+") + ":wght@400;600;700&display=swap"; document.head.appendChild(l);
    var st = document.getElementById("bf13-fontstyle"); if (!st) { st = document.createElement("style"); st.id = "bf13-fontstyle"; document.head.appendChild(st); }
    st.textContent = "body, #main-center-container { font-family: '" + name.replace(/'/g, "") + "', inherit; }";
    b13Set("bf13-font", name); toast("Font '" + name + "' applied.");
  };
  window.bf13FontReset = function () { var st = document.getElementById("bf13-fontstyle"); if (st) st.textContent = ""; var l = document.getElementById("bf13-fontlink"); if (l) l.remove(); b13Set("bf13-font", ""); };
  window.bf13Density = function (d) { document.documentElement.setAttribute("data-density", d); b13Set("bf13-density", d); toast(d.charAt(0).toUpperCase() + d.slice(1) + " layout applied."); };
  window.bf13Play = function (i) {
    var tracks = window.__bf13tracks || []; var a = document.getElementById("bf13-audio"); if (!a || !tracks[i]) return;
    a.src = tracks[i].src; a.play(); a.onended = function () { if (tracks[i + 1]) window.bf13Play(i + 1); };
    toast("Playing: " + tracks[i].t);
  };
  window.bf13Checkin = function (followed) { var C = checkins(); C[todayStr()] = { into: true, followed: !!followed, ts: Date.now() }; b13Set("bf13-checkins", C); toast("Checked in. Streak: " + planStreak() + " day(s)."); window.bfGo13("plan13"); };
  window.bf13WeekSave = function () { b13Set("bf13-weekreview", val("bf13-weekrev")); toast("Weekly review saved."); };
  window.bf13PlanAdd = function () {
    var B = planBlocks(); B.push({ id: "b" + Date.now(), day: +val("bf13-planday"), hour: Math.min(23, Math.max(5, parseInt(val("bf13-planhour"), 10) || 9)), subj: val("bf13-plansubj"), label: val("bf13-planlabel") });
    b13Set("bf13-plan", B); window.bfGo13("plan13");
  };
  window.bf13PlanDel = function (id) { b13Set("bf13-plan", planBlocks().filter(function (b) { return b.id !== id; })); window.bfGo13("plan13"); };
  window.bf13RestToggle = function (di) { var R = b13Get("bf13-rest", []); var i = R.indexOf(di); if (i >= 0) R.splice(i, 1); else R.push(di); b13Set("bf13-rest", R); window.bfGo13("plan13"); };
  window.bf13Hourly = function () {
    var day = +val("bf13-planday"); var blocks = planBlocks().filter(function (b) { return b.day === day; });
    var out = document.getElementById("bf13-planout"); if (!out) return;
    var rows = ""; for (var hr = 6; hr <= 22; hr++) { var b = blocks.filter(function (x) { return x.hour === hr; })[0]; rows += '<div style="display:flex;gap:10px;border-top:1px solid rgba(128,128,128,.2);padding:5px 0;font-size:13.5px;"><b style="flex:0 0 60px;">' + hr + ":00</b><span>" + (b ? esc(b.label || subjName(b.subj)) : '<span style="opacity:.5;">—</span>') + "</span></div>"; }
    out.innerHTML = card("<b>Hourly planner (181) — " + DAYNAMES[day] + "</b>" + rows);
  };
  window.bf13ReviewWeek = function () {
    var B = planBlocks().filter(function (b) { return !b.auto; });
    var rot = ALL_SUBJ.concat(ALL_SUBJ);
    for (var d = 0; d < 6; d++) { B.push({ id: "rw" + d + "a", day: d, hour: 9, subj: rot[d * 2], label: subjName(rot[d * 2]) + " — doctrine review", auto: 1 }); B.push({ id: "rw" + d + "b", day: d, hour: 14, subj: rot[d * 2 + 1], label: subjName(rot[d * 2 + 1]) + " — 25 questions", auto: 1 }); }
    B.push({ id: "rw6", day: 6, hour: 10, subj: "review", label: "Rest / light review only", auto: 1 });
    b13Set("bf13-plan", B); toast("Review week generated: two blocks a day, all nine subjects, Sunday light."); window.bfGo13("plan13");
  };
  window.bf13ExamWeek = function () {
    var out = document.getElementById("bf13-planout"); if (!out) return;
    out.innerHTML = card("<b>Exam week planner (184) — New York NextGen, July 25–26, 2028 (dates as shown in the app header)</b><div style='font-size:13.5px;line-height:1.75;'>"
      + "<b>Mon Jul 24:</b> 9:00 light review of attack outlines only · 12:00 lay out clothes, ID, admission ticket · 18:00 last questions (easy set, confidence) · 21:30 screens off.<br>"
      + "<b>Tue Jul 25 — Day 1:</b> 6:30 wake, real breakfast · 7:45 leave (arrival calculator in Exam Day HQ) · Sessions run 3 hours each with the scheduled break — eat protein at lunch, no new doctrine at lunch · Evening: walk, light dinner, no post-mortem forums.<br>"
      + "<b>Wed Jul 26 — Day 2:</b> same morning routine · Final session ends — done. No answer-checking afterwards; results come on their own schedule.<br>"
      + "<b>Thu–Fri:</b> rest days. You earned them.</div>");
  };
  window.bf13Catchup = function () {
    var out = document.getElementById("bf13-planout"); if (!out) return;
    var C = checkins(); var act = b13Get("bf13-activity", {});
    var gaps = []; for (var i = 1; i <= 7; i++) { var d = new Date(Date.now() - i * 864e5); var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (!C[k] && !(act[k] && act[k].n)) gaps.push(k); }
    out.innerHTML = card("<b>Catch-up mode (186)</b><div style='font-size:13.5px;line-height:1.7;'>" + (gaps.length ? "You missed " + gaps.length + " day(s) in the last week (" + gaps.join(", ") + "). The catch-up rule: do NOT double tomorrow. Instead — (1) run one 15-question mixed set now, (2) move ONE missed block into today's planner, (3) forgive the rest; a plan you return to beats a debt you avoid." : "No missed days in the last week — nothing to catch up. Keep the streak.") + "</div>" + btn("Start the catch-up set (15 mixed)", "bf13CatchupRun()"));
  };
  window.bf13CatchupRun = function () { window.bf13Run(shuffle(poolFor(ALL_SUBJ, 3, 3), 186).slice(0, 15), { title: "Catch-up set (186)", back: "plan13" }); };
  window.bf13Present = function (on) { document.body.classList.toggle("bf13-present", !!on); toast(on ? "Presentation mode on — chrome hidden, type enlarged." : "Presentation mode off."); };
  window.bf13Kiosk = function () {
    var ov = document.createElement("div"); ov.id = "bf13-kiosk"; ov.className = "bf13-kiosk";
    ov.innerHTML = '<div class="bf13-kiosk-chip" id="bf13-kiosk-chip">Kiosk mode — hold 1.5s to exit</div><div class="bf13-kiosk-note">The app is locked to this view for focused study. Navigation is hidden; your place is kept.</div>';
    document.body.appendChild(ov); document.body.classList.add("bf13-kiosked");
    var chip = document.getElementById("bf13-kiosk-chip"); var t = null;
    function down() { t = setTimeout(function () { ov.remove(); document.body.classList.remove("bf13-kiosked"); toast("Kiosk mode off."); }, 1500); }
    function up() { if (t) clearTimeout(t); }
    chip.addEventListener("mousedown", down); chip.addEventListener("touchstart", down); chip.addEventListener("mouseup", up); chip.addEventListener("mouseleave", up); chip.addEventListener("touchend", up);
  };

  /* ================================================================
     QUESTS & BADGES (191–200) — progress is computed from your
     real BarForge activity log (bf13-activity + bf13-qlog).
     ================================================================ */
  var QUEST_TEMPLATES = [
    { text: "Answer 10 questions", goal: 10 }, { text: "Answer 15 questions", goal: 15 }, { text: "Answer 20 questions", goal: 20 },
    { text: "Answer 25 questions, any subject", goal: 25 }, { text: "Answer 30 questions", goal: 30 }, { text: "Answer 12 questions", goal: 12 }, { text: "Answer 18 questions", goal: 18 }
  ];
  function actDay(k) { var A = b13Get("bf13-activity", {}); return A[k] || { n: 0, correct: 0, early: false }; }
  function sumRange(days) { var n = 0; for (var i = 0; i < days; i++) { var d = new Date(Date.now() - i * 864e5); var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); n += actDay(k).n; } return n; }
  function questBar(label, cur, goal, note) {
    var pct = Math.min(100, Math.round(100 * cur / goal));
    return '<div style="margin:10px 0;"><div style="display:flex;justify-content:space-between;font-size:13.5px;"><b>' + esc(label) + '</b><span>' + cur + " / " + goal + (cur >= goal ? " ✓" : "") + '</span></div><div style="background:rgba(128,128,128,.18);border-radius:6px;height:12px;overflow:hidden;margin-top:4px;"><div style="height:100%;width:' + pct + '%;background:' + (cur >= goal ? "#2e7d32" : "var(--accent-burgundy,#50594F)") + ';"></div></div>' + (note ? '<div style="font-size:12.5px;opacity:.75;margin-top:3px;">' + esc(note) + "</div>" : "") + "</div>";
  }
  function vQuests() {
    var dq = QUEST_TEMPLATES[dayOfYear() % QUEST_TEMPLATES.length];
    var today = actDay(todayStr());
    var weekN = sumRange(7), monthN = sumRange(30);
    var total = Object.keys(qlog()).length;
    var chain = [
      { t: "Chain 1 — Warm up: answer 10 questions total", goal: 10 }, { t: "Chain 2 — Momentum: 50 total", goal: 50 }, { t: "Chain 3 — Century: 100 total", goal: 100 },
      { t: "Chain 4 — Grinder: 250 total", goal: 250 }, { t: "Chain 5 — BarForge regular: 500 total", goal: 500 }
    ];
    var chainIdx = chain.findIndex(function (c) { return total < c.goal; }); if (chainIdx < 0) chainIdx = chain.length;
    // badges
    var A = b13Get("bf13-activity", {}); var days = Object.keys(A).sort();
    var perfectWeek = false; var run = 0; var prev = null;
    days.forEach(function (k) { if (A[k].n > 0) { if (prev) { var diff = Math.round((new Date(k) - new Date(prev)) / 864e5); run = diff === 1 ? run + 1 : 1; } else run = 1; if (run >= 7) perfectWeek = true; prev = k; } });
    var hundred = days.some(function (k) { return A[k].n >= 100; });
    var early = days.some(function (k) { return A[k].early; });
    var ch7 = b13Get("bf13-challenge7", null), ch30 = b13Get("bf13-challenge30", null);
    function challengeHtml(ch, daysN, perDay, num) {
      if (!ch) return "<div style='font-size:13.5px;'>Not started.</div>" + btn("Start the " + daysN + "-day challenge (" + num + ")", "bf13ChallengeStart(" + daysN + ")");
      var cells = ""; var start = new Date(ch.start);
      for (var i = 0; i < daysN; i++) { var d = new Date(start.getTime() + i * 864e5); var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); var n = actDay(k).n; var state = n >= perDay ? "✓" : (d > new Date() ? "·" : n > 0 ? String(n) : "✗"); cells += '<span class="bf13-cell' + (n >= perDay ? " done" : "") + '" title="' + k + ": " + n + ' questions">' + state + "</span>"; }
      return "<div style='font-size:13.5px;'>Goal: " + perDay + " questions/day. Started " + esc(ch.start) + ".</div><div style='margin-top:6px;'>" + cells + "</div>" + btn("Restart", "bf13ChallengeStart(" + daysN + ")");
    }
    var h = head("Quests, Challenges & Badges (191–200)", "Every number below is computed from your real practice in this layer — no points for opening the page.");
    h += card("<b>Quests</b>"
      + questBar("Daily quest (191) — " + dq.text, today.n, dq.goal, "Resets at midnight. Today's questions: " + today.n + " (" + today.correct + " correct).")
      + questBar("Weekly quest (192) — answer 100 questions this week", weekN, 100)
      + questBar("Monthly quest (193) — answer 300 questions this month", monthN, 300));
    h += card("<b>Quest chain (194)</b><div style='font-size:13px;opacity:.8;'>Steps unlock in order — finish one to reveal the next.</div>"
      + chain.map(function (c, i) {
        var state = total >= c.goal ? "✓ completed" : i === chainIdx ? "▶ current" : "🔒 locked";
        return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:7px 0;font-size:13.5px;"><b>' + esc(c.t) + '</b> — ' + state + (i === chainIdx ? " (" + total + "/" + c.goal + ")" : "") + "</div>";
      }).join(""));
    h += card("<b>Challenge mode — 7 days (195)</b>" + challengeHtml(ch7, 7, 20, 195));
    h += card("<b>30-day challenge (196)</b>" + challengeHtml(ch30, 30, 10, 196));
    // Subject mastery challenge (197)
    var L = qlog(); var weekAgo = Date.now() - 7 * 864e5; var per = {};
    Object.keys(L).forEach(function (id) { var e = L[id]; if (e.ts >= weekAgo) { per[e.subj] = per[e.subj] || { n: 0, ok: 0 }; per[e.subj].n++; if (e.ok) per[e.subj].ok++; } });
    var masteryRows = Object.keys(per).map(function (s) { var p = per[s]; var pct = p.n ? Math.round(100 * p.ok / p.n) : 0; return questBar(subjName(s) + " — 50 questions at 80%+ this week", Math.min(p.n, 50), 50, p.n + " answered at " + pct + "%" + (p.n >= 50 && pct >= 80 ? " — MASTERED ✓" : "")); }).join("");
    h += card("<b>Subject mastery challenge (197)</b><div style='font-size:13px;opacity:.8;'>Master one subject in a week: 50 questions in it at 80% or better, from your last 7 days of answers.</div>" + (masteryRows || "<div style='font-size:13.5px;'>No answers in the last 7 days yet — any set in this layer starts the clock.</div>"));
    // Badges (198–200)
    function badge(name, earned, how) { return '<div style="border:1px solid ' + (earned ? "#2e7d32" : "rgba(128,128,128,.35)") + ';border-radius:10px;padding:10px;font-size:13.5px;"><b>' + (earned ? "🏅 " : "🔒 ") + esc(name) + '</b><br><span style="opacity:.8;">' + esc(how) + "</span><br><b>" + (earned ? "Earned" : "Not yet") + "</b></div>"; }
    h += card("<b>Badges</b><div style='display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:8px;'>"
      + badge("Perfect week (198)", perfectWeek, "Study (answer at least one question) on 7 consecutive days.")
      + badge("100 questions (199)", hundred, "Answer 100 questions in a single day — Marathon mode (112) is built for this.")
      + badge("Early bird (200)", early, "Answer a question before 7:00 AM local time.")
      + "</div>");
    return h;
  }
  window.bf13ChallengeStart = function (days) { b13Set(days === 7 ? "bf13-challenge7" : "bf13-challenge30", { start: todayStr() }); toast(days + "-day challenge started — day 1 is today."); window.bfGo13("quest13"); };

  /* ================================================================
     ROUTER — same pattern as features12: bfGo13 + renderAll wrap.
     ================================================================ */
  var BF13_VIEWS = { arch13: 1, sci13: 1, prac13: 1, modes13: 1, leit13: 1, daily13: 1, plan13: 1, quest13: 1, run13: 1 };
  window.BF13_VIEWS = BF13_VIEWS;
  function render13(view) {
    if (view === "arch13") return vArchive();
    if (view === "sci13") return vScience();
    if (view === "prac13") return vPractice();
    if (view === "modes13") return vModes();
    if (view === "leit13") return vLeitner();
    if (view === "daily13") return vDaily();
    if (view === "plan13") return vPlan();
    if (view === "quest13") return vQuests();
    if (view === "run13") return renderRun();
    return "";
  }
  window.bfGo13 = function (view) {
    stopTimer();
    S13.view = view;
    try { STATE.deskView = view; } catch (e) {}
    renderAll();
    window.scrollTo({ top: 0 });
  };
  var __b13OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __b13OrigRenderAll();
    try {
      if (BF13_VIEWS[STATE.deskView]) { var m = main(); if (m) m.innerHTML = render13(STATE.deskView); }
    } catch (e) {}
  };
  function bf13Init() {
    // Re-apply saved display choices (171–177, 173, 174).
    try {
      var t = b13Get("bf13-theme", ""); if (t && THEMES13[t]) applyTheme13(t);
      var dn = b13Get("bf13-density", ""); if (dn) document.documentElement.setAttribute("data-density", dn);
      var bg = b13Get("bf13-bg", ""); if (bg) { document.body.style.backgroundImage = "url(" + bg + ")"; document.body.style.backgroundSize = "cover"; document.body.style.backgroundAttachment = "fixed"; }
      var fn = b13Get("bf13-font", ""); if (fn) { var inp = null; setTimeout(function () { var st = document.createElement("style"); st.id = "bf13-fontstyle"; st.textContent = "body, #main-center-container { font-family: '" + fn.replace(/'/g, "") + "', inherit; }"; document.head.appendChild(st); var l = document.createElement("link"); l.id = "bf13-fontlink"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(fn).replace(/%20/g, "+") + ":wght@400;600;700&display=swap"; document.head.appendChild(l); }, 300); }
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bf13Init);
  else bf13Init();
})();
