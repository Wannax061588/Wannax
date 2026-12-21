/* ============================================================================
   BarForge Deep Study layer — the third improvement wave (20 improvements).
   Loads after features2.js and wraps the same global hooks; it changes no
   existing content, questions, briefs, lectures, videos, or resources.

   31. IRAC essay self-grading (issue / rule / analysis / conclusion scoring)
   32. Rule comparison tables (common law vs. MPC/FRE vs. New York)
   33. Doctrine flowcharts (hearsay, personal jurisdiction, preclusion)
   34. Hearsay trainer (is it hearsay? which exception?)
   35. Mnemonic library
   36. Weekly review mode (generated from this week's recorded activity)
   37. Confidence ratings (sure / guessed — guessed answers return for review)
   38. Time-per-question tracking (averages + slow-question flags)
   39. Bookmark questions (saved set for revisiting)
   40. Lecture checklists (every chapter, what is left)
   41. Chapter audio recaps (recorded 2-minute recaps for Evidence; read-aloud
       recaps generated from the chapter summary for the other subjects)
   42. Visual diagrams (court hierarchy, property interests, corporate
       structure, hearsay gates)
   43. Score predictor (from the student's own recorded practice performance)
   44. Exception-only drills
   45. Bluebook citation drills
   46. Daily mixed review (old + new material, seeded by the date)
   47. Exam-day checklist (July 2028 logistics and timing)
   48. Wrong-answer journal (auto-collected misses, student's own words)
   49. Lecture transcripts (full searchable text of the created lectures)
   50. Study calendar (every day studied, from recorded activity)

   Improvements 37–39 and 48 are built into the shared question runner used
   by the Hearsay Trainer, Exception-Only Drills, Bluebook Drills, Daily
   Mixed Review and Weekly Review: every answer records its time and the
   student's confidence, every question can be bookmarked, and every miss
   is filed in the Wrong-Answer Journal. Activity is stored in this
   browser (localStorage), as with the rest of BarForge's progress data.
   ========================================================================== */
