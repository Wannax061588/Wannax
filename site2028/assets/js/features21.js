// ============================================================
// BARFORGE — THE MEMORY BOOK, FULL EXPANSION (features21.js)
// One purely additive layer (bfGo21 views). Nothing existing is
// changed or removed; the design and colors are untouched.
// Every technique here is a real system from The Memory Book by
// Harry Lorayne & Jerry Lucas, verified against the book's full
// extracted text (~/workspace/memory_book/the_memory_book_extracted.html):
//   • the fundamental rule — "In Order to Remember Any New Piece
//     of Information, It Must Be Associated to Something You
//     Already Know or Remember in Some Ridiculous Way"
//   • Original Awareness (the attention that makes anything stick)
//   • the Link (ch 4) · Substitute Words (ch 5) · Speeches — key
//     words Linked in sequence (ch 7) · Vocabulary (ch 8) ·
//     Names and Faces (ch 9: Substitute Word for the name +
//     outstanding feature + association) · Absentmindedness
//     (ch 10: association at the moment of the action) ·
//     Long-Digit Numbers — the phonetic alphabet (ch 11:
//     1=t/d, 2=n, 3=m, 4=r, 5=l, 6=j/sh/ch, 7=k/hard c/hard g,
//     8=f/v, 9=p/b, 0=z/s) · the Peg (ch 12: 1 tie, 2 Noah,
//     3 ma, 4 rye, 5 law, 6 shoe, 7 cow, 8 ivy, 9 bee, 10 toes) ·
//     Weekly Appointments (ch 15: day digit + hour digit = a
//     two-digit Peg Word; 47 = rock = Thursday 7:00) ·
//     Historical Dates (ch 16) · the Alphabet and Picturing
//     Letters (ch 17: A ape, B bean, C sea, D dean, E eel,
//     F half) · Reading (ch 24: read once, remember as you read;
//     heading picture + Link; Substitute Words for names and
//     concepts; phonetic words for numbers).
// No technique is invented. Where an earlier layer used a
// different peg list, this layer follows the book's own list,
// the same one the Memory Book view (bfGo15) teaches.
// HAND-WRITTEN CONTENT IN THIS LAYER (exact counts):
//   • 36 MCQ answer hooks — 4 per subject × 9 subjects, each
//     written for one specific chapter-bank question (keyed by
//     the same qkey the app uses: subject:chapter:index): a
//     Link picture from the stem's facts to the correct answer,
//     a Substitute Word for the stem's tricky term, the correct
//     option letter pictured with the book's Alphabet Word, and
//     one picture per distractor for why it fails. The other
//     1,738 chapter-bank questions have NO hook yet — the app
//     says so plainly and shows them as an open queue; the
//     counts on the hub are computed from the live banks.
//   • 12 rule pictures (one Link picture per rule)
//   • 14 case-name hooks (Names and Faces + Link), each matched
//     at render time to a real brief in the app's collection
//   • 20 phonetic number/date hooks (statute sections, the
//     $75,000 amount, the 500–750 scale, decision years)
//   • 6 Peg chains for ordered lists + the Speeches system
//     applied to essay and performance-task structure
//   • 18 Substitute Words for Latin and odd legal terms (new
//     terms; the earlier layers' terms are not repeated)
//   • 12 flashcard hooks (doctrine cards with the hook on the
//     back), downloadable as print-and-laminate cards
//   • Exam-day Original Awareness pictures for 8 procedure
//     moments; a Weekly Appointments builder (day + hour →
//     the book's Peg Word) for the study week and deadlines.
// EXTENDS IN PLACE (links, never duplicates): the Memory Book
// view and lecture Memory button (bfGo15 memory15), the Memory
// Book deeper set (bfGo20 mem20), the Mistakes Outline
// (bfGo15 mistakes15 — the Mistake Hooks view reads the same
// barforge-missed-v1 store it is built from), the memory-tactic
// flashcards (bfGo15 memory15 decks), the Learn Fast playbook
// (bfGo19 learnfast19, where present), and the planner.
// ============================================================
(function () {
  "use strict";
  function G(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function S(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function main() { return document.getElementById("main-center-container"); }
  function head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">' + esc(t) + '</div>' + (sub ? '<div style="opacity:.78;font-size:13px;margin-top:3px;line-height:1.55;">' + sub + '</div>' : '') + '</div>'; }
  function card(inner) { return '<div class="bf21-card">' + inner + '</div>'; }
  function btn(label, fn, extra) { return '<button onclick="' + fn + '" class="bf21-btn"' + (extra ? ' style="' + extra + '"' : '') + '>' + esc(label) + '</button>'; }
  function toast(msg) { if (window.b12Toast) { window.b12Toast(msg); return; } var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:100060;font-size:14px;max-width:92vw;text-align:center;"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
  function dlFile(name, content, type) { var blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/plain;charset=utf-8" }); var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); }
  function shuffle(a) { var x = a.slice(); for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = x[i]; x[i] = x[j]; x[j] = t; } return x; }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function bar(a, b) { return '<div class="bf21-bar"><div style="width:' + pct(a, b) + '%"></div></div>'; }
  function note(t) { return '<div style="font-size:13.5px;line-height:1.65;opacity:.85;">' + t + '</div>'; }
  function tabs(stateKey, list, fnName) { return '<div class="bf21-tabs">' + list.map(function (t) { return '<button class="bf21-btn' + (S21.tab[stateKey] === t[0] ? " on" : "") + '" onclick="' + fnName + '(\'' + t[0] + '\')">' + esc(t[1]) + '</button>'; }).join("") + '</div>'; }
  function markActivity() { try { var days = G("barforge-activity-v1", []); var tk = new Date().toISOString().slice(0, 10); if (days.indexOf(tk) === -1) { days.push(tk); S("barforge-activity-v1", days); } } catch (e) {} }

  /* ---------------- real app data (same loaders as the other layers) ---------------- */
  var SUBJ_IDS = ["civpro", "contracts", "torts", "crim", "evidence", "conlaw", "busassoc", "property", "family"];
  var SUBJ_SHORT = { civpro: "CivPro", contracts: "Contracts", torts: "Torts", crim: "Crim Law & Pro", evidence: "Evidence", conlaw: "Con Law", busassoc: "Business Assoc.", property: "Real Property", family: "Family Law" };
  var CHQ = { civpro: "CIVPRO_Q", contracts: "CONTRACTS_Q", torts: "TORTS_Q", crim: "CRIM_Q", evidence: "EVID_Q", conlaw: "CONLAW_Q", property: "PROP_Q", family: "FAM_Q", busassoc: "BUSASSOC_Q" };
  function subjData() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }
  function subjName(id) { var s = subjData().filter(function (x) { return x.id === id; })[0]; return s ? s.name : (SUBJ_SHORT[id] || id); }
  function chQuestions(sid) {
    var bank = null; try { bank = window[CHQ[sid]] || null; } catch (e) {}
    if (!bank) return [];
    var subj = subjData().filter(function (x) { return x.id === sid; })[0];
    var titles = {}; if (subj) (subj.chapters || []).forEach(function (c) { titles[c.num] = c.title; });
    var out = [];
    Object.keys(bank).forEach(function (n) { (bank[n] || []).forEach(function (q, qi) { out.push({ sid: sid, sname: subjName(sid), chNum: Number(n), chTitle: titles[n] || ("Chapter " + n), stem: q[0], options: q[1], correct: q[2], expl: q[3] || "", qkey: sid + ":" + n + ":" + qi }); }); });
    return out;
  }
  function allChQuestions() { var out = []; SUBJ_IDS.forEach(function (id) { out = out.concat(chQuestions(id)); }); return out; }
  function questionByKey(key) { var all = allChQuestions(); for (var i = 0; i < all.length; i++) if (all[i].qkey === key) return all[i]; return null; }
  function briefs() { try { return window.CASE_BRIEFS || []; } catch (e) { return []; } }
  function findBrief(namePart) { var bs = briefs(); for (var i = 0; i < bs.length; i++) { if (bs[i].name && bs[i].name.toLowerCase().indexOf(namePart.toLowerCase()) !== -1) return bs[i]; } return null; }

  /* The book's Alphabet Words (ch 17) for picturing option letters. */
  var LETTER_WORDS = [["A", "ape"], ["B", "bean"], ["C", "sea"], ["D", "dean"], ["E", "eel"], ["F", "half"]];
  /* The book's Peg Words 1–10 (ch 12) and phonetic Peg Words 11–99. */
  var PEG10 = ["tie", "Noah", "ma", "rye", "law", "shoe", "cow", "ivy", "bee", "toes"];
  var PEGX = { 11: "tot", 12: "tin", 13: "tomb", 14: "tire", 15: "towel", 16: "dish", 17: "tack", 18: "dove", 19: "tub", 20: "nose", 21: "net", 22: "nun", 23: "name", 24: "Nero", 25: "nail", 26: "notch", 27: "neck", 28: "knife", 29: "knob", 30: "mouse", 31: "mat", 32: "moon", 33: "mummy", 34: "mower", 35: "mule", 36: "match", 37: "mug", 38: "movie", 39: "mop", 40: "rose", 41: "rod", 42: "rain", 43: "ram", 44: "rower", 45: "roll", 46: "roach", 47: "rock", 48: "roof", 49: "rope", 50: "lace", 51: "lot", 52: "lion", 53: "loom", 54: "lure", 55: "lily", 56: "leech", 57: "log", 58: "lava", 59: "lip", 60: "cheese", 61: "sheet", 62: "chain", 63: "chum", 64: "cherry", 65: "jail", 66: "choo choo", 67: "chalk", 68: "chef", 69: "ship", 70: "case", 71: "cot", 72: "coin", 73: "comb", 74: "car", 75: "coal", 76: "cage", 77: "coke", 78: "cave", 79: "cob" };
  function pegWord(n) { if (n >= 1 && n <= 10) return PEG10[n - 1]; return PEGX[n] || null; }

  /* ==========================================================================
     THE 36 HAND-WRITTEN MCQ ANSWER HOOKS. Each is keyed to one real
     chapter-bank question and resolved against the live bank at render
     time, so a hook can never drift away from its question. Fields:
     term = the stem's tricky term · sub = its Substitute Word picture ·
     link = the Link picture, stem facts → correct answer · lp = the
     correct letter pictured (book's Alphabet Word in the scene) ·
     wrong = one picture per distractor, keyed by option index.
     ========================================================================== */
  var HOOKS = [
    /* ---------------- Civil Procedure ---------------- */
    { q: "civpro:1:0", term: "“Exceeds $75,000”",
      sub: "EXCEED — picture a velvet rope with a sign reading MORE THAN $75,000. A claim of exactly $75,000 stands ON the rope, never past it.",
      link: "A scuba diver (diversity) swims up to a giant courthouse turnstile labeled § 1332. He feeds in exactly 75,000 dollar bills. The turnstile buzzes, spits ONE PENNY back in his face, and slams shut — he is one cent short of EXCEEDING. The judge stamps the motion GRANTED.",
      lp: "B is a BEAN: a giant bean sits on the judge's bench and stamps GRANTED on the motion.",
      wrong: { 0: "Diversity alone: the diver waves his citizenship papers at the turnstile — it still will not budge. Diversity is only half the test; the amount is an independent requirement.",
               2: "A federal question: the bean judge hunts through the complaint for a federal question mark — there is none, and a diversity case never needs one.",
               3: "The defendant's counterclaim: a mirror held up behind the plaintiff. The court measures only the plaintiff's own pile of money, never the mirror image.",
               4: "Good faith: the plaintiff polishes his exactly-$75,000 pile until it shines — shining adds no penny. A claim pleaded at exactly the line is legally certain NOT to exceed it.",
               5: "“Contract claims belong in state court”: that door is painted on a wall. State-law claims are heard in federal court whenever § 1332 is met." } },
    { q: "civpro:1:1", term: "Complete diversity (Strawbridge)",
      sub: "COMPLETE — picture a finished jigsaw puzzle: every piece on the plaintiff's side must be a different color from EVERY piece on the defense side. One matching color and the whole puzzle breaks.",
      link: "An Ohio plaintiff faces two defendants across a straw bridge (STRAW-bridge, Strawbridge). The Pennsylvania defendant wears a different color — fine. But the second Ohio defendant wears the plaintiff's exact color; the matching pair grab hands, and the straw bridge snaps into the river. Complete diversity is destroyed.",
      lp: "C is the SEA: the snapped straw bridge splashes into the sea, which stamps the case IMPROPER.",
      wrong: { 0: "One diverse defendant is enough: the Pennsylvania defendant tries to carry the whole case across on his shoulders — § 1332 does not permit minimal diversity (that rule belongs to statutory interpleader and CAFA).",
               1: "The amount cures it: a $200,000 money pile is stacked on the snapped bridge. Money cannot repair a citizenship crack.",
               3: "Car crashes can never be in federal court: a line of crashed cars queues happily at the federal courthouse — tort claims are welcome; citizenship is the only problem.",
               4: "Supplemental jurisdiction cures it: a vitamin bottle labeled § 1367 is glued to the case. Supplements add claims; they never manufacture a party's citizenship.",
               5: "Defendant-by-defendant: a lazy judge checks only one defendant and waves the line through. The real rule checks EVERY plaintiff against EVERY defendant." } },
    { q: "civpro:2:0", term: "Forum-defendant rule, § 1441(b)(2)",
      sub: "FORUM DEFENDANT — picture a defendant bolted into his own living-room armchair, inside his own home state's courthouse. A removal truck cannot tow a man out of his own living room.",
      link: "The Nevada defendant backs a removal truck up to the California courthouse and hooks its chain to the case. But the properly joined California defendant is bolted to the forum floor — the chain snaps. And look: the California plaintiff is shaking hands with the California defendant, same-state hands, so complete diversity is missing too. The truck drives away empty: REMAND.",
      lp: "B is a BEAN: the bean drives the empty removal truck back down to state court.",
      wrong: { 0: "One diverse defendant: he waves from the truck bed — minimal diversity does not exist for removal either.",
               2: "Sever the California defendant: a surgeon raises a scalpel to cut him out — a court cannot cut away a properly joined forum defendant just to manufacture removal.",
               3: "§ 1367 keeps it: the vitamin bottle again — supplemental jurisdiction never cures a removal defect.",
               4: "Remand only if moved for in 30 days: a small 30-day clock ticks over PROCEDURAL defects only. A subject-matter defect is rot in the foundation — it requires remand at any time.",
               5: "Removal is broader than original jurisdiction: the removal coat is SMALLER than the original-jurisdiction coat, never bigger." } },
    { q: "civpro:2:1", term: "Each defendant's own 30 days, § 1446(b)(2)",
      sub: "UNANIMITY — picture a choir: the removal song counts only when EVERY served singer sings. And each singer's stopwatch starts when HE is handed his sheet music — when he is served.",
      link: "Defendant One is served March 1 and starts his stopwatch; on March 29 he files alone — the choir is missing a voice, so nothing sounds yet. Defendant Two, served March 20, sings his consent on April 5, well inside HIS OWN stopwatch. The chord completes: the removal is timely and effective.",
      lp: "B is a BEAN: two beans wearing stopwatches harmonize together on April 5.",
      wrong: { 0: "Effective from March 29: one bean singing a solo — unanimity was missing, so the March 29 filing was not yet effective.",
               2: "The first defendant's clock rules everyone: that rusty first-served stopwatch sits in a museum, discarded. Each defendant's 30 days run from his own service.",
               3: "Plaintiff must consent: the plaintiff is in the audience, not the choir — his consent is never part of the chord.",
               4: "One year in all cases: the one-year bar is a diversity-only gate measured from commencement — and these dates are weeks apart, not a year.",
               5: "Consent can never cure: the late consent lands inside the second defendant's own window, so the choir completes on time." } },
    /* ---------------- Contracts ---------------- */
    { q: "contracts:1:0", term: "Predominant purpose test",
      sub: "PREDOMINANT PURPOSE — picture a giant balance scale holding the WHOLE deal. Whichever side, goods or services, outweighs the other tips the entire scale to its law. The scale is never sawn in half.",
      link: "A kitchen scale: on one pan, $31,000 of custom cabinets and appliances; on the other, $17,000 of design and installation labor. Before anyone may argue about rejection, the judge weighs the whole kitchen. The cabinets' pan sinks — goods predominate, so Article 2 and perfect tender likely govern the whole deal. But the weighing must happen FIRST — that is the answer.",
      lp: "B is a BEAN: a bean in a chef's hat works the kitchen scale.",
      wrong: { 0: "Any goods over $500: a lone price tag tries to crown Article 2 without any weighing — the predominant-purpose test must be run first.",
               2: "The plaintiff picks the law: she grabs the scale and tips it toward her favorite side — no party chooses the governing law.",
               3: "Any labor ousts Article 2: a single worker stands in the kitchen shooing the UCC out the door — the presence of services never automatically removes a deal from Article 2.",
               4: "Split the contract: a butcher saws the kitchen in two, UCC for the cabinets, common law for the labor — the majority rejects the saw; one law governs the whole transaction.",
               5: "The CISG: a ship flying a foreign flag sails past — it covers international sales of goods, not a domestic kitchen remodel." } },
    { q: "contracts:1:1", term: "Perfect tender, UCC 2-601",
      sub: "PERFECT TENDER — picture a waiter presenting a tray on which EVERY glass must be flawless. One scratched glass, and the buyer may send back the whole tray.",
      link: "Six hundred toasters march in perfect rows — but six wear tiny scratches like medals. The retailer points at a single scratch and the entire regiment turns and marches out. Under 2-601, goods that fail in ANY respect let the buyer reject the WHOLE (the seller may still cure). The rejection was proper.",
      lp: "A is an APE: an ape with a magnifying glass inspects the toasters and waves the whole shipment away.",
      wrong: { 1: "Substantial performance: a construction crew tries to build on a goods site — that standard belongs to services and building contracts, not a single-delivery sale of goods.",
               2: "The $500 trigger: a price tag hangs off one toaster claiming to switch the rule on — $500 is the Statute of Frauds threshold, a different door entirely.",
               3: "Cosmetic defects never count: a scratch puts on a tuxedo and insists it is invisible — under 2-601 ANY nonconformity, cosmetic included, triggers rejection.",
               4: "Instalment contract: a single-delivery truck squeezes into an instalment costume — one shipment is not an instalment contract, so substantial impairment is the wrong test.",
               5: "Waiver by not inspecting at the warehouse: the buyer was never obliged to inspect at the seller's warehouse; the inspection right runs from a reasonable opportunity after tender." } },
    { q: "contracts:2:0", term: "Objective theory of assent (Lucy v. Zehmer)",
      sub: "OBJECTIVE — picture a pair of glasses worn by a reasonable stranger watching the parties. The law sees only what the glasses see: the outward show. It never sees the secret thought locked inside a forehead.",
      link: "Two men drink and haggle over a farm for HOURS. They write the deal out carefully and both SIGN it. Inside the farmer's head, a tiny locked box rattles: “I was joking.” Nobody can see inside the box. The neighbor, watching only the hours of negotiation and the signed paper, reasonably believed a real sale. The farm is sold — the neighbor wins.",
      lp: "B is a BEAN: a bean signs the farm deed with an enormous pen while the joke-box rattles, unseen.",
      wrong: { 0: "Subjective meeting of minds: two brains try to merge into one — the rejected test Lucy buried.",
               2: "Drinking makes it always void: beer bottles claim every bar-room deal is void — intoxication matters only if the other party knew the conduct was not serious.",
               3: "Prove he was not joking: the neighbor is handed a mind-reading helmet — the objective test demands no proof of the farmer's inner state.",
               4: "Jest is a complete defense on testimony: the farmer shouts “jest!” and a trapdoor opens under the deal — later testimony about secret intent opens nothing.",
               5: "A signature replaces assent: the signature dances alone on the page — it is EVIDENCE of assent, never a substitute for it." } },
    { q: "contracts:2:1", term: "Advertisement as offer (Lefkowitz)",
      sub: "OFFER vs INVITATION — most ads are a shopkeeper WAVING customers in. An ad becomes an offer when it is so clear, definite, and complete that it is a contract waiting for a YES — nothing left to negotiate.",
      link: "A store window holds EXACTLY three mink coats, each tagged $1, under a sign: “Saturday only — first come, first served.” Nothing is left open; no haggling is possible. The first customer in line slaps down his dollar — that slap is an ACCEPTANCE, and the store is bound.",
      lp: "B is a BEAN: the first bean in the Saturday line clutches a one-dollar bill.",
      wrong: { 0: "Ads are never offers: a blanket thrown over the window — but the blanket has a hole exactly where an ad leaves nothing open for negotiation.",
               2: "Any stated price is an offer: every price tag in town shouts “I'm an offer!” — a price alone, without definite nothing-left-open terms, is still an invitation.",
               3: "The $1 is inadequate consideration: the tiny coin is weighed and scolded — courts do not weigh the adequacy of a real bargain.",
               4: "Offers need a signed writing: the offer is told to put on a costume it never needed.",
               5: "Lost-volume damages: a SELLER's remedy tries to climb into the BUYER's hands — wrong party, wrong remedy." } }
  ];

  HOOKS.push(
    /* ---------------- Torts ---------------- */
    { q: "torts:1:0", term: "Duty and the zone of danger (Palsgraf)",
      sub: "DUTY — picture a searchlight beam shining out of the defendant. Only people standing INSIDE the beam are owed a duty. Outside the foreseeable circle of light, no duty reaches.",
      link: "Guards help a running passenger aboard; his plain brown parcel — secretly fireworks — bursts, and the concussion travels forty feet to topple a heavy scale onto a waiting woman. Now rewind: the parcel looked like any harmless package, and the woman stood far outside any circle of danger the guards could foresee around it. The searchlight of duty never reached her — the claim fails at DUTY, before causation is even reached.",
      lp: "B is a BEAN: the bean stands forty feet away, outside the searchlight's circle, as the scale topples.",
      wrong: { 0: "Contributory negligence: the woman is scolded for standing near a scale — she did nothing careless at all; the option invents her fault.",
               2: "Superseding cause: a pair of scissors tries to cut the liability chain — but the claim already died at duty, one link before causation.",
               3: "Negligence needs a contract: a contract is dragged in as an admission ticket — MacPherson buried that privity rule.",
               4: "Unforeseeable extent defeats the claim: the eggshell rule says unforeseeable EXTENT never defeats a claim when the plaintiff and the kind of harm are foreseeable. Here it is the PLAINTIFF herself outside the zone.",
               5: "Carriers owe only freedom from intentional harm: the carrier's duty shrinks to “don't hit anyone on purpose” — in truth it is reasonable, indeed heightened, care." } },
    { q: "torts:1:1", term: "Intent sorts the torts",
      sub: "INTENT TO CONTACT — battery's key is a hand AIMING at a person. Negligence's key is a hand merely being careless. Always ask: what did the actor mean to touch?",
      link: "A clerk aims all his effort at a stock CART — shoving it fast to get the work done — never aiming at the shopper. The cart clips her. His intent stopped at the cart; only his force was unreasonable. The case drops into the NEGLIGENCE bin, not the battery bin.",
      lp: "B is a BEAN: the bean pushes the cart with its eyes on the cart, never on the shopper.",
      wrong: { 0: "Every intended act is a battery: a machine stamps BATTERY on every accident — intent to ACT is not intent to make CONTACT.",
               2: "Stores are strictly liable: the store is crowned with a strict-liability crown that does not exist; stores answer for negligence.",
               3: "Battery and strict liability both: the two errors hold hands — both are built on the same missing intent.",
               4: "Unintended contact is never actionable: negligence itself is wiped off the board — negligence is precisely unintended harm from unreasonable conduct.",
               5: "Assault: a split-second glimpse of the cart cannot replace the clerk's missing intent to cause contact or apprehension." } },
    { q: "torts:2:0", term: "Deadly force protects persons, never property (Katko)",
      sub: "PRIVILEGE — picture a shield stamped PERSONS ONLY. Deadly force may guard human life. It may never guard STUFF.",
      link: "An empty barn at night: tools on the wall, a shotgun wired to the door. A thief's hand opens the door — BANG. The farmer raises his shield, but it reads PERSONS ONLY: no human life was threatened by a man stealing tools from an unoccupied barn. The privilege fails and the battery stands.",
      lp: "B is a BEAN: a bean-shaped target hangs on the barn door under the words PERSONS ONLY.",
      wrong: { 0: "Trespassers can never sue: a courthouse door with a false sign nailed to it — trespassers recover for intentional torts.",
               2: "Assumption of risk: the thief is said to have accepted a risk he could not see — nobody assumes a HIDDEN risk, and the defense never licenses deadly force.",
               3: "No warning makes it privileged: the missing warning sign is hung up as a medal — absence of warning aggravates the trap, it never excuses it.",
               4: "Only negligence: the spring gun is relabeled a careless accident — a set trap is an intended-contact machine, and PRIVILEGE, not duty, decides the case.",
               5: "The defendant's own hand must touch: a long mechanical arm reaches from the farmer to the trigger — contact through an instrument you set in motion is still battery." } },
    { q: "torts:2:1", term: "Shopkeeper's privilege",
      sub: "SHOPKEEPER'S PRIVILEGE — picture a three-legged stool: Reasonable grounds, Reasonable manner, Reasonable time. If all three legs stand, the detention stands.",
      link: "A pharmacist has grounds for suspicion, locks the GATE — no closet, no back room — and the police arrive in twenty minutes. Grounds: reasonable. Manner: reasonable. Time: reasonable. The bag is empty and the customer walks free — but the stool never wobbled, so the false-imprisonment claim FAILS.",
      lp: "B is a BEAN: the bean waits calmly inside the gate while a twenty-minute hourglass runs out.",
      wrong: { 0: "Any detention of an innocent person is actionable: the stool is kicked away entirely — the privilege exists precisely for reasonable detentions that find nothing.",
               2: "Confined by a gate, not touch: barriers are a classic mode of confinement — the gate neither saves nor sinks the claim; the privilege does the work.",
               3: "A one-hour minimum: the duration is read off a clock that does not exist — even a brief confinement is actionable if unprivileged.",
               4: "Suspicion is not certainty: the first leg of the stool asks for reasonable GROUNDS. Demanding certainty would saw the leg off and empty the privilege.",
               5: "No injury, no claim: false imprisonment protects freedom of movement itself — awareness of confinement suffices; liability attaches without a bruise." } },
    /* ---------------- Criminal Law & Procedure ---------------- */
    { q: "crim:1:0", term: "Constructive breaking — exceeding a limited license",
      sub: "BREAKING — picture a key with a paper tag tied to it: PLANTS ONLY. The key lawfully opens the door, but the moment the holder steps past what the tag allows, the entry itself becomes a breaking.",
      link: "The neighbor turns his key, walks PAST the plants, pours the homeowner's wine, and falls asleep on the couch. The instant he used the entry for a purpose outside the tag, his lawful entry snapped into a trespassory one — a constructive BREAKING. Burglary is complete: conviction.",
      lp: "C is the SEA: the key's paper tag dissolves into the sea the moment he crosses to the couch.",
      wrong: { 0: "Opening an unlocked door: a true rule of breaking, but a blurry photograph next to the sharper one — the credited ground on these facts is the exceeded license.",
               1: "A keyholder can never break: the key is waved like a lifetime pass — the pass was limited to watering plants.",
               3: "No felony intent at entry: that door is locked by the question itself — breaking is the ONLY disputed element.",
               4: "Drinking the wine shows a trespassory entry: later conduct is used to paint the entry backwards — it is the exceeded scope at entry that does the work.",
               5: "Someone the owner knows: familiarity is dressed as an exception — no such exception exists in burglary." } },
    { q: "crim:1:1", term: "Knowledge of the incriminating characteristic (Staples)",
      sub: "STAPLES KNOWLEDGE — picture an ordinary scanner with a hidden second face inside it. The law asks whether the owner KNEW about the hidden face — not merely that he held the box.",
      link: "A hobbyist carries a flea-market scanner that looks innocent. Inside, a stranger's modification lets it drink in cellular calls — a trapdoor he never knew existed. The statute guards an ordinarily lawful object with a felony, so the prosecution must prove he KNEW the scanner could intercept: knowledge of the very trait that makes it contraband.",
      lp: "C is the SEA: radio waves rise off the scanner and spell over the sea — HE DIDN'T KNOW.",
      wrong: { 0: "Public-welfare strict liability: that label belongs to low-penalty regulatory offenses — not a felony hanging on a common household object.",
               1: "He knew he possessed a scanner: the innocent box alone is put on the scale — Staples holds possession of an innocent object is not enough.",
               3: "A reasonable hobbyist would have inspected: a magnifying glass is handed to negligence — the presumption supplies KNOWLEDGE, not carelessness.",
               4: "The seller knew: the wrong person's mind is put on trial.",
               5: "He actually intercepted a call: a use the statute never requires — it punishes knowing possession." } },
    { q: "crim:2:0", term: "Cooling time (heat of passion)",
      sub: "COOLING TIME — picture a pot of boiling passion set on a counter. If a reasonable person's pot would have cooled in the interval, the lid stays on — and the killing stays murder.",
      link: "A husband finds the bedroom scene and the pot boils over. But watch the clock: he drives away, sits in a bar, and drinks for TWO HOURS while the pot cools to room temperature. Then he returns and shoots. The passion that might have mitigated had two hours to die — the manslaughter argument fails on cooling time.",
      lp: "A is an APE: the ape sits at the bar watching the pot steam less and less for two full hours.",
      wrong: { 1: "Adultery is never adequate provocation: the match that lights the pot is called a dud — discovering adultery is the CLASSIC adequate provocation. Only the cooling kills the claim.",
               2: "He was intoxicated: the drinks are poured back into the pot to reheat it — intoxication cannot restore a cooled passion.",
               3: "He used a deadly weapon: the weapon is weighed as an element — manslaughter can be committed with one; it decides nothing.",
               4: "Manslaughter requires intent to kill: voluntary manslaughter usually HAS an intent to kill — requiring it defeats nothing.",
               5: "Provocation must come from the victim: here provocateur and victim are the same person anyway, so the point never even matters." } },
    { q: "crim:2:1", term: "Felony murder — the agency theory (Redline)",
      sub: "AGENCY THEORY — picture a puppet stage: felony murder pins a killing only on hands the FELONS control. A shot fired by an outsider's hand is pinned on nobody in the gang.",
      link: "Two robbers empty a register. The OWNER — no felon — fires, and his bullet kills a customer. The agency court asks one question: whose hand fired? The hand belongs to the owner, outside the felony team. The surviving robber's murder charge for that death collapses: NOT MURDER.",
      lp: "D is a DEAN: the dean draws a chalk line between the robbers and the owner's smoking gun.",
      wrong: { 0: "The death occurred during the robbery: timing alone is offered — the agency theory demands the felons' own act, not the clock.",
               1: "The owner's shot was foreseeable: that is the rival PROXIMATE-CAUSE theory, and the question stipulates the agency approach.",
               2: "Manslaughter as a compromise: a verdict pulled from a shelf the doctrine does not stock.",
               4: "Strict liability with no limits: felony murder is pictured as a fenceless field — it has fences everywhere: enumerated felonies, merger, and this agency limit.",
               5: "He did not intend the death: felony murder never required intent to kill — intent is not the missing piece." } },
    /* ---------------- Evidence ---------------- */
    { q: "evidence:1:0", term: "FRE 403 balancing",
      sub: "403 — picture the judge's scale: probative value on one pan, unfair prejudice on the other. Exclude when prejudice SUBSTANTIALLY outweighs probative value.",
      link: "The defendant already concedes: “I fired the shot — but in self-defense.” The prosecution drops onto the scale a photograph of ELEVEN rifles that never left his home. The disputed facts — who shot, and whether it was justified — are already settled, so the rifles add almost no weight, while “gun culture” emotion floods the prejudice pan. The scale slams down: EXCLUDED under Rule 403.",
      lp: "B is a BEAN: the bean sits on the prejudice pan and slams the scale down.",
      wrong: { 0: "Rule 401's minimal standard: relevance is only the FIRST gate — the option stops at the doorway while 403 closes the second gate.",
               2: "403 favors the prosecution: the rule is said to wear the prosecution's colors — exclusion requires a substantial imbalance, but there is no presumption for character-laden surplus proof.",
               3: "Photographs are banned when a stipulation is possible: Old Chief concerns stipulations to a prior-conviction ELEMENT — it is not a ban on photographs.",
               4: "Self-defense opens character without restriction: the mercy rule is stretched into an open field — it does not let the prosecution prove violent character out of a gun closet.",
               5: "Excluded under 404: the photograph is dressed in a character-evidence costume — on conceded facts the clean, credited ground is 403 balancing." } },
    { q: "evidence:1:1", term: "Relevance — tendency, not proof (FRE 401)",
      sub: "RELEVANCE — picture a single brick. A brick need not be the whole wall; it only has to make a fact of consequence a little more or less probable.",
      link: "A supervisor's own memo confesses: “Dispatch logs will show R. drove 19 hours straight — legal will kill us if this surfaces.” That brick lands squarely in the wall of the negligent-supervision claim: the company's KNOWLEDGE of the driver's exhaustion. Relevance asks only for a tendency, and the memo has it: RELEVANT.",
      lp: "C is the SEA: the memo-brick sails across the sea and slots into the knowledge wall.",
      wrong: { 0: "It does not prove the collision: the brick is scolded for not being a wall — an item need only TEND toward a fact of consequence.",
               1: "Private speculation cannot be evidence: an invented lock is hung on internal documents — no such exclusion exists (hearsay is a different gate, and this is a party-side statement).",
               3: "Prove the collision first: the order of proof is reversed — foundational bricks are routinely laid before the wall they support.",
               4: "Notice only by the driver's testimony: a best-witness rule that does not exist is wheeled in.",
               5: "Relevant only in criminal cases: Rule 401 is pictured wearing a criminal-only badge — it governs civil and criminal cases alike." } },
    { q: "evidence:2:0", term: "The mercy rule and Michelson cross",
      sub: "OPENED THE DOOR — the defendant himself unlocks the character door by putting a trait in issue. The prosecution may walk through with cross AND rebuttal in kind — but may never bring outside proof of the specific act.",
      link: "The neighbor testifies: “D is a gentle, peaceable man.” The door swings open. The prosecutor may ask, “Have you HEARD D was arrested in 2022 for slashing a man?” — testing what the witness knows of the reputation — and may call its own witness to D's violent reputation. But the 2022 police report stays outside in the hall: no extrinsic proof of the act. BOTH moves are allowed.",
      lp: "B is a BEAN: the bean holds the character door open with one hand and bars the police report with the other.",
      wrong: { 0: "Cross about arrests is always improper: Michelson itself allows the have-you-heard arrest question — the option bans the very thing the case permits.",
               2: "Michelson forbids arrest questions: the case is read upside down.",
               3: "Rebuttal witnesses may not testify to reputation: rebuttal IN KIND expressly includes reputation testimony.",
               4: "The police report may prove the slashing: extrinsic proof of the specific act is the one thing barred — the question tests the witness, and the answer must be taken.",
               5: "The mercy rule skips violent crimes: an assault trial is the PARADIGM case for a peacefulness trait." } },
    { q: "evidence:2:1", term: "FRE 407 — impeachment and feasibility keys",
      sub: "407's TWO KEYS — subsequent remedial measures are locked out ONLY when offered to prove negligence. The same evidence turns two keys: IMPEACHMENT, and FEASIBILITY when the other side disputes it.",
      link: "After the fall, drainage mats and cones appear at the entrance. The customer may not argue “they fixed it, so they were negligent.” But then the manager testifies the entrance was “as safe as a shop entrance could reasonably be” — his own mouth DISPUTES feasibility, and the mats impeach his claim. Both keys turn: the evidence is ADMISSIBLE.",
      lp: "B is a BEAN: the bean turns two keys, labeled IMPEACH and FEASIBLE, in the 407 lock.",
      wrong: { 0: "Inadmissible for all purposes: the rule's express exceptions are read out of it — 407 bars only the negligence purpose.",
               2: "Admissible to prove negligence: the ONE forbidden purpose is chosen as the answer — consciousness of fault is exactly what 407 will not let the measures prove.",
               3: "Subsequent measures are hearsay: mats and cones are called statements — physical measures say nothing; they are not hearsay.",
               4: "Only on a showing of bad faith: a toll booth is built on the road to impeachment — no such condition exists.",
               5: "Inadmissible in federal court but not New York: an invented split — both systems follow the same structure." } }
  );

  HOOKS.push(
    /* ---------------- Constitutional Law ---------------- */
    { q: "conlaw:1:0", term: "Taxpayer standing — generalized grievance (Frothingham)",
      sub: "GENERALIZED GRIEVANCE — picture one drop of water in the Treasury ocean. Every taxpayer's share is so minute, and shared with so many millions, that no court can hand one drop back to one plaintiff.",
      link: "A lone taxpayer points at a federal grant program: “Part of that money was mine.” His slice is a drop in an ocean of millions of taxpayers — no concrete, personal injury. And no Flast bridge reaches him: that narrow bridge crosses only to Establishment Clause challenges to legislative spending, not to an attack on the spending power itself. DISMISSED.",
      lp: "A is an APE: the ape tries to fish its single drop out of the ocean with a thimble.",
      wrong: { 1: "Any taxpayer may challenge any spending: the courthouse door is flung open to everyone — the cases keep it shut.",
               2: "Political question in all cases: the dismissal is laid at the wrong doctrine's door — it rests on STANDING, which has its own elements.",
               3: "Frothingham recognized taxpayer standing: the case is read backwards — Frothingham DENIED standing.",
               4: "States alone may challenge: states sue on their own concrete injuries, not by exclusive franchise.",
               5: "Alleging a violation is enough: a merits allegation is waved like a ticket — it never substitutes for injury, causation, and redressability." } },
    { q: "conlaw:1:1", term: "Independent and adequate state ground",
      sub: "INDEPENDENT AND ADEQUATE — picture a table standing on a STATE leg alone. If the judgment stands with the federal leg sawn clean off, the Supreme Court's saw stays in its sheath: deciding the federal issue would be advice, not judgment.",
      link: "A state judgment rests on two legs: a state statute and the federal Contracts Clause. The Court tests the state leg — it holds the whole weight by itself. Novel or not, that leg is adequate and independent, so the Court DECLINES to decide the federal question.",
      lp: "A is an APE: the ape saws at the federal leg while the table stands steady on the state leg.",
      wrong: { 1: "Any mention of federal law creates jurisdiction: a whisper of the Contracts Clause is treated as dependence — mention is not dependence.",
               2: "Novel state grounds are never adequate: novelty alone does not rot the leg; adequacy doctrine's limits are narrower and different.",
               3: "Remand for a Michigan v. Long plain statement in every case: that lamp is for AMBIGUOUS cases — here both grounds and their independence are already clear.",
               4: "The Contracts Clause dominates: the federal question is pictured crushing the state leg by rank — federal questions do not dominate independent state grounds.",
               5: "Decline only if the state court invoked the political question doctrine: a doctrine nobody invoked and nobody needs." } },
    { q: "conlaw:2:0", term: "Channels of interstate commerce",
      sub: "CHANNELS — picture the river itself as a highway of commerce. Congress polices the highway and every vehicle on it — even on a short stretch that begins and ends inside one State.",
      link: "A ferry putters between two towns on one river — but the river flows onward into the interstate waterway system, and the ferry carries PEOPLE across a navigable channel. Gibbons' steamboat sails again: the channel itself is Congress's to regulate, so the federal license law is VALID.",
      lp: "A is an APE: the ape, in a captain's hat, ferries passengers down the glowing channel.",
      wrong: { 1: "Both ends in one State: chalk state lines are drawn across the river — the channel cases wash the chalk away.",
               2: "Valid only under the taxing power: an unnecessary detour — the commerce power sustains the Act directly.",
               3: "Licensing is always reserved to the States: two centuries of dual licensing within the enumerated powers say otherwise.",
               4: "Congress must first make findings: findings help lane-three statutes; a channel of commerce needs none.",
               5: "Commerce means only the sale of goods: Gibbons counted navigation and the carriage of persons from the very start." } },
    { q: "conlaw:2:1", term: "Conditional spending (South Dakota v. Dole)",
      sub: "CONDITIONAL SPENDING — picture a gift bag with a tag tied to it. Congress may tie clear, related tags to its money — and the State may always refuse the gift.",
      link: "Congress holds out rural broadband money. The tag, printed plainly BEFORE the State takes it, reads: “Schools must teach this digital-literacy curriculum.” The condition is unambiguous, it is related to the very program funded — broadband money, digital literacy — it breaks no independent constitutional rule, and no gun is held to the State's head. VALID under Dole.",
      lp: "A is an APE: the ape reads the tag twice before accepting the gift bag.",
      wrong: { 1: "Congress may never condition grants on education: Dole itself upheld a drinking-age condition tied to highway funds.",
               2: "Education is not named in Article I: the spending power is not confined to serving other enumerated ends.",
               3: "Valid only under Fourteenth Amendment § 5: the wrong vehicle — ordinary grant conditions ride the Spending Clause.",
               4: "A condition is the same as a command: the very distinction New York v. United States preserves — an offer is not an order.",
               5: "Valid only if every State accepts: each State chooses for itself; universal acceptance is irrelevant." } },
    /* ---------------- Business Associations ---------------- */
    { q: "busassoc:1:0", term: "Apparent authority and the secret limit",
      sub: "APPARENT AUTHORITY — picture a shop-window display arranged by the PRINCIPAL. Third parties may trust what the window shows. A limit whispered only inside the store binds nobody outside it.",
      link: "The owner caps her manager at $10,000 — but the cap lives only in her desk drawer. The supplier sees only the window: a purchasing manager ordering ordinary inventory, as he has for years. He ships $14,000 of stock. Because the secret limit was never communicated to him, the OWNER is liable for the full $14,000.",
      lp: "C is the SEA: the secret limit, written on a slip of paper, is tossed into the sea — the supplier never saw it.",
      wrong: { 0: "The manager alone: apparent authority is erased from the picture — exceeding ACTUAL authority does not end the inquiry.",
               1: "Liable only if the supplier KNEW of the limit: the rule inverted — apparent authority FAILS when the third party knows of the limit, not when he doesn't.",
               3: "The contract is void: exceeding actual authority does not void what apparent authority supports.",
               4: "Merchants must verify authority in writing: a verification burden the law never imposes is strapped to the supplier.",
               5: "An automatic $10,000 / $4,000 split: the principal is bound in FULL; the manager's liability runs to the principal by indemnity, not as a split with the supplier." } },
    { q: "busassoc:1:1", term: "Detour vs frolic (scope of employment)",
      sub: "DETOUR vs FROLIC — picture the delivery route as a rubber band. A small stretch off the line that snaps back is a DETOUR. A band cut loose, sailing away on its own trip, is a FROLIC.",
      link: "The bakery van's route bends TWO BLOCKS for a coffee, then bends back toward the delivery road — and the injury happens while the van is pulling back ONTO the route. The band stretched but never broke: a mere detour, still within the scope of employment. The bakery's frolic defense fails; the bakery is liable.",
      lp: "B is a BEAN: the bean sips coffee inside the marked van, two blocks off the glowing route line.",
      wrong: { 0: "It was a frolic: a two-block coffee stop is labeled a total abandonment of the job — a frolic requires a substantial departure for purely personal purposes.",
               2: "An employer is never liable while driving: driving employees are the PARADIGM case of respondeat superior.",
               3: "Liable only under express instructions at the moment: scope turns on the general nature of the work and its foreseeable risks, not minute-by-minute orders.",
               4: "Exhaust the driver's insurance first: an exhaustion rule that does not exist in tort law.",
               5: "Liable only if the van was defective: a maintenance theory with no facts behind it." } },
    { q: "busassoc:2:0", term: "Partnership by conduct, RUPA § 202",
      sub: "PARTNERSHIP — picture a plant growing out of conduct: two people carrying on a for-profit business as co-owners. No seed paper — no filing, no writing — is needed for the plant to exist.",
      link: "Two friends share profits equally, work shifts side by side, set the menu and prices TOGETHER, and both sign the truck lease. No agreement, no filing — yet every root of co-ownership for profit is in the ground. A PARTNERSHIP exists, and the unpaid supplier may reach it.",
      lp: "B is a BEAN: two beans steer one food truck with a single steering wheel between them.",
      wrong: { 0: "Nothing filed or written: the general partnership is the DEFAULT form — RUPA deliberately omits the formalities.",
               2: "At least three persons required: a third chair is dragged into the truck — § 202 needs only two.",
               3: "Only if they called themselves partners: the label is worshipped over substance, which the cases reject in both directions.",
               4: "Co-owners can never be partners: the rule stated exactly backwards.",
               5: "A partnership only for tax purposes: the entity is shrunk to a tax costume — it is a full legal entity." } },
    { q: "busassoc:2:1", term: "A partner's apparent authority, RUPA § 301",
      sub: "PARTNER AS AGENT — picture every partner carrying a copy of the firm's keys for ordinary business. A third party need not ask whether the partners voted on each ordinary act.",
      link: "An accounting partner signs a five-year lease for a second office — the kind of act such firms routinely take. The lessor knows nothing of any internal limit. The key turns in the ordinary lock: the PARTNERSHIP IS BOUND under § 301.",
      lp: "B is a BEAN: the bean partner signs the lease while the other partners sleep, unaware.",
      wrong: { 0: "No vote authorized it: internal governance governs the partners among themselves — it does not defeat an unknowing third party.",
               2: "Bound only if the lease is under one year: a duration limit § 301 never drew.",
               3: "Real property always needs unanimity: unanimity matters for acts NOT apparently in the ordinary course — like selling the whole business — not an ordinary office lease.",
               4: "Bound only if the partner held a majority interest: § 301 asks about the act's apparent course, not the size of the partner's slice.",
               5: "Bound only if a statement of authority was filed: § 303 makes the statement an optional notice device, not a prerequisite to ordinary authority." } },
    /* ---------------- Real Property ---------------- */
    { q: "property:1:0", term: "Capture — mortal wounding is capture (Pierson)",
      sub: "CAPTURE — picture a wild animal as a coin spinning in the air. Title lands when the coin is effectively caught. Mortal wounding plus continued pursuit is a catch; mere chasing is hands still open.",
      link: "The first hunter's shot MORTALLY wounds the fox; he is closing in, hand almost on it, when a second hunter dashes in and finishes it with a blow. The fox was already effectively caught by the wound and the pursuit — the second man's blow merely lands on another's capture. The FIRST hunter prevails.",
      lp: "A is an APE: the ape closes its fist around the fox's tail at the very moment of the wound.",
      wrong: { 1: "Nothing short of manual seizure: Pierson overread — the case denied title for MERE pursuit, not for mortal wounding.",
               2: "A hunting license converts pursuit into possession: licenses regulate hunting; they are not deeds to foxes.",
               3: "The second hunter had first physical control: the finishing blow is credited over the wound that made the capture complete.",
               4: "Pursuit rights only for landowners: ratione soli is a different doctrine — this chase ran over open land.",
               5: "Split the value: Popov's equitable split was for an incomplete catch broken up by a mob — not a completed mortal wounding." } },
    { q: "property:1:1", term: "Trade custom — “the iron holds the whale” (Ghen v. Rich)",
      sub: "CUSTOM AS CAPTURE — in a trade where a struck animal always escapes the boat, the harpoon itself is the hand. Custom can make the iron a capture.",
      link: "A harpoon flies; the line runs out; a buoy marked with the vessel's name bobs away. Days later another vessel finds the dead whale and sells it. But the whole trade's custom — universal, reasonable, necessary to the industry — says the iron held the whale from the moment of the strike. Title belongs to the FIRST whaler; the finder earns only a salvage fee.",
      lp: "A is an APE: the ape grips a harpoon whose line spells out the vessel's name.",
      wrong: { 1: "The finder wins — capture needs manual possession: Pierson's default, which Ghen's custom displaces.",
               2: "Escape returns it to the commons: after a customary capture, escape does not reset title.",
               3: "Custom can never displace the common law: Ghen reversed — custom governs where it is universal and necessary to the industry.",
               4: "The striker must never abandon the chase for a day: an abandonment condition the custom does not contain.",
               5: "A bona fide purchase cures the finder's title: the finder had no title to convey, so the buyers take none." } },
    { q: "property:2:0", term: "Condition subsequent — “may re-enter”",
      sub: "MAY RE-ENTER — picture a door with the key hanging in the GRANTOR's hand. The estate keeps living until the grantor chooses to turn the key. Nothing ends by itself.",
      link: "A deed gives land to B “but if it ever ceases to be used as a farm, the grantor may re-enter and reclaim it.” Picture the farm running on, year after year, while the grantor's key hangs unused beside the door. B holds a fee simple subject to a CONDITION SUBSEQUENT, and the grantor holds a RIGHT OF ENTRY.",
      lp: "A is an APE: the ape dangles the re-entry key and does not turn it.",
      wrong: { 1: "Fee simple determinable: that estate ends AUTOMATICALLY — “may re-enter” requires the grantor's act, so the self-ending picture is the wrong estate.",
               2: "Executory limitation: that future interest sits in a THIRD PARTY — here it never left the grantor.",
               3: "The condition is a void restraint: a reasonable use condition is not a restraint on alienation at all.",
               4: "A life estate: a condition is not a measuring life — no life measures this estate.",
               5: "Any “if” makes it determinable: the drafting rule inverted — durational words (“so long as”) make determinable fees; conditional words plus re-entry make conditions subsequent." } },
    { q: "property:2:1", term: "Fee simple determinable — “so long as”",
      sub: "SO LONG AS — picture a candle that burns only while the stated use lasts. When the use stops, the flame dies BY ITSELF. Nobody has to blow it out.",
      link: "“To the School District so long as the land is used for a library.” The day the shelves are ripped out and office desks roll in, the candle snuffs itself: the determinable fee ends automatically, and title rests with the GRANTOR'S SUCCESSORS — no lawsuit, no filing, no act of any kind.",
      lp: "A is an APE: the ape watches the library candle snuff itself the moment the first desk arrives.",
      wrong: { 1: "The district keeps it until the successors sue: that is the RIGHT OF ENTRY picture — a determinable fee needs no one's act.",
               2: "The condition lapsed after ten years: an invented clock hung on the reverter's operation.",
               3: "Escheat to the state: escheat is for OWNERLESS property — here the successors are identified.",
               4: "Successors must record a notice of reverter: another invented condition — the reverter becomes possessory automatically.",
               5: "Cy pres to a charity: a charitable-TRUST tool pointed at a deed reverter — the wrong toolbox." } },
    /* ---------------- Family Law ---------------- */
    { q: "family:1:0", term: "Common-law marriage needs an authorizing State",
      sub: "COMMON-LAW MARRIAGE — picture a plant that grows only in soil a State has prepared. Where the State abolished it, twelve years of sunshine — cohabitation, a shared surname, joint taxes — grow nothing.",
      link: "Twelve years together, one surname, joint returns filed as spouses: the couple carries all this greenery into a State X courtroom and asks for a divorce. But State X dug up its common-law-marriage soil decades ago. No ceremony and no authorizing law: there is NO MARRIAGE to dissolve.",
      lp: "A is an APE: the ape waters an empty flowerpot labeled State X for twelve years. Nothing grows.",
      wrong: { 1: "Twelve years exceeds every presumption period: a universal calendar no State ever enacted.",
               2: "The putative spouse doctrine: it protects a party who believed in a VALID CEREMONIAL marriage blocked by an impediment — it does not grow marriages out of cohabitation.",
               3: "Subjective intent makes the marriage: intent cannot substitute for the State's missing authorization.",
               4: "Joint taxes estop the State: tax positions are not marital status.",
               5: "A secret ceremony provable to two witnesses: a fabricated rule, witnesses and all." } },
    { q: "family:1:1", term: "Lex loci celebrationis — valid where celebrated",
      sub: "VALID WHERE CELEBRATED — picture a marriage as a coin minted where the wedding happened. Every other State must accept the coin at face value, save a rare public-policy counterfeit.",
      link: "The marriage was minted in Colorado, where common-law marriage is real coin. The couple then moves to Florida. Florida's own mint does not strike this coin — but the place-of-celebration rule obliges Florida to HONOR the Colorado coin. The marriage must be recognized.",
      lp: "A is an APE: the ape carries its Colorado-minted marriage coin across the Florida line, and the border guard waves it through.",
      wrong: { 1: "Florida law governs all marriages within Florida: the choice-of-law rule is ignored — validity is judged where the marriage was celebrated.",
               2: "Register with a Florida clerk within a year: an invented clerk's-office condition.",
               3: "Recognized for property but not divorce: an invented split in recognition.",
               4: "Refuse if they married to evade Florida law: the evasion exception needs domicile in Florida FIRST, flight to marry, and return — this couple married in Colorado and moved later; the sequence runs backwards.",
               5: "Only if Colorado issues a certificate: a common-law marriage has no certificate by definition." } },
    { q: "family:2:0", term: "Loving — equal application saves nothing",
      sub: "EQUAL APPLICATION — picture two identical chains, one draped on each race. Identical chains are still chains: a racial classification faces strict scrutiny no matter how evenly it is draped.",
      link: "Virginia drapes its ban on interracial marriage over BOTH races with perfect symmetry and calls it equal. Loving cuts both chains at once: racial classifications demand strict scrutiny and no compelling end supports this law — and marriage is a FUNDAMENTAL right besides. The statute falls twice over.",
      lp: "A is an APE: the ape snaps two identical chains with one pair of shears.",
      wrong: { 1: "Equal application satisfies equal protection: the very theory of Pace that Loving rejected.",
               2: "Race gets rational-basis review: both the scrutiny level and Loving's independent equal-protection holding are misstated.",
               3: "Tradition since the founding justifies it: Loving held the law's white-supremacy purpose fatal — the age of a tradition does not cleanse it.",
               4: "Falls only as to earlier marriages: an invented retroactivity line.",
               5: "Marriage is a mere privilege: the theory displaced by the fundamental-rights line from Skinner through Obergefell." } },
    { q: "family:2:1", term: "Turner v. Safley — rights survive prison, trimmed",
      sub: "RIGHTS BEHIND BARS — picture prison walls that TRIM rights with scissors; they do not bulldoze them. A regulation must be reasonably tied to a real penological interest.",
      link: "A county clerk slams a steel gate on EVERY inmate's marriage application — life sentence or not, no exceptions, no reason tied to security. Turner measures the blanket ban against its reasonableness factors, and it fails: even behind bars the right to marry survives, and a near-total ban cannot stand on a blanket rule.",
      lp: "A is an APE: the ape in a cell holds a wedding ring up to the light through the bars.",
      wrong: { 1: "Incarceration suspends all constitutional rights: Turner trims rights; it does not erase them.",
               2: "A license usable after release: for a life-without-parole inmate, that is the struck-down ban wearing a postponement costume.",
               3: "He may marry only a fellow inmate: a condition found nowhere in the case.",
               4: "No attributes of marriage are left to protect: the losing argument from Safley itself — the Court protected the legal status, benefits, and expression that survive imprisonment.",
               5: "The rule came from the county, not the State: the level of government that wrote the rule is not the test." } }
  );

  /* ==========================================================================
     ONE PICTURE PER RULE (the Link applied to rules) — 12 hand-written.
     ========================================================================== */
  var RULE_PICS = [
    { rule: "Diversity jurisdiction, 28 U.S.C. § 1332: complete diversity of citizenship, measured at filing, plus an amount in controversy EXCEEDING $75,000, exclusive of interest and costs.", pic: "A scuba diver swims toward a courthouse turnstile that only turns for MORE than $75,000, while two lines of citizens check that no color on one side matches any color on the other." },
    { rule: "Well-pleaded complaint rule (Mottley): federal-question jurisdiction is judged only from the face of the plaintiff's own complaint — never from an anticipated defense or a counterclaim.", pic: "The complaint is a FACE the judge reads. The defense is written on the BACK of the head, where the court never looks, no matter how loudly it shouts." },
    { rule: "Forum-defendant rule, § 1441(b)(2): a diversity case is not removable if any properly joined and served defendant is a citizen of the forum State.", pic: "A removal truck hooks its chain to the case, but the home-state defendant sits bolted into his own living-room armchair on the courthouse floor — the chain snaps." },
    { rule: "Supplemental jurisdiction limit, § 1367(b): in a diversity-only case, a plaintiff may not use supplemental jurisdiction against parties joined under Rules 14, 19, 20, or 24 in a way that defeats complete diversity.", pic: "A vitamin bottle labeled § 1367 tries to glue an extra claim onto the lawsuit, but a red slash falls across the plaintiff's hand whenever the new claim would break the diversity puzzle." },
    { rule: "Mailbox rule: an acceptance is effective on dispatch, if properly addressed and sent by an authorized medium; an acceptance under an option contract is effective only on receipt.", pic: "The instant the letter drops through the mailbox slot, a bell rings EFFECTIVE. The revocation letter is still walking down the street, out of breath, too late." },
    { rule: "Mirror image at common law; UCC 2-207 between merchants: a counteroffer or mismatched acceptance kills the offer at common law, while merchants' forms battle and non-material extra terms may enter, material alterations never do.", pic: "Two mirrors must reflect each other perfectly or both shatter. Then the scene changes to a wrestling ring: two merchants' forms grapple, small extra terms slip into the contract's pocket, and a term wearing a MATERIAL ALTERATION sash is thrown out of the ring." },
    { rule: "Hearsay, FRE 801/802: an out-of-court statement offered to prove the truth of the matter asserted — excluded unless an exclusion or exception applies.", pic: "A parrot outside the courtroom repeats what it heard. It must pass two doors — OUT OF COURT? and OFFERED FOR TRUTH? — and both doors slam before any exception window opens." },
    { rule: "Miranda: warnings are required only when a suspect is BOTH in custody AND interrogated; both triggers together create the right to the warnings.", pic: "A cell door with TWO locks. Handcuffs turn the first key (custody); a detective's question mark turns the second (interrogation). Only when both locks turn must the mirror on the wall speak the warnings." },
    { rule: "Rule Against Perpetuities: no interest is good unless it must vest, if at all, not later than 21 years after some life in being at the creation of the interest.", pic: "A NET is spread from the last life in being, exactly 21 years wide. Every future interest is a fish that must land inside the net; a fish that might land beyond it is thrown back before it is even born — void from the start." },
    { rule: "Strict scrutiny: the government must show a compelling interest, narrow tailoring, and the least restrictive means — and the government bears the burden.", pic: "A government law must squeeze through a needle. The needle's eye is a magnifying glass labeled COMPELLING; the thread is cut skin-tight (narrowly tailored); and it is the thinnest thread in the whole box (least restrictive means)." },
    { rule: "Counteroffer: a counteroffer is a rejection plus a new offer — it terminates the original offer, and the offeree's power of acceptance moves to the other side.", pic: "The original offer is a lit candle on the offeree's table. The counteroffer blows it out — and lights a NEW candle in the counterofferor's hand. The first flame can never be re-lit by “accepting” it." },
    { rule: "FRE 403: even relevant evidence is excluded when its probative value is SUBSTANTIALLY outweighed by unfair prejudice, confusion, or waste of time.", pic: "The judge's scale: a small photograph on one pan, a black thundercloud of juror emotion on the other. When the cloud's pan crashes far below the photo's, the evidence is thrown out." }
  ];

  /* ==========================================================================
     CASE NAMES → HOLDINGS (Names and Faces, ch 9, + the Link). Each entry
     is matched at render time to a real brief in the app's collection; an
     entry whose case is not found is not shown, and the view says how many
     matched. nameSub = the book's Substitute Word for the party name;
     face = the outstanding feature (the one fact you cannot forget);
     link = the ridiculous picture carrying facts → holding.
     ========================================================================== */
  var CASE_HOOKS = [
    { match: "Marbury v. Madison", nameSub: "MARBURY — a MARBLE statue of a judge, still in its crate.", face: "A commission signed and sealed at midnight, never delivered.", link: "The marble judge reaches out of his crate for the undelivered commission, finds the courthouse door barred by § 13 of the Judiciary Act — and instead picks up a giant eraser labeled JUDICIAL REVIEW and erases the statute itself.", holding: "The courts may strike down laws that conflict with the Constitution; Marbury gets no commission from the Supreme Court, because § 13 unconstitutionally expanded its original jurisdiction." },
    { match: "McCulloch v. Maryland", nameSub: "McCULLOCH — a MAC truck loaded with the national bank's money.", face: "Maryland's tax stamp pad hovering over every bank bill.", link: "The MAC truck rolls out of a garage Congress built with its Necessary and Proper tools. Maryland leaps out with a tax stamp — and the stamp is swatted flat, because the power to tax is the power to destroy.", holding: "Congress may charter a national bank under the Necessary and Proper Clause; a State may not tax it." },
    { match: "Gibbons v. Ogden", nameSub: "GIBBONS — a GIBBON in a captain's hat, steering a steamboat.", face: "Two steamboats racing — one flying a New York monopoly flag.", link: "The gibbon waves a golden federal coasting license like a paddle and smashes Ogden's state-monopoly paddle to splinters, then steers straight up the Hudson.", holding: "Commerce includes navigation; a federal coasting license prevails over a State's steamboat monopoly." },
    { match: "International Shoe", nameSub: "INTERNATIONAL SHOE — Peg 6, the SHOE, grown to the size of a building.", face: "Salesmen's sample shoes scattered all over Washington, with a payroll humming inside the State.", link: "The giant shoe steps into Washington again and again — salesmen, samples, orders, payroll — until its footprint is so deep the State can fairly hail it into court.", holding: "A defendant with minimum contacts — continuous and systematic activity — may be sued in the forum consistently with traditional notions of fair play and substantial justice." },
    { match: "Erie Railroad", nameSub: "ERIE — EERIE: a ghost train on a midnight track.", face: "Tompkins walking beside the tracks at night, hit by a train with a door swinging open.", link: "The ghost train runs on two parallel tracks — federal general common law and state law. The Supreme Court dynamites the federal track: in a diversity case, the federal judge must ride the STATE track.", holding: "There is no federal general common law; in diversity, federal courts apply state substantive law (the Rules of Decision Act)." },
    { match: "Palsgraf", nameSub: "PALSGRAF — a PALE platform SCALE, toppling in slow motion.", face: "Fireworks hidden inside a plain parcel; a woman standing forty feet away.", link: "The parcel bursts; the shockwave races down the platform and knocks the pale scale onto Mrs. Palsgraf. But Cardozo draws a glowing circle of danger around the guards and the parcel — and she is standing outside the circle.", holding: "A defendant owes a duty only to plaintiffs within the foreseeable zone of danger; no duty to Mrs. Palsgraf, so no negligence." },
    { match: "Hadley v. Baxendale", nameSub: "BAXENDALE — a BAKER standing in a silent, broken mill.", face: "A broken mill shaft, carried to a carrier who was told nothing about the idle mill.", link: "The baker's mill stands silent for days, profits evaporating like steam — but the carrier only ever saw an ordinary shaft in his hands. The lost profits were never inside the picture the carrier was shown.", holding: "Consequential damages are limited to losses foreseeable at the time of contracting, or made foreseeable by communicated special circumstances." },
    { match: "Lucy v. Zehmer", nameSub: "ZEHMER — a man ZOOMING away on a tractor he swore he never sold.", face: "Hours of negotiation and a carefully written, signed agreement — produced by a man who later says he was joking.", link: "The signed paper turns into a pair of glasses on the judge's nose. Through them, the court sees hours of haggling and a signed deal; the secret joke stays invisible, locked inside Zehmer's forehead.", holding: "Assent is judged by outward manifestations — the objective theory; the farm sale is enforceable." },
    { match: "Miranda v. Arizona", nameSub: "MIRANDA — a MIRROR on the interrogation-room wall that talks.", face: "A suspect alone in a windowless room, questioned for hours, never told he could stay silent or have a lawyer.", link: "Before any question is asked, the mirror speaks: you have the right to remain silent; anything you say can be used against you; you have the right to a lawyer, and one will be appointed if you cannot afford one.", holding: "Custodial interrogation requires the Miranda warnings; statements taken without them are inadmissible." },
    { match: "Mapp v. Ohio", nameSub: "MAPP — a MAP of a house, spread across its own front door.", face: "Police forcing their way in with a fake warrant paper, ransacking drawers, closets, and a trunk.", link: "The map of Dollree Mapp's house is stamped EVIDENCE SEIZED ILLEGALLY — and the stamp grows until it covers every state courthouse door in the country.", holding: "The exclusionary rule applies to the States through the Fourteenth Amendment: illegally seized evidence is inadmissible in state court too." },
    { match: "Gideon v. Wainwright", nameSub: "GIDEON — a prisoner writing in PENCIL, in thin gray letters.", face: "A handwritten petition from a prison cell: a man forced to defend a felony charge alone.", link: "Gideon's pencil writes so hard that a lawyer climbs out of the page — and from then on, a lawyer stands beside every penniless felony defendant in every courtroom.", holding: "Indigent felony defendants have the right to appointed counsel (Sixth Amendment, applied to the States through the Fourteenth)." },
    { match: "Brown v. Board", nameSub: "BROWN — two BROWN schoolhouse doors, side by side.", face: "Children turned away from the schoolhouse nearest their home because of their race.", link: "The two doors — one marked for one race, one for the other — are ripped off their hinges and fused into a single door that every child walks through.", holding: "Separate educational facilities are inherently unequal and violate the Equal Protection Clause." },
    { match: "Loving v. Virginia", nameSub: "LOVING — the name is the picture: a couple in LOVE, holding hands.", face: "A couple exiled from Virginia for marrying across a racial line.", link: "Virginia drapes two identical chains, one on each race, and calls it equal. The chains snap under strict scrutiny, and the fundamental right to marry carries the couple home.", holding: "Bans on interracial marriage violate both the Equal Protection and the Due Process Clauses." },
    { match: "Katz v. United States", nameSub: "KATZ — a CAT pressing its ear to a phone booth.", face: "A listening device stuck to the OUTSIDE of a glass phone booth — no physical entry at all.", link: "The cat listens while Katz shuts the booth door on the world. The Fourth Amendment does not follow the booth or the wire — it follows the PERSON inside, and his reasonable expectation of privacy.", holding: "The Fourth Amendment protects people, not places; government action that violates a reasonable expectation of privacy is a search." }
  ];

  /* ==========================================================================
     NUMBERS & DATES (phonetic alphabet, ch 11 · Style Numbers, ch 13 ·
     Historical Dates, ch 16). Every decode uses the book's sounds:
     1=t/d · 2=n · 3=m · 4=r · 5=l · 6=j/sh/ch · 7=k/hard c/g · 8=f/v · 9=p/b · 0=z/s.
     ========================================================================== */
  var NUM_HOOKS = [
    { item: "28 U.S.C. § 1332 — diversity", group: "sections", decode: "1 3 3 2 → t–m, m–n → a DIME (13) meets a MOON (32)", pic: "The dime shakes hands with the moon across a state line — citizens of different States — and the dime wears a price tag: MORE than $75,000." },
    { item: "28 U.S.C. § 1331 — federal question", group: "sections", decode: "1 3 3 1 → DIME (13) + MAT (31)", pic: "The dime lands on the federal courthouse WELCOME MAT: the federal question must appear at the front door, on the face of the plaintiff's own complaint." },
    { item: "28 U.S.C. § 1367 — supplemental jurisdiction", group: "sections", decode: "1 3 6 7 → DIME (13) + CHECK (67: ch–k)", pic: "The dime writes a CHECK and paper-clips it to the main claim — supplemental claims ride along, clipped to an anchor claim that has its own jurisdiction." },
    { item: "28 U.S.C. § 1441 — removal", group: "sections", decode: "1 4 4 1 → DRAWER (d–r–r) + TIE (1)", pic: "The case file is pulled out of a state-court DRAWER and tied with a TIE (Peg 1) for its trip to federal court." },
    { item: "§ 1446(b) — each defendant's 30 days", group: "sections", decode: "3 0 → m–s → MOOSE (30)", pic: "Every defendant gets his own MOOSE carrying a 30-day stopwatch — and each stopwatch starts when THAT defendant is served." },
    { item: "$75,000 — the amount in controversy", group: "sections", decode: "7 5 → k–l → COAL (Peg 75); the three 0s are three hissing s-sounds", pic: "A lump of COAL wearing three belts of zeros. The claim must EXCEED the whole coal pile — exactly $75,000 balances on top and does not count." },
    { item: "FRE 403 — balancing", group: "sections", decode: "4 0 3 → r–s–m → RESUME", pic: "A RESUME lies on the judge's scale, weighed against a thundercloud: probative value against unfair prejudice." },
    { item: "FRE 407 — subsequent remedial measures", group: "sections", decode: "4 0 7 → r–s–k → RISK", pic: "Repairs made after an accident are a RISK the rule keeps off the negligence scale — but the same RISK turns two keys: impeachment, and feasibility when disputed." },
    { item: "FRE 802 — the hearsay bar", group: "sections", decode: "8 0 2 → f/v–s–n → a VASE with an N stamped on it", pic: "A parrot is sealed inside the VASE, repeating what it heard outside court. It stays in the vase unless an exclusion or an exception opens the lid." },
    { item: "UCC 2-207 — battle of the forms", group: "sections", decode: "2 2 0 7 → NUN (22) + SOCK (07: s–k)", pic: "A NUN stuffs the counter-form into a SOCK and throws it into the ring — two merchants' forms battle, and only non-material extra terms survive." },
    { item: "21 years — the Rule Against Perpetuities period", group: "sections", decode: "2 1 → n–t → NET", pic: "The NET is spread from the last life in being, exactly 21 years wide. Every future interest must land inside it." },
    { item: "500–750 — NextGen scale; New York’s cut is TBA", group: "sections", decode: "5 0 0 to 7 5 0 → the scale, not a cut", pic: "The scoreboard runs from 500 to 750. New York has not chalked a passing line on it yet." },
    { item: "1803 — Marbury v. Madison", group: "years", decode: "The Historical Dates method: the century is known, so hook the last two digits. 0 3 → s–m → SUM", pic: "Marbury adds up a tiny SUM — one undelivered commission — and walks away owning the power of judicial review." },
    { item: "1945 — International Shoe", group: "years", decode: "4 5 → r–l → RAIL", pic: "The giant SHOE rides a RAIL that runs through every State where the company does business — minimum contacts, all along the line." },
    { item: "1938 — Erie", group: "years", decode: "3 8 → m–f/v → MOVIE", pic: "In a diversity case the federal judge must watch the STATE's MOVIE instead of directing his own — 1938, the year the ghost train changed tracks." },
    { item: "1954 — Brown v. Board of Education", group: "years", decode: "1 9 → t–p → TOP; 5 4 → l–r → LAWYER", pic: "A TOP LAWYER stands at the schoolhouse door and argues the two doors into one." },
    { item: "1966 — Miranda v. Arizona", group: "years", decode: "1 9 → TAPE; 6 6 → j–j → JUDGE + JUDGE", pic: "A TAPE recorder plays the warnings aloud while two JUDGES lean in to listen — every custody interrogation, from 1966 on." },
    { item: "1961 — Mapp v. Ohio", group: "years", decode: "6 1 → sh–t → SHEET", pic: "The “warrant” was a plain SHEET of paper waved at the door — and from 1961, every sheet of illegally seized evidence is thrown out in every State." },
    { item: "1963 — Gideon v. Wainwright", group: "years", decode: "6 3 → sh–m → CHUM", pic: "From 1963, every penniless felony defendant is handed a CHUM — a lawyer who stands beside him in court." },
    { item: "1968 — Terry v. Ohio", group: "years", decode: "6 8 → sh–f/v → CHEF", pic: "A CHEF in a heavy coat is patted down by a watchful officer — the 1968 frisk: hands over the outside of the clothing, hunting for weapons." }
  ];

  /* ==========================================================================
     PEG CHAINS FOR ORDERED LISTS (the Peg, ch 12 — the book's own Peg
     Words: 1 tie · 2 Noah · 3 ma · 4 rye · 5 law · 6 shoe · 7 cow · 8 ivy ·
     9 bee · 10 toes) and the SPEECHES system (ch 7: one key word per
     thought, the key words Linked in sequence) applied to essay and
     performance-task structure.
     ========================================================================== */
  var PEG_CHAINS = [
    { list: "Rule 12(b) defenses — in the order the rule lists them", steps: [
      ["1 · tie", "Lack of subject-matter jurisdiction — the tie is knotted around the court's POWER badge; if the badge is missing, nothing else in the case matters."],
      ["2 · Noah", "Lack of personal jurisdiction — Noah can only grab people who come within reach of his ark; the court must be able to reach the PERSON."],
      ["3 · ma", "Improper venue — Ma leans on the fence and asks: “Is this the right town for this fight?”"],
      ["4 · rye", "Insufficient process — a loaf of rye with a defective SUMMONS baked inside: the papers themselves are bad."],
      ["5 · law", "Insufficient service of process — the policeman (the LAW) delivered the papers to the wrong door: the delivery was bad."],
      ["6 · shoe", "Failure to state a claim — a shoe with no sole: the complaint has nothing to stand on."],
      ["7 · cow", "Failure to join a party — a cow is missing from the herd: someone the case needs is absent."] ] },
    { list: "Hearsay analysis — the order to run it in", steps: [
      ["1 · tie", "STATEMENT — the tie itself talks: someone said, wrote, or assertively did something."],
      ["2 · Noah", "OUT OF COURT — Noah is standing outside the ark of the courtroom when he says it."],
      ["3 · ma", "OFFERED FOR TRUTH — Ma asks the only question that matters: “Are we being asked to BELIEVE it?”"],
      ["4 · rye", "EXCLUSION FIRST — a loaf stamped PARTY-OPPONENT slips straight through the door marked NOT HEARSAY, before any exception is reached."],
      ["5 · law", "EXCEPTIONS LAST — only now does the policeman open the 803 and 804 windows, one at a time."] ] },
    { list: "Burger King fairness factors — reasonableness, in order", steps: [
      ["1 · tie", "The burden on the defendant — the tie is a heavy rope the defendant must drag all the way to the forum."],
      ["2 · Noah", "The forum State's interest — Noah plants his flag: the forum has an interest in providing redress."],
      ["3 · ma", "The plaintiff's interest — Ma wants her relief without traveling to the ends of the earth."],
      ["4 · rye", "The interstate judicial system's interest — loaves of rye moving smoothly from State to State: the system wants efficient resolution."],
      ["5 · law", "The shared interest of all the States — the policeman speaks for every State at once: the common interest in furthering social policies."] ] },
    { list: "Dole conditions on federal spending — in order", steps: [
      ["1 · tie", "General welfare — the tie is knotted around a gift bag marked FOR THE GENERAL WELFARE (the courts defer to Congress here)."],
      ["2 · Noah", "Unambiguous — Noah reads the tag in huge clear letters: the State must be able to see exactly what it is accepting (Pennhurst notice)."],
      ["3 · ma", "Relatedness — Ma checks that the tag matches the gift: the condition must be germane to the program's purpose."],
      ["4 · rye", "No independent constitutional bar — the loaf of rye is inspected for poison: the condition must not itself violate the Constitution."],
      ["5 · law", "Not coercive — the policeman checks the State's head for a gun: an offer is lawful; NFIB's gun-to-the-head is not."] ] }
  ];
  var SPEECH_STRUCTS = [
    { title: "The essay — IRAC as a Speeches key-word Link", body: "The Speeches system never memorizes word for word: pick ONE key word per thought and Link the key words. For every essay: SPOT → BOOK → GLOVES → BOXER → GAVEL. Picture a giant magnifying glass SPOTting the issue in the facts; the glass cracks open a law BOOK (the rule); the book's pages become GLOVES you pull onto the facts, finger by finger (the application); a BOXER steps out of the gloves and throws the other side's best punch (the counter-argument); and the GAVEL falls (the conclusion). Run the chain once and you can never forget the order an essay must move in — or skip a step without noticing." },
    { title: "The performance task (MPT) — six steps on Pegs", body: "Hang the whole task on the book's Peg Words so the procedure survives exam pressure: 1 TIE — read the TASK memo first (the tie is the assignment sheet: exactly what must you produce, for whom, in what form?). 2 NOAH — read the FILE (Noah gathers every fact-animal into the ark: the client's documents, letters, and records). 3 MA — read the LIBRARY (Ma reads the law you are GIVEN — the cases and statutes in the packet, not your own memory of the law). 4 RYE — build the OUTLINE on Pegs (hang each section of your document on its own Peg Word, so the structure itself is memorized). 5 LAW — DRAFT in outline order (the policeman writes it out, following the Pegs). 6 SHOE — CHECK against the task memo (the shoe walks back over every single requirement in the memo, one by one, before time is called)." },
    { title: "Any timed writing — the five-link routine", body: "READ → SPOT → PEG → WRITE → SWEEP. Link them: you READ the question while a magnifying glass (SPOT) hovers over it; the glass hangs the issues it finds on Peg Words (PEG); your pen WRITEs in Peg order; and a broom SWEEPs the pages at the end for anything the Pegs still hold that the page does not. The sweep is the step everyone skips — the Link makes skipping it feel like leaving a link visibly broken." }
  ];
  var LINK_CHAINS21 = [
    { title: "Negligence — the four elements as one Link (the picture above)", body: "A shield stamped DUTY stands guard over the plaintiff; the shield CRACKS (breach — the defendant failed the standard of care); the crack knocks over the first of a line of DOMINOES (causation — actual cause, then proximate cause, domino after domino); and the last domino falls into a CASH REGISTER, which rings up DAMAGES. If any link is missing — no shield, no crack, a gap in the dominoes, an empty register — there is no negligence case." },
    { title: "Erie — the analysis as one Link", body: "A diversity case walks through the federal courthouse door. First it meets a FEDERAL SIGNPOST: is there a federal statute, rule, or constitutional provision on point? If yes, follow the signpost (Hanna). If the road is empty, the case must reach for the giant STATE LAW book (Erie) — while two fence posts guard the road: no FORUM SHOPPING, no INEQUITABLE ADMINISTRATION (the twin aims), with Byrd's balancing as the gate between them." },
    { title: "Fourth Amendment — a search problem as one Link", body: "A government BOOT steps toward a house (government action first — no boot, no Fourth Amendment). The boot crosses the threshold (a search or seizure of a person, house, paper, or effect). It is stopped by a paper SHIELD — the warrant — unless it slips through a SIDE DOOR (an exception: consent, exigency, search incident, plain view, the automobile line). Anything the boot carries out without the shield or a side door is THROWN OUT of the courtroom window (exclusion)." }
  ];

  /* ==========================================================================
     SUBSTITUTE WORDS FOR LATIN & ODD TERMS (Vocabulary, ch 8) — 18 terms
     that the earlier layers did not cover.
     ========================================================================== */
  var TERMS21 = [
    { term: "Amicus curiae", means: "“Friend of the court” — a non-party who files a brief to help the court.", sub: "A-ME-cus: picture a friendly MULE in a suit handing the judge a brief, saying “I'm just a friend of the court, helping out.”" },
    { term: "Corpus delicti", means: "The body of the crime — proof that a crime actually occurred, before anyone is blamed for it.", sub: "Picture a CORPSE made entirely of DELICIOUS cake. Before the trial of the baker can start, the prosecution must prove the cake-corpse exists: a crime really happened." },
    { term: "De minimis", means: "Too trivial for the law to bother with.", sub: "A MINI-MOUSE in a judge's wig waves away a single crumb of a claim: de minimis — too small to notice." },
    { term: "Ex parte", means: "From one side only — a communication or proceeding with only one party present.", sub: "An EXIT PARTY: one lawyer parties with the judge in chambers while the other side is locked out of the room entirely." },
    { term: "Ex post facto", means: "“After the fact” — a law that retroactively criminalizes or worsens punishment for past acts; barred by the Constitution.", sub: "An EXPO poster FACTORY stamping yesterday's innocent acts into crimes after they already happened — the Constitution padlocks the factory." },
    { term: "Forum non conveniens", means: "The forum is genuinely inconvenient; the case should be heard elsewhere.", sub: "A FORUM shaped like a NON-CONVENIENT lumpy couch in the wrong city: every witness must be hauled to the couch that actually fits the case." },
    { term: "Habeas corpus", means: "“You shall have the body” — the writ that forces the jailer to bring a prisoner before the court and justify the detention.", sub: "A prisoner slides a note under the cell door: HAVE-MY-BODY. Guards must carry him — body and all — to the judge, who demands: “Why are you holding him?”" },
    { term: "In limine", means: "“At the threshold” — motions decided before trial begins, usually about keeping evidence out.", sub: "IN-LEMON-ie: a giant LEMON blocks the courtroom THRESHOLD. Before the trial may start, the judge squeezes the lemon — deciding what evidence gets past the door." },
    { term: "In personam", means: "Jurisdiction over the PERSON — the judgment binds the defendant himself.", sub: "The judge pins the judgment like a medal directly onto the defendant's chest: in personam — it binds HIM, wherever his property is." },
    { term: "In rem", means: "Jurisdiction over the THING — the judgment binds the property itself.", sub: "The judge pins the medal onto a HOUSE, which wears the judgment as a name tag: in rem — the case is about the thing." },
    { term: "Mandamus", means: "“We command” — an order directing a lower court or official to perform a duty.", sub: "A MAN WITH A MANDATE kicks the door open, unrolls a scroll, and bellows: “We COMMAND you — do the duty the law assigns you.”" },
    { term: "Nolo contendere", means: "“I do not wish to contend” — a no-contest plea: no admission, but the sentence lands anyway.", sub: "NO-LOW CONTEST: a boxer LOWERS his gloves and refuses the contest — he admits nothing, and is sentenced just the same." },
    { term: "Nunc pro tunc", means: "“Now for then” — an order made effective retroactively, as of an earlier date.", sub: "A clock labeled NOW is unscrewed from today's wall and carried back and screwed into THEN on the calendar — the order counts from the earlier day." },
    { term: "Per curiam", means: "“By the court” — an unsigned opinion of the whole court, not of one judge.", sub: "PER-CURE-ee-am: a whole CHOIR of judges sings a single note together, and nobody's name is on the music — the court itself is speaking." },
    { term: "Prima facie", means: "“At first face” — enough evidence to proceed, unless it is rebutted.", sub: "A PRIME FACE appears at the courtroom door: the case shows its face, and the face is enough to be let in — unless the other side pushes it back out." },
    { term: "Pro hac vice", means: "“For this occasion” — an out-of-state lawyer admitted to appear in one particular case.", sub: "A PRO lawyer grips ONE single case in a HACK VICE on the workbench: admitted for this occasion only — the vice opens and releases him when the case ends." },
    { term: "Quid pro quo", means: "“This for that” — an exchange: something given for something received.", sub: "A SQUID hands over a PRO athlete in exchange for a giant coin stamped QUO: this for that, an even swap." },
    { term: "Sine qua non", means: "“Without which, not” — an indispensable condition; the but-for cause.", sub: "A huge road SIGN reads: NO QUA, NON — without this one thing passing first, NOTHING else on the road happens at all." }
  ];

  /* ==========================================================================
     FLASHCARD HOOKS — 12 doctrine cards; the hook is on the back, with the
     rule. Extends the memory-tactic flashcards (bfGo15 memory15).
     ========================================================================== */
  var FLASH_HOOKS = [
    { front: "Diversity jurisdiction — what are the TWO locks on the § 1332 door?", back: "Complete diversity of citizenship AND an amount in controversy EXCEEDING $75,000, exclusive of interest and costs.", hook: "The diver at the turnstile: it spits ONE PENNY back at exactly $75,000 — and every citizen on one side must wear a different color from every citizen on the other." },
    { front: "Mailbox rule — when exactly is an acceptance effective?", back: "On DISPATCH, if properly addressed and sent by an authorized medium. (Acceptance under an option contract: only on receipt.)", hook: "The bell rings EFFECTIVE the instant the letter drops through the slot; the revocation letter is still jogging down the street." },
    { front: "Hearsay — which TWO questions, in which order?", back: "(1) Was the statement made out of court? (2) Is it offered to prove the truth of the matter asserted? Both yes → hearsay, unless an exclusion or exception applies.", hook: "The parrot must pass two doors — OUT OF COURT, then OFFERED FOR TRUTH — before the hearsay bar falls." },
    { front: "Miranda — what TWO triggers must BOTH be present?", back: "Custody AND interrogation. Either one missing, no Miranda warnings are required.", hook: "A cell door with two locks: handcuffs turn the first key, the detective's question mark turns the second." },
    { front: "Rule Against Perpetuities — state the measuring line.", back: "The interest must vest, if at all, within a LIFE IN BEING at the creation of the interest, plus 21 YEARS.", hook: "The NET spread from the last life in being, exactly 21 years wide — every interest is a fish that must land inside it." },
    { front: "FRE 403 — when is RELEVANT evidence still excluded?", back: "When its probative value is SUBSTANTIALLY outweighed by unfair prejudice, confusing the issues, misleading the jury, delay, or cumulative proof.", hook: "The judge's scale: a small photograph against a black thundercloud of emotion — when the cloud's pan crashes far lower, the photo is thrown out." },
    { front: "Apparent authority — what is the third party allowed to trust?", back: "The PRINCIPAL's manifestations to the third party. A secret, uncommunicated limit on the agent does not defeat the third party's reasonable belief.", hook: "The shop-window display the principal arranged. The $10,000 cap sits in a desk drawer the supplier never saw." },
    { front: "Detour or frolic — how do you tell them apart?", back: "A minor, foreseeable deviation from the job is a DETOUR (still within the scope of employment). A substantial departure for purely personal purposes is a FROLIC (outside the scope).", hook: "The delivery route is a rubber band: two blocks for coffee stretches it; driving to another city on your own errand snaps it." },
    { front: "“May re-enter” vs “so long as” — which estate, which future interest?", back: "“May re-enter” (conditional words + re-entry right) = fee simple subject to a CONDITION SUBSEQUENT; the grantor holds a RIGHT OF ENTRY. “So long as” (durational words) = fee simple DETERMINABLE; the grantor holds a POSSIBILITY OF REVERTER, and the estate ends automatically.", hook: "The key in the grantor's hand (he must choose to turn it) versus the candle that snuffs itself when the use stops." },
    { front: "Complete diversity — who is compared with whom?", back: "EVERY plaintiff against EVERY defendant (Strawbridge v. Curtiss). One shared citizenship anywhere across the line destroys it.", hook: "A two-sided jigsaw puzzle: one matching color anywhere across the middle snaps the whole puzzle apart." },
    { front: "Shopkeeper's privilege — the THREE requirements for a lawful detention?", back: "Reasonable GROUNDS for suspicion, a reasonable MANNER of detention, and a reasonable TIME — for the purpose of investigation.", hook: "A three-legged stool: grounds, manner, time. If all three legs stand, the detention stands." },
    { front: "Perfect tender or substantial performance — which world are you in?", back: "A single-delivery sale of GOODS (UCC): perfect tender — any nonconformity permits rejection, subject to the seller's right to cure. SERVICES and common-law contracts: substantial performance is enough.", hook: "The waiter's flawless tray (one scratched glass sends it all back) versus the construction crew (a house missing one doorknob is still substantially built)." }
  ];

  /* ==========================================================================
     EXAM-DAY FOCUS (Absentmindedness, ch 10, + Original Awareness): you are
     absentminded when your mind is absent at the moment of the action; the
     book's cure is to make the ridiculous association AT that moment. Each
     exam-procedure moment below carries a picture built in advance.
     ========================================================================== */
  var EXAMDAY21 = [
    { moment: "The night before — lay out your ID and admission ticket", picture: "Picture the ticket GLUED to your forehead in the bathroom mirror. You cannot leave the house without seeing it — because you will have SEEN yourself seeing it, tonight." },
    { moment: "Sitting down — check the desk, the clock, and your plan", picture: "Picture your timing plan TATTOOED on your forearm in huge numbers. The plan rides on you; it does not depend on remembering that you have one." },
    { moment: "Opening each section — read the instructions first", picture: "Picture the instructions as a STARTER PISTOL. You never run before it fires: sixty seconds of reading is what keeps a skipped step from costing a whole question set." },
    { moment: "Starting every essay — outline before you write", picture: "Picture the magnifying glass from the IRAC Link hovering over the fact pattern — SPOT first, then BOOK, GLOVES, BOXER, GAVEL. See the first link before your pen moves." },
    { moment: "MCQ pace check — at question 50 and again at 100", picture: "Picture a candle that must be exactly HALFWAY burned at question 50. Candle ahead of the questions: slow down. Questions ahead of the candle: speed up." },
    { moment: "Skipping a question — mark it so it cannot escape", picture: "Picture a bookmark with TEETH biting into the question number. It holds the question by the ankle; it will still be there, snarling, when you come back." },
    { moment: "Coming back — sweep the toothed bookmarks in order", picture: "Picture the bookmarks waving at you from the page edge in a line, oldest first. Work the line; leave none waving." },
    { moment: "The final ten minutes — no blank answers", picture: "Picture the answer sheet as a train pulling out of the station. Every blank is an empty seat you already paid for — put a guessed answer in every seat before it leaves." }
  ];

  /* ==========================================================================
     STATE + SHARED RENDER HELPERS
     ========================================================================== */
  var S21 = { view: null, tab: { hooks: "review", lists: "peg" }, revOrder: null, revPos: 0, revRevealed: false, drill: null, cardIdx: 0, cardFlip: false, browseSubj: "all" };
  var HOOKMAP = {}; HOOKS.forEach(function (h) { HOOKMAP[h.q] = h; });
  function resolvedHooks() { return HOOKS.map(function (h) { return { h: h, q: questionByKey(h.q) }; }).filter(function (x) { return !!x.q; }); }
  function imgCard(src, system, noteText, alt) {
    return card('<img src="' + src + '" alt="' + esc(alt) + '" style="width:100%;height:auto;border-radius:10px;display:block;">'
      + '<div style="font-size:13.5px;line-height:1.6;margin-top:10px;"><b>' + esc(system) + '</b> — ' + esc(noteText) + '</div>');
  }
  var IMG_PEG = "assets/img/memory-peg-words.webp", IMG_NEG = "assets/img/memory-negligence-link.webp", IMG_ERIE = "assets/img/memory-erie-link.webp", IMG_LATIN = "assets/img/memory-latin-substitutes.webp";
  function hookBlock(x, showAnswer) {
    var h = x.h, q = x.q, lw = LETTER_WORDS[q.correct];
    var s = '<div class="bf21-hook"><div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.75;">MEMORY HOOK · ' + esc(q.sname) + ' · ' + esc(q.chTitle) + '</div>'
      + '<div style="margin-top:6px;"><b>Tricky term — ' + esc(h.term) + '.</b> Substitute Word: ' + esc(h.sub) + '</div>'
      + '<div style="margin-top:8px;"><b>The Link picture (facts → answer).</b> ' + esc(h.link) + '</div>';
    if (showAnswer) {
      s += '<div style="margin-top:8px;"><b>The correct answer is ' + lw[0] + ':</b> ' + esc(q.options[q.correct]) + '</div>'
        + '<div style="margin-top:6px;"><b>Picture the letter.</b> ' + esc(h.lp) + ' (The book\'s Alphabet Word for ' + lw[0] + ' is ' + esc(lw[1]) + ' — ch 17, Picturing Letters.)</div>'
        + '<div style="margin-top:8px;"><b>Why each other option fails — one picture each:</b></div>'
        + q.options.map(function (o, i) { if (i === q.correct) return ""; return '<div style="margin-top:5px;"><b>' + LETTER_WORDS[i][0] + '.</b> ' + esc(h.wrong[i] || "") + '</div>'; }).join("");
    }
    return s + '</div>';
  }
  function coverage() {
    var all = allChQuestions(); var res = resolvedHooks();
    var per = {}; SUBJ_IDS.forEach(function (id) { per[id] = { total: 0, hooked: 0 }; });
    all.forEach(function (q) { if (per[q.sid]) per[q.sid].total++; });
    res.forEach(function (x) { if (per[x.q.sid]) per[x.q.sid].hooked++; });
    return { total: all.length, hooked: res.length, per: per };
  }

  /* ==========================================================================
     HUB — what this layer is, with counts computed from the live banks.
     ========================================================================== */
  function vHub() {
    var cov = coverage();
    var caseMatched = CASE_HOOKS.filter(function (c) { return !!findBrief(c.match); }).length;
    var h = head("The Memory Book — Full Expansion", "Everything in this group is built from the real systems of The Memory Book by Harry Lorayne and Jerry Lucas — the Link, Substitute Words, the Peg, the phonetic alphabet, Picturing Letters, Names and Faces, Speeches, Weekly Appointments, Absentmindedness, and Reading — applied across BarForge: to correct answers, rules, cases, lists, numbers, terms, mistakes, flashcards, the exam day itself, and the study week. It extends the Memory Book view, the lecture Memory button, the deeper set, and the Learn Fast playbook; it replaces none of them.");
    h += card('<b>The book\'s fundamental rule.</b>' + note("“In Order to Remember Any New Piece of Information, It Must Be Associated to Something You Already Know or Remember in Some Ridiculous Way.” Forming the ridiculous picture forces what the book calls Original Awareness — the conscious attention that makes anything memorable. Every hook in this group is built that way: one vivid, moving, exaggerated picture, never a paragraph to re-read.")
      + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("The book's systems, in full (existing)", "bfGo15('memory15')") + btn("Memory Book deeper set (existing)", "bfGo20('mem20')") + btn("Learn Fast playbook (existing)", "bfGo19('fast19')") + '</div>');
    h += imgCard(IMG_PEG, "The Peg system (ch 12)", "the book's Peg Words 1–10 — tie, Noah, ma, rye, law (the policeman), shoe, cow, ivy, bee, toes. Every numbered list in this app is hung on these ten pictures; learn them once and they serve you for every list you will ever meet.", "Poster of the book's Peg Words 1 to 10: tie, Noah, ma, rye, law, shoe, cow, ivy, bee, toes");
    h += card('<b>Honest counts — computed from the app\'s real data, right now.</b>'
      + '<div style="font-size:14px;line-height:1.7;margin-top:6px;">Chapter-bank multiple-choice questions in the app: <b>' + cov.total + '</b>.<br>Questions with a hand-written memory hook: <b>' + cov.hooked + '</b> — each hook was written for that one question: a Link picture, a Substitute Word, the correct letter pictured, and a picture for why every distractor fails.<br>Questions with NO hook yet: <b>' + (cov.total - cov.hooked) + '</b>. They are an open queue, listed plainly in the MCQ Answer Hooks view. No hook is claimed for a question that does not have one.</div>'
      + bar(cov.hooked, cov.total)
      + '<div style="font-size:14px;line-height:1.7;">Also hand-written in this layer: <b>' + RULE_PICS.length + '</b> rule pictures · <b>' + caseMatched + '</b> case-name hooks matched to real briefs in the collection · <b>' + NUM_HOOKS.length + '</b> phonetic number and date hooks · <b>' + PEG_CHAINS.length + '</b> Peg chains for ordered lists · <b>' + TERMS21.length + '</b> new Latin-term Substitute Words · <b>' + FLASH_HOOKS.length + '</b> flashcard hooks · <b>' + EXAMDAY21.length + '</b> exam-day focus pictures.</div>'
      + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("MCQ Answer Hooks", "bfGo21('hooks21')") + btn("One Picture per Rule", "bfGo21('rules21')") + btn("Case Names → Holdings", "bfGo21('cases21')") + btn("Peg & Link Chains", "bfGo21('lists21')") + btn("Numbers & Dates", "bfGo21('numbers21')") + btn("Latin Terms", "bfGo21('terms21')") + btn("Flashcard Hooks", "bfGo21('cards21')") + btn("Mistake Hooks", "bfGo21('fix21')") + btn("Exam-Day Focus", "bfGo21('examday21')") + btn("Study Week & Deadlines", "bfGo21('week21')") + btn("Reading Retention", "bfGo21('read21')") + '</div>');
    return h;
  }

  /* ==========================================================================
     MCQ ANSWER HOOKS — review mode, recall-before-options drill, browse,
     and the honestly labeled open queue.
     ========================================================================== */
  window.bf21HooksTab = function (t) { S21.tab.hooks = t; window.bfGo21("hooks21"); };
  window.bf21RevReveal = function () { S21.revRevealed = true; window.bfGo21("hooks21"); };
  window.bf21RevMove = function (d) { var n = (S21.revOrder || []).length; if (!n) return; S21.revPos = (S21.revPos + d + n) % n; S21.revRevealed = false; window.bfGo21("hooks21"); };
  window.bf21RevShuffle = function () { var res = resolvedHooks(); S21.revOrder = shuffle(res.map(function (_, i) { return i; })); S21.revPos = 0; S21.revRevealed = false; window.bfGo21("hooks21"); };
  window.bf21SetBrowse = function (v) { S21.browseSubj = v; window.bfGo21("hooks21"); };
  window.bf21DrillNew = function () { var res = resolvedHooks(); if (!res.length) return; var i = Math.floor(Math.random() * res.length); S21.drill = { i: i, phase: "recall", picked: null }; window.bfGo21("hooks21"); };
  window.bf21DrillShowOpts = function () { if (S21.drill) { S21.drill.phase = "opts"; window.bfGo21("hooks21"); } };
  window.bf21DrillPick = function (oi) {
    var d = S21.drill; if (!d || d.phase !== "opts") return; var res = resolvedHooks(); var x = res[d.i]; if (!x) return;
    d.picked = oi; d.phase = "done";
    var st = G("bf21-recall", { n: 0, right: 0 }); st.n++; if (oi === x.q.correct) st.right++; S("bf21-recall", st); markActivity();
    window.bfGo21("hooks21");
  };
  function vHooks() {
    var cov = coverage(); var res = resolvedHooks();
    var h = head("MCQ Answer Hooks — the Correct Answer, Made Unforgettable", "For each hooked question: a Link picture tying the stem's key facts to the correct answer, a Substitute Word for the stem's tricky term, the correct option letter pictured with the book's Alphabet Words (A ape · B bean · C sea · D dean · E eel · F half), and one picture for why each distractor fails. " + cov.hooked + " hooks are hand-written; the other " + (cov.total - cov.hooked) + " chapter-bank questions have no hook yet — see the Open Queue tab. Nothing here is template-generated.");
    h += tabs("hooks", [["review", "Hook review — recall from the hook"], ["drill", "Recall BEFORE the options (drill)"], ["browse", "Browse all hooks"], ["queue", "Open queue — no hook yet"]], "bf21HooksTab");
    if (S21.tab.hooks === "review") {
      if (!S21.revOrder || S21.revOrder.length !== res.length) { S21.revOrder = res.map(function (_, i) { return i; }); S21.revPos = 0; }
      var x = res[S21.revOrder[S21.revPos]];
      if (x) {
        h += card('<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;"><b>Hook ' + (S21.revPos + 1) + ' of ' + res.length + '</b><span class="bf21-chip">' + esc(x.q.sname) + ' · ' + esc(x.q.chTitle) + '</span></div>'
          + '<div style="font-size:14px;line-height:1.6;margin-top:6px;opacity:.85;">Read the hook. Say the correct answer — and its letter — out loud BEFORE you reveal it. The recall is the exercise; the hook is only the handle.</div>'
          + hookBlock(x, S21.revRevealed)
          + (S21.revRevealed ? '<div style="font-size:13.5px;line-height:1.6;margin-top:8px;opacity:.85;">The question itself: ' + esc(x.q.stem) + '</div>' : '<div style="margin-top:8px;">' + btn("Reveal the answer", "bf21RevReveal()") + '</div>')
          + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("← Previous hook", "bf21RevMove(-1)") + btn("Next hook →", "bf21RevMove(1)") + btn("Shuffle the hooks", "bf21RevShuffle()") + '</div>');
      }
    }
    if (S21.tab.hooks === "drill") {
      var st = G("bf21-recall", { n: 0, right: 0 });
      h += card('<b>Recall before options.</b>' + note("The book's drill discipline: the answer must exist in your mind BEFORE the options appear — otherwise you are only recognizing, not recalling. Read the stem, write (or say) the answer in your own words, and only then show the options and pick. Your drill record so far: <b>" + st.right + " of " + st.n + "</b> recalled correctly.")
        + '<div style="margin-top:8px;">' + btn("New drill question", "bf21DrillNew()") + '</div>');
      var d = S21.drill;
      if (d && res[d.i]) {
        var dx = res[d.i];
        h += card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.75;">' + esc(dx.q.sname) + ' · ' + esc(dx.q.chTitle) + '</div><div style="font-size:15.5px;line-height:1.65;margin-top:6px;">' + esc(dx.q.stem) + '</div>');
        if (d.phase === "recall") {
          h += card('<b>Step 1 — recall, do not look.</b><textarea id="bf21-drill-ta" class="bf21-ta" rows="3" placeholder="State the correct answer in your own words — the rule and the result — before you touch the options."></textarea><div style="margin-top:8px;">' + btn("I have recalled it — show the options", "bf21DrillShowOpts()") + '</div>');
        } else {
          h += '<div>' + dx.q.options.map(function (o, oi) {
            var cls = "bf21-opt"; if (d.phase === "done") { if (oi === dx.q.correct) cls += " right"; else if (oi === d.picked) cls += " wrong"; } else if (oi === d.picked) cls += " sel";
            return '<button class="' + cls + '" onclick="bf21DrillPick(' + oi + ')"><b>' + LETTER_WORDS[oi][0] + '.</b> ' + esc(o) + '</button>';
          }).join("") + '</div>';
          if (d.phase === "done") {
            h += (d.picked === dx.q.correct ? '<div class="bf21-chip good">Recalled correctly</div>' : '<div class="bf21-chip bad">Not this time — the hook below is the fix; run it in Hook Review</div>')
              + hookBlock(dx, true)
              + '<div style="font-size:13.5px;line-height:1.6;margin-top:8px;"><b>Full explanation:</b> ' + esc(dx.q.expl) + '</div>'
              + '<div style="margin-top:8px;">' + btn("Next drill question", "bf21DrillNew()") + '</div>';
          }
        }
      }
    }
    if (S21.tab.hooks === "browse") {
      var opts = ['<option value="all"' + (S21.browseSubj === "all" ? " selected" : "") + '>All subjects (' + res.length + ' hooks)</option>'].concat(SUBJ_IDS.map(function (id) { var n = res.filter(function (x) { return x.q.sid === id; }).length; return '<option value="' + id + '"' + (S21.browseSubj === id ? " selected" : "") + '>' + esc(subjName(id)) + ' (' + n + ' hooks)</option>'; })).join("");
      h += card('<b>Every hand-written hook.</b> <select class="bf21-sel" onchange="bf21SetBrowse(this.value)">' + opts + '</select>');
      res.filter(function (x) { return S21.browseSubj === "all" || x.q.sid === S21.browseSubj; }).forEach(function (x) {
        h += card('<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.75;">' + esc(x.q.sname) + ' · ' + esc(x.q.chTitle) + '</div><div style="font-size:14.5px;line-height:1.6;margin-top:5px;">' + esc(x.q.stem) + '</div>' + hookBlock(x, true));
      });
    }
    if (S21.tab.hooks === "queue") {
      h += card('<b>The open queue, stated plainly.</b>' + note("These questions have NO memory hook yet. A hook is hand-written work — a real picture for that question's own facts — so it is never faked with a template. Until a question's hook is written, use the book's systems live: form the ridiculous picture yourself at the moment you review the explanation (that act of forming it is Original Awareness, and it is most of the benefit)."));
      SUBJ_IDS.forEach(function (id) { var p = cov.per[id]; h += card('<b>' + esc(subjName(id)) + '</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + p.total + ' chapter-bank questions · <b>' + p.hooked + '</b> with a hand-written hook · <b>' + (p.total - p.hooked) + '</b> with no hook yet.</div>' + bar(p.hooked, p.total)); });
    }
    return h;
  }

  /* ==========================================================================
     ONE PICTURE PER RULE
     ========================================================================== */
  function vRules() {
    var h = head("One Picture per Rule — the Link Applied to Rules", "The Memory Book's standard, the same one the deeper set states: ONE vivid, moving, exaggerated picture per rule — never a paragraph. If you cannot picture a rule, it is not a memory aid yet; it is a sentence. " + RULE_PICS.length + " core rules carry a hand-written picture here; the lecture Memory panel builds a picture for every lecture's own doctrines, and any rule not yet pictured anywhere is part of the open queue — it is not claimed below.");
    h += '<div class="bf21-grid">' + RULE_PICS.map(function (r) { return card('<div style="font-size:14.5px;line-height:1.6;"><b>The rule.</b> ' + esc(r.rule) + '</div><div class="bf21-hook"><b>Picture this:</b> ' + esc(r.pic) + '</div>'); }).join("") + '</div>';
    h += card('<b>Build the next one yourself.</b>' + note("Pick any rule from Resources. Ask: what does this rule DO, in a picture? Make the picture ridiculous, huge, and moving — then hang it on the rule's name with a Substitute Word if the name is abstract. That is the whole method; the book is explicit that the picture you invent yourself usually works best.") + '<div style="margin-top:8px;">' + btn("The book's systems, in full (existing)", "bfGo15('memory15')") + '</div>');
    return h;
  }

  /* ==========================================================================
     CASE NAMES → HOLDINGS
     ========================================================================== */
  function vCases() {
    var matched = CASE_HOOKS.map(function (c) { return { c: c, b: findBrief(c.match) }; }).filter(function (x) { return !!x.b; });
    var h = head("Case Names → Holdings — Names and Faces, Then the Link", "The book's Names and Faces system (ch 9): make a Substitute Word for the name, seize the face's OUTSTANDING FEATURE, and associate the two. For a case: the party name gets its Substitute Word, the outstanding feature is the one fact you cannot forget, and a Link carries the facts into the holding. " + matched.length + " of " + CASE_HOOKS.length + " hand-written case hooks matched a brief in the app's collection (matched live, just now); any hook whose case is not in the collection is not shown.");
    matched.forEach(function (x) {
      h += card('<div style="font-size:17px;font-weight:800;">' + esc(x.b.name) + (x.b.cite ? ' <span style="font-size:13px;font-weight:600;opacity:.7;">' + esc(x.b.cite) + '</span>' : '') + '</div>'
        + '<div style="font-size:14px;line-height:1.65;margin-top:6px;"><b>Name (Substitute Word).</b> ' + esc(x.c.nameSub) + '</div>'
        + '<div style="font-size:14px;line-height:1.65;margin-top:4px;"><b>Outstanding feature (the face).</b> ' + esc(x.c.face) + '</div>'
        + '<div class="bf21-hook"><b>The Link (facts → holding).</b> ' + esc(x.c.link) + '</div>'
        + '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Holding.</b> ' + esc(x.c.holding) + '</div>'
        + (x.b.rule ? '<div style="font-size:13.5px;line-height:1.6;margin-top:4px;opacity:.85;"><b>The brief\'s rule statement:</b> ' + esc(x.b.rule) + '</div>' : ''));
    });
    return h;
  }

  /* ==========================================================================
     PEG & LINK CHAINS + SPEECHES STRUCTURES
     ========================================================================== */
  window.bf21ListsTab = function (t) { S21.tab.lists = t; window.bfGo21("lists21"); };
  function vLists() {
    var h = head("Peg & Link Chains — Lists, Sequences, and the Shape of an Answer", "Ordered things are remembered two ways in the book: hang each item on a Peg Word (the Peg, ch 12 — recall by number, in or out of order), or Link item to item in a chain (the Link, ch 4 — recall in sequence). Essay and performance-task structure is the Speeches system (ch 7): never word for word — one key word per thought, the key words Linked.");
    h += tabs("lists", [["peg", "Peg chains for lists"], ["link", "Link chains & pictures"], ["speech", "Speeches — essay & PT structure"]], "bf21ListsTab");
    if (S21.tab.lists === "peg") {
      h += imgCard(IMG_PEG, "The Peg system (ch 12)", "the book's Peg Words 1–10 — tie, Noah, ma, rye, law (the policeman), shoe, cow, ivy, bee, toes. Every chain below hangs on these exact pictures.", "Poster of the book's Peg Words 1 to 10");
      PEG_CHAINS.forEach(function (p) {
        h += card('<b>' + esc(p.list) + '</b><div class="bf21-flow">' + p.steps.map(function (s, i) { return (i ? '<div class="arr">↓</div>' : '') + '<div class="step"><b>' + esc(s[0]) + '</b> — ' + esc(s[1]) + '</div>'; }).join("") + '</div>');
      });
      h += card('<b>Drill them the book\'s way.</b>' + note("Do not re-read the chain. Cover it, name peg 4, and say what hangs there; then run the list forward and backward. A missed item means that one picture needs to be more ridiculous — strengthen that link only.") + '<div style="margin-top:8px;">' + btn("Daily Peg drill (existing, deeper set)", "bfGo20('mem20')") + '</div>');
    }
    if (S21.tab.lists === "link") {
      h += imgCard(IMG_NEG, "The Link system (ch 4)", "the negligence chain, pictured: a shield (duty) cracks (breach), the crack topples dominoes (causation), and the last domino falls into a cash register (damages). This picture also appears in the Memory panel of the Torts negligence lectures.", "The negligence Link chain: duty shield, cracked shield for breach, dominoes for causation, cash register for damages");
      h += imgCard(IMG_ERIE, "The Link system (ch 4)", "the Erie picture: a federal judge in a diversity case puts down his own book and reaches for the giant STATE LAW book. This picture also appears in the Memory panel of the Civil Procedure Erie lectures.", "The Erie Link picture: a federal judge reaching for a giant book labeled State Law");
      LINK_CHAINS21.forEach(function (c) { h += card('<b>' + esc(c.title) + '</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">' + esc(c.body) + '</div>'); });
      h += card('<b>More Link chains (existing).</b>' + note("The deeper set carries four more hand-written chains — the civil case from filing to judgment, arrest to trial, the contract dispute, and the hearsay analysis as a story.") + '<div style="margin-top:8px;">' + btn("Open the deeper set's Link chains", "bfGo20('mem20')") + '</div>');
    }
    if (S21.tab.lists === "speech") {
      SPEECH_STRUCTS.forEach(function (s) { h += card('<b>' + esc(s.title) + '</b><div style="font-size:14px;line-height:1.7;margin-top:4px;">' + esc(s.body) + '</div>'); });
      h += card('<b>Why key words, not scripts.</b>' + note("The Speeches chapter is blunt: memorizing word for word makes the delivery sound memorized and gambles everything on one forgotten word. Key words Linked in sequence carry the whole structure while leaving you free to speak — exactly what an essay or a performance task needs under time pressure."));
    }
    return h;
  }

  /* ==========================================================================
     NUMBERS & DATES
     ========================================================================== */
  function vNumbers() {
    var h = head("Numbers & Dates — the Phonetic Alphabet at Work", "The book's phonetic alphabet (ch 11) never changes: 1 = t/d · 2 = n · 3 = m · 4 = r · 5 = l · 6 = j/sh/ch/soft g · 7 = k/hard c/hard g · 8 = f/v/ph · 9 = p/b · 0 = z/s/soft c. Turn the digits into a word by their sounds, picture the word, and Link it to what the number names. Decision years use the Historical Dates method (ch 16): the century is known, so hook the last two digits.");
    h += card('<b>Statute sections, amounts, and the passing line</b><div class="bf21-grid">' + NUM_HOOKS.filter(function (n) { return n.group === "sections"; }).map(function (n) { return '<div class="bf21-card" style="margin:0;"><b>' + esc(n.item) + '</b><div style="font-size:13px;opacity:.8;margin-top:3px;">' + esc(n.decode) + '</div><div style="font-size:14px;line-height:1.6;margin-top:5px;">' + esc(n.pic) + '</div></div>'; }).join("") + '</div>');
    h += card('<b>Decision years — Historical Dates (ch 16)</b><div class="bf21-grid">' + NUM_HOOKS.filter(function (n) { return n.group === "years"; }).map(function (n) { return '<div class="bf21-card" style="margin:0;"><b>' + esc(n.item) + '</b><div style="font-size:13px;opacity:.8;margin-top:3px;">' + esc(n.decode) + '</div><div style="font-size:14px;line-height:1.6;margin-top:5px;">' + esc(n.pic) + '</div></div>'; }).join("") + '</div>');
    h += card('<b>The alphabet itself, with the book\'s memory aids (existing, in full).</b>' + note("The Memory Book view carries the complete phonetic table and the Peg Words 1–100, exactly as the book teaches them.") + '<div style="margin-top:8px;">' + btn("Open the Memory Book view", "bfGo15('memory15')") + '</div>');
    return h;
  }

  /* ==========================================================================
     LATIN & ODD TERMS
     ========================================================================== */
  function vTerms() {
    var h = head("Latin & Odd Terms — Substitute Words (Vocabulary, ch 8)", "The book's method for any word you cannot picture: substitute a sound-alike you CAN picture, and let the picture carry the meaning. These " + TERMS21.length + " terms are new in this layer; the earlier layers' Substitute Words (res ipsa loquitur, stare decisis, mens rea, and the lecture-term dictionary) are linked, not repeated.");
    h += imgCard(IMG_LATIN, "Substitute Words (ch 5)", "four Latin terms as pictures: stare decisis is a STAIR decision (judges standing on the stairs of earlier decisions), res judicata a race already judged, mens rea a guilty RAY shining from the mind, actus reus the ACT itself, racing. This poster also appears in the Memory panel of the Criminal Law lectures.", "Substitute Words poster: stare decisis, res judicata, mens rea, actus reus pictured");
    h += '<div class="bf21-grid">' + TERMS21.map(function (t) { return '<div class="bf21-card" style="margin:0;"><b>' + esc(t.term) + '</b><div style="font-size:13.5px;line-height:1.55;margin-top:3px;">' + esc(t.means) + '</div><div class="bf21-hook"><b>Picture:</b> ' + esc(t.sub) + '</div></div>'; }).join("") + '</div>';
    h += card('<b>The earlier Substitute Word sets (existing).</b><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Lecture-term dictionary (Memory Book view)", "bfGo15('memory15')") + btn("Deeper set — 10 more terms", "bfGo20('mem20')") + '</div>');
    return h;
  }

  /* ==========================================================================
     FLASHCARD HOOKS
     ========================================================================== */
  window.bf21CardFlip = function () { S21.cardFlip = !S21.cardFlip; window.bfGo21("cards21"); };
  window.bf21CardMove = function (d) { var n = FLASH_HOOKS.length; S21.cardIdx = (S21.cardIdx + d + n) % n; S21.cardFlip = false; window.bfGo21("cards21"); };
  window.bf21DownloadCards = function () {
    var body = FLASH_HOOKS.map(function (c, i) { return '<div class="card"><div class="side">FRONT · CARD ' + (i + 1) + '</div><div class="q">' + esc(c.front) + '</div></div><div class="card"><div class="side">BACK · CARD ' + (i + 1) + '</div><div class="q">' + esc(c.back) + '</div><div class="hook">Memory hook: ' + esc(c.hook) + '</div></div>'; }).join("");
    dlFile("barforge-memory-hook-cards.html", '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge — Memory Hook Cards</title><style>body{font-family:Georgia,serif;color:#111;} .card{width:5in;height:3in;border:1.5px dashed #555;padding:14px;box-sizing:border-box;page-break-inside:avoid;margin:0 auto 10px;} .side{font-size:10px;letter-spacing:1px;} .q{font-size:15px;line-height:1.5;margin-top:8px;} .hook{font-size:13px;line-height:1.5;margin-top:8px;font-style:italic;}</style></head><body><h1 style="text-align:center;">Memory Hook Cards — The Memory Book systems</h1><p style="text-align:center;">Print double-sided (flip on long edge), cut on the dashed lines, laminate. Fronts first, then their backs in the same order.</p>' + body + '</body></html>', "text/html;charset=utf-8");
    toast("Hook cards downloaded — print, cut on the dashes, laminate.");
  };
  function vCards() {
    var c = FLASH_HOOKS[S21.cardIdx];
    var h = head("Flashcard Hooks — a Hook on the Back of Every Card", "These cards extend the memory-tactic flashcards: the front asks, the back answers AND hands you the book-built picture that makes the answer stick. " + FLASH_HOOKS.length + " doctrine cards carry hand-written hooks here; the lecture tactic decks live in the Memory Book view, unchanged.");
    h += '<button class="bf21-flip" onclick="bf21CardFlip()"><div style="font-size:11px;font-weight:700;letter-spacing:.5px;opacity:.7;">MEMORY HOOK CARD ' + (S21.cardIdx + 1) + ' OF ' + FLASH_HOOKS.length + (S21.cardFlip ? ' · BACK — RULE + HOOK' : ' · FRONT — TAP TO FLIP') + '</div><div style="margin-top:10px;">' + (S21.cardFlip ? '<b>Rule.</b> ' + esc(c.back) + '<div class="bf21-hook"><b>The hook.</b> ' + esc(c.hook) + '</div>' : esc(c.front)) + '</div></button>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">' + btn("← Previous", "bf21CardMove(-1)") + btn("Next →", "bf21CardMove(1)") + btn("Download these cards — print & laminate", "bf21DownloadCards()") + btn("The lecture tactic decks (existing)", "bfGo15('memory15')") + '</div>';
    return h;
  }

  /* ==========================================================================
     MISTAKE HOOKS — extends the Mistakes Outline (same missed store).
     ========================================================================== */
  window.bf21SaveMyHook = function (i) {
    var list = G("barforge-missed-v1", []); var e = list[i]; if (!e) return;
    var ta = document.getElementById("bf21-mh-" + i); if (!ta) return;
    var mine = G("bf21-myhooks", {}); mine[e.uid || ("m" + i)] = ta.value; S("bf21-myhooks", mine); markActivity();
    toast("Your hook is saved with this mistake — it will be here when the mistake comes back for review.");
    window.bfGo21("fix21");
  };
  function vFix() {
    var list = G("barforge-missed-v1", []);
    var mine = G("bf21-myhooks", {});
    var withHook = list.filter(function (e) { return e.qid && HOOKMAP[e.qid]; }).length;
    var h = head("Mistake Hooks — Make the Fix Stick", "This view extends the Mistakes Outline in place: it reads the same mistakes the Outline is built from, and adds the Memory Book step the Outline leaves to you — a hook for every corrected mistake, so the fix is remembered, not just understood. Of your " + list.length + " recorded mistake(s), " + withHook + " match a question that already has a hand-written hook. For the rest, the book's three-step builder walks you through writing your own — the book is explicit that a picture you invent yourself usually works best of all.");
    h += card('<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btn("Open the Mistakes Outline (existing)", "bfGo15('mistakes15')") + btn("MCQ Answer Hooks", "bfGo21('hooks21')") + '</div>');
    if (!list.length) { h += card(note("No mistakes recorded yet. Miss a question in any test and it will appear here with its hook — or with the builder for writing one.")); return h; }
    list.slice(0, 25).forEach(function (e, i) {
      var hk = e.qid ? HOOKMAP[e.qid] : null;
      var head2 = '<div style="font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.75;">' + esc(e.sname || "") + (e.chTitle ? ' · ' + esc(e.chTitle) : '') + '</div><div style="font-size:14.5px;line-height:1.6;margin-top:5px;">' + esc(e.stem || "") + '</div>';
      if (hk) {
        var q = questionByKey(e.qid);
        h += card(head2 + '<div class="bf21-chip good" style="margin-top:8px;">A hand-written hook exists for this exact question</div>' + (q ? hookBlock({ h: hk, q: q }, true) : ""));
      } else {
        var saved = mine[e.uid || ("m" + i)] || "";
        h += card(head2
          + '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>The trap, in plain words.</b> ' + esc(e.rule || e.explanation || "") + '</div>'
          + '<div style="font-size:14px;line-height:1.65;margin-top:6px;"><b>Build the fix in three steps (the book\'s way).</b> 1 — Name the trap with a Substitute Word: what sound-alike picture captures the WRONG rule you used? 2 — Picture the CORRECT rule as a character doing the opposite, hugely and in motion. 3 — Link the fact in the stem that fooled you directly to that character, so the fact itself now calls up the fix.</div>'
          + '<textarea id="bf21-mh-' + i + '" class="bf21-ta" rows="3" placeholder="Write your hook here — one ridiculous picture, in your own words.">' + esc(saved) + '</textarea>'
          + '<div style="margin-top:6px;">' + btn(saved ? "Update my hook" : "Save my hook", "bf21SaveMyHook(" + i + ")") + (saved ? ' <span class="bf21-chip good">Your hook is saved with this mistake</span>' : '') + '</div>');
      }
    });
    if (list.length > 25) h += card(note("Showing your 25 most recent mistakes; the Mistakes Outline itself holds the full list."));
    return h;
  }

  /* ==========================================================================
     EXAM-DAY FOCUS
     ========================================================================== */
  window.bf21CheckToggle = function (k, i, view) { var st = G(k, {}); st[i] = !st[i]; S(k, st); markActivity(); window.bfGo21(view); };
  function checkList21(storeKey, items, view) { var st = G(storeKey, {}); return items.map(function (it, i) { var done = !!st[i]; return '<button class="bf21-check' + (done ? " done" : "") + '" onclick="bf21CheckToggle(\'' + storeKey + '\',' + i + ',\'' + view + '\')"><span class="box">' + (done ? "✓" : "") + '</span><span class="txt">' + it + '</span></button>'; }).join(""); }
  function vExamday() {
    var h = head("Exam-Day Focus — the Absentmindedness Cure, Applied to the Exam", "The book's Absentmindedness chapter (ch 10) is precise: you are absentminded when your mind is ABSENT at the moment of the action — no observation, no Original Awareness, nothing to remember. The cure is not “trying harder to remember.” It is making the ridiculous association AT the moment of the action. Each exam-procedure moment below carries its picture, built in advance; on the day, you do not invent — you recognize. Tap a moment once you have pictured it clearly.");
    h += card('<b>The eight moments that decide an exam day.</b><div style="margin-top:8px;">' + checkList21("bf21-examday-checks", EXAMDAY21.map(function (m) { return '<b>' + esc(m.moment) + '.</b> ' + esc(m.picture); }), "examday21") + '</div>');
    h += card('<b>And the plan itself is a Peg list.</b>' + note("Hang the day's order on the Peg Words before you go in: 1 TIE — arrive and check in; 2 NOAH — instructions read; 3 MA — first section at YOUR pace, candle at half; 4 RYE — break routine (water, breath, no case talk); 5 LAW — second section, bookmarks swept; 6 SHOE — final ten minutes, no blanks. Six pictures, in order, that no amount of nerves can scramble.") + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Exam Day HQ (existing)", "bfGo7('examday7')") + btn("Final 30 Days (existing)", "bfGo19('final19')") + '</div>');
    return h;
  }

  /* ==========================================================================
     STUDY WEEK & DEADLINES — Weekly Appointments (ch 15)
     ========================================================================== */
  window.bf21WeekAdd = function () {
    var daySel = document.getElementById("bf21-wk-day"), hrSel = document.getElementById("bf21-wk-hour"), taskEl = document.getElementById("bf21-wk-task"), pegEl = document.getElementById("bf21-wk-peg");
    if (!daySel || !hrSel || !taskEl) return;
    var dayName = daySel.options[daySel.selectedIndex].text, dayDigit = Number(daySel.value), hr = Number(hrSel.value);
    var code = null, peg = "";
    if (hr >= 1 && hr <= 10) { code = dayDigit * 10 + (hr === 10 ? 0 : hr); peg = pegWord(code) || ""; }
    if (pegEl && pegEl.value.trim()) peg = pegEl.value.trim();
    if (!taskEl.value.trim()) { toast("Write the study task first — the peg needs something to carry."); return; }
    if (!peg) { toast("Give this slot a Peg Word picture (the book's pattern for 11:00 and 12:00 is explained below) — an unpegged plan is a forgotten plan."); return; }
    var list = G("bf21-week", []); list.push({ day: dayName, hr: hr, task: taskEl.value.trim(), peg: peg, code: code }); S("bf21-week", list); markActivity();
    toast("Pegged: " + dayName + " " + hr + ":00 = " + peg + ". Picture the task happening TO the " + peg + ".");
    window.bfGo21("week21");
  };
  window.bf21WeekDel = function (i) { var list = G("bf21-week", []); list.splice(i, 1); S("bf21-week", list); window.bfGo21("week21"); };
  window.bf21WeekPreview = function () {
    var daySel = document.getElementById("bf21-wk-day"), hrSel = document.getElementById("bf21-wk-hour"), out = document.getElementById("bf21-wk-preview");
    if (!daySel || !hrSel || !out) return;
    var dayDigit = Number(daySel.value), hr = Number(hrSel.value), dayName = daySel.options[daySel.selectedIndex].text;
    if (hr >= 1 && hr <= 10) { var code = dayDigit * 10 + (hr === 10 ? 0 : hr); out.innerHTML = "<b>" + esc(dayName) + " at " + hr + ":00</b> is the two-digit number <b>" + code + "</b> — its Peg Word is <b>" + esc(pegWord(code) || "") + "</b>. Picture your task happening to the " + esc(pegWord(code) || "") + ", ridiculously."; }
    else { out.innerHTML = "For 11:00 and 12:00 the book extends the pattern with a word containing the day sound followed by the hour's sounds — its own example: <b>mitten</b> is Wednesday at 12:00 (m = Wednesday's 3, then t–n = 12). Type your word in the Peg Word box: for " + esc(dayName) + " at " + hr + ":00 it must start with the day sound and carry " + (hr === 11 ? "t–t (11)" : "t–n (12)") + "."; }
  };
  function vWeek() {
    var days = [["1", "Monday"], ["2", "Tuesday"], ["3", "Wednesday"], ["4", "Thursday"], ["5", "Friday"], ["6", "Saturday"], ["7", "Sunday"]];
    var hrs = ""; for (var i = 1; i <= 12; i++) hrs += '<option value="' + i + '">' + i + ':00</option>';
    var list = G("bf21-week", []);
    var exam = new Date(2028, 6, 25); var daysLeft = Math.max(0, Math.ceil((exam - new Date()) / 86400000));
    var h = head("Study Week & Deadlines — the Weekly Appointments System (ch 15)", "The book makes a day and time picturable: Monday is day 1, Tuesday day 2, through Sunday day 7. Day digit + hour digit form a two-digit number, and the number already has a Peg Word — Thursday at 7:00 is 47, and 47 is ROCK. (10:00 uses the s sound: Monday at 10:00 is 10, TOES.) Link your study task to that Peg Word and the week's plan becomes a row of pictures, not a list you can forget.");
    h += card('<b>The deadline that matters.</b><div style="font-size:14px;line-height:1.65;margin-top:4px;">Day 1 of the July 2028 exam (July 25, 2028, per the header) is <b>' + daysLeft + ' days</b> away. Peg the countdown itself: picture the calendar as a staircase of Peg Words, one per week, descending to a courtroom door — each week you stand on the next peg down.</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("Final 30 Days plan (existing)", "bfGo19('final19')") + btn("Planner (existing)", "bfGo20('plan20')") + '</div>');
    h += card('<b>Peg a study slot.</b><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px;"><select class="bf21-sel" id="bf21-wk-day" onchange="bf21WeekPreview()">' + days.map(function (d) { return '<option value="' + d[0] + '">' + d[1] + '</option>'; }).join("") + '</select><select class="bf21-sel" id="bf21-wk-hour" onchange="bf21WeekPreview()">' + hrs + '</select><input class="bf21-inp" id="bf21-wk-task" placeholder="The task — e.g., Evidence hearsay drills" size="30"><input class="bf21-inp" id="bf21-wk-peg" placeholder="Peg Word (only needed for 11:00 / 12:00)" size="24"></div>'
      + '<div id="bf21-wk-preview" style="font-size:14px;line-height:1.6;margin-top:8px;">Pick a day and hour — the Peg Word appears here.</div>'
      + '<div style="margin-top:8px;">' + btn("Peg this slot into my week", "bf21WeekAdd()") + '</div>');
    if (list.length) {
      h += card('<b>Your pegged week.</b>' + list.map(function (e, i) { return '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid var(--border-color,#d6d0c2);"><div style="font-size:14px;line-height:1.55;"><b>' + esc(e.day) + ' ' + e.hr + ':00</b> — ' + esc(e.task) + ' <span class="bf21-chip">peg: ' + esc(e.peg) + (e.code ? ' · ' + e.code : '') + '</span></div>' + btn("Remove", "bf21WeekDel(" + i + ")") + '</div>'; }).join("") + note("To recall the week: walk the days in order and ask each day's Peg Word what is hanging on it. A slot you cannot recall is a picture to strengthen, not a plan to rewrite."));
    } else {
      h += card(note("No pegged slots yet. Peg your three most important study appointments of the week — the book's point is that a pegged plan survives a busy mind; an unpegged one does not."));
    }
    return h;
  }

  /* ==========================================================================
     READING RETENTION (Reading, ch 24)
     ========================================================================== */
  function vRead() {
    var h = head("Reading Retention — Read Once, and Remember as You Read (ch 24)", "The Reading chapter's verdict: so-called speed-reading is mostly forgetting faster. Slow reading is usually a MEMORY problem — regression, the eyes crawling back because the beginning was never grasped. The book's one way to read better: read at your normal rate and REMEMBER AS YOU READ, so the material is read once and known. Legal reading is sequential, so the tool is the Link, opened by a heading picture.");
    h += card('<b>The protocol, applied to every lecture and every Resources page.</b>'
      + '<div style="font-size:14px;line-height:1.7;margin-top:6px;">1 — <b>Heading picture first.</b> Before the first paragraph, give the topic a Substitute Word picture (diversity = the scuba diver in the city street). Every fact that follows hangs on that heading.<br>2 — <b>Link as you go.</b> Each new rule, element, or exception is associated — ridiculously — to the last one. Do not turn the page on an unlinked paragraph.<br>3 — <b>Names and concepts get Substitute Words on sight.</b> The moment a term will not picture itself, substitute a sound-alike that will.<br>4 — <b>Numbers become phonetic words immediately.</b> A section number, an amount, a year — convert and picture it in the same breath (the book\'s own reading example turns 1,162 into a “taut chain” and a $402-million loan into a giant raisin: 4–0–2).<br>5 — <b>Close the page and run the chain.</b> Forward once, backward once. A link that will not come is strengthened on the spot — that is the review, and it happens while the page is still open.</div>');
    h += card('<b>Worked example — one paragraph of § 1332, read the book\'s way.</b>'
      + '<div style="font-size:14px;line-height:1.7;margin-top:6px;"><b>Heading:</b> a scuba DIVER swimming down a CITY street (diversity of citizenship). <b>Link 1:</b> the diver checks both curbs — every citizen on the left curb wears a different color from every citizen on the right (complete diversity). <b>Link 2:</b> the diver reaches a turnstile that turns only for MORE than $75,000, and it spits one penny back at exactly $75,000 (the amount must EXCEED). <b>Link 3:</b> a clock on the turnstile is stopped at the moment the complaint is FILED (citizenship is measured at filing). Three sentences of doctrine, three pictures, one chain — close the book and run it.</div>');
    h += card('<b>Where to practice it.</b>' + note("Open any lecture, read its Resources with the protocol, then test the chain with that lecture's Memory panel and tactic cards — the panel's takeaways are already the lecture's key thoughts, ready to be Linked.") + '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' + btn("The Memory Book view (existing)", "bfGo15('memory15')") + btn("Reading the rules — One Picture per Rule", "bfGo21('rules21')") + '</div>');
    return h;
  }

  /* ==========================================================================
     INJECTION — the four memory pictures inside the lecture Memory panel
     (the panel the Memory button opens), added after that panel, in the
     same additive style as every other layer. Nothing is replaced.
     ========================================================================== */
  function inject21() {
    var m = main(); if (!m) return;
    try {
      var view = null; try { view = STATE.deskView; } catch (e) {}
      if (view !== "subject") return;
      if (STATE.workspaceTab !== "lectures") return;
      var panel = document.getElementById("bf15-mem-panel");
      if (!panel || document.getElementById("bf21-mem-img")) return;
      var subj = null, ch = null;
      try { subj = getCurrentSubject(); ch = getCurrentChapter(); } catch (e) {}
      if (!subj || !ch) {
        try {
          var sd = subjData(); subj = sd.filter(function (x) { return x.id === STATE.currentSubjectId; })[0] || sd[0];
          if (subj) { var idx = Math.min(Math.max(0, STATE.currentChapterIndex || 0), (subj.chapters || []).length - 1); ch = (subj.chapters || [])[idx]; }
        } catch (e) {}
      }
      if (!subj || !ch) return;
      var title = String(ch.title || ""), pick = null;
      if (subj.id === "torts" && /negligence/i.test(title)) pick = { src: IMG_NEG, sys: "The Link system (ch 4) — the negligence chain, pictured", txt: "A shield (duty) cracks (breach); the crack topples dominoes (causation); the last domino falls into a cash register (damages). See the chain once, clearly, before you drill this lecture.", alt: "The negligence Link chain: duty shield, cracked shield for breach, dominoes for causation, cash register for damages", go: "bfGo21('lists21')" };
      else if (subj.id === "civpro" && /erie/i.test(title)) pick = { src: IMG_ERIE, sys: "The Link system (ch 4) — the Erie picture", txt: "The federal judge in a diversity case puts down his own book and reaches for the giant STATE LAW book. That single reach is the whole doctrine.", alt: "The Erie Link picture: a federal judge reaching for a giant book labeled State Law", go: "bfGo21('lists21')" };
      else if (subj.id === "crim") pick = { src: IMG_LATIN, sys: "Substitute Words (ch 5) — the criminal-law Latin, pictured", txt: "Stare decisis is a STAIR decision; res judicata a race already judged; mens rea a guilty RAY from the mind; actus reus the ACT itself, racing. Picture the sound-alike and the Latin follows.", alt: "Substitute Words poster: stare decisis, res judicata, mens rea, actus reus pictured", go: "bfGo21('terms21')" };
      if (!pick) return;
      var div = document.createElement("div");
      div.id = "bf21-mem-img"; div.className = "bf21-card";
      div.innerHTML = '<img src="' + pick.src + '" alt="' + esc(pick.alt) + '" style="width:100%;height:auto;border-radius:10px;display:block;">'
        + '<div style="font-size:13.5px;line-height:1.6;margin-top:10px;"><b>' + esc(pick.sys) + '.</b> ' + esc(pick.txt) + '</div>'
        + '<div style="margin-top:8px;"><button class="bf21-btn" onclick="' + pick.go + '">Open the full Memory Book expansion</button></div>';
      panel.parentNode.insertBefore(div, panel.nextSibling);
    } catch (e) {}
  }

  /* ================= router ================= */
  var BF21_VIEWS = { hub21: 1, hooks21: 1, rules21: 1, cases21: 1, lists21: 1, numbers21: 1, terms21: 1, cards21: 1, fix21: 1, examday21: 1, week21: 1, read21: 1 };
  window.BF21_VIEWS = BF21_VIEWS;
  function render21(view) {
    if (view === "hub21") return vHub();
    if (view === "hooks21") return vHooks();
    if (view === "rules21") return vRules();
    if (view === "cases21") return vCases();
    if (view === "lists21") return vLists();
    if (view === "numbers21") return vNumbers();
    if (view === "terms21") return vTerms();
    if (view === "cards21") return vCards();
    if (view === "fix21") return vFix();
    if (view === "examday21") return vExamday();
    if (view === "week21") return vWeek();
    if (view === "read21") return vRead();
    return "";
  }
  window.bfGo21 = function (view) {
    S21.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };
  var __b21OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __b21OrigRenderAll();
    try {
      if (BF21_VIEWS[S21.view] && STATE.deskView === S21.view) { var m = main(); if (m) m.innerHTML = render21(S21.view); }
      else if (!BF21_VIEWS[STATE.deskView]) { S21.view = null; }
      Object.keys(BF21_VIEWS).forEach(function (v) { var el = document.getElementById("desk21-" + v); if (el) el.classList.toggle("active", STATE.deskView === v); });
      inject21();
    } catch (e) {}
  };
})();
