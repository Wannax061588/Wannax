// ============================================================
// BARFORGE — THE FIVE IMPROVEMENTS (features25.js)
// One purely additive layer (bfGo25 views) implementing Giorgi's
// "implement this 5" order of 2026-11-22. Nothing existing is
// changed or removed; design and colors are untouched — the only
// layout change is the regroup the user ordered (item 4).
//
// WHAT THIS LAYER DOES, item by item:
// 1. MORE HAND-WRITTEN QUESTIONS — 60 new chapter-bank questions,
//    each individually hand-written for this build (unique fact
//    pattern, six unique options, a unique explanation that says
//    why the right answer is right and why every other option
//    fails — never template-swapped). They are PUSHED INTO the
//    real chapter banks (window.EVID_Q …) at load, so every
//    existing tool — chapter tests, QBank, drills, hooks — sees
//    them. Bank: 1,774 → 1,834. Plus 3 new hand-written
//    Integrated Question Sets pushed into window.SIM_IQS
//    (25 → 28). The road to 100 per lecture (6,900) and 1,000
//    sets stays open as honestly labeled queues with live counts
//    in the q25 / sim25 views — this pass does not pretend to
//    finish either program.
// 2. MEMORY HOOKS — 12 new hand-written question hooks in the
//    real Memory Book systems (Substitute Word, the Link, the
//    correct letter pictured by its Alphabet Word), keyed to
//    real bank questions and resolved against the live bank at
//    render time, exactly like the features21 hooks: 36 → 48.
//    Plus 10 new hand-written doctrine step-maps: 43 → 53 of 80.
//    The rest stays an open queue with live counts (hooks25).
// 3. VIDEO TRANSCRIPT CHECK — attempted again on 2026-11-22.
//    YouTube watch pages load and list an auto-generated English
//    caption track, but the caption-content endpoint returns
//    HTTP 200 with ZERO bytes on every sampled video (Evidence
//    Lectures 1 and 2 sampled) — the same bot-mitigation wall as
//    before. Per the standing order: stopped, no alternate
//    endpoints, no workarounds. Every match keeps its
//    "unverified by transcript" label. Full honest report in the
//    verify25 view.
// 4. REGROUP BY TASK — the More panel is reorganized under five
//    task sections (Study · Test · Review · Plan · Reference),
//    keeping every original group label as a sub-label so the
//    sixth-500 simple/advanced nav modes keep working; a search
//    box at the top of the panel filters every feature; the
//    index25 view is a find-anything A–Z index generated from
//    the panel itself. AND, per Giorgi's 2026-11-22 correction,
//    the five task buttons also sit on the Subjects screen,
//    inside every subject card next to Lectures / Resources /
//    Cases / Tests / Flashcards — each one scoped to that
//    subject and opening the subject-scoped hub (hub25).
// 5. SPEED — measured before this build: 106 referenced local
//    files, 16,371,099 bytes of JS + 169,951 of CSS + 83,456 of
//    HTML = 16,624,506 bytes, with every script parser-blocking.
//    Trims shipped: every script now loads with `defer` (order
//    preserved, parsing never blocks) and the three Google Fonts
//    requests are combined into one. The speed25 view reports
//    the before numbers, the trims, and YOUR device's real load
//    timing from the browser's own timing API — no invented
//    benchmarks.
// HONEST LIMITS: no server, no sync, no live students — nothing
// in this layer fakes any of that. Counts are computed live from
// the app's real data wherever the view shows a total.
// ============================================================
(function () {
  "use strict";
  function G(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function S(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;"); }
  function main() { return document.getElementById("main-center-container"); }
  function head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">' + esc(t) + '</div>' + (sub ? '<div style="opacity:.78;font-size:13px;margin-top:3px;line-height:1.55;">' + sub + '</div>' : '') + '</div>'; }
  function card(inner) { return '<div class="bf25-card">' + inner + '</div>'; }
  function btn(label, fn, extra) { return '<button onclick="' + fn + '" class="bf25-btn"' + (extra ? ' style="' + extra + '"' : '') + '>' + esc(label) + '</button>'; }
  function note(t) { return '<div style="font-size:13.5px;line-height:1.65;opacity:.85;">' + t + '</div>'; }
  function toast(msg) { if (window.b12Toast) { window.b12Toast(msg); return; } var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:100060;font-size:14px;max-width:92vw;text-align:center;"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function shuffle(a) { var x = a.slice(); for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = x[i]; x[i] = x[j]; x[j] = t; } return x; }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function bar(a, b) { return '<div class="bf25-bar"><div style="width:' + pct(a, b) + '%"></div></div>'; }
  function firstSentences(t, n) { var parts = String(t || "").split(/(?<=[.!?])\s+/); return parts.slice(0, n).join(" "); }

  /* ---------------- real app data (same loaders as the other layers) ---------------- */
  var SUBJ_IDS = ["civpro", "contracts", "torts", "crim", "evidence", "conlaw", "busassoc", "property", "family"];
  var SUBJ_SHORT = { civpro: "CivPro", contracts: "Contracts", torts: "Torts", crim: "Crim Law & Pro", evidence: "Evidence", conlaw: "Con Law", busassoc: "Business Assoc.", property: "Real Property", family: "Family Law" };
  var CHQ = { civpro: "CIVPRO_Q", contracts: "CONTRACTS_Q", torts: "TORTS_Q", crim: "CRIM_Q", evidence: "EVID_Q", conlaw: "CONLAW_Q", property: "PROP_Q", family: "FAM_Q", busassoc: "BUSASSOC_Q" };
  function subjData() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }
  function subjName(id) { var s = subjData().filter(function (x) { return x.id === id; })[0]; return s ? s.name : (SUBJ_SHORT[id] || id); }
  function subjectOf(id) { return subjData().filter(function (x) { return x.id === id; })[0] || null; }
  function chaptersOf(sid) { var s = subjectOf(sid); return s ? (s.chapters || []) : []; }
  function chQuestions(sid) {
    var bank = null; try { bank = window[CHQ[sid]] || null; } catch (e) {}
    if (!bank) return [];
    var titles = {}; chaptersOf(sid).forEach(function (c) { titles[c.num] = c.title; });
    var out = [];
    Object.keys(bank).forEach(function (n) { (bank[n] || []).forEach(function (q, qi) { out.push({ sid: sid, sname: subjName(sid), chNum: Number(n), chTitle: titles[n] || ("Chapter " + n), stem: q[0], options: q[1], correct: q[2], expl: q[3] || "", qkey: sid + ":" + n + ":" + qi }); }); });
    return out;
  }
  function allChQuestions() { var out = []; SUBJ_IDS.forEach(function (id) { out = out.concat(chQuestions(id)); }); return out; }
  function questionByKey(key) { if (!key) return null; var p = key.split(":"); if (p.length < 3) return null; return chQuestions(p[0]).filter(function (q) { return q.qkey === key; })[0] || null; }
  function briefs() { try { return window.CASE_BRIEFS || []; } catch (e) { return []; } }
  function briefsFor(sid) {
    var nm = subjName(sid).toLowerCase();
    return briefs().filter(function (b) { var s = String(b.subject || "").toLowerCase(); return s === sid || s === nm || nm.indexOf(s) === 0 || s.indexOf(nm) === 0; });
  }
  function doctrines() { try { return LECTURE_DOCTRINES || []; } catch (e) { return []; } }
  function missed() { return G("barforge-missed-v1", []); }
  function statsObj() { return G("barforge-qstats-v1", {}); }
  function logStats(item, wrong) {
    try {
      var stats = statsObj(); var key = item.sid + ":" + (item.chNum || 0) + ":" + (item.chTitle || "");
      var st = stats[key] || { sid: item.sid, sname: item.sname, chNum: item.chNum || 0, chIdx: 0, label: item.chTitle || "", attempts: 0, wrong: 0, last: 0 };
      st.attempts += 1; if (wrong) st.wrong += 1; st.last = Date.now(); stats[key] = st; S("barforge-qstats-v1", stats);
      if (wrong) {
        var ms = missed().filter(function (m) { return m.qid !== item.qkey; });
        ms.unshift({ uid: (item.qkey || item.stem.slice(0, 24)) + "|" + Date.now(), qid: item.qkey || "", sid: item.sid, sname: item.sname, chNum: item.chNum || 0, chTitle: item.chTitle || "", label: item.chTitle || "", stem: item.stem, options: item.options.slice(), correct: [item.correct], picked: [S25.quiz ? S25.quiz.picked : 0], explanation: item.expl, rule: "", ts: Date.now() });
        S("barforge-missed-v1", ms.slice(0, 400));
      }
    } catch (e) {}
  }

  var S25 = { view: null, sid: "civpro", task: "study", quiz: null, hookShow: {}, mapShow: {}, idxQ: "", simShow: {} };

  /* ==========================================================================
     ITEM 1a — 60 NEW HAND-WRITTEN CHAPTER-BANK QUESTIONS.
     Format identical to the existing banks: [stem, [6 options], correctIdx,
     explanation]. Every one was written for this build from the chapter's
     doctrine; no fact pattern, option set, or explanation repeats an existing
     question or another new one. They are appended to the END of each chapter
     pool, so every existing question keeps its index (and its memory hook).
     ========================================================================== */
  var NEWQ25 = {
    evidence: {
      6: [
        ["In a federal products-liability trial, the plaintiff demands two documents in discovery: (1) outside counsel's memorandum of a witness interview, with counsel's handwritten margin notes rating the witness's credibility; and (2) an insurer's routine accident report, prepared by a claims adjuster in the ordinary course two days after the accident — before any suit — and later forwarded to counsel. Under Rule 26(b)(3), the court should:",
         ["Protect both: anything that ends up in counsel's file becomes work product",
          "Protect the interview memorandum's margin notes as opinion work product (near-absolute protection for mental impressions), but order production of the adjuster's report, because a document prepared in the ordinary course of business is not work product merely because it was later sent to counsel",
          "Order production of both on a bare showing of relevance",
          "Protect the adjuster's report but order the interview memorandum produced, because witness statements are always discoverable",
          "Protect both, because the substantial-need exception can never apply to either category",
          "Order both produced, because work product protection ends when litigation actually begins"],
         1,
         "Correct: B. Rule 26(b)(3) protects documents prepared in anticipation of litigation; opinion work product — counsel's mental impressions, like the credibility notes — receives almost absolute protection (Hickman v. Taylor). A routine business record does not become work product by being mailed to a lawyer: the adjuster's report would have been created in the same form regardless of litigation. A overreads the doctrine into a filing-cabinet rule. C ignores that ordinary work product still needs substantial need plus inability to obtain the equivalent, and opinion work product needs far more. D reverses the categories. E misstates the exception, which exists but is demanding. F inverts the timing — anticipation of litigation is exactly when the protection attaches."],
        ["A corporation voluntarily produces a privileged internal-investigation report to the SEC under a written confidentiality agreement, hoping to earn cooperation credit while keeping the report from private plaintiffs. In a later securities class action, the plaintiffs demand the report. Under Rule 502 and the majority federal approach, the report is:",
         ["Still privileged: the confidentiality agreement preserves the privilege against everyone",
          "Waived as to the plaintiffs: most circuits reject selective waiver, so voluntary disclosure to the agency surrenders the privilege as to the report for other litigants too, whatever the agreement says",
          "Waived only if the SEC itself later publishes the report",
          "Privileged, because disclosures to the government are never waivers",
          "Waived as to every privileged document the corporation holds, on any subject",
          "Discoverable only if the plaintiffs show the report is the sole source of the facts"],
         1,
         "Correct: B. The majority of circuits reject selective (limited) waiver: a holder who voluntarily hands privileged material to a government agency for its own advantage cannot keep the privilege against the rest of the world; the confidentiality agreement binds the agency, not the doctrine. A treats a private contract as overriding waiver law. C adds a publication condition that does not exist — the waiver occurred at production. D reverses the rule. E overstates the scope: Rule 502(a) extends subject-matter waiver only where fairness requires, not to every privileged document on any topic. F imports a substantial-need test that belongs to work product, not to waiver of attorney-client privilege."]
      ],
      7: [
        ["At a federal robbery trial, the government authenticates a screenshot of text messages from the defendant's phone number — 'drop the bag at the pier at 9, same as last time' — through a detective who testifies the number was the defendant's, that an earlier message in the same thread arranged a meeting the defendant attended, and that the defendant replied to a message using a nickname only his crew used. The defense objects that anyone could have typed the messages. Under Rule 901, the screenshot is:",
         ["Inadmissible: text messages can be authenticated only by the author's admission",
          "Properly authenticated if the judge finds the evidence sufficient to support a jury finding of authorship: distinctive characteristics under Rule 901(b)(4) — the number, the thread's continuity, references to events the defendant participated in, and the nickname reply — can carry that burden, with ultimate authorship for the jury",
          "Inadmissible unless the phone itself is produced in court",
          "Admissible only with expert testimony matching the defendant's typing patterns",
          "Inadmissible, because screenshots are duplicates and the best evidence rule bars them",
          "Properly authenticated only if the carrier certifies every message in the thread"],
         1,
         "Correct: B. Authentication is a conditional-relevance screen (Rule 104(b)/901(a)): the proponent needs evidence sufficient to support a reasonable jury finding of genuineness, and Rule 901(b)(4) expressly allows distinctive characteristics — contents, internal patterns, and context — to do the work. A invents an admission-only rule. C confuses authentication with the original-writing rule; the screenshot's status as a duplicate is a separate Article X question, and electronically stored information printed out is treated as an original under Rule 1001(d). D invents an expert requirement (compare 901(b)(3), an option, not a mandate). E misapplies the best evidence rule, which governs proving contents, not authorship. F describes one sufficient route (certification), not the only one."],
        ["A plaintiff suing on a written guaranty offers a photocopy of the signed guaranty. The defendant testifies the original he signed had a handwritten cap on liability that does not appear on the photocopy, and a forensic examiner confirms the photocopy's signature block area shows signs of digital alteration. Under Rules 1002–1004, the photocopy should be:",
         ["Admitted, because duplicates are always as good as originals",
          "Excluded as a duplicate if the court finds a genuine question about the original's authenticity or that admitting the duplicate would be unfair under Rule 1003 — the alteration evidence raises exactly that question, so the plaintiff must produce the original or account for its absence under Rule 1004",
          "Admitted, because the defendant's testimony about the original is itself inadmissible hearsay",
          "Excluded, because photocopies are never admissible for any purpose",
          "Admitted with a jury instruction that copies are presumed accurate",
          "Excluded only if the defendant proves the alteration beyond a reasonable doubt"],
         1,
         "Correct: B. Rule 1003 admits duplicates to the same extent as originals UNLESS a genuine question is raised about the original's authenticity or admission would be unfair — sworn testimony plus forensic evidence of alteration is the paradigm trigger. A states the rule without its exception. C is wrong twice: the defendant may testify to what he signed, and the best evidence rule is not a hearsay rule. D invents a categorical ban that Rule 1003 rejects. E invents a presumption; the judge decides the 1003 question under Rule 104(a). F imports a criminal burden into a preliminary admissibility ruling decided by a preponderance."]
      ],
      9: [
        ["In a federal murder trial, the judge instructs the jury: 'The law presumes that a person intends the ordinary consequences of his voluntary acts, and you must apply that presumption unless the defendant proves he did not intend the killing.' The defendant is convicted. On appeal, the instruction is:",
         ["Proper, because intent may always be presumed from conduct",
          "Unconstitutional: a mandatory presumption on the element of intent, stated so a reasonable juror could read it as conclusive or as shifting the burden of persuasion to the defendant, violates due process under Sandstrom and Francis v. Franklin — the prosecution must prove intent beyond a reasonable doubt",
          "Proper, because presumptions in criminal cases are governed by Rule 301",
          "Unconstitutional only if the defendant objected twice at trial",
          "Proper, because the instruction merely described a permissive inference",
          "Unconstitutional, because juries may never be told they can infer intent from conduct"],
         1,
         "Correct: B. Sandstrom v. Montana and Francis v. Franklin condemn instructions a reasonable juror could understand as creating a mandatory presumption — conclusive or burden-shifting — on an element the prosecution must prove beyond a reasonable doubt (In re Winship). A ignores the mandatory wording. C misplaces the doctrine: Rule 301 governs civil presumptions; criminal presumptions are constitutional law (and Rule 303 was never enacted). D invents a double-objection rule. E misreads the instruction: 'must apply unless the defendant proves' is mandatory on its face. F overcorrects — a properly framed permissive inference ('you may, but need not, infer') is constitutional (County Court of Ulster County v. Allen)."],
        ["A plaintiff mails a properly stamped and addressed bill to the defendant's correct address; the defendant denies receiving it. The jurisdiction follows the federal approach of Rule 301 for the presumption of receipt after proper mailing. At trial:",
         ["The presumption shifts the burden of persuasion: the defendant must prove non-receipt by a preponderance",
          "The presumption shifts only the burden of production (the 'bursting bubble' approach): once the defendant introduces evidence of non-receipt, the presumption disappears, though the jury may still infer receipt from the mailing itself, and the plaintiff keeps the burden of persuasion throughout",
          "The presumption is conclusive once mailing is proved",
          "The defendant's bare denial is legally insufficient to rebut the presumption as a matter of law",
          "The presumption cannot be used because mailing must be proved by a postal employee",
          "The presumption converts receipt into an element the defendant must disprove beyond a reasonable doubt"],
         1,
         "Correct: B. Rule 301 adopts the Thayer 'bursting bubble' theory for federal civil presumptions (unless a statute provides otherwise): the presumption imposes only the burden of producing evidence; when the opponent produces rebutting evidence, the presumption drops out, the underlying inference may still be argued, and the burden of persuasion never moves. A states the Morgan theory, which Congress rejected in Rule 301. C confuses a rebuttable presumption with a rule of substantive law. D is wrong: sworn denial is evidence sufficient to burst the bubble (the jury then weighs credibility). E invents a witness requirement. F imports a criminal burden into a civil device."]
      ],
      10: [
        ["A patient spends two years in weekly therapy with a licensed clinical social worker, discussing childhood trauma. Years later she is charged with assault, and the prosecution subpoenas the social worker's session notes to impeach her testimony with an angry remark she made in therapy. She invokes privilege. Under Jaffee v. Redmond, the federal psychotherapist-patient privilege:",
         ["Does not exist in federal court; therapy records are ordinary evidence",
          "Applies: Jaffee recognized a federal privilege covering confidential communications to licensed psychotherapists, including licensed social workers, and rejected case-by-case balancing — the privilege is not outweighed by the evidence's probative value",
          "Applies, but yields whenever the judge finds the evidence important enough",
          "Applies only to psychiatrists and psychologists, not social workers",
          "Does not apply, because the patient later became a criminal defendant",
          "Applies only in civil cases"],
         1,
         "Correct: B. Jaffee v. Redmond held that Rule 501's common-law development recognizes a psychotherapist-patient privilege extending to licensed social workers, and expressly refused a balancing test because a privilege that yields when evidence seems important is no privilege at all. A denies the holding. C reinstates the rejected balancing. D narrows Jaffee's facts (the therapist there was a licensed social worker). E and F invent procedural-posture exceptions the opinion does not contain; the recognized limits are things like a patient's own reliance on the communications or court-ordered examinations, not later criminal charges."],
        ["A woman sues her employer in federal court claiming severe emotional-distress damages from a supervisor's harassment, alleging she developed depression requiring ongoing psychiatric care, and she designates her treating psychiatrist as a damages witness. The employer subpoenas her complete psychiatric records, including years of treatment before the job. The best ruling is:",
         ["All records are privileged; emotional-distress claims never affect the privilege",
          "By placing her mental condition directly in issue and relying on her psychiatrist to prove damages, the plaintiff has waived the privilege as to treatment records relevant to that condition — but the waiver is scoped to the condition and period she put in controversy, not an automatic lifetime disclosure of unrelated therapy",
          "All records, including unrelated decades-old therapy, must be produced the moment any distress is alleged",
          "The records are discoverable only if the employer proves the plaintiff is lying",
          "The privilege belongs to the employer once suit is filed",
          "Psychiatric records are never discoverable in federal court under any circumstances"],
         1,
         "Correct: B. The patient-litigant (at-issue) waiver: a plaintiff who affirmatively uses her mental condition as an element of damages cannot simultaneously shield the records that prove or disprove that condition — but courts scope the waiver to communications relevant to the condition placed in issue, and garden-variety distress allegations may not waive anything. A ignores the waiver doctrine entirely. C describes the overbroad version courts reject; relevance and proportionality still limit the production. D invents a fraud prerequisite. E misallocates the privilege, which belongs to the patient. F repeats A's error in absolute form."]
      ],
      12: [
        ["A plaintiff offers a printout of a delivery platform's server logs showing the time a package was scanned at a warehouse. The logs were generated automatically by the platform's scanning system; no human typed the entries. The plaintiff authenticates them with a certification from the platform's records custodian describing the system, and the defendant offers no evidence the logs are untrustworthy. Under Rules 902(13)–(14) and 803(6), the logs are:",
         ["Inadmissible: machine-generated data can never be self-authenticating",
          "Self-authenticating under Rule 902(13) (records generated by an electronic process or system, certified by a qualified person) — and the hearsay objection fails as well, because purely machine-generated entries are not a person's 'statement' at all; any human-entered portions would need the business-records foundation of 803(6)",
          "Admissible only through live testimony of the programmer who built the system",
          "Inadmissible hearsay, because all computer output is hearsay",
          "Self-authenticating only if the defendant stipulates",
          "Admissible solely under the residual exception, Rule 807"],
         1,
         "Correct: B. The 2017 amendments added Rules 902(13) and (14) precisely so certified machine-generated records and forensic copies need no live authenticating witness, subject to the same notice-and-challenge procedure as 902(11) certifications. Machine output also is not hearsay: Rule 801(a) defines a statement as a PERSON's assertion. A and D state the pre-amendment intuition the rules displaced. C overstates the foundation — a qualified person's certification suffices. E ignores that self-authentication is a rule-based route, not a stipulation. F reaches for the residual exception when two specific rules already govern."],
        ["In a federal civil fraud trial, the plaintiff offers an SEC investigative report containing the agency staff's factual findings that the defendant falsified revenue figures. In a separate federal criminal trial of the same defendant, the government offers a state trooper's incident report describing what the trooper observed at the defendant's warehouse. Under Rule 803(8):",
         ["Both are inadmissible: public reports are never hearsay exceptions",
          "The SEC findings are admissible in the civil case under 803(8)(A)(iii) (factual findings from a legally authorized investigation, absent untrustworthiness), while the trooper's observations offered against the criminal defendant are excluded by 803(8)(A)(ii)'s bar on law-enforcement observations in criminal cases",
          "Both are admissible, because 803(8) has no criminal-case limits",
          "The SEC report is inadmissible because agency findings are opinions, and opinions are never within 803(8)",
          "The trooper's report is admissible against the defendant because police reports are always business records too",
          "Neither can be admitted without calling every author as a witness"],
         1,
         "Correct: B. Rule 803(8)(A)(iii) admits factual findings of authorized investigations in civil cases (Beech Aircraft v. Rainey — findings may include opinions and conclusions, subject to trustworthiness), while (A)(ii) expressly withholds matters observed by law-enforcement personnel when offered against a defendant in a criminal case. A denies the exception. C misses the criminal-case carve-outs, which are the most-tested part of the rule. D contradicts Rainey. E tries to route around (A)(ii) through 803(6); courts apply the specific law-enforcement exclusion rather than let the general business-records door swallow it. F confuses hearsay exceptions with a confrontation requirement that, for non-testimonial records in a civil case, does not apply."]
      ],
      15: [
        ["In a federal toxic-tort case, the plaintiff's causation expert is a mechanical engineer with thirty years of experience inspecting failed industrial valves; he has no laboratory studies and relies on his inspection of the failed valve, industry manuals, and his experience with identical failures. The defendant moves to exclude his testimony as 'not scientific.' Under Daubert and Kumho Tire, the court should:",
         ["Admit the testimony without gatekeeping, because Daubert applies only to scientific experts",
          "Apply the Rule 702 gatekeeping function to this experience-based technical testimony as well: Kumho Tire extends Daubert to all expert testimony, and the judge must still find the methodology — here, inspection and experience reliably applied — sufficient, though the Daubert factors apply flexibly rather than as a checklist",
          "Exclude the testimony, because an expert without peer-reviewed studies can never testify",
          "Admit it, because thirty years of experience is conclusive proof of reliability",
          "Apply New York's Frye standard, because the case involves state-law claims in federal court",
          "Let the jury decide reliability without any judicial screening"],
         1,
         "Correct: B. Kumho Tire Co. v. Carmichael holds that the gatekeeping obligation covers technical and other specialized knowledge, not only laboratory science, and that the reliability inquiry is flexible — experience can ground reliable testimony if the witness explains how it leads to the conclusion and applies it reliably. A states the pre-Kumho gap. C turns one Daubert factor (peer review) into a mandatory credential. D treats experience as self-validating, which Kumho rejects. E misapplies choice of law: Rule 702 is a federal procedural rule applied in federal court; Frye governs in New York state court. F deletes Rule 104(a) gatekeeping altogether."],
        ["Under the December 2023 amendment to Rule 702, a federal judge considering a challenge to an expert's testimony must:",
         ["Admit the testimony whenever the expert is qualified, leaving all reliability questions to the jury as matters of weight",
          "Require the proponent to demonstrate to the judge, by a preponderance of the evidence under Rule 104(a), that each Rule 702 requirement is met — including that the expert's opinion reflects a reliable application of the methods to the facts and does not overstate what the methodology can support",
          "Require proof of reliability beyond a reasonable doubt",
          "Apply a presumption that challenged testimony is admissible unless the opponent proves unreliability",
          "Decide admissibility by majority vote of a panel of experts",
          "Defer the ruling until after the jury has heard the testimony"],
         1,
         "Correct: B. The 2023 amendment was adopted to correct courts that were treating Rule 702's sufficiency-of-basis and reliable-application requirements as jury questions of weight: the proponent must establish admissibility by a preponderance, and Rule 702(d) bars opinions that overstate the method's conclusions. A recites the very error the amendment targets. C imports a criminal burden into a Rule 104(a) ruling. D reverses the burden — the proponent, not the opponent, carries it. E invents a procedure. F contradicts the gatekeeping sequence, which must precede the jury's exposure to inadmissible opinion."]
      ]
    },
    conlaw: {
      6: [
        ["Congress creates a federal consumer bureau headed by a single Director who serves a five-year term and may be removed by the President only for 'inefficiency, neglect of duty, or malfeasance.' The Director issues rules binding private parties and brings enforcement actions. Under Seila Law v. CFPB, the removal restriction is:",
         ["Constitutional, because Humphrey's Executor upheld for-cause removal protection for agency heads",
          "Unconstitutional as applied to this structure: a single officer exercising substantial executive power must be removable by the President at will; Humphrey's Executor protects multimember commissions, and Morrison's independent counsel was an inferior officer with limited duties — neither covers a single director wielding executive power",
          "Unconstitutional, because all for-cause removal protections violate Article II",
          "Constitutional, because the bureau's funding comes from the Federal Reserve rather than appropriations",
          "Unconstitutional only if the President actually attempts a removal",
          "Constitutional, because consumer protection is not an executive function"],
         1,
         "Correct: B. Seila Law holds that the President's removal power is the rule and the exceptions are narrow: multimember expert commissions (Humphrey's Executor) and inferior officers with limited tenure and duties (Morrison). A single director with executive authority fits neither, so the for-cause shield violates separation of powers (the Court severed the restriction rather than voiding the bureau). A overreads Humphrey's Executor past its multimember facts. C overreads Seila Law — the exceptions survive. D raises the funding argument the Court did not adopt as a cure. E invents a ripeness condition; the restriction itself is the injury to presidential control. F misclassifies rulemaking and enforcement, which are core executive functions."],
        ["A federal statute authorizes the Attorney General to set industry safety standards and provides that either House of Congress may, by simple resolution within 60 days, disapprove and nullify any standard. A House resolution nullifies a duly promulgated standard. Under INS v. Chadha, the resolution is:",
         ["Effective, because Congress may reserve a check on its own delegations",
          "Ineffective: action that alters legal rights and duties outside the legislative branch is legislative in character and must satisfy bicameral passage and presentment to the President; a one-House veto does neither",
          "Effective, because presentment applies only to bills, not resolutions",
          "Ineffective only because 60 days is too short a window",
          "Effective if the President does not object within ten days",
          "Ineffective, because the underlying delegation lacked an intelligible principle"],
         1,
         "Correct: B. Chadha invalidates the legislative veto: when congressional action has the purpose and effect of altering legal rights, duties, and relations of persons outside the legislative branch, it is legislation and must pass both Houses and be presented to the President (Art. I, § 7). A states the convenience argument the Court rejected. C tries to escape through the resolution label — the Court looked to function, not form. D invents a timing defect. E reverses the default: without presentment there is no law at all, whatever the President's silence. F changes the doctrine — the delegation itself was not the problem; the retained veto was."]
      ],
      9: [
        ["A company owns an entire town: it owns all the houses, streets, and sidewalks, but the town functions like any other municipality, with residents coming and going freely. The company posts a rule barring all distribution of religious leaflets on town sidewalks and has a resident arrested for violating it. Under Marsh v. Alabama, the arrest is:",
         ["Lawful, because a private owner may exclude speakers from its property",
          "A First Amendment violation: a privately owned town that performs the full spectrum of municipal functions is a state actor as to those functions — the public-function doctrine — and the sidewalks must be treated like public streets",
          "Lawful, because state action requires a statute authorizing the exclusion",
          "A violation only if the town receives federal funds",
          "Lawful, because property rights always defeat speech rights on private land",
          "A violation only if the leaflets were political rather than religious"],
         1,
         "Correct: B. Marsh v. Alabama treats the company town as the functional equivalent of a municipality: ownership does not let it escape the First Amendment for the public functions it performs. A ignores the public-function exception to the state-action requirement. C adds a statute requirement that cases like Marsh and the election cases reject. D substitutes a funding test that belongs to other doctrines. E states the shopping-center intuition later cases (Lloyd, Hudgens) limited — but a whole town is not a shopping center. F invents a religious/political hierarchy the First Amendment does not draw here."],
        ["A state interscholastic athletic association is nominally private: it is incorporated as a nonprofit, but public schools make up 84% of its members, its rules govern public-school sports, public-school principals sit on its board, and meetings occur during school hours. It declares a public-school student ineligible, and she sues under the Equal Protection Clause. Under Brentwood Academy v. TSSAA, the association is:",
         ["Not a state actor, because it is incorporated as a private nonprofit",
          "A state actor under the entwinement doctrine: the pervasive entwinement of public institutions and public officials in its composition and workings makes its conduct fairly attributable to the State",
          "A state actor only if it receives the majority of its budget from the State",
          "Not a state actor, because athletics are not a traditional public function",
          "A state actor only for its rulemaking, never for eligibility decisions",
          "Not a state actor, because the student could attend a private school instead"],
         1,
         "Correct: B. Brentwood Academy holds that nominally private organizations may be state actors when public institutions and officials are entwined in their management and control — the association was 'not an independent regulator' but the public schools acting through another form. A lets the corporate form decide a functional question. C invents a budget threshold; entwinement is about control and composition, not funding share. D applies the public-function test, which is one route to state action, not the only one — entwinement is a separate route. E invents a rulemaking/eligibility split. F confuses the availability of alternatives with the existence of state action."]
      ],
      12: [
        ["A public university funds student publications from a mandatory activity fee but denies funding to a student magazine because it is written 'from a Christian viewpoint,' while funding secular and other religious publications. Under Rosenberger v. University of Virginia, the denial is:",
         ["Permissible, because the Establishment Clause requires excluding religious publications",
          "Viewpoint discrimination forbidden by the Free Speech Clause: having created a limited public forum for student expression, the university may not exclude a publication because of its religious viewpoint; paying the printer on equal terms does not violate the Establishment Clause",
          "Permissible, because student-fee funds are government speech",
          "Forbidden only if the magazine is denied all access to campus",
          "Permissible, because the university may define the forum to exclude religion from the start",
          "Forbidden, but solely because the fee was mandatory"],
         1,
         "Correct: B. Rosenberger holds that exclusion of a student publication because of its religious perspective is viewpoint discrimination in a forum the university created for private student speech, and that neutral funding through an independent printer does not establish religion. A states the argument the Court rejected. C misclassifies the speech: the forum was for student speakers, not the university's own message (compare Rust and government speech cases). D sets a total-exclusion threshold the doctrine does not require. E would let the government launder viewpoint discrimination through forum definition — the forum's limits must themselves be viewpoint-neutral. F focuses on the fee; Southworth upheld mandatory fees precisely because allocation must be viewpoint-neutral."],
        ["A state law requires non-union public-school teachers to pay an 'agency fee' to the union for collective bargaining, though they need not join or fund the union's political activities. A teacher objects to subsidizing the union's bargaining positions on pension policy, with which she disagrees. Under Janus v. AFSCME, the fee is:",
         ["Constitutional, because Abood upheld agency fees for public employees",
          "Unconstitutional compelled speech and association: public-sector collective bargaining is inherently a matter of public concern, so forcing nonmembers to subsidize it compels them to fund private speech on public policy; Abood is overruled",
          "Constitutional, because the teacher remains free to speak for herself",
          "Unconstitutional only because the fee funds political campaigns",
          "Constitutional, because unions have a First Amendment right to the fee",
          "Unconstitutional only if the fee exceeds the bargaining share"],
         1,
         "Correct: B. Janus holds that agency fees for public employees compel subsidization of speech on matters of public concern (bargaining over wages and pensions is policy), violating the First Amendment, and expressly overrules Abood. A cites overruled law. C misses the compelled-subsidy point: freedom to add one's own speech does not cure being forced to fund another's. D narrows Janus to campaign spending — but the chargeable bargaining share itself was the violation. E invents a union entitlement to nonmembers' money. F keeps the Abood line-drawing that Janus discarded."]
      ],
      16: [
        ["A state agency terminates a recipient's disability benefits based on paper medical reviews, without a pre-termination hearing, though it provides a full post-termination hearing and retroactive benefits if the recipient prevails. Under Mathews v. Eldridge, the procedure is:",
         ["Unconstitutional, because Goldberg v. Kelly requires a hearing before any benefits end",
          "Constitutional if the Mathews balance supports it: the private interest (disability benefits, where need is less tied to the benefit itself than in Goldberg welfare), the risk of erroneous deprivation through paper review (lower for medical records than for credibility disputes), and the government's interest in avoiding costly pre-termination hearings together can sustain post-termination process for disability benefits",
          "Unconstitutional, because due process always requires the maximum possible procedure",
          "Constitutional, because benefits are a privilege, not a right",
          "Unconstitutional only if the recipient can prove actual bias by the reviewers",
          "Constitutional only if the state also pays interest on retroactive awards"],
         1,
         "Correct: B. Mathews supplies the three-factor balance — private interest, risk of error and value of added safeguards, and government interest — and on those factors disability benefits differ from Goldberg welfare: eligibility turns on medical records rather than witness credibility, and recipients are less likely to face the 'brutal need' that drove Goldberg. A treats Goldberg as a universal pre-deprivation rule. C replaces balancing with maximization, which the Court has never required. D revives the right/privilege distinction the due-process cases abandoned (a statutory entitlement is property). E reduces procedural due process to bias claims. F adds a remedy condition found nowhere in the test."],
        ["A public university hires a professor on a one-year contract with a written policy stating untenured faculty have no expectation of re-employment. For a decade, however, the university has followed an unwritten, universally understood practice of treating faculty with seven years of service as tenured, and the professor — in his eighth year — is denied renewal without any statement of reasons or hearing. Under Board of Regents v. Roth and Perry v. Sindermann, he:",
         ["Has no property interest, because his written contract disclaims one",
          "May establish a property interest under Sindermann: a legitimate claim of entitlement can arise from mutually explicit understandings — rules and practices promulgated by the institution — even without a formal tenure system, entitling him to a hearing to prove that understanding",
          "Has a liberty interest only, because reputation is the sole concern",
          "Has a property interest automatically after seven years under the Fourteenth Amendment",
          "Has no claim, because public employment is a privilege",
          "Must first exhaust a grievance with the faculty senate before any due process right attaches"],
         1,
         "Correct: B. Roth holds that property interests come from independent sources like state law and institutional rules — an abstract need or unilateral expectation is not enough — while Sindermann holds that a de facto tenure program, proved through the institution's customs and mutual understandings, can create the entitlement Roth requires. A stops at the written disclaimer and ignores Sindermann's facts (which are these). C confuses the stigma-plus liberty doctrine with the property claim. D converts one institution's practice into a constitutional seven-year rule. E revives the privilege theory. F invents an exhaustion prerequisite to the entitlement question itself."]
      ],
      17: [
        ["A state requires photo identification to vote in person; IDs are issued free at licensing offices, and voters without ID may cast a provisional ballot and later present ID or sign an indigency affidavit. Challengers sue before any election under the law, offering evidence that some elderly voters lack birth certificates needed for the free ID. Under Crawford v. Marion County Election Board and the Anderson-Burdick framework, the law is:",
         ["Invalid, because any burden on voting triggers strict scrutiny",
          "Likely upheld on a facial challenge: the burdens are mitigated by the free ID and provisional-ballot options, and the State's interests in preventing in-person fraud and safeguarding voter confidence are legitimate and sufficient under the balancing test, especially on a record without proof of widespread disenfranchisement",
          "Invalid, because the Twenty-Sixth Amendment forbids ID requirements",
          "Likely upheld, because voting regulations are reviewed only for rationality and the State needs no real interest",
          "Invalid, because a poll tax is any cost associated with voting",
          "Likely upheld only if the State proves actual past in-person impersonation fraud in its own elections"],
         1,
         "Correct: B. Crawford's lead opinion applies Anderson-Burdick balancing: even a burden that is not severe is weighed against the state's regulatory interests, and Indiana's free-ID plus provisional-ballot structure, on a facial record, did not carry the challengers' burden. A overstates the trigger — severe burdens get strict scrutiny; ordinary, nondiscriminatory election rules get the balancing framework. C cites the wrong amendment (the Twenty-Sixth concerns age; the Twenty-Fourth concerns poll taxes in federal elections). D understates the review — the State's interests must be real and the burden justified, not merely rational. E stretches Harper's poll-tax holding to incidental costs the state offsets with free IDs. F demands a proof requirement Crawford declined to impose."],
        ["A state draws its state-legislative districts so that one district has 90,000 residents and another, in a growing suburb, has 45,000, defending the plan as preserving county lines. A voter in the larger district sues. Under Reynolds v. Sims, the plan is:",
         ["Constitutional, because states may mirror the federal Senate's design",
          "Unconstitutional: the Equal Protection Clause requires state legislative districts to be as nearly equal in population as practicable — one person, one vote — and preserving county lines does not justify a 2-to-1 population disparity",
          "Constitutional, because districting is a nonjusticiable political question",
          "Unconstitutional only if the disparity exceeds 10 to 1",
          "Constitutional if the legislature acted in good faith",
          "Unconstitutional only for congressional districts, not state legislatures"],
         1,
         "Correct: B. Reynolds v. Sims holds that legislators represent people, not trees or acres: both houses of a state legislature must be apportioned substantially by population, and legitimate districting considerations cannot justify substantial disparities. A repeats the 'federal analogy' the Court expressly rejected. C misreads Baker v. Carr, which made apportionment justiciable. D invents a 10-to-1 threshold; minor deviations get more latitude, but a 2-to-1 gap is not minor. E substitutes good faith for the substantive standard. F reverses the case — Wesberry governs congressional districts, Reynolds is the state-legislature case."]
      ],
      20: [
        ["A state imposes its sales tax on an online retailer that has no offices, employees, or property in the state but sells over $200,000 of goods annually to state residents through its website. The retailer argues the Commerce Clause forbids the tax without a physical presence. Under South Dakota v. Wayfair, the tax is:",
         ["Forbidden: Quill's physical-presence rule remains absolute",
          "Permitted: Wayfair overruled Quill's physical-presence rule; substantial nexus under Complete Auto can rest on extensive economic and virtual contacts, and South Dakota's threshold, non-retroactivity, and streamlined system satisfied the Commerce Clause",
          "Permitted only if the retailer also maintains a warehouse in the state",
          "Forbidden, because the Due Process Clause requires physical presence too",
          "Permitted only for retailers with over $1 million in sales",
          "Forbidden unless Congress has authorized the tax by statute"],
         1,
         "Correct: B. Wayfair discarded the physical-presence rule as an artificial, outdated formalism: nexus is established by the retailer's economic and virtual presence, and the Complete Auto framework (nexus, fair apportionment, nondiscrimination, fair relation to services) governs. A cites overruled law. C reinstates the discarded test as a warehouse requirement. D conflates due process with the Commerce Clause — due process asks only about purposeful availment, which targeted selling satisfies. E raises South Dakota's actual $100,000/200-transaction threshold into a different number and treats it as a constitutional floor. F inverts the dormant Commerce Clause: Congress may authorize otherwise-invalid taxes, but authorization is not required for valid ones."],
        ["A state, to protect its dairy farmers from 'ruinous competition,' requires all milk sold in the state to be pasteurized at an in-state plant within five miles of the point of sale, though out-of-state plants meet identical health standards and submit to inspection. An out-of-state dairy challenges the law. Under the dormant Commerce Clause (City of Philadelphia v. New Jersey; Dean Milk; Pike), the law is:",
         ["Valid under Pike balancing, because health regulation is a strong local interest",
          " virtually per se invalid as economic protectionism: a law that discriminates against interstate commerce on its face or in practical effect must survive strict scrutiny — a legitimate local purpose that cannot be served by available nondiscriminatory alternatives — and inspection of out-of-state plants is such an alternative",
          "Valid, because the state is a market participant in milk sales",
          "Valid, because the Twenty-First Amendment protects state control of milk",
          "Invalid only if Congress has passed a conflicting statute",
          "Valid, because it applies to in-state producers who also must use nearby plants"],
         1,
         "Correct: B. Dean Milk Co. v. Madison struck exactly this pasteurization-geography law: where discrimination against interstate commerce is the means, the question is whether the local interest can be served by reasonable nondiscriminatory alternatives — here, inspection of distant plants. Discriminatory laws are 'virtually per se' invalid (Philadelphia v. New Jersey), and Pike balancing is reserved for evenhanded laws with incidental burdens. A applies the wrong tier. C misuses market participation — regulating private sales is not participating in the market. D reaches for the Twenty-First Amendment, which concerns liquor, not milk. E confuses preemption with the dormant doctrine, which operates in Congress's silence. F misses that a law can discriminate in practical effect even when some locals are burdened too."]
      ]
    },
    property: {
      6: [
        ["Rancher A grazes cattle on Neighbor's unfenced back pasture every summer for the full statutory period, openly and without permission. Rancher B then buys the pasture lot from A — taking A's grazing operation, equipment, and a written assignment of 'all A's rights in the pasture' — and continues grazing for two more summers. Neighbor sues to stop B, arguing B personally has used the land for only two years. Under the doctrine of tacking, B's position is:",
         ["Hopeless: each claimant's period must independently satisfy the statute",
          "Sound, if the other elements are met: successive periods of possession or use may be tacked when the claimants are in privity — as by a transfer of the claim or the land — and there is no gap in continuity; a break in the chain, or an ouster, would defeat tacking",
          "Sound only if B is A's blood relative",
          "Hopeless, because grazing can never ripen into any property right",
          "Sound only if Neighbor received written notice of the claim each year",
          "Hopeless, because tacking applies to easements but never to adverse possession"],
         1,
         "Correct: B. Tacking lets a successor add a predecessor's period when the two are in privity — a deed, assignment, or transfer of possession connects them — and the use remains continuous; the doctrine exists so a claim is not defeated by a midstream transfer. A states the no-tacking rule that privity displaces. C invents a kinship requirement. D is wrong twice: open grazing use can support a prescriptive easement (and, with the required exclusivity and claim of right, adverse possession; New York's amended RPAPL imposes extra requirements for such claims, but the tacking principle is general). E invents an annual-notice condition. F reverses the doctrine — tacking is a staple of adverse possession and applies to prescriptive use as well."],
        ["For 22 years, a homeowner has driven across the back corner of the neighboring lot to reach her garage, openly, daily, and without ever asking permission; the neighbor never objected. She now claims title to the corner strip by adverse possession OR, alternatively, a prescriptive easement. The more likely outcome is:",
         ["Title: any long use of land transfers ownership",
          "A prescriptive easement, not title: her use was a use of the land (a right of way), not the exclusive possession adverse possession requires — prescription gives her the right to continue the use, while the neighbor keeps title and may use the strip in ways that do not interfere",
          "Neither: easements can arise only from a signed writing",
          "Title, because 22 years exceeds every statutory period",
          "Neither, because her use was not hostile once the neighbor silently acquiesced",
          "A prescriptive easement that also bars the neighbor from ever crossing the strip"],
         1,
         "Correct: B. The classic line: adverse possession requires possession — actual, exclusive, hostile, continuous, open and notorious — while prescription requires only the analogous USE. Driving over a corner is the paradigm prescriptive claim; she never excluded the owner, so she gets the easement, and the servient owner retains all uses consistent with it. A collapses the two doctrines. C forgets prescription (and implication and necessity) as non-written sources of easements. D treats the period as the only element. E misreads hostility: use without permission is hostile; silent tolerance is not permission — permission, when actually granted, is what defeats hostility. F overstates the easement's scope: it is a right to use, not a right to exclude the owner."]
      ],
      11: [
        ["A family buys a home in a quiet residential neighborhood. Two years later, a cement plant opens on the adjacent industrial-zoned lot and runs around the clock; dust coats the family's house and the noise makes sleep difficult, measurably lowering the home's value. The family sues in nuisance. The plant's best argument — that the family 'came to the nuisance' — is:",
         ["A complete defense: a plaintiff who arrives after the activity can never sue",
          "Not a complete defense, but a factor: coming to the nuisance is weighed in reasonableness and in choosing a remedy (it may, for example, support damages rather than an injunction, or an indemnified injunction), but it does not immunize a substantial and unreasonable interference",
          "Irrelevant in all jurisdictions for all purposes",
          "A defense only if the family paid below-market price",
          "A complete defense because the plant is in an industrial zone",
          "A defense that converts the claim into a trespass claim"],
         1,
         "Correct: B. Restatement (Second) of Torts § 840D: the fact that the plaintiff acquired land after the nuisance began is not in itself a bar; it is one consideration in the reasonableness analysis and can shape relief — as in Spur Industries v. Del Webb, where the developer who brought residents to the feedlot had to indemnify the plant for a shutdown. A states the rule the Restatement and most courts reject. C overcorrects — the factor is real, just not dispositive. D reduces the factor to price, which is at most evidence. E treats zoning as a license to interfere unreasonably; zoning compliance is evidence, not immunity. F confuses the nuisance/trespass line, which turns on physical invasion, not arrival order."],
        ["A homeowner with an unusually sensitive rare-orchid greenhouse sues her neighbor because the neighbor's ordinary backyard activities — weekly lawn mowing, children playing, and a dog that barks a few minutes a day — produce noise and vibration that damage the orchids, though no ordinary neighbor would be bothered. Her private-nuisance claim should:",
         ["Succeed: nuisance measures harm from the plaintiff's perspective alone",
          "Fail: private nuisance requires a substantial interference judged by the standard of a normal person in the community — harm that flows only from the plaintiff's hypersensitive use is not substantial, however real the loss to her",
          "Succeed, because she need not prove unreasonableness if she proves any damage",
          "Fail, because residential activities can never be a nuisance",
          "Succeed under strict liability, because her property was damaged",
          "Fail, because she must first prove the neighbor acted negligently"],
         1,
         "Correct: B. Substantiality is objective: the interference must be the kind that would offend, annoy, or damage a person of ordinary sensibilities in that locality (Restatement §§ 821F, 827–828); the abnormally sensitive plaintiff (the classic cases involve delicate machinery and, in one, a paper-thin party wall used for a special purpose) cannot make ordinary conduct tortious. A adopts the rejected subjective standard. C drops the unreasonableness element — nuisance needs both substantial AND unreasonable interference. D is too broad: residential activities (a constantly barking kennel, all-night floodlights) can be nuisances when they cross the objective line. E imports strict liability, which does not govern ordinary neighbor conduct. F imports negligence; nuisance liability can rest on intentional or negligent or abnormally dangerous conduct, but fault in the negligence sense is not a separate element."]
      ],
      13: [
        ["O conveys Blackacre to X, who records immediately. Unknown to everyone, X's deed was actually the second conveyance: O had earlier conveyed Blackacre to W by a deed that W recorded in the wrong county's books, where no search of the county where Blackacre lies would ever find it. X paid full value with no knowledge of W. In a notice jurisdiction, as between W and X:",
         ["W prevails: first to record always wins, wherever the deed was recorded",
          "X prevails: W's deed, recorded outside the chain of title in the wrong county, is a 'wild deed' that imparts no constructive notice, so X took as a bona fide purchaser without notice",
          "W prevails, because X had a duty to search every county in the state",
          "X prevails only if W never took possession",
          "The deed to W is void, so the question never arises",
          "W prevails if his deed was acknowledged, even though mis-recorded"],
         1,
         "Correct: B. A wild deed — one recorded outside the chain of title, including in the wrong records office — gives no constructive notice because a reasonable title search would not uncover it; the later BFP without notice is protected. A assumes any recording counts; the recording acts protect searchers, and notice is measured by what a proper search reveals. C invents a statewide search duty. D adds a possession condition — possession matters to inquiry notice, but nothing suggests W possessed, and the wild-deed defect alone decides the case. E confuses an effective deed (valid between O and W) with a protected one. F confuses acknowledgment (a recording prerequisite) with effective record notice."],
        ["A buyer contracts to purchase a farmhouse. When she visits before closing, she finds the seller's adult nephew living in the house with his furniture, paying no rent; the seller says only, 'He's family, don't worry about it.' The buyer closes without asking the nephew anything, records her deed, and then sues to eject the nephew, who claims the seller orally promised him a five-year right to stay. The buyer's claim that she took without notice is:",
         ["Strong: only recorded documents can give notice to a purchaser",
          "Weak: a purchaser who knows a person other than the seller is in possession has a duty of inquiry — she is charged with inquiry notice of whatever a reasonable inquiry of the possessor would have revealed, and the nephew's claim, if proved, binds her",
          "Strong, because family members can never hold rights against a buyer",
          "Weak only if the nephew recorded a document",
          "Strong, because oral promises about land are always unenforceable against buyers",
          "Weak, because any visitor to land is charged with notice of everything about it"],
         1,
         "Correct: B. Possession by someone other than the grantor is the classic trigger of inquiry notice: the buyer must ask the possessor what right he claims, and she is deemed to know what that inquiry would have shown. The seller's vague brush-off does not discharge the duty — the inquiry runs to the nephew. A ignores inquiry (and actual) notice, which coexist with record notice. C invents a family exception. D collapses inquiry notice into record notice. E misstates the Statute of Frauds point: the question is notice, and a possessor's equitable claim discoverable by inquiry can bind a buyer with notice even if the buyer later disputes its enforceability. F overstates the duty — it attaches to facts the buyer actually observes, like another's possession, not to 'everything.'"]
      ],
      15: [
        ["In a prior-appropriation state, a drought cuts the river's flow in half. A farmer holds an 1890 appropriation right; a city holds a 1955 right; a new orchard holds a 2015 right. Each demands its full paper entitlement. The water is distributed:",
         ["Equally among all users, because water belongs to everyone",
          "By priority: 'first in time, first in right' — the 1890 right is satisfied in full before the 1955 right receives anything, and the 2015 right takes only what remains; each right is also limited to water actually put to beneficial use",
          "By riparian reasonable use, because appropriation states apply both systems to the same stream",
          "To the city first, because municipal use always outranks agriculture",
          "By seniority, but the farmer's right is unlimited in quantity because it is oldest",
          "Pro rata, because shortage converts appropriation rights into shares"],
         1,
         "Correct: B. Prior appropriation's twin pillars are priority ('first in time, first in right') and beneficial use as the basis, measure, and limit of the right — in shortage, juniors are cut off before seniors lose a drop. A describes a commons rule no western state applies to appropriated streams. C confuses the eastern riparian system; a given stream is governed by one regime (a few states run dual systems for different sources, but not both tests on the same claim). D states a preference some statutes give domestic/municipal use in condemnation or emergency contexts, not the priority rule. E drops the beneficial-use ceiling: paper entitlement beyond historic beneficial use is not protected and long nonuse risks forfeiture or abandonment. F imports riparian pro-rating into the wrong system."],
        ["Two farmers own land along the same creek in a riparian, reasonable-use state. In a dry summer, the upstream farmer dams the creek to fill a new irrigation pond, leaving the downstream farmer — who uses creek water for his household and to water livestock — with a trickle that cannot meet those needs. The downstream farmer's strongest claim is:",
         ["That any diminution of flow is actionable per se, because riparians own the water",
          "That under the reasonable-use rule each riparian may use the water subject to the reasonable uses of others: domestic and livestock needs rank among the most protected uses, and a use that destroys them for a less essential purpose, judged by purpose, suitability, and the balance of harm and utility, is unreasonable and actionable",
          "That the seniority of his deed gives him priority",
          "That the upstream farmer needed a federal permit for any dam",
          "That natural-flow theory entitles him to the creek exactly as it ran in 1850",
          "That he must wait until the season ends to sue, because water claims are never urgent"],
         1,
         "Correct: B. The American reasonable-use (Restatement) approach replaced strict natural-flow theory: each riparian owner may make reasonable use of the water, considering the purpose of the use, its suitability to the watercourse, economic and social value, and the practicality of avoiding harm — with natural/domestic wants (drinking, household, livestock) traditionally favored over artificial uses like large-scale irrigation storage. A and E state the discarded natural-flow rule in two forms. C imports prior appropriation's seniority into a riparian system. D invents a universal federal permit. F is backwards: ongoing deprivation of household water is the paradigm case for immediate injunctive relief."]
      ],
      16: [
        ["A recorded condominium declaration provides that it may be amended by the written approval of owners holding 75% of the common interests. Years later, owners holding 80% approve and record an amendment banning rentals of units for under twelve months. An owner who bought before the amendment, and who rents her unit monthly, argues the amendment cannot bind her because she never consented. She should:",
         ["Win: restrictions on alienation and use can never be imposed after purchase without unanimous consent",
          "Lose, in the usual analysis: she bought with record notice of the amendment power in the declaration, so a duly adopted and recorded amendment within that power binds all owners — her consent was given in advance by taking title under the declaration",
          "Win, because rental bans are always unreasonable restraints",
          "Lose only if the association also offers to buy her unit",
          "Win, because amendments may govern common areas but never the use of a unit",
          "Lose only if she attended the vote"],
         1,
         "Correct: B. The declaration is the contract and the recorded servitude regime: an amendment clause is itself a term every buyer accepts, and amendments adopted in compliance with it (proper percentage, proper recording) generally bind dissenters — the contrast is an UNRECORDED rule adopted without any amendment power, which fails against owners for lack of notice and authority. A overstates the consent principle the amendment clause answers. C is wrong: reasonable rental restrictions in common-interest communities are routinely enforced (and short-term-rental bans have fared well), judged for reasonableness, not banned categorically. D invents a buyout condition. E draws a line the cases do not — declarations regularly govern unit use. F makes attendance, rather than the recorded vote threshold, decisive."],
        ["In 1920, a landowner covenanted in a recorded deed that a parcel would be used 'for residential purposes only,' intending the restriction to benefit her retained neighboring land. The burdened parcel passed through several owners, each deed mentioning the restriction; the benefited land is now owned by a successor who sues in equity to enjoin a small factory built by the current burdened owner, who took with full record notice. The benefited successor's equitable-servitude claim needs — and on these facts has — what, that a real-covenant damages claim might lack?",
         ["Privity of estate in both its horizontal and vertical forms, which equity also requires",
          "Equity requires a writing (or an exception), intent that the restriction run, notice to the burdened successor, and a restriction that touches and concerns the land — but NOT privity; that is why she sues for an injunction as an equitable servitude, the route Tulk v. Moxhay created",
          "A statute authorizing servitudes in her state",
          "Proof that the factory is also a nuisance",
          "A promise made directly to her by the burdened owner",
          "Nothing beyond ownership of nearby land"],
         1,
         "Correct: B. Equitable servitudes (Tulk v. Moxhay) bind successors with notice where the restriction was intended to run and touches and concerns the land; equity dispensed with the privity requirements that a real covenant needs for the burden to run at law (horizontal privity at creation and vertical privity on succession). A imports the law-side requirements into equity — the very gap Tulk filled. C invents a statutory prerequisite; servitudes are common-law doctrine (modern statutes mostly regulate, not create, them). D adds a nuisance element foreign to servitude enforcement — the restriction itself is the right. E describes a new contract, unnecessary where the restriction runs with the land. F omits intent, notice, and touch-and-concern, none of which are optional."]
      ],
      18: [
        ["A customer sets her wallet on a shop counter while signing a receipt; distracted, she leaves without it. Another customer finds it on the counter and hands it to the shopkeeper, who learns the owner's name from an ID inside. The finder demands the wallet back after a month, claiming it as lost property. As between the finder and the shopkeeper, the wallet is:",
         ["The finder's: all property left behind belongs to the first finder",
          "The shopkeeper's to hold for the true owner: the wallet was MISLAID — deliberately set down and forgotten — so the owner of the locus where it was placed acquires the possessory right against the finder, on the theory the owner will return to the place she left it",
          "The shopkeeper's absolutely, as a windfall of ownership",
          "The finder's, because a month has passed",
          "Abandoned property, belonging to whoever claims it first",
          "The state's, under escheat, immediately"],
         1,
         "Correct: B. The lost/mislaid line controls the finder-versus-locus contest: mislaid property (intentionally placed, then forgotten — a wallet set on a counter, as in McAvoy v. Medina) goes to the premises owner as custodian for the true owner, because the owner is likely to retrace her steps; truly lost property (accidentally parted with, like the notes in Armory v. Delamirie or the brooch in Hannah v. Peel) goes to the finder against all but the true owner. A ignores the distinction. C overstates the shopkeeper's right — it is possessory custody, not title; the true owner can reclaim. D invents a one-month rule. E misclassifies: setting a wallet down while signing is not the intent to relinquish that abandonment requires. F skips the custodial period entirely."],
        ["On his deathbed, a grandfather tells his granddaughter, 'My savings bonds are yours — they're in my safe-deposit box,' and hands her the box's only key, which she accepts. The bonds, still registered in the grandfather's name, remain in the box when he dies a week later. As between the granddaughter and the grandfather's estate, the bonds are:",
         ["The estate's: a gift of property in a box requires handing over the bonds themselves",
          "The granddaughter's, if donative intent and acceptance are shown: delivery may be constructive — surrendering the only key, the means of exclusive access and control, can satisfy delivery for property not readily hand-delivered, though the estate may litigate intent and whether control was truly surrendered",
          "The estate's, because deathbed gifts are always void",
          "The granddaughter's only if the key was handed over in front of two witnesses",
          "The estate's, because registered bonds can transfer only by a will",
          "The granddaughter's automatically, because words alone complete any gift"],
         1,
         "Correct: B. An inter vivos gift needs donative intent, delivery, and acceptance. Delivery is about dominion: where manual delivery is impractical, constructive or symbolic delivery suffices — handing over the only key to the container is the standard example — provided the donor parts with control. A states manual delivery as an absolute, which the doctrine rejects. C confuses causa mortis skepticism with a ban; gifts causa mortis are valid (and revocable) if the elements, including delivery, are met. D imports will-execution formalities into gift law. E overstates registration: registration affects negotiation against third parties, not the gift's validity between donor and donee on these facts. F deletes the delivery element, which exists precisely to prevent fraud and perjury about casual words."]
      ]
    },
    family: {
      10: [
        ["In a contested New York custody trial, a mature ten-year-old has told the judge, in an in-camera (Lincoln) interview, that she strongly wants to live with her father. Every other factor — stability, schooling, caregiving history, each parent's fitness — is evenly balanced, and neither parent has tried to coach her. The child's preference should be treated as:",
         ["Controlling: a mature child's choice decides custody in New York",
          "One factor among the best-interests factors — entitled to weight proportionate to her age, maturity, and the reasons behind it, but never dispositive; on otherwise even facts it may tip the balance, and the court should protect the interview's confidentiality so she is not made to choose in open court",
          "Irrelevant until the child turns fourteen",
          "Decisive only if both parents agree to follow it",
          "A basis to appoint the father automatically without findings",
          "Ignored, because children's preferences are always the product of coaching"],
         1,
         "Correct: B. New York's best-interests test (Eschbach; Tropea) weighs the totality — quality of care, stability, fitness, the child's wishes — with the wishes of an older, mature child carrying real but not controlling weight; the Lincoln hearing exists to hear the child confidentially, not to hand her the decision. A overstates the factor into a rule. C invents an age threshold; younger children's views may count for less, not zero. D confuses stipulation with adjudication. E skips the findings a custody determination requires. F assumes the coaching the facts negate — courts assess authenticity, they do not presume it."],
        ["A New York custody order gives the mother primary physical custody in Buffalo. She asks the court to let her move with the seven-year-old to Charlotte, where her employer is transferring her with a substantial raise, her extended family lives, and housing costs are lower. The father, who has the child alternate weekends and one weekday dinner, opposes. Under Tropea v. Tropea, the court decides by:",
         ["Asking only whether the mother has a good-faith reason to move",
          "Applying the best-interests test to the relocation itself, weighing the Tropea factors — each parent's reasons, the child's relationships, the impact on future contact with the noncustodial parent, and the economic, emotional, and educational benefits to the child and the custodial parent — with no presumption for or against the move",
          "Denying the move whenever the noncustodial parent objects",
          "Granting the move automatically because the custodial parent's job requires it",
          "Asking only whether the child wants to move",
          "Applying a threshold test of whether the father is unfit"],
         1,
         "Correct: B. Tropea replaced rigid threshold tests (and any presumption) with a fact-intensive best-interests inquiry for relocation: the custodial parent's reasons matter, but so do the quality of the child's ties to both parents, the feasibility of preserving the noncustodial relationship, and the overall enhancement of the child's and custodian's lives. A keeps only the first factor. C gives the objecting parent a veto the case rejects. D converts the mother's good reason into an automatic win — the child's interests, not the parent's entitlement, control. E lifts one factor (the child's wishes) out of the totality. F imports an unfitness threshold from termination law that Tropea does not use."]
      ],
      12: [
        ["A state petitions to terminate a mother's parental rights so her child can be adopted, proving by a preponderance of the evidence that she neglected the child. She argues the Constitution requires more before the state permanently severs the parent-child bond. Under Santosky v. Kramer, she is:",
         ["Wrong: preponderance is the standard for all family-court findings",
          "Right: due process requires the state to prove the grounds for termination by at least clear and convincing evidence — the fundamental liberty interest in family integrity, and the irreversibility of termination, demand more than a bare preponderance",
          "Wrong, because parental rights are not constitutional rights",
          "Right, but the required standard is proof beyond a reasonable doubt",
          "Wrong, because the child has no interest that counts in the balance",
          "Right only if the child is over the age of five"],
         1,
         "Correct: B. Santosky applies Mathews balancing to termination: the private interest is commanding, the risk of error under a preponderance standard is grave, and the state's interests (including the child's interest in a stable home) are served by accuracy — so clear and convincing evidence is the floor. A ignores the constitutional overlay on the most drastic family-court order. C denies the fundamental-rights line from Meyer and Griswold through Stanley. D overshoots: the Court declined to import the criminal standard, because termination is not punishment and the child's interests differ from a defendant's. E erases the child from the balance — Santosky counts the child's interest in permanency on the state's side and still requires the heightened standard. F invents an age condition."],
        ["A man learns that a woman he briefly dated has given birth and surrendered the baby for adoption, claiming she did not know the father's identity. In fact she knew who he was and how to reach him; he had told her during the pregnancy that he wanted to raise the child, and he filed a paternity petition two weeks after learning of the birth. The adoption agency argues his consent was never required because he never lived with or supported the child. Under Lehr v. Robertson and the Stanley line, his position is:",
         ["Hopeless: biology alone never creates rights, full stop",
          "Strong: an unwed father's opportunity interest matures into protected rights when he grasps the opportunity and comes forward to participate in rearing — concealment by the mother that prevented him from acting, plus his prompt filing once he learned, undercuts the claim that he forfeited his chance; a state may not rest the forfeiture on a failure the mother's deception caused",
          "Hopeless, because adoption always overrides parental claims",
          "Strong only if he can prove the mother acted with malice",
          "Hopeless, because he did not register with a putative-father registry before the birth",
          "Strong, but only because the child is a boy"],
         1,
         "Correct: B. Lehr protects the 'opportunity interest': biology plus a demonstrated commitment — coming forward, acknowledging, supporting — earns constitutional protection (Stanley; Caban), while a father who never grasps the opportunity may lose to the adoption (Lehr itself; Quilloin). The twist here is the mother's concealment: states may use registries and deadlines, but the forfeiture rationale fails where the parent was prevented from acting and moved promptly on learning. A quotes Lehr's limit without its condition. C states adoption policy as absolute, which Stanley forbids. D adds a malice element; the analysis turns on opportunity and conduct, not motive labels. E treats registry filing as universally dispositive even where the state's own scheme presupposed he could know of the birth — the deception is the distinguishing fact. F is a distractor without doctrine."]
      ],
      13: [
        ["A woman petitions a New York family court for an order of protection against her former boyfriend, alleging that after they broke up he repeatedly followed her, sent threatening messages, and once grabbed her arm hard enough to bruise it during an argument. They dated for three years and lived together for one. To obtain the order under Family Court Act Article 8, she must prove:",
         ["Beyond a reasonable doubt, that he committed a crime",
          "By a fair preponderance of the evidence, that he committed a family offense (such as harassment, menacing, or assault in the statutory degrees) — and the court has jurisdiction because the parties are members of the same family or household, which includes persons formerly in an intimate relationship, whether or not they ever lived together",
          "That the parties are married or share a child, the only qualifying relationships",
          "That she first obtained a criminal conviction against him",
          "By clear and convincing evidence, that he will offend again",
          "Only that she feels afraid, with no conduct to prove"],
         1,
         "Correct: B. Article 8 is a civil proceeding with a civil burden: the petitioner must prove a listed family offense by a preponderance, and the 2008 expansion of 'family or household' covers intimate partners — judged by factors like the relationship's duration and the nature and frequency of interaction — regardless of cohabitation or a shared child. A imports the criminal standard (a parallel criminal prosecution would need it; this petition does not). C states the pre-expansion definition. D confuses the civil remedy with its criminal counterpart; either track may proceed independently. E invents both a heightened burden and a future-danger element — the order rests on a proved past offense, though its terms are protective. F deletes the offense requirement; fear alone, without a proved family offense, does not support an Article 8 order."],
        ["Roommates who have never had a romantic relationship share a New York apartment. Over two months, one repeatedly shoves the other during arguments, smashes her phone, and threatens to 'make her sorry' if she calls the landlord. She petitions for an order of protection under Article 8. The respondent argues they are not 'family or household' members. Under New York's definition, the court should:",
         ["Dismiss: roommates can never qualify",
          "Consider the intimate-relationship factors — the type of relationship, the nature and frequency of interaction, and its duration — recognizing that the statute excludes only casual acquaintances and ordinary workplace/social fraternization; mere roommates are not automatically in or out, and the court must decide whether THIS relationship qualifies, with the shoving and threats assessed as family offenses if it does",
          "Automatically grant the order because any shared address qualifies",
          "Dismiss unless the parties once dated",
          "Grant the order only if the lease names both parties",
          "Dismiss, because property damage is never a family offense"],
         1,
         "Correct: B. Family Court Act § 812(1) defines the intimate-relationship category by factors, expressly excluding casual acquaintanceships and ordinary fraternization — which is why courts decide roommate cases on the relationship's real character (shared finances, interdependence, duration) rather than the label; the New York Court of Appeals' approach in cases like this is fact-specific, and a purely commercial roommate arrangement typically falls outside while a family-like shared household may qualify. A and D state categorical rules the statute replaced. C goes too far the other way — an address alone is not the test. E invents a lease condition. F is wrong on the offense list: criminal mischief (smashing the phone) and menacing/harassment are enumerated family offenses."]
      ],
      14: [
        ["A diabetic ten-year-old is hospitalized twice in three months in ketoacidosis. Her parents, citing sincere religious beliefs, have refused to give her the prescribed insulin at home, relying on prayer instead, though they took her to the hospital when she collapsed. Child-protective services petitions for neglect. The likely adjudication is:",
         ["No neglect: religious freedom bars the state from ever treating prayer-based care as neglect",
          "Neglect may be adjudicated: a parent's duty includes providing proper medical care, and a child whose physical condition is in imminent danger of impairment from the failure to exercise a minimum degree of care is neglected — courts routinely sustain neglect findings and order insulin over religious objection, while accommodating belief where the child's life is not at stake",
          "No neglect, because the parents took her to the hospital when she collapsed",
          "Neglect only if the parents also failed to feed her",
          "Abuse, automatically, with termination of rights to follow at the same hearing",
          "No neglect, because a ten-year-old can decide her own treatment"],
         1,
         "Correct: B. Neglect (FCA § 1012(f)) turns on impairment or imminent danger of impairment from a failure to exercise a minimum degree of care — including medical care. The religious-liberty claim fails at the child's independent interest: Prince v. Massachusetts' line ('parents may make martyrs of themselves, but not of their children') is why courts order lifesaving treatment and sustain neglect findings on facts like these, while typically leaving belief itself untouched. A overstates the exemption; statutory prayer-treatment exemptions, where they exist, have not barred intervention in life-threatening cases. C treats emergency rescue as curing the ongoing failure that creates the danger. D adds an unrelated requirement. E skips adjudication, disposition, and the separate termination standard entirely. F invents a maturity rule for a ten-year-old refusing lifesaving care."],
        ["At a neglect trial, the agency proves that a father repeatedly used heroin in the home while his infant daughter was present, leaving the baby unattended near the drugs. The agency also petitions as to his four-year-old son, who was at his grandmother's during those incidents and shows no signs of harm. A derivative neglect finding as to the son is:",
         ["Impossible: neglect must be proved child by child with identical facts for each",
          "Available if the father's proved conduct shows a fundamental defect in his understanding of parental duty — derivative neglect rests on the inference that a parent whose judgment is so impaired as to endanger one child places the others at risk too; the son's absence from the scenes and lack of visible harm go to disposition and proof, not to the doctrine's availability",
          "Available only if the son was physically injured",
          "Automatic whenever any neglect is proved as to any child",
          "Available only after the son is first removed",
          "Impossible, because infants and toddlers are treated as separate cases as a matter of law"],
         1,
         "Correct: B. Derivative neglect (FCA § 1046(a)(1)) permits proof that a child was neglected to be considered on whether a sibling is neglected — the theory is impaired parental judgment, not identical exposure. Courts ask whether the proved conduct (here, drug use around an infant) demonstrates a defect in the parent's understanding of the duty of care such that the other child is at risk; the son's circumstances still matter to the court's assessment and to disposition. A denies the doctrine. C imports an injury element from abuse law. D overstates it — derivative neglect is an inference to be evaluated, not an automatic consequence, and stale or minor misconduct may not support it. E reverses the sequence (findings precede and justify removal decisions). F invents a separation rule opposite to the statute."]
      ],
      17: [
        ["A baby is born in New York to parents who live there together; at four months, the mother takes the baby to France, telling the father she will stay 'for good,' and files for custody there at six months. The father petitions under the Hague Convention for the baby's return. The mother's defense is that an infant so young has no habitual residence anywhere except where she chooses. Under Monasky v. Taglieri, habitual residence is:",
         ["Wherever the custodial parent unilaterally decides after removal",
          "A fact-intensive, totality-of-the-circumstances inquiry — for an infant, the circumstances that matter are those that would have been shared with the caregivers: here, the parents' shared life in New York points to New York as the habitual residence, and the mother's unilateral move does not relocate it",
          "Always the mother's country of citizenship",
          "Determined solely by the child's physical presence at filing",
          "Impossible for any child under one year old",
          "Determined by which court can decide custody fastest"],
         1,
         "Correct: B. Monasky holds that habitual residence is determined by the totality of the circumstances specific to the case; for infants, who cannot acclimate themselves, the relevant circumstances are the parents' shared intentions and settled life — an actual agreement is not required, but a unilateral decision by one parent cannot by itself establish a new habitual residence. A hands the removing parent the very power the Convention exists to deny. C substitutes citizenship, which the Convention deliberately does not use. D confuses presence (which grounds some jurisdictions) with habitual residence. E invents an age bar Monasky rejected in deciding an infant's case. F describes forum racing, the evil the Convention's return remedy is designed to end."],
        ["A father petitions for the return of his eight-year-old to Germany under the Hague Convention; the taking is conceded to be wrongful and the petition is timely. The mother proves that in Germany the father repeatedly beat her in the child's presence, once breaking the child's arm when the child intervened, and that German authorities twice closed investigations without action. She invokes Article 13(b). The court should:",
         ["Order return automatically: exceptions are disfavored, so they never apply",
          "Analyze the grave-risk exception seriously and narrowly: return may be refused where return would expose the child to a grave risk of physical or psychological harm or place the child in an intolerable situation — proved severe violence against the child, with demonstrated failure of the home state's protections, is the kind of showing that can qualify, though courts may also consider ameliorative measures that genuinely neutralize the risk",
          "Decide custody on the merits for the German court",
          "Refuse return whenever the child prefers to stay",
          "Order return, because spousal abuse is never relevant to the child",
          "Refuse return only if the child is over twelve"],
         1,
         "Correct: B. Article 13(b) is narrow but real (Golan v. Saada confirms both its seriousness and that courts are not categorically required to examine every ameliorative measure once grave risk is found). Direct violence against the child, plus a documented failure of home-state protection, is the core case for the exception — while the court must resist converting the proceeding into a custody trial. A states the 'disfavored' slogan as an absolute the Convention text contradicts. C violates the Convention's design: return proceedings decide return, not best-interests custody. D substitutes a child's preference (a separate, age-and-maturity objection defense) for grave risk. E ignores the now well-recognized evidence that exposure to severe domestic violence, and especially violence injuring the child, bears directly on grave risk. F invents an age floor."]
      ],
      18: [
        ["In a New York divorce action, the wife earns $48,000 and the husband earns $310,000. While the case is pending, the wife moves for temporary (pendente lite) maintenance. Under the DRL's guideline-maintenance framework as applied to temporary awards, the court should:",
         ["Deny temporary maintenance because maintenance is decided only at trial",
          "Apply the statutory formula to the parties' incomes (using the income cap, with discretion to consider income above it), producing a presumptive guideline amount for the pendente lite period, adjustable where the formula yields an unjust or inappropriate result on the temporary record",
          "Award the wife half the husband's income automatically",
          "Apply the child-support percentages to the husband's income",
          "Deny relief because the wife has some income of her own",
          "Award maintenance only if the wife first proves the grounds for divorce"],
         1,
         "Correct: B. New York's post-2015 maintenance guidelines cover temporary maintenance (DRL § 240(1-b) and § 236B(5-a)): the formula combines the payor's and payee's incomes up to the statutory cap, the result is presumptive, and the court may adjust on the listed factors — the point of pendente lite relief being to preserve the status quo without a mini-trial. A contradicts the statute's express temporary provisions. C invents a 50% rule that neither the formula nor equity supplies. D reaches for the CSSA child-support percentages, a different computation for a different obligation. E ignores that the formula itself accounts for the payee's income — some income reduces, but does not erase, the award. F confuses fault-era practice with the modern no-fault, formula-driven temporary stage."],
        ["Early in a New York divorce, the husband — a surgeon earning $400,000 — controls all marital accounts. The wife, a homemaker with no separate funds, cannot retain counsel of her own choosing without an interim fee award; the husband argues fees should wait until trial, when 'who was right' is known. Under DRL § 237 and the 2010 reforms, the court should:",
         ["Deny interim fees: fee awards are exclusively end-of-case remedies",
          "Award interim counsel fees to the less-monied spouse under the rebuttable presumption that fees go to the non-monied party, so both sides can litigate on a level field — the award is made without regard to who will ultimately prevail, and final fee allocation is revisited at the end of the case",
          "Award fees only if the wife proves the husband's litigation misconduct",
          "Award the wife the same total fees the husband spends, dollar for dollar",
          "Deny fees because homemaking is not an economic contribution the statute recognizes",
          "Award fees only from the husband's separate property"],
         1,
         "Correct: B. DRL § 237(a), as amended in 2010, creates a rebuttable presumption that counsel fees be awarded to the less-monied spouse, and interim awards exist precisely so the monied spouse cannot win by attrition; the presumption can be rebutted (for example, where the less-monied spouse has ample assets), and the final accounting comes later. A states the pre-reform practice the amendments displaced. C adds a misconduct condition that belongs to sanctions and frivolous-conduct rules, not § 237. D invents a matching rule — the measure is reasonable fees for effective representation, not parity of spending. E contradicts the statute's express recognition of non-economic contributions throughout the DRL. F invents a source restriction; interim fees are paid from available (usually marital) funds."]
      ]
    },
    crim: {
      11: [
        ["Police, without a warrant, obtain from a suspect's cell-phone provider seven months of historical cell-site location records showing the phone's movements day and night, and use them to place the suspect near four robbery scenes. Under Carpenter v. United States, the acquisition of these records was:",
         ["Not a search, because the records belong to the phone company under the third-party doctrine",
          "A Fourth Amendment search: despite the third-party doctrine of Smith and Miller, individuals retain a reasonable expectation of privacy in the whole of their physical movements, and the government generally needs a warrant supported by probable cause to acquire at least seven days of historical cell-site records",
          "Not a search, because the suspect signed a service contract disclosing that records may be shared",
          "A search only because the records covered more than six months",
          "Not a search, because location data is not 'content'",
          "A search, but the evidence is admissible anyway because cell records are always reliable"],
         1,
         "Correct: B. Carpenter carves a narrow exception into the third-party doctrine: cell-site records are deeply revealing, automatically collected, and effectively retrospective surveillance of everyone's movements, so acquiring a week or more is a search requiring a warrant. A states Smith/Miller as if Carpenter had not limited them. C treats a boilerplate contract as consent to government acquisition — the Court rejected the fiction that users 'assume the risk' of this surveillance. D misstates the line: the Court held seven days is within the protected acquisition; it declined to bless shorter periods, but seven months is far past the threshold either way. E repeats the content/non-content distinction the majority found inadequate for this category. F confuses the search question with the remedy — and the good-faith issues in Carpenter itself did not convert the holding into 'always admissible.'"],
        ["A grand jury subpoenas (1) three years of a suspect's bank deposit records and cancelled checks from his bank, and (2) the numbers he dialed, recorded by the phone company's pen register over two weeks. He moves to quash both on Fourth Amendment grounds. Under United States v. Miller and Smith v. Maryland, the motion should be:",
         ["Granted as to both: financial and dialing records are private papers",
          "Denied as to both: a person takes the risk that information conveyed to third parties — checks and deposits held by the bank, numbers dialed through the phone company's equipment — will be conveyed to the government; neither category, without more, carries a reasonable expectation of privacy, and Carpenter did not disturb these holdings for ordinary business records of this kind",
          "Granted as to the bank records, denied as to the dialed numbers",
          "Denied as to the bank records, granted as to the dialed numbers",
          "Granted as to both, because Carpenter overruled Smith and Miller",
          "Denied as to both only if the subpoenas were signed by a judge"],
         1,
         "Correct: B. Miller holds bank records are the bank's business records, in which the depositor has no protected Fourth Amendment interest; Smith holds a person has no legitimate expectation of privacy in numbers dialed, which are conveyed to the phone company. Carpenter expressly declined to disturb Smith and Miller, limiting its exception to the 'deeply revealing' and automatically collected nature of cell-site location information. A states the pre-1970s intuition both cases rejected. C and D split a pair the doctrine treats alike on these facts. E overreads Carpenter, which disclaimed a wholesale overruling. F adds a judicial-signature requirement — grand-jury and administrative subpoenas for third-party records do not need one, and the Fourth Amendment objection fails on the expectation-of-privacy merits in any event."]
      ],
      15: [
        ["A defendant drives a getaway car in a bank robbery; the guard is shot and killed by his accomplice. He is tried and convicted of conspiracy to commit bank robbery and sentenced. The state then indicts him for the completed bank robbery itself, arising from the same agreement and the same taking. His double jeopardy objection to cumulative punishment for both conspiracy and the completed offense should:",
         ["Succeed: conspiracy merges into the completed crime",
          "Fail under Blockburger: conspiracy requires proof of an agreement, which the robbery does not, and robbery requires proof of a taking by force or intimidation, which conspiracy does not — each offense requires an element the other does not, so the legislature is presumed to authorize cumulative punishment (and conspiracy traditionally does not merge)",
          "Succeed, because the same evidence will be used twice",
          "Fail only because different victims were involved",
          "Succeed under Ashe collateral estoppel",
          "Fail, because double jeopardy never applies to two charges from one episode"],
         1,
         "Correct: B. Blockburger's same-elements test compares the statutory elements, not the evidence: agreement is an element of conspiracy alone; the taking is an element of robbery alone. Unlike attempt or solicitation, conspiracy does not merge into the completed offense (Iannelli; Pinkerton's background assumption), and Missouri v. Hunter confirms Blockburger is a presumption about legislative intent to cumulate. A states the merger rule for the wrong inchoate crime. C describes the same-evidence intuition the Court replaced with the elements test (Grady v. Corbin's same-conduct test was overruled in Dixon). D invents a victim distinction. E reaches for issue preclusion, which needs a prior acquittal deciding an issue — here there was a conviction. F denies the clause's core successive-punishment protection."],
        ["Six men are robbed at gunpoint during an illegal poker game. A defendant is tried for robbing the first player; the only contested issue is whether he was the masked gunman, and the jury acquits. The state then indicts him for robbing a second player at the same game, planning to prove identity with the same witnesses. Under Ashe v. Swenson, the second prosecution is:",
         ["Permitted: each victim is a separate offense",
          "Barred by collateral estoppel, a component of double jeopardy: when an issue of ultimate fact — here, whether the defendant was the gunman — has been determined by a valid final acquittal, the state cannot relitigate that issue against the same defendant in a second prosecution arising from the same episode",
          "Permitted, because the first jury may simply have been merciful",
          "Barred only if the first jury returned a special verdict",
          "Permitted, because collateral estoppel applies only in civil cases",
          "Barred, but only because the same prosecutor brought both cases"],
         1,
         "Correct: B. Ashe reads collateral estoppel into the Double Jeopardy Clause: a rational jury, on the single contested issue of identity, necessarily acquitted because the state failed to prove the defendant was the robber; the state may not 'train its big guns' on the same issue victim by victim. A states the unit-of-prosecution point while ignoring preclusion — separate offenses do not cure the relitigation of a decided ultimate fact. C invites speculation about jury lenity; the test asks what a rational jury could have grounded its verdict on, and identity was the only issue. D adds a special-verdict requirement Ashe does not impose (courts examine the whole record). E confines estoppel to civil law, contrary to Ashe itself. F focuses on prosecutorial identity rather than the decided issue."]
      ],
      18: [
        ["A jury convicts a defendant of second-degree murder. At sentencing, the judge finds by a preponderance of the evidence that the murder was committed with a firearm — a fact not charged or submitted to the jury — and on that basis raises the statutory maximum sentence from 25 years to life. Under Apprendi v. New Jersey, the sentence is:",
         ["Valid: judges have always found sentencing facts by a preponderance",
          "Invalid: other than the fact of a prior conviction, any fact that increases the penalty for a crime beyond the prescribed statutory maximum must be submitted to a jury and proved beyond a reasonable doubt — the firearm finding did exactly that",
          "Valid, because the judge's finding was announced in open court",
          "Invalid only if the defendant had no prior record",
          "Valid, because Apprendi applies only to hate-crime enhancements",
          "Invalid, because life sentences require a unanimous jury"],
         1,
         "Correct: B. Apprendi's rule is categorical: a fact (other than a prior conviction) that raises the ceiling on punishment is an element for Sixth Amendment purposes — jury, beyond a reasonable doubt. A recites the pre-Apprendi practice the case displaced (McMillan survives only for facts that do not raise the maximum). C mistakes announcement for authorization. D inverts the prior-conviction exception: a prior conviction is the one fact a judge MAY find; its absence does not create the violation — the firearm fact does. E narrows Apprendi to its facts (a hate-crime statute); the holding is trans-substantive. F adds a unanimity condition that, whatever its merits under Ramos for verdicts, is not the Apprendi defect."],
        ["A defendant is convicted of federal drug distribution. The statute provides a five-year mandatory minimum, but ten years if the defendant 'brandished' a firearm during the offense. The judge finds brandishing by a preponderance and imposes ten years, reasoning that mandatory minimums are sentencing factors for the judge. Under Alleyne v. United States, this is:",
         ["Proper, because Harris v. United States allows judges to find facts triggering mandatory minimums",
          "Improper: Alleyne overruled Harris — a fact that increases the mandatory minimum is an element that must be submitted to the jury and proved beyond a reasonable doubt, because it alters the legally prescribed range and thus the penalty itself",
          "Proper, because the jury convicted of the underlying offense",
          "Improper only if the sentence exceeded the statutory maximum",
          "Proper, because brandishing was proved by reliable evidence",
          "Improper, because all mandatory minimums are unconstitutional"],
         1,
         "Correct: B. Alleyne extends Apprendi's logic downward: facts that raise the floor are as much elements as facts that raise the ceiling, because both fix the legally authorized punishment range; Harris's contrary holding did not survive. A cites the overruled case. C treats the base conviction as a substitute for the element finding — the brandishing fact itself was never the jury's. D states the pre-Alleyne view that only the maximum matters. E confuses evidentiary reliability with the constitutional allocation of fact-finding and burden of proof. F overshoots: mandatory minimums are valid when their triggering facts are proved to a jury."]
      ]
    },
    busassoc: {
      10: [
        ["A Delaware corporation's balance sheet shows no 'surplus' — its stated capital exceeds its net assets — but it earned a clear net profit in the current fiscal year and in the year just ended. The board wishes to pay a cash dividend. Under DGCL § 170's 'nimble dividends' rule, the board may:",
         ["Pay nothing: no surplus means no lawful dividend, ever",
          "Pay a dividend out of the net profits for the current and/or the preceding fiscal year, notwithstanding the absence of surplus — § 170(a) expressly authorizes 'nimble' dividends from recent profits, though the board may not impair capital beyond what the statute allows",
          "Pay a dividend only after revaluing assets upward to create surplus on paper",
          "Pay any amount, because current profits erase all capital rules",
          "Pay a dividend only with unanimous stockholder approval",
          "Pay a dividend only if the corporation also repurchases shares"],
         1,
         "Correct: B. Section 170(a) gives Delaware corporations two lawful sources: surplus, or — if there is no surplus — net profits for the fiscal year in which the dividend is declared and/or the preceding fiscal year. The 'nimble dividend' is the classic exam point precisely because it contradicts the surplus-only intuition. A states the rule for states without the nimble-dividend clause. C reaches for revaluation surplus (recognized in Delaware in Klang for certain purposes) as a requirement, which it is not — the profits route is independent. D drops the capital-impairment limits that still bind the board. E invents a stockholder-vote requirement for ordinary dividends, a board prerogative. F confuses dividends with § 160 repurchases, which have their own capital rules."],
        ["Directors of a Delaware corporation, relying in good faith on a treasurer's report and the corporation's audited books showing ample surplus, declare a dividend. The books were later shown to be fraudulently falsified by the treasurer; in truth there was no surplus and capital was impaired. Stockholders sue the directors personally for the unlawful dividend under DGCL § 174. The directors' best defense is:",
         ["That directors are never liable for dividends once declared",
          "The statutory reliance defense: § 174 liability attaches to willful or negligent violations, and directors who in good faith relied on the corporation's records and on officers' and experts' reports reasonably believed proper (§§ 172–173) are protected — good-faith reliance on the books negates the negligence the statute requires",
          "That the stockholders approved the dividend by accepting it",
          "That the corporation's charter eliminates all monetary liability, including § 174 claims",
          "That only the treasurer can be liable for any dividend problem",
          "That § 174 was repealed by the business judgment rule"],
         1,
         "Correct: B. Section 174 makes directors jointly and severally liable for willful or negligent unlawful dividends or repurchases, but § 172 expressly protects a director who relies in good faith on corporate records and on information and reports of officers and experts selected with reasonable care — on these facts, the falsified books were the treasurer's fraud, not the directors' negligence. A overstates director immunity in the teeth of the statute. C invents a ratification-by-receipt defense; the claim belongs to the corporation and its creditors. D overreads § 102(b)(7): charter exculpation cannot eliminate liability for acts not in good faith and does not erase the § 174 statutory scheme for capital impairment. E ignores that liability turns on each director's own willfulness or negligence. F confuses a common-law standard of review with a statutory liability provision it does not repeal."]
      ],
      15: [
        ["A Delaware corporation's charter is silent about dissolution votes. The board adopts a resolution certifying that dissolution is advisable and submits it to stockholders. Holders of 62% of the outstanding shares vote in favor; the rest do not vote. Under DGCL § 275, the dissolution is:",
         ["Defective: dissolution requires a unanimous stockholder vote",
          "Effective: § 275 requires board action declaring dissolution advisable plus the affirmative vote of a majority of the outstanding stock entitled to vote — 62% of the outstanding shares satisfies it (a charter could demand more, but this one does not)",
          "Defective, because a majority of votes cast is required and abstentions count as no votes",
          "Effective only if the corporation first pays all creditors in full",
          "Defective, because the board must also obtain a court decree",
          "Effective only if the Secretary of State approves the business merits"],
         1,
         "Correct: B. Section 275(a)–(b) sets the default: board resolution plus a majority of the outstanding stock; the certificate of dissolution then follows. A invents unanimity. C confuses 'majority of the outstanding shares' with 'majority of votes cast' — here 62% of outstanding clears the correct test even before the confusion matters, and the stated rule is the outstanding-shares one. D imports a payment condition that belongs to the winding-up and claims process (§§ 278–282), not to the validity of the dissolution vote. E confuses voluntary § 275 dissolution with judicial dissolution under § 226 or § 273. F misdescribes the Secretary of State's ministerial filing role."],
        ["Two siblings each own 50% of a New York close corporation running a profitable bakery business. For six years, the brother — president and sole director — has paid himself a salary triple the market rate, excluded the sister from all information and employment, and refused every dividend while the corporation accumulates cash. The sister petitions for judicial dissolution under BCL § 1104-a. Her strongest showing is:",
         ["That 50/50 deadlock alone compels dissolution under § 1104-a",
          "Oppression: those controlling the corporation have engaged in oppressive conduct defeating her reasonable expectations as a shareholder — a return on investment through dividends or salary and a meaningful role — judged against the expectations she held when she invested and those that developed; the court must also consider whether alternative relief short of dissolution can protect her (Matter of Kemp & Beatley)",
          "That any unfairness in a family business is oppression",
          "That dissolution is automatic once a petition is filed by a 20% holder",
          "That the brother's salary is a federal securities violation",
          "That she is entitled to dissolution because the bakery is profitable"],
         1,
         "Correct: B. Section 1104-a (20% holders of a non-public corporation) authorizes dissolution for illegal, fraudulent, or oppressive conduct; Kemp & Beatley defines oppression as conduct that substantially defeats the minority holder's reasonable expectations — here, shut out from salary, dividends, information, and office while the controlling holder extracts the return through an inflated salary. The court weighs less drastic remedies (a compelled buyout under § 1118 is the usual alternative). A reaches for § 1104 deadlock dissolution, a different section with different predicates (and 50/50 ownership alone is not 'oppression'). C dilutes the standard into general unfairness. D confuses standing (20%) with entitlement. E changes the body of law. F inverts the equities — profitability strengthens the buyout alternative rather than compelling dissolution."]
      ],
      17: [
        ["A Delaware stockholder sends a § 220 demand, under oath and by a signed letter to the registered office, stating she wants to investigate whether the board mismanaged a failed product launch, and asking for the board minutes. She owns 40 shares and attaches her brokerage statement. The corporation refuses, arguing she has shown no evidence anything went wrong. Under § 220 and Seinfeld v. Verizon, the demand is:",
         ["Defective: a stockholder must prove actual wrongdoing before inspecting anything",
          "Proper in form, and her purpose — investigating mismanagement — is a proper purpose if she shows, by a preponderance, some evidence to suggest a credible basis from which the court can infer possible mismanagement warranting investigation; she need not prove wrongdoing itself, and the credible-basis standard is the lowest possible burden of proof",
          "Defective, because 40 shares is below the § 220 minimum holding",
          "Defective, because board minutes are never inspectable",
          "Proper, and it entitles her to every document in the corporation's files",
          "Defective, because the demand must be sent by the stockholder's attorney"],
         1,
         "Correct: B. Section 220 requires a written demand under oath stating a proper purpose and the records sought, with documentary evidence of beneficial ownership; investigating credible mismanagement is the paradigmatic proper purpose, and Seinfeld fixes the burden: some evidence suggesting a credible basis to infer possible mismanagement — expressly not proof of wrongdoing, and not a fishing license for the whole file room either (inspection is confined to records essential to the purpose). A demands the conclusion of the investigation as its admission ticket. C invents a share minimum § 220 does not contain. D is wrong: board minutes are the classic first category produced. E overstates the scope (Thomas & Betts essential-and-sufficient standard). F invents a counsel requirement — an attorney may sign as agent, but need not."],
        ["After a proper § 220 demand to investigate a restatement, a corporation produces board minutes and the audit committee's slide decks. The stockholder also demands the CEO's personal emails for three years and the entire accounting department's inbox archive, arguing they 'might' contain relevant material. Under § 220 doctrine (Thomas & Betts; Wal-Mart v. Indiana Electrical Workers), the additional production should be:",
         ["Ordered in full: a proper purpose opens the entire archive",
          "Denied as framed: inspection is limited to books and records that are essential and sufficient to the stated purpose — formal board materials are the starting point, and emails or sweeping archives are ordered only where the formal record is inadequate and the stockholder shows the specific materials are necessary to the investigation",
          "Denied, because emails can never be books and records",
          "Ordered, because the corporation's refusal proves consciousness of guilt",
          "Denied, because the restatement is a federal matter outside § 220",
          "Ordered in full if the stockholder pays the search costs"],
         1,
         "Correct: B. Section 220 is a scalpel, not a harvester: the stockholder must show each category sought is essential to the proper purpose, and Delaware courts start with formal board materials, reaching officer emails only on a showing that the formal record will not serve (the Wal-Mart litigation shows both that emails CAN be within § 220 and how demanding the necessity showing is). A converts proper purpose into general discovery, which § 220 is not. C states an absolute the cases reject. D treats a scope objection as an admission — the burden framework, not inference, governs. E confuses subject matter: a Delaware stockholder's state-law inspection right plainly can investigate a restatement. F invents a cost-shifting key to unlock scope."]
      ]
    }
  };

  /* Push the new questions into the real banks (appended — existing indices,
     and therefore every existing memory hook, are untouched). */
  var NEWQ_KEYS = [];
  Object.keys(NEWQ25).forEach(function (sid) {
    var bankName = CHQ[sid]; var bank = null;
    try { bank = window[bankName]; } catch (e) {}
    if (!bank) return;
    Object.keys(NEWQ25[sid]).forEach(function (ch) {
      if (!bank[ch]) bank[ch] = [];
      var startIdx = bank[ch].length;
      NEWQ25[sid][ch].forEach(function (q, i) { bank[ch].push(q); NEWQ_KEYS.push(sid + ":" + ch + ":" + (startIdx + i)); });
    });
  });


  /* ==========================================================================
     ITEM 1b — 3 NEW HAND-WRITTEN INTEGRATED QUESTION SETS, in the exact
     SIM_IQS format (title, facts, subjects, qs with kind one/two/short).
     Pushed into window.SIM_IQS, so the simulator itself deals them.
     ========================================================================== */
  var NEWSIM25 = [
    { title: "The Hudson Valley Cider Contract",
      facts: "Orchard Lane Cooperative LLC, a New York limited liability company whose two members are a New York citizen and a Vermont citizen, agreed to sell 40,000 gallons of apple cider concentrate to Bay State Bottling Corp., a Massachusetts corporation with its principal place of business in Boston. Orchard Lane's signed quotation stated quantity, price per gallon, and delivery in October. Bay State's purchase-order acknowledgment, signed and returned the same week, repeated quantity and price but added two terms: 'All disputes shall be litigated exclusively in the courts of Massachusetts,' and a clause raising the price 4% if fuel costs rose. Orchard Lane shipped in October without objecting to the acknowledgment. The concentrate arrived with a sugar content (Brix) well below the contract specification. Bay State used about 5% of the concentrate in a test run, discovered the defect, promptly notified Orchard Lane, and refused the rest. Orchard Lane sues Bay State in the United States District Court for the Southern District of New York for the price of the full shipment; Bay State counterclaims for breach and moves to dismiss for lack of personal jurisdiction, pointing to the Massachusetts forum clause, and argues it owes nothing because the goods were defective.",
      subjects: ["Contracts", "Civil Procedure"],
      qs: [
        { kind: "one", prompt: "Under UCC § 2-207, the Massachusetts forum-selection clause in Bay State's acknowledgment:",
          options: ["Became part of the contract automatically, because any signed acknowledgment term enters the deal",
            "Did not become part of the contract if it materially alters the deal — a forum-selection clause that forces a party to litigate in a distant forum is the kind of term that causes unfair surprise and is treated as a material alteration, so it drops out under § 2-207(2)(b)",
            "Destroyed the contract entirely, converting the acknowledgment into a counteroffer",
            "Became part of the contract because Orchard Lane shipped the goods without objecting"],
          correct: 1,
          expl: "Between merchants, additional terms in an acceptance enter under § 2-207(2) unless they materially alter the contract; clauses that change the forum and shift litigation burdens are classic material alterations (like the arbitration and warranty-disclaimer examples in the comments). Shipping without objection matters to the objection prong, but material alteration excludes the term regardless. The acknowledgment still operated as an acceptance under § 2-207(1) — it was not expressly conditional — so a contract exists on the agreed terms plus UCC gap-fillers." },
        { kind: "one", prompt: "Bay State's use of about 5% of the concentrate in a test run, before discovering the low Brix, most likely:",
          options: ["Bars any rejection or revocation, because any use is an acceptance of the whole shipment",
            "Does not by itself defeat revocation of acceptance: if the nonconformity substantially impairs the value of the lot to Bay State and Bay State revokes within a reasonable time after discovery, its earlier test use — a reasonable inspection step — does not amount to an act inconsistent with revocation under § 2-608",
            "Converts the sale into an installment contract governed by the substantial-impairment standard of § 2-612",
            "Waives the defect, because inspection is the buyer's only remedy"],
          correct: 1,
          expl: "Rejection requires a timely rejection after a reasonable opportunity to inspect; a limited test run IS inspection. If the defect was not reasonably discoverable by that inspection and substantially impairs value, the buyer may revoke acceptance within a reasonable time after discovering the ground — § 2-608(2) bars revocation only by a substantial change in the goods not caused by their defects, and acts truly inconsistent with the seller's ownership. A single-delivery sale is not an installment contract, and inspection preserves rather than waives rights." },
        { kind: "two", prompt: "Which TWO statements about the federal action are correct?",
          options: ["Diversity is measured through the LLC's members: Orchard Lane is a citizen of New York and Vermont, so complete diversity against a Massachusetts defendant exists if the amount in controversy exceeds $75,000",
            "Orchard Lane is a citizen only of New York, its state of organization, so the Vermont member is irrelevant",
            "If the forum-selection clause had entered the contract, a court could enforce it by transferring or dismissing in favor of the Massachusetts forum under the Atlantic Marine framework",
            "The forum-selection clause supplies federal subject-matter jurisdiction by itself"],
          corrects: [0, 2],
          expl: "An LLC takes the citizenship of every member (Carden; Americold), so the cooperative is a citizen of New York and Vermont; both differ from Massachusetts, and a 40,000-gallon commercial price comfortably exceeds $75,000. A valid forum clause does not create jurisdiction, but under Atlantic Marine a court gives it controlling weight in the § 1404(a) / forum non conveniens analysis, considering only public-interest factors. Here the clause never entered the contract under § 2-207, so it cannot carry the motion." },
        { kind: "short", prompt: "In two or three sentences, explain why Bay State's acknowledgment did not prevent a contract from being formed even though it added terms Orchard Lane never signed.",
          model: "Under UCC § 2-207(1), a definite and seasonable expression of acceptance operates as an acceptance even though it states additional or different terms, unless it is expressly made conditional on the offeror's assent to those terms. Bay State's acknowledgment accepted quantity and price and was not expressly conditional, so a contract formed on the parties' agreed terms; the added terms are then tested separately under § 2-207(2), and the materially altering forum clause drops out." }
      ] },
    { title: "The Night-Shift Warehouse Fire",
      facts: "Meridian Logistics operates a distribution warehouse in New Jersey. State safety regulations require functioning backup alarms on all forklifts. Meridian's maintenance supervisor, Dana Ruiz, knew for three weeks that the alarm on Forklift 7 was disconnected and twice wrote 'alarm still out — parts ordered' in the warehouse maintenance log, a record Meridian's staff update after every shift as part of regular operations. One night, Forklift 7, driven by an employee backing out of a loading bay, struck and seriously injured another employee, Tomas Reed, who was walking behind it carrying a scanner. After the accident, Meridian reconnected the alarm, installed cameras in the loading bays, and retrained all drivers. Reed sues Meridian in federal court. At trial, Meridian's operations manager testifies: 'Nothing more could reasonably have been done to make that bay safe.' Reed offers (a) the maintenance log, (b) Ruiz's log entries, and (c) evidence of the post-accident alarm reconnection, camera installation, and retraining.",
      subjects: ["Torts", "Evidence"],
      qs: [
        { kind: "one", prompt: "The evidence of Meridian's post-accident measures (reconnecting the alarm, adding cameras, retraining) is:",
          options: ["Admissible to prove negligence, because it shows safer measures were feasible",
            "Inadmissible under Rule 407 to prove negligence or culpable conduct, but potentially admissible for another purpose — here, to impeach the operations manager's testimony that nothing more could reasonably have been done, and to prove feasibility of precautionary measures if Meridian disputes it",
            "Inadmissible for every purpose, because Rule 407 is an absolute bar",
            "Admissible only if Reed first proves the measures were ordered by a regulator"],
          correct: 1,
          expl: "Rule 407 excludes subsequent remedial measures when offered to prove negligence, culpable conduct, a defect, or the need for a warning — but expressly permits them for other purposes, such as impeachment or, if disputed, proving ownership, control, or feasibility. The manager's blanket testimony opens both doors: the measures contradict 'nothing more could be done' and show the precautions were feasible. The exclusion is purpose-specific, not absolute, and needs no regulator involvement." },
        { kind: "one", prompt: "The maintenance log and Ruiz's entries in it are best analyzed as:",
          options: ["Inadmissible hearsay with no applicable exception",
            "Admissible on two independent tracks: the log itself qualifies as a business record under Rule 803(6) if a custodian or certification establishes it was made at or near the time, from information transmitted by someone with knowledge, kept in the course of regularly conducted activity as a regular practice; and Ruiz's entries, statements by Meridian's employee on a matter within the scope of her employment made while employed, are also statements of an opposing party under Rule 801(d)(2)(D)",
            "Admissible only if Ruiz testifies and is cross-examined about them",
            "Inadmissible because they are self-serving for Meridian"],
          correct: 1,
          expl: "The log fits the classic 803(6) pattern — shift-by-shift entries made as a regular practice of a regular activity — and 902(11)/(13) certification can substitute for a live custodian. Ruiz's entries independently qualify as opposing-party statements: she was Meridian's agent speaking on a matter within the scope of her duties (equipment condition) during the employment. 'Self-serving' is not a hearsay objection; and a business record does not need its author on the stand when the foundation is laid by certification or other qualified witness." },
        { kind: "two", prompt: "Which TWO statements about Reed's negligence case are correct?",
          options: ["Violation of the state backup-alarm regulation can supply the standard of care under negligence per se if Reed is within the class of persons the regulation protects and the harm is the kind it was designed to prevent, subject to the jurisdiction's treatment of regulatory violations as conclusive or as evidence of negligence",
            "Reed must rely on res ipsa loquitur, because he cannot identify any specific negligent act",
            "Meridian's knowledge, documented for three weeks before the accident, is evidence of breach independent of the regulation",
            "Because Reed is Meridian's employee, his only possible defendant is the forklift driver personally"],
          corrects: [0, 2],
          expl: "Negligence per se borrows the regulatory standard where the plaintiff and the harm match the regulation's protective purpose — employees in loading bays and struck-by collisions are squarely within a backup-alarm rule's design — though jurisdictions differ on whether the violation is negligence itself or merely evidence of it. The three weeks of documented knowledge independently proves breach of the ordinary reasonable-care standard, so res ipsa (a doctrine for unexplained accidents) is unnecessary. Workers' compensation exclusivity, a real-world overlay, is a statutory compensation scheme question; it does not change the negligence and evidence analysis the question tests, and the driver is not the 'only' conceivable defendant in the tort analysis." },
        { kind: "short", prompt: "In two or three sentences, explain why the jury may hear about the post-accident camera installation to impeach the operations manager but not as direct proof that Meridian was negligent.",
          model: "Rule 407 bars subsequent remedial measures as proof of negligence because the law does not want to discourage safety improvements or invite the inference that taking precautions admits fault. The same evidence may still be admitted for a genuinely different purpose: the manager testified that nothing more could reasonably have been done, and the measures directly contradict that testimony and, if disputed, show that precautions were feasible — impeachment and feasibility are the purposes Rule 407 expressly preserves." }
      ] },
    { title: "The Family Diner on Route 9",
      facts: "In 2016, Marco and Elena Reyes, then married, formed Reyes Diner LLC in New York to operate a diner. Marco holds a 60% membership interest and is the managing member; Elena holds 40%. The LLC bought the diner building in its own name. The written operating agreement says nothing about selling real property or about transfers between members and relatives. In 2025, Elena filed for divorce in New York. Two months later, without telling Elena, Marco signed a contract in the LLC's name selling the diner building to his brother Luis for $410,000; a broker later valued the building at $690,000. Luis knew about the divorce and knew Elena objected to any sale. The divorce court must now classify and distribute the marital property, and Elena asks the court to address the building sale. Marco argues the building 'is not marital property at all' and that as managing member he could sell it as he pleased.",
      subjects: ["Business Associations", "Family Law"],
      qs: [
        { kind: "one", prompt: "Marco's authority and conduct as managing member are best analyzed as:",
          options: ["Unimpeachable: a managing member's statutory authority ends all inquiry",
            "Marco had apparent authority to bind the LLC in ordinary operations, but selling the LLC's principal real asset to his own brother at roughly 60% of its value, in secret, during the divorce, is self-dealing that breaches his fiduciary duties of loyalty and care to the LLC and to Elena as a member — managing-member authority is not a license for interested transactions at unfair prices",
            "A breach only if the operating agreement expressly forbade real-estate sales",
            "Proper, because a 60% member outvotes a 40% member on all questions"],
          correct: 1,
          expl: "Under New York's LLC Law, a managing member is an agent of the LLC for apparently carrying on its business in the usual way, but fiduciary duties constrain how that authority is used: a secret, below-market sale of the company's main asset to the manager's brother is the paradigm of disloyal self-dealing, reviewed for fairness rather than protected by the business judgment rule. Silence in the operating agreement does not authorize interested transactions, and majority ownership does not erase duties owed to the minority member." },
        { kind: "one", prompt: "In the divorce, the diner building itself is:",
          options: ["Marital property that the court will award directly to Elena",
            "Not itself marital property: the building belongs to the LLC, a separate entity; what Marco and Elena acquired during the marriage are their membership interests, which are marital property subject to equitable distribution — the court distributes the interests (or their value), it does not deed the LLC's building to a spouse",
            "Marco's separate property, because he is managing member",
            "Exempt from distribution because it is business property"],
          correct: 1,
          expl: "Equitable distribution reaches the spouses' property; the membership interests acquired during the marriage are marital property, but the LLC's assets belong to the entity. Courts value and distribute the interests — often awarding the business interest to the operating spouse with a distributive award to the other — rather than transferring entity assets directly. Business property is not exempt; a professional practice or business interest is a standard distributable asset under DRL § 236B." },
        { kind: "two", prompt: "Which TWO statements about the sale to Luis are correct?",
          options: ["The transfer bears the marks of dissipation of marital assets — a sale for far less than fair value, in secret, after the divorce was filed — so the court may charge the wasted value back to Marco in the distribution, crediting Elena's share with the loss",
            "Luis is necessarily protected as a bona fide purchaser, so the sale cannot be examined",
            "Because Luis knew of the divorce and of Elena's objection, and paid far below market value, he is poorly positioned as a good-faith purchaser for value, and the transfer is vulnerable to being set aside or charged against Marco",
            "Elena's only remedy is a separate plenary fraud action after the divorce ends"],
          corrects: [0, 2],
          expl: "New York courts treat a spouse's secret transfer of marital value for inadequate consideration during a pending divorce as dissipation or a fraudulent conveyance as to the other spouse's distributive rights; the standard cure within the divorce is to charge the dissipating spouse with the lost value. Luis's knowledge of the divorce and objection, plus the steep discount, defeat bona fide purchaser protection, which requires good faith, value, and lack of notice. The divorce court can address the transfer within the action; a separate suit is not Elena's only route." },
        { kind: "short", prompt: "In two or three sentences, explain why the divorce court will focus on the LLC membership interests rather than simply awarding Elena the diner building.",
          model: "The building is owned by Reyes Diner LLC, a juridical entity separate from its members; the spouses own membership interests, not the building. Property acquired during the marriage — here, both spouses' interests — is marital property subject to equitable distribution, so the court values and distributes the interests (or offsets their value with other assets or a distributive award), leaving the LLC's title to its own asset undisturbed unless the transfer itself is set aside." }
      ] }
  ];
  try { if (window.SIM_IQS) NEWSIM25.forEach(function (s) { window.SIM_IQS.push(s); }); } catch (e) {}

  /* ==========================================================================
     ITEM 2a — 12 NEW HAND-WRITTEN QUESTION HOOKS (the Memory Book's real
     systems: Substitute Word for the stem's term, the Link picture from the
     stem's facts to the correct answer, the correct letter pictured by its
     Alphabet Word — A ape, B bean, C sea, D dean, E eel, F half — and one
     picture per distractor). Keyed to real bank questions and resolved
     against the live bank at render time, like the features21 hooks, so a
     hook can never drift away from its question.
     ========================================================================== */
  var HOOKS25 = [
    { q: "evidence:5:0", term: "Dying declaration — the two locks",
      sub: "DYING DECLARATION — picture a heavy hospital door with TWO padlocks. Lock one: the speaker must believe death is IMMINENT (a settled expectation, not just pain). Lock two: the case must be a HOMICIDE prosecution or a CIVIL case. Both locks must open or the statement stays outside.",
      link: "Dario lies bleeding, telling the officer 'Nils shot me.' He looks bad — but nobody has shown he believed he was dying, so lock one stays shut. And the charge is ATTEMPTED murder: Dario lived, so it is not a homicide case — lock two stays shut too. The door never opens. Dario then refuses to testify even after the judge orders him — that refusal is exactly FRE 804(a)(2) unavailability. The statement's real hope is the excited-utterance door (803(2)), with a Confrontation Clause check — which is what the correct answer says.",
      lp: "B is a BEAN: a bean in a nurse's cap rattles both padlocks, finds them shut, and points down the hall to the 803(2) door instead.",
      wrong: { 0: "Death required: a coffin stands at the door demanding Dario die first — the rule needs only unavailability plus belief of imminent death; the declarant need NOT die.",
               2: "Nearly died is enough: a bandage argues 'close call!' — near-death is not the settled belief of imminent death, and the case-type lock is still shut anyway.",
               3: "Not unavailable: Dario folds his arms and refuses AFTER a court order — a clearer picture of 804(a)(2) unavailability does not exist.",
               4: "Rule 807 automatic: a skeleton key labeled RESIDUAL melts in the lock — 807 is a demanding last resort, never automatic.",
               5: "Confrontation bars all circumstances: a wall slams across the whole hallway — if the statement is non-testimonial or fits the excited-utterance path with the Clause satisfied, the wall has a gate." } },
    { q: "evidence:13:0", term: "Former testimony — the replayed tape",
      sub: "FORMER TESTIMONY — picture a VIDEOTAPE of the first trial. It may be replayed in the second trial only if (1) the witness truly cannot be there now, and (2) the other side already had its chance to cross-examine on the SAME issues with the SAME motive.",
      link: "The eyewitness testified under oath at trial one and the defense cross-examined her hard about distance and eyesight — the very issues that matter. The jury hung. Now she has moved abroad for good; the prosecution shows documented, genuine efforts and still cannot compel her back. Unavailability: real. Prior chance to cross, same motive: real. Press PLAY — the tape comes in under 804(b)(1).",
      lp: "B is a BEAN: a bean wearing a prosecutor's tie presses PLAY on the old trial tape while the empty witness chair sits draped with a foreign flag.",
      wrong: { 0: "Death required: a tombstone demands to be wheeled in — 804(a) lists five roads to unavailability; death is only one.",
               2: "Hung jury kills it: the first jury's empty verdict form flutters — a mistrial does not erase sworn, cross-examined testimony.",
               3: "Defense must stipulate: the bean asks the defense for permission — admissibility is the judge's call under the rule, not the opponent's gift.",
               4: "Crawford bars it: a constitutional padlock hangs open — Crawford is SATISFIED by the prior opportunity for cross-examination.",
               5: "Statement against interest: the tape is mislabeled with the wrong exception's sticker — former testimony has its own rule, 804(b)(1)." } },
    { q: "conlaw:14:0", term: "Heller — the locked, useless gun",
      sub: "HELLER — picture a handgun inside a home, wearing a heavy padlock through its trigger, unloaded, while a burglar climbs through the window. A right that can never be USED at the moment it exists for is no right at all.",
      link: "The state orders every handgun owner to keep the weapon unloaded and trigger-locked AT ALL TIMES, with no exception for a ready self-defense gun. Picture the homeowner fumbling with the lock in the dark — the law has made the protected arm useless for the core lawful purpose Heller named: self-defense in the home. That is the exact D.C. law Heller struck down. The challenge wins.",
      lp: "A is an APE: an ape in a nightshirt snaps the padlock off the home-defense handgun and stamps the statute UNCONSTITUTIONAL.",
      wrong: { 1: "Military arms only: a soldier salutes the ape away — Heller protects arms in common use for lawful purposes; the handgun is the quintessential one.",
               2: "Safe storage always lawful: a sponge label reading PRESUMPTIVELY LAWFUL is pasted over the whole statute — Heller's list of longstanding regulations never blessed a rule that destroys the right's core.",
               3: "All regulation unconstitutional: the ape smashes every gun law in sight — Heller itself preserved felon bans, sensitive-place rules, and more.",
               4: "Binds only the federal government: a fence labeled FEDERAL ONLY collapses — McDonald incorporated the right against the states.",
               5: "Intermediate scrutiny: a balance scale tips politely — Heller did not decide the case by means-end scrutiny; a law destroying the core right fails outright." } },
    { q: "conlaw:11:0", term: "Brandenburg — imminent means NOW",
      sub: "IMMINENT — picture a lit fuse. Brandenburg protects speech until the fuse is inches from the powder: the lawless action must be ABOUT TO HAPPEN and LIKELY to happen. A fuse that might reach the powder next month, maybe, if something else happens first, is not imminent.",
      link: "The speaker shouts: 'The draft board meets NEXT MONTH. When that day comes, we should be ready to burn that building IF they take our boys.' See the fuse: it is a month long, and it is tied in a conditional knot — IF. Nobody moves; nothing happens. That is advocacy of lawless action at an indefinite future time, the exact speech Brandenburg and Hess protect. The prosecution fails at the first prong.",
      lp: "A is an APE: an ape in a park ranger's hat holds up the month-long knotted fuse and stamps the charge DISMISSED.",
      wrong: { 1: "Violent advocacy never protected: a 1950s Dennis-era gavel smashes the fuse — that categorical rule is what Brandenburg replaced.",
               2: "Intent to persuade is enough: the ape points at the speaker's eager face — wanting to persuade is not inciting IMMINENT action likely to occur.",
               3: "Only the park saves him: the ape sits on a park bench claiming the grass did it — the forum is not the test; imminence is.",
               4: "Fighting words: two boxers climb out of the speech bubble — fighting words are face-to-face personal insults, not a political conditional threat to a crowd.",
               5: "Party membership required: a membership card flutters by — Brandenburg protects the speech, whoever speaks it." } },
    { q: "property:13:0", term: "Race-notice — win BOTH races",
      sub: "RACE-NOTICE — picture TWO finish lines. The later buyer must win both: be a bona fide purchaser with NO NOTICE (the innocence race) AND record FIRST (the courthouse race). Lose either race, lose the land.",
      link: "O sells Blackacre to A, who leaves his deed in a drawer. O sells the same land again to B, who pays full value, knows nothing of A, and records the same day. Watch B: he crosses the innocence line clean — value paid, no notice — and then wins the sprint to the recorder's office. A, first in time, loses because the statute protects the innocent buyer who records first.",
      lp: "A is an APE: an ape in running spikes, deed in hand, breaks both finish-line tapes while A's deed sleeps in a drawer.",
      wrong: { 1: "First in time always wins: a grandfather clock insists the drawer deed rules — that is the common-law baseline the recording act displaces.",
               2: "Duty to interrogate O: the ape cross-examines the seller with a microphone — B's protection turns on absence of notice, not on grilling his grantor.",
               3: "Possession condition: the ape checks whether A moved in — possession matters to inquiry notice, not as an extra element of B's statutory win.",
               4: "Split the land: a saw cuts Blackacre in half — courts do not apportion title by value contributed.",
               5: "Notarized drawer deed: a notary stamp gleams on the unrecorded deed — acknowledgment makes a deed recordable; it is not recording." } },
    { q: "property:8:0", term: "The unborn widow (RAP)",
      sub: "UNBORN WIDOW — picture a wedding photograph with the bride's face BLANK. 'A's widow' need not be the wife A has today; A might marry someone not yet born when the will took effect. The Rule Against Perpetuities judges the blank face, not the current one.",
      link: "The will leaves land to A for life, then to A's WIDOW for life, then to A's issue living at the widow's death. Freeze the photo: the bride's face is blank because she might be a woman born after the testator died. Her life is not a life in being, so the issue's remainder might vest more than 21 years after every life in being is gone. The Rule strikes at creation, on possibilities — the remainder is void.",
      lp: "A is an APE: an ape in a bow tie holds the wedding photo with the blank-faced bride and stamps the remainder VOID.",
      wrong: { 1: "Widow must be W1: the current wife's face is glued into the photo — the doctrine forbids exactly that assumption.",
               2: "Remainders to issue exempt: a banner reads ISSUE EXEMPT — no such exemption exists.",
               3: "Every life-estate plan void: the ape voids the whole family album — fixed measuring lives make ordinary plans the Rule's safest structures.",
               4: "99-year period: a calendar with 99 pages flaps — the period is lives in being plus 21 years, not a fixed 99.",
               5: "Void only if A actually remarries: a fortune-teller waits to see what happens — the Rule judges what MIGHT happen at creation, never wait-and-see at common law." } },
    { q: "family:9:0", term: "Income shares — combine, then split",
      sub: "INCOME SHARES — picture TWO paychecks dropped into ONE pot. The schedule reads the pot's total and names the children's price; then the pot is split by percentage — each parent owes his or her PRO-RATA share of the combined pot, not a percentage of his own paycheck alone.",
      link: "Father earns $90,000; mother earns $36,000; two children live with mother. Drop both checks in the pot: $126,000 combined. The schedule gives the two-child obligation for that combined income. Father's share of the pot is about 71% — so he pays about 71% of the combined obligation (with the schedule's build-ins and add-ons handled as the model directs). He does not pay a percentage of his $90,000 alone — that is New York's different machine.",
      lp: "A is an APE: an ape in an apron stirs the one big pot with both paychecks in it and ladles out the father's pro-rata share.",
      wrong: { 1: "Percentage of his income alone: the mother’s paycheck is tossed out of the pot — in income-shares states her income is half the recipe.",
               2: "Half the receipts: the ape demands a shoebox of receipts — the discarded pre-guideline expense audit.",
               3: "New York's model everywhere: a map shows all fifty states colored NY — New York's percentage-of-obligor model is the minority approach.",
               4: "Mother's shortfall: a budget with a hole in it is presented as the measure — needs-based support is what guidelines replaced.",
               5: "50/50 split: the ape saws the pot in half — equal splits ignore the pro-rata percentages the model is built on." } },
    { q: "family:4:0", term: "UCCJEA home state — six months or nothing",
      sub: "HOME STATE — picture a child's suitcase with a SIX-MONTH calendar wrapped around it. The state where the child lived with a parent for six straight months right before filing is the home state, and it goes first. Two days unpacks nothing.",
      link: "Mother and child lived in Ohio seven months — the suitcase calendar is full. Mother drives to Georgia and files TWO DAYS after arriving, claiming Ohio is 'too slow.' Two days is not six months; Georgia is not the home state; and 'too slow' is not the emergency (mistreatment or abandonment) that buys even temporary emergency jurisdiction. Georgia has no authority at this point.",
      lp: "A is an APE: an ape in a judge's robe holds the seven-month Ohio calendar in one hand and a two-day Georgia sticky note in the other — and files the sticky note in the trash.",
      wrong: { 1: "Presence is enough: the suitcase sits on Georgia soil claiming the soil decides — the pre-UCCJA presence rule the Act abolished.",
               2: "First to file wins: two courthouse doors race — filing order matters only between states that actually have jurisdiction.",
               3: "Emergency ripens in two days: a two-day hourglass claims to grow into permanent jurisdiction — emergency jurisdiction stays temporary and cannot ripen this way.",
               4: "Georgia may presume Ohio declines: the ape stamps Ohio's file DECLINED without asking Ohio — inconvenient-forum declination is Ohio's decision to make.",
               5: "Support instead under UCCJEA: the ape swaps a custody gavel for a support calculator — support belongs to UIFSA, not the custody Act." } },
    { q: "crim:15:0", term: "Felony murder swallows its felony (Harris)",
      sub: "SWALLOW — picture a big fish (FELONY MURDER) whose belly is exactly the shape of the little fish (the ROBBERY) inside it. If the big offense needs no proof beyond the little one, the little one's acquittal leaves nothing lawful to prosecute.",
      link: "The jury acquitted him of the liquor-store robbery. The state returns with felony murder from the SAME robbery — the clerk's heart attack during the holdup. Open the big fish: inside is only the robbery, plus a death that occurred within it. Under Harris v. Oklahoma and Brown v. Ohio, felony murder predicated on that robbery requires no proof beyond the robbery itself for successive-prosecution purposes — the acquitted lesser offense cannot be re-prosecuted wearing the greater offense's coat. Barred.",
      lp: "F is a HALF: picture HALF of a courthouse door swinging shut — the second prosecution gets only half a door, and it is closed. (F's Alphabet Word is 'half' — see the half-door and remember F.)",
      wrong: { 0: "Blockburger satisfied mechanically: a clerk counts elements on an abacus and smiles — Harris refuses the mechanical count where the greater offense, as prosecuted, needs no proof beyond the lesser.",
               1: "Dual sovereignty: two flags wave — the same state brought both cases; dual sovereignty needs two sovereigns.",
               2: "Death came later: a calendar page flips — timing of the death does not create a new element that saves the successive prosecution.",
               3: "Jury must have reached felony murder: the first jury's notebook is blank on felony murder — the bar comes from the acquittal of the predicate, not from what the first jury considered.",
               4: "Different victim: the clerk's portrait hangs beside the store's — the victim's identity does not change the same-elements analysis." } },
    { q: "crim:5:0", term: "Davis — 'I think' is not an invocation",
      sub: "UNAMBIGUOUS — picture a lawyer-shaped door that opens only for a CLEAR knock. 'I think I should talk to a lawyer' is a man wondering aloud near the door. 'I want a lawyer' is the knock. Davis v. United States demands the knock.",
      link: "Arrested, warned, the suspect says: 'I THINK I should talk to a lawyer before answering anything.' Watch the words wobble — 'I think' makes it a maybe, the statement Davis itself used as the example of ambiguity ('maybe I should talk to a lawyer'). Officers keep asking; he confesses. Because the invocation was ambiguous, Edwards never locked the door, and the confession — with an otherwise valid waiver — is admissible.",
      lp: "E is an EEL: an eel slips around the half-open lawyer-door, because a wobbly 'I think' never latched it — slippery words, slippery eel, letter E.",
      wrong: { 0: "Any mention invokes: the word LAWYER glows and freezes the room — Davis rejected the any-mention rule.",
               1: "Edwards regardless of clarity: a padlock labeled EDWARDS hangs on air — Edwards attaches only after an unambiguous invocation.",
               2: "Must clarify first: an officer holds a question mark — clarification is permitted, not required, and substantive questioning may continue after genuine ambiguity.",
               3: "Reinitiation required: the suspect is made to knock twice — reinitiation rules govern post-invocation contact, which never began here.",
               5: "Cannot invoke before questioning: the door is labeled NOT YET OPEN — he spoke after warnings, in custody, during interrogation; timing was fine, clarity was not." } },
    { q: "busassoc:12:0", term: "Rales — could THIS board judge a demand?",
      sub: "RALES — picture the board seated as a JURY about to judge its own case. Ask: do particular facts create a REASONABLE DOUBT these directors could independently and disinterestedly decide whether to sue? Handshakes and friendships are weather; disabling conflicts are the storm.",
      link: "A shareholder skips demand, pleading futility: the seven-member board approved a routine pay package after a compensation consultant's report, and two directors are the CEO's 'social friends.' Seat the board as the jury: a consultant advised them; the decision was ordinary; friendship, without money ties, has repeatedly been held not disabling in Delaware. No reasonable doubt as to a majority — the futility plea fails under Rales, which governs because the board that would judge the demand is not the board whose considered decision is challenged in the Aronson sense.",
      lp: "B is a BEAN: a bean in a juror's chair weighs two friendship handshakes on a scale against a consultant's thick report — the report wins, demand was required.",
      wrong: { 0: "Social ties excuse demand: two beans shake hands and the courthouse door opens — Delaware cases reject friendship alone as disabling.",
               2: "Demand never required: a demand letter burns in a fireplace — Delaware Rule 23.1 requires demand or particularized futility in every derivative case.",
               3: "Pay cases are special: a paycheck wears a crown — the subject matter does not change the Rales question.",
               4: "Two conflicted directors are enough: the bean counts 2 of 7 and declares a majority — futility needs reasonable doubt as to a MAJORITY of the board that would hear the demand.",
               5: "Aronson in every case: the wrong judge's nameplate is screwed onto the bench — Aronson governs challenges to the board's own considered decision; Rales governs the rest." } },
    { q: "torts:5:0", term: "Wagon Mound — foreseeable KIND of damage",
      sub: "KIND, NOT EXTENT — picture damage arriving in labeled BOXES: FOULING, FIRE, CRUSHING. The defendant pays for the boxes whose LABELS were foreseeable. He need not foresee how FULL the box is (extent), but an unforeseeable label means an empty claim.",
      link: "Negligently spilled furnace oil fouls a wharf — the FOULING box was plainly foreseeable, and the defendant pays for it. Days later, in circumstances no one could reasonably anticipate, the oil's vapour ignites and burns the wharf: the FIRE box's label was not foreseeable from this spill on these facts. The Wagon Mound's modern remoteness rule pays the fouling and refuses the fire — Polemis's 'all direct consequences' rule is the old, discarded scale.",
      lp: "B is a BEAN: a bean in dock-worker's overalls stamps the FOULING box PAID and the FIRE box NOT FORESEEABLE on the wharf.",
      wrong: { 0: "All direct consequences: a domino run knocks down every box in a line — that is Polemis, the superseded test.",
               2: "One bad box spoils all: the bean throws the FOULING box into the harbour too — remoteness is assessed harm by harm; the foreseeable claim survives.",
               3: "Hierarchy of harms: a trophy ranks fire above fouling — no such hierarchy exists; foreseeability of kind, not importance, decides.",
               4: "Foreseeability only for duty: a one-gate fence is built — foreseeability works at duty, breach, AND scope of liability.",
               5: "Eggshell skull: a thin-shelled egg rolls into the fire box — the eggshell rule governs the unforeseeable EXTENT of harm to a peculiarly vulnerable plaintiff, not an unforeseeable KIND of property damage." } }
  ];

  /* ==========================================================================
     ITEM 2b — 10 NEW HAND-WRITTEN DOCTRINE STEP-MAPS, same format as the
     features22 maps: ordered steps, each with the 'if this, then that' note.
     Doctrines chosen because the 43 existing maps do not cover them.
     ========================================================================== */
  var MAPS25 = [
    { subj: "civpro", title: "Personal jurisdiction flowchart (minimum contacts)", steps: [["Does a state long-arm statute reach this defendant?", "No long-arm, no jurisdiction — the statute is the first gate, before the Constitution."], ["General jurisdiction? Is the defendant 'at home' here?", "For corporations: state of incorporation or principal place of business (Daimler). If at home, any claim works."], ["Specific jurisdiction: did the defendant purposefully avail itself of the forum?", "Burger King: purposeful direction at the forum — stream of commerce alone splits the Court (Asahi); a national ad campaign plus sales is the stronger case."], ["Does the claim arise out of or relate to those contacts?", "Ford Motor Co.: relatedness is real but not a strict causal test."], ["Would jurisdiction be reasonable?", "Burger King factors: burden on defendant, forum's interest, plaintiff's interest, judicial economy, social policies. A strong contacts showing rarely loses here."], ["Any shortcut? — consent, waiver, or tag jurisdiction", "Forum-selection clauses and contracts consent; Rule 12 waives the defense if not raised first; physical presence when served still works for individuals (Burnham)."]] },
    { subj: "civpro", title: "Summary judgment map (Rule 56)", steps: [["Movant's opening burden: show the absence of a genuine dispute, pointing to the record", "Celotex: the movant need not produce affirmative evidence negating the claim if the nonmovant bears the burden of proof at trial."], ["Burden shifts: the nonmovant must come forward with specific facts", "Conclusory allegations and a 'mere scintilla' are not enough once the movant has carried the opening burden."], ["Is the dispute genuine AND material?", "Anderson: a reasonable jury could return a verdict for the nonmovant on the evidence; only facts that could affect the outcome are material."], ["Is the evidence in a form that would be admissible at trial?", "Affidavits on personal knowledge; hearsay within the record must fit an exception or be reducible to admissible form."], ["Judge's posture: inferences to the nonmovant, no credibility weighing", "If a reasonable jury could find either way, the motion fails — the judge is not the fact-finder here."]] },
    { subj: "evidence", title: "Impeachment map — every way to attack a witness", steps: [["Bias, interest, or motive to lie?", "Always allowed, and extrinsic evidence is permitted — bias is never a collateral matter."], ["Sensory or mental capacity, or a specific contradiction?", "Show the witness could not see, hear, or remember — or prove a contrary fact that matters."], ["Character for truthfulness (Rule 608)?", "Reputation or opinion only on direct attack; specific bad acts may be asked about on cross but NO extrinsic proof (608(b)) — except convictions, which live in Rule 609."], ["Prior conviction (Rule 609)?", "Crimes of dishonesty (609(a)(2)) come in automatically; other felonies are balanced — against a criminal defendant, probative value must OUTWEIGH prejudice (609(a)(1)(B)); the 10-year clock of 609(b) presumptively excludes stale convictions."], ["Prior inconsistent statement (Rule 613)?", "The witness must get a chance to explain or deny before extrinsic proof (except under 801(d)(1)(A), where a prior sworn statement can also be substantive evidence)."], ["Rehabilitation — only after attack", "Prior consistent statements and character-for-truthfulness evidence wait until credibility has actually been attacked."]] },
    { subj: "conlaw", title: "Dormant Commerce Clause map", steps: [["Is Congress in the room?", "If Congress has authorized the state law, the dormant doctrine steps aside; if federal law preempts, that analysis controls instead."], ["Is the state a market participant, not a regulator?", "Buying, selling, or subsidizing its own projects escapes the dormant Commerce Clause (but not the Privileges and Immunities Clause)."], ["Does the law discriminate — on its face, in effect, or by purpose?", "If yes: virtually per se invalid. It survives only under strict scrutiny — a legitimate local purpose with NO reasonable nondiscriminatory alternative (Dean Milk; Maine v. Taylor is the rare survivor)."], ["Evenhanded law with incidental burdens? Run Pike balancing", "The burden on interstate commerce must not be clearly excessive in relation to the putative local benefits."], ["Watch the special cases", "State taxes run through Complete Auto's four parts; health and safety laws get respect but not immunity when they discriminate."]] },
    { subj: "contracts", title: "Statute of Frauds map (MY LEGS)", steps: [["Is the contract inside the statute?", "MY LEGS: Marriage, Year (cannot be performed within one year), Land, Executor, Goods ($500+, UCC 2-201), Suretyship. Outside the list, no writing is required."], ["Is there a sufficient writing?", "It must state the essential terms with reasonable certainty and be signed by the party to be charged (for goods: a writing indicating a contract was made, signed, with a quantity term)."], ["Does an exception rescue the deal?", "Land: part performance (payment + possession + improvements, in most states). Goods: specially manufactured goods, admission in court, part performance as to goods received and accepted, merchants' confirmatory memo. Suretyship: the main-purpose doctrine."], ["Consequence of failing the statute", "The contract is unenforceable, not void — the defense is personal, can be waived, and restitution may still lie for benefits conferred."]] },
    { subj: "torts", title: "Damages map — what the plaintiff actually recovers", steps: [["Compensatory first: special and general damages", "Specials are the provable economics (medical bills, lost wages, property); generals are pain, suffering, and loss of enjoyment — both must be proved, and future damages need reasonable certainty."], ["Apply the limits: avoidable consequences and certainty", "A plaintiff cannot recover for harm reasonable mitigation would have avoided; speculative profits of a brand-new business are the classic certainty failure."], ["Collateral source rule", "Benefits from independent sources (the plaintiff's own insurance) usually do not reduce the defendant's liability — the wrongdoer does not get the benefit of the plaintiff's prudence (many states have trimmed this by statute)."], ["Punitive damages — a separate gate", "Requires culpable conduct (malice or reckless indifference), and due process polices the amount: the State Farm guideposts — reprehensibility, ratio to compensatory damages (single digits usually), and comparable civil penalties."], ["Nominal and presumed damages", "Some torts (trespass to land) are actionable with nominal damages alone; defamation per se presumes harm in the classic categories."]] },
    { subj: "property", title: "Recording acts map — who wins the second deed?", steps: [["Name the act: race, notice, or race-notice", "Race: first to record wins, notice irrelevant. Notice: the later BFP without notice wins, recording or not. Race-notice: the later BFP must ALSO record first. New York (RPL § 291) is race-notice."], ["Is the later taker a bona fide purchaser?", "Value paid, good faith, and no notice — donees and purchasers with notice are outside the act's protection."], ["Hunt for notice: actual, record, or inquiry", "Record notice requires the earlier deed to be inside the chain of title (a wild deed gives none). Inquiry notice flows from facts like another's possession of the land."], ["Check the chain and the shelter rule", "A taker from a BFP is sheltered in the BFP's position — except the original wrongdoing grantor who buys the land back."]] },
    { subj: "crim", title: "Double jeopardy map", steps: [["Has jeopardy attached?", "When the jury is sworn (jury trial) or the first witness is sworn (bench trial). Before attachment, dismissal usually permits reprosecution."], ["Same offense? Run Blockburger", "Each statute must require an element the other does not; if one is a lesser-included offense of the other, successive prosecution and cumulative punishment are both constrained (Brown v. Ohio; Harris v. Oklahoma)."], ["Did the first trial end without a verdict?", "Mistrial on manifest necessity (hung jury is the classic) permits retrial; a mistrial the prosecution provoked to retry does not (Oregon v. Kennedy requires intent to provoke)."], ["Acquittal is absolute", "An acquittal — even one based on legal error — bars retrial for the same offense, and Ashe collateral estoppel bars relitigating an ultimate fact the acquittal necessarily decided."], ["Separate sovereigns?", "Federal and state governments (or two states) may each prosecute the same act (Gamble) — the dual-sovereignty doctrine is the exception students most often misapply to same-state cases."]] },
    { subj: "busassoc", title: "Derivative suit — demand & futility map", steps: [["Standing gates first", "Contemporaneous ownership (owned stock at the time of the wrong and through the suit) and adequate representation of the class of shareholders."], ["Was demand made on the board?", "If yes and refused, the refusal is reviewed under the business judgment rule — the fight becomes about the refusal's independence and good faith."], ["No demand? Plead futility with particularity (Rule 23.1)", "Particularized facts, not conclusions — the complaint must plead them director by director."], ["Pick the test: Aronson or Rales", "Aronson v. Lewis governs when the challenged decision was made by the board that would hear the demand: reasonable doubt of disinterest/independence, or that the decision was a valid exercise of business judgment. Rales governs otherwise (including oversight/Caremark claims): reasonable doubt the board could properly exercise independent judgment on a demand."], ["If the board forms a special litigation committee (Zapata)", "The court reviews the committee's independence and investigation, and may apply its own independent business judgment as a second step."]] },
    { subj: "family", title: "Equitable distribution map (NY DRL § 236B)", steps: [["Classify every asset: marital or separate?", "Marital property is everything acquired during the marriage and before a separation agreement or the filing of the action, regardless of whose name is on it. Separate property: pre-marriage assets, inheritances, third-party gifts, personal-injury compensation, and property acquired in exchange for separate property."], ["Watch the transmutation traps", "Commingling separate funds into joint accounts can convert them; appreciation of separate property is separate UNLESS the other spouse's efforts contributed, in which case the appreciation may be marital."], ["Value the marital property", "Valuation date is flexible but usually tied to the commencement of the action; businesses and licenses are valued by accepted methods (enhanced earning capacity itself is no longer distributed after the 2016 reform — it is addressed through maintenance and the factors)."], ["Distribute equitably — not presumptively equally", "Apply the § 236B(5)(d) factors: income and property at marriage and at filing, duration, health and age, need for the marital residence, loss of inheritance/pension rights, contributions — including homemaking and child care — and wasteful dissipation by either spouse."], ["Then maintenance, then child support", "Maintenance is its own guideline analysis; child support follows the CSSA on the distributive result — the order of operations matters to the numbers."]] }
  ];

  /* The 43 pre-existing step-maps (features22), by subject — titles only, so
     this layer can report the combined total honestly without duplicating
     their content. */
  var MAP43_COUNT = 43;
  var MAP43_BY_SUBJ = { evidence: 8, civpro: 8, contracts: 2, torts: 2, crim: 5, conlaw: 4, property: 3, busassoc: 5, family: 6 };

  /* ---------------- quiz runner (shared by q25 and the Test hub) ---------------- */
  function startQuiz(pool, back, title) {
    S25.quiz = { pool: pool, i: 0, picked: null, revealed: false, results: [], back: back, title: title };
  }
  window.bf25DrillNew = function () { startQuiz(NEWQ_KEYS.map(questionByKey).filter(Boolean), "q25", "The 60 new hand-written questions"); window.bfGo25("q25"); };
  window.bf25DrillSubject = function (sid) { startQuiz(shuffle(chQuestions(sid)).slice(0, 10), "hub25", subjName(sid) + " — 10-question drill"); window.bfGo25("hub25"); };
  window.bf25QPick = function (i) { var q = S25.quiz; if (!q || q.revealed) return; q.picked = i; q.revealed = true; var item = q.pool[q.i]; var wrong = i !== item.correct; q.results.push(!wrong); logStats(item, wrong); window.bfGo25(S25.view); };
  window.bf25QNext = function () { var q = S25.quiz; if (!q) return; q.i += 1; q.picked = null; q.revealed = false; if (q.i >= q.pool.length) { q.done = true; } window.bfGo25(S25.view); };
  window.bf25QQuit = function () { var back = S25.quiz ? S25.quiz.back : "q25"; S25.quiz = null; window.bfGo25(back); };
  function quizHtml() {
    var q = S25.quiz; if (!q) return "";
    if (q.done) {
      var right = q.results.filter(Boolean).length;
      return card('<div style="font-size:20px;font-weight:800;">Drill done.</div><div style="font-size:14.5px;line-height:1.65;margin-top:4px;">You answered <b>' + right + ' of ' + q.results.length + '</b> correctly. Every miss was saved to your missed-question review and your stats, like everywhere else in the app.</div><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Done", "bf25QQuit()") + btn("Review the misses", "bfGo('missed')") + '</div>');
    }
    var item = q.pool[q.i]; if (!item) return "";
    var h = card('<div style="font-size:12.5px;opacity:.7;font-weight:700;">' + esc(q.title) + ' · Question ' + (q.i + 1) + ' of ' + q.pool.length + ' · ' + esc(item.sname) + ' — ' + esc(item.chTitle) + '</div>'
      + '<div style="font-size:15.5px;line-height:1.65;margin-top:6px;">' + esc(item.stem) + '</div>');
    h += item.options.map(function (o, i) {
      var cls = "bf25-opt"; var letter = "ABCDEF"[i];
      if (q.revealed) { if (i === item.correct) cls += " right"; else if (i === q.picked) cls += " wrong"; }
      else if (i === q.picked) cls += " sel";
      return '<button class="' + cls + '" onclick="bf25QPick(' + i + ')"><b>' + letter + '.</b> ' + esc(o) + '</button>';
    }).join("");
    if (q.revealed) {
      h += '<div class="bf25-hook"><b>' + (q.picked === item.correct ? "Correct." : "Not yet — the correct answer is " + "ABCDEF"[item.correct] + ".") + '</b><div style="margin-top:5px;">' + esc(item.expl) + '</div></div>'
        + '<div style="margin-top:8px;">' + btn(q.i + 1 >= q.pool.length ? "Finish" : "Next question", "bf25QNext()") + btn("Quit drill", "bf25QQuit()") + '</div>';
    } else {
      h += '<div style="margin-top:8px;">' + btn("Quit drill", "bf25QQuit()") + '</div>';
    }
    return h;
  }

  /* ---------------- view: q25 — the new questions + the open queue ---------------- */
  function vQ25() {
    var all = allChQuestions(); var bankNow = all.length;
    var chaptersTotal = 0; SUBJ_IDS.forEach(function (sid) { var b = null; try { b = window[CHQ[sid]]; } catch (e) {} if (b) chaptersTotal += Object.keys(b).length; });
    var target = chaptersTotal * 100;
    var h = head("New Hand-Written Questions — Batch of 60, and the Honest Queue", "Item 1 of the five improvements. Every question below was individually hand-written for this build — unique facts, unique options, a unique explanation — and pushed into the real chapter banks, so chapter tests, the QBank, and every drill in the app now include them. Nothing was template-generated.");
    if (S25.quiz && S25.quiz.back === "q25") { h += quizHtml(); }
    h += card('<div style="font-size:15px;line-height:1.7;">The chapter bank now holds <b>' + bankNow.toLocaleString() + '</b> hand-written questions (it held 1,774 before this batch — the +60 is this page). The program target is 100 per lecture across <b>' + chaptersTotal + '</b> chapter pools = <b>' + target.toLocaleString() + '</b>. Remaining queue: <b>' + (target - bankNow).toLocaleString() + ' questions</b>, still to be hand-written in future batches. That number is printed, not hidden — this batch is a step, not the finish.</div>' + bar(bankNow, target)
      + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Drill the 60 new questions", "bf25DrillNew()") + btn("Open the Custom QBank", "bfGo14('qbank14')") + btn("100-per-lecture board", "bfGo19('qbank19')") + '</div>');
    h += card('<b>Where the 60 went</b><table class="bf25-table"><tr><th>Subject</th><th>Chapters topped up</th><th>New</th><th>Bank now</th></tr>'
      + Object.keys(NEWQ25).map(function (sid) { var n = 0; Object.keys(NEWQ25[sid]).forEach(function (c) { n += NEWQ25[sid][c].length; }); return '<tr><td>' + esc(subjName(sid)) + '</td><td>' + Object.keys(NEWQ25[sid]).map(function (c) { return 'Ch. ' + c; }).join(', ') + '</td><td>' + n + '</td><td>' + chQuestions(sid).length + '</td></tr>'; }).join("") + '</table>'
      + note("The thinnest banks got the batch: Evidence, Constitutional Law, Real Property, and Family Law held only 5 questions per chapter; Criminal Law and Business Associations held 6–8. Civil Procedure (450), Contracts (320), and Torts (320) were already the deepest and received none this pass."));
    h += card('<b>The 60, by chapter</b>' + Object.keys(NEWQ25).map(function (sid) {
      return '<div style="margin-top:10px;"><b>' + esc(subjName(sid)) + '</b></div>' + Object.keys(NEWQ25[sid]).map(function (c) {
        return NEWQ25[sid][c].map(function (q, i) { return '<div style="font-size:13.5px;line-height:1.6;margin:5px 0 5px 12px;">Ch. ' + c + ' — ' + esc(firstSentences(q[0], 1)) + '</div>'; }).join("");
      }).join("");
    }).join(""));
    return h;
  }

  /* ---------------- view: sim25 — the new simulator sets + the open queue ---------------- */
  window.bf25SimReveal = function (k) { S25.simShow[k] = !S25.simShow[k]; window.bfGo25("sim25"); };
  function vSim25() {
    var sets = []; try { sets = window.SIM_IQS || []; } catch (e) {}
    var h = head("New Simulator Sets — 3 Hand-Written Integrated Question Sets", "Item 1, second half. These sets were written for this build in the simulator's own format and pushed into window.SIM_IQS — the real simulator deals them alongside the original 25. Read them here with answers, or sit them under exam conditions in the simulator.");
    h += card('<div style="font-size:15px;line-height:1.7;">The simulator now holds <b>' + sets.length + '</b> Integrated Question Sets (25 before this batch). The program target is 1,000 sets; the honestly labeled remaining queue is <b>' + (1000 - sets.length) + ' sets</b>. Sets are the slowest content in the app to write well — each is a full fact pattern with four linked components — and they will keep arriving in batches rather than being padded with re-skins.</div>' + bar(sets.length, 1000)
      + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Open the Bar Exam Simulator", "switchDeskView('simulator')") + btn("NextGen QSets & Skills Snapshots", "bfGo14('qsets14')") + '</div>');
    NEWSIM25.forEach(function (s, si) {
      var hh = '<b style="font-size:16px;">Set ' + (sets.length - NEWSIM25.length + si + 1) + ' — ' + esc(s.title) + '</b> <span class="bf25-chip">New in this build</span><div style="font-size:12.5px;opacity:.75;margin:2px 0 6px;">' + esc(s.subjects.join(" · ")) + '</div>'
        + '<div style="font-size:14px;line-height:1.7;">' + esc(s.facts) + '</div>';
      s.qs.forEach(function (q, qi) {
        var key = si + ":" + qi;
        hh += '<div style="margin-top:12px;"><b>Q' + (qi + 1) + ' (' + (q.kind === "one" ? "select one" : q.kind === "two" ? "select two" : "short answer") + ').</b> <span style="font-size:14px;line-height:1.6;">' + esc(q.prompt) + '</span></div>';
        if (q.options) hh += q.options.map(function (o, oi) { return '<div style="font-size:13.5px;line-height:1.55;margin:3px 0 3px 14px;"><b>' + "ABCD"[oi] + '.</b> ' + esc(o) + '</div>'; }).join("");
        if (S25.simShow[key]) {
          if (q.kind === "one") hh += '<div class="bf25-hook"><b>Answer: ' + "ABCD"[q.correct] + '.</b> ' + esc(q.expl) + '</div>';
          else if (q.kind === "two") hh += '<div class="bf25-hook"><b>Answers: ' + q.corrects.map(function (c) { return "ABCD"[c]; }).join(" and ") + '.</b> ' + esc(q.expl) + '</div>';
          else hh += '<div class="bf25-hook"><b>Model answer.</b> ' + esc(q.model) + '</div>';
        } else {
          hh += '<div style="margin-top:4px;">' + btn("Show the answer", "bf25SimReveal('" + key + "')") + '</div>';
        }
      });
      h += card(hh);
    });
    return h;
  }

  /* ---------------- view: hooks25 — hooks & step-maps batch 2 ---------------- */
  window.bf25HookToggle = function (k) { S25.hookShow[k] = !S25.hookShow[k]; window.bfGo25(S25.view); };
  function hookCard(hk) {
    var q = questionByKey(hk.q); if (!q) return "";
    var letters = { A: "ape", B: "bean", C: "sea", D: "dean", E: "eel", F: "half" };
    var cl = "ABCDEF"[q.correct];
    var h = '<div style="font-size:12.5px;opacity:.7;font-weight:700;">' + esc(q.sname) + ' · Chapter ' + q.chNum + ' · correct answer ' + cl + '</div>'
      + '<div style="font-size:15.5px;font-weight:700;margin-top:3px;">' + esc(hk.term) + '</div>'
      + '<div style="font-size:14px;line-height:1.65;margin-top:6px;"><b>Substitute Word.</b> ' + esc(hk.sub) + '</div>'
      + '<div style="font-size:14px;line-height:1.65;margin-top:6px;"><b>The Link.</b> ' + esc(hk.link) + '</div>'
      + '<div style="font-size:14px;line-height:1.65;margin-top:6px;"><b>The letter, pictured.</b> ' + esc(hk.lp) + '</div>'
      + '<div style="margin-top:6px;">' + btn(S25.hookShow[hk.q] ? "Hide the question" : "See the question this hook belongs to", "bf25HookToggle('" + hk.q + "')") + '</div>';
    if (S25.hookShow[hk.q]) {
      h += '<div style="font-size:14px;line-height:1.65;margin-top:8px;">' + esc(q.stem) + '</div>'
        + q.options.map(function (o, i) { return '<div style="font-size:13.5px;line-height:1.55;margin:3px 0 3px 14px;' + (i === q.correct ? 'font-weight:700;' : '') + '"><b>' + "ABCDEF"[i] + '.</b> ' + esc(o) + '</div>'; }).join("")
        + '<div style="font-size:13.5px;line-height:1.6;margin-top:6px;"><b>Why the wrong ones fail, as pictures:</b></div>'
        + Object.keys(hk.wrong).map(function (wi) { return '<div style="font-size:13.5px;line-height:1.6;margin:3px 0 3px 14px;"><b>' + "ABCDEF"[Number(wi)] + '.</b> ' + esc(hk.wrong[wi]) + '</div>'; }).join("");
    }
    return card(h);
  }
  function mapCard(m) {
    return card('<div style="font-size:12.5px;opacity:.7;font-weight:700;">' + esc(subjName(m.subj)) + '</div><div style="font-size:15.5px;font-weight:700;margin-top:3px;">' + esc(m.title) + '</div>'
      + '<div class="bf25-flow">' + m.steps.map(function (st, i) { return (i ? '<div class="arr">↓</div>' : '') + '<div class="step"><b>' + esc(st[0]) + '</b><div style="opacity:.82;margin-top:2px;">' + esc(st[1]) + '</div></div>'; }).join("") + '</div>');
  }
  function vHooks25() {
    var bankNow = allChQuestions().length;
    var totalHooks = 36 + HOOKS25.length;
    var totalMaps = MAP43_COUNT + MAPS25.length;
    var h = head("Memory Hooks & Step-Maps — Batch 2", "Item 2 of the five improvements. Twelve more hand-written question hooks in the Memory Book's own systems (Substitute Word, the Link, the correct letter pictured by its Alphabet Word) and ten more hand-written doctrine step-maps — each written for this build, each keyed to the real bank.");
    h += card('<div style="font-size:15px;line-height:1.7;">Question hooks: <b>' + totalHooks + ' of ' + bankNow.toLocaleString() + '</b> bank questions now carry a hand-written hook (36 before this batch). Open queue: <b>' + (bankNow - totalHooks).toLocaleString() + '</b> questions still need theirs.<br>Doctrine step-maps: <b>' + totalMaps + ' of 80</b> (43 before this batch). Open queue: <b>' + (80 - totalMaps) + '</b> doctrines still to map.</div>' + bar(totalHooks, bankNow) + bar(totalMaps, 80)
      + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("The first 36 hooks", "bfGo21('hooks21')") + btn("The first 43 step-maps", "bfGo22('maps22')") + btn("Memory Book hub", "bfGo21('hub21')") + '</div>');
    h += '<div style="font-size:18px;font-weight:800;margin:16px 0 4px;">The 12 new question hooks</div>';
    h += HOOKS25.map(hookCard).join("");
    h += '<div style="font-size:18px;font-weight:800;margin:16px 0 4px;">The 10 new step-maps</div>';
    h += MAPS25.map(mapCard).join("");
    return h;
  }

  /* ---------------- view: hub25 — the subject-scoped task hubs ---------------- */
  var TASKS25 = [["study", "Study"], ["test", "Test"], ["review", "Review"], ["plan", "Plan"], ["ref", "Reference"]];
  var SIMNAME25 = { civpro: ["Civil Procedure"], contracts: ["Contracts"], torts: ["Torts"], crim: ["Criminal Law", "Criminal Law and Procedure"], evidence: ["Evidence"], conlaw: ["Constitutional Law"], busassoc: ["Business Associations"], property: ["Real Property"], family: ["Family Law"] };
  window.bf25GoTask = function (task, sid) { S25.task = task; S25.sid = sid; S25.quiz = null; window.bfGo25("hub25"); };
  window.bf25HubTask = function (task) { S25.task = task; window.bfGo25("hub25"); };
  window.bf25HubSubj = function (sid) { S25.sid = sid; window.bfGo25("hub25"); };
  function badgeText(id) { var el = document.getElementById(id); return el ? el.textContent.trim() : null; }
  function hubStudy(sid) {
    var chs = chaptersOf(sid);
    var h = card('<b>Lectures &amp; Resources — every chapter of ' + esc(subjName(sid)) + '</b>'
      + chs.map(function (c, i) { return '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0;"><span style="font-size:13.5px;flex:1;min-width:180px;">' + esc(c.title || ("Chapter " + c.num)) + '</span>' + btn("Lectures", "openSubject('" + sid + "'," + i + ",'lectures')") + btn("Resources", "openSubject('" + sid + "'," + i + ",'resources')") + '</div>'; }).join(""));
    var bf = briefsFor(sid);
    h += card('<b>Cases &amp; briefs.</b> <span style="font-size:14px;line-height:1.65;">This subject carries <b>' + bf.length + '</b> briefs in the case collection.</span><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Open this subject's cases", "openSubject('" + sid + "',0,'cases')") + btn("All assigned cases", "switchDeskView('allcases')") + btn("Brief Studio", "bfGo7('briefs7')") + '</div>');
    var myHooks = HOOKS25.filter(function (x) { return x.q.indexOf(sid + ":") === 0; });
    h += card('<b>Memory hooks for this subject.</b> <span style="font-size:14px;line-height:1.65;">4 hooks from the first batch (chapters 1–2) live in the Memory Book expansion' + (myHooks.length ? ', plus ' + myHooks.length + ' new in batch 2 below' : '') + '. Step-maps for this subject: <b>' + ((MAP43_BY_SUBJ[sid] || 0) + MAPS25.filter(function (m) { return m.subj === sid; }).length) + '</b>.</span><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Memory hooks", "bfGo21('hooks21')") + btn("Hooks & maps — batch 2", "bfGo25('hooks25')") + btn("Doctrine step-maps", "bfGo22('maps22')") + btn("Memory Book hub", "bfGo15('memory15')") + '</div>');
    h += myHooks.map(hookCard).join("");
    h += MAPS25.filter(function (m) { return m.subj === sid; }).map(mapCard).join("");
    var sticky = badgeText("bf15-sticky-count"); var hl = badgeText("bf4-hl-count-badge");
    h += card('<b>Notes &amp; highlights</b> <span style="font-size:14px;line-height:1.65;">(kept app-wide, not per subject): ' + (sticky !== null ? 'sticky notes so far: <b>' + esc(sticky) + '</b>. ' : '') + (hl !== null ? 'Highlights saved: <b>' + esc(hl) + '</b>.' : '') + '</span><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Sticky notes", "bfGo15('stickies15')") + btn("My notebook", "bfGo15('snotebook15')") + btn("Highlights notebook", "bfGo4('notebook')") + btn("Lecture notes studio", "bfGo8('notes8')") + '</div>');
    return h;
  }
  function hubTest(sid) {
    var qs = chQuestions(sid);
    var bank = null; try { bank = window[CHQ[sid]]; } catch (e) {}
    var chRows = bank ? Object.keys(bank).map(function (n) { return '<span class="bf25-chip">Ch. ' + n + ': ' + bank[n].length + ' q</span>'; }).join("") : "";
    var sets = []; try { sets = window.SIM_IQS || []; } catch (e) {}
    var mySets = sets.filter(function (s) { return (s.subjects || []).some(function (x) { return (SIMNAME25[sid] || []).indexOf(x) >= 0; }); }).length;
    var h = "";
    if (S25.quiz && S25.quiz.back === "hub25") h += quizHtml();
    h += card('<b>' + esc(subjName(sid)) + ' question bank: ' + qs.length + ' hand-written questions</b><div style="margin-top:6px;">' + chRows + '</div>'
      + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Drill 10 from this subject", "bf25DrillSubject('" + sid + "')") + btn("Chapter tests (workspace)", "openSubject('" + sid + "',0,'tests')") + btn("Custom QBank", "bfGo14('qbank14')") + btn("Hardest questions", "bfGo2('hardest')") + '</div>');
    h += card('<b>Exam formats for this subject.</b> <span style="font-size:14px;line-height:1.65;">The simulator holds <b>' + sets.length + '</b> Integrated Question Sets; <b>' + mySets + '</b> of them test ' + esc(subjName(sid)) + ' (alone or with a second subject). Essays and performance tasks are cross-subject by design, as on the real exam.</span><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Bar Exam Simulator", "switchDeskView('simulator')") + btn("The 3 new sets", "bfGo25('sim25')") + btn("Timed essays", "bfGo2('essays')") + btn("MPT task library", "bfGo2('mpt')") + btn("Full-length mocks", "bfGo16('mock16')") + '</div>');
    return h;
  }
  function hubReview(sid) {
    var ms = missed().filter(function (m) { return m.sid === sid; });
    var stats = statsObj(); var att = 0, wr = 0;
    Object.keys(stats).forEach(function (k) { var st = stats[k]; if (st && st.sid === sid) { att += st.attempts || 0; wr += st.wrong || 0; } });
    var acc = att ? Math.round(((att - wr) / att) * 100) : null;
    var h = card('<b>Your ' + esc(subjName(sid)) + ' misses.</b> <span style="font-size:14px;line-height:1.65;">' + (ms.length ? 'You have <b>' + ms.length + '</b> missed ' + esc(subjName(sid)) + ' question' + (ms.length === 1 ? '' : 's') + ' in the review store.' : 'No missed ' + esc(subjName(sid)) + ' questions yet — misses you make anywhere in the app land here automatically.') + '</span>'
      + (ms.length ? '<div style="margin-top:6px;">' + ms.slice(0, 8).map(function (m) { return '<div style="font-size:13.5px;line-height:1.6;margin:4px 0;">• ' + esc(firstSentences(m.stem, 1)) + '</div>'; }).join("") + '</div>' : '')
      + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Missed-question review", "bfGo('missed')") + btn("Mistakes outline", "bfGo15('mistakes15')") + btn("Answer forensics", "bfGo22('forensics22')") + '</div>');
    h += card('<b>Your numbers in this subject.</b> <span style="font-size:14px;line-height:1.65;">Attempts logged: <b>' + att + '</b>' + (acc !== null ? ' · accuracy <b>' + acc + '%</b>' : ' · no attempts logged yet') + '.</span><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Flashcards for this subject", "openSubject('" + sid + "',0,'flashcards')") + btn("Flashcard mastery", "bfGo23('cards23')") + btn("Spaced repetition", "bfGo23('srs23')") + btn("Spaced repetition — efficiency", "bfGo20('space20')") + btn("Explanation mastery", "bfGo23('expl23')") + '</div>');
    return h;
  }
  function hubPlan(sid) {
    var subj = subjectOf(sid); var done = 0, total = subj ? (subj.totalAssignedCases || 0) : 0;
    try { done = Array.from(STATE.completedCases).filter(function (k) { return k.indexOf(sid + ":") === 0; }).length; } catch (e) {}
    var stats = statsObj(); var att = 0, wr = 0;
    Object.keys(stats).forEach(function (k) { var st = stats[k]; if (st && st.sid === sid) { att += st.attempts || 0; wr += st.wrong || 0; } });
    var acc = att ? Math.round(((att - wr) / att) * 100) : null;
    var h = card('<b>' + esc(subjName(sid)) + ' progress.</b> <span style="font-size:14px;line-height:1.65;">Assigned cases complete: <b>' + done + ' of ' + total + '</b>' + (total ? ' (' + pct(done, total) + '%)' : '') + '. Practice attempts: <b>' + att + '</b>' + (acc !== null ? ' at <b>' + acc + '%</b> accuracy' : '') + '. Readiness for this subject, as a plainly labeled estimate from those two numbers only: <b>' + (att === 0 && done === 0 ? 'not enough data yet — do a first drill' : Math.round((pct(done, total) + (acc || 0)) / 2) + '% (estimate)') + '</b>.</span>' + (total ? bar(done, total) : '')
      + '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Today page", "bfGo16('today16')") + btn("Adaptive planner", "bfGo14('planner14')") + btn("Study calendar", "bfGo16('calendar16')") + btn("Daily goals", "bfGo4('goals')") + btn("Readiness & analytics", "bfGo16('analytics16')") + btn("Progress lab", "bfGo5('progresslab')") + '</div>');
    return h;
  }
  function hubRef(sid) {
    var subj = subjectOf(sid);
    var docs = doctrines().filter(function (d) { return d.s === sid; });
    var h = "";
    if (subj && subj.nyDistinctionSummary) h += card('<b>New York distinctions — ' + esc(subjName(sid)) + '.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">' + esc(subj.nyDistinctionSummary) + '</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("New York Law module", "bfGo('nylaw')") + btn("NY differences — CPLR", "bfGo12('nydiff12')") + '</div>');
    h += card('<b>Core doctrines — the rules this subject is tested on.</b>' + (docs.length ? docs.map(function (d) { return '<div style="font-size:14px;line-height:1.65;margin:8px 0;"><b>' + esc(d.t) + '.</b> ' + esc(firstSentences(d.r, 2)) + '</div>'; }).join("") : note(" The doctrine library keys its entries to lectures; open the subject's Resources for the full rule statements."))
      + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Black-letter rule cards", "bfGo2('rulecards')") + btn("Plain-English glossary", "bfGo2('glossary')") + btn("Quick reference", "bfGo22('ref22')") + btn("Exam & court updates", "bfGo5('updates')") + btn("One-sheets & flowcharts", "bfGo16('onesheet16')") + '</div>');
    return h;
  }
  function vHub25() {
    var sid = S25.sid;
    var h = head(subjName(sid) + " — " + TASKS25.filter(function (t) { return t[0] === S25.task; })[0][1], "The five task buttons from the Subjects screen, scoped to this subject. Switch subject or task here, or go back to the Subjects grid and tap another card's buttons.");
    h += '<div class="bf25-tabs">' + SUBJ_IDS.map(function (s) { return '<button class="bf25-btn' + (s === sid ? " on" : "") + '" onclick="bf25HubSubj(\'' + s + '\')">' + esc(SUBJ_SHORT[s]) + '</button>'; }).join("") + '</div>';
    h += '<div class="bf25-tabs">' + TASKS25.map(function (t) { return '<button class="bf25-btn' + (t[0] === S25.task ? " on" : "") + '" onclick="bf25HubTask(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join("") + btn("← Subjects grid", "bfGo8('subjects8')") + '</div>';
    if (S25.task === "study") h += hubStudy(sid);
    else if (S25.task === "test") h += hubTest(sid);
    else if (S25.task === "review") h += hubReview(sid);
    else if (S25.task === "plan") h += hubPlan(sid);
    else h += hubRef(sid);
    return h;
  }

  /* ---------------- view: index25 — find anything ---------------- */
  function scanPanel() {
    var out = []; var btns = document.querySelectorAll("#more-panel .nav-btn");
    btns.forEach(function (b, i) {
      var spans = b.querySelectorAll("span");
      var label = spans.length ? spans[0].textContent.trim() : b.textContent.trim();
      var taskEl = b.closest(".bf25-task");
      var grpEl = b.closest(".nav-group");
      var grpLab = grpEl ? grpEl.querySelector(".nav-group-label span") : null;
      out.push({ i: i, label: label, task: taskEl ? taskEl.getAttribute("data-task") : "More", group: grpLab ? grpLab.textContent.trim() : "" });
    });
    return out;
  }
  window.bf25IdxFilter = function () { var el = document.getElementById("bf25-idx-q"); S25.idxQ = el ? el.value : ""; window.bfGo25("index25"); setTimeout(function () { var e2 = document.getElementById("bf25-idx-q"); if (e2) { e2.focus(); e2.setSelectionRange(e2.value.length, e2.value.length); } }, 30); };
  window.bf25IndexGo = function (i) { var btns = document.querySelectorAll("#more-panel .nav-btn"); if (btns[i]) btns[i].click(); };
  function vIndex25() {
    var entries = scanPanel();
    var h = head("Find Anything — every feature, A–Z", "This index is generated from the More panel itself, so it can never drift out of date: every button in the panel is listed here with its task section. Type to filter; tap an entry to open it.");
    h += '<input class="bf25-inp" id="bf25-idx-q" type="text" autocomplete="off" spellcheck="false" placeholder="Filter features — try “MPRE”, “flashcards”, “planner”…" value="' + esc(S25.idxQ) + '" oninput="bf25IdxFilter()" style="width:100%;box-sizing:border-box;">';
    var q = S25.idxQ.trim().toLowerCase();
    var shown = entries.filter(function (e) { return !q || (e.label + " " + e.task + " " + e.group).toLowerCase().indexOf(q) >= 0; });
    h += '<div style="font-size:13px;opacity:.75;margin:8px 0;">' + shown.length + ' of ' + entries.length + ' features</div>';
    h += shown.map(function (e) {
      var nm = e.label, desc = e.group;
      var dash = e.label.indexOf("—");
      if (dash > 0) { nm = e.label.slice(0, dash).trim(); desc = e.label.slice(dash + 1).trim(); }
      return '<button class="bf25-idx" onclick="bf25IndexGo(' + e.i + ')"><span class="task">' + esc(e.task) + '</span><br><b>' + esc(nm) + '</b>' + (desc ? ' — <span style="opacity:.8;">' + esc(desc) + '</span>' : '') + '</button>';
    }).join("");
    h += '<div style="font-size:18px;font-weight:800;margin:18px 0 4px;">Subject task hubs</div>' + note("The five task buttons on every Subjects-screen card open these subject-scoped hubs:");
    h += SUBJ_IDS.map(function (sid) { return TASKS25.map(function (t) { return '<button class="bf25-idx" onclick="bf25GoTask(\'' + t[0] + '\',\'' + sid + '\')"><span class="task">' + t[1] + ' · by subject</span><br><b>' + esc(subjName(sid)) + ' — ' + t[1] + ' hub</b> — <span style="opacity:.8;">this subject\'s ' + (t[0] === "study" ? "lectures, resources, briefs, hooks, notes" : t[0] === "test" ? "questions, QBank entry, simulator sets, essays" : t[0] === "review" ? "misses, flashcards, spaced repetition, explanations" : t[0] === "plan" ? "progress, planner, goals, analytics" : "NY distinctions, doctrines, rule cards, glossary") + '</span></button>'; }).join(""); }).join("");
    return h;
  }

  /* ---------------- view: verify25 — the transcript check, reported honestly ---------------- */
  function vVerify25() {
    var h = head("Video Verification — the Transcript Check, Reported Honestly", "Item 3 of the five improvements. Most video-to-chapter matches were made by substance from the lecture materials and were never verified against actual video transcripts, because YouTube blocks the transcript downloads. This page records the fresh attempt and the current status of every subject. Nothing here is dressed up.");
    h += card('<b>The attempt — November 22, 2026.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">The check sampled the unverified subjects\' lectures directly. The videos\' watch pages load, and each page lists an auto-generated English caption track — but when the caption content itself is requested, YouTube\'s endpoint returns <b>HTTP 200 with zero bytes of transcript</b>. This was confirmed on two separate videos (Evidence Lectures 1 and 2) before stopping. That empty response is the same bot-mitigation wall that blocked every earlier attempt: the transcript exists on the page, and the content is withheld from automated downloads.</div><div style="font-size:14px;line-height:1.7;margin-top:6px;"><b>What was NOT done, on purpose:</b> no alternate endpoints, no proxies, no workarounds, no repeated retries — the standing order is to stop when the block appears, and it appeared. <b>Consequence:</b> every match keeps its existing <b>“unverified by transcript”</b> label. No label was upgraded on the strength of a check that did not happen.</div>');
    h += card('<b>Status by subject</b><table class="bf25-table"><tr><th>Subject</th><th>Chapters with a linked video</th><th>Verification status</th></tr>'
      + SUBJ_IDS.map(function (sid) {
        var chs = chaptersOf(sid); var withVid = chs.filter(function (c) { return c.videoId; }).length;
        var status = sid === "civpro"
          ? "Checked properly against the videos' content in the November 13, 2026 substance pass — the only subject verified this way."
          : "Matched by substance from the chapter's lecture materials (Nov 13–19, 2026). NOT verified against transcripts — re-attempted Nov 22, 2026; YouTube still withholds the transcript content. Label: unverified by transcript.";
        return '<tr><td>' + esc(subjName(sid)) + '</td><td>' + withVid + ' of ' + chs.length + '</td><td>' + status + '</td></tr>';
      }).join("") + '</table>' + note(" When YouTube's block lifts — or transcripts are supplied another legitimate way — each match can be re-verified chapter by chapter against its doctrine, and this table is where the upgrade will be recorded."));
    h += card('<b>What “matched by substance” means.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">For every chapter, the chapter\'s actual lecture materials (its resources, rules, and cases) were read first, and a video was linked only when its stated content covered the same doctrine. That is a real check of fit — it is how Civil Procedure was verified in full — but it is not a transcript check, and this page does not call it one.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Content updates & verification queue", "bfGo23('fresh23')") + btn("Video & Script Studio", "switchDeskView('studio')") + '</div>');
    return h;
  }

  /* ---------------- view: speed25 — before / after, honestly ---------------- */
  function vSpeed25() {
    var nav = null, res = [];
    try { nav = performance.getEntriesByType("navigation")[0]; res = performance.getEntriesByType("resource") || []; } catch (e) {}
    var scriptRes = res.filter(function (r) { return /\.js(\?|$)/.test(r.name); });
    var scriptBytes = scriptRes.reduce(function (a, r) { return a + (r.transferSize || r.encodedBodySize || 0); }, 0);
    var h = head("Speed — Load Time and Bundle, Before and After", "Item 5 of the five improvements. The app had grown to more than 16 megabytes of JavaScript loaded the slow way. This page gives the measured before numbers, exactly what was trimmed, and your own device's real timing for this load — from the browser's timing API, not a benchmark invented for the occasion.");
    h += card('<b>Before this build (measured November 22, 2026).</b><table class="bf25-table"><tr><th>Measure</th><th>Before</th></tr>'
      + '<tr><td>Referenced local files (JS + CSS)</td><td>106</td></tr>'
      + '<tr><td>JavaScript, total</td><td>16,371,099 bytes</td></tr>'
      + '<tr><td>CSS, total</td><td>169,951 bytes</td></tr>'
      + '<tr><td>index.html</td><td>83,456 bytes</td></tr>'
      + '<tr><td>Total page payload</td><td>16,624,506 bytes (≈ 15.9 MiB)</td></tr>'
      + '<tr><td>How scripts loaded</td><td>Every script parser-blocking: the browser stopped on each of the 90+ scripts in turn</td></tr>'
      + '<tr><td>Font stylesheets</td><td>3 separate requests</td></tr></table>');
    h += card('<b>The trims shipped in this build.</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">1. <b>Every script now carries <span style="font-family:monospace;">defer</span>.</b> Deferred scripts still download in parallel and still execute in the original order — nothing about behavior changes — but the HTML parser never stops to execute them one by one, so the page paints and becomes readable before the full bundle has run.<br>2. <b>The three Google Fonts requests are combined into one</b> stylesheet covering all five families — two fewer network round-trips before first paint.<br>3. <b>Nothing was deleted to fake a smaller number.</b> This build ADDS content (the features25 layer itself), so the honest after story is about how the page loads, not a smaller byte total: bytes are roughly the same, blocking is gone.</div>');
    var live = '<b>Your device, this load (measured just now).</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">';
    if (nav) {
      live += 'Time to DOMContentLoaded: <b>' + Math.round(nav.domContentLoadedEventEnd) + ' ms</b> · full load event: <b>' + Math.round(nav.loadEventEnd || nav.duration) + ' ms</b> · scripts fetched so far: <b>' + scriptRes.length + '</b>' + (scriptBytes ? ' · script bytes over the wire (compressed, as reported by your browser): <b>' + scriptBytes.toLocaleString() + '</b>' : '') + '.<br>These numbers are your device, your network, this visit — reload the page and open this view again to see a fresh measurement.';
    } else {
      live += 'Your browser did not expose timing entries here, so no number is shown rather than an invented one.';
    }
    live += '</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Re-measure (reloads the app)", "location.reload()") + btn("Offline mode & cache status", "bfGo('offline')") + btn("Settings, backup & offline bank", "bfGo5('settings5')") + '</div>';
    h += card(live);
    return h;
  }

  /* ---------------- the regroup: More-panel search filter ---------------- */
  window.bf25NavFilter = function (q) {
    try {
      var panel = document.getElementById("more-panel"); if (!panel) return;
      q = String(q || "").trim().toLowerCase();
      var btns = panel.querySelectorAll(".nav-btn");
      if (!q) {
        panel.querySelectorAll("[data-bf25f]").forEach(function (el) { el.style.display = ""; el.removeAttribute("data-bf25f"); });
        return;
      }
      btns.forEach(function (b) {
        var hit = b.textContent.toLowerCase().indexOf(q) >= 0;
        b.style.display = hit ? "" : "none"; b.setAttribute("data-bf25f", "1");
      });
      panel.querySelectorAll(".nav-group").forEach(function (g) {
        var any = false;
        g.querySelectorAll(".nav-btn").forEach(function (b) { if (b.style.display !== "none") any = true; });
        var dyn = g.querySelector("#subject-nav-list");
        if (dyn && dyn.children.length) any = true;
        g.style.display = any ? "" : "none"; g.setAttribute("data-bf25f", "1");
      });
      panel.querySelectorAll(".bf25-task").forEach(function (t) {
        var any = false;
        t.querySelectorAll(".nav-group").forEach(function (g) { if (g.style.display !== "none") any = true; });
        t.style.display = any ? "" : "none"; t.setAttribute("data-bf25f", "1");
      });
    } catch (e) {}
  };

  /* ---------------- subject-card task buttons (Giorgi's regroup correction) ---------------- */
  function injectTaskRows() {
    try {
      var cards = document.querySelectorAll(".bf8-subject-card");
      cards.forEach(function (cardEl) {
        if (cardEl.querySelector(".bf25-task-row")) return;
        var lecBtn = cardEl.querySelector("button[onclick*=\"openSubject\"]");
        if (!lecBtn) return;
        var m = /openSubject\('([a-z]+)'/.exec(lecBtn.getAttribute("onclick") || "");
        if (!m) return;
        var sid = m[1];
        var row = document.createElement("div");
        row.className = "bf25-task-row";
        row.innerHTML = '<span class="bf25-task-row-label">By task:</span>' + TASKS25.map(function (t) { return '<button class="btn btn-sm" onclick="bf25GoTask(\'' + t[0] + '\',\'' + sid + '\')">' + t[1] + '</button>'; }).join("");
        var tabRow = cardEl.querySelector(".bf8-tab-row");
        if (tabRow && tabRow.parentNode) tabRow.parentNode.insertBefore(row, tabRow.nextSibling);
        else cardEl.appendChild(row);
      });
    } catch (e) {}
  }

  /* ---------------- dispatch ---------------- */
  var BF25_VIEWS = { q25: 1, sim25: 1, hooks25: 1, hub25: 1, index25: 1, verify25: 1, speed25: 1 };
  function render25(view) {
    if (view === "q25") return vQ25();
    if (view === "sim25") return vSim25();
    if (view === "hooks25") return vHooks25();
    if (view === "hub25") return vHub25();
    if (view === "index25") return vIndex25();
    if (view === "verify25") return vVerify25();
    if (view === "speed25") return vSpeed25();
    return "";
  }
  window.bfGo25 = function (view) {
    S25.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };
  var __b25OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __b25OrigRenderAll();
    try {
      if (BF25_VIEWS[S25.view] && STATE.deskView === S25.view) { var m = main(); if (m) m.innerHTML = render25(S25.view); }
      else if (!BF25_VIEWS[STATE.deskView]) { S25.view = null; }
      Object.keys(BF25_VIEWS).forEach(function (v) { var el = document.getElementById("desk25-" + v); if (el) el.classList.toggle("active", STATE.deskView === v); });
      injectTaskRows();
    } catch (e) {}
  };

  /* Keep the Memory Book nav badge honest: it said "36 hooks"; the live total
     is the first batch plus this one. */
  try {
    var pill = document.querySelector("#desk21-hooks21 .pill-badge");
    if (pill) pill.textContent = (36 + HOOKS25.length) + " hooks";
  } catch (e) {}
})();
