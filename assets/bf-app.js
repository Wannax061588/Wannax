
"use strict";
/* BarForge standalone — full bank embedded in assets/data.js; progress saved on this device. */
var SUBJECTS = ["Civil Procedure","Constitutional Law","Contracts","Criminal Law & Procedure","Evidence","Real Property","Torts","Business Associations","Family Law"];
var CARD_SUBJECTS = SUBJECTS.concat(["Criminal Law","Criminal Procedure","Secured Transactions","Trusts & Estates","PR & NYLE","Memory Training"]);
var LETTERS = ["A","B","C","D","E","F"];
var D = window.BF || { q: [], c: [], e: [], p: [] };
var QUESTIONS = D.q.map(function (r) { return { id: r[0], subject: r[1], type: r[2], badge: r[3], stem: r[4], options: r[5], correct: r[6], explanation: r[7], setLabel: r[8] }; });
var CARDS = D.c.map(function (r) { return { id: r[0], subject: r[1], topic: r[2], front: r[3], back: r[4], source: r[5] }; });
var ESSAYS = D.e.map(function (r) { return { id: r[0], exam: r[1], number: r[2], subject: r[3], text: r[4], asked: r[5], a1: r[6], a2: r[7] }; });
var PODCASTS = D.p.map(function (r) { return { series: r[0], episode: r[1], title: r[2], subject: r[3], dur: r[4], date: r[5], topics: r[6], script: r[7], audio: r[8] || "" }; });
var QBYID = {}; QUESTIONS.forEach(function (q) { QBYID[q.id] = q; });
var CBYID = {}; CARDS.forEach(function (c) { CBYID[c.id] = c; });