(function () {
  "use strict";

  function b3Esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
  }
  function b3Get(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function b3Set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function b3Main() { return document.getElementById("main-center-container"); }
  function b3Head(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + b3Esc(eyebrow) + '</div>' +
      '<h1 class="serif-h1">' + b3Esc(title) + '</h1>' +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + '</p>' : "") + '</div>';
  }
  function b3Subject(sid) { return SUBJECTS_DATA.find(function (x) { return x.id === sid; }) || null; }

  /* ---------- shared activity log (powers 36, 37, 38, 43, 48, 50) ---------- */
  function b3Log() { return b3Get("bf3-log", []); }
  function b3LogAdd(entry) {
    var log = b3Log(); log.push(entry); if (log.length > 3000) log = log.slice(log.length - 3000);
    b3Set("bf3-log", log);
  }
  function b3DayKey(ts) { var d = new Date(ts); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

  /* ==========================================================================
     Shared question runner — one question at a time; per-question timer;
     confidence (sure/guessed); bookmark; instant green/red feedback; misses
     filed to the journal. A "set" is an array of
     {id, tag, stem, options[], correct, explanation}.
     ========================================================================== */
  var B3RUN = null;
  window.bf3StartSet = function (title, tag, set) {
    B3RUN = { title: title, tag: tag, set: set, i: 0, startedAt: Date.now(), answered: false, conf: null, results: [] };
    bf3RenderRunner();
  };
  function bf3RenderRunner() {
    var main = b3Main(); if (!main || !B3RUN) return;
    var r = B3RUN;
    if (r.i >= r.set.length) { main.innerHTML = bf3RunnerDone(); window.scrollTo({ top: 0 }); return; }
    var q = r.set[r.i];
    var marks = b3Get("bf3-bookmarks", []);
    var marked = marks.indexOf(q.id) !== -1;
    var html = b3Head("DEEP STUDY · " + r.tag.toUpperCase(), r.title,
      "Question " + (r.i + 1) + " of " + r.set.length + " · Answer, mark your confidence, and the clock records your time on this question.");
    html += '<div class="card" style="padding:18px;">';
    html += '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;"><span class="pill-badge">' + b3Esc(q.tag || r.tag) + '</span>' +
      '<span style="font-size:12px; color:var(--text-muted);">Time on this question: <strong id="bf3-q-timer">0:00</strong></span>' +
      '<button class="btn btn-sm" onclick="bf3ToggleBookmark(\'' + q.id + '\')">' + (marked ? "★ Bookmarked" : "☆ Bookmark") + '</button></div>';
    html += '<p style="font-size:15px; line-height:1.65; margin-top:12px;">' + b3Esc(q.stem) + '</p>';
    html += '<div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">';
    q.options.forEach(function (opt, idx) {
      var style = "";
      if (r.answered) {
        if (idx === q.correct) style = "background:rgba(46,125,50,.16); border-color:#2e7d32;";
        else if (idx === r.picked) style = "background:rgba(183,28,28,.14); border-color:#b71c1c;";
      }
      html += '<button class="btn" style="text-align:left; white-space:normal; line-height:1.5; ' + style + '" ' + (r.answered ? "disabled" : 'onclick="bf3Answer(' + idx + ')"') + '>' +
        "<strong>" + "ABCDEFGH"[idx] + ".</strong> " + b3Esc(opt) + "</button>";
    });
    html += "</div>";
    html += '<div style="margin-top:14px; display:flex; gap:8px; align-items:center; flex-wrap:wrap;"><span style="font-size:12.5px; color:var(--text-muted);">Confidence:</span>' +
      '<button class="btn btn-sm' + (r.conf === "sure" ? " btn-primary" : "") + '" onclick="bf3SetConf(\'sure\')">Sure</button>' +
      '<button class="btn btn-sm' + (r.conf === "guessed" ? " btn-primary" : "") + '" onclick="bf3SetConf(\'guessed\')">Guessed</button>' +
      (r.answered ? '<button class="btn btn-sm btn-primary" onclick="bf3NextQ()">' + (r.i + 1 >= r.set.length ? "Finish" : "Next question") + "</button>" : "") +
      "</div>";
    if (r.answered) {
      html += '<div style="margin-top:14px; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); font-size:13.5px; line-height:1.65;">' +
        (r.picked === q.correct ? "<strong>Correct.</strong> " : "<strong>Not correct.</strong> ") + b3Esc(q.explanation) + "</div>";
    }
    html += "</div>";
    main.innerHTML = html;
    clearInterval(window.__bf3Timer);
    window.__bf3Timer = setInterval(function () {
      var el = document.getElementById("bf3-q-timer"); if (!el) { clearInterval(window.__bf3Timer); return; }
      var s = Math.floor((Date.now() - r.startedAt) / 1000);
      el.textContent = Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
    }, 500);
  }
  window.bf3SetConf = function (c) { if (B3RUN) { B3RUN.conf = c; bf3RenderRunnerSoft(); } };
  function bf3RenderRunnerSoft() {
    // re-render but preserve the per-question clock
    var keep = B3RUN ? B3RUN.startedAt : Date.now();
    bf3RenderRunner();
    if (B3RUN) B3RUN.startedAt = keep;
  }
  window.bf3Answer = function (idx) {
    if (!B3RUN || B3RUN.answered) return;
    var q = B3RUN.set[B3RUN.i];
    B3RUN.answered = true; B3RUN.picked = idx;
    var ms = Date.now() - B3RUN.startedAt;
    var correct = idx === q.correct;
    B3RUN.results.push({ id: q.id, correct: correct, ms: ms, conf: B3RUN.conf || "sure" });
    b3LogAdd({ ts: Date.now(), day: b3DayKey(Date.now()), qid: q.id, tag: q.tag || B3RUN.tag, correct: correct, ms: ms, conf: B3RUN.conf || "sure" });
    if (!correct) {
      var journal = b3Get("bf3-journal", {});
      if (!journal[q.id]) {
        journal[q.id] = { stem: q.stem, correctText: q.options[q.correct], explanation: q.explanation, tag: q.tag || B3RUN.tag, note: "", ts: Date.now() };
        b3Set("bf3-journal", journal);
      }
    }
    bf3RenderRunnerSoft();
  };
  window.bf3NextQ = function () {
    if (!B3RUN) return;
    B3RUN.i++; B3RUN.answered = false; B3RUN.picked = null; B3RUN.conf = null; B3RUN.startedAt = Date.now();
    bf3RenderRunner();
  };
  window.bf3ToggleBookmark = function (qid) {
    var marks = b3Get("bf3-bookmarks", []);
    var i = marks.indexOf(qid);
    if (i === -1) marks.push(qid); else marks.splice(i, 1);
    b3Set("bf3-bookmarks", marks);
    bf3RenderRunnerSoft();
  };
  function bf3RunnerDone() {
    var r = B3RUN;
    var right = r.results.filter(function (x) { return x.correct; }).length;
    var avg = r.results.length ? Math.round(r.results.reduce(function (a, x) { return a + x.ms; }, 0) / r.results.length / 1000) : 0;
    var guessed = r.results.filter(function (x) { return x.conf === "guessed"; }).length;
    var html = b3Head("DEEP STUDY · SET COMPLETE", r.title + " — results",
      "Score " + right + " of " + r.results.length + " · average " + avg + " seconds per question · " + guessed + " answer(s) marked 'guessed' — those are in your Confidence Review queue even if they were right. Every miss was filed in your Wrong-Answer Journal.");
    html += '<div class="card" style="padding:16px;"><div style="display:flex; gap:8px; flex-wrap:wrap;">' +
      '<button class="btn btn-primary" onclick="bfGo3(\'qlab\')">Open Question Lab</button>' +
      '<button class="btn" onclick="bfGo3(\'journal\')">Open Wrong-Answer Journal</button>' +
      '<button class="btn" onclick="bfGo3(\'mixed\')">Daily Mixed Review</button></div></div>';
    return html;
  }

  /* Question pools shared by several views: the hand-written subject banks. */
  function b3PoolFromBank(subjectId, uptoChapter) {
    var out = [];
    for (var c = 1; c <= uptoChapter; c++) {
      var bank = null;
      try { bank = window.getLectureQuestionBank ? window.getLectureQuestionBank(subjectId, c, "") : null; } catch (e) {}
      if (bank && bank.length) {
        bank.filter(function (q) { return q.correctIndices && q.correctIndices.length === 1; }).slice(0, 6).forEach(function (q) {
          out.push({ id: q.id + "-pool", tag: subjectId + " ch." + c, stem: q.stem, options: q.options, correct: q.correctIndices[0], explanation: q.explanation });
        });
      }
    }
    return out;
  }
  function b3DailySeed() { var d = new Date(); return d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate(); }
  function b3Sample(pool, n, seed) {
    var arr = pool.slice(); var s = seed || 7;
    for (var i = arr.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; var j = s % (i + 1); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr.slice(0, n);
  }

  /* ==========================================================================
     31. IRAC essay self-grading
     ========================================================================== */
  var B3_ESSAYS = [
    { title: "Evidence — the neighbour's letter", prompt: "D is charged with arson of a warehouse. The State offers a letter written by D's neighbour (now deceased) to her sister a week after the fire: 'I watched D carry two petrol cans toward the warehouse that night; he told me the insurance would finally pay him.' D objects. Analyze the admissibility of the letter, layer by layer.",
      issues: ["Relevance of the letter to identity and motive (FRE 401/403)", "Hearsay: the neighbour's narration is an out-of-court statement offered for its truth", "The embedded layer: D's own statement inside the letter is an opposing-party statement, FRE 801(d)(2)(A)", "The narration layer needs its own exception: no 803(1)/(2) facts; 804(b)(3) parsing under Williamson; 807 residual requirements", "Unavailability of the neighbour (804(a)(4)) — necessary but not sufficient", "Confrontation: the letter was written privately to a sister (arguably non-testimonial) — distinguish statements to police"] },
    { title: "Criminal Procedure — the stopped driver", prompt: "An officer stops a car for a broken tail-light. The stop is lawful. Smelling alcohol, the officer orders the driver out, sees a pistol grip under the seat, seizes it, then — without Miranda warnings — asks, 'Whose gun is this?' The driver says, 'Mine, and the boot is full of stolen tools.' Analyze the seizures and the statement.",
      issues: ["Lawfulness of the stop and its mission (Rodriguez limits on extension)", "Ordering the driver out during a lawful stop (Mimms)", "Plain view: incriminating character immediately apparent + lawful access", "Miranda custody + interrogation analysis for the roadside question", "Voluntariness as the floor for any use (Harris impeachment use if he testifies inconsistently)", "The tools in the boot: standing/automatic standing and derivative-evidence (fruit of the poisonous tree, Wong Sun) analysis"] },
    { title: "Contracts — the 'satisfactory' building", prompt: "A developer agrees in writing to buy a warehouse 'if the building passes inspection to Buyer's satisfaction.' The buyer's inspector honestly reports structural defects; the buyer refuses to close. The seller sues, arguing the satisfaction clause made the promise illusory and, in the alternative, that the buyer acted in bad faith. Analyze.",
      issues: ["Is a satisfaction condition enforceable, or does it make the promise illusory?", "Subjective vs objective satisfaction: personal taste vs commercial/mechanical fitness", "The implied duty of good faith in exercising a satisfaction condition", "Condition vs promise: effect of non-occurrence of the condition on both parties' duties", "Damages posture if the refusal was wrongful"] },
    { title: "Torts — the borrowed ladder", prompt: "A homeowner lends a neighbour a ladder, knowing (but not saying) that one rung is cracked. The neighbour's spouse, who did not hear any conversation about the ladder, climbs it, the rung breaks, and she is seriously injured. Analyze the claims and defenses of each party.",
      issues: ["Duty of a gratuitous lender to warn of known latent defects", "Breach and the standard of the reasonable person with the lender's knowledge", "Actual and proximate cause; the cracked rung as the instrumentality", "The injured spouse's status: foreseeable plaintiff within the risk", "Comparative fault / assumption of risk analysis on these facts", "Damages: the spouse's own claim vs any derivative claim"] }
  ];
  var B3_IRAC_PARTS = [
    { key: "issue", label: "Issue spotted", hint: "Did you name the precise legal question, not just the topic?" },
    { key: "rule", label: "Rule stated", hint: "Did you state the governing rule completely, with its elements and exceptions?" },
    { key: "analysis", label: "Analysis done", hint: "Did you apply the rule to THESE facts — both sides where the facts cut both ways?" },
    { key: "conclusion", label: "Conclusion reached", hint: "Did you answer the question asked, with the likely outcome and its confidence level?" }
  ];
  function bf3RenderIrac() {
    var state = b3Get("bf3-irac", {});
    var html = b3Head("DEEP STUDY · ESSAY SKILL", "IRAC Essay Self-Grading",
      "Write (or outline) your answer first — on paper or in your notes — then grade it honestly against the checklist. Each essay lists the issues a complete answer must reach: score an IRAC part only if every listed issue got that treatment.");
    B3_ESSAYS.forEach(function (essay, ei) {
      var st = state[ei] || {};
      html += '<div class="card" style="padding:16px; margin-bottom:14px;"><div class="serif-h3">' + b3Esc(essay.title) + '</div>' +
        '<p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + b3Esc(essay.prompt) + '</p>' +
        '<div style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">A complete answer must reach:</div><ul style="font-size:13px; line-height:1.6; padding-left:18px;">' +
        essay.issues.map(function (x) { return "<li>" + b3Esc(x) + "</li>"; }).join("") + "</ul>";
      var total = 0;
      B3_IRAC_PARTS.forEach(function (part) {
        var on = !!st[part.key]; if (on) total++;
        html += '<div style="display:flex; gap:8px; align-items:center; margin-top:8px; flex-wrap:wrap;"><button class="btn btn-sm' + (on ? " btn-primary" : "") + '" onclick="bf3IracToggle(' + ei + ',\'' + part.key + '\')">' + (on ? "✓ " : "") + b3Esc(part.label) + '</button><span style="font-size:12.5px; color:var(--text-muted);">' + b3Esc(part.hint) + "</span></div>";
      });
      html += '<div style="margin-top:10px; font-size:13px;"><strong>Score: ' + total + " / 4</strong>" +
        (total === 4 ? " — a complete IRAC pass. Now check the clock: could you do this in 30 minutes?" : total >= 2 ? " — partial. The missing parts above are where MEE points leak." : " — outline again with the issue list covered, then re-grade.") + "</div></div>";
    });
    return html;
  }
  window.bf3IracToggle = function (ei, key) {
    var state = b3Get("bf3-irac", {});
    state[ei] = state[ei] || {}; state[ei][key] = !state[ei][key];
    b3Set("bf3-irac", state);
    var main = b3Main(); if (main) main.innerHTML = bf3RenderIrac();
    b3LogAdd({ ts: Date.now(), day: b3DayKey(Date.now()), qid: "irac-" + ei, tag: "essay", correct: true, ms: 0, conf: "sure" });
  };

  /* ==========================================================================
     32. Rule comparison tables
     ========================================================================== */
  var B3_COMPARE = [
    { rule: "Mens rea default (silence in the statute)", cl: "Common law: courts presume some mens rea, usually intent, for serious offences; strict liability disfavoured.", mpc: "MPC § 2.02: the stated culpability applies to every material element; if silent, recklessness is read in as a floor.", ny: "Penal Law § 15.15 follows an MPC-style approach: a culpable mental state is required unless the statute plainly imposes strict liability." },
    { rule: "Hearsay — present sense impression", cl: "Traditional common law: largely unrecognized as a freestanding exception.", mpc: "FRE 803(1): admissible if made while perceiving or immediately after; no corroboration required.", ny: "Recognized ONLY with independent corroboration of the event (People v. Brown; Nucci)." },
    { rule: "Expert scientific evidence", cl: "Common law asked whether the technique was reliable enough to assist the jury, case by case.", mpc: "Federal (Daubert / FRE 702): the judge as gatekeeper; proponent proves reliability by a preponderance (2023 amendment).", ny: "Frye: the methodology must be generally accepted in the relevant scientific community (Parker v. Mobil)." },
    { rule: "Impeaching the accused with convictions", cl: "Common law allowed broad credibility impeachment once the accused testified.", mpc: "FRE 609: crimen falsi automatic; other felonies vs. an accused need probative value outweighing prejudice.", ny: "Sandoval: a pretrial hearing balances use in advance; the compromise limits inquiry to the fact of a felony conviction." },
    { rule: "Other crimes / bad acts", cl: "Propensity barred; specific non-propensity uses (the MIMIC list) admitted case by case.", mpc: "FRE 404(b): MIMIC purposes + Huddleston steps + written notice in criminal cases; FRE 413–415 allow propensity for sexual offences.", ny: "Molineux: the same catalogue, strictly fitted at a Ventimiglia hearing; NO 413-style propensity door." },
    { rule: "Spousal testimony against the accused", cl: "The defendant could bar the spouse's adverse testimony (Hawkins).", mpc: "Federal (Trammel): the WITNESS spouse holds the testimonial privilege and may choose to testify; confidential communications stay protected.", ny: "No Trammel-style testimonial privilege of that breadth; the confidential-communications privilege is statutory (CPLR 4502(b))." },
    { rule: "Dead witness's deals — the Dead Man's Statute", cl: "Many states disqualified the interested survivor at common law or by statute.", mpc: "No federal Dead Man's Statute: FRE 601 makes survivors competent — but in diversity, state competency law (incl. the statute) applies via 601's proviso.", ny: "CPLR 4519: the interested survivor may not testify, in her own behalf against the estate, about a personal transaction or communication with the deceased." },
    { rule: "Search incident / consent warnings", cl: "Common-law arrest powers governed; consent judged on voluntariness.", mpc: "Federal doctrine layers Katz, warrant exceptions, and Miranda for custodial interrogation.", ny: "New York is more protective at tested points: People v. De Bour's encounter levels; a right-to-be-informed rule for consent searches of the home in some settings; Bigelow rejects Leon good faith." },
    { rule: "Consideration substitutes", cl: "Strict bargain theory: past consideration is no consideration; seals once substituted.", mpc: "Restatement (Second) § 86 enforces promises for material benefits in limited cases; UCC 2-205 firm offers need no consideration.", ny: "General Obligations Law § 5-321 / § 5-1105: signed writings can make past consideration and modification promises binding without new consideration." },
    { rule: "Landlord's duty on tenant crime", cl: "Common law: no general duty to protect tenants from third-party crime.", mpc: "Modern trend: duties arise from foreseeability, undertakings, and statutes (habitability and security codes).", ny: "New York recognizes negligence liability where prior similar crimes made the attack foreseeable and security (locks, intercoms) was the landlord's undertaking (Nallan / Miller v. State line)." }
  ];
  function bf3RenderCompare() {
    var html = b3Head("DEEP STUDY · RULE TABLES", "Rule Comparison Tables",
      "The same doctrine stated three ways — common law, the federal/Model framework (FRE or MPC as the doctrine uses), and New York. Bar questions are won in the third column.");
    B3_COMPARE.forEach(function (row) {
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">' + b3Esc(row.rule) + "</div>" +
        '<div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:10px; margin-top:10px;">' +
        '<div style="border:1px solid var(--border); border-radius:8px; padding:10px;"><div class="eyebrow">COMMON LAW</div><p style="font-size:13px; line-height:1.6;">' + b3Esc(row.cl) + "</p></div>" +
        '<div style="border:1px solid var(--border); border-radius:8px; padding:10px;"><div class="eyebrow">FEDERAL / MPC</div><p style="font-size:13px; line-height:1.6;">' + b3Esc(row.mpc) + "</p></div>" +
        '<div style="border:1px solid var(--border); border-radius:8px; padding:10px;"><div class="eyebrow">NEW YORK</div><p style="font-size:13px; line-height:1.6;">' + b3Esc(row.ny) + "</p></div>" +
        "</div></div>";
    });
    return html;
  }

  /* ==========================================================================
     33. Doctrine flowcharts — step-through decision trees
     ========================================================================== */
  var B3_FLOWS = {
    hearsay: { title: "Hearsay — the four-gate walk", nodes: {
      start: { q: "Is the evidence a STATEMENT (words, or conduct meant as an assertion) by a PERSON?", yes: "n2", no: "end-notstatement" },
      n2: { q: "Was the statement made OUT OF COURT (not the witness's live testimony)?", yes: "n3", no: "end-live" },
      n3: { q: "Is it offered to prove the TRUTH of what it asserts?", yes: "n4", no: "end-purpose" },
      n4: { q: "Is it an EXEMPTION — a prior statement of a testifying witness (801(d)(1)) or an opposing party's statement (801(d)(2))?", yes: "end-exempt", no: "n5" },
      n5: { q: "Does an 803 exception fit (no unavailability needed) — excited utterance, present sense impression, state of mind, records…?", yes: "end-803", no: "n6" },
      n6: { q: "Is the declarant UNAVAILABLE, and does an 804 exception fit — former testimony, dying declaration, against interest, forfeiture?", yes: "end-804", no: "n7" },
      n7: { q: "Can the residual exception (807) carry it — equivalent trustworthiness, material, most probative available, notice given?", yes: "end-807", no: "end-hearsay" },
      "end-notstatement": { end: "NOT HEARSAY. Machines, animals, and non-assertive conduct make no statements. (A human's data typed INTO a machine is a separate layer — check it at gate 1.)" },
      "end-live": { end: "NOT HEARSAY. Hearsay reaches only out-of-court statements; test the live testimony for competency, personal knowledge, and impeachment instead." },
      "end-purpose": { end: "NOT HEARSAY for this purpose. Verbal acts, effect on the listener (notice/fear), impeachment by inconsistency, and state-of-mind circumstantial uses do not depend on truth. Ask for a limiting instruction if a hearsay use lurks." },
      "end-exempt": { end: "ADMISSIBLE (subject to the other gates: relevance, 403, confrontation). Exemptions are defined as NOT hearsay, and the statement is usable as substantive evidence." },
      "end-803": { end: "ADMISSIBLE under FRE 803 (subject to 403 and, in criminal cases, the Crawford gate). Unavailability is irrelevant to the 803 family." },
      "end-804": { end: "ADMISSIBLE under FRE 804 (subject to 403 and Crawford). You proved unavailability first — that order matters on the exam." },
      "end-807": { end: "ADMISSIBLE under FRE 807 — the safety valve. Equivalent trustworthiness is judged from the circumstances when the statement was made (Idaho v. Wright)." },
      "end-hearsay": { end: "HEARSAY, EXCLUDED. No exemption, no exception, no safety valve. In a criminal case also ask whether Chambers/Holmes (right to present a defense) or forfeiture changes the ending." }
    } },
    pj: { title: "Personal jurisdiction — the CivPro walk", nodes: {
      start: { q: "Is the defendant a natural person PRESENT in the state when served (tag jurisdiction)?", yes: "end-tag", no: "n2" },
      n2: { q: "Is the defendant domiciled in the state, or a corporation at home there (incorporation / principal place of business)?", yes: "end-general", no: "n3" },
      n3: { q: "Does the state's LONG-ARM statute reach this claim (e.g., CPLR 302's enumerated acts)?", yes: "n4", no: "end-nostatute" },
      n4: { q: "Did the defendant PURPOSEFULLY AVAIL itself of the forum (purposeful direction at the state, not just foreseeability of harm)?", yes: "n5", no: "end-noavail" },
      n5: { q: "Does the claim ARISE OUT OF or RELATE TO the defendant's forum contacts (Ford Motor Co. relatedness)?", yes: "n6", no: "end-unrelated" },
      n6: { q: "Is jurisdiction REASONABLE — the Gestalt factors (burden, forum interest, plaintiff's interest, judicial economy, social policies)?", yes: "end-specific", no: "end-unreasonable" },
      "end-tag": { end: "JURISDICTION (Burnham tag jurisdiction) — valid for an individual personally served in the state, whatever the claim." },
      "end-general": { end: "GENERAL jurisdiction — the defendant is 'at home'; any claim may proceed." },
      "end-nostatute": { end: "NO jurisdiction — the long-arm statute is the first gate; due process cannot rescue a claim the statute does not reach. (New York note: CPLR 302(a)(2)–(3) exclude defamation claims.)" },
      "end-noavail": { end: "NO specific jurisdiction — without purposeful availment, even real effects in the forum do not satisfy due process (Walden: the defendant's own forum contacts control)." },
      "end-unrelated": { end: "NO specific jurisdiction — unrelated contacts support only general jurisdiction, and this defendant is not at home here." },
      "end-unreasonable": { end: "NO jurisdiction on these facts — a rare ending: even with contacts and relatedness, fundamental fairness can defeat jurisdiction (Asahi's split)." },
      "end-specific": { end: "SPECIFIC jurisdiction — statute + purposeful availment + relatedness + reasonableness all satisfied." }
    } },
    preclusion: { title: "Claim & issue preclusion — the walk", nodes: {
      start: { q: "Is this the SAME CLAIM (same transactional nucleus) that was litigated to a final judgment on the merits by the SAME PARTIES (or their privies)?", yes: "end-claim", no: "n2" },
      n2: { q: "Was the specific ISSUE actually litigated and necessarily decided in the first case?", yes: "n3", no: "end-none" },
      n3: { q: "Was the judgment in the first case final and valid?", yes: "n4", no: "end-none" },
      n4: { q: "Is preclusion asserted against a party who had a full and fair opportunity to litigate the issue?", yes: "n5", no: "end-none" },
      n5: { q: "Would a fairness exception apply (e.g., the issue is pure law, or the second case's procedures/burdens differ materially)?", yes: "end-none", no: "end-issue" },
      "end-claim": { end: "CLAIM PRECLUSION (res judicata) — the claim, and every theory that could have been raised from the same transaction, is barred." },
      "end-issue": { end: "ISSUE PRECLUSION (collateral estoppel) — that issue cannot be relitigated, whoever asserts it (check mutuality: Blonder/Tongue and Parklane allow non-mutual uses within their limits)." },
      "end-none": { end: "NO preclusion on this path — one of the doctrine's load-bearing elements is missing. Re-check which element failed; exam answers are lost by skipping the 'necessarily decided' and 'full and fair opportunity' gates." }
    } }
  };
  var B3_FLOW_STATE = { key: "hearsay", node: "start", path: [] };
  function bf3RenderFlows() {
    var flow = B3_FLOWS[B3_FLOW_STATE.key];
    var node = flow.nodes[B3_FLOW_STATE.node];
    var html = b3Head("DEEP STUDY · DECISION TREES", "Doctrine Flowcharts",
      "Walk the tree one question at a time — exactly the order an examiner grades. Your path is kept below so you can see which gate decided the problem.");
    html += '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">' +
      Object.keys(B3_FLOWS).map(function (k) {
        return '<button class="btn btn-sm' + (k === B3_FLOW_STATE.key ? " btn-primary" : "") + '" onclick="bf3FlowPick(\'' + k + '\')">' + b3Esc(B3_FLOWS[k].title) + "</button>";
      }).join("") + "</div>";
    html += '<div class="card" style="padding:18px;">';
    if (node.end) {
      html += '<div class="eyebrow">CONCLUSION</div><p style="font-size:15.5px; line-height:1.7; margin-top:6px;">' + b3Esc(node.end) + "</p>";
    } else {
      html += '<p style="font-size:16px; line-height:1.65;">' + b3Esc(node.q) + '</p><div style="display:flex; gap:8px; margin-top:12px;">' +
        '<button class="btn btn-primary" onclick="bf3FlowAnswer(true)">Yes</button>' +
        '<button class="btn" onclick="bf3FlowAnswer(false)">No</button></div>';
    }
    if (B3_FLOW_STATE.path.length) {
      html += '<div style="margin-top:14px; font-size:12.5px; color:var(--text-muted); line-height:1.7;">Path: ' +
        B3_FLOW_STATE.path.map(function (p) { return b3Esc(p); }).join(" → ") + "</div>";
    }
    html += '<div style="margin-top:12px;"><button class="btn btn-sm" onclick="bf3FlowRestart()">Restart this tree</button></div></div>';
    return html;
  }
  window.bf3FlowPick = function (k) { B3_FLOW_STATE = { key: k, node: "start", path: [] }; var m = b3Main(); if (m) m.innerHTML = bf3RenderFlows(); };
  window.bf3FlowRestart = function () { B3_FLOW_STATE.node = "start"; B3_FLOW_STATE.path = []; var m = b3Main(); if (m) m.innerHTML = bf3RenderFlows(); };
  window.bf3FlowAnswer = function (yes) {
    var flow = B3_FLOWS[B3_FLOW_STATE.key];
    var node = flow.nodes[B3_FLOW_STATE.node];
    B3_FLOW_STATE.path.push((yes ? "Yes — " : "No — ") + node.q);
    B3_FLOW_STATE.node = yes ? node.yes : node.no;
    if (flow.nodes[B3_FLOW_STATE.node].end) {
      b3LogAdd({ ts: Date.now(), day: b3DayKey(Date.now()), qid: "flow-" + B3_FLOW_STATE.key, tag: "flowchart", correct: true, ms: 0, conf: "sure" });
    }
    var m = b3Main(); if (m) m.innerHTML = bf3RenderFlows();
  };

  /* ==========================================================================
     34. Hearsay trainer — two-stage drills (definition, then exception)
     ========================================================================== */
  var B3_HEARSAY = [
    { id: "hs-1", tag: "Hearsay Trainer", stem: "A witness testifies: 'The foreman told me the scaffold bolts were missing.' Offered to prove the bolts were missing. First call: is it hearsay?",
      options: ["Yes — an out-of-court statement offered for its truth; it then needs an exemption or exception", "No — statements by employees are never hearsay", "No — it is a verbal act", "No — it is offered for notice"], correct: 0,
      explanation: "It is hearsay as offered: the jury must believe the foreman for the evidence to work. The possible rescue is FRE 801(d)(2)(D) (an employee's statement within the scope of employment, offered against the employer) — an exemption question that comes AFTER the definition is satisfied. 'Verbal act' and 'notice' fail because the proffered purpose is proof of the missing bolts." },
    { id: "hs-2", tag: "Hearsay Trainer", stem: "Same statement, but offered only to show the site manager was WARNED about the bolts before the collapse. Is it hearsay for that purpose?",
      options: ["Yes, hearsay is hearsay regardless of purpose", "No — offered for its effect on the listener (notice), the statement's significance does not depend on its truth", "Yes, unless an exception applies", "No, because warnings are always admissible"], correct: 1,
      explanation: "Purpose controls. For the notice use, the fact the words were spoken and heard creates the duty — the statement is not hearsay. The court should give a limiting instruction, because the same words remain hearsay if the jury uses them to prove the bolts were actually missing." },
    { id: "hs-3", tag: "Hearsay Trainer", stem: "A 911 caller, calm and precise, narrates a robbery unfolding across the street, describing the robber's jacket as she watches. Offered against the robber. Which exception fits best?",
      options: ["Excited utterance — all 911 calls qualify", "Present sense impression (803(1)) — contemporaneous narration of an event being perceived; calmness is no obstacle", "Dying declaration", "Residual exception"], correct: 1,
      explanation: "803(1) turns on contemporaneity; the calm tone actually undermines an excited-utterance claim, which needs stress. In New York, remember the twist: corroboration would also be required (People v. Brown)." },
    { id: "hs-4", tag: "Hearsay Trainer", stem: "Ninety seconds after being shot, a victim gasps to a bystander: 'It was Rico — he shot me over the dice game.' The victim survives but refuses to testify, persisting after a court order. The prosecution is for attempted murder. Which path is strongest?",
      options: ["Dying declaration — he nearly died", "Excited utterance (803(2)) — a startling event, a statement relating to it, made under its stress; unavailability is not required for 803, so the refusal matters only for the 804 family, and dying declarations are federally limited to homicide prosecutions and civil cases in any event", "Former testimony", "Statement against interest — accusation edition"], correct: 1,
      explanation: "803(2) fits the facts directly. The dying-declaration route fails twice: no shown belief in imminent death, and the federal exception does not cover attempted-murder prosecutions. Crawford must still be run separately (emergency analysis under Davis/Bryant)." },
    { id: "hs-5", tag: "Hearsay Trainer", stem: "'I am going to Denver with Walters tomorrow,' in a letter by a man later found dead — offered to prove he travelled with Walters. Which doctrine?",
      options: ["FRE 803(3) — a statement of then-existing intent, admissible to prove the declarant's subsequent conduct (the Hillmon doctrine)", "FRE 803(3) never covers intent", "An admission by conduct", "FRE 804(b)(2)"], correct: 0,
      explanation: "Hillmon letters are 803(3)'s foundation: intent stated now, conduct inferred later. The mirror limit is Shepard — a statement of MEMORY or BELIEF about the past ('Walters poisoned me last week') is excluded by the same rule's second half." },
    { id: "hs-6", tag: "Hearsay Trainer", stem: "A hospital chart records the nurse's findings and the patient's words: 'A blue pickup ran me off the road.' Offered for the truth of the whole entry. The analysis is:",
      options: ["One exception covers everything in a chart", "Layer by layer (FRE 805): the chart may qualify as a business record; the embedded patient statement needs its own path — 803(4) reaches symptoms and the general character of the cause, but fault attribution is trimmed; the nurse's own observations ride with the record", "Hospital charts are always fully admissible", "Hospital charts are always privileged"], correct: 1,
      explanation: "Multiple hearsay is parsed layer by layer — the single most-tested records skill. New York's version: CPLR 4518 plus Williams v. Alexander's germane-to-treatment limit." },
    { id: "hs-7", tag: "Hearsay Trainer", stem: "An unavailable bookkeeper's note: 'Paid M. $4,000 hush money about the audit — my idea, my signature on the cheque.' Offered AGAINST M. Which part fits 804(b)(3)?",
      options: ["All of it", "Only the parts genuinely against the BOOKKEEPER's interest (paying hush money, signing the cheque) — under Williamson the note is parsed declaration by declaration; the parts that merely inculpate M. are not self-inculpatory and fall away", "None of it — notes are not statements", "All of it, if corroborated"], correct: 1,
      explanation: "Williamson parsing. Corroboration is the requirement for penal-interest statements offered to EXCULPATE an accused — it cannot rescue parts that are not against the declarant's interest at all." },
    { id: "hs-8", tag: "Hearsay Trainer", stem: "A defendant's wife, in a private letter to her sister (later produced in discovery): 'My husband told me he was at the office until midnight.' Offered by the DEFENSE to prove the alibi. The husband's embedded statement is:",
      options: ["An opposing-party admission — any party may use it", "Hearsay as offered by the defense: 801(d)(2) exemptions run only for statements offered AGAINST the party who made them; the wife's letter layer also needs its own exception", "Non-hearsay because it is in writing", "Admissible under 803(3)"], correct: 1,
      explanation: "Admissions are a one-way ratchet: the exemption applies when the statement is offered against its maker. A party cannot manufacture evidence by repeating his own words through a friendly declarant — both layers fail here." },
    { id: "hs-9", tag: "Hearsay Trainer", stem: "A store's security log, kept by rule after every incident, records: '19:40 — alarm zone 3; guard dispatched.' No guard testifies. Offered to prove the alarm sounded at 19:40. Best path?",
      options: ["Business records (803(6)) — routine, contemporaneous, duty-based entries, proved by a custodian or qualified witness (or 902(13)/(14) certification)", "Excited utterance by the log", "Present sense impression by the store", "Not admissible without the guard"], correct: 0,
      explanation: "The log is the business-records paradigm. Note the sub-layer: if the log merely repeated a bystander's account, Johnson v. Lutz would break the chain at the bystander layer." },
    { id: "hs-10", tag: "Hearsay Trainer", stem: "'The defendant is the man I saw,' said by a witness to an officer at a lineup, the witness now testifying at trial and subject to cross about the identification. The prior identification is:",
      options: ["Hearsay with no exception", "Defined as not hearsay by FRE 801(d)(1)(C) — a statement identifying a person as someone the declarant perceived earlier, where the declarant testifies and is subject to cross about it", "Admissible only if the witness has forgotten the identification", "A dying declaration"], correct: 1,
      explanation: "801(d)(1)(C) — the third exemption in the (d)(1) family, alongside sworn prior inconsistent statements (A) and premotive prior consistent statements (B). New York's analogue is CPL 60.25." },
    { id: "hs-11", tag: "Hearsay Trainer", stem: "Testimony: 'The defendant's dog barked at the intruder's scent trail all the way to the defendant's own door.' The defense objects: hearsay. The objection is:",
      options: ["Well taken — animal behaviour is hearsay", "Overruled — hearsay requires a statement by a PERSON; an animal (like a machine) cannot be a declarant. (The handler's own conclusions are a separate question.)", "Well taken unless the dog is unavailable", "Overruled only under 803(2)"], correct: 1,
      explanation: "No person, no statement, no hearsay. The same logic makes machine output (a radar's raw printout) non-hearsay — while human-entered data inside a record still needs an exception." },
    { id: "hs-12", tag: "Hearsay Trainer", stem: "A co-conspirator, mid-scheme, tells the getaway driver: 'We move the money Friday; tell no one.' Offered against the defendant. The statement qualifies under 801(d)(2)(E) if the judge first finds, by a preponderance:",
      options: ["That the defendant is guilty", "That a conspiracy existed, that the declarant and the defendant were members, and that the statement was made during and in furtherance of it — the judge may consider the statement itself, though it cannot alone establish the foundation (Bourjaily + the 1997 amendment)", "That the declarant is unavailable", "That the statement is corroborated by two witnesses"], correct: 1,
      explanation: "The 104(a) foundation discipline. And the temporal edge: after the scheme's objectives end, concealment talk is NOT 'in furtherance' (Krulewitch), and Inadi holds no unavailability showing is needed." }
  ];
  function bf3RenderHearsayIntro() {
    return b3Head("DEEP STUDY · EVIDENCE DRILLS", "Hearsay Trainer",
      "Twelve two-call drills: first the definition, then the door it enters through. The runner records your time and confidence on every question — guessed answers return in the Question Lab even when you get them right.") +
      '<div class="card" style="padding:16px;"><button class="btn btn-primary" onclick="bf3StartSet(\'Hearsay Trainer\',\'Hearsay Trainer\', window.__bf3HearsaySet)">Start the 12 drills</button></div>';
  }
  window.__bf3HearsaySet = B3_HEARSAY;

  /* ==========================================================================
     35. Mnemonic library
     ========================================================================== */
  var B3_MNEMONICS = [
    { m: "MIMIC", what: "FRE 404(b) non-propensity purposes for other acts", expansion: "Motive · Intent · Mistake (absence of) · Identity · Common scheme/plan. If the purpose is not on this list (or a genuine cousin of it), the act is propensity and it stays out." },
    { m: "The 4 Huddleston steps", what: "Gatekeeping for 404(b) evidence", expansion: "1) Proper purpose · 2) Relevance to that purpose · 3) Rule 403 balancing · 4) Limiting instruction on request." },
    { m: "Davis's two purposes", what: "Crawford's primary-purpose fork", expansion: "Emergency (help now) = non-testimonial · Evidence (prove past events) = testimonial. Ask what a reasonable declarant was trying to accomplish." },
    { m: "The 804(a) five", what: "Ways a declarant is 'unavailable'", expansion: "Privilege · Refusal after court order · Memory loss (genuine) · Death or illness · Absence despite good-faith efforts. The proponent who PROCURED the absence cannot use the family." },
    { m: "807's checklist", what: "Residual exception requirements", expansion: "Equivalent trustworthiness · Material fact · Most probative obtainable · Interests of justice · Advance written notice (name + address + substance)." },
    { m: "Olano's four", what: "Plain-error review", expansion: "Error · Plain · Affects substantial rights · Court's discretion (fairness/integrity). Miss one, lose the appeal." },
    { m: "DAMN the elements (negligence)", what: "The four negligence elements — stated exactly", expansion: "Duty · Breach of duty (the standard is breached, the element is breach) · Causation (actual + proximate) · Damages. Never 'injury' for the fourth element — damages." },
    { m: "The mailbox quartet", what: "Contract formation timing", expansion: "Offer · Acceptance (effective on dispatch — the mailbox rule) · Consideration · No Defenses. Revocation and rejection are effective on RECEIPT — the asymmetry is the trap." },
    { m: "M'Naghten's two prongs", what: "Common-law insanity", expansion: "Defect of reason from disease of the mind, so the defendant either (1) did not know the nature and quality of the act, or (2) did not know it was wrong." },
    { m: "MPC's culpability ladder", what: "Model Penal Code § 2.02 mental states, high to low", expansion: "Purposely · Knowingly · Recklessly · Negligently. The stated state applies to EVERY material element unless the statute plainly says otherwise." },
    { m: "Sandoval's scales", what: "New York impeachment balancing for a testifying defendant", expansion: "Dishonesty ↑ use · Age ↑ ↓ use · Similarity to the charged crime ↓ use · Need for the defendant's testimony ↓ use. The compromise: ask only about the fact of a felony." },
    { m: "Molineux's five doors", what: "New York other-acts exceptions", expansion: "Motive · Intent · Absence of mistake · Identity (signature method) · Common scheme. Strictly fitted, at a Ventimiglia hearing, only on a genuinely disputed issue." },
    { m: "The Frye question / the Daubert five", what: "Expert gatekeeping, both sovereigns", expansion: "Frye (NY): is the methodology generally accepted? Daubert (federal): testing · peer review · error rate · controlling standards · general acceptance — plus the 2023 duties: preponderance proof to the judge and no overstated conclusions." },
    { m: "BRD + PIC (burdens)", what: "Standards of proof ladder", expansion: "Beyond a Reasonable Doubt (every criminal element) · Clear and convincing (fraud, termination of rights) · Preponderance (the civil default). Production gets to the jury; persuasion decides ties." },
    { m: "CPLR 4519's four locks", what: "Dead Man's Statute elements", expansion: "Interested witness · In her own behalf · Against the estate · Personal transaction or communication with the deceased. All four, or the testimony comes in." },
    { m: "The hearsay gates (order matters)", what: "The synthesis sequence from Evidence ch. 19", expansion: "Relevance (401/403) → Character & policy bars → Hearsay (definition → exemptions → 803 → 804 → 807) → Confrontation → Foundation (901/1002) → Privilege (ends everything)." },
    { m: "Rosario vs Jencks", what: "Witness-statement turnover, NY vs federal", expansion: "Same trigger (after the witness's direct) — different teeth: New York's Rosario violation is per se reversible; the federal Jencks Act works through the trial court's sanctions." },
    { m: "Bryant's emergency factors", what: "Ongoing-emergency analysis after Crawford", expansion: "Nature of the dispute (public/private) · Weapon involved · Declarant's condition · Formality of the questioning · Threat to police and public. Judged objectively, both parties' perspectives." }
  ];
  function bf3RenderMnemonics() {
    var html = b3Head("DEEP STUDY · MEMORY", "Mnemonic Library",
      "Every list the exam makes you reproduce, collected in one place — with what each letter actually buys you.");
    html += '<input class="search-input" style="width:100%; margin-bottom:12px;" placeholder="Filter mnemonics…" oninput="bf3MnemonicFilter(this.value)" />';
    html += '<div id="bf3-mnemonic-list">' + B3_MNEMONICS.map(function (x) {
      return '<div class="card bf3-mnem" style="padding:14px; margin-bottom:10px;" data-text="' + b3Esc((x.m + " " + x.what + " " + x.expansion).toLowerCase()) + '"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;"><strong style="font-family:var(--font-serif); font-size:16px;">' + b3Esc(x.m) + '</strong><span class="pill-badge">' + b3Esc(x.what) + '</span></div><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + b3Esc(x.expansion) + "</p></div>";
    }).join("") + "</div>";
    return html;
  }
  window.bf3MnemonicFilter = function (v) {
    v = (v || "").toLowerCase();
    document.querySelectorAll(".bf3-mnem").forEach(function (el) {
      el.style.display = el.getAttribute("data-text").indexOf(v) !== -1 ? "" : "none";
    });
  };

  /* ==========================================================================
     36. Weekly review mode
     ========================================================================== */
  function bf3WeekEntries() {
    var now = Date.now(), weekAgo = now - 7 * 24 * 3600 * 1000;
    return b3Log().filter(function (e) { return e.ts >= weekAgo && e.ms > 0; });
  }
  function bf3RenderWeekly() {
    var entries = bf3WeekEntries();
    var right = entries.filter(function (e) { return e.correct; }).length;
    var tags = {};
    entries.forEach(function (e) { tags[e.tag] = (tags[e.tag] || 0) + 1; });
    var tagList = Object.keys(tags).sort(function (a, b) { return tags[b] - tags[a]; });
    var html = b3Head("DEEP STUDY · REVIEW", "Weekly Review Mode",
      "Auto-generated from what you actually studied in the last seven days (every drill, trainer and review set on this device records itself here).");
    if (!entries.length) {
      html += '<div class="card" style="padding:16px;"><p style="font-size:14px; line-height:1.65;">Nothing recorded this week yet. Run any drill — the Hearsay Trainer, a Daily Mixed Review, an Exception-Only set — and this page will build your review from it. The review set below is drawn from the hand-written banks so the mode works on day one.</p></div>';
    } else {
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">This week: ' + entries.length + " questions · " + right + " correct (" + Math.round(right / entries.length * 100) + '%)</div>' +
        '<p style="font-size:13px; color:var(--text-secondary); margin-top:6px;">Most worked: ' + tagList.slice(0, 4).map(function (t) { return b3Esc(t) + " (" + tags[t] + ")"; }).join(" · ") + "</p></div>";
    }
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">This week\'s review set</div><p style="font-size:13px; color:var(--text-secondary); margin:6px 0 10px;">Ten questions drawn from the hand-written Evidence and Criminal Law banks — the material this app\'s newest study layers cover — mixed the way the exam mixes them.</p>' +
      '<button class="btn btn-primary" onclick="bf3StartWeekly()">Start weekly review (10)</button></div>';
    return html;
  }
  window.bf3StartWeekly = function () {
    var pool = b3PoolFromBank("evidence", 6).concat(b3PoolFromBank("crim", 6));
    bf3StartSet("Weekly Review", "Weekly Review", b3Sample(pool, 10, b3DailySeed()));
  };

  /* ==========================================================================
     37 + 38 + 39. Question Lab — confidence queue, time tracking, bookmarks
     ========================================================================== */
  var B3_ALL_SETS = function () { return B3_HEARSAY.concat(B3_EXCEPTIONS, B3_BLUEBOOK); };
  function bf3FindQuestion(qid) {
    var all = B3_ALL_SETS();
    for (var i = 0; i < all.length; i++) if (all[i].id === qid) return all[i];
    return null;
  }
  function bf3RenderQlab() {
    var log = b3Log().filter(function (e) { return e.ms > 0; });
    var html = b3Head("DEEP STUDY · QUESTION LAB", "Question Lab — Confidence, Time & Bookmarks",
      "Three views of your own answering data, recorded by every Deep Study drill on this device.");
    // confidence queue
    var guessedIds = [], seen = {};
    log.forEach(function (e) { if (e.conf === "guessed" && !seen[e.qid]) { seen[e.qid] = 1; guessedIds.push(e.qid); } });
    var guessedQs = guessedIds.map(bf3FindQuestion).filter(Boolean);
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Confidence review queue (' + guessedQs.length + ')</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin:6px 0;">Everything you marked "guessed" returns here — even the ones you got right. A right answer you guessed is a rule you do not own yet.</p>' +
      (guessedQs.length ? '<button class="btn btn-primary" onclick="bf3StartGuessed()">Re-drill the guessed set (' + guessedQs.length + ')</button>' : '<p style="font-size:13px;">No guessed answers recorded yet. Mark confidence honestly in any drill and this queue builds itself.</p>') + "</div>";
    // time tracking
    if (log.length) {
      var avg = Math.round(log.reduce(function (a, e) { return a + e.ms; }, 0) / log.length / 1000);
      var slow = log.slice().sort(function (a, b) { return b.ms - a.ms; }).slice(0, 5);
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Time per question</div>' +
        '<p style="font-size:13.5px; margin-top:6px;">Average across ' + log.length + " timed answers: <strong>" + avg + ' seconds</strong>. The NextGen pace allows roughly 2 minutes per question — anything far above it is eating your exam.</p>' +
        '<div style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Slowest recorded questions:</div>' +
        slow.map(function (e) { return '<div style="font-size:13px; padding:4px 0; border-bottom:1px solid var(--border);">' + Math.round(e.ms / 1000) + "s · " + b3Esc(e.tag) + " · " + (e.correct ? "correct" : "missed") + (e.conf === "guessed" ? " · guessed" : "") + "</div>"; }).join("") + "</div>";
    }
    // bookmarks
    var marks = b3Get("bf3-bookmarks", []);
    var markedQs = marks.map(bf3FindQuestion).filter(Boolean);
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Bookmarked questions (' + markedQs.length + ')</div>' +
      (markedQs.length ? '<p style="font-size:13px; color:var(--text-secondary); margin:6px 0;">Your saved tricky questions, re-drillable as a set.</p><button class="btn btn-primary" onclick="bf3StartBookmarked()">Re-drill bookmarks (' + markedQs.length + ')</button>'
        : '<p style="font-size:13px;">No bookmarks yet. Use the ☆ Bookmark button inside any drill to save a question here.</p>') + "</div>";
    return html;
  }
  window.bf3StartGuessed = function () {
    var log = b3Log(), ids = [], seen = {};
    log.forEach(function (e) { if (e.conf === "guessed" && !seen[e.qid]) { seen[e.qid] = 1; ids.push(e.qid); } });
    var set = ids.map(bf3FindQuestion).filter(Boolean);
    if (set.length) bf3StartSet("Confidence Review — Guessed Set", "Confidence Review", set);
  };
  window.bf3StartBookmarked = function () {
    var set = b3Get("bf3-bookmarks", []).map(bf3FindQuestion).filter(Boolean);
    if (set.length) bf3StartSet("Bookmarked Questions", "Bookmarks", set);
  };

  /* ==========================================================================
     40. Lecture checklists
     ========================================================================== */
  function bf3RenderChecklists() {
    var done = b3Get("bf3-checklists", {});
    var html = b3Head("DEEP STUDY · COVERAGE", "Lecture Checklists",
      "Every chapter in the course, ticked off as you finish it — so what is LEFT is always visible. Ticks are stored in this browser.");
    SUBJECTS_DATA.forEach(function (subj) {
      var total = subj.chapters.length;
      var finished = subj.chapters.filter(function (c) { return done[subj.id + "-" + c.num]; }).length;
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;"><span class="serif-h3">' + b3Esc(subj.name) + '</span><span class="pill-badge">' + finished + " / " + total + " done · " + (total - finished) + " left</span></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + (total ? Math.round(finished / total * 100) : 0) + '%;"></div></div>' +
        '<div style="margin-top:10px; display:flex; flex-direction:column; gap:5px;">' +
        subj.chapters.map(function (c) {
          var on = !!done[subj.id + "-" + c.num];
          return '<div style="display:flex; gap:8px; align-items:center;"><button class="btn btn-sm' + (on ? " btn-primary" : "") + '" onclick="bf3CheckToggle(\'' + subj.id + "'," + c.num + ')">' + (on ? "✓ Done" : "Mark done") + '</button><span style="font-size:13px;' + (on ? " color:var(--text-muted); text-decoration:line-through;" : "") + '">Ch. ' + c.num + " — " + b3Esc(c.title) + "</span></div>";
        }).join("") + "</div></div>";
    });
    return html;
  }
  window.bf3CheckToggle = function (sid, num) {
    var done = b3Get("bf3-checklists", {});
    var key = sid + "-" + num;
    done[key] = !done[key]; if (!done[key]) delete done[key];
    b3Set("bf3-checklists", done);
    if (done[key]) b3LogAdd({ ts: Date.now(), day: b3DayKey(Date.now()), qid: "lecture-" + key, tag: "lecture", correct: true, ms: 0, conf: "sure" });
    var main = b3Main(); if (main) main.innerHTML = bf3RenderChecklists();
  };

  /* ==========================================================================
     41. Chapter audio recaps
     ========================================================================== */
  function bf3RenderRecaps() {
    var ev = b3Subject("evidence");
    var html = b3Head("DEEP STUDY · LISTEN", "Chapter Audio Recaps",
      "A recorded spoken recap for every Evidence chapter (Helio voice — the same voice as the BarForge lectures). Press play and review away from the screen.");
    html += '<div class="card" style="padding:16px;">' + ev.chapters.map(function (c) {
      return '<div style="padding:9px 0; border-bottom:1px solid var(--border);"><div style="font-size:13.5px; font-weight:600;">Ch. ' + c.num + " — " + b3Esc(c.title) + '</div>' +
        '<audio controls preload="none" style="width:100%; margin-top:6px;" src="assets/audio/evid-recap-' + c.num + '.mp3"></audio></div>';
    }).join("") + "</div>";
    html += '<p style="font-size:12.5px; color:var(--text-muted); margin-top:10px;">For the other eight subjects, every chapter\'s Resources tab already carries the Listen mode (read-aloud of the full chapter material) from the earlier improvement wave.</p>';
    return html;
  }

  /* ==========================================================================
     42. Visual diagrams (hand-authored SVG)
     ========================================================================== */
  function bf3RenderDiagrams() {
    var box = function (x, y, w, t, sub) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="8" style="fill:var(--bg-soft); stroke:var(--gold,#b08d3c); stroke-width:1.5"/>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="13" font-weight="600" style="fill:var(--text-primary)">' + t + "</text>" +
        (sub ? '<text x="' + (x + w / 2) + '" y="' + (y + 38) + '" text-anchor="middle" font-size="10.5" style="fill:var(--text-muted)">' + sub + "</text>" : "");
    };
    var arrow = function (y1, y2) { return '<line x1="200" y1="' + y1 + '" x2="200" y2="' + y2 + '" style="stroke:var(--text-muted); stroke-width:1.5" marker-end="url(#bf3ah)"/>'; };
    var defs = '<defs><marker id="bf3ah" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" style="fill:var(--text-muted)"/></marker></defs>';
    var html = b3Head("DEEP STUDY · DIAGRAMS", "Visual Diagrams",
      "The structures the exam assumes you can see: court hierarchy, the hearsay gates, the property-interest ladder, and the corporate form.");
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Federal court hierarchy</div><svg viewBox="0 0 400 260" style="width:100%; max-width:520px; display:block; margin:10px auto;">' + defs +
      box(80, 8, 240, "U.S. Supreme Court", "certiorari — discretionary") + arrow(54, 70) +
      box(80, 70, 240, "U.S. Courts of Appeals", "13 circuits · appeal as of right") + arrow(116, 132) +
      box(80, 132, 240, "U.S. District Courts", "94 districts · the trial courts") + arrow(178, 194) +
      box(30, 194, 160, "Magistrate judges", "pretrial · consent trials") + box(210, 194, 160, "Bankruptcy / Tax / Claims", "specialized trial forums") + "</svg>" +
      '<p style="font-size:13px; line-height:1.6;">New York mirrors it with its own names: Supreme Court (the TRIAL court) → Appellate Division → Court of Appeals (the top court). The naming inversion is a standing exam trap.</p></div>';
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">The hearsay gates, in order</div><svg viewBox="0 0 400 320" style="width:100%; max-width:520px; display:block; margin:10px auto;">' + defs +
      box(60, 8, 280, "1 · Relevance", "401 tendency + materiality · 403 brake") + arrow(54, 66) +
      box(60, 66, 280, "2 · Character & policy bars", "404–415 · 407–411") + arrow(112, 124) +
      box(60, 124, 280, "3 · Hearsay", "definition → exemptions → 803 → 804 → 807") + arrow(170, 182) +
      box(60, 182, 280, "4 · Confrontation", "testimonial? unavailable? prior cross?") + arrow(228, 240) +
      box(60, 240, 280, "5 · Foundation, then privilege", "901 / 1002 — privilege ends everything") + "</svg></div>";
    html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">Property interests — the possessory ladder</div><svg viewBox="0 0 400 260" style="width:100%; max-width:520px; display:block; margin:10px auto;">' + defs +
      box(60, 8, 280, "Fee simple absolute", "the full bundle · potentially infinite") + arrow(54, 70) +
      box(60, 70, 280, "Defeasible fees", "determinable · subject to condition subsequent · executory limitation") + arrow(116, 132) +
      box(60, 132, 280, "Life estate", "measured by a life · waste doctrine polices it") + arrow(178, 194) +
      box(60, 194, 280, "Leaseholds & future interests", "term / periodic / at will · remainders, reversions, executory interests (RAP!)") + "</svg></div>";
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">Corporate structure</div><svg viewBox="0 0 400 260" style="width:100%; max-width:520px; display:block; margin:10px auto;">' + defs +
      box(80, 8, 240, "Shareholders", "own · elect directors · residual claim") + arrow(54, 70) +
      box(80, 70, 240, "Board of Directors", "manages / delegates · fiduciary duties") + arrow(116, 132) +
      box(80, 132, 240, "Officers", "day-to-day authority · agents of the corp.") + arrow(178, 194) +
      box(30, 194, 160, "Creditors", "contract + priority rules") + box(210, 194, 160, "The corporation itself", "separate legal person") + "</svg>" +
      '<p style="font-size:13px; line-height:1.6;">Authority flows down; fiduciary duty flows up; liability (mostly) stops at the corporate person — veil-piercing is the exception that tests the whole diagram.</p></div>';
    return html;
  }

  /* ==========================================================================
     43. Score predictor
     ========================================================================== */
  function bf3RenderPredictor() {
    var log = b3Log().filter(function (e) { return e.ms > 0; });
    var html = b3Head("DEEP STUDY · FORECAST", "Score Predictor",
      "An estimate built only from YOUR recorded practice in this app — no invented benchmarks. Enter recent full practice-set percentages, or let the predictor read your Deep Study drill record.");
    if (log.length >= 5) {
      var right = log.filter(function (e) { return e.correct; }).length;
      var pct = Math.round(right / log.length * 100);
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">From your drill record: ' + pct + "% accuracy over " + log.length + " questions</div>" +
        '<p style="font-size:13.5px; line-height:1.65; margin-top:6px;">' + bf3PredictText(pct) + "</p></div>";
    }
    html += '<div class="card" style="padding:16px;"><div class="serif-h3">From your own practice sets</div>' +
      '<p style="font-size:13px; color:var(--text-secondary); margin:6px 0;">Enter up to four recent timed practice percentages (whole numbers).</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
      [1, 2, 3, 4].map(function (i) { return '<input id="bf3-pred-' + i + '" type="number" min="0" max="100" placeholder="Set ' + i + ' %" style="width:100px; padding:8px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); color:var(--text-primary);" />'; }).join("") +
      '<button class="btn btn-primary" onclick="bf3PredictCalc()">Estimate my score</button></div>' +
      '<div id="bf3-pred-out" style="margin-top:12px; font-size:14px; line-height:1.65;"></div></div>';
    return html;
  }
  function bf3PredictText(pct) {
    var scaled = bfScaleFromPercent(pct);
    return "Heuristic estimate: a sustained " + pct + "% on exam-style questions maps to roughly " + scaled + " on the NextGen 500–750 scale. " + bfStudyTargetNote(scaled) + " The mapping is deliberately rough: it assumes the practice questions are representative, timed, and answered without notes. Treat the trend, not the number, as the signal: re-run this after every 100 recorded questions.";
  }
  window.bf3PredictCalc = function () {
    var vals = [];
    [1, 2, 3, 4].forEach(function (i) {
      var el = document.getElementById("bf3-pred-" + i);
      if (el && el.value !== "") { var v = parseFloat(el.value); if (v >= 0 && v <= 100) vals.push(v); }
    });
    var out = document.getElementById("bf3-pred-out");
    if (!vals.length) { out.textContent = "Enter at least one practice percentage first."; return; }
    var avg = Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length);
    out.innerHTML = "<strong>Average practice accuracy: " + avg + "%.</strong> " + b3Esc(bf3PredictText(avg));
  };

  /* ==========================================================================
     44. Exception-only drills
     ========================================================================== */
  var B3_EXCEPTIONS = [
    { id: "ex-1", tag: "Exceptions Only", stem: "A defendant in a federal fraud trial seeks to exclude his prior conviction for perjury, offered for impeachment. It comes in anyway — because of which FRE 609 feature?",
      options: ["Rule 609(a)(2): a crime whose elements required a dishonest act or false statement is admissible WITHOUT the balancing applied to other felonies", "Rule 609(b)'s ten-year rule", "The mercy rule", "Rule 608(b)"], correct: 0,
      explanation: "Crimen falsi convictions bypass balancing. Contrast: an ordinary felony against an accused must survive 609(a)(1)(B)'s defendant-protective test, and convictions beyond ten years face 609(b)'s stricter screen." },
    { id: "ex-2", tag: "Exceptions Only", stem: "An offer to pay an injured plaintiff's medical bills is excluded — but the defendant's accompanying words, 'I told my crew three times to salt those steps,' are admitted. Which rule creates the split?",
      options: ["FRE 408 — settlement statements are severable", "FRE 409 — the rule excludes only the offer to pay medical expenses; unlike FRE 408, it does NOT protect accompanying admissions of fault", "FRE 407", "FRE 410"], correct: 1,
      explanation: "The 408/409 contrast is a designed exam trap: compromise negotiations protect statements made within them; medical-expense offers do not." },
    { id: "ex-3", tag: "Exceptions Only", stem: "A subsequent safety repair is offered NOT to prove negligence, but to prove the defendant owned and controlled the staircase — a fact the defendant disputed. FRE 407's structure allows this because:",
      options: ["407 never applies in premises cases", "407 bars only the listed purposes (negligence, culpable conduct, defect, need for a warning); it expressly permits use for impeachment or, if disputed, ownership, control, or feasibility", "Ownership is never disputable", "The repair is hearsay"], correct: 1,
      explanation: "Purpose-limited exclusions: name the FORBIDDEN purpose and check whether the actual purpose is on the list. Control/feasibility must be genuinely disputed." },
    { id: "ex-4", tag: "Exceptions Only", stem: "A patient tells her treating doctor: 'The pain started when the shelf fell on me at work.' Inadmissible part, if any?",
      options: ["Everything — patients' statements are privileged federally", "Nothing is necessarily trimmed: FRE 803(4) reaches history, symptoms, and the inception or general character of the cause reasonably pertinent to diagnosis or treatment; what gets trimmed is FAULT attribution ('my boss disabled the shelf's guard on purpose')", "The whole statement, because of Shepard", "Only the word 'pain' survives"], correct: 1,
      explanation: "803(4)'s boundary is pertinence to diagnosis/treatment, not narrative completeness. Shepard polices 803(3) memory/belief, a different exception." },
    { id: "ex-5", tag: "Exceptions Only", stem: "A statement fits NO 803 or 804 exception, but it was written contemporaneously by a disinterested eyewitness, is the only proof of a material fact, and the opponent had two months' written notice. The doctrine that may still admit it is:",
      options: ["FRE 807, the residual exception — equivalent trustworthiness, materiality, most probative obtainable evidence, interests of justice, notice", "FRE 803(24), the old catch-all (same thing, wrong number today)", "Judicial notice", "The rule of completeness"], correct: 0,
      explanation: "807 consolidates the former 803(24)/804(b)(5). Idaho v. Wright: trustworthiness is judged from the circumstances at the time of the statement, not from later corroboration." },
    { id: "ex-6", tag: "Exceptions Only", stem: "A criminal defendant who does NOT testify seeks appellate review of the judge's ruling that his prior conviction could impeach him. Luce v. United States says the appeal:",
      options: ["Succeeds if the ruling was an abuse of discretion", "Fails — a defendant who does not testify cannot obtain review of an in limine Rule 609 ruling; the harm is too speculative without the testimony", "Succeeds under plain error automatically", "Fails only in federal court"], correct: 1,
      explanation: "Luce's preservation price. Its pair is Ohler: introduce the conviction yourself on direct ('remove the sting') and you waive review too." },
    { id: "ex-7", tag: "Exceptions Only", stem: "In a sexual-assault prosecution, evidence of the complainant's prior consensual relationship WITH THE ACCUSED is offered by the defense to prove consent. FRE 412's answer:",
      options: ["Barred absolutely", "Within 412(b)(1)(B)'s specific exception — specific instances of sexual behavior with the accused offered to prove consent — but only through the rule's written-motion (14 days) and in camera hearing procedure", "Admissible without procedure", "Governed by FRE 413"], correct: 1,
      explanation: "Michigan v. Lucas: the procedure is enforceable, including (in a proper case) by preclusion. Substance and procedure must BOTH be satisfied." },
    { id: "ex-8", tag: "Exceptions Only", stem: "A witness's prior statement is offered to rehabilitate her after the opponent implied she fabricated her story last week for money. The statement was made a year ago. Tome's premotive rule says it is usable as substantive evidence (801(d)(1)(B)) only if:",
      options: ["It was under oath", "It was made BEFORE the alleged motive to fabricate arose — a statement made after the motive existed cannot rebut the charge and is not within the exemption", "It is identical in every word", "The witness is unavailable"], correct: 1,
      explanation: "Premotive timing is the doctrine. (The 2014 amendment also lets (d)(1)(B)(ii) rehabilitate on other grounds, but the fabrication-rebuttal route still runs on Tome's clock.)" },
    { id: "ex-9", tag: "Exceptions Only", stem: "The prosecution proves a conspiracy statement through the declarant's own words — the statement itself helps establish the conspiracy's existence. Bourjaily plus the 1997 amendment to 801(d)(2) hold:",
      options: ["The statement may never be considered for its own foundation", "The judge may consider the statement in deciding the 104(a) foundation by a preponderance, but the statement ALONE does not suffice to establish the conspiracy, membership, or authority", "The jury decides the foundation by proof beyond a reasonable doubt", "Unavailability must be shown first"], correct: 1,
      explanation: "Bourjaily's bootstrap, trimmed by the amendment. In New York, the rule is stricter still: independent prima facie proof, no bootstrapping." },
    { id: "ex-10", tag: "Exceptions Only", stem: "A defendant killed the only eyewitness the week before trial, telling an accomplice, 'She'll never talk now.' The witness's prior statement is offered. The forfeiture doctrine (804(b)(6) / Giles) strips the defendant's hearsay and confrontation objections because:",
      options: ["Any killing forfeits the objections", "The wrongdoing was INTENDED to, and did, procure the declarant's unavailability — purpose to silence is the element Giles requires, proved to the judge by a preponderance", "The statement is reliable", "The defendant waived counsel"], correct: 1,
      explanation: "Purpose is the whole doctrine: a killing for insurance money, without the silencing purpose, does not forfeit — a killing to stop testimony does." },
    { id: "ex-11", tag: "Exceptions Only", stem: "A co-defendant's confession is redacted so the defendant is called only 'the other person,' with a limiting instruction, and other evidence identifies the defendant as that person. Samia v. United States holds the confession:",
      options: ["Barred by Bruton in all forms", "Admissible — Bruton is a narrow exception to the presumption that juries follow limiting instructions; a facially neutral redaction is within Richardson v. Marsh", "Admissible only if the defendant testifies", "Barred because jurors never follow instructions"], correct: 1,
      explanation: "The Bruton line: facial inculpation (Bruton, Cruz) barred; neutral redaction + instruction (Richardson, Gray, Samia) allowed." },
    { id: "ex-12", tag: "Exceptions Only", stem: "New York's present-sense-impression doctrine differs from FRE 803(1) in exactly one structural way. It is:",
      options: ["New York requires the declarant to be excited", "New York requires INDEPENDENT CORROBORATION that the event occurred as described (People v. Brown), which the federal rule does not", "New York requires the declarant's death", "New York has no such exception at all"], correct: 1,
      explanation: "Brown adopted the exception WITH the corroboration condition; Nucci measures the fit. It is the single most-tested Evidence NY gap." }
  ];
  function bf3RenderExceptionsIntro() {
    return b3Head("DEEP STUDY · EXCEPTIONS", "Exception-Only Drills",
      "Twelve sets that test ONLY the exceptions, provisos, and carve-outs — where bar exams actually separate scores. The general rules are assumed; the traps are the point.") +
      '<div class="card" style="padding:16px;"><button class="btn btn-primary" onclick="bf3StartSet(\'Exception-Only Drills\',\'Exceptions Only\', window.__bf3ExceptionSet)">Start the 12 exception drills</button></div>';
  }
  window.__bf3ExceptionSet = B3_EXCEPTIONS;

  /* ==========================================================================
     45. Bluebook citation drills
     ========================================================================== */
  var B3_BLUEBOOK = [
    { id: "bb-1", tag: "Bluebook", stem: "Cite: Crawford v. Washington, volume 541 of the United States Reports, page 36, decided in 2004. Which citation is correct?",
      options: ["Crawford v. Washington, 541 U.S. 36 (2004)", "Crawford v. Washington, 541 US 36, 2004", "Washington, Crawford v., 541 U.S. Reports 36 (2004)", "Crawford v. Washington, 541 U.S. 36 (U.S. 2004)"], correct: 0,
      explanation: "Bluebook R10: case name (italicized or underlined in practice documents), volume, reporter abbreviation (U.S.), first page, and a parenthetical with court (omitted for the U.S. Supreme Court in U.S. Reports) and year. No comma after the reporter; the year sits in the parenthetical." },
    { id: "bb-2", tag: "Bluebook", stem: "Cite: Erie Railroad Co. v. Tompkins, volume 304, U.S. Reports, page 64, 1938. Pick the correct form.",
      options: ["Erie R.R. Co. v. Tompkins, 304 U.S. 64 (1938)", "Erie Railroad Company v. Tompkins, 304 U.S. 64 (1938)", "Erie Railroad Co. v. Tompkins, 304 U.S. 64, 1938", "Erie R.R. v. Tompkins, 304 United States 64 (38)"], correct: 0,
      explanation: "Table T6 abbreviates 'Railroad' as 'R.R.' and 'Company' as 'Co.' in case names. Keep BOTH parties' abbreviations — dropping 'Co.' (option 4) and spelling out (option 2) both fail T6." },
    { id: "bb-3", tag: "Bluebook", stem: "Cite a New York Court of Appeals case: People v. Molineux, volume 168 of the New York Reports, page 264, decided 1901.",
      options: ["People v. Molineux, 168 N.Y. 264 (1901)", "People v. Molineux, 168 N.Y.2d 264 (1901)", "People v. Molineux, 168 NY 264 (N.Y. 1901)", "People v. Molineux, 168 N.E. 264 (1901)"], correct: 0,
      explanation: "The official reporter for the Court of Appeals of that era is the New York Reports, abbreviated 'N.Y.' (T1). N.Y.2d is the modern second series of the unofficial New York Supplement — a different reporter. For the state's highest court, the parenthetical carries only the year." },
    { id: "bb-4", tag: "Bluebook", stem: "Cite: Daubert v. Merrell Dow Pharmaceuticals, Inc., volume 509, U.S. Reports, page 579, 1993 — with the 'Inc.' handled per T6.",
      options: ["Daubert v. Merrell Dow Pharmaceuticals, Inc., 509 U.S. 579 (1993)", "Daubert v. Merrell Dow Pharms., Inc., 509 U.S. 579 (1993)", "Daubert v. Merrell Dow Pharmaceuticals Inc., 509 U.S. 579 (1993)", "Daubert v. Merrell Dow Pharmaceuticals, Incorporated, 509 U.S. 579 (1993)"], correct: 0,
      explanation: "T6 does not abbreviate 'Pharmaceuticals' in case names (it is not on the abbreviation list), and 'Inc.' keeps its comma in the caption name. Inventing abbreviations (option 2) is the classic error — T6 is a closed list." },
    { id: "bb-5", tag: "Bluebook", stem: "Cite the Federal Rule of Evidence on hearsay exceptions for an unavailable declarant, in a brief's text sentence: 'The statement fits the former-testimony exception. ___'",
      options: ["Fed. R. Evid. 804(b)(1).", "FRE Rule 804(b)(1).", "Federal Rules of Evidence, Rule 804, section (b)(1).", "Fed. Rules Evid. § 804(b)(1)."], correct: 0,
      explanation: "Rules are cited as 'Fed. R. Evid.' plus the rule number with its subdivision parentheticals fused to it: 804(b)(1). Rules take rule numbers, not section symbols." },
    { id: "bb-6", tag: "Bluebook", stem: "Cite a Second Circuit case: United States v. Vayner, volume 769 of the Federal Reporter, Third Series, page 125, decided 2014.",
      options: ["United States v. Vayner, 769 F.3d 125 (2d Cir. 2014)", "United States v. Vayner, 769 F.3d 125 (2nd Cir. 2014)", "United States v. Vayner, 769 F.3d 125 (Second Circuit 2014)", "United States v. Vayner, 769 Fed. Rep. 125 (2d Cir. 2014)"], correct: 0,
      explanation: "T1: the Federal Reporter, Third Series, is 'F.3d'. The court parenthetical for a federal court of appeals is '2d Cir.' — numerals for the circuit, '2d' not '2nd' (option 2 fails on exactly that letter)." },
    { id: "bb-7", tag: "Bluebook", stem: "Which pincite (pinpoint page) form is correct for a proposition on page 594 of Williamson v. United States, which begins at 512 U.S. 594's volume start of 512 U.S. 594 — the case starts at page 594 of volume 512, and your proposition is on page 600?",
      options: ["Williamson v. United States, 512 U.S. 594, 600 (1994)", "Williamson v. United States, 512 U.S. 600 (1994)", "Williamson v. United States, 512 U.S. 594 at 600 (1994)", "Williamson v. United States, 512 U.S. 594-600 (1994)"], correct: 0,
      explanation: "A pincite follows the first page, separated by a comma: 594, 600. Dropping the first page (option 2) misidentifies the case's location; 'at' and ranges are not Bluebook pincite forms." },
    { id: "bb-8", tag: "Bluebook", stem: "Short-form cite: you cited 'Crawford v. Washington, 541 U.S. 36, 51 (2004)' two paragraphs ago, with no intervening citation to another case. The correct short form for page 54 is:",
      options: ["Crawford, 541 U.S. at 54.", "Crawford v. Washington, supra, at 54.", "541 U.S. at 54.", "Crawford, supra note 3, at 54."], correct: 0,
      explanation: "R10.9: the short form keeps a party name, the volume and reporter, and 'at' plus the new page. 'Supra' is for secondary sources, not cases; the bare reporter cite is ambiguous and non-compliant." },
    { id: "bb-9", tag: "Bluebook", stem: "Cite the New York Dead Man's Statute as codified: Civil Practice Law and Rules, section 4519.",
      options: ["N.Y. C.P.L.R. 4519 (McKinney 2024)", "CPLR § 4519 (NY)", "N.Y. Civil Practice Law § 4519", "N.Y. C.P.L.R. 4519 (2024) (McKinney)"], correct: 0,
      explanation: "T1's New York entry: 'N.Y. C.P.L.R.' with the publisher (McKinney) and year in the parenthetical for the codified compilation. Bare 'CPLR' alone is courtroom shorthand, not a Bluebook citation; the publisher belongs inside the same parenthetical, before the year." },
    { id: "bb-10", tag: "Bluebook", stem: "Cite a statute: the federal diversity statute, title 28 of the United States Code, section 1332(a)(1), current code.",
      options: ["28 U.S.C. § 1332(a)(1) (2018)", "28 USC Section 1332(a)(1)", "28 U.S.C. § 1332(a)(1) (2018).", "Title 28, United States Code, § 1332(a)(1) (2018)"], correct: 2,
      explanation: "R12: title number, 'U.S.C.', section symbol, section and subsection, then the code's year in parentheses — and as a citation sentence it ends with a period. Option 1 omits the terminal period of the citation sentence; options 2 and 4 spell out what the form abbreviates." }
  ];
  function bf3RenderBluebookIntro() {
    return b3Head("DEEP STUDY · CITATION", "Bluebook Citation Drills",
      "Ten pick-the-correct-citation drills built on the cases and rules in this course — T1 reporter abbreviations, T6 case-name abbreviations, pincites, short forms, and statutory form. (Citations in your own writing should be checked against the current Bluebook.)") +
      '<div class="card" style="padding:16px;"><button class="btn btn-primary" onclick="bf3StartSet(\'Bluebook Citation Drills\',\'Bluebook\', window.__bf3BluebookSet)">Start the 10 citation drills</button></div>';
  }
  window.__bf3BluebookSet = B3_BLUEBOOK;

  /* ==========================================================================
     46. Daily mixed review
     ========================================================================== */
  function bf3RenderMixed() {
    var today = new Date();
    var html = b3Head("DEEP STUDY · DAILY", "Daily Mixed Review",
      "Today's set (" + today.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }) + ") mixes old material with new — Evidence and Criminal Law hand-written banks, interleaved — so nothing fades while you move forward. The set is seeded by the date: the same ten all day, a new ten tomorrow.");
    html += '<div class="card" style="padding:16px;"><button class="btn btn-primary" onclick="bf3StartMixed()">Start today\'s mixed review (10)</button></div>';
    return html;
  }
  window.bf3StartMixed = function () {
    var pool = b3PoolFromBank("evidence", 10).concat(b3PoolFromBank("crim", 10));
    bf3StartSet("Daily Mixed Review", "Daily Mixed", b3Sample(pool, 10, b3DailySeed() * 31 + 7));
  };

  /* ==========================================================================
     47. Exam-day checklist — July 2028
     ========================================================================== */
  var B3_EXAMDAY = [
    { group: "The night before", items: ["Admission ticket / exam credentials and government photo ID in the bag, by the door", "Two clocks checked: the exam centre's rules on watches (assume no smartwatch — bring an analog if permitted)", "Route planned to the test centre with a buffer hour; transit backup identified", "Bag packed to the centre's published list only — no notes beyond what the rules allow", "Sleep protected: screens off by 22:00; the exam is a two-day performance, not a cram"] },
    { group: "Bring (per the published NY/NextGen rules — verify against the current admission bulletin)", items: ["Government-issued photo ID (name exactly matching the admission records)", "Admission ticket / seating confirmation", "Approved pencils/pens and highlighters only as the current rules allow", "Earplugs only if the current rules expressly permit them", "Clear-bag compliance for any personal items, if required", "Lunch plan that needs no refrigeration and no decisions"] },
    { group: "Timing plan — each exam day", items: ["Arrive 45 minutes before the first session; security and seating eat the buffer", "Know your session map cold: which blocks, how long, where the breaks fall — from the official NextGen schedule for July 2028", "Per-question pace: roughly 2 minutes — flag and move at 2:30, never donate 6 minutes to one question", "Breaks are for water, air, and resetting — no post-mortems on the last block", "Last 10 minutes of every block reserved for flagged questions, in flag order"] },
    { group: "If something goes wrong", items: ["Computer problem: raise a hand immediately and note the time — do not wait", "Illness or emergency: tell a proctor BEFORE leaving the room; unreported exits are treated as finished", "A brutal block is information about the block, not about you — the next block is a new exam", "After day one: no answer-checking with other candidates; eat, walk, sleep"] }
  ];
  function bf3RenderExamday() {
    var state = b3Get("bf3-examday", {});
    var html = b3Head("DEEP STUDY · EXAM DAY", "Exam-Day Checklist — July 2028",
      "Logistics decided in advance are brainpower saved for the questions. Tick items off as you lock them in; the checklist deliberately repeats one instruction: verify every item against the CURRENT official admission bulletin before the exam — rules change.");
    B3_EXAMDAY.forEach(function (g, gi) {
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div class="serif-h3">' + b3Esc(g.group) + "</div>";
      g.items.forEach(function (item, ii) {
        var key = gi + "-" + ii, on = !!state[key];
        html += '<div style="display:flex; gap:8px; align-items:flex-start; margin-top:8px;"><button class="btn btn-sm' + (on ? " btn-primary" : "") + '" onclick="bf3ExamToggle(\'' + key + '\')">' + (on ? "✓" : "○") + '</button><span style="font-size:13.5px; line-height:1.6;' + (on ? " color:var(--text-muted);" : "") + '">' + b3Esc(item) + "</span></div>";
      });
      html += "</div>";
    });
    return html;
  }
  window.bf3ExamToggle = function (key) {
    var state = b3Get("bf3-examday", {});
    state[key] = !state[key]; if (!state[key]) delete state[key];
    b3Set("bf3-examday", state);
    var main = b3Main(); if (main) main.innerHTML = bf3RenderExamday();
  };

  /* ==========================================================================
     48. Wrong-answer journal
     ========================================================================== */
  function bf3RenderJournal() {
    var journal = b3Get("bf3-journal", {});
    var ids = Object.keys(journal).sort(function (a, b) { return (journal[b].ts || 0) - (journal[a].ts || 0); });
    var html = b3Head("DEEP STUDY · JOURNAL", "Wrong-Answer Journal",
      "Every miss from a Deep Study drill lands here automatically, with the correct answer and the explanation. The learning happens in the last step: rewrite each miss in YOUR OWN WORDS — why you chose wrong, and the cue that will catch it next time.");
    if (!ids.length) {
      html += '<div class="card" style="padding:16px;"><p style="font-size:14px; line-height:1.65;">No misses recorded yet. Answer questions in the Hearsay Trainer, Exception-Only Drills, Bluebook Drills, or a review set — anything you miss is filed here for you.</p></div>';
      return html;
    }
    ids.forEach(function (id) {
      var j = journal[id];
      html += '<div class="card" style="padding:16px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;"><span class="pill-badge burgundy">' + b3Esc(j.tag || "Drill") + '</span><span style="font-size:12px; color:var(--text-muted);">' + (j.ts ? new Date(j.ts).toLocaleDateString() : "") + '</span></div>' +
        '<p style="font-size:14px; line-height:1.65; margin-top:8px;">' + b3Esc(j.stem) + "</p>" +
        '<p style="font-size:13px; line-height:1.6; margin-top:6px;"><strong>Correct answer:</strong> ' + b3Esc(j.correctText) + "</p>" +
        '<p style="font-size:13px; line-height:1.6; color:var(--text-secondary);">' + b3Esc(j.explanation) + "</p>" +
        '<div style="font-size:12.5px; color:var(--text-muted); margin-top:10px;">In your own words — why did you miss it, and what cue catches it next time?</div>' +
        '<textarea id="bf3-journal-' + b3Esc(id) + '" rows="3" style="width:100%; margin-top:6px; padding:9px; border:1px solid var(--border); border-radius:8px; background:var(--bg-soft); color:var(--text-primary); font-size:13.5px; line-height:1.55;">' + b3Esc(j.note || "") + "</textarea>" +
        '<div style="margin-top:8px;"><button class="btn btn-sm btn-primary" onclick="bf3JournalSave(\'' + b3Esc(id) + '\')">Save my note</button> <span id="bf3-journal-saved-' + b3Esc(id) + '" style="font-size:12px; color:var(--text-muted);"></span></div></div>';
    });
    return html;
  }
  window.bf3JournalSave = function (id) {
    var journal = b3Get("bf3-journal", {});
    var el = document.getElementById("bf3-journal-" + id);
    if (journal[id] && el) { journal[id].note = el.value; b3Set("bf3-journal", journal); }
    var saved = document.getElementById("bf3-journal-saved-" + id);
    if (saved) saved.textContent = "Saved in this browser.";
  };

  /* ==========================================================================
     49. Lecture transcripts — full searchable text of the created lectures
     ========================================================================== */
  function bf3TranscriptCorpus() {
    var out = [];
    SUBJECTS_DATA.forEach(function (subj) {
      subj.chapters.forEach(function (c) {
        if (c.lectureScript) out.push({ subject: subj.name, num: c.num, title: c.title, text: c.lectureScript });
      });
    });
    return out;
  }
  function bf3RenderTranscripts() {
    var corpus = bf3TranscriptCorpus();
    var html = b3Head("DEEP STUDY · TRANSCRIPTS", "Lecture Transcripts",
      "The full text of every complete lecture created for BarForge (" + corpus.length + " lectures) — searchable. These are the exact narration scripts of the in-app lecture videos. The @OwlOrder channel lectures are watched on the Lectures tab; their text is not reproduced here.");
    html += '<input class="search-input" style="width:100%; margin-bottom:12px;" placeholder="Search all lecture transcripts… (e.g. dying declaration, Sandoval, warehouse)" oninput="bf3TranscriptFilter(this.value)" />';
    html += '<div id="bf3-transcript-list">' + corpus.map(function (t, i) {
      return '<div class="card bf3-tr" style="padding:14px; margin-bottom:10px;" data-text="' + b3Esc((t.subject + " " + t.title + " " + t.text).toLowerCase()) + '"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;"><strong style="font-size:14.5px;">' + b3Esc(t.subject) + " · Ch. " + t.num + " — " + b3Esc(t.title) + '</strong><button class="btn btn-sm" onclick="bf3TranscriptToggle(' + i + ')">Read transcript</button></div>' +
        '<div id="bf3-tr-body-' + i + '" style="display:none; margin-top:10px; font-size:13.5px; line-height:1.75; white-space:pre-wrap;">' + b3Esc(t.text) + "</div></div>";
    }).join("") + "</div>";
    return html;
  }
  window.bf3TranscriptToggle = function (i) {
    var el = document.getElementById("bf3-tr-body-" + i);
    if (el) el.style.display = el.style.display === "none" ? "" : "none";
  };
  window.bf3TranscriptFilter = function (v) {
    v = (v || "").toLowerCase();
    document.querySelectorAll(".bf3-tr").forEach(function (el) {
      el.style.display = el.getAttribute("data-text").indexOf(v) !== -1 ? "" : "none";
    });
  };

  /* ==========================================================================
     50. Study calendar
     ========================================================================== */
  var B3_CAL_OFFSET = 0;
  function bf3RenderCalendar() {
    var studied = {};
    b3Log().forEach(function (e) { if (e.day) studied[e.day] = (studied[e.day] || 0) + 1; });
    var base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + B3_CAL_OFFSET);
    var year = base.getFullYear(), month = base.getMonth();
    var firstDow = new Date(year, month, 1).getDay();
    var daysInMonth = new Date(year, month + 1, 0).getDate();
    var monthName = base.toLocaleDateString(undefined, { month: "long", year: "numeric" });
    var html = b3Head("DEEP STUDY · CALENDAR", "Study Calendar",
      "Every day you study in BarForge's Deep Study layers marks itself here — drills answered, lectures ticked, essays graded. Consistency you can see is consistency you keep.");
    html += '<div class="card" style="padding:16px;"><div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;"><button class="btn btn-sm" onclick="bf3CalMove(-1)">← Prev</button><strong class="serif-h3">' + monthName + '</strong><button class="btn btn-sm" onclick="bf3CalMove(1)">Next →</button></div>';
    html += '<div style="display:grid; grid-template-columns:repeat(7,1fr); gap:5px; font-size:11.5px; color:var(--text-muted); text-align:center;">' + ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(function (d) { return "<div>" + d + "</div>"; }).join("") + "</div>";
    html += '<div style="display:grid; grid-template-columns:repeat(7,1fr); gap:5px; margin-top:5px;">';
    for (var b = 0; b < firstDow; b++) html += "<div></div>";
    var todayKey = b3DayKey(Date.now());
    for (var d = 1; d <= daysInMonth; d++) {
      var key = year + "-" + (month + 1) + "-" + d;
      var n = studied[key] || 0;
      var isToday = key === todayKey;
      html += '<div style="text-align:center; padding:8px 2px; border-radius:8px; border:1px solid ' + (isToday ? "var(--gold,#b08d3c)" : "var(--border)") + "; background:" + (n ? "rgba(46,125,50,.18)" : "var(--bg-soft)") + ';"><div style="font-size:13.5px; font-weight:' + (isToday ? "700" : "400") + ';">' + d + "</div>" + (n ? '<div style="font-size:10.5px; color:var(--text-muted);">' + n + " studied</div>" : "") + "</div>";
    }
    html += "</div>";
    var totalDays = Object.keys(studied).length;
    html += '<p style="font-size:13px; color:var(--text-secondary); margin-top:12px;">Total study days recorded on this device: <strong>' + totalDays + "</strong>. The calendar reads the same activity log as the Weekly Review and the Question Lab — answer a drill and today lights up.</p></div>";
    return html;
  }
  window.bf3CalMove = function (delta) {
    B3_CAL_OFFSET += delta;
    var main = b3Main(); if (main) main.innerHTML = bf3RenderCalendar();
  };

  /* ==========================================================================
     Navigation + render integration (wraps renderAll after features2).
     ========================================================================== */
  var BF3_VIEWS = { irac: 1, compare: 1, flowcharts: 1, hearsay: 1, mnemonics: 1, weekly: 1, qlab: 1, checklists: 1, recaps: 1, diagrams: 1, predictor: 1, exceptions: 1, bluebook: 1, mixed: 1, examday: 1, journal: 1, transcripts: 1, calendar: 1 };
  window.bfGo3 = function (view) {
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  function bf3RenderView(view) {
    if (view === "irac") return bf3RenderIrac();
    if (view === "compare") return bf3RenderCompare();
    if (view === "flowcharts") return bf3RenderFlows();
    if (view === "hearsay") return bf3RenderHearsayIntro();
    if (view === "mnemonics") return bf3RenderMnemonics();
    if (view === "weekly") return bf3RenderWeekly();
    if (view === "qlab") return bf3RenderQlab();
    if (view === "checklists") return bf3RenderChecklists();
    if (view === "recaps") return bf3RenderRecaps();
    if (view === "diagrams") return bf3RenderDiagrams();
    if (view === "predictor") return bf3RenderPredictor();
    if (view === "exceptions") return bf3RenderExceptionsIntro();
    if (view === "bluebook") return bf3RenderBluebookIntro();
    if (view === "mixed") return bf3RenderMixed();
    if (view === "examday") return bf3RenderExamday();
    if (view === "journal") return bf3RenderJournal();
    if (view === "transcripts") return bf3RenderTranscripts();
    if (view === "calendar") return bf3RenderCalendar();
    return "";
  }
  function bf3UpdateNav() {
    Object.keys(BF3_VIEWS).forEach(function (v) {
      var el = document.getElementById("desk3-" + v);
      if (el) el.classList.toggle("active", STATE.deskView === v);
    });
  }
  var __b3OrigRenderAll = renderAll;
  renderAll = function () {
    __b3OrigRenderAll();
    if (BF3_VIEWS[STATE.deskView]) {
      var main = b3Main();
      if (main) main.innerHTML = bf3RenderView(STATE.deskView);
    }
    bf3UpdateNav();
  };
})();