/* ---------------- persistence (this device only) ---------------- */
var LS_KEY = "barforge-standalone-v1";
function freshProgress() { return { mq: [], mc: [], notebook: [], stats: {}, streak: { count: 0, last: null }, alarm: null, tests: [], fixed: {}, fixedResume: {} }; }
var P = freshProgress();
try {
  var raw = window.localStorage.getItem(LS_KEY);
  if (raw) {
    var parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      if (Array.isArray(parsed.mq)) P.mq = parsed.mq.filter(function (x) { return typeof x === "string"; });
      if (Array.isArray(parsed.mc)) P.mc = parsed.mc.filter(function (x) { return typeof x === "string"; });
      if (Array.isArray(parsed.notebook)) P.notebook = parsed.notebook.filter(function (x) { return typeof x === "string"; });
      if (parsed.stats && typeof parsed.stats === "object") P.stats = parsed.stats;
      if (parsed.streak && typeof parsed.streak === "object") P.streak = { count: Number(parsed.streak.count) || 0, last: parsed.streak.last || null };
      if (typeof parsed.alarm === "string") P.alarm = parsed.alarm;
      if (Array.isArray(parsed.tests)) P.tests = parsed.tests;
      if (parsed.fixed && typeof parsed.fixed === "object") P.fixed = parsed.fixed;
      if (parsed.fixedResume && typeof parsed.fixedResume === "object") P.fixedResume = parsed.fixedResume;
    }
  }
} catch (err) { P = freshProgress(); }
P.mq.forEach(function (id) { if (P.notebook.indexOf(id) < 0) P.notebook.push(id); });
function save() { try { window.localStorage.setItem(LS_KEY, JSON.stringify(P)); } catch (err) { /* storage unavailable */ } }
function localDateStr(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function touchStreak() {
  var today = localDateStr();
  if (P.streak.last === today) return;
  var y = new Date(); y.setDate(y.getDate() - 1);
  P.streak = { count: P.streak.last === localDateStr(y) ? P.streak.count + 1 : 1, last: today };
}
function recordAnswer(q, correct, mistakesMode) {
  if (!mistakesMode) {
    var s = P.stats[q.subject] || { answered: 0, correct: 0 };
    s.answered += 1; if (correct) s.correct += 1;
    P.stats[q.subject] = s;
  }
  if (!correct) { if (P.mq.indexOf(q.id) < 0) P.mq.push(q.id); if (P.notebook.indexOf(q.id) < 0) P.notebook.push(q.id); }
  else if (mistakesMode) { P.mq = P.mq.filter(function (id) { return id !== q.id; }); }
  touchStreak(); save();
}
function recordCard(card, known, mistakesMode) {
  if (!known) { if (P.mc.indexOf(card.id) < 0) P.mc.push(card.id); }
  else if (mistakesMode) { P.mc = P.mc.filter(function (id) { return id !== card.id; }); }
  touchStreak(); save();
}

/* ---------------- helpers ---------------- */

/* Gio rule: never a bare number — always number + name (e.g. "Rule 33 — Interrogatories"). Render-time expansion. */
var FRCP_NAMES={1:"Scope and Purpose",2:"One Form of Action",3:"Commencing an Action",4:"Summons",4.1:"Serving Other Process",5:"Serving and Filing Pleadings and Other Papers",5.1:"Constitutional Challenge to a Statute",5.2:"Privacy Protection",6:"Computing and Extending Time",7:"Pleadings Allowed; Form of Motions",7.1:"Disclosure Statement",8:"General Rules of Pleading",9:"Pleading Special Matters",10:"Form of Pleadings",11:"Signing Pleadings, Motions, and Other Papers; Sanctions",12:"Defenses and Objections",13:"Counterclaim and Crossclaim",14:"Third-Party Practice (Impleader)",15:"Amended and Supplemental Pleadings",16:"Pretrial Conferences; Scheduling; Management",17:"Plaintiff and Defendant; Capacity; Public Officers",18:"Joinder of Claims",19:"Required Joinder of Parties",20:"Permissive Joinder of Parties",21:"Misjoinder and Nonjoinder of Parties",22:"Interpleader",23:"Class Actions",23.1:"Derivative Actions",23.2:"Actions Relating to Unincorporated Associations",24:"Intervention",25:"Substitution of Parties",26:"Duty to Disclose; General Provisions Governing Discovery",27:"Depositions to Perpetuate Testimony",28:"Persons Before Whom Depositions May Be Taken",29:"Stipulations About Discovery Procedure",30:"Depositions by Oral Examination",31:"Depositions by Written Questions",32:"Using Depositions in Court Proceedings",33:"Interrogatories",34:"Producing Documents, ESI, and Tangible Things; Entry onto Land",35:"Physical and Mental Examinations",36:"Requests for Admission",37:"Failure to Make Disclosures or to Cooperate in Discovery; Sanctions",38:"Right to a Jury Trial; Demand",39:"Trial by Jury or by the Court",40:"Scheduling Cases for Trial",41:"Dismissal of Actions",42:"Consolidation; Separate Trials",43:"Taking Testimony",44:"Proving an Official Record",44.1:"Determining Foreign Law",45:"Subpoena",46:"Objections to a Ruling or Order",47:"Selecting Jurors",48:"Number of Jurors; Verdict",49:"Special Verdict; General Verdict and Questions",50:"Judgment as a Matter of Law",51:"Instructions to the Jury",52:"Findings and Conclusions by the Court",53:"Masters",54:"Judgment; Costs",55:"Default; Default Judgment",56:"Summary Judgment",57:"Declaratory Judgment",58:"Entering Judgment",59:"New Trial; Altering or Amending a Judgment",60:"Relief from a Judgment or Order",61:"Harmless Error",62:"Stay of Proceedings to Enforce a Judgment",63:"Inability of a Judge to Proceed",64:"Seizing a Person or Property",65:"Injunctions and Restraining Orders",65.1:"Security: Proceedings Against a Surety",66:"Receivers",67:"Deposit into Court",68:"Offer of Judgment",69:"Execution",70:"Enforcing a Judgment for a Specific Act",71:"Enforcing Relief For or Against a Nonparty",77:"Conducting Business; Clerk's Authority",78:"Motions Day",79:"Records Kept by the Clerk",81:"Applicability in General",82:"Jurisdiction and Venue Unaffected",83:"Rules by District Courts; Judge's Directives",84:"Forms",86:"Effective Dates"};
var FRE_NAMES={101:"Scope",102:"Purpose",103:"Rulings on Evidence",104:"Preliminary Questions",105:"Limiting Instruction",106:"Remainder of Related Writings",201:"Judicial Notice of Adjudicative Facts",301:"Presumptions in Civil Cases",302:"State Law Presumptions",401:"Test for Relevant Evidence",402:"General Admissibility of Relevant Evidence",403:"Excluding Relevant Evidence for Prejudice, Confusion, or Waste of Time",404:"Character Evidence",406:"Habit; Routine Practice",407:"Subsequent Remedial Measures",408:"Compromise Offers and Negotiations",409:"Offers to Pay Medical Expenses",410:"Pleas, Plea Discussions, and Related Statements",411:"Liability Insurance",412:"Sex-Offense Cases: Victim's Sexual Behavior",413:"Similar Crimes in Sexual-Assault Cases",414:"Similar Crimes in Child-Molestation Cases",415:"Similar Acts in Civil Cases Involving Sexual Assault or Child Molestation",501:"Privilege in General",502:"Attorney-Client Privilege and Work Product; Limitations on Waiver",601:"Competency to Testify",602:"Need for Personal Knowledge",603:"Oath or Affirmation",604:"Interpreter",605:"Judge's Competency as a Witness",606:"Juror's Competency as a Witness",607:"Who May Impeach a Witness",608:"Impeachment by Character for Truthfulness",609:"Impeachment by Criminal Conviction",610:"Religious Beliefs or Opinions",611:"Mode and Order of Examining Witnesses",612:"Writing Used to Refresh Memory",613:"Witness's Prior Statement",614:"Court's Calling or Examining a Witness",615:"Excluding Witnesses",701:"Opinion Testimony by Lay Witnesses",702:"Testimony by Expert Witnesses",703:"Bases of an Expert's Opinion",704:"Opinion on an Ultimate Issue",705:"Disclosing the Facts or Data Underlying an Expert's Opinion",706:"Court-Appointed Expert Witnesses",801:"Definitions (Hearsay)",802:"The Rule Against Hearsay",803:"Hearsay Exceptions — Declarant Available",804:"Hearsay Exceptions — Declarant Unavailable",805:"Hearsay Within Hearsay",806:"Attacking and Supporting the Declarant's Credibility",807:"Residual Hearsay Exception",901:"Authenticating or Identifying Evidence",902:"Evidence That Is Self-Authenticating",903:"Subscribing Witness's Testimony",1001:"Definitions (Best Evidence)",1002:"Requirement of the Original",1003:"Admissibility of Duplicates",1004:"Admissibility of Other Evidence of Content",1005:"Copies of Public Records",1006:"Summaries to Prove Content",1007:"Testimony or Statement of a Party",1008:"Functions of the Court and Jury",1101:"Applicability of the Rules"};
var UCC_ART={1:"General Provisions",2:"Sales",2.5:"Leases (Article 2A)",3:"Negotiable Instruments",4:"Bank Deposits and Collections",4.5:"Funds Transfers (Article 4A)",5:"Letters of Credit",6:"Bulk Sales",7:"Documents of Title",8:"Investment Securities",9:"Secured Transactions"};
var CPLR_ART={1:"General Provisions",2:"Limitations of Time",3:"Jurisdiction and Service, Appearance and Choice of Court",4:"Special Proceedings",5:"Venue",10:"Parties Generally",14:"Contribution",16:"Limited Joint Liability",23:"Class Actions",30:"Remedies and Pleading",31:"Disclosure",32:"Accelerated Judgment",45:"Evidence",50:"Judgments Generally",51:"Enforcement of Judgments and Orders Generally",52:"Enforcement of Money Judgments",55:"Appeals Generally",56:"Appeals to the Court of Appeals",57:"Appeals to the Appellate Division",70:"Habeas Corpus",78:"Proceeding Against Body or Officer (Special Proceeding)"};
var CPLR_SEC={203:"Method of Computing Limitations Periods; Relation-Back",204:"Stay of Commencement of Action",205:"Termination of Action (Six-Month Saving)",207:"Defendant's Departure from State",208:"Infancy or Insanity Toll",210:"Death of a Party",211:"Nonresident Defendant",213:"Six-Year Limitations Period",214:"Three-Year Limitations Period",214.1:"Medical Malpractice Limitations (CPLR 214-a)",215:"One-Year Limitations Period",216:"Other Limitations Periods",301:"Jurisdiction over Persons, Property or Status",302:"Long-Arm Jurisdiction",304:"Summons; Supplemental Summons",306:"Proof of Service",307:"Personal Service upon the State",308:"Personal Service upon a Natural Person",309:"Service upon an Infant or Incompetent",310:"Service upon a Corporation or Governmental Subdivision",311:"Service upon a Corporation",312:"Service upon a Partnership",313:"Service Outside the State",314:"Service Without the State in Certain Actions",315:"Service by Publication",316:"Service by Publication in Matrimonial Actions",317:"Defense by a Person to Whom Summons Not Personally Delivered",318:"Designation of Agent for Service",321:"Attorneys",1002:"Motion Papers",1201:"Stipulations",1411:"Pure Comparative Negligence",1601:"Limited Joint Liability (CPLR Article 16)",2001:"Mistakes, Omissions, Defects and Irregularities",2103:"Service of Papers",2104:"Stipulation of Settlement",2106:"Affirmation of Truth",2214:"Motion Papers; Answering Affidavits",2215:"Relief Demanded by Other than Moving Party",2301:"Scope of Subpoena",2307:"Subpoena Duces Tecum",3101:"Scope of Disclosure",3102:"Method of Obtaining Disclosure",3106:"Priority of Depositions",3110:"Where Deposition Taken",3116:"Signing Deposition; Physical Examination",3120:"Discovery and Production of Documents",3122:"Objections to Disclosure Demands",3123:"Admission as to Matters of Fact",3124:"Failure to Disclose (Motion to Compel)",3126:"Penalties for Refusal to Disclose",3130:"Interrogatories",3132:"Use of Interrogatories",3133:"Service of Interrogatories",3140:"Disclosure Against State",3211:"Motion to Dismiss",3212:"Motion for Summary Judgment",3213:"Motion for Summary Judgment in Lieu of Complaint",3215:"Default Judgment",3216:"Want of Prosecution",3217:"Voluntary Discontinuance",3218:"Judgment by Confession",3219:"Tender",3220:"Offer to Compromise",3221:"Offer to Liquidate Damages Conditionally",3404:"Dismissal of Abandoned Cases",3406:"Mandatory Filing",4101:"Issues Triable by Jury",4110:"Number of Jurors",4111:"General and Special Verdicts",4401:"Motion for Judgment During Trial",4404:"Post-Trial Motion for Judgment or New Trial",4502:"Spouse Privilege",4503:"Attorney-Client Privilege",4504:"Physician-Patient Privilege",4505:"Clergy Privilege",4507:"Psychologist Privilege",4508:"Social Worker Privilege",4510:"Rape Crisis Counselor Privilege",4518:"Business Records",4519:"Dead Man's Statute",4545:"Collateral Source Rule",4547:"Compromise and Offers to Compromise",4548:"Privileged Communication (Electronic)",5501:"Scope of Review",5512:"Appealable Paper",5513:"Time to Appeal",5515:"Taking an Appeal",5516:"Stay",5519:"Stay of Enforcement",5520:"Omissions",5521:"Pre-Argument Statement",5522:"Statement of Appeal",5523:"Settlement of Transcript",5525:"Preparation of Transcript",5526:"Content of Record",5527:"Agreed Statement",5528:"Briefs",5529:"Form of Briefs",55531:"Description of Action",5601:"Appeals to Court of Appeals as of Right",5602:"Appeals to Court of Appeals by Permission",5701:"Appeals to Appellate Division as of Right",5703:"Appeals to Appellate Division by Permission",7801:"Nature of Proceeding (Article 78)",7803:"Questions Raised (Article 78)",7804:"Procedure (Article 78)"};
var PENAL_ART={10:"Preliminary",15:"Culpability",20:"Parties to Offenses",25:"Defenses",30:"Fitness to Proceed",35:"Justification",40:"Mental Disease or Defect",60:"Sentences of Imprisonment",65:"Probation",70:"Sentences of Imprisonment",100:"Attempt",105:"Conspiracy",110:"Criminal Facilitation",115:"Criminal Solicitation",120:"Assault and Related Offenses",121:"Strangulation",125:"Homicide",130:"Sex Offenses",135:"Kidnapping, Coercion and Related Offenses",140:"Burglary and Related Offenses",145:"Criminal Mischief",150:"Arson",155:"Larceny",156:"Computer Offenses",158:"Benefit Card Offenses",160:"Robbery",165:"Other Offenses Relating to Theft",170:"Forgery and Related Offenses",1178:"Criminal Diversion of Prescription Medication",11190:"Other Frauds",195:"Official Misconduct and Obstruction",200:"Bribery Involving Public Servants",205:"Escape and Related Offenses",210:"Perjury and Related Offenses",215:"Offenses Relating to Judicial Proceedings",220:"Controlled Substances Offenses",221:"Offenses Involving Marihuana",230:"Prostitution Offenses",235:"Obscenity",240:"Offenses Against Public Order",241:"Harassment of Rent Regulated Tenants",245:"Offenses Against Public Sensibilities",250:"Offenses Against the Right to Privacy",255:"Offenses Affecting the Marital Relationship",260:"Offenses Relating to Children",263:"Sexual Performance by a Child",265:"Firearms and Other Dangerous Weapons",270:"Other Offenses Relating to Public Safety",2470:"Money Laundering",700:"Eavesdropping Warrants",720:"Youthful Offenders",730:"Fitness to Proceed"};
var USC_SEC={1331:"Federal-Question Jurisdiction",1332:"Diversity Jurisdiction",1333:"Admiralty Jurisdiction",1334:"Bankruptcy Jurisdiction",1337:"Commerce Jurisdiction",1338:"Patent and Copyright Jurisdiction",1343:"Civil Rights Jurisdiction",1367:"Supplemental Jurisdiction",1391:"Venue Generally",1404:"Change of Venue",1406:"Cure or Waiver of Defects (Venue)",1441:"Removal of Civil Actions",1446:"Procedure for Removal",1291:"Final Decisions of District Courts",1292:"Interlocutory Decisions",1982:"Property Rights of Citizens",1983:"Civil Action for Deprivation of Rights",191988:"Attorney's Fees in Civil Rights Cases",2072:"Rules Enabling Act",1651:"All Writs Act",1652:"Rules of Decision Act (Erie)",1738:"Full Faith and Credit",2201:"Declaratory Judgment Act",2202:"Further Relief",2412:"Equal Access to Justice Act",2671:"Federal Tort Claims Act",26813:"Service of Process"};
function nameIt(t) {
  t = String(t);
  /* UCC § 2-314 -> UCC § 2-314 (Article 2 — Sales) */
  t = t.replace(/\bUCC\s*§\s*(\d+)-(\d+[a-z]?)/g, function (m, a) { return UCC_ART[a] ? m + " (Article " + a + " — " + UCC_ART[a] + ")" : m; });
  /* CPLR 3212 / CPLR § 3212 */
  t = t.replace(/\bCPLR\s*§?\s*(\d{3,4})(-a)?\b(?!\s*—)/g, function (m, n, suf) { var k = suf ? (n + ".1") : n; return CPLR_SEC[k] ? m + " — " + CPLR_SEC[k] : (CPLR_SEC[n] ? m + " — " + CPLR_SEC[n] : m); });
  /* Penal Law § 125.25 */
  t = t.replace(/\bPenal Law\s*§\s*(\d{2,3})(?:\.\d+)?\b(?!\s*\()/g, function (m, n) { var a = PENAL_ART[n] || PENAL_ART[Math.floor(n / 5) * 5]; return a ? m + " (Article " + n + " — " + a + ")" : m; });
  /* Prefixed Articles */
  t = t.replace(/\b(UCC|CPLR|Penal Law)\s+Article\s+(\d+)\b(?!\s*—)/g, function (m, pre, n) { var map = pre === "UCC" ? UCC_ART : pre === "CPLR" ? CPLR_ART : PENAL_ART; return map[n] ? m + " — " + map[n] : m; });
  /* § 1331 etc (federal) when not already named */
  t = t.replace(/§\s*(1331|1332|1333|1334|1337|1338|1343|1367|1391|1404|1406|1441|1446|1291|1292|1982|1983|1985|1988|2072|1651|1652|1738|2201|2202)\b(?!\s*\()/g, function (m, n) { return m + " (" + USC_SEC[n] + ")"; });
  /* Rule N — FRE if >=101, else FRCP */
  t = t.replace(/\bRule\s+(\d+(?:\.\d+)?)((?:\([a-zA-Z0-9]+\))*)(?=[\s,.;:]|$)(?!\s*—)/g, function (m, n, sub) { var name = Number(n) >= 101 ? FRE_NAMES[n] : FRCP_NAMES[n]; return name ? "Rule " + n + sub + " — " + name : m; });
  return t;
}
function esc(s) { return nameIt(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function shuffle(arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function stemHtml(text) { return '<div class="stem">' + String(text).split("\n\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>"; }
function badgeHtml(badge) {
  if (badge === "official") return '<span class="badge official">NCBE (official)</span>';
  if (badge === "ny") return '<span class="badge ny">BarForge · NY law</span>';
  return '<span class="badge">BarForge</span>';
}
function fmtClock(totalSec) { var s = Math.max(0, Math.round(totalSec)); var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60; return (h > 0 ? h + ":" + String(m).padStart(2, "0") : String(m)) + ":" + String(sec).padStart(2, "0"); }
function backHead(title, right) {
  return '<div class="backhead"><button type="button" class="backbtn" data-act="back" aria-label="Back">←</button><h1>' + esc(title) + "</h1>" + (right || "") + "</div>";
}
function boldHtml(line) {
  return esc(line).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}
var STOPWORDS = {};
"the a an of to in is are was were that this it its for on by with as at from or and not no yes because under over than then which who whom what when where into does did".split(" ").forEach(function (w) { STOPWORDS[w] = 1; });
function keyTerms(text) {
  var seen = {}, out = [];
  String(text).toLowerCase().replace(/[^a-z0-9' -]/g, " ").split(/\s+/).forEach(function (w) {
    if (w.length >= 4 && !STOPWORDS[w] && !seen[w]) { seen[w] = 1; out.push(w); }
  });
  return out;
}
function gradeSpeech(q, transcript) {
  var said = String(transcript || "").toLowerCase();
  if (!said.trim()) return false;
  return q.correct.every(function (idx) {
    var terms = keyTerms(q.options[idx] || "");
    if (!terms.length) return false;
    var hits = terms.filter(function (t) { return said.indexOf(t) >= 0; }).length;
    return hits >= Math.max(1, Math.ceil(terms.length / 2));
  });
}
function speakText(text) {
  if (!("speechSynthesis" in window)) return false;
  try {
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.rate = 0.98;
    window.speechSynthesis.speak(u);
    return true;
  } catch (err) { return false; }
}
function stopSpeaking() { readingAloud = false; if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} } }
var readingAloud = false, readResumeTimer = null;
function readAloudText(text, rate, onDone) {
  if (!("speechSynthesis" in window)) return false;
  stopSpeaking();
  /* Chunk into short utterances: iOS/Chrome cut off one very long utterance. */
  var chunks = [];
  String(text).split(/\n+/).forEach(function (para) {
    var sentences = para.match(/[^.!?]+[.!?]+["'\u201d)]?\s*|[^.!?]+$/g) || [para];
    var cur = "";
    sentences.forEach(function (sent) {
      if ((cur + sent).length > 220 && cur) { chunks.push(cur); cur = sent; }
      else cur += sent;
    });
    if (cur.trim()) chunks.push(cur);
  });
  chunks = chunks.map(function (c) { return c.trim(); }).filter(Boolean);
  if (!chunks.length) return false;
  readingAloud = true;
  chunks.forEach(function (chunk, i) {
    var u = new SpeechSynthesisUtterance(chunk);
    u.rate = rate || 0.98;
    if (i === chunks.length - 1) u.onend = function () { readingAloud = false; var b = document.getElementById("podcast-read-btn"); if (b) b.textContent = "Read aloud"; if (onDone) onDone(); };
    window.speechSynthesis.speak(u);
  });
  if (!readResumeTimer) readResumeTimer = window.setInterval(function () {
    if (readingAloud && window.speechSynthesis.speaking && !window.speechSynthesis.paused) { try { window.speechSynthesis.resume(); } catch (err) {} }
  }, 10000);
  return true;
}
function srSupported() { return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition); }
function listenOnce(cb) {
  var Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Ctor) { cb(""); return; }
  var rec = new Ctor();
  rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1;
  var done = false;
  function finish(t) { if (!done) { done = true; cb(t); } }
  rec.onresult = function (e) { var first = e.results && e.results[0] && e.results[0][0]; finish(first ? first.transcript : ""); };
  rec.onend = function () { finish(""); };
  rec.onerror = function () { finish(""); };
  try { rec.start(); } catch (err) { finish(""); return; }
  window.setTimeout(function () { try { rec.stop(); } catch (err) {} finish(""); }, 20000);
}

/* ---------------- app state & router ---------------- */
var app = document.getElementById("app");
var S = { screen: "home" };
var timers = [];
function later(fn, ms) { timers.push(window.setTimeout(fn, ms)); }
function every(fn, ms) { timers.push(window.setInterval(fn, ms)); }
function clearTimers() { timers.forEach(function (t) { window.clearTimeout(t); window.clearInterval(t); }); timers = []; }
function go(screen) { clearTimers(); stopSpeaking(); if (typeof podTTSStop === "function") podTTSStop(); if (typeof nbStopAudio === "function" && screen.screen !== "notebook") nbStopAudio(); var pa = document.getElementById("podcast-audio"); if (pa) { try { pa.pause(); } catch (err) {} } S = screen; render(); window.scrollTo(0, 0); }
function counts() {
  var official = QUESTIONS.filter(function (q) { return q.badge === "official"; }).length;
  return { official: official, created: QUESTIONS.length - official, essays: ESSAYS.length, cards: CARDS.length };
}
function modeRow(act, title, sub, cls, icon, badge) {
  return '<button type="button" class="modecard ' + (cls || "") + '" data-act="' + act + '">' +
    (badge != null && badge !== "" ? '<span class="modebadge">' + esc(badge) + "</span>" : "") +
    '<span class="modeicon" aria-hidden="true">' + (icon || "⚖️") + '</span><span class="t">' + esc(title) +
    '</span><span class="s">' + esc(sub) + "</span></button>";
}
function isStandalone() {
  return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
}

function renderHome() {
  var c = counts();
  var totalAnswered = 0, totalCorrect = 0;
  Object.keys(P.stats).forEach(function (k) { totalAnswered += P.stats[k].answered || 0; totalCorrect += P.stats[k].correct || 0; });
  var streak = P.streak.count;
  var html = '<p class="small dim" style="margin:0;font-weight:500">New York Bar Exam · NextGen · July 2028</p>';
  html += '<p style="margin:.5rem 0 0;font-size:1.125rem;font-weight:600;line-height:1.4" class="gold">' +
    c.official + " official sample questions · " + c.created + " BarForge practice questions · " +
    c.essays + " official essays · " + c.cards + " topic flashcards</p>";
  if (streak > 0 || totalAnswered > 0) {
    html += '<p class="small dim" style="margin:.5rem 0 0">' +
      (streak > 0 ? "🔥 " + streak + "-day study streak" + (totalAnswered > 0 ? " · " : "") : "") +
      (totalAnswered > 0 ? totalCorrect + "/" + totalAnswered + " correct across all subjects" : "") + "</p>";
  }
  html += '<div class="modegrid" style="margin-top:1.25rem">';
  html += modeRow("cardsSetup", "Flashcards", "Flip, then Know or Don't know — memory hook on every card", "", "🃏", c.cards);
  html += modeRow("quizSetup", "Multiple Choice", "One subject or a Compilation — timed, with explanations", "", "🎯", c.official + c.created);
  html += modeRow("testsSetup", "Tests", "Fixed subject tests + Mixed — exam conditions, timed, flagged", "", "⏱️", "364");
  html += modeRow("speakSetup", "Speak the Answer", "Hear it, answer out loud, graded on key terms", "", "🎙️", "");
  html += modeRow("podcasts", "Podcasts", "Listen or read the transcript, episode by episode", "", "🎧", PODCASTS.length);
  html += modeRow("essays", "Essays", "Official MEE essays with both sample answers", "", "✍️", c.essays);
  html += modeRow("alarm", "Alarm", P.alarm ? "Set for " + P.alarm + " — stops after 3 correct spoken answers" : "Wake up to 3 spoken questions", "", "⏰", P.alarm || "");
  html += modeRow("browse", "Browse Questions", "Search the whole bank — read-only", "", "🔎", c.official + c.created);
  html += modeRow("transfer", "Transfer progress", "Move mistakes, notebook, stats and test history between links", "", "🔁", "");
  html += modeRow("mistakesQuiz", "Mistakes-Only Multiple Choice", P.mq.length ? P.mq.length + " questions you got wrong — get one right here and it graduates off the list" : "Only questions you got wrong — none yet, keep it that way", "mistake wide", "❌", P.mq.length);
  html += modeRow("notebook", "Mistake Notebook", P.notebook.length ? P.notebook.length + " entries — black-letter rule, simplified explanation, the trap, and a memory hook for every mistake" : "Black-letter rules from your mistakes — entries appear here automatically when you miss a question", "mistake wide", "📓", P.notebook.length);
  if (P.mc.length) html += modeRow("mistakesCards", "Mistakes Cards", "Cards you marked Don't know", "mistake wide", "🃏", P.mc.length);
  html += "</div>";
  if (!isStandalone()) {
    html += '<div class="card mt"><p style="margin:0;line-height:1.6"><strong class="gold">Put BarForge on your home screen:</strong> in Safari, tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>. It opens full-screen with its own icon, like a regular app. Your mistakes, stats, streak, alarm, and test history save on this phone.</p></div>';
  }
  var statSubjects = Object.keys(P.stats).filter(function (k) { return P.stats[k].answered > 0; })
    .sort(function (a, b) { return P.stats[b].answered - P.stats[a].answered; });
  if (statSubjects.length) {
    html += '<h2 class="mt2">Accuracy by subject</h2><div class="card">';
    statSubjects.forEach(function (s) {
      var st = P.stats[s];
      html += '<div class="statrow"><span class="small">' + esc(s) + '</span><span class="small dim num">' + st.correct + "/" + st.answered + " · " + Math.round(st.correct / Math.max(1, st.answered) * 100) + "%" + (st.timed ? " · avg " + fmtClock(Math.round(st.timeSec / st.timed)) + "/q" : "") + "</span></div>";
    });
    html += "</div>";
  }
  return html;
}

/* -------- subject setup (Multiple Choice / Speak) -------- */
function renderSubjectSetup(speak) {
  var pool = speak ? QUESTIONS.filter(function (q) { return q.type !== "reveal"; }) : QUESTIONS;
  var html = backHead(speak ? "Speak the Answer" : "Multiple Choice");
  html += '<p class="small dim mb" style="margin-top:0">Choose one subject, or take a Compilation mix of everything in the bank.</p><div class="stack">';
  html += '<button type="button" class="rowbtn hero" data-act="compilation"><span class="grow"><span class="t gold">Compilation</span><span class="s">All subjects mixed — ' + pool.length + ' questions</span></span></button>';
  SUBJECTS.forEach(function (s) {
    var qs = pool.filter(function (q) { return q.subject === s; });
    var official = qs.filter(function (q) { return q.badge === "official"; }).length;
    var isSets = !speak && s === "Civil Procedure" && qs.length > 0;
    var sub = qs.length === 0 ? "No questions in the bank yet"
      : isSets ? qs.length + " questions in " + Math.ceil(qs.length / 30) + " sets of 30 — tap to choose a set"
      : qs.length + " questions — " + (qs.length - official) + " BarForge practice · " + official + " official samples";
    html += '<div><button type="button" class="rowbtn" data-act="subject" data-subject="' + esc(s) + '"' + (qs.length === 0 ? " disabled" : "") +
      '><span class="grow"><span class="t">' + esc(s) + '</span><span class="s">' + esc(sub) + "</span></span>" +
      (isSets ? '<span class="chev" aria-hidden="true">' + (S.setsOpen ? "▾" : "›") + "</span>" : "") + "</button>";
    if (isSets && S.setsOpen) {
      html += '<div class="stack" style="margin-top:.625rem;padding-left:.75rem">';
      for (var i = 0; i * 30 < qs.length; i++) {
        var chunk = qs.slice(i * 30, i * 30 + 30);
        html += '<button type="button" class="rowbtn" data-act="civset" data-set="' + i + '"><span class="grow"><span class="t">Set ' + (i + 1) + '</span><span class="s">Questions ' + (i * 30 + 1) + "–" + (i * 30 + chunk.length) + " · " + chunk.length + " questions</span></span></button>";
      }
      html += "</div>";
    }
    html += "</div>";
  });
  html += "</div>";
  return html;
}
function startSubject(speak, subject) {
  var pool = speak ? QUESTIONS.filter(function (q) { return q.type !== "reveal"; }) : QUESTIONS;
  var qs = subject === "Compilation" ? shuffle(pool) : shuffle(pool.filter(function (q) { return q.subject === subject; }));
  if (!qs.length) return;
  go({ screen: speak ? "speak" : "quiz", title: subject, questions: qs, index: 0, selected: [], phase: "answering", score: 0, mistakesMode: false, recorded: null, draft: "", revealed: false, transcript: "", typed: "", result: null, correctCount: 0, listening: false });
}
function newSession(screen, title, questions, mistakesMode, extra) {
  var s = { screen: screen, title: title, questions: questions, index: 0, qStart: Date.now(), sessionStart: Date.now(), qTimes: [], timerOn: false, selected: [], phase: "answering", score: 0, mistakesMode: !!mistakesMode, recorded: null, draft: "", revealed: false, transcript: "", typed: "", result: null, correctCount: 0, listening: false };
  if (extra) Object.keys(extra).forEach(function (k) { s[k] = extra[k]; });
  return s;
}
function sessionDone(title, line) {
  return backHead(title) + '<div class="card center"><p style="font-size:1.125rem;font-weight:600;margin:0">Session complete</p><p class="dim">' + esc(line) + '</p><button type="button" class="goldbtn full" data-act="home">Back to home</button></div>';
}
function qMeta(q) {
  return '<div class="meta">' + badgeHtml(q.badge) + '<span class="small dim">' + esc(q.subject) + "</span>" +
    (q.setLabel ? '<span class="dim" style="font-size:.75rem;opacity:.85">' + esc(q.setLabel) + "</span>" : "") + "</div>";
}
function isCorrectSel(q, sel) {
  return sel.length === q.correct.length && q.correct.every(function (i) { return sel.indexOf(i) >= 0; });
}

/* -------- Multiple Choice runner -------- */
function renderQuiz() {
  var q = S.questions[S.index];
  if (!q) return sessionDone(S.title, S.score + " of " + S.questions.length + " correct");
  var isMulti = q.type === "multi2of6", isReveal = q.type === "reveal";
  var html = backHead(S.title, '<span class="small dim num" style="flex-shrink:0">' + (S.index + 1) + " / " + S.questions.length + "</span>");
  if (!S.qStart) { S.qStart = Date.now(); S.sessionStart = S.sessionStart || Date.now(); }
  if (!S.timerOn) { S.timerOn = true; every(function () {
    var el = document.getElementById("mc-timer"); if (!el || S.screen !== "quiz") return;
    var qSec = Math.floor((Date.now() - S.qStart) / 1000), totSec = Math.floor((Date.now() - S.sessionStart) / 1000);
    var avg = S.qTimes && S.qTimes.length ? Math.round(S.qTimes.reduce(function (a, b) { return a + b; }, 0) / S.qTimes.length) : null;
    el.textContent = "⏱ " + fmtClock(qSec) + " this question · target 2:00" + (qSec > 120 ? " · over pace" : "") + " · session " + fmtClock(totSec) + (avg != null ? " · avg " + fmtClock(avg) + "/question" : "");
    el.style.color = qSec > 120 ? "#e57373" : qSec > 90 ? "#c9a227" : "";
  }, 1000); }
  html += '<p id="mc-timer" class="small dim num" style="margin:0 0 .75rem">⏱ 0:00 this question · target 2:00 · session 0:00</p>';
  html += '<div class="card">' + qMeta(q) + stemHtml(q.stem);
  if (isReveal) {
    html += '<div class="mt"><label class="lbl small" for="reveal-draft">Your answer — write it, then reveal the self-check points</label>' +
      '<textarea id="reveal-draft" class="field" rows="7" placeholder="Write your answer here…" data-bind="draft"' + (S.revealed ? " disabled" : "") + ">" + esc(S.draft) + "</textarea>";
    if (!S.revealed) html += '<button type="button" class="goldbtn full mt" data-act="reveal">Reveal self-check points</button>';
    else if (S.phase !== "checked") html += '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="selfgrade" data-ok="1">I covered them</button><button type="button" class="ghostbtn" data-act="selfgrade" data-ok="0">I missed some</button></div>';
    if (S.revealed) html += '<div class="expl violet mt"><h3>Self-check points</h3>' + stemHtml(q.explanation) + "</div>";
    if (S.phase === "checked") html += '<button type="button" class="goldbtn full mt" data-act="next">' + (S.index + 1 === S.questions.length ? "Finish" : "Next question") + "</button>";
    html += "</div>";
  } else {
    html += '<p class="prompt">' + (isMulti ? "Select the two correct answers" : "Select one answer") + '</p><div class="stack">';
    q.options.forEach(function (opt, i) {
      var picked = S.selected.indexOf(i) >= 0;
      var isAnswer = q.correct.indexOf(i) >= 0;
      var cls = "opt";
      if (S.phase === "checked") cls += isAnswer ? " right" : picked ? " wrong" : "";
      else if (picked) cls += " picked";
      if (S.phase === "checked" && isAnswer && !picked) cls += " picked";
      html += '<button type="button" class="' + cls + '" data-act="option" data-i="' + i + '" aria-pressed="' + picked + '">' +
        '<span class="letter">' + LETTERS[i] + "</span><span>" + esc(opt) + "</span>" +
        (S.phase === "checked" && isAnswer ? '<span class="mark ok">✓</span>' : S.phase === "checked" && picked ? '<span class="mark bad">✗</span>' : "") +
        "</button>";
    });
    html += "</div>";
    if (S.phase === "answering") {
      var canCheck = isMulti ? S.selected.length === 2 : S.selected.length === 1;
      html += '<button type="button" class="goldbtn full mt" data-act="check"' + (canCheck ? "" : " disabled") + ">Check answer</button>";
    } else {
      var wasCorrect = isCorrectSel(q, S.selected);
      html += '<div class="mt"><p class="verdict ' + (wasCorrect ? "ok" : "bad") + '" role="status">' + (wasCorrect ? "Correct" : "Incorrect") + "</p>" +
        '<div class="expl"><h3>Explanation</h3>' + stemHtml(q.explanation) + "</div>" +
        (S.mistakesMode ? notebookEntryHtml(q, true) : "") +
        '<button type="button" class="goldbtn full mt" data-act="next">' + (S.index + 1 === S.questions.length ? "Finish" : "Next question") + "</button></div>";
    }
  }
  html += "</div>";
  if (S.mistakesMode) html += '<p class="center dim" style="font-size:.75rem;margin-top:.75rem">Mistakes session — a correct answer here removes the item from your mistakes list.</p>';
  return html;
}
function quizRecord(correct) {
  var q = S.questions[S.index];
  if (S.recorded === q.id) return;
  S.recorded = q.id;
  if (correct) S.score += 1;
  var elapsed = Math.max(1, Math.round((Date.now() - (S.qStart || Date.now())) / 1000));
  if (!S.qTimes) S.qTimes = [];
  S.qTimes.push(elapsed);
  var st = P.stats[q.subject] || { answered: 0, correct: 0 };
  st.timeSec = (st.timeSec || 0) + elapsed; st.timed = (st.timed || 0) + 1; P.stats[q.subject] = st;
  recordAnswer(q, correct, S.mistakesMode);
}

/* -------- Speak the Answer runner -------- */
function speakPrompt(q) {
  return q.stem + " " + (q.type === "multi2of6" ? "Select the two correct answers — say both. " : "") +
    q.options.map(function (o, i) { return "Option " + LETTERS[i] + ": " + o; }).join(" ");
}
function renderSpeak() {
  var q = S.questions[S.index];
  if (!q) return sessionDone(S.title, S.correctCount + " of " + S.questions.length + " correct");
  var right = '<span class="small dim num" style="flex-shrink:0">' +
    (S.targetCorrect ? S.correctCount + " / " + S.targetCorrect + " correct" : (S.index + 1) + " / " + S.questions.length) + "</span>";
  var html = backHead(S.title, right);
  html += '<div class="card"><div class="meta">' + badgeHtml(q.badge) + '<span class="small dim">' + esc(q.subject) + "</span></div>" + stemHtml(q.stem);
  html += '<p class="prompt">' + (q.type === "multi2of6" ? "Select the two correct answers — say both." : "Say the correct answer aloud.") + '</p><div class="stack" style="gap:.5rem">';
  q.options.forEach(function (opt, i) {
    html += '<p class="small" style="margin:0;border-radius:.5rem;background:rgba(255,255,255,.05);padding:.5rem .75rem;line-height:1.6"><strong class="gold" style="margin-right:.5rem">' + LETTERS[i] + "</strong>" + esc(opt) +
      (S.result !== null && q.correct.indexOf(i) >= 0 ? '<span class="ok" style="margin-left:.5rem;font-weight:600">✓ correct</span>' : "") + "</p>";
  });
  html += '</div><div class="grid2 mt">' +
    '<button type="button" class="ghostbtn" data-act="hear">🔊 Hear it again</button>' +
    '<button type="button" class="goldbtn" data-act="listen"' + (S.listening || S.result !== null || !srSupported() ? " disabled" : "") + ">" + (S.listening ? "Listening…" : "🎙 Answer by voice") + "</button></div>";
  if (!srSupported()) html += '<p class="small dim">Voice recognition isn\'t available in this browser — type your answer instead; it\'s graded the same way, by the key terms of the correct answer.</p>';
  if (S.transcript) html += '<p class="small" style="border-radius:.5rem;background:rgba(255,255,255,.05);padding:.5rem .75rem"><span class="dim">You said: </span>“' + esc(S.transcript) + "”</p>";
  if (S.result === null) {
    html += '<div class="mt"><label class="lbl small" for="speak-typed">Or type your answer</label><div style="display:flex;gap:.625rem">' +
      '<input id="speak-typed" class="field" style="flex:1" placeholder="Type the key terms…" data-bind="typed" value="' + esc(S.typed) + '" />' +
      '<button type="button" class="goldbtn" data-act="gradeTyped"' + (S.typed.trim() ? "" : " disabled") + ">Grade</button></div></div>";
  } else {
    html += '<div class="mt"><p class="verdict ' + (S.result ? "ok" : "bad") + '" role="status">' + (S.result ? "Correct" : "Incorrect") + "</p>" +
      '<div class="expl"><h3>Explanation</h3>' + stemHtml(q.explanation) + "</div>" +
      '<button type="button" class="goldbtn full mt" data-act="next">' + (S.index + 1 === S.questions.length ? "Finish" : "Next question") + "</button></div>";
  }
  html += "</div>";
  if (S.mistakesMode) html += '<p class="center dim" style="font-size:.75rem;margin-top:.75rem">Mistakes session — a correct answer here removes the item from your mistakes list.</p>';
  return html;
}
function speakGrade(text) {
  var q = S.questions[S.index];
  if (!q || S.recorded === q.id) return;
  var correct = gradeSpeech(q, text);
  S.recorded = q.id;
  S.result = correct;
  if (correct) {
    S.correctCount += 1;
    if (S.targetCorrect && S.correctCount >= S.targetCorrect) {
      later(function () { stopAlarmRinging(); }, 900);
    }
  }
  recordAnswer(q, correct, S.mistakesMode);
  speakText(correct ? "Correct." : "Not quite. Listen to the explanation on screen.");
  render();
}
function speakEnter() {
  var q = S.questions[S.index];
  if (q) later(function () { speakText(speakPrompt(q)); }, 250);
}

/* -------- Flashcards -------- */
function renderCardsSetup() {
  var html = backHead("Flashcards") +
    '<p class="small dim mb" style="margin-top:0">Topic cards, one topic per card. Flip the card, then mark Know or Don\'t know — Don\'t know cards go to your mistakes list.</p><div class="stack">';
  CARD_SUBJECTS.forEach(function (s) {
    var cards = CARDS.filter(function (c) { return c.subject === s; });
    var topics = {};
    cards.forEach(function (c) { topics[c.topic] = 1; });
    html += '<button type="button" class="rowbtn" data-act="cardSubject" data-subject="' + esc(s) + '"' + (cards.length === 0 ? " disabled" : "") +
      '><span class="grow"><span class="t">' + esc(s) + '</span><span class="s">' +
      (cards.length === 0 ? "No cards in the bank yet" : cards.length + " cards · " + Object.keys(topics).length + " topics") +
      '</span></span><span class="chev" aria-hidden="true">›</span></button>';
  });
  return html + "</div>";
}
function renderCardsTopics() {
  var cards = CARDS.filter(function (c) { return c.subject === S.subject; });
  var topics = [];
  cards.forEach(function (c) { if (topics.indexOf(c.topic) < 0) topics.push(c.topic); });
  var html = backHead(S.subject) +
    '<button type="button" class="rowbtn hero mb" data-act="cardStart" data-from="0"><span class="grow"><span class="t gold">Start from the beginning</span><span class="s">' + cards.length + ' cards in deck order</span></span><span class="chev" aria-hidden="true">›</span></button>' +
    '<h2>Topics</h2><div class="stack">';
  topics.forEach(function (t, i) {
    var firstIdx = cards.findIndex(function (c) { return c.topic === t; });
    var n = cards.filter(function (c) { return c.topic === t; }).length;
    html += '<button type="button" class="rowbtn" data-act="cardStart" data-from="' + firstIdx + '"><span class="grow"><span class="t">' + (i + 1) + ". " + esc(t) + '</span><span class="s">' + n + (n === 1 ? " card" : " cards") + ' — starts here and runs to the end of the deck</span></span><span class="chev" aria-hidden="true">›</span></button>';
  });
  return html + "</div>";
}
function renderCardsRun() {
  var card = S.cards[S.index];
  if (!card) {
    return backHead(S.title) + '<div class="card center"><p style="font-size:1.125rem;font-weight:600;margin:0">Deck complete</p><p class="dim">You knew ' + S.knownCount + " of " + S.cards.length + '</p><button type="button" class="goldbtn full" data-act="home">Back to home</button></div>';
  }
  var html = backHead(S.title, '<span class="small dim num" style="flex-shrink:0">' + (S.index + 1) + " / " + S.cards.length + "</span>");
  html += '<button type="button" class="flash" data-act="flip" aria-label="' + (S.flipped ? "Flip back to the question" : "Flip to see the rule") + '"><div class="flashinner">';
  if (!S.flipped) {
    html += '<p class="kicker">' + esc(card.subject) + " · " + esc(card.topic) + '</p><p class="front">' + esc(card.front) + '</p><p class="small dim" style="margin-top:1.5rem">Tap the card to flip it</p>';
  } else {
    html += '<p class="kicker">The rule</p><div style="margin-top:.75rem">' +
      card.back.split("\n").map(function (line) { return '<p class="backline">' + boldHtml(line) + "</p>"; }).join("") +
      '</div><p class="dim" style="font-size:.75rem;border-top:1px solid rgba(255,255,255,.1);padding-top:.75rem;margin-top:1.25rem">' + esc(card.source) + "</p>";
  }
  html += "</div></button>";
  if (S.flipped) {
    html += '<div class="grid2 mt"><button type="button" class="knowbtn no" data-act="mark" data-known="0">Don\'t know</button><button type="button" class="knowbtn yes" data-act="mark" data-known="1">Know</button></div>';
  } else {
    html += '<button type="button" class="ghostbtn full mt" data-act="flip">Flip card</button>';
  }
  if (S.mistakesMode) html += '<p class="center dim" style="font-size:.75rem;margin-top:.75rem">Mistakes session — marking Know here removes the card from your mistakes list.</p>';
  return html;
}


/* -------- NCBE official sample link cards (link out; not reproduced) -------- */
function officialLinkCards() {
  var links = [
    ["Sample Standard Performance Task — In re Johnston", "NCBE official sample · will-contest objective memo · ~60 min · scoring guide on the page", "https://www.ncbex.org/exams/nextgen/sample-questions/performance-task/sample-pt"],
    ["Sample Legal Research Performance Task — In re Jane Smith", "NCBE official sample · 4 multiple-choice + 1 short-answer + 1 writing assignment · ~60 min · scoring guides on the page", "https://www.ncbex.org/exams/nextgen/sample-questions/performance-task/sample-research-pt"],
    ["NCBE NextGen Sample Questions — all official samples & scoring guides", "NCBE official sample hub · standalone MCQ, Integrated Question Sets, Performance Tasks", "https://www.ncbex.org/exams/nextgen/sample-questions"]
  ];
  var html = '<h2 style="font-size:1.125rem;margin:1rem 0 .5rem">NCBE official samples</h2><div class="stack" style="margin-bottom:1rem">';
  links.forEach(function (l) {
    html += '<a class="rowbtn" href="' + l[2] + '" target="_blank" rel="noopener noreferrer" style="align-items:flex-start;text-decoration:none"><span class="grow">' +
      '<span class="t">' + esc(l[0]) + '</span>' +
      '<span class="s" style="display:flex;align-items:center;gap:.5rem;margin-top:.25rem"><span class="badge official">NCBE (official)</span></span>' +
      '<span class="s" style="margin-top:.5rem;line-height:1.6">' + esc(l[1]) + '</span>' +
      '<span class="s" style="font-size:.75rem;margin-top:.5rem">Opens on ncbex.org — official NCBE material, personal study use only</span></span>' +
      '<span class="chev" aria-hidden="true">\u2197</span></a>';
  });
  return html + "</div>";
}

/* -------- Essays -------- */
function officialBadge() { return '<span class="badge official">MEE (official)</span>'; }
function renderEssays() {
  var subjects = CARD_SUBJECTS.filter(function (s) { return ESSAYS.some(function (e) { return e.subject === s; }); });
  var shown = S.filter === "All" ? ESSAYS : ESSAYS.filter(function (e) { return e.subject === S.filter; });
  var html = backHead("Essays") + '<div class="chips">';
  ["All"].concat(subjects).forEach(function (s) {
    var n = s === "All" ? ESSAYS.length : ESSAYS.filter(function (e) { return e.subject === s; }).length;
    html += '<button type="button" class="chip' + (S.filter === s ? " active" : "") + '" data-act="essayFilter" data-filter="' + esc(s) + '" aria-pressed="' + (S.filter === s) + '">' + esc(s) + " · " + n + "</button>";
  });
  html += '</div>' + officialLinkCards() + '<div class="stack">';
  shown.forEach(function (e) {
    html += '<button type="button" class="rowbtn" data-act="essayOpen" data-id="' + esc(e.id) + '" style="align-items:flex-start"><span class="grow">' +
      '<span class="t">' + esc(e.exam) + " · Essay " + e.number + "</span>" +
      '<span class="s" style="display:flex;align-items:center;gap:.5rem;margin-top:.25rem">' + esc(e.subject) + " " + officialBadge() + "</span>" +
      '<span class="clamp3" style="margin-top:.5rem;line-height:1.6;color:rgba(255,255,255,.9)">' + esc(e.text) + "</span>" +
      '<span class="s" style="font-size:.75rem;margin-top:.5rem">Tap to open — full question and sample answers</span></span>' +
      '<span class="chev" aria-hidden="true">›</span></button>';
  });
  return html + "</div>";
}
function renderEssayDetail() {
  var e = S.essay;
  var html = backHead(e.exam + " · Essay " + e.number);
  html += '<div class="meta"><span class="dim">' + esc(e.subject) + "</span>" + officialBadge() + "</div>";
  html += '<div class="card"><p class="preline" style="margin:0">' + esc(e.text) + "</p>";
  if (e.asked.length) {
    html += '<div style="margin-top:1rem;border-top:1px solid rgba(255,255,255,.1);padding-top:.75rem"><p class="small gold" style="font-weight:600;margin:0 0 .375rem">Questions asked</p><ol style="margin:0;padding-left:1.25rem;line-height:1.65">' +
      e.asked.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol></div>";
  }
  html += '</div><label class="lbl mt" for="essay-draft" style="margin-top:1.25rem">Your answer</label>' +
    '<textarea id="essay-draft" class="field" rows="10" placeholder="Write your essay answer here…" data-bind="essayDraft">' + esc(S.draft || "") + "</textarea>" +
    '<button type="button" class="goldbtn full mt" data-act="jumpAnswers">Jump to the sample answers ↓</button>' +
    '<div id="answers" class="mt2"><h2 style="font-size:1.125rem">Published sample answers</h2>';
  [1, 2].forEach(function (n) {
    var open = S.openAnswer === n;
    html += '<div style="margin-bottom:.625rem"><button type="button" class="answerbtn" data-act="toggleAnswer" data-n="' + n + '" aria-expanded="' + open + '">Sample answer ' + n + '<span aria-hidden="true">' + (open ? "▾" : "▸") + "</span></button>" +
      (open ? '<div class="answerbody"><p class="preline" style="margin:0">' + esc(n === 1 ? e.a1 : e.a2) + "</p></div>" : "") + "</div>";
  });
  return html + "</div>";
}

/* -------- Browse -------- */
function renderBrowse() {
  var term = (S.term || "").trim().toLowerCase();
  var results = QUESTIONS.filter(function (q) {
    if (S.subject !== "All" && q.subject !== S.subject) return false;
    if (!term) return true;
    return (q.stem + "\n" + q.explanation + "\n" + q.options.join("\n")).toLowerCase().indexOf(term) >= 0;
  });
  var html = backHead("Browse Questions") +
    '<p class="small dim" style="margin-top:0">Read-only — browsing records no mistakes and no stats.</p>' + officialLinkCards() +
    '<label class="sr" for="browse-search">Search questions</label>' +
    '<input id="browse-search" class="field mb" placeholder="Search stems, options, explanations…" data-bind="term" value="' + esc(S.term || "") + '" />' +
    '<div class="chips">';
  ["All"].concat(SUBJECTS).forEach(function (s) {
    var n = s === "All" ? QUESTIONS.length : QUESTIONS.filter(function (q) { return q.subject === s; }).length;
    html += '<button type="button" class="chip' + (S.subject === s ? " active" : "") + '" data-act="browseSubject" data-subject="' + esc(s) + '" aria-pressed="' + (S.subject === s) + '">' + esc(s) + " · " + n + "</button>";
  });
  html += '</div><p class="small dim">' + results.length + (results.length === 1 ? " question" : " questions") +
    (results.length > 300 ? " — showing the first 300; search or pick a subject to narrow it down" : "") + '</p><div class="stack">';
  results.slice(0, 300).forEach(function (q) {
    html += '<button type="button" class="rowbtn" data-act="browseOpen" data-id="' + esc(q.id) + '" style="align-items:flex-start"><span class="grow">' +
      '<span style="display:flex;flex-wrap:wrap;align-items:center;gap:.5rem">' + badgeHtml(q.badge) + '<span class="small dim">' + esc(q.subject) + "</span></span>" +
      '<span class="clamp3" style="margin-top:.5rem;line-height:1.6;color:rgba(255,255,255,.9)">' + esc(q.stem) + "</span></span></button>";
  });
  if (!results.length) html += '<div class="card"><p class="dim" style="margin:0">No questions match that search in this subject.</p></div>';
  return html + "</div>";
}
function renderBrowseDetail() {
  var q = S.question;
  var html = backHead("Question detail") + '<div class="card">' + qMeta(q) + stemHtml(q.stem);
  if (q.options.length) {
    html += '<div class="stack mt">';
    q.options.forEach(function (opt, i) {
      var correct = q.correct.indexOf(i) >= 0;
      html += '<div class="opt' + (correct ? " right" : "") + '" style="cursor:default"><span class="letter">' + LETTERS[i] + "</span><span>" + esc(opt) + "</span>" +
        (correct ? '<span class="mark ok">✓ correct</span>' : "") + "</div>";
    });
    html += "</div>";
  }
  html += '<div class="expl mt"><h3>' + (q.type === "reveal" ? "Self-check points" : "Explanation") + "</h3>" + stemHtml(q.explanation) + "</div>";
  if (q.badge === "official") html += '<p class="dim" style="font-size:.75rem;line-height:1.6">Official NCBE sample material — personal study use only; not to be reproduced or disseminated without a license from NCBE.</p>';
  return html + "</div>";
}

/* -------- Podcasts (listen to the recording, or read the transcript) -------- */
var SERIES_NOTES = {
  "Torts Briefings": "The complete series — all 19 chapters of the Concise Restatement of Torts, third edition, in six parts, with the New York notes flagged.",
  "Constitutional Law Briefings": "The complete series — all 16 chapters of the Emanuel Constitutional Law outline, in six parts, with the New York notes flagged.",
  "Real Property Briefings": "The complete series — all 13 chapters of the Emanuel Property outline, in six parts, with the New York notes flagged.",
  "Contracts Briefings": "The complete series — all 15 chapters of the Emanuel Contracts outline, in six parts, with the New York notes flagged.",
  "Criminal Law & Procedure Briefings": "The complete series — the Emanuel Criminal Law outline (9th ed.) and the Emanuel Criminal Procedure outline (33rd ed.), in seven parts, with the New York notes flagged.",
  "Evidence Briefings": "The complete series — all 12 chapters of the Emanuel Evidence outline (10th ed.), in six parts, with the New York notes flagged.",
  "Business Associations Briefings": "The complete series — the Emanuel Corporations outline (8th ed.), in six parts, with the New York notes flagged.",
  "Civil Litigation Briefings": "The complete series — all 41 topics of the Civil Procedure study book, plus law of the case and full faith and credit as extra material, and a bonus episode on New York CPLR.",
  "Family Law Briefings": "The complete series — Emanuel Family Law, 6th edition, chapters 1–9 in eight parts, essentials only.",
  "Civil Procedure Briefings": "The complete series — the Glannon Civil Procedure Coursebook, 5th edition, in eight parts, with New York CPLR distinctions flagged."
};

/* Podcast audio: try MP3 briefly (3s); if not playing, automatically speak the transcript (TTS) so Listen ALWAYS produces audio. */
var POD_TTS = { active:false, paused:false, chunks:[], i:0, rate:1, title:"" };
function podStatus(msg) { var el = document.getElementById("podcast-status"); if (el) el.textContent = msg; }
function podChunks(text) {
  var chunks = [];
  String(text).split(/\n+/).forEach(function (para) {
    var sentences = para.match(/[^.!?]+[.!?]+["'”)]?\s*|[^.!?]+$/g) || [para];
    var cur = "";
    sentences.forEach(function (sent) {
      if ((cur + sent).length > 220 && cur) { chunks.push(cur); cur = sent; }
      else cur += sent;
    });
    if (cur.trim()) chunks.push(cur);
  });
  return chunks.map(function (c) { return c.trim(); }).filter(Boolean);
}
function podTTSSpeakFrom(i) {
  if (!("speechSynthesis" in window)) { podStatus("Recording would not load and this browser has no built-in voice. Open Transcript to read."); return; }
  window.speechSynthesis.cancel();
  POD_TTS.i = i; POD_TTS.active = true; POD_TTS.paused = false;
  podTTSControls();
  function next() {
    if (!POD_TTS.active) return;
    if (POD_TTS.i >= POD_TTS.chunks.length) { POD_TTS.active = false; podStatus("Finished."); podTTSControls(); return; }
    var u = new SpeechSynthesisUtterance(POD_TTS.chunks[POD_TTS.i]);
    u.rate = POD_TTS.rate;
    podStatus("🔊 Speaking transcript (recording would not load) — part " + (POD_TTS.i + 1) + " of " + POD_TTS.chunks.length + ". Pause/Stop below; speed buttons work.");
    u.onend = function () { if (POD_TTS.active && !POD_TTS.paused) { POD_TTS.i++; next(); } };
    u.onerror = function () { if (POD_TTS.active && !POD_TTS.paused) { POD_TTS.i++; next(); } };
    window.speechSynthesis.speak(u);
  }
  next();
}
function podTTSStart(ep) {
  if (!ep) { podStatus("Recording would not load. Open Transcript to read."); return; }
  POD_TTS.chunks = podChunks(ep.title + ". " + ep.script);
  POD_TTS.title = ep.title;
  podTTSSpeakFrom(0);
}
function podTTSStop() {
  POD_TTS.active = false; POD_TTS.paused = false;
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} }
  podTTSControls();
}
function podTTSControls() {
  var box = document.getElementById("podcast-tts-controls");
  if (box) box.style.display = POD_TTS.active ? "flex" : "none";
  var pb = document.getElementById("podcast-tts-pause");
  if (pb) pb.textContent = POD_TTS.paused ? "▶ Resume voice" : "⏸ Pause voice";
  podPauseSync();
}
function podPauseSync() {
  var btn = document.getElementById("podcast-pause-btn");
  if (!btn) return;
  var a = document.getElementById("podcast-audio");
  var label;
  if (POD_TTS.active) label = POD_TTS.paused ? "\u25b6 Resume" : "\u23f8 Pause";
  else if (a && !a.paused && !a.ended) label = "\u23f8 Pause";
  else if (a && a.ended) label = "\u25b6 Play again";
  else label = "\u25b6 Resume";
  btn.textContent = label;
  btn.setAttribute("aria-label", label.replace(/^\S+\s/, "") + " podcast");
}
function podPauseToggle() {
  if (POD_TTS.active) {
    if (POD_TTS.paused) { POD_TTS.paused = false; try { window.speechSynthesis.resume(); } catch (err) {} podStatus("\ud83d\udd0a Speaking transcript \u2014 part " + (POD_TTS.i + 1) + " of " + POD_TTS.chunks.length + "."); }
    else { POD_TTS.paused = true; try { window.speechSynthesis.pause(); } catch (err) {} podStatus("Paused. Tap \u25b6 Resume to continue."); }
    podTTSControls(); podPauseSync(); return;
  }
  var a = document.getElementById("podcast-audio");
  if (!a) return;
  if (!a.paused && !a.ended) { a.pause(); podStatus("Paused. Tap \u25b6 Resume to continue."); }
  else {
    if (a.ended) a.currentTime = 0;
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () { podStatus("Tap \u25b6 Resume again once loading finishes."); });
    podStatus("Playing recording.");
  }
  podPauseSync();
}
function primeTTS() {
  /* Prime speechSynthesis inside the Listen tap gesture so the 3s-later fallback can speak (iOS/Chrome gesture rule). */
  if (!("speechSynthesis" in window)) return;
  try { var u = new SpeechSynthesisUtterance(" "); u.volume = 0; window.speechSynthesis.speak(u); } catch (err) {}
}
function loadPodcastAudio(autoplay) {
  var a = document.getElementById("podcast-audio");
  if (!a || a.dataset.wired) return;
  a.dataset.wired = "1";
  var url = a.getAttribute("data-src") || a.src;
  var idx = Number(a.getAttribute("data-i"));
  var ep = (S.screen === "podcastDetail" && S.episode) ? S.episode : PODCASTS[idx];
  var settled = false, watchdog = null;
  function toTTS() {
    if (settled) return; settled = true;
    if (watchdog) clearTimeout(watchdog);
    try { a.pause(); } catch (err) {}
    podTTSStart(ep);
  }
  function playing() {
    if (settled) return; settled = true;
    if (watchdog) clearTimeout(watchdog);
    podStatus("Playing recording.");
  }
  a.addEventListener("error", function () { toTTS(); }, true);
  a.addEventListener("playing", function () { playing(); podPauseSync(); });
  a.addEventListener("play", podPauseSync);
  a.addEventListener("pause", podPauseSync);
  a.addEventListener("ended", function () { podStatus("Finished."); podPauseSync(); });
  a.addEventListener("canplay", function () { if (!settled && a.paused) podStatus("Ready — tap play."); });
  function startPlay() {
    if (!autoplay) return;
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () { /* watchdog/TTS decides */ });
    watchdog = setTimeout(function () {
      if (!settled && (a.paused || a.currentTime === 0 || a.readyState < 2)) toTTS();
    }, 8000);
  }
  if (/\.b64($|\?)/.test(url)) {
    podStatus("Loading recording… 0%");
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      var total = Number(r.headers.get("content-length")) || 0, got = 0, parts = [];
      if (!r.body || !r.body.getReader) return r.text();
      var reader = r.body.getReader(), dec = new TextDecoder();
      function pump() {
        return reader.read().then(function (res) {
          if (res.done) return parts.join("");
          got += res.value.length;
          if (total) podStatus("Loading recording… " + Math.min(99, Math.round(got / total * 100)) + "%");
          parts.push(dec.decode(res.value, { stream: true }));
          return pump();
        });
      }
      return pump();
    }).then(function (b64) {
      var bin = atob(String(b64).replace(/\s/g, ""));
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      a.src = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
      a.load();
      podStatus("Recording loaded — playing…");
      startPlay();
    }).catch(function () { toTTS(); });
    return;
  }
  a.src = url; a.load();
  podStatus("Loading recording… (voice starts automatically if it will not load)");
  startPlay();
}
function renderPodcasts() {
  var totalMin = Math.round(PODCASTS.reduce(function (a, e) { return a + e.dur; }, 0) / 60);
  var html = backHead("Podcasts") +
    '<p class="small dim mb" style="margin-top:0;line-height:1.6">Your audio briefings, hosted by Telos — essentials only: one must-know rule and its biggest trap per topic. ' +
    PODCASTS.length + " episodes · about " + totalMin + " minutes. Tap ▶ Listen on any episode to play the recording right here, or 📖 Transcript to read it. <span class=\"gold\">Build predictions deleted + simplified explanations Dec 14</span></p>";
  var seriesOrder = [];
  PODCASTS.forEach(function (e) { if (seriesOrder.indexOf(e.series) < 0) seriesOrder.push(e.series); });
  seriesOrder.forEach(function (name) {
    html += '<div class="mt2"><h2 style="font-size:1.125rem">' + esc(name) + '</h2><p class="small dim" style="margin:0 0 .75rem;line-height:1.6">' + esc(SERIES_NOTES[name] || "") + '</p><div class="stack">';
    PODCASTS.filter(function (e) { return e.series === name; }).forEach(function (ep) {
      var idx = PODCASTS.indexOf(ep);
      var isOpen = S.listenIdx === idx;
      html += '<div class="card" style="padding:1rem">' +
        '<span class="t" style="display:block;font-weight:600;line-height:1.4">' + esc(ep.episode) + ". " + esc(ep.title) + "</span>" +
        '<span class="s" style="display:block;margin-top:.125rem;font-size:.875rem;color:#b8c7e0">' + esc(ep.subject) + " · " + fmtClock(ep.dur) + " · " + esc(ep.date) + "</span>" +
        '<span class="small" style="display:block;margin-top:.5rem;line-height:1.6;color:rgba(255,255,255,.9)"><strong class="gold">Simplified explanation:</strong> ' + esc(ep.topics) + "</span>" +
        '<div style="display:flex;gap:.5rem;margin-top:.75rem">' +
        (ep.audio ? '<button type="button" class="goldbtn" data-act="podcastListen" data-i="' + idx + '" style="flex:1;font-size:1rem;padding:.75rem">' + (isOpen ? "\u23f9 Close player" : "\u25b6 Listen") + "</button>" : "") +
        '<button type="button" class="ghostbtn" data-act="podcastOpen" data-i="' + idx + '" style="flex:1;padding:.75rem">\ud83d\udcd6 Transcript</button></div>' +
        (isOpen && ep.audio ? '<div style="margin-top:.75rem"><audio id="podcast-audio" controls preload="auto" style="width:100%" data-i="' + idx + '" data-src="' + esc(ep.audio) + '">Your browser cannot play this recording.</audio><p id=\"podcast-status\" class=\"small gold\" style=\"margin:.5rem 0 0\"></p><button type="button" class="goldbtn" id="podcast-pause-btn" data-act="podcastPauseToggle" aria-label="Pause podcast" style="width:100%;margin-top:.5rem;padding:.85rem;font-size:1.05rem">\u23f8 Pause</button>' + '<div id="podcast-tts-controls" style="display:none;gap:.5rem;margin-top:.5rem"><button type="button" class="goldbtn" id="podcast-tts-pause" data-act="podcastTTSPause" style="flex:1;padding:.6rem">\u23f8 Pause voice</button><button type="button" class="ghostbtn" data-act="podcastTTSStop" style="flex:1;padding:.6rem">\u23f9 Stop voice</button></div>' +
          '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.5rem" role="group" aria-label="Playback speed">' +
          [1, 1.25, 1.5, 2].map(function (r) { return '<button type="button" class="ghostbtn ratebtn" data-act="podcastRate" data-rate="' + r + '" aria-pressed="' + (r === 1) + '" style="flex:1;min-width:56px;padding:.5rem .25rem' + (r === 1 ? ";outline:2px solid #e8cd6a" : "") + '">' + r + '\u00d7</button>'; }).join("") +
          "</div></div>" : "") +
        "</div>";
    });
    html += "</div></div>";
  });
  return html;
}
function renderPodcastDetail() {
  var ep = S.episode;
  var html = backHead(ep.series);
  html += '<p class="kicker">' + esc(ep.series) + " · Episode " + esc(ep.episode) + "</p>" +
    '<h2 style="font-size:1.25rem;margin:.375rem 0;line-height:1.4">' + esc(ep.title) + "</h2>" +
    '<p class="small dim" style="margin:0 0 1rem">' + esc(ep.subject) + " · " + fmtClock(ep.dur) + " · " + esc(ep.date) + "</p>";
  if (ep.audio) {
    html += '<div class="card mb"><p class="small" style="margin:0 0 .5rem;font-weight:600">Listen</p>' +
      '<audio id="podcast-audio" controls preload="auto" style="width:100%" data-i="' + PODCASTS.indexOf(ep) + '" data-src="' + esc(ep.audio) + '">Your browser cannot play this recording — use Read aloud below, or read the transcript.</audio><p id=\"podcast-status\" class=\"small gold\" style=\"margin:.5rem 0 0\"></p><button type="button" class="goldbtn" id="podcast-pause-btn" data-act="podcastPauseToggle" aria-label="Pause podcast" style="width:100%;margin-top:.5rem;padding:.85rem;font-size:1.05rem">\u23f8 Pause</button>' + '<div id="podcast-tts-controls" style="display:none;gap:.5rem;margin-top:.5rem"><button type="button" class="goldbtn" id="podcast-tts-pause" data-act="podcastTTSPause" style="flex:1;padding:.6rem">\u23f8 Pause voice</button><button type="button" class="ghostbtn" data-act="podcastTTSStop" style="flex:1;padding:.6rem">\u23f9 Stop voice</button></div>' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.625rem" role="group" aria-label="Playback speed">' +
      [1, 1.25, 1.5, 2].map(function (r) {
        return '<button type="button" class="ghostbtn ratebtn" data-act="podcastRate" data-rate="' + r + '" aria-pressed="' + (r === 1) + '" style="flex:1;min-width:64px;padding:.5rem .25rem' + (r === 1 ? ";outline:2px solid #e8cd6a" : "") + '">' + r + '\u00d7</button>';
      }).join("") +
      '</div><p class="small dim" style="margin:.625rem 0 0;line-height:1.6">Tap play; drag the bar to seek. If the recording will not start on your connection, Read aloud below speaks the transcript instead.</p></div>';
  }
  html += '<div class="card mb"><p class="small" style="margin:0 0 .5rem;font-weight:600">Read</p>' +
    '<button type="button" class="goldbtn" id="podcast-read-btn" data-act="podcastRead" style="width:100%">Read aloud</button>' +
    '<p class="small dim" style="margin:.625rem 0 0;line-height:1.6">Read aloud uses your phone\u2019s built-in voice to speak the transcript below. Tap again to stop; leaving this episode stops it too.</p></div>' +
    '<h2 style="font-size:1.125rem;margin:0 0 .75rem">Simplified explanation</h2>' +
    '<div class="card mb"><p style="margin:0;line-height:1.7">' + esc(ep.topics) + '</p><p class="small dim" style="margin:.625rem 0 0;line-height:1.6">Essentials only: the must-know rule and its biggest trap per topic. Full spoken version in the transcript below.</p></div>' +
    '<h2 style="font-size:1.125rem;margin:0 0 .75rem">Transcript</h2>' +
    '<div class="card transcript">' +
    ep.script.split("\n\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
    "</div>";
  return html;
}

/* -------- Alarm -------- */
function renderAlarm() {
  var effective = S.savedTime !== undefined ? S.savedTime : P.alarm;
  var html = backHead("Alarm") + '<div class="card">' +
    '<p style="margin:0;line-height:1.65">Set a wake-up time. When it hits, the alarm sounds — and it only stops once you\'ve answered <strong class="gold">3 spoken questions correctly</strong>, Speak-the-Answer style.</p>' +
    '<label class="lbl mt" for="alarm-time" style="margin-top:1.25rem">Alarm time</label>' +
    '<input id="alarm-time" type="time" class="field" style="font-size:1.125rem" data-bind="alarmInput" value="' + esc(S.alarmInput) + '" />' +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="alarmSave"' + (S.alarmInput ? "" : " disabled") + '>Save alarm</button>' +
    '<button type="button" class="ghostbtn" data-act="alarmOff"' + (effective ? "" : " disabled") + ">Turn off</button></div>" +
    (effective ? '<p class="small dim">Alarm is set for <strong style="color:#fff">' + esc(effective) + "</strong> every day.</p>" : '<p class="small dim">No alarm is set right now.</p>') +
    (S.saved ? '<p class="small ok" role="status" style="font-weight:500">Saved.</p>' : "") +
    '<p class="small dim" style="border-top:1px solid rgba(255,255,255,.1);padding-top:.75rem;line-height:1.6">Honest limitation: BarForge is a web app, so the alarm can only ring while BarForge is open on your phone. Leave it open overnight — or use the iOS Shortcut workaround below so it opens itself at wake-up time.</p>' +
    '<p class="small dim" style="line-height:1.6"><strong class="gold">iOS Shortcut (closed-app workaround):</strong> Shortcuts app → Automation → + → Time of Day → set your wake-up time, Daily → Open URLs → paste this page\'s address with <strong>?alarm=1</strong> added at the end (e.g. …csb.app/?alarm=1) → turn off Ask Before Running. At that time your iPhone opens BarForge straight into the ringing wake-up questions. If sound is blocked until you touch the screen, tap once and the alarm sound starts.</p></div>';
  return html;
}
var alarmRinging = false, alarmLastFired = "", alarmAudio = null;
function startAlarmSound() {
  var Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return;
  try {
    var ctx = new Ctor();
    alarmAudio = ctx;
    var beep = function () {
      if (!alarmRinging) return;
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "square"; osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.6);
    };
    beep();
    alarmAudio._iv = window.setInterval(beep, 1400);
  } catch (err) { /* no audio */ }
}
function stopAlarmRinging() {
  alarmRinging = false;
  if (alarmAudio) {
    if (alarmAudio._iv) window.clearInterval(alarmAudio._iv);
    try { alarmAudio.close(); } catch (err) {}
    alarmAudio = null;
  }
  stopSpeaking();
  go({ screen: "home" });
}
function fireAlarm() {
  alarmRinging = true;
  var pool = QUESTIONS.filter(function (q) { return q.type !== "reveal"; });
  var qs = shuffle(pool).concat(shuffle(pool), shuffle(pool));
  go(newSession("speak", "Wake-up questions", qs, false, { targetCorrect: 3, alarm: true }));
  startAlarmSound();
  speakEnter();
}
window.setInterval(function () {
  if (!P.alarm || alarmRinging) return;
  var now = new Date();
  var hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  var key = localDateStr(now) + " " + P.alarm;
  if (hhmm === P.alarm && alarmLastFired !== key) { alarmLastFired = key; fireAlarm(); }
}, 5000);

/* -------- Tests -------- */
var TEST_LENGTHS = [25, 50, 100], SEC_PER_Q = 120;
function testPool() { return QUESTIONS.filter(function (q) { return q.type !== "reveal"; }); }

var FIXED_SIZE = 50;
function fixedPool(subject) {
  var pool = testPool().filter(function (q) { return subject === "Mixed" || q.subject === subject; });
  return pool.slice().sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
}
function fixedTestsFor(subject) {
  var pool = fixedPool(subject), out = [];
  for (var i = 0; i < pool.length; i += FIXED_SIZE) out.push(pool.slice(i, i + FIXED_SIZE));
  return out;
}
function fixedKey(subject, n) { return subject + " Test " + n; }
function saveFixedResume() {
  if (!S.fixedKey || S.submitted) return;
  P.fixedResume[S.fixedKey] = { answers: S.answers, flagged: S.flagged, index: S.index, timeLeft: S.timeLeft };
  save();
}
function startFixedTest(subject, n, resume) {
  var tests = fixedTestsFor(subject), tqs = tests[n - 1];
  if (!tqs || !tqs.length) return;
  var key = fixedKey(subject, n), saved = resume ? P.fixedResume[key] : null;
  if (!resume) { delete P.fixedResume[key]; save(); }
  go({ screen: "test", title: key, fixedKey: key, questions: tqs,
    index: saved ? Math.min(saved.index || 0, tqs.length - 1) : 0,
    answers: saved && saved.answers && saved.answers.length === tqs.length ? saved.answers : tqs.map(function () { return []; }),
    flagged: saved ? (saved.flagged || []) : [],
    timeLeft: saved && saved.timeLeft > 0 ? saved.timeLeft : tqs.length * SEC_PER_Q,
    submitted: false, timeUsed: 0, confirmSubmit: false, confirmLeave: false, reviewFilter: "all", expanded: [] });
  every(function () {
    if (S.screen !== "test" || S.submitted) return;
    S.timeLeft = Math.max(0, S.timeLeft - 1);
    var pill = document.getElementById("test-timer");
    if (pill) { pill.textContent = fmtClock(S.timeLeft); pill.className = "timerpill" + (S.timeLeft <= 300 ? " low" : ""); }
    if (S.timeLeft % 10 === 0) saveFixedResume();
    if (S.timeLeft <= 0) submitTest(true);
  }, 1000);
}
function renderFixedTests(subject) {
  var tests = fixedTestsFor(subject);
  var done = tests.filter(function (_, i) { return P.fixed[fixedKey(subject, i + 1)]; }).length;
  var html = '<h2>' + (subject === "Mixed" ? "Mixed full practice tests — all subjects mixed, exam conditions" : "Fixed subject tests — " + esc(subject)) + '</h2><p class="small dim mb">' + tests.length + ' numbered tests of 50 questions in fixed order · ' + done + ' of ' + tests.length + ' completed. Same questions every time, so scores are comparable.</p><div class="stack">';
  tests.forEach(function (tqs, i) {
    var n = i + 1, key = fixedKey(subject, n), rec = P.fixed[key], res = P.fixedResume[key];
    var status = rec ? ("Completed · " + rec.correct + "/" + rec.total + " · " + Math.round(rec.correct / Math.max(1, rec.total) * 100) + "%" + (rec.best != null && rec.best !== rec.correct ? " · best " + rec.best + "/" + rec.total : "") + " · " + rec.date) : (res ? "In progress — resume where you left off" : "Not started");
    html += '<button type="button" class="rowbtn" data-act="' + (res && !rec ? "fixedResume" : "fixedStart") + '" data-subject="' + esc(subject) + '" data-n="' + n + '"><span class="grow"><span class="t">' + esc(key) + '</span><span class="s">' + tqs.length + ' questions · ' + fmtClock(tqs.length * SEC_PER_Q) + ' · ' + esc(status) + '</span></span><span class="gold">' + (rec ? "Retake" : res ? "Resume" : "Start") + '</span></button>';
  });
  return html + '</div>';
}
function renderTestsSetup() {
  var pool = testPool();
  var availFor = function (s) { return s === "Mixed" ? pool.length : pool.filter(function (q) { return q.subject === s; }).length; };
  var available = availFor(S.subject);
  var effective = Math.min(S.length, available);
  var html = backHead("Tests") +
    '<p class="small dim mb" style="margin-top:0;line-height:1.6">Full practice tests under exam conditions: 2 minutes per question, no feedback or explanations until you submit. Flag questions, move back and forth, and review everything at the end. Wrong answers go to your Mistakes list.</p>' +
    '<h2>Subject</h2><div class="stack mb">' + ["Mixed"].concat(SUBJECTS).map(function (s) { var avail = availFor(s); return '<button type="button" class="rowbtn' + (S.subject === s ? " chosen" : "") + '" data-act="testSubject" data-subject="' + esc(s) + '"><span class="grow"><span class="t">' + (s === "Mixed" ? "Mixed full practice test — all subjects mixed" : esc(s)) + '</span><span class="s">' + avail + ' questions · ' + fixedTestsFor(s).length + ' fixed tests of 50</span></span>' + (S.subject === s ? '<span class="gold">●</span>' : "") + '</button>'; }).join("") + '</div>' +
    renderFixedTests(S.subject) +
    '<h2 class="mt2">Practice test (random questions)</h2><h2>Test length</h2><div class="grid3 mb" role="group" aria-label="Test length">';
  TEST_LENGTHS.forEach(function (n) {
    html += '<button type="button" class="rowbtn' + (S.length === n ? " chosen" : "") + '" data-act="testLength" data-n="' + n + '" aria-pressed="' + (S.length === n) + '" style="justify-content:center;text-align:center;padding:.875rem"><span><span style="display:block;font-size:1.125rem;font-weight:700" class="num">' + n + '</span><span class="dim" style="display:block;font-size:.75rem">questions · ' + fmtClock(n * SEC_PER_Q) + "</span></span></button>";
  });
  html += '</div><h2>Subject</h2><div class="stack">';
  ["Mixed"].concat(SUBJECTS).forEach(function (s) {
    var avail = availFor(s), chosen = S.subject === s;
    html += '<button type="button" class="rowbtn' + (chosen ? " chosen" : "") + '" data-act="testSubject" data-subject="' + esc(s) + '" aria-pressed="' + chosen + '"' + (avail === 0 ? ' style="opacity:.6"' : "") +
      '><span class="grow"><span class="t">' + (s === "Mixed" ? "Mixed — all subjects" : esc(s)) + '</span><span class="s">' +
      (avail === 0 ? "No questions in the bank yet — this test unlocks when its questions load" : avail + " multiple-choice questions available") +
      "</span></span>" + (chosen ? '<span class="gold" aria-hidden="true">●</span>' : "") + "</button>";
  });
  html += "</div>";
  if (available > 0 && effective < S.length) html += '<p class="mt" style="border-radius:.75rem;border:1px solid rgba(201,162,39,.5);background:rgba(201,162,39,.1);padding:.875rem;font-size:.875rem">Only ' + available + " questions are available for " + esc(S.subject) + ", so this test will have " + effective + " questions instead of " + S.length + ".</p>";
  if (available === 0) html += '<p class="mt small dim" style="border-radius:.75rem;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);padding:.875rem">' + esc(S.subject) + " has no questions in the bank yet, so a test can't start. Pick another subject — this one unlocks as soon as its questions load.</p>";
  html += '<button type="button" class="goldbtn full mt" data-act="testStart"' + (effective === 0 ? " disabled" : "") + ">" +
    (effective === 0 ? "Start test" : "Start " + effective + "-question test · " + fmtClock(effective * SEC_PER_Q)) + "</button>";
  html += '<h2 class="mt2">Past tests</h2>';
  if (!P.tests.length) {
    html += '<p class="small dim">No tests yet. Your results will be saved here so you can track your progress.</p>';
  } else {
    html += '<div class="card">';
    P.tests.forEach(function (t) {
      html += '<div class="statrow"><span style="min-width:0"><span class="small" style="display:block;font-weight:500">' + esc(t.subject) + '</span><span class="dim" style="display:block;font-size:.75rem">' + esc(t.date) + " · " + t.total + " questions · " + fmtClock(t.timeUsedSec) + '</span></span><span class="small gold num" style="flex-shrink:0;font-weight:600">' + t.correct + "/" + t.total + " · " + Math.round(t.correct / Math.max(1, t.total) * 100) + "%</span></div>";
    });
    html += "</div>";
  }
  return html;
}
function testAnswered(q, sel) { return q.type === "multi2of6" ? sel.length === 2 : sel.length === 1; }
function renderTest() {
  var qs = S.questions, totalTime = qs.length * SEC_PER_Q;
  var answered = qs.filter(function (q, i) { return testAnswered(q, S.answers[i]); }).length;
  if (S.submitted) return renderTestResults(answered, totalTime);
  var q = qs[S.index];
  var sel = S.answers[S.index];
  var isMulti = q.type === "multi2of6";
  var isFlagged = S.flagged.indexOf(S.index) >= 0;
  var html = backHead(S.title, '<span class="timerpill' + (S.timeLeft <= 300 ? " low" : "") + '" id="test-timer" aria-label="Time remaining">' + fmtClock(S.timeLeft) + "</span>");
  html += '<div class="small dim" style="display:flex;justify-content:space-between;gap:.75rem;margin-bottom:.75rem"><span class="num">Question ' + (S.index + 1) + " of " + qs.length + '</span><span class="num">' + answered + " answered · " + (qs.length - answered) + " left" + (S.flagged.length ? " · " + S.flagged.length + " flagged" : "") + "</span></div>" +
    '<div class="progress" role="progressbar" aria-valuenow="' + answered + '" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-label="Questions answered"><div style="width:' + (answered / Math.max(1, qs.length) * 100) + '%"></div></div>' +
    '<div class="card">' + qMeta(q) + stemHtml(q.stem) +
    '<p class="prompt">' + (isMulti ? "Select the two correct answers" : "Select one answer") + '</p><div class="stack">';
  q.options.forEach(function (opt, oi) {
    var picked = sel.indexOf(oi) >= 0;
    html += '<button type="button" class="opt' + (picked ? " picked" : "") + '" data-act="testOption" data-i="' + oi + '" aria-pressed="' + picked + '"><span class="letter">' + LETTERS[oi] + "</span><span>" + esc(opt) + "</span></button>";
  });
  html += "</div>";
  if (isMulti && sel.length === 1) html += '<p class="small dim">One more selection needed — this question counts as answered only with exactly two.</p>';
  html += '</div><div class="grid3 mt">' +
    '<button type="button" class="ghostbtn" data-act="testPrev"' + (S.index === 0 ? " disabled" : "") + ">← Previous</button>" +
    '<button type="button" class="ghostbtn" data-act="testFlag">' + (isFlagged ? "⚑ Flagged" : "⚑ Flag") + "</button>" +
    '<button type="button" class="ghostbtn" data-act="testNext"' + (S.index === qs.length - 1 ? " disabled" : "") + ">Next →</button></div>" +
    '<h2 class="mt2">Questions</h2><p class="dim" style="font-size:.75rem;margin:0 0 .625rem">Gold = answered · ⚑ = flagged for review · tap a number to jump there.</p><div class="navgrid">';
  qs.forEach(function (qq, i) {
    var ans = testAnswered(qq, S.answers[i]), fl = S.flagged.indexOf(i) >= 0, cur = i === S.index;
    html += '<button type="button" class="navbtn' + (ans ? " answered" : "") + (cur ? " current" : "") + '" data-act="testJump" data-i="' + i + '" aria-label="Question ' + (i + 1) + (ans ? ", answered" : ", unanswered") + (fl ? ", flagged" : "") + (cur ? ", current" : "") + '">' + (i + 1) + (fl ? '<span class="flagdot" aria-hidden="true">⚑</span>' : "") + "</button>";
  });
  html += '</div><button type="button" class="goldbtn full mt2" data-act="testSubmit">Submit test</button>' +
    '<p class="center dim" style="font-size:.75rem">No answers are revealed until you submit. When the timer reaches zero, the test submits itself.</p>';
  if (S.confirmSubmit) {
    html += '<div class="modal" role="dialog" aria-modal="true" aria-label="Submit with unanswered questions"><div class="card">' +
      '<p style="font-size:1.125rem;font-weight:600;margin:0">Submit with unanswered questions?</p>' +
      '<p class="small dim" style="line-height:1.6">' + (qs.length - answered) + " of " + qs.length + " questions are still unanswered" + (S.flagged.length ? " and " + S.flagged.length + " are flagged" : "") + ". Unanswered questions count as wrong and go to your Mistakes list.</p>" +
      '<div class="grid2 mt"><button type="button" class="ghostbtn" data-act="testKeepWorking">Keep working</button><button type="button" class="goldbtn" data-act="testSubmitAnyway">Submit anyway</button></div></div></div>';
  }
  if (S.confirmLeave) {
    html += '<div class="modal" role="dialog" aria-modal="true" aria-label="Leave this test"><div class="card">' +
      '<p style="font-size:1.125rem;font-weight:600;margin:0">Leave this test?</p>' +
      '<p class="small dim" style="line-height:1.6">Your answers so far won\'t be recorded and this test won\'t count in your history.</p>' +
      '<div class="grid2 mt"><button type="button" class="ghostbtn" data-act="testStay">Stay in the test</button><button type="button" class="goldbtn" data-act="home">Leave test</button></div></div></div>';
  }
  return html;
}
function submitTest(auto) {
  if (S.submitted) return;
  var qs = S.questions, totalTime = qs.length * SEC_PER_Q;
  S.timeUsed = auto ? totalTime : Math.min(totalTime, totalTime - S.timeLeft);
  S.confirmSubmit = false;
  S.submitted = true;
  clearTimers();
  var correct = 0;
  qs.forEach(function (q, i) {
    var ok = isCorrectSel(q, S.answers[i]);
    if (ok) correct += 1;
    var s = P.stats[q.subject] || { answered: 0, correct: 0 };
    s.answered += 1; if (ok) s.correct += 1;
    P.stats[q.subject] = s;
    if (!ok) { if (P.mq.indexOf(q.id) < 0) P.mq.push(q.id); if (P.notebook.indexOf(q.id) < 0) P.notebook.push(q.id); }
  });
  P.tests.unshift({ subject: S.fixedKey || S.title.replace(/ Test$/, ""), total: qs.length, correct: correct, timeUsedSec: S.timeUsed, date: localDateStr() });
  if (S.fixedKey) {
    var prev = P.fixed[S.fixedKey];
    P.fixed[S.fixedKey] = { correct: correct, total: qs.length, date: localDateStr(), best: prev ? Math.max(prev.best != null ? prev.best : prev.correct, correct) : correct, attempts: (prev && prev.attempts ? prev.attempts : 0) + 1 };
    delete P.fixedResume[S.fixedKey];
  }
  P.tests = P.tests.slice(0, 100);
  touchStreak(); save();
  render(); window.scrollTo(0, 0);
}
function renderTestResults(answered, totalTime) {
  var qs = S.questions;
  var correctCount = qs.filter(function (q, i) { return isCorrectSel(q, S.answers[i]); }).length;
  var percent = Math.round(correctCount / Math.max(1, qs.length) * 100);
  var breakdown = {};
  qs.forEach(function (q, i) {
    var agg = breakdown[q.subject] || { total: 0, correct: 0 };
    agg.total += 1; if (isCorrectSel(q, S.answers[i])) agg.correct += 1;
    breakdown[q.subject] = agg;
  });
  var html = backHead(S.title + " — Results") +
    '<div class="card center"><p class="gold num" style="font-size:2.25rem;font-weight:700;margin:0">' + correctCount + "/" + qs.length + "</p>" +
    '<p style="font-size:1.125rem;font-weight:600;margin:.25rem 0 0">' + percent + "% correct</p>" +
    '<p class="small dim">Time used ' + fmtClock(S.timeUsed) + " of " + fmtClock(totalTime) + " · " + answered + " answered" + (qs.length - answered > 0 ? " · " + (qs.length - answered) + " unanswered" : "") + "</p>" +
    '<p class="small dim">Saved to your test history. Wrong answers were added to Mistakes, and your subject stats and streak are updated.</p></div>' +
    '<h2 class="mt2">By subject</h2><div class="card">';
  Object.keys(breakdown).sort(function (a, b) { return breakdown[b].total - breakdown[a].total; }).forEach(function (s) {
    var agg = breakdown[s];
    html += '<div class="statrow"><span class="small">' + esc(s) + '</span><span class="small dim num">' + agg.correct + "/" + agg.total + " · " + Math.round(agg.correct / agg.total * 100) + "%</span></div>";
  });
  html += '</div><div class="grid2 mt2"><button type="button" class="goldbtn" data-act="testsSetup">New test</button><button type="button" class="ghostbtn" data-act="home">Back to home</button></div>' +
    '<h2 class="mt2">Review</h2><div class="grid3 mb" role="group" aria-label="Review filter">';
  [["all", "All (" + qs.length + ")"], ["wrong", "Wrong (" + (qs.length - correctCount) + ")"], ["flagged", "Flagged (" + S.flagged.length + ")"]].forEach(function (pair) {
    html += '<button type="button" class="rowbtn' + (S.reviewFilter === pair[0] ? " chosen" : "") + '" data-act="reviewFilter" data-f="' + pair[0] + '" aria-pressed="' + (S.reviewFilter === pair[0]) + '" style="justify-content:center;padding:.625rem .5rem"><span class="small" style="font-weight:500">' + pair[1] + "</span></button>";
  });
  html += "</div>";
  var reviewIdx = qs.map(function (_, i) { return i; }).filter(function (i) {
    if (S.reviewFilter === "wrong") return !isCorrectSel(qs[i], S.answers[i]);
    if (S.reviewFilter === "flagged") return S.flagged.indexOf(i) >= 0;
    return true;
  });
  if (!reviewIdx.length) {
    html += '<p class="small dim">' + (S.reviewFilter === "flagged" ? "You didn't flag any questions in this test." : "Nothing here — every answer was correct.") + "</p>";
  } else {
    html += '<div class="stack">';
    reviewIdx.forEach(function (i) {
      var q = qs[i], sel = S.answers[i], ok = isCorrectSel(q, sel), open = S.expanded.indexOf(i) >= 0;
      html += '<div class="card" style="padding:0"><button type="button" data-act="reviewToggle" data-i="' + i + '" aria-expanded="' + open + '" style="display:flex;width:100%;align-items:center;gap:.75rem;padding:1rem;text-align:left;background:none;border:0;color:#fff;min-height:44px">' +
        '<span aria-hidden="true" style="display:flex;height:28px;width:28px;flex-shrink:0;align-items:center;justify-content:center;border-radius:999px;font-size:.875rem;font-weight:700;background:' + (ok ? "rgba(52,211,153,.2);color:#6ee7b7" : "rgba(248,113,113,.2);color:#fca5a5") + '">' + (ok ? "✓" : "✗") + "</span>" +
        '<span style="flex:1;min-width:0"><span style="display:block;font-weight:600">Question ' + (i + 1) + " — " + (sel.length === 0 ? "Unanswered" : ok ? "Correct" : "Incorrect") + (S.flagged.indexOf(i) >= 0 ? " · Flagged" : "") + '</span><span class="small dim" style="display:block">' + esc(q.subject) + "</span></span>" +
        '<span class="chev" aria-hidden="true">' + (open ? "▾" : "›") + "</span></button>";
      if (open) {
        html += '<div style="border-top:1px solid rgba(255,255,255,.1);padding:1rem;padding-top:.75rem">' + qMeta(q) + stemHtml(q.stem) + '<div class="stack mt">';
        q.options.forEach(function (opt, oi) {
          var picked = sel.indexOf(oi) >= 0, isAnswer = q.correct.indexOf(oi) >= 0;
          html += '<div class="opt' + (isAnswer ? " right" : picked ? " wrong" : "") + '" style="cursor:default"><span class="letter">' + LETTERS[oi] + "</span><span>" + esc(opt) + '</span><span class="mark" style="text-align:right;font-size:.75rem">' +
            (isAnswer ? '<span class="ok">Correct answer</span>' : "") + (picked ? '<span class="gold" style="display:block">Your answer</span>' : "") + "</span></div>";
        });
        html += "</div>";
        if (!sel.length) html += '<p class="small dim">You did not answer this question.</p>';
        html += '<div class="expl mt"><h3>Explanation</h3>' + stemHtml(q.explanation) + "</div></div>";
      }
      html += "</div>";
    });
    html += "</div>";
  }
  return html;
}



/* -------- Mistake Notebook (auto-built from mistakes) -------- */
function nbSentences(text) {
  return String(text || "").replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+["'\u201d)]?\s*|[^.!?]+$/g) || [];
}
function nbSegments(q) {
  /* Per-option explanation segments, whichever format the bank used. */
  var expl = String(q.explanation || ""), segs = {};
  var numbered = expl.split(/(?:^|\s)\((\d)\)\s*(?:True|False)\s*[—-]\s*/);
  if (numbered.length > 2) {
    for (var i = 1; i + 1 < numbered.length; i += 2) segs[Number(numbered[i]) - 1] = numbered[i + 1].trim();
    return segs;
  }
  var lettered = expl.split(/(?=\b[A-F] (?:is right|fails) because\b)/);
  if (lettered.length > 1) {
    lettered.forEach(function (part) {
      var m = part.match(/^([A-F]) (?:is right|fails) because\s*/);
      if (m) segs[LETTERS.indexOf(m[1])] = part.slice(m[0].length).trim();
      else {
        var lead = part.replace(/^Correct:\s*[A-F](?:\s+and\s+[A-F])?\.\s*/, "").trim();
        if (lead) q.correct.forEach(function (ci) { if (!segs[ci]) segs[ci] = lead; });
      }
    });
    return segs;
  }
  return segs;
}
function nbEntry(q) {
  var segs = nbSegments(q);
  var correctTexts = q.correct.map(function (i) { return q.options[i] || ""; });
  var ruleParts = q.correct.map(function (i) { return segs[i] || ""; }).filter(Boolean);
  var rule = ruleParts.length ? ruleParts.join(" ") : String(q.explanation || "").replace(/^Correct:\s*[A-F](?:\s+and\s+[A-F])?\.\s*/, "").trim();
  if (/NCBE key:/.test(rule) || !rule) rule = "The correct answer is: " + correctTexts.join(" AND ") + " (official sample — NCBE publishes the key only, no explanation).";
  rule = rule.replace(/\s+/g, " ").trim();
  if (rule) rule = rule.charAt(0).toUpperCase() + rule.slice(1);
  var ruleSents = nbSentences(rule);
  var simplified = "In plain terms: " + (ruleSents.slice(0, 2).join(" ").trim() || rule) +
    " So on these facts the answer is " + q.correct.map(function (i) { return LETTERS[i]; }).join(" and ") + " — " + correctTexts.join("; ") + ".";
  var wrongIdx = q.options.map(function (_, i) { return i; }).filter(function (i) { return q.correct.indexOf(i) < 0; });
  wrongIdx.sort(function (a, b) {
    function score(i) { var t = (q.options[i] || "") + " " + (segs[i] || ""); return /\b(always|never|only|any|all|none|must)\b/i.test(t) ? 0 : 1; }
    return score(a) - score(b);
  });
  var traps = wrongIdx.slice(0, 2).map(function (i) {
    var why = (segs[i] || "").replace(/\s+/g, " ").trim();
    return "Option " + LETTERS[i] + " tempts you with: \u201c" + q.options[i] + "\u201d" +
      (why ? " It fails because " + why.charAt(0).toLowerCase() + why.slice(1) : " It states the rule too broadly or on the wrong trigger — the black-letter rule above controls.");
  });
  var trap = traps.join(" ") || "Watch for answers that state the rule too broadly — the black-letter rule above controls.";
  var terms = keyTerms(rule + " " + correctTexts.join(" ")).slice(0, 4);
  var acronym = terms.map(function (t) { return t.charAt(0).toUpperCase(); }).join("");
  var hash = 0; for (var h = 0; h < q.id.length; h++) hash = (hash * 31 + q.id.charCodeAt(h)) >>> 0;
  var scenes = [
    "Picture a courtroom door with \u201c" + terms.join(" · ").toUpperCase() + "\u201d stamped across it in gold — you cannot walk through until you say the rule out loud.",
    "See the words " + terms.join(", ").toUpperCase() + " written on a giant sticky note stuck to the judge's bench; every time this fact pattern appears, the note glows.",
    "Imagine a neon sign over the courthouse flashing " + terms.join(" → ").toUpperCase() + " — that sequence is the trigger, then the result.",
    "Picture yourself teaching this to a friend at a kitchen table, tapping the table once for each key word: " + terms.join(", ") + "."
  ];
  var hook = "Memory hook (" + acronym + "): " + scenes[hash % scenes.length] +
    " Say it once out loud: \u201c" + (ruleSents[0] || rule).trim() + "\u201d Then cover the rule and recall the " + terms.length + " key words — " + terms.join(", ") + ".";
  return { rule: rule, simplified: simplified, trap: trap, hook: hook };
}
function notebookEntryHtml(q, compact) {
  var e = nbEntry(q);
  var active = P.mq.indexOf(q.id) >= 0;
  var playing = nbPlayingId === q.id;
  var html = '<div class="expl mt nbcard" id="nb-entry-' + esc(q.id) + '"' + (playing ? ' style="outline:2px solid #c9a227"' : "") + ">" +
    "<h3>Mistake Notebook · " + esc(q.subject) + (active ? " · still in mistakes" : " · graduated ✓") + "</h3>";
  if (!compact) html += stemHtml(q.stem) + '<p class="small"><strong class="gold">Correct answer: ' +
    q.correct.map(function (i) { return LETTERS[i] + ". " + esc(q.options[i]); }).join(" &nbsp;·&nbsp; ") + "</strong></p>";
  html += '<p class="small" style="line-height:1.6"><strong class="gold">Black-letter rule:</strong> ' + esc(e.rule) + "</p>" +
    '<p class="small" style="line-height:1.6"><strong class="gold">Simplified:</strong> ' + esc(e.simplified) + "</p>" +
    '<p class="small" style="line-height:1.6"><strong class="gold">The trap:</strong> ' + esc(e.trap) + "</p>" +
    '<p class="small" style="line-height:1.6"><strong class="gold">Memorization technique:</strong> ' + esc(e.hook) + "</p>" +
    '<button type="button" class="ghostbtn" data-act="nbPlay" data-id="' + esc(q.id) + '" aria-pressed="' + playing + '">' +
    (playing ? "⏹ Stop" : "🔊 Listen to this entry") + "</button></div>";
  return html;
}
var nbRate = 1, nbPlayingId = null, nbQueue = [], nbQueueIdx = 0;
function nbEntrySpeech(q) {
  var e = nbEntry(q);
  return "Mistake Notebook. " + q.subject + ". Black-letter rule. " + e.rule +
    " Simplified. " + e.simplified + " The trap. " + e.trap + " Memorization technique. " + e.hook;
}
function nbStopAudio() {
  nbQueue = []; nbPlayingId = null;
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} }
  readingAloud = false;
}
function nbSpeakNext() {
  if (nbQueueIdx >= nbQueue.length) { nbPlayingId = null; nbQueue = []; if (S.screen === "notebook") render(); return; }
  var q = QBYID[nbQueue[nbQueueIdx]];
  if (!q) { nbQueueIdx += 1; nbSpeakNext(); return; }
  nbPlayingId = q.id;
  if (S.screen === "notebook") {
    render();
    var el = document.getElementById("nb-entry-" + q.id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (!readAloudText(nbEntrySpeech(q), nbRate, function () { nbQueueIdx += 1; nbSpeakNext(); })) {
    nbPlayingId = null; nbQueue = [];
    if (S.screen === "notebook") { S.nbMsg = "Read-aloud is not supported in this browser."; render(); }
  }
}
function nbPlayIds(ids) {
  nbStopAudio();
  nbQueue = ids.slice(); nbQueueIdx = 0;
  nbSpeakNext();
}
function notebookQuestions() {
  return P.notebook.map(function (id) { return QBYID[id]; }).filter(Boolean);
}
function renderNotebook() {
  var all = notebookQuestions();
  var html = backHead("Mistake Notebook");
  if (!all.length) {
    return html + '<div class="card center"><p style="font-size:1.125rem;font-weight:600;margin:0">No notebook entries yet on this link</p>' +
      '<p class="dim" style="line-height:1.6">When you miss a multiple-choice question, it lands here automatically — with the black-letter rule, a simplified explanation, the trap, and a memorization technique. If your mistakes are in your old BarForge icon, use <strong>Transfer progress</strong> on the home screen to bring them here.</p>' +
      '<button type="button" class="goldbtn full" style="font-size:1.125rem;padding:1rem" data-act="nbSample">🔊 Listen — sample notebook entry</button>' +
      '<button type="button" class="ghostbtn full mt" data-act="nbStop">⏹ Stop</button>' +
      '<button type="button" class="goldbtn full mt" data-act="quizSetup">Practice Multiple Choice</button>' +
      '<p class="small dim mt">Build listen-fix Dec 14 — if you see this text, you have the newest version.</p></div>';
  }
  var term = (S.term || "").toLowerCase(), subj = S.subject || "All";
  var filtered = all.filter(function (q) {
    if (subj !== "All" && q.subject !== subj) return false;
    if (!term) return true;
    var e = nbEntry(q);
    return (q.subject + " " + q.stem + " " + e.rule + " " + e.trap + " " + e.hook).toLowerCase().indexOf(term) >= 0;
  });
  var activeCount = all.filter(function (q) { return P.mq.indexOf(q.id) >= 0; }).length;
  html += '<p class="small dim" style="margin-top:0;line-height:1.6">' + all.length + " entries from your mistakes (" + activeCount +
    " still in mistakes, " + (all.length - activeCount) + " graduated). Read them, or press play and listen — the text stays on screen as your transcript.</p>";
  html += '<label class="lbl small" for="nb-search">Search your notebook</label>' +
    '<input id="nb-search" class="field" placeholder="Search rules, traps, subjects…" data-bind="nbTerm" value="' + esc(S.term || "") + '" />';
  var subjects = ["All"].concat(SUBJECTS.filter(function (s) { return all.some(function (q) { return q.subject === s; }); }));
  html += '<div class="mt" style="display:flex;flex-wrap:wrap;gap:.5rem">' + subjects.map(function (s) {
    return '<button type="button" class="ghostbtn chipbtn" data-act="nbSubject" data-subject="' + esc(s) + '" aria-pressed="' + (subj === s) + '"' +
      (subj === s ? ' style="outline:2px solid #c9a227"' : "") + ">" + esc(s) + "</button>";
  }).join("") + "</div>";
  html += '<div class="card mt"><p class="small" style="margin:0 0 .5rem"><strong class="gold">Listen</strong> <span class="dim">— ' +
    filtered.length + " shown entries, in order</span></p>" +
    '<div style="display:flex;flex-wrap:wrap;gap:.5rem;align-items:center">' +
    '<button type="button" class="goldbtn" data-act="nbPlayAll"' + (filtered.length ? "" : " disabled") + ">▶ Play all shown</button>" +
    '<button type="button" class="ghostbtn" data-act="nbStop">⏹ Stop</button>' +
    [1, 1.25, 1.5, 2].map(function (r) {
      return '<button type="button" class="ghostbtn chipbtn" data-act="nbRate" data-rate="' + r + '" aria-pressed="' + (nbRate === r) + '"' +
        (nbRate === r ? ' style="outline:2px solid #c9a227"' : "") + ">" + r + "×</button>";
    }).join("") + "</div>" +
    (nbPlayingId && QBYID[nbPlayingId] ? '<p class="small gold" style="margin:.5rem 0 0">Now playing: ' + esc(QBYID[nbPlayingId].subject) + " entry — follow the highlighted text below.</p>" : "") +
    (S.nbMsg ? '<p class="small" style="margin:.5rem 0 0;color:#fca5a5">' + esc(S.nbMsg) + "</p>" : "") + "</div>";
  if (!filtered.length) html += '<div class="card mt center"><p class="dim" style="margin:0">No entries match that search.</p></div>';
  var shown = filtered.slice(0, 100);
  SUBJECTS.forEach(function (s) {
    var group = shown.filter(function (q) { return q.subject === s; });
    if (!group.length) return;
    html += '<h2 class="mt2">' + esc(s) + ' <span class="dim small">(' + group.length + ")</span></h2>";
    group.forEach(function (q) { html += notebookEntryHtml(q, false); });
  });
  if (filtered.length > shown.length) html += '<p class="small dim center mt">Showing first 100 of ' + filtered.length + " — search or filter by subject to narrow it down. Play all still plays every shown-filter match.</p>";
  return html;
}
function renderMistakesEmpty() {
  return backHead("Mistakes-Only Multiple Choice") +
    '<div class="card center"><p style="font-size:1.125rem;font-weight:600;margin:0">No mistakes to re-run 🎉</p>' +
    '<p class="dim" style="line-height:1.6">This mode quizzes only questions you got wrong. Miss one in Multiple Choice, Tests, or Speak the Answer and it appears here; answer it right here and it graduates off the list. Your Mistake Notebook keeps the rule either way.</p>' +
    '<div class="grid2"><button type="button" class="goldbtn" data-act="quizSetup">Practice Multiple Choice</button>' +
    '<button type="button" class="ghostbtn" data-act="notebook">Open Mistake Notebook</button></div></div>';
}

/* -------- Progress transfer (export / import across links & devices) -------- */
function sanitizeProgress(parsed) {
  var out = freshProgress();
  if (!parsed || typeof parsed !== "object") return null;
  if (Array.isArray(parsed.mq)) out.mq = parsed.mq.filter(function (x) { return typeof x === "string"; });
  if (Array.isArray(parsed.mc)) out.mc = parsed.mc.filter(function (x) { return typeof x === "string"; });
  if (Array.isArray(parsed.notebook)) out.notebook = parsed.notebook.filter(function (x) { return typeof x === "string"; });
  out.mq.forEach(function (id) { if (out.notebook.indexOf(id) < 0) out.notebook.push(id); });
  if (parsed.stats && typeof parsed.stats === "object") out.stats = parsed.stats;
  if (parsed.streak && typeof parsed.streak === "object") out.streak = { count: Number(parsed.streak.count) || 0, last: parsed.streak.last || null };
  if (typeof parsed.alarm === "string") out.alarm = parsed.alarm;
  if (Array.isArray(parsed.tests)) out.tests = parsed.tests;
  if (parsed.fixed && typeof parsed.fixed === "object") out.fixed = parsed.fixed;
  if (parsed.fixedResume && typeof parsed.fixedResume === "object") out.fixedResume = parsed.fixedResume;
  return out;
}
function exportProgressCode() {
  var payload = { app: "barforge", v: 1, exportedAt: new Date().toISOString(), progress: P };
  return "BFPROGRESS1:" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
}
function parseProgressCode(text) {
  var t = String(text || "").trim();
  if (!t) return null;
  try {
    var obj;
    if (t.indexOf("BFPROGRESS1:") === 0) obj = JSON.parse(decodeURIComponent(escape(atob(t.slice(12).replace(/\s+/g, "")))));
    else obj = JSON.parse(t);
    if (obj && obj.progress) obj = obj.progress;
    return sanitizeProgress(obj);
  } catch (err) { return null; }
}
function mergeProgress(inc) {
  function union(a, b) { var seen = {}, out = []; a.concat(b).forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } }); return out; }
  P.mq = union(P.mq, inc.mq); P.mc = union(P.mc, inc.mc); P.notebook = union(P.notebook || [], inc.notebook || []);
  P.mq.forEach(function (id) { if (P.notebook.indexOf(id) < 0) P.notebook.push(id); });
  Object.keys(inc.stats || {}).forEach(function (k) {
    var cur = P.stats[k] || {}, n = inc.stats[k] || {};
    P.stats[k] = { answered: Math.max(cur.answered || 0, n.answered || 0), correct: Math.max(cur.correct || 0, n.correct || 0),
      timed: Math.max(cur.timed || 0, n.timed || 0), timeSec: Math.max(cur.timeSec || 0, n.timeSec || 0) };
  });
  if ((inc.streak.count || 0) > (P.streak.count || 0)) P.streak = inc.streak;
  if (!P.alarm && inc.alarm) P.alarm = inc.alarm;
  var seenT = {}; P.tests.forEach(function (t) { seenT[JSON.stringify(t)] = 1; });
  (inc.tests || []).forEach(function (t) { if (!seenT[JSON.stringify(t)]) P.tests.push(t); });
  Object.keys(inc.fixed || {}).forEach(function (k) {
    var cur = P.fixed[k], n = inc.fixed[k];
    if (!cur || (n.best || 0) > (cur.best || 0) || (n.attempts || 0) > (cur.attempts || 0)) P.fixed[k] = n;
  });
  Object.keys(inc.fixedResume || {}).forEach(function (k) { if (!P.fixedResume[k]) P.fixedResume[k] = inc.fixedResume[k]; });
}
function progressSummary(pr) {
  var answered = 0; Object.keys(pr.stats || {}).forEach(function (k) { answered += pr.stats[k].answered || 0; });
  return answered + " answered · " + pr.mq.length + " mistake questions · " + (pr.notebook ? pr.notebook.length : 0) + " notebook entries · " + pr.mc.length + " mistake cards · " +
    Object.keys(pr.fixed || {}).length + " fixed tests done · streak " + (pr.streak.count || 0);
}
function renderTransfer() {
  var html = backHead("Transfer progress");
  html += '<p class="small dim" style="margin-top:0;line-height:1.6">Progress saves separately on each link and device. To move it: on the old link, copy your export code below; on the new link, paste it under Import. Current progress here: ' + esc(progressSummary(P)) + '.</p>';
  html += '<h2 style="font-size:1.125rem">Export progress</h2>' +
    '<label class="lbl" for="export-code">Your progress code</label>' +
    '<textarea id="export-code" class="field" rows="5" readonly>' + esc(exportProgressCode()) + '</textarea>' +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="exportCopy">Copy code</button>' +
    '<button type="button" class="ghostbtn" data-act="exportDownload">Download file</button></div>';
  if (S.exportMsg) html += '<p class="small gold" style="margin-top:.5rem">' + esc(S.exportMsg) + '</p>';
  html += '<h2 style="font-size:1.125rem;margin-top:1.5rem">Import progress</h2>' +
    '<label class="lbl" for="import-code">Paste a progress code</label>' +
    '<textarea id="import-code" class="field" rows="5" placeholder="BFPROGRESS1:..." data-bind="importCode">' + esc(S.importCode || "") + '</textarea>' +
    '<label class="lbl mt" for="import-file">Or choose an exported file</label>' +
    '<input id="import-file" class="field" type="file" accept=".json,.txt,text/plain,application/json" />' +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="importMerge">Import (merge)</button>' +
    '<button type="button" class="ghostbtn" data-act="importReplace">Replace all</button></div>' +
    '<p class="small dim" style="line-height:1.6">Merge keeps the best of both (mistakes combined, higher stats/test scores kept). Replace overwrites progress on this link with the imported progress.</p>';
  if (S.importMsg) html += '<p class="small" style="margin-top:.5rem;color:' + (S.importOk ? "#6ee7b7" : "#fca5a5") + '">' + esc(S.importMsg) + '</p>';
  return html;
}

/* -------- render + events -------- */
function render() {
  var html = "";
  switch (S.screen) {
    case "home": html = renderHome(); break;
    case "quizSetup": html = renderSubjectSetup(false); break;
    case "speakSetup": html = renderSubjectSetup(true); break;
    case "quiz": html = renderQuiz(); break;
    case "speak":
      if (S.alarm) html += '<div class="ringing"><p class="num" style="font-size:1.875rem;font-weight:700;margin:0">' + esc(P.alarm || "") + '</p><p style="font-weight:600;margin:.25rem 0 0">Time to get up, counselor.</p><p class="small dim" style="margin:.25rem 0 0">The alarm stops after 3 correct spoken answers.</p></div>';
      html += renderSpeak(); break;
    case "cardsSetup": html = renderCardsSetup(); break;
    case "cardsTopics": html = renderCardsTopics(); break;
    case "cardsRun": html = renderCardsRun(); break;
    case "essays": html = renderEssays(); break;
    case "essayDetail": html = renderEssayDetail(); break;
    case "browse": html = renderBrowse(); break;
    case "browseDetail": html = renderBrowseDetail(); break;
    case "podcasts": html = renderPodcasts(); break;
    case "podcastDetail": html = renderPodcastDetail(); break;
    case "alarm": html = renderAlarm(); break;
    case "transfer": html = renderTransfer(); break;
    case "notebook": html = renderNotebook(); break;
    case "mistakesEmpty": html = renderMistakesEmpty(); break;
    case "testsSetup": html = renderTestsSetup(); break;
    case "test": html = renderTest(); break;
    default: html = renderHome();
  }
  app.innerHTML = html;
  if (S.screen === "podcastDetail") loadPodcastAudio(false);
}
function goHome() { if (alarmRinging) { stopAlarmRinging(); return; } go({ screen: "home" }); }
function back() {
  switch (S.screen) {
    case "essayDetail": go({ screen: "essays", filter: S.returnFilter || "All" }); break;
    case "browseDetail": go({ screen: "browse", subject: S.returnSubject || "All", term: S.returnTerm || "" }); break;
    case "podcastDetail": go({ screen: "podcasts" }); break;
    case "notebook": nbStopAudio(); goHome(); break;
    case "cardsTopics": go({ screen: "cardsSetup" }); break;
    case "test":
      if (!S.submitted) { S.confirmLeave = true; render(); }
      else goHome();
      break;
    default: goHome();
  }
}
app.addEventListener("click", function (ev) {
  var el = ev.target.closest ? ev.target.closest("[data-act]") : null;
  if (!el || el.disabled) return;
  var act = el.getAttribute("data-act");
  var q;
  switch (act) {
    case "home": goHome(); break;
    case "back": back(); break;
    case "cardsSetup": go({ screen: "cardsSetup" }); break;
    case "quizSetup": go({ screen: "quizSetup", setsOpen: false }); break;
    case "speakSetup": go({ screen: "speakSetup", setsOpen: false }); break;
    case "testsSetup": go({ screen: "testsSetup", subject: "Mixed", length: 25 }); break;
    case "podcasts": go({ screen: "podcasts" }); break;
    case "essays": go({ screen: "essays", filter: "All" }); break;
    case "browse": go({ screen: "browse", subject: "All", term: "" }); break;
    case "alarm": go({ screen: "alarm", alarmInput: P.alarm || "07:00", saved: false }); break;
    case "transfer": go({ screen: "transfer", importCode: "", importMsg: "", exportMsg: "" }); break;
    case "mistakesQuiz": {
      var qs = QUESTIONS.filter(function (x) { return P.mq.indexOf(x.id) >= 0; });
      if (qs.length) go(newSession("quiz", "Mistakes-Only Multiple Choice", shuffle(qs), true));
      else go({ screen: "mistakesEmpty" });
      break;
    }
    case "notebook": go({ screen: "notebook", term: "", subject: "All", nbMsg: "" }); break;
    case "nbSubject": S.subject = el.getAttribute("data-subject"); render(); break;
    case "nbPlay": {
      var nid = el.getAttribute("data-id");
      if (nbPlayingId === nid) { nbStopAudio(); render(); }
      else nbPlayIds([nid]);
      break;
    }
    case "nbPlayAll": {
      var term2 = (S.term || "").toLowerCase(), subj2 = S.subject || "All";
      var ids = notebookQuestions().filter(function (x) {
        if (subj2 !== "All" && x.subject !== subj2) return false;
        if (!term2) return true;
        var e2 = nbEntry(x);
        return (x.subject + " " + x.stem + " " + e2.rule + " " + e2.trap + " " + e2.hook).toLowerCase().indexOf(term2) >= 0;
      }).map(function (x) { return x.id; });
      if (ids.length) nbPlayIds(ids);
      break;
    }
    case "nbStop": nbStopAudio(); render(); break;
    case "nbSample": speakText("Mistake Notebook sample. Torts. Black-letter rule. Battery is intent to make contact, plus harmful or offensive contact. Simplified. You meant to touch, and the touch was bad. That is battery. The trap. Intent to harm is not required. Memorize it. Picture a bat swinging. Bat-tery hits on contact."); break;
    case "nbRate": nbRate = Number(el.getAttribute("data-rate")) || 1; render(); break;
    case "mistakesCards": {
      var cs = CARDS.filter(function (x) { return P.mc.indexOf(x.id) >= 0; });
      if (cs.length) go({ screen: "cardsRun", title: "Mistakes Cards", cards: cs, index: 0, flipped: false, knownCount: 0, mistakesMode: true });
      break;
    }
    case "compilation": startSubject(S.screen === "speakSetup", "Compilation"); break;
    case "subject": {
      var subj = el.getAttribute("data-subject");
      if (S.screen === "quizSetup" && subj === "Civil Procedure") { S.setsOpen = !S.setsOpen; render(); }
      else startSubject(S.screen === "speakSetup", subj);
      break;
    }
    case "civset": {
      var i = Number(el.getAttribute("data-set"));
      var civ = QUESTIONS.filter(function (x) { return x.subject === "Civil Procedure"; });
      go(newSession("quiz", "Civil Procedure — Set " + (i + 1), civ.slice(i * 30, i * 30 + 30), false));
      break;
    }
    case "option": {
      if (S.phase === "checked") break;
      q = S.questions[S.index];
      var oi = Number(el.getAttribute("data-i"));
      if (q.type === "multi2of6") {
        if (S.selected.indexOf(oi) >= 0) S.selected = S.selected.filter(function (x) { return x !== oi; });
        else if (S.selected.length < 2) S.selected.push(oi);
      } else S.selected = [oi];
      render();
      break;
    }
    case "check":
      q = S.questions[S.index];
      quizRecord(isCorrectSel(q, S.selected));
      S.phase = "checked"; render();
      break;
    case "reveal": S.revealed = true; render(); break;
    case "selfgrade":
      quizRecord(el.getAttribute("data-ok") === "1");
      S.phase = "checked"; render();
      break;
    case "next":
      S.recorded = null; S.selected = []; S.draft = ""; S.revealed = false;
      S.phase = "answering"; S.transcript = ""; S.typed = ""; S.result = null; S.listening = false;
      S.index += 1; S.qStart = Date.now();
      render(); window.scrollTo(0, 0);
      if (S.screen === "speak") speakEnter();
      break;
    case "hear": q = S.questions[S.index]; if (q) speakText(speakPrompt(q)); break;
    case "listen":
      stopSpeaking();
      S.listening = true; render();
      listenOnce(function (t) {
        S.listening = false;
        S.transcript = t;
        if (t) speakGrade(t); else render();
      });
      break;
    case "gradeTyped": speakGrade(S.typed); break;
    case "cardSubject": go({ screen: "cardsTopics", subject: el.getAttribute("data-subject") }); break;
    case "cardStart": {
      var deck = CARDS.filter(function (x) { return x.subject === S.subject; });
      var from = Number(el.getAttribute("data-from")) || 0;
      go({ screen: "cardsRun", title: S.subject, cards: deck.slice(from), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
      break;
    }
    case "flip": S.flipped = !S.flipped; render(); break;
    case "mark": {
      var card = S.cards[S.index];
      var known = el.getAttribute("data-known") === "1";
      if (known) S.knownCount += 1;
      recordCard(card, known, S.mistakesMode);
      S.flipped = false; S.index += 1;
      render(); window.scrollTo(0, 0);
      break;
    }
    case "essayFilter": S.filter = el.getAttribute("data-filter"); render(); window.scrollTo(0, 0); break;
    case "essayOpen": {
      var essay = ESSAYS.filter(function (x) { return x.id === el.getAttribute("data-id"); })[0];
      if (essay) go({ screen: "essayDetail", essay: essay, draft: "", openAnswer: null, returnFilter: S.filter });
      break;
    }
    case "toggleAnswer": {
      var n = Number(el.getAttribute("data-n"));
      S.openAnswer = S.openAnswer === n ? null : n;
      render();
      break;
    }
    case "jumpAnswers": {
      var target = document.getElementById("answers");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      break;
    }
    case "browseSubject": S.subject = el.getAttribute("data-subject"); render(); break;
    case "browseOpen": {
      var bq = QBYID[el.getAttribute("data-id")];
      if (bq) go({ screen: "browseDetail", question: bq, returnSubject: S.subject, returnTerm: S.term });
      break;
    }
    case "podcastOpen": go({ screen: "podcastDetail", episode: PODCASTS[Number(el.getAttribute("data-i"))] }); break;
    case "podcastListen": { var li = Number(el.getAttribute("data-i")); if (S.listenIdx === li) { podTTSStop(); S.listenIdx = null; render(); } else { primeTTS(); S.listenIdx = li; render(); loadPodcastAudio(true); } break; }
    case "podcastPauseToggle": podPauseToggle(); break;
    case "podcastTTSPause": {
      if (!POD_TTS.active) break;
      if (POD_TTS.paused) { POD_TTS.paused = false; try { window.speechSynthesis.resume(); } catch (err) {} podStatus("🔊 Speaking transcript — part " + (POD_TTS.i + 1) + " of " + POD_TTS.chunks.length + "."); }
      else { POD_TTS.paused = true; try { window.speechSynthesis.pause(); } catch (err) {} podStatus("Voice paused."); }
      podTTSControls(); break;
    }
    case "podcastTTSStop": podTTSStop(); podStatus("Voice stopped. Tap Listen to start again."); break;
    case "podcastRate": {
      var pa = document.getElementById("podcast-audio");
      var rate = Number(el.getAttribute("data-rate")) || 1;
      if (pa) pa.playbackRate = rate;
      POD_TTS.rate = rate;
      if (POD_TTS.active && !POD_TTS.paused) podTTSSpeakFrom(POD_TTS.i);
      Array.prototype.forEach.call(document.querySelectorAll(".ratebtn"), function (b) {
        var on = Number(b.getAttribute("data-rate")) === rate;
        b.setAttribute("aria-pressed", String(on));
        b.style.outline = on ? "2px solid #e8cd6a" : "";
      });
      break;
    }
    case "podcastRead": {
      var btn = document.getElementById("podcast-read-btn");
      if (readingAloud) { stopSpeaking(); if (btn) btn.textContent = "Read aloud"; }
      else if (S.episode && readAloudText(S.episode.title + ". " + S.episode.script)) { if (btn) btn.textContent = "Stop reading"; }
      else if (btn) btn.textContent = "Read aloud not supported on this device";
      break;
    }
    case "alarmSave":
      P.alarm = S.alarmInput || null; save();
      S.saved = true; S.savedTime = P.alarm; render();
      break;
    case "alarmOff":
      P.alarm = null; save();
      S.saved = true; S.savedTime = null; render();
      break;
    case "fixedStart": startFixedTest(el.getAttribute("data-subject"), Number(el.getAttribute("data-n")), false); break;
    case "fixedResume": startFixedTest(el.getAttribute("data-subject"), Number(el.getAttribute("data-n")), true); break;
    case "testLength": S.length = Number(el.getAttribute("data-n")); render(); break;
    case "testSubject": S.subject = el.getAttribute("data-subject"); render(); break;
    case "testStart": {
      var pool = testPool();
      var source = S.subject === "Mixed" ? pool : pool.filter(function (x) { return x.subject === S.subject; });
      var eff = Math.min(S.length, source.length);
      if (!eff) break;
      var tqs = shuffle(source).slice(0, eff);
      go({ screen: "test", title: S.subject === "Mixed" ? "Mixed Test" : S.subject + " Test", questions: tqs,
        index: 0, answers: tqs.map(function () { return []; }), flagged: [], timeLeft: tqs.length * SEC_PER_Q,
        submitted: false, timeUsed: 0, confirmSubmit: false, confirmLeave: false, reviewFilter: "all", expanded: [] });
      every(function () {
        if (S.screen !== "test" || S.submitted) return;
        S.timeLeft = Math.max(0, S.timeLeft - 1);
        var pill = document.getElementById("test-timer");
        if (pill) { pill.textContent = fmtClock(S.timeLeft); pill.className = "timerpill" + (S.timeLeft <= 300 ? " low" : ""); }
        if (S.timeLeft <= 0) submitTest(true);
      }, 1000);
      break;
    }
    case "testOption": {
      q = S.questions[S.index];
      var toi = Number(el.getAttribute("data-i"));
      var sel = S.answers[S.index];
      if (q.type === "multi2of6") {
        if (sel.indexOf(toi) >= 0) S.answers[S.index] = sel.filter(function (x) { return x !== toi; });
        else if (sel.length < 2) sel.push(toi);
      } else S.answers[S.index] = [toi];
      saveFixedResume(); render();
      break;
    }
    case "testPrev": S.index = Math.max(0, S.index - 1); render(); window.scrollTo(0, 0); break;
    case "testNext": S.index = Math.min(S.questions.length - 1, S.index + 1); render(); window.scrollTo(0, 0); break;
    case "testFlag":
      if (S.flagged.indexOf(S.index) >= 0) S.flagged = S.flagged.filter(function (x) { return x !== S.index; });
      else S.flagged.push(S.index);
      render();
      break;
    case "testJump": S.index = Number(el.getAttribute("data-i")); saveFixedResume(); render(); window.scrollTo(0, 0); break;
    case "testSubmit": {
      var unanswered = S.questions.filter(function (x, idx) { return !testAnswered(x, S.answers[idx]); }).length;
      if (unanswered > 0) { S.confirmSubmit = true; render(); }
      else submitTest(false);
      break;
    }
    case "testKeepWorking": S.confirmSubmit = false; render(); break;
    case "testSubmitAnyway": submitTest(false); break;
    case "testStay": S.confirmLeave = false; render(); break;

    case "exportCopy": {
      var code = exportProgressCode();
      var ta = document.getElementById("export-code");
      function doneCopy(ok) { S.exportMsg = ok ? "Copied — paste it into Import on the new link." : "Copy failed — long-press the code and copy manually."; render(); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(function () { doneCopy(true); }, function () { doneCopy(false); });
      else if (ta) { ta.focus(); ta.select(); try { doneCopy(document.execCommand("copy")); } catch (err) { doneCopy(false); } }
      break;
    }
    case "exportDownload": {
      try {
        var blob = new Blob([JSON.stringify({ app: "barforge", v: 1, exportedAt: new Date().toISOString(), progress: P }, null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "barforge-progress.json";
        document.body.appendChild(a); a.click(); a.remove();
        S.exportMsg = "Downloaded barforge-progress.json — import that file on the new link.";
      } catch (err) { S.exportMsg = "Download failed — copy the code instead."; }
      render();
      break;
    }
    case "importMerge": case "importReplace": {
      var inc = parseProgressCode(S.importCode);
      if (!inc) { S.importOk = false; S.importMsg = "That code could not be read — paste the full BFPROGRESS1 code or choose the exported file."; render(); break; }
      if (act === "importReplace") P = inc; else mergeProgress(inc);
      save();
      S.importOk = true;
      S.importMsg = (act === "importReplace" ? "Progress replaced. " : "Progress merged. ") + "Now here: " + progressSummary(P) + ".";
      S.importCode = "";
      render();
      break;
    }
    case "reviewFilter": S.reviewFilter = el.getAttribute("data-f"); render(); break;
    case "reviewToggle": {
      var ri = Number(el.getAttribute("data-i"));
      if (S.expanded.indexOf(ri) >= 0) S.expanded = S.expanded.filter(function (x) { return x !== ri; });
      else S.expanded.push(ri);
      render();
      break;
    }
  }
});
app.addEventListener("input", function (ev) {
  var el = ev.target;
  var bind = el.getAttribute && el.getAttribute("data-bind");
  if (!bind) return;
  if (bind === "nbTerm") {
    S.term = el.value;
    var pos2 = el.selectionStart;
    render();
    var input2 = document.getElementById("nb-search");
    if (input2) { input2.focus(); try { input2.setSelectionRange(pos2, pos2); } catch (err) {} }
  } else if (bind === "term") {
    S.term = el.value;
    var pos = el.selectionStart;
    render();
    var input = document.getElementById("browse-search");
    if (input) { input.focus(); try { input.setSelectionRange(pos, pos); } catch (err) {} }
  } else if (bind === "typed") {
    S.typed = el.value;
    var btn = app.querySelector('[data-act="gradeTyped"]');
    if (btn) btn.disabled = !S.typed.trim();
  } else if (bind === "importCode") S.importCode = el.value;
  else if (bind === "draft") S.draft = el.value;
  else if (bind === "essayDraft") S.draft = el.value;
  else if (bind === "alarmInput") {
    S.alarmInput = el.value; S.saved = false;
    var saveBtn = app.querySelector('[data-act="alarmSave"]');
    if (saveBtn) saveBtn.disabled = !S.alarmInput;
  }
});
app.addEventListener("change", function (ev) {
  var el = ev.target;
  if (!el || el.id !== "import-file" || !el.files || !el.files[0]) return;
  var reader = new FileReader();
  reader.onload = function () { S.importCode = String(reader.result || ""); S.importMsg = "File loaded — tap Import (merge) or Replace all."; S.importOk = true; render(); };
  reader.onerror = function () { S.importMsg = "Could not read that file."; S.importOk = false; render(); };
  reader.readAsText(el.files[0]);
});

render();
(function () {
  try {
    var q = window.location.search || "", h = window.location.hash || "";
    if (/[?&]alarm=1/.test(q) || h === "#alarm") {
      document.addEventListener("pointerdown", function once() {
        document.removeEventListener("pointerdown", once);
        if (alarmRinging && (!alarmAudio || alarmAudio.state === "suspended")) startAlarmSound();
      });
      fireAlarm();
    }
  } catch (err) { /* deep link unavailable */ }
})();
