// ============================================================
// BARFORGE — NOTES · MEMORY · OUTLINES LAYER (features15.js)
// Giorgi's handwritten-notes build, purely additive (bfGo15 views):
//  1. Sticky notes on any page (lecture, resource, brief, test, any
//     view): draggable, colored, editable, deletable, with a doodle
//     pad. Saved in this browser (localStorage), shown on the page
//     they were pinned to — the same anchoring the highlighter uses.
//  2. Sticky-Note Notebook: one action turns every sticky note into
//     a notebook in a handwriting font, doodles included, grouped by
//     the page each note was pinned to. Downloadable as a file.
//  3. Mistakes Outline: built FROM the student's own mistakes (the
//     rich missed-question store every chapter test already writes,
//     plus this session's misses). Each mistake is explained in very
//     simple English with several examples, and links back to the
//     lecture and Resources that teach the rule.
//  4. Highlights Subject Notebooks: EXTENDS the existing Highlights
//     Notebook (features4) — compiles all highlights across all
//     subjects, one notebook per subject, ordered by subject, then
//     lecture, then the order highlighted. Two types: (a) texts
//     only, (b) texts with explanations and examples (matched to the
//     app's own doctrine library). Both are real PDF files generated
//     in the browser, black-and-white only.
//  5. The Memory Book button at the end of EVERY lecture: key
//     takeaways of that lecture and exactly how to memorize them
//     with the systems of The Memory Book by Harry Lorayne & Jerry
//     Lucas (the user's uploaded MOBI, read for this build): the
//     Link, Substitute Words, the Peg system and the phonetic
//     alphabet, taught as the book teaches them.
//  6. Memory-tactic flashcards built on those same systems, plus a
//     laminate print file (index-card size, cut lines, fronts then
//     backs) — also added inside the existing Print Studio view.
// Nothing existing is changed or removed. No design change.
// ============================================================
(function () {
  "use strict";

  /* ---------------- helpers (same conventions as features14) ---------------- */
  function b15Get(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function b15Set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function main() { return document.getElementById("main-center-container"); }
  function head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">' + esc(t) + '</div>' + (sub ? '<div style="opacity:.78;font-size:13px;margin-top:3px;line-height:1.55;">' + sub + '</div>' : '') + '</div>'; }
  function card(inner) { return '<div class="bf15-card">' + inner + '</div>'; }
  function btn(label, fn, extra) { return '<button onclick="' + fn + '" class="bf15-btn"' + (extra ? ' style="' + extra + '"' : '') + '>' + esc(label) + '</button>'; }
  function toast(msg) { if (window.b12Toast) { window.b12Toast(msg); return; } var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:100060;font-size:14px;max-width:92vw;text-align:center;"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
  function dlFile(name, content, type) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/html;charset=utf-8" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }
  function slug(s) { return String(s || "barforge").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "barforge"; }
  function subjData() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }
  function doctrines() { try { return window.LECTURE_DOCTRINES || []; } catch (e) { return []; } }
  function firstSentences(text, n) {
    var parts = String(text || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).filter(Boolean);
    return parts.slice(0, n || 2).join(" ");
  }

  var S15 = { view: null, memOpen: false, memKey: "", deck: "systems", deckIdx: 0, deckFlip: false, lamDeck: "systems" };

  /* ---------------- where is the student right now? (mirrors features4) ---------------- */
  function ctxNow() {
    var view = "dashboard";
    try { view = STATE.deskView; } catch (e) {}
    if (view === "subject") {
      try {
        var subj = getCurrentSubject(), ch = getCurrentChapter();
        return {
          key: "subj:" + subj.id + ":" + STATE.currentChapterIndex + ":" + STATE.workspaceTab,
          sid: subj.id, chIdx: STATE.currentChapterIndex, chNum: ch.num, tab: STATE.workspaceTab,
          label: subj.name + " · Ch. " + ch.num + " — " + ch.title + " (" + STATE.workspaceTab + ")",
          nav: { t: "s", sid: subj.id, idx: STATE.currentChapterIndex, tab: STATE.workspaceTab }
        };
      } catch (e) {}
    }
    return { key: "view:" + view, sid: null, label: "BarForge · " + view, nav: { t: "v", view: view } };
  }
  function goNav(nav) {
    if (!nav) return;
    try {
      if (nav.t === "s") { openSubject(nav.sid, nav.idx, nav.tab || "lectures"); return; }
      var v = nav.view;
      if (window.BF15_VIEWS && BF15_VIEWS[v]) { window.bfGo15(v); return; }
      if (window.BF14_VIEWS && window.BF14_VIEWS[v]) { window.bfGo14(v); return; }
      if (window.BF4_VIEWS && window.BF4_VIEWS[v]) { window.bfGo4(v); return; }
      if (["plan", "weak", "missed", "nylaw", "offline"].indexOf(v) !== -1) { window.bfGo(v); return; }
      if (["essays", "spot", "rulecards", "quiz", "rapid", "hardest", "nypractice", "traps", "mpt", "glossary", "sync"].indexOf(v) !== -1) { window.bfGo2(v); return; }
      if (["irac", "compare", "flowcharts", "hearsay", "mnemonics", "weekly", "qlab", "checklists", "recaps", "diagrams", "predictor", "exceptions", "bluebook", "mixed", "examday", "journal", "transcripts", "calendar"].indexOf(v) !== -1) { window.bfGo3(v); return; }
      switchDeskView(v);
    } catch (e) {}
  }
  window.bf15GoNav = function (i) { var n = S15.navCache && S15.navCache[i]; if (n) goNav(n); };
  function navBtn(nav, label) {
    S15.navCache = S15.navCache || [];
    var i = S15.navCache.length; S15.navCache.push(nav);
    return '<button class="bf15-btn" onclick="bf15GoNav(' + i + ')">' + esc(label) + '</button>';
  }

  /* ==========================================================================
     THE MEMORY BOOK — the book's own systems, extracted from the uploaded
     MOBI of The Memory Book (Lorayne & Lucas). Nothing here is a generic
     study tip: the fundamental rule, the Link and its four picture rules,
     Substitute Words, the phonetic alphabet with the book's memory aids,
     and the Peg Words are the book's, in the book's terms.
     ========================================================================== */
  var BOOK_RULE = "To remember any new piece of information, it must be associated to something you already know or remember — in some ridiculous way.";
  var PEGS = [
    [1, "tie", "a man's necktie"], [2, "Noah", "Noah with his long gray beard"], [3, "Ma", "your Ma — a little old lady"],
    [4, "rye", "a loaf of rye bread"], [5, "law", "a policeman"], [6, "shoe", "a shoe"], [7, "cow", "a cow"],
    [8, "ivy", "ivy climbing a wall"], [9, "bee", "a stinging bee"], [10, "toes", "your toes"],
    [11, "tot", "a small child"], [12, "tin", "a tin can"], [13, "tomb", "a gravestone"], [14, "tire", "a tire"],
    [15, "towel", "a towel"], [16, "dish", "a dish"], [17, "tack", "a thumbtack"], [18, "dove", "a dove"],
    [19, "tub", "a bathtub"], [20, "nose", "a nose"]
  ];
  var PEGS_21_100 = "21 net · 22 nun · 23 name · 24 Nero · 25 nail · 26 notch · 27 neck · 28 knife · 29 knob · 30 mouse · 31 mat · 32 moon · 33 mummy · 34 mower · 35 mule · 36 match · 37 mug · 38 movie · 39 mop · 40 rose · 41 rod · 42 rain · 43 ram · 44 rower · 45 roll · 46 roach · 47 rock · 48 roof · 49 rope · 50 lace · 51 lot · 52 lion · 53 loom · 54 lure · 55 lily · 56 leech · 57 log · 58 lava · 59 lip · 60 cheese · 61 sheet · 62 chain · 63 chum · 64 cherry · 65 jail · 66 choo choo · 67 chalk · 68 chef · 69 ship · 70 case · 71 cot · 72 coin · 73 comb · 74 car · 75 coal · 76 cage · 77 coke · 78 cave · 79 cob · 80 fuzz · 81 fit · 82 phone · 83 foam · 84 fur · 85 file · 86 fish · 87 fog · 88 fife · 89 fob · 90 bus · 91 bat · 92 bone · 93 bum · 94 bear · 95 bell · 96 beach · 97 book · 98 puff · 99 pipe · 100 disease";
  var PHONETIC = [
    [1, "t or d", "A typewritten t has one downstroke."],
    [2, "n", "A typewritten small n has two downstrokes."],
    [3, "m", "A typewritten small m has three downstrokes."],
    [4, "r", "The word fouR ends with an r."],
    [5, "l", "Spread the five fingers of one hand, thumb straight out — thumb and forefinger form the letter l."],
    [6, "j, sh, ch, soft g", "The digit 6 and a capital J are almost mirror images."],
    [7, "k, hard c, hard g", "You can form a capital K with two 7s, one right side up and one upside down."],
    [8, "f, v, ph", "An 8 and a handwritten f are both made with two loops, one above the other."],
    [9, "p or b", "The number 9 and the letter p are almost exact mirror images."],
    [0, "z, s, soft c", "The first sound in the word Zero is z."]
  ];
  /* Substitute Words for the abstract words of the law: a sound-alike you can
     picture, exactly the book's Substitute Word method (its own examples:
     Minnesota → "mini soda", Maryland → "marry land", Massachusetts →
     "mass chew sit"). img = the picture to see in your mind's eye. */
  var SUBST = {
    "diversity": ["diver-city", "a scuba diver swimming down a city street"],
    "jurisdiction": ["jury-diction", "a judge holding up a giant glowing power badge"],
    "erie": ["eerie", "a ghost train rolling over a map of the states"],
    "venue": ["the right room", "one courtroom door circled in gold on a courthouse map"],
    "removal": ["removal truck", "a moving truck carrying a whole courtroom away"],
    "supplemental": ["supplement bottle", "an extra vitamin bottle glued onto a lawsuit"],
    "contacts": ["contact lenses", "giant contact lenses pressed onto a state map"],
    "service of process": ["serving waiter", "a waiter in a tux handing over a summons on a silver tray"],
    "pleading": ["pleading paper", "a paper complaint on its knees, begging"],
    "joinder": ["joiner", "a carpenter gluing extra people onto a lawsuit"],
    "discovery": ["disco-very", "explorers digging buried documents out from under a disco ball"],
    "summary judgment": ["summer judgment", "a judge in summer clothes ending the fight before the trial even starts"],
    "offer": ["offering hand", "a hand holding out a price tag"],
    "acceptance": ["the YES stamp", "a giant YES stamp slamming down on the offer"],
    "consideration": ["the swap", "two hands swapping gifts at exactly the same moment"],
    "breach": ["the breach in the dam", "water bursting through a crack in a contract-shaped dam"],
    "damages": ["damaged goods", "a cash register ringing up a broken vase"],
    "statute of frauds": ["the statue of frauds", "a stone statue slamming a book shut on a handshake"],
    "parol": ["parrot", "a parrot repeating words that are not in the written contract"],
    "duress": ["squeezed dress", "a hand squeezing a signer like a lemon"],
    "mistake": ["missed steak", "two people who ordered one steak but are served two different meals"],
    "performance": ["stage performance", "an actor who must finish the whole play"],
    "assignment": ["school assignment", "passing your homework to a friend to finish for you"],
    "negligence": ["neglected", "a driver texting while a stop sign waves its arms at him"],
    "duty": ["on duty", "a lifeguard on a high chair, watching the pool"],
    "causation": ["dominoes", "one domino knocking the next one into the injury"],
    "strict liability": ["the strict teacher's tiger", "a tiger escaping its cage, stamped NO FAULT NEEDED"],
    "defamation": ["fame-destroyer", "a megaphone shouting lies about a good name"],
    "privacy": ["private curtains", "a camera peeking through bedroom curtains"],
    "nuisance": ["the nuisance skunk", "a giant skunk spraying the neighbor's whole yard"],
    "trespass": ["no-pass", "a fence-jumper landing on land that is not his"],
    "hearsay": ["hear-say parrots", "a parrot repeating what another parrot told it"],
    "relevance": ["the fitting elephant", "an elephant that actually fits through the courtroom door"],
    "privilege": ["the locked diary", "a locked diary sitting on a high ledge no one may touch"],
    "impeachment": ["im-peach-ment", "a peach witness cracking open on the stand"],
    "expert": ["the expert egg", "an egg in a lab coat explaining science to the jury"],
    "character evidence": ["character costumes", "an actor's old costumes being paraded into court"],
    "confrontation": ["face to face", "a lawyer questioning a witness eye to eye, nose to nose"],
    "search": ["searchlight", "police shining a huge searchlight through a house"],
    "seizure": ["seize-her", "an officer grabbing a bag and refusing to let go"],
    "miranda": ["Miranda the mirror", "a mirror that warns: you have the right to remain silent"],
    "double jeopardy": ["Jeopardy! twice", "a contestant forced onto the same game-show buzzer twice for one crime"],
    "jury": ["the twelve", "twelve neighbors locked in one room, deciding"],
    "mens rea": ["the guilty mind", "a brain with a drawn-up plan glowing inside it"],
    "actus reus": ["the act", "a hand actually doing the deed"],
    "homicide": ["the chalk outline", "a chalk outline on the pavement"],
    "theft": ["the thief's bag", "a hand slipping a wallet into a bag, to keep it forever"],
    "attempt": ["the big step", "someone taking one big step through a doorway, not yet inside"],
    "conspiracy": ["the whisperers", "two people whispering over a single plan"],
    "free speech": ["the speech bubble", "a giant speech bubble the government cannot pop"],
    "religion": ["the wall", "a high wall between a church and the capitol building"],
    "equal protection": ["equal scales", "two identical scales that must balance exactly"],
    "due process": ["the fair machine", "a fair machine every single person must pass through"],
    "commerce": ["the truck convoy", "a convoy of trucks crossing state lines"],
    "standing": ["standing on the stool", "someone standing on a stool to reach the courthouse door"],
    "takings": ["the taking hand", "a giant government hand taking a house and handing back cash"],
    "agency": ["the agent", "a secret agent acting on his boss's orders"],
    "partnership": ["partner-ship", "two captains steering one ship together"],
    "corporation": ["the company voice", "a company speaking through its board of directors"],
    "directors": ["movie directors", "directors with megaphones running a company"],
    "shareholders": ["share-holders", "owners each holding one slice of the company pie"],
    "future interests": ["the crystal ball", "a crystal ball showing who will own the land later"],
    "landlord": ["lord of the land", "a lord collecting rent at his castle gate"],
    "tenant": ["tent-ant", "an ant living in a tent on someone else's land"],
    "easement": ["easy path", "a mint-green path crossing a neighbor's field"],
    "covenants": ["the stone promise", "a promise carved on a stone tablet that travels with the land"],
    "recording": ["the record book", "a deed being stamped into a giant public record book"],
    "mortgage": ["the caged house", "a house locked in a cage until the loan is paid"],
    "adverse possession": ["the open squatter", "a squatter living openly in a house, year after year"],
    "zoning": ["the zones", "orange cones dividing a whole city into zones"],
    "marriage": ["the two rings", "two rings locked together"],
    "divorce": ["the split ring", "one ring split cleanly in two"],
    "custody": ["the child's schedule", "a guardian holding a child's calendar with both hands"],
    "support": ["the support beam", "a strong beam holding up a child's house"],
    "adoption": ["the welcome sign", "a family hanging a WELCOME HOME sign by court order"],
    "parentage": ["the DNA ribbon", "a DNA ribbon naming the legal parent"],
    "securities": ["security guards", "guards standing watch over stock certificates"],
    "remedies": ["remedy medicine", "a doctor prescribing money to fix a wrong"],
    "estates": ["the grand estate", "a will opening the gates of a grand house"],
    "wills": ["the speaking paper", "a signed paper that speaks after death"],
    "trusts": ["the trust fall", "falling backward into a trustee's arms, holding money"]
  };
  function substFor(title) {
    var t = String(title || "").toLowerCase();
    var keys = Object.keys(SUBST);
    for (var i = 0; i < keys.length; i++) { if (t.indexOf(keys[i]) !== -1) return { word: keys[i], sub: SUBST[keys[i]][0], img: SUBST[keys[i]][1] }; }
    return null;
  }
  /* The doctrines a lecture tests — the same selection the question engine
     uses (title-matched first, then the subject's doctrines rotated by
     chapter), so the takeaways are this lecture's own doctrines. */
  function lecDocs(sid, chNum, chTitle) {
    var lib = doctrines().filter(function (d) { return d.s === sid; });
    if (!lib.length) return [];
    var title = (chTitle || "").toLowerCase();
    var matched = lib.filter(function (d) { return d.m.some(function (k) { return title.indexOf(k) !== -1; }); });
    var rest = lib.filter(function (d) { return matched.indexOf(d) === -1; });
    if (rest.length) { var rot = chNum % rest.length; rest = rest.slice(rot).concat(rest.slice(0, rot)); }
    var focus = matched.concat(rest);
    var cap = Math.min(10, lib.length);
    return focus.slice(0, Math.max(cap, matched.length));
  }
  function docByLabel(label, sid) {
    var lib = doctrines();
    var exact = lib.filter(function (d) { return d.t === label; })[0];
    if (exact) return exact;
    var L = String(label || "").toLowerCase();
    var best = null, bs = 0;
    lib.forEach(function (d) {
      if (sid && d.s !== sid) return;
      var s = 0;
      d.m.forEach(function (k) { if (L.indexOf(k) !== -1) s += 3; });
      String(d.t).toLowerCase().split(/[^a-z]+/).forEach(function (w) { if (w.length > 4 && L.indexOf(w) !== -1) s += 1; });
      if (s > bs) { bs = s; best = d; }
    });
    return bs > 0 ? best : null;
  }

  /* ==========================================================================
     1 · STICKY NOTES — pinned to the page you are on, draggable, colored,
     editable, deletable, with a doodle pad. Saved in this browser.
     ========================================================================== */
  var STICKY_KEY = "bf15-stickies";
  var STICKY_COLORS = [
    ["yellow", "#FFF3A6"], ["pink", "#FFD1DC"], ["green", "#CFF3C0"], ["blue", "#C9E4FF"], ["orange", "#FFE1B8"]
  ];
  function stickies() { return b15Get(STICKY_KEY, []); }
  function saveStickies(list) { b15Set(STICKY_KEY, list); bf15UpdateStickyBadge(); }
  function stickyColor(c) { for (var i = 0; i < STICKY_COLORS.length; i++) if (STICKY_COLORS[i][0] === c) return STICKY_COLORS[i][1]; return STICKY_COLORS[0][1]; }
  window.bf15UpdateStickyBadge = function () {
    var el = document.getElementById("bf15-sticky-count");
    if (el) el.textContent = String(stickies().length);
  };

  window.bf15StickyAdd = function () {
    var ctx = ctxNow();
    var mine = stickies().filter(function (n) { return n.ctxKey === ctx.key; }).length;
    var vw = window.innerWidth || 1200;
    var note = {
      id: "st" + Date.now().toString(36) + Math.floor(Math.random() * 999),
      text: "", color: "yellow",
      x: Math.max(8, Math.min(vw - 250, 90 + (mine % 5) * 44)),
      y: 110 + (mine % 5) * 40,
      ctxKey: ctx.key, label: ctx.label, nav: ctx.nav, doodle: null, doodleOpen: false, ts: Date.now()
    };
    var list = stickies(); list.push(note); saveStickies(list);
    renderStickies();
    var ta = document.querySelector('#bf15-sticky-layer [data-sticky="' + note.id + '"] textarea');
    if (ta) ta.focus();
  };
  window.bf15StickyText = function (id, v) {
    var list = stickies(); list.forEach(function (n) { if (n.id === id) n.text = v; }); b15Set(STICKY_KEY, list);
  };
  window.bf15StickyColor = function (id, c) {
    var list = stickies(); list.forEach(function (n) { if (n.id === id) n.color = c; }); saveStickies(list); renderStickies();
  };
  window.bf15StickyDel = function (id) {
    saveStickies(stickies().filter(function (n) { return n.id !== id; }));
    renderStickies();
    if (S15.view === "stickies15") window.bfGo15("stickies15");
    toast("Sticky note deleted.");
  };
  window.bf15StickyDoodleToggle = function (id) {
    var list = stickies(); list.forEach(function (n) { if (n.id === id) n.doodleOpen = !n.doodleOpen; }); b15Set(STICKY_KEY, list); renderStickies();
  };
  window.bf15StickyDoodleClear = function (id) {
    var list = stickies(); list.forEach(function (n) { if (n.id === id) n.doodle = null; }); b15Set(STICKY_KEY, list); renderStickies();
  };

  var dragState = null;
  function stickyDragStart(ev, id) {
    var el = document.querySelector('#bf15-sticky-layer [data-sticky="' + id + '"]');
    if (!el) return;
    var p = ev.touches ? ev.touches[0] : ev;
    dragState = { id: id, dx: p.clientX - el.offsetLeft, dy: p.clientY - el.offsetTop, el: el };
    ev.preventDefault();
  }
  function stickyDragMove(ev) {
    if (!dragState) return;
    var p = ev.touches ? ev.touches[0] : ev;
    var x = Math.max(0, Math.min((window.innerWidth || 1200) - 120, p.clientX - dragState.dx));
    var y = Math.max(0, Math.min((window.innerHeight || 800) - 60, p.clientY - dragState.dy));
    dragState.el.style.left = x + "px"; dragState.el.style.top = y + "px";
    dragState.x = x; dragState.y = y;
  }
  function stickyDragEnd() {
    if (!dragState) return;
    var id = dragState.id, x = dragState.x, y = dragState.y;
    if (x != null) { var list = stickies(); list.forEach(function (n) { if (n.id === id) { n.x = Math.round(x); n.y = Math.round(y); } }); b15Set(STICKY_KEY, list); }
    dragState = null;
  }
  document.addEventListener("pointermove", stickyDragMove);
  document.addEventListener("pointerup", stickyDragEnd);

  function doodleInit(note) {
    var cv = document.querySelector('#bf15-sticky-layer [data-doodle="' + note.id + '"]');
    if (!cv) return;
    var ctx2 = cv.getContext("2d");
    ctx2.lineWidth = 2.4; ctx2.lineCap = "round"; ctx2.strokeStyle = "#33302a";
    if (note.doodle) { var img = new Image(); img.onload = function () { ctx2.drawImage(img, 0, 0); }; img.src = note.doodle; }
    var drawing = false, last = null;
    function pos(e) { var r = cv.getBoundingClientRect(); var p = e.touches ? e.touches[0] : e; return { x: p.clientX - r.left, y: p.clientY - r.top }; }
    cv.onpointerdown = function (e) { drawing = true; last = pos(e); e.preventDefault(); };
    cv.onpointermove = function (e) { if (!drawing) return; var p = pos(e); ctx2.beginPath(); ctx2.moveTo(last.x, last.y); ctx2.lineTo(p.x, p.y); ctx2.stroke(); last = p; };
    cv.onpointerup = cv.onpointerleave = function () {
      if (!drawing) return; drawing = false;
      var list = stickies(); var url = cv.toDataURL("image/png");
      list.forEach(function (n) { if (n.id === note.id) n.doodle = url; }); b15Set(STICKY_KEY, list);
    };
  }

  function renderStickies() {
    var layer = document.getElementById("bf15-sticky-layer");
    if (!layer) return;
    var ctx = ctxNow();
    var mine = stickies().filter(function (n) { return n.ctxKey === ctx.key; });
    var vw = window.innerWidth || 1200;
    layer.innerHTML = mine.map(function (n) {
      var x = Math.max(4, Math.min(vw - 160, n.x || 90)), y = Math.max(4, n.y || 110);
      var dots = STICKY_COLORS.map(function (c) {
        return '<button class="bf15-sticky-dot" title="' + c[0] + '" style="background:' + c[1] + (n.color === c[0] ? ';outline:2px solid #26221a;' : '') + '" onclick="bf15StickyColor(\'' + n.id + '\',\'' + c[0] + '\')"></button>';
      }).join("");
      return '<div class="bf15-sticky" data-sticky="' + n.id + '" style="left:' + x + 'px;top:' + y + 'px;background:' + stickyColor(n.color) + ';">'
        + '<div class="bf15-sticky-head" data-drag="' + n.id + '">' + dots
        + '<button class="bf15-sticky-icobtn" onclick="bf15StickyDoodleToggle(\'' + n.id + '\')">' + (n.doodleOpen ? "Hide doodle" : "Doodle") + '</button>'
        + '<button class="bf15-sticky-icobtn" onclick="bf15StickyDel(\'' + n.id + '\')" aria-label="Delete sticky note">✕</button></div>'
        + '<textarea placeholder="Write your note…" oninput="bf15StickyText(\'' + n.id + '\', this.value)">' + esc(n.text) + '</textarea>'
        + (n.doodleOpen ? '<canvas data-doodle="' + n.id + '" width="206" height="104"></canvas>'
          + '<div style="text-align:right;padding:0 8px 4px;"><button class="bf15-sticky-icobtn" style="margin-left:0;" onclick="bf15StickyDoodleClear(\'' + n.id + '\')">Clear doodle</button></div>' : '')
        + '<div class="bf15-sticky-ctx">' + esc(n.label) + '</div></div>';
    }).join("");
    mine.forEach(function (n) {
      var headEl = layer.querySelector('[data-drag="' + n.id + '"]');
      if (headEl) headEl.addEventListener("pointerdown", function (e) { if (e.target.tagName === "BUTTON") return; stickyDragStart(e, n.id); });
      if (n.doodleOpen) doodleInit(n);
    });
  }
  window.renderStickies = renderStickies;
  window.addEventListener("resize", function () { renderStickies(); });

  function ensureStickyChrome() {
    if (!document.getElementById("bf15-sticky-layer")) {
      var layer = document.createElement("div"); layer.id = "bf15-sticky-layer"; document.body.appendChild(layer);
    }
    if (!document.getElementById("bf15-addsticky")) {
      var b = document.createElement("button");
      b.id = "bf15-addsticky"; b.textContent = "+ Sticky note";
      b.setAttribute("aria-label", "Add a sticky note to this page");
      b.onclick = function () { window.bf15StickyAdd(); };
      document.body.appendChild(b);
    }
    bf15UpdateStickyBadge();
  }

  /* ---------------- view: sticky board ---------------- */
  function vStickies() {
    var list = stickies().slice().sort(function (a, b) { return b.ts - a.ts; });
    var h = head("Sticky Notes", "Every sticky note you have pinned, grouped by the page it belongs to. Notes also appear right on their page — drag them by the top strip, recolor them, add a doodle, edit or delete them there. They are saved in this browser.");
    h += card('<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">'
      + btn("＋ Sticky note on the page I am on", "bf15StickyAdd()")
      + btn("Create the notebook from all sticky notes →", "bfGo15('snotebook15')", "font-weight:700;")
      + '<span class="bf15-chip">' + list.length + ' note' + (list.length === 1 ? '' : 's') + '</span></div>'
      + '<div style="font-size:13px;opacity:.8;margin-top:8px;line-height:1.55;">Tip: the round “+ Sticky note” button (bottom right) pins a note to whatever page you are reading — a lecture, a resource, a case brief, or a test.</div>');
    if (!list.length) {
      h += card('<p style="font-size:14px;line-height:1.7;">No sticky notes yet. Open any lecture and tap <b>+ Sticky note</b>, write what you want to remember, pick a color, and drag the note where you want it. When you have notes, one tap turns them all into a handwritten notebook.</p>');
      return h;
    }
    var byLabel = {};
    list.forEach(function (n) { (byLabel[n.label] = byLabel[n.label] || []).push(n); });
    Object.keys(byLabel).forEach(function (label) {
      h += '<div style="font-weight:700;margin:16px 0 4px;">' + esc(label) + '</div>';
      byLabel[label].forEach(function (n) {
        h += '<div class="bf15-card" style="border-left:8px solid ' + stickyColor(n.color) + ';">'
          + '<div style="font-size:14px;line-height:1.6;white-space:pre-wrap;">' + (esc(n.text) || '<span style="opacity:.6;">(empty note)</span>') + '</div>'
          + (n.doodle ? '<img src="' + n.doodle + '" alt="Doodle from this sticky note" style="max-width:260px;margin-top:8px;border-radius:6px;background:#fff;">' : '')
          + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">' + navBtn(n.nav, "Go to that page") + btn("Delete", "bf15StickyDel('" + n.id + "')") + '</div></div>';
      });
    });
    return h;
  }

  /* ---------------- view: the handwriting notebook from sticky notes ---------------- */
  function notebookHtml(standalone) {
    var list = stickies().slice().sort(function (a, b) { return a.ts - b.ts; });
    var byLabel = {}, order = [];
    list.forEach(function (n) { if (!byLabel[n.label]) { byLabel[n.label] = []; order.push(n.label); } byLabel[n.label].push(n); });
    var body = order.map(function (label) {
      var notes = byLabel[label].map(function (n) {
        return '<div style="margin:10px 0 18px;"><div class="bf15-hand" style="white-space:pre-wrap;">' + (esc(n.text) || "(blank note)") + '</div>'
          + (n.doodle ? '<img class="bf15-doodle" src="' + n.doodle + '" alt="Doodle from the sticky note">' : '')
          + '<div class="bf15-caption">' + new Date(n.ts).toLocaleDateString() + ' · sticky note (' + esc(n.color) + ')</div></div>';
      }).join("");
      return '<div class="bf15-caption" style="font-weight:700;letter-spacing:.4px;">' + esc(label.toUpperCase()) + '</div>' + notes;
    }).join("");
    if (!list.length) body = '<div class="bf15-hand">No sticky notes yet — pin your first note on any lecture page.</div>';
    if (standalone) {
      return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge — My Sticky-Note Notebook</title>'
        + '<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap" rel="stylesheet">'
        + '<style>body{font-family:sans-serif;background:#efece2;padding:28px;}.bf15-paper{background:#FFFDF4;color:#23201a;border:1px solid #d8d2bd;border-radius:8px;padding:26px;max-width:760px;margin:0 auto;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 35px,rgba(70,90,140,.16) 35px,rgba(70,90,140,.16) 36px);}.bf15-hand{font-family:Caveat,cursive;font-size:24px;line-height:36px;}.bf15-caption{font-size:11.5px;color:#6b6455;}img.bf15-doodle{max-width:100%;border-radius:6px;}</style></head><body>'
        + '<div class="bf15-paper"><div class="bf15-caption" style="font-weight:700;">BARFORGE · MY NOTEBOOK — FROM MY STICKY NOTES</div>' + body + '</div></body></html>';
    }
    return '<div class="bf15-paper"><div class="bf15-caption" style="font-weight:700;">MY NOTEBOOK — FROM MY STICKY NOTES</div>' + body + '</div>';
  }
  function vSNotebook() {
    var h = head("My Notebook — From My Sticky Notes", "Every sticky note, in the order you wrote them, grouped by the page each one was pinned to — written out as if by hand, doodles included.");
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;">' + btn("Download the notebook (file)", "bf15DownloadSNotebook()") + btn("All sticky notes", "bfGo15('stickies15')") + '</div>';
    h += notebookHtml(false);
    return h;
  }
  window.bf15DownloadSNotebook = function () { dlFile("barforge-sticky-notebook.html", notebookHtml(true)); toast("Notebook downloaded."); };

  /* ==========================================================================
     3 · MISTAKES OUTLINE — built FROM the student's mistakes (any mistakes),
     in very simple English, with many examples, linked back to the lecture.
     Source: barforge-missed-v1, the store every chapter test already writes
     (stem, options, your pick, the correct answer, explanation, rule),
     plus this session's misses from the Tests tab.
     ========================================================================== */
  var SIMPLE_WORDS = [
    [/\bpursuant to\b/gi, "under"], [/\bnotwithstanding\b/gi, "even if"], [/\bin the event that\b/gi, "if"],
    [/\bprior to\b/gi, "before"], [/\bsubsequent to\b/gi, "after"], [/\bin order to\b/gi, "to"],
    [/\bis required to\b/gi, "must"], [/\bare required to\b/gi, "must"], [/\bshall\b/gi, "must"],
    [/\ba number of\b/gi, "some"], [/\bsufficient\b/gi, "enough"], [/\bexceeds\b/gi, "is more than"],
    [/\bexceeding\b/gi, "more than"], [/\bfails to\b/gi, "does not"], [/\bfailure to\b/gi, "not doing"],
    [/\bis entitled to\b/gi, "can get"], [/\bare entitled to\b/gi, "can get"], [/\bpermits\b/gi, "lets"],
    [/\bprohibits\b/gi, "does not let"], [/\bconstitutes\b/gi, "is"], [/\bconstitute\b/gi, "make"],
    [/\bmeasured at the time of filing\b/gi, "checked on the day the case is filed"],
    [/\bat the time of filing\b/gi, "on the day the case is filed"],
    [/\bexclusive of interest and costs\b/gi, "not counting interest and court costs"],
    [/\bamount in controversy\b/gi, "amount of money in the case"],
    [/\bsubject-matter jurisdiction\b/gi, "the court's power over this kind of case"],
    [/\bpersonal jurisdiction\b/gi, "the court's power over this person"],
    [/\bwaived\b/gi, "given up"], [/\bwaiver\b/gi, "giving up a right"], [/\bconsented to\b/gi, "agreed to"],
    [/\bdomiciled\b/gi, "living, with home"], [/\bdomicile\b/gi, "true home"], [/\bcitizenship\b/gi, "home state"],
    [/\basserts\b/gi, "says"], [/\basserted\b/gi, "said"], [/\barises out of\b/gi, "comes from"],
    [/\bhowever\b/gi, "but"], [/\btherefore\b/gi, "so"], [/\bthus\b/gi, "so"],
    [/\bapproximately\b/gi, "about"], [/\bdemonstrates\b/gi, "shows"], [/\bdemonstrate\b/gi, "show"]
  ];
  function simplify(text) {
    var t = String(text || "").replace(/\s+/g, " ").trim();
    SIMPLE_WORDS.forEach(function (pair) { t = t.replace(pair[0], pair[1]); });
    return t;
  }
  function extractRule15(explanation) {
    var e = String(explanation || "").replace(/^Correct:\s*\(?[A-F]\)?[.)]?\s*/, "");
    var cut = e.indexOf(" Applied here:"); if (cut > 40) e = e.slice(0, cut);
    cut = e.indexOf(" Why the other choices"); if (cut > 40) e = e.slice(0, cut);
    cut = e.indexOf(" Why each other"); if (cut > 40) e = e.slice(0, cut);
    return e.replace(/\s+/g, " ").trim();
  }
  function appliedHere(explanation) {
    var e = String(explanation || "");
    var i = e.indexOf(" Applied here:");
    if (i === -1) return "";
    var rest = e.slice(i + 15);
    var cut = rest.indexOf(" Why the other choices"); if (cut > 20) rest = rest.slice(0, cut);
    return rest.replace(/\s+/g, " ").trim();
  }
  function labelFromBadge(q, chTitle) {
    var parts = String(q.badge || "").split("·").map(function (p) { return p.trim(); }).filter(Boolean);
    var last = parts.length ? parts[parts.length - 1] : "";
    if (last && !/^Cumulative/i.test(last) && !/^Bar Exam Question$/i.test(last) && last.length > 3) return last;
    return chTitle;
  }
  function collectMistakes() {
    var out = [], seen = {};
    b15Get("barforge-missed-v1", []).forEach(function (m) {
      if (!m || !m.qid || seen[m.qid]) return; seen[m.qid] = 1;
      out.push({ key: m.uid || m.qid, qid: m.qid, sid: m.sid, sname: m.sname, chNum: m.chNum, chTitle: m.chTitle, label: m.label, stem: m.stem, options: m.options || [], correct: m.correct || [], picked: m.picked || [], explanation: m.explanation || "", rule: m.rule || extractRule15(m.explanation), ts: m.ts || 0 });
    });
    try {
      if (STATE.mistakeQuestionIds && STATE.mistakeQuestionIds.size) {
        var subj = getCurrentSubject(), ch = getCurrentChapter();
        var bank = getLectureQuestionBank(subj.id, ch.num, ch.title);
        STATE.mistakeQuestionIds.forEach(function (qid) {
          if (seen[qid]) return;
          var q = bank.filter(function (x) { return x.id === qid; })[0]; if (!q) return;
          seen[qid] = 1;
          out.push({ key: qid, qid: qid, sid: subj.id, sname: subj.name, chNum: ch.num, chTitle: ch.title, label: labelFromBadge(q, ch.title), stem: q.stem, options: q.options, correct: q.correctIndices, picked: (STATE.selectedOptions[qid] || []).slice(), explanation: q.explanation, rule: extractRule15(q.explanation), ts: Date.now() });
        });
      }
    } catch (e) {}
    return out;
  }
  function chIdxFor(sid, chNum) {
    var s = subjData().filter(function (x) { return x.id === sid; })[0];
    if (!s) return 0;
    for (var i = 0; i < s.chapters.length; i++) { if ((s.chapters[i].num || (i + 1)) === chNum) return i; }
    return Math.max(0, Math.min(s.chapters.length - 1, (chNum || 1) - 1));
  }
  window.bf15OpenLecture = function (sid, chNum, tab) {
    try { openSubject(sid, chIdxFor(sid, chNum), tab || "lectures"); } catch (e) {}
  };
  window.bf15MistakeToCard = function (key) {
    var m = collectMistakes().filter(function (x) { return x.key === key; })[0];
    if (!m) return;
    var cards = b15Get("bf14-cards", []);
    if (cards.some(function (c) { return c.q === m.stem; })) { toast("That mistake is already a flashcard in your QBank Notebook."); return; }
    var a = (m.correct || []).map(function (i) { return m.options[i]; }).filter(Boolean).join(" · ");
    cards.unshift({ id: "c" + Date.now() + Math.floor(Math.random() * 999), q: m.stem, a: a, rationale: m.explanation, note: "", tags: [m.sname || "", m.label || ""].filter(Boolean), collection: "unfiled", ts: Date.now() });
    b15Set("bf14-cards", cards);
    toast("Flashcard created — find it in the QBank Notebook (Unfiled).");
  };

  function mistakeCardHtml(m) {
    var letters = "ABCDEF";
    var yourPick = (m.picked || []).map(function (i) { return letters[i] + ". " + (m.options[i] || ""); }).join(" · ") || "No answer picked";
    var right = (m.correct || []).map(function (i) { return letters[i] + ". " + (m.options[i] || ""); }).join(" · ");
    var doc = docByLabel(m.label, m.sid);
    var simple = simplify(firstSentences(m.rule || extractRule15(m.explanation), 3));
    var applied = appliedHere(m.explanation);
    var stemClean = String(m.stem || "").replace(/^\d+\.\s*/, "");
    var h = '<div class="bf15-card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;">'
      + '<b>' + esc(m.label || "Doctrine") + '</b><span class="bf15-chip bad">Missed</span></div>'
      + '<div style="font-size:13.5px;line-height:1.6;margin-top:8px;"><b>You picked:</b> ' + esc(yourPick) + '<br><b>Right answer:</b> ' + esc(right) + '</div>'
      + '<div class="bf15-why"><b>The rule, in very simple English:</b><div style="margin-top:4px;">' + esc(simple) + '</div></div>'
      + '<div style="font-size:14px;line-height:1.65;margin-top:10px;"><b>Example 1 — your own test question:</b> ' + esc(firstSentences(stemClean, 3)) + '</div>'
      + (applied ? '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Example 2 — the rule at work in that question:</b> ' + esc(simplify(applied)) + '</div>' : '')
      + (doc && doc.cx ? '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Example 3 — the same rule, one more time:</b> ' + esc(simplify(doc.cx)) + '</div>' : '')
      + (doc && doc.c ? '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Example 4 — say it the exam way:</b> ' + esc(firstSentences(doc.c, 2)) + '</div>' : '')
      + '<details style="margin-top:10px;"><summary style="cursor:pointer;font-size:13.5px;font-weight:600;">Full explanation from the test</summary><div style="font-size:13.5px;line-height:1.65;margin-top:6px;">' + esc(m.explanation) + '</div></details>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">'
      + '<button class="bf15-btn" onclick="bf15OpenLecture(\'' + m.sid + '\',' + m.chNum + ',\'lectures\')">Open the lecture</button>'
      + '<button class="bf15-btn" onclick="bf15OpenLecture(\'' + m.sid + '\',' + m.chNum + ',\'resources\')">Read the Resources for this rule</button>'
      + '<button class="bf15-btn" onclick="bf15MistakeToCard(\'' + esc(m.key) + '\')">Make a flashcard of this mistake</button></div></div>';
    return h;
  }
  function vMistakes() {
    S15.navCache = [];
    var list = collectMistakes();
    var h = head("Mistakes Outline — In Very Simple English", "Built from your own mistakes — every question you missed, from any test, not only when there are many. Each mistake gets the rule in very simple English, your answer next to the right answer, and examples, with a way straight back to the lecture and the Resources that teach the rule.");
    if (!list.length) {
      h += card('<p style="font-size:14px;line-height:1.7;">No mistakes recorded yet. Take any chapter test (Subjects → a subject → <b>4. Tests</b>) or a Custom QBank quiz — every question you miss lands here automatically, and this outline builds itself from them.</p>'
        + '<div style="margin-top:10px;">' + btn("Open Custom QBank", "bfGo14('qbank14')") + btn("Open Missed-Question Review", "bfGo('missed')") + '</div>');
      return h;
    }
    var subjOrder = {}; subjData().forEach(function (s, i) { subjOrder[s.id] = i; });
    var groups = {};
    list.forEach(function (m) { var k = m.sid + "|" + m.chNum + "|" + (m.label || ""); (groups[k] = groups[k] || []).push(m); });
    var keys = Object.keys(groups).sort(function (a, b) {
      var A = groups[a][0], B = groups[b][0];
      return ((subjOrder[A.sid] != null ? subjOrder[A.sid] : 99) - (subjOrder[B.sid] != null ? subjOrder[B.sid] : 99)) || (A.chNum - B.chNum) || String(A.label).localeCompare(String(B.label));
    });
    var lecCount = {}; list.forEach(function (m) { lecCount[m.sid + "|" + m.chNum] = 1; });
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">'
      + '<span class="bf15-chip bad">' + list.length + ' mistake' + (list.length === 1 ? '' : 's') + '</span>'
      + '<span class="bf15-chip">' + Object.keys(lecCount).length + ' lecture' + (Object.keys(lecCount).length === 1 ? '' : 's') + '</span>'
      + '<span class="bf15-chip">' + keys.length + ' rules to fix</span>'
      + btn("Download this outline (file)", "bf15DownloadMistakes()") + '</div>';
    var curLec = "";
    keys.forEach(function (k) {
      var g = groups[k], m0 = g[0];
      var lecKey = m0.sid + "|" + m0.chNum;
      if (lecKey !== curLec) {
        curLec = lecKey;
        h += '<div style="font-size:18px;font-weight:800;margin:20px 0 2px;">' + esc(m0.sname || m0.sid) + ' · Chapter ' + m0.chNum + ' — ' + esc(m0.chTitle || "") + '</div>'
          + '<div style="margin:4px 0 6px;"><button class="bf15-btn" onclick="bf15OpenLecture(\'' + m0.sid + '\',' + m0.chNum + ',\'lectures\')">Open this lecture</button> '
          + '<button class="bf15-btn" onclick="bf15OpenLecture(\'' + m0.sid + '\',' + m0.chNum + ',\'resources\')">Open its Resources</button></div>';
      }
      g.slice().sort(function (a, b) { return b.ts - a.ts; }).forEach(function (m) { h += mistakeCardHtml(m); });
    });
    return h;
  }
  window.bf15DownloadMistakes = function () {
    var list = collectMistakes();
    var body = list.map(function (m) {
      var doc = docByLabel(m.label, m.sid);
      return '<h2>' + esc(m.label || "") + ' — ' + esc(m.sname || "") + ' Ch. ' + m.chNum + '</h2>'
        + '<p><b>The rule, in very simple English:</b> ' + esc(simplify(firstSentences(m.rule || extractRule15(m.explanation), 3))) + '</p>'
        + '<p><b>Your test question:</b> ' + esc(String(m.stem || "").replace(/^\d+\.\s*/, "")) + '</p>'
        + '<p><b>Right answer:</b> ' + esc((m.correct || []).map(function (i) { return m.options[i]; }).filter(Boolean).join(" · ")) + '</p>'
        + (doc && doc.cx ? '<p><b>One more example:</b> ' + esc(doc.cx) + '</p>' : '')
        + '<p><b>Full explanation:</b> ' + esc(m.explanation) + '</p>';
    }).join("");
    dlFile("barforge-mistakes-outline.html", '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge — Mistakes Outline</title></head><body style="font-family:Georgia,serif;padding:36px;line-height:1.6;color:#111;"><h1>Mistakes Outline — In Very Simple English</h1><p>' + list.length + ' mistake(s) · built ' + new Date().toLocaleString() + '</p>' + (body || '<p>No mistakes recorded yet.</p>') + '</body></html>');
    toast("Mistakes outline downloaded.");
  };

  /* ==========================================================================
     4 · HIGHLIGHTS SUBJECT NOTEBOOKS — extends the existing Highlights
     Notebook: all highlights across all subjects, one notebook per subject,
     ordered by subject, then lecture, then doctrine order within the
     lecture. Type A = the highlighted texts only. Type B = the texts with
     explanations and examples (the rule + a worked application from the
     app's own doctrine library, matched to the highlighted passage).
     Both are real PDF files, generated here in the browser, black only.
     ========================================================================== */
  function pdfFold(s) {
    return String(s == null ? "" : s)
      .replace(/§/g, "Sec.").replace(/—/g, "--").replace(/–/g, "-")
      .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/•/g, "-")
      .replace(/…/g, "...").replace(/×/g, "x").replace(/[^\x20-\x7E\n]/g, "");
  }
  function pdfEsc(s) { return pdfFold(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"); }
  function pdfWrap(text, size) {
    var max = Math.max(20, Math.floor(504 / (size * 0.5)));
    var words = pdfFold(text).replace(/\s+/g, " ").trim().split(" ");
    var lines = [], cur = "";
    words.forEach(function (w) {
      if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; }
      else cur = (cur + " " + w).trim();
      while (cur.length > max) { lines.push(cur.slice(0, max)); cur = cur.slice(max); }
    });
    if (cur) lines.push(cur);
    return lines.length ? lines : [""];
  }
  /* items: {t, b:bold, s:size, gap:space-before in pt, indent} — black text only */
  function makePdf(title, items) {
    var pages = [], cur = [], y = 742;
    function newPage() { pages.push(cur); cur = []; y = 742; }
    items.forEach(function (it) {
      var size = it.s || 11, gap = it.gap || 0, lh = size * 1.45;
      var lines = pdfWrap(it.t, size);
      var need = gap + lines.length * lh;
      if (y - need < 54 && cur.length) newPage();
      y -= gap;
      lines.forEach(function (ln) {
        if (y < 54) newPage();
        cur.push({ t: ln, b: !!it.b, s: size, x: 54 + (it.indent || 0), y: Math.round(y) });
        y -= lh;
      });
    });
    newPage();
    var objects = [], i;
    objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    var kids = pages.map(function (_, pi) { return (3 + pi * 2) + " 0 R"; }).join(" ");
    objects[2] = "<< /Type /Pages /Kids [" + kids + "] /Count " + pages.length + " >>";
    pages.forEach(function (lines, pi) {
      var pObj = 3 + pi * 2, cObj = pObj + 1;
      objects[pObj] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 " + (3 + pages.length * 2) + " 0 R /F2 " + (4 + pages.length * 2) + " 0 R >> >> /Contents " + cObj + " 0 R >>";
      var stream = lines.map(function (L) {
        return "BT /" + (L.b ? "F2" : "F1") + " " + L.s + " Tf 0 g 1 0 0 1 " + L.x + " " + L.y + " Tm (" + pdfEsc(L.t) + ") Tj ET";
      }).join("\n");
      objects[cObj] = "<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream";
    });
    objects[3 + pages.length * 2] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
    objects[4 + pages.length * 2] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
    var out = "%PDF-1.4\n", offsets = [0], n = 4 + pages.length * 2;
    for (i = 1; i <= n; i++) { offsets[i] = out.length; out += i + " 0 obj\n" + objects[i] + "\nendobj\n"; }
    var xref = out.length;
    out += "xref\n0 " + (n + 1) + "\n0000000000 65535 f \n";
    for (i = 1; i <= n; i++) out += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    out += "trailer\n<< /Size " + (n + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
    return new Blob([out], { type: "application/pdf" });
  }

  function hlGroups() {
    var list = b15Get("bf4-highlights", []).slice();
    var order = {}; subjData().forEach(function (s, i) { order[s.name] = i; });
    var groups = {};
    list.forEach(function (h) { var k = h.subjectName || "BarForge"; (groups[k] = groups[k] || []).push(h); });
    var names = Object.keys(groups).sort(function (a, b) {
      var A = order[a] != null ? order[a] : 99, B = order[b] != null ? order[b] : 99;
      return A - B || a.localeCompare(b);
    });
    names.forEach(function (n) {
      groups[n].sort(function (a, b) { return ((a.chapterNum || 999) - (b.chapterNum || 999)) || (a.ts - b.ts); });
    });
    return { names: names, groups: groups, total: list.length };
  }
  function docForHighlight(text) {
    var T = String(text || "").toLowerCase();
    var best = null, bs = 0;
    doctrines().forEach(function (d) {
      var s = 0;
      d.m.forEach(function (k) { if (T.indexOf(k) !== -1) s += 3; });
      String(d.t).toLowerCase().split(/[^a-z]+/).forEach(function (w) { if (w.length > 4 && T.indexOf(w) !== -1) s += 1; });
      String(d.r).toLowerCase().split(/[^a-z]+/).forEach(function (w) { if (w.length > 7 && T.indexOf(w) !== -1) s += 1; });
      if (s > bs) { bs = s; best = d; }
    });
    return bs >= 2 ? best : null;
  }
  window.bf15HlPdf = function (subjectName, type) {
    var g = hlGroups();
    var items = g.groups[subjectName] || [];
    if (!items.length) { toast("No highlights in " + subjectName + " yet."); return; }
    var L = [];
    L.push({ t: "BARFORGE - HIGHLIGHTS NOTEBOOK", b: true, s: 10 });
    L.push({ t: subjectName, b: true, s: 20, gap: 6 });
    L.push({ t: type === "b" ? "Compilation of the highlighted texts, with explanations and examples" : "Compilation of the highlighted texts only", s: 12, gap: 2 });
    L.push({ t: items.length + " highlight(s) - in lecture order - built " + new Date().toLocaleDateString() + " - black and white", s: 10, gap: 2 });
    var curLec = "";
    items.forEach(function (h) {
      var lec = h.chapterNum ? ("Chapter " + h.chapterNum + " - " + (h.chapterTitle || "")) : (h.label || "General");
      if (lec !== curLec) { curLec = lec; L.push({ t: lec, b: true, s: 13, gap: 16 }); }
      L.push({ t: '"' + h.text + '"', s: 11, gap: 8 });
      L.push({ t: "Highlighted " + new Date(h.ts).toLocaleDateString() + (h.color ? " - " + h.color : ""), s: 9, gap: 1 });
      if (type === "b") {
        var d = docForHighlight(h.text);
        if (d) {
          L.push({ t: "The rule (" + d.t + "): " + d.r, s: 10.5, gap: 5, indent: 12 });
          L.push({ t: "Example: " + d.cx, s: 10.5, gap: 3, indent: 12 });
          L.push({ t: "Exam form: " + firstSentences(d.c, 2), s: 10.5, gap: 3, indent: 12 });
        } else {
          L.push({ t: "Study it in: " + (h.label || subjectName), s: 10.5, gap: 5, indent: 12 });
        }
      }
    });
    dlFile(slug(subjectName) + "-highlights-" + (type === "b" ? "with-explanations" : "texts-only") + ".pdf", makePdf(subjectName, L), "application/pdf");
    toast(subjectName + " notebook PDF downloaded (black and white).");
  };
  window.bf15HlPdfAll = function (type) {
    var g = hlGroups();
    if (!g.names.length) { toast("No highlights yet — highlight any passage in a lecture first."); return; }
    g.names.forEach(function (n, i) { setTimeout(function () { window.bf15HlPdf(n, type); }, i * 700); });
  };
  function hlButtonsHtml() {
    var g = hlGroups();
    if (!g.total) return '<p style="font-size:14px;line-height:1.7;">No highlights yet. Open any lecture, select a passage in Resources, a case brief, or a lecture script, and pick a color — the passage lands in the Highlights Notebook automatically, and then it can be compiled here, one notebook per subject.</p>';
    var rows = g.names.map(function (n) {
      return '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-color);">'
        + '<b style="min-width:170px;">' + esc(n) + '</b><span class="bf15-chip">' + g.groups[n].length + ' highlight' + (g.groups[n].length === 1 ? '' : 's') + '</span>'
        + '<button class="bf15-btn" onclick="bf15HlPdf(\'' + esc(n).replace(/'/g, "\\'") + '\',\'a\')">PDF — texts only</button>'
        + '<button class="bf15-btn" onclick="bf15HlPdf(\'' + esc(n).replace(/'/g, "\\'") + '\',\'b\')">PDF — with explanations &amp; examples</button></div>';
    }).join("");
    return rows + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">'
      + btn("Download every subject — texts only", "bf15HlPdfAll('a')") + btn("Download every subject — with explanations & examples", "bf15HlPdfAll('b')") + '</div>';
  }
  function vHlBooks() {
    var h = head("Highlights — Subject Notebooks (PDF)", "All of your highlighted texts across all subjects, compiled into one notebook per subject. Inside each notebook the texts sit in logical order: subject, then lecture (chapter order), then the order you highlighted them. Two types — the highlighted texts only, or the texts with explanations and examples. Both download as real PDF files, in black and white only. This extends your Highlights Notebook — your highlights and custom notebooks there are untouched.");
    h += card(hlButtonsHtml());
    h += '<div style="margin-top:8px;">' + btn("Open the Highlights Notebook", "bfGo4('notebook')") + '</div>';
    return h;
  }

  /* ==========================================================================
     5 · THE MEMORY BOOK IN EVERY LECTURE — key takeaways + exactly how to
     memorize them with the book's systems. The panel is injected at the end
     of the Lectures tab of every chapter, from the 1st lesson on.
     ========================================================================== */
  /* ==========================================================================
     5b · ONE HAND-WRITTEN MEMORY HOOK PER LECTURE — for the main rule of
     THIS lecture: a Link picture in action tying the lecture's key facts to
     its rule, a Substitute Word where the key term is tricky or Latin, and
     the lecture's number hung on the book's Peg Word for that number, so
     the lectures chain in order. Every hook in LEC_HOOKS was written for
     its own lecture, by hand — never generated from a template with swapped
     names. Lectures with no entry yet sit in the open authoring queue, and
     every count shown anywhere is computed live from this object against
     the app's real chapter data — never typed in.
     ========================================================================== */
  var LEC_HOOKS = {
    "civpro:1": {
      rule: "Federal courts are courts of limited jurisdiction. The plaintiff must plead either a federal question on the face of the well-pleaded complaint (§ 1331) or complete diversity plus more than $75,000 (§ 1332) — and subject-matter jurisdiction can never be waived or consented to.",
      link: "See a federal courthouse the size of a dollhouse, with a bouncer at a tiny door checking two keys. One key is a giant question mark — the federal question, which must be printed on the FACE of the complaint: the bouncer flips the complaint over, finds nothing on the back, and shakes his head. The other key is two state flags from different states stapled to a stack of exactly $75,000 in cash; one dollar short and the stack bursts into flames. A couple begs, 'But we BOTH want to be here!' — the bouncer points to a huge sign: CONSENT OPENS NOTHING.",
      sub: ["diversity of citizenship", "diver-city", "a scuba diver in full gear swimming down a flooded city street carrying two different state flags — every plaintiff must be a citizen of a different state from every defendant."],
      peg: "The bouncer wears a necktie woven out of the two state flags, and it tightens around his neck whenever a same-state plaintiff sneaks into the line."
    },
    "civpro:2": {
      rule: "A defendant may remove a case from state court to federal court only if the federal court could have heard it originally — the plaintiff is master of the complaint. Supplemental jurisdiction (§ 1367) then lets the federal court hear extra claims sharing a common nucleus of operative fact with a claim already properly there — but § 1367(b) bars plaintiffs in pure diversity cases from using it against parties joined under Rules 14, 19, 20, or 24.",
      link: "See a defendant driving a moving truck labeled REMOVAL out of a small state courthouse — but the truck can only pass through a gate shaped exactly like the original case: if the case could not have started in federal court, the gate is bricked up. Behind the truck, extra claims ride in sidecars hitched to the main claim, and the hitch is the common nucleus of operative fact. In a diversity case, one sidecar carrying a Rule 20 party has its hitch sawed off by a judge holding § 1367(b).",
      sub: ["removal", "the removal truck", "a moving truck carrying an entire courtroom — judge, flags, and all — from the state courthouse to the federal one."],
      peg: "Noah himself drives the removal truck, and the claims march two-by-two up the ramp into his ark: the claims that share a nucleus ride together, and the ones § 1367(b) names are left standing in the rain."
    },
    "civpro:3": {
      rule: "Under § 1331 and Mottley, the federal claim must appear on the face of the plaintiff's well-pleaded complaint. An anticipated federal defense or a federal counterclaim never creates federal-question jurisdiction. The narrow doors in are complete preemption and the Grable substantial-federal-issue doctrine.",
      link: "See a plaintiff holding up her complaint like a framed portrait while the judge studies only the painted FACE. Behind the defendant, a giant federal DEFENSE billboard glows and trumpets, and the judge never turns around. A counterclaim cannon fires federal shells from the back of the courtroom and the judge does not even blink: only what is on the face counts.",
      sub: ["well-pleaded complaint", "the portrait's face", "a framed portrait of the complaint — the judge inspects the painted face only, never the wall behind it."],
      peg: "Your Ma holds the portrait up to the judge herself, scolding the defendant: 'You don't get to repaint her picture with your defense, young man.'"
    },
    "civpro:4": {
      rule: "A court may exercise personal jurisdiction over an out-of-state defendant who has minimum contacts with the forum such that the suit does not offend traditional notions of fair play and substantial justice — purposeful availment plus relatedness, tested for reasonableness (International Shoe and its progeny).",
      link: "See a giant shoe — the INTERNATIONAL SHOE — stomping down on a map of Washington state. Out from under its sole crawl thousands of tiny salesmen shaking hands with Washington customers: those are the contacts. The more hands the shoe shakes inside the state, the deeper its footprint sinks into the map. A second shoe that merely hovers over the state, carried there by the stream of commerce, leaves no print at all.",
      sub: ["minimum contacts", "mini handshakes", "thousands of miniature handshakes between the defendant and the forum state — the court counts the handshakes the defendant himself reached out to make."],
      peg: "The giant shoe is made of rye bread, and every handshake inside the state presses another rye crumb into the map — crumbs enough, and the footprint stays."
    },
    "civpro:5": {
      rule: "Specific jurisdiction: the claim must arise out of or relate to the defendant's forum contacts (Ford — relatedness is enough; the contact need not have caused the claim). General jurisdiction: only where the defendant is 'at home' — domicile for a person; incorporation and principal place of business for a corporation (Daimler). Consent by registration survived in Mallory.",
      link: "See two doors into the same courthouse. The SPECIFIC door is a tripwire: it opens only for claims tied to the string the defendant himself tied to the state — a Ford truck that crashed in Montana trips the wire its own Montana sales strung across the state line. The GENERAL door takes a house key: it opens for ANY claim, but only defendants who LIVE in the house — 'at home' — hold a key. A giant German corporation (Daimler) arrives with a suitcase and is waved away from that door.",
      sub: ["general jurisdiction", "the general at the door", "a four-star general standing at the courthouse door: he may hear ANY case, but only over soldiers who live in his own fort — defendants 'at home.'"],
      peg: "A policeman — Peg 5 is LAW — guards both doors: checking tripwires at the specific door and house keys at the general door."
    },
    "civpro:6": {
      rule: "Due process notice must be reasonably calculated, under all the circumstances, to apprise interested parties of the action (Mullane). Rule 4 service: personal delivery; leaving the papers at the defendant's dwelling with a person of suitable age and discretion; delivery to an authorized agent; or a method state law allows. A corporation is served through an officer, a managing or general agent, or an agent authorized to receive service.",
      link: "See a bank trying to notify a thousand beneficiaries by nailing one tiny notice to a post in an empty field — Mullane the judge rips it down and demands letters, door-knocks, and every method aimed at addresses actually known. Then a process server dressed as a waiter in a tux glides in with the summons on a silver tray and hands it directly to the defendant at his own front door: service the way Rule 4 wants it, tray and all.",
      sub: ["service of process", "the serving waiter", "a waiter in a tux delivering the summons on a silver tray under a cloche — lift the lid and there is the complaint."],
      peg: "The waiter balances the silver tray on one gigantic shoe, and the shoe keeps walking until the tray reaches the defendant's own hands."
    },
    "civpro:7": {
      rule: "Venue (§ 1391(b)) lies where any defendant resides if all defendants reside in one state, where a substantial part of the events occurred, or — as a fallback — where any defendant is subject to personal jurisdiction. Section 1404(a) transfers a case for convenience; § 1406 cures improper venue; forum non conveniens dismisses when an adequate foreign forum is far more convenient (the Gilbert factors).",
      link: "See the lawsuit as a cow that must be pastured in the right field: the field where the defendants live, or the field where the accident actually happened. A judge with a lasso (§ 1404) ropes the cow and leads it to a closer, greener pasture for the convenience of parties and witnesses. When the cow stands in a field with no venue fence-posts at all (§ 1406), he must move it or dismiss it. And when the only sensible pasture is in Scotland, he opens the gate and sends the cow overseas — forum non conveniens.",
      sub: ["venue", "the right pasture", "a lawsuit-cow that may graze only in fields the statute fences in — residence, events, or the fallback field."],
      peg: "Peg 7 is COW, and this lecture IS the cow: see her wearing a judge's robe, chewing a map of the United States, mooing at the wrong pasture."
    },
    "civpro:8": {
      rule: "A complaint must state a claim that is plausible on its face (Twombly/Iqbal: disregard conclusory labels, then ask whether the well-pleaded facts plausibly suggest liability). Rule 11 sanctions punish filings that are not well-grounded or are filed for an improper purpose — with a 21-day safe harbor to withdraw the filing. Rule 15 allows amendment once as of course, then by leave freely given, with relation back under Rule 15(c).",
      link: "See a gatekeeper judge holding a PLAUSIBILITY sieve. A complaint is poured through it: bare conclusions ('they conspired!') are gravel that stays on top and gets tossed away; real facts are water that flows through. Behind him, a lawyer who filed a frivolous paper watches it burst into flames under Rule 11 — but a 21-day fire-escape ladder (the safe harbor) lets him yank it back unburned. A late amendment knocks at the gate, the judge waves it in — leave freely given — and stamps it with the original filing date: relation back.",
      sub: ["plausibility", "the sieve test", "a kitchen sieve stamped PLAUSIBLE: facts pour through, conclusions stay on top as gravel."],
      peg: "Ivy grows all over the gatekeeper's sieve, and every leaf is a page of the complaint — only the leaves with real facts written on them grow through the mesh."
    },
    "civpro:9": {
      rule: "Rule 20 joins parties whose claims arise from the same transaction or occurrence and share a common question. Rule 19 requires joinder of a required party — or dismissal if joinder is infeasible and the party is indispensable. Rule 14 impleader lets a defendant bring in a third party who may be liable to the defendant for all or part of the claim — derivative liability only. Rule 24 intervention may be of right or permissive.",
      link: "See a wedding-cake lawsuit. The baker (Rule 20) invites everyone whose claim grew in the same kitchen onto one cake. One guest is the REQUIRED guest (Rule 19): without him the cake collapses, so if he cannot come, the whole party may be called off. The defendant (Rule 14) reaches behind him and drags in the man who sold him the bad flour — 'if I pay, he pays me' — chaining him to the cake by the ankle. A stranger (Rule 24) knocks at the door holding his own slice at stake, asking to be let in.",
      sub: ["impleader", "I'm-pleading-him-in", "the defendant turning around mid-trial and pleading a third man INTO the case by the collar: 'I'm pleading him in, because the debt is really his.'"],
      peg: "A swarm of bees in tiny suits storms the courtroom demanding to be joined — each bee stings the caption until its name is added."
    },
    "civpro:10": {
      rule: "Rule 23(a) requires numerosity, commonality, typicality, and adequacy. The class must then fit a Rule 23(b) category: (b)(1) limited fund or inconsistent judgments; (b)(2) injunctive or declaratory classes; (b)(3) damages classes, which additionally require predominance and superiority, plus notice and a right to opt out. Under Wal-Mart v. Dukes, commonality needs a common contention capable of classwide resolution.",
      link: "See a single named plaintiff as the tip of an iceberg: below the waterline, ten thousand identical plaintiffs hold hands. The judge walks the line with four stamps — NUMEROUS? COMMON? TYPICAL? ADEQUATE? — stamping each one on the ice. For a (b)(3) damages class he also hands every member a paper airplane labeled OPT-OUT and watches it fly out of a giant mailbox: that is the notice. If individual questions outweigh the common ones, the iceberg cracks apart — no predominance.",
      sub: ["predominance", "pre-DOMINANCE", "a heavyweight wrestler named COMMON QUESTIONS pinning a featherweight named INDIVIDUAL QUESTIONS to the mat — the common must outweigh the individual."],
      peg: "The judge counts the class on his toes, and when he runs out of toes — too numerous to join one by one — numerosity is satisfied and he laughs."
    },
    "civpro:11": {
      rule: "Rule 26(b)(1): discovery reaches nonprivileged matter relevant to any party's claim or defense and proportional to the needs of the case. Hickman work product protects materials prepared in anticipation of litigation; opinion work product — counsel's mental impressions — is nearly absolute. Rule 37 sanctions police discovery failures, and Rule 37(e) governs lost ESI: negligent loss draws curative measures; only intent to deprive supports an adverse inference or dismissal.",
      link: "See two lawyers fishing in a huge lake labeled DISCOVERY with a net marked RELEVANT + PROPORTIONAL — the net hauls in everything about the claims, while a rival boat marked PRIVILEGE sails untouchable through the middle of the lake. On one boat, a lawyer's private notebook (his mental impressions) sits in a safe no crane can lift: opinion work product. When a sailor 'loses' a hard drive overboard, the judge asks one question: did it slip (curative patch), or did you THROW it (the whole case sinks — adverse inference)?",
      sub: ["work product", "the locked notebook", "a lawyer's notebook with a padlock the size of a door — the facts inside can often be re-fished elsewhere, but his thoughts stay locked."],
      peg: "A tiny tot in a sailor suit captains the discovery boat, dragging the relevance net behind him and saluting the untouchable privilege ship as it passes."
    },
    "civpro:12": {
      rule: "Summary judgment (Rule 56): judgment is proper when there is no genuine dispute of material fact, viewing the evidence in the light most favorable to the nonmovant (Celotex/Anderson). JMOL (Rule 50) applies the same standard during and after trial, and the motion must be renewed after the verdict (Rule 50(b)) to preserve sufficiency review. The Seventh Amendment preserves jury trial for legal claims, and legal issues go to the jury first (Beacon Theatres).",
      link: "See a judge at a toll booth labeled NO GENUINE DISPUTE. A case-carrying truck tries to pass: if its cargo is real, disputed facts — crates rattling and arguing with each other — the barrier stays down and the truck rolls on to the jury. If the cargo is empty air and speculation, the barrier lifts and the case ends at the booth: summary judgment. After the jury speaks, the same booth reopens for JMOL — but only for drivers who also stopped at the booth BEFORE the verdict, because the Rule 50(a) motion is what preserves the right to renew it.",
      sub: ["summary judgment", "summer judgment", "a judge in sunglasses and a beach shirt ending the fight before the trial season even starts — because there is nothing real left to fight about."],
      peg: "The toll-booth barrier is a giant tin can lid that clangs down on empty cases and refuses to lift for rattling, genuinely disputed ones."
    },
    "civpro:13": {
      rule: "Appeals lie from final decisions (§ 1291) — decisions that end the litigation on the merits. The collateral order doctrine (Cohen) allows immediate appeal of an order that conclusively determines a disputed question, resolves an important issue separate from the merits, and would be effectively unreviewable on appeal from the final judgment; qualified immunity is the classic example. Other doors: § 1292(b) certified interlocutory appeal, Rule 54(b), and mandamus.",
      link: "See a courthouse with ONE grand exit door labeled FINAL JUDGMENT, guarded by a tombstone-faced clerk: nobody leaves until the whole case is buried. But hidden in the wall is a tiny cat-flap — the collateral order doctrine. Only three things fit through it: a question already conclusively decided, an issue important and separate from the merits, and a right that would rot away unreviewable if it had to wait. A qualified-immunity shield squeezes through the flap, squeaking.",
      sub: ["collateral order", "the cat-flap order", "a tiny cat-flap beside the courthouse's grand door — an order sneaks out early only if it is separate, settled, and would die waiting."],
      peg: "The tombstone clerk stamps each finished case with its name and date, and waves away every appeal that knocks before the stone is set."
    },
    "civpro:14": {
      rule: "Claim preclusion (res judicata): a valid, final judgment on the merits bars the same claim — judged by the transactional nucleus of fact — between the same parties or their privies, including claims that could have been raised. Issue preclusion (collateral estoppel): an issue actually litigated and necessarily decided in a prior action, where the party had a full and fair opportunity to litigate, binds that party in a later suit.",
      link: "See a giant tire rolling down a road, flattening two paper dolls. The first doll (the CLAIM) is flattened forever: judgment entered, the whole transaction is roadkill — even the arguments nobody bothered to lay on the road. The second doll (the ISSUE) is flattened only where the tire actually touched: the exact patch that was litigated and necessary to the first judgment. A new doll standing off the road — an issue never litigated — waves, untouched.",
      sub: ["res judicata", "the judged race", "a footrace with a finish-line ribbon stamped DECIDED: once you have run that race to judgment, you may never run it again — same claim, same parties."],
      peg: "Peg 14 is TIRE, and this lecture IS the tire: picture it rolling over your first lawsuit and ironing it flat — anything under that tire can never be stood back up."
    },
    "civpro:15": {
      rule: "In diversity, federal courts apply state substantive law and federal procedural law (Erie). If a valid Federal Rule is on point and really regulates procedure, apply the Rule (Hanna, applying the Sibbach test). If no Rule is on point, run Erie's twin aims — would ignoring state law encourage forum shopping or inequitable administration of the laws? — informed by the outcome-determinative flavor of Guaranty Trust and balanced against federal interests under Byrd.",
      link: "Start from the Erie picture already in this app: the federal judge putting down his own book and reaching for the giant STATE LAW book. Now add Hanna's twist. On the judge's own desk sits a slim FEDERAL RULES book, glowing. When the glowing book has a rule exactly on point, he MUST use his own book. When it does not, he raises two flags and asks the twin questions: would using my book make lawyers sprint across the street to federal court (forum shopping)? Would the same case end differently on each side of the street (inequitable administration)? If either flag flies, the state book wins.",
      sub: ["Erie", "eerie", "a ghost train rolling out of a Pennsylvania rail yard at night, with Tompkins walking the path beside the tracks — the ghost of 'federal general common law' dissolves, and only state law remains standing."],
      peg: "The judge wipes his hands on a towel woven half from state cloth and half from federal cloth, and checks which half the problem is written on."
    },
    "civpro:16": {
      rule: "Rule 60(b) reopens a final judgment only on listed grounds: mistake, newly discovered evidence, or fraud (one-year limit); a void judgment or a satisfied judgment, and the catch-all of Rule 60(b)(6) — extraordinary circumstances only — within a reasonable time. Rule 65: a TRO issues on a showing of immediate, irreparable harm and lasts only days; a preliminary injunction requires likelihood of success on the merits, likely irreparable harm, a favorable balance of equities, and consistency with the public interest (Winter).",
      link: "See a finished judgment served as a dish at a banquet — set, plated, cold. Rule 60(b) is the one waiter allowed to send a dish back to the kitchen, and only for the six complaints pinned to his apron; 'the soup is merely wrong' is not on the list. Next door, a fire breaks out (irreparable harm). The TRO is a fire extinguisher grabbed in seconds and good for fourteen days. The preliminary injunction is the fire marshal's order keeping the building closed until trial, issued only after a real hearing.",
      sub: ["preliminary injunction", "the fire marshal's order", "an order that freezes everything in place until trial — not deciding who wins, just keeping the building from burning down first."],
      peg: "Peg 16 is DISH, and the banquet dish IS the judgment: see the waiter balancing it, refusing every send-back that is not on his six-item list."
    },
    "civpro:17": {
      rule: "In a case founded only on diversity, § 1367(b) denies supplemental jurisdiction over claims by plaintiffs against persons made parties under Rules 14, 19, 20, or 24, and over claims by persons joined as Rule 19 plaintiffs or intervening as Rule 24 plaintiffs, when exercising it would be inconsistent with complete diversity. Under Allapattah, once one plaintiff satisfies the amount in controversy, co-plaintiffs with smaller claims may piggyback — the statutory bar targets citizenship-destroying joinder, not the amount.",
      link: "See a thumbtack pinning a third-party defendant to the lawsuit. A plaintiff rushes to pin her own claim onto the tacked man, and a giant hand labeled § 1367(b) slaps hers away: in a diversity case, plaintiffs may not use the defendant's tack to hang claims that would wreck complete diversity. But beside her, a tiny co-plaintiff whose claim is too small climbs onto a tall co-plaintiff's shoulders (Allapattah) and rides over the $75,000 fence legally.",
      sub: ["supplemental jurisdiction", "the supplement bottle", "an extra vitamin bottle glued onto a lawsuit — the extra claims ride along only while the glue (the common nucleus) holds and § 1367(b) does not peel them off."],
      peg: "Peg 17 is TACK: the thumbtack pins the whole multiparty mess to the corkboard — see the plaintiffs' claims bouncing off the tack whenever they would break diversity."
    },
    "civpro:18": {
      rule: "Rule 37(e): when ESI that should have been preserved is lost because a party failed to take reasonable steps, and it cannot be restored or replaced, the court may order measures no greater than necessary to cure the prejudice. Only on a finding that the party acted with intent to deprive may the court presume the lost information was unfavorable, instruct the jury it may or must so find, or dismiss. Rule 26(a)(2): a retained expert must deliver a written report — opinions, bases and reasons, data considered, qualifications, and compensation; non-retained witnesses such as treating physicians give a summary disclosure instead.",
      link: "See a dove released over a flooded server room, carrying the deleted emails in its beak. The judge asks the dove one question: did the emails drown by accident — a party who left the window open in a storm — or were they drowned on purpose, a party holding the cage underwater? Careless loss gets a patch and a bandage. Deliberate drowning gets the whole flock presumed guilty: adverse inference. On the witness stand next door, the retained expert wheels in a filing cabinet labeled REPORT, every opinion tagged with its reasons — while the treating doctor carries only a postcard: the summary disclosure.",
      sub: ["spoliation", "the spoiled evidence", "a carton of milk labeled EVIDENCE, left to spoil after a duty to refrigerate (preserve) attached — the fight is over whether it spoiled, or was poured out."],
      peg: "The dove circles the server room twice — once for the lost data, once for the expert's report — and lands only when both are accounted for."
    },
    "civpro:19": {
      rule: "The defenses of lack of personal jurisdiction, improper venue, insufficient process, and insufficient service of process — Rule 12(b)(2) through (5) — are waived if not raised in the party's first Rule 12 motion or responsive pleading: use them first or lose them. Failure to state a claim (12(b)(6)) and failure to join a Rule 19 party (12(b)(7)) survive until trial. Lack of subject-matter jurisdiction (12(b)(1)) may be raised at any time, even on appeal.",
      link: "See a bathtub with four rubber ducks labeled PJ, VENUE, PROCESS, SERVICE. The defendant must fish all four out in his FIRST grab or they dissolve in the water: waiver. Two bigger ducks — FAILURE TO STATE A CLAIM and MISSING PARTY — are made of wood, and float back up at trial no matter what. And at the bottom of the tub sits a lead anchor labeled SMJ: it can be hauled up at any moment, even years later on appeal, and it sinks the whole case whenever it surfaces.",
      sub: ["waiver", "waving goodbye", "a defendant waving goodbye to his own defenses — the ones he did not raise first sail away down the river, waving back."],
      peg: "Peg 19 is TUB: the bathtub holds the whole matrix — four dissolving ducks, two wooden ducks, one lead anchor."
    },
    "civpro:20": {
      rule: "Rule 15(c): an amendment relates back when it asserts a claim or defense arising from the same conduct, transaction, or occurrence as the original pleading. For an amendment that changes a party, the new party must also have received notice within the Rule 4(m) service period, and must have known or should have known the action would have been brought against it but for a mistake concerning the proper party's identity. Krupski: the inquiry is what the new party knew or should have known — not the plaintiff's diligence.",
      link: "See a plaintiff who sued the wrong twin: she served 'Costa the ship' when she meant 'Costa the company.' The right twin stood behind a curtain the whole time, watched the service, read the complaint, and knew perfectly well the arrow was meant for him (Krupski). The judge takes the amendment — swapping the twins' name tags — and stamps it with the ORIGINAL filing date in giant red ink: relation back, because the mistake was about identity, not strategy.",
      sub: ["relation back", "the time-travel stamp", "a rubber stamp that prints the original filing date on a brand-new page — the amendment travels back in time to the day the case began."],
      peg: "The right twin has a huge nose and was sniffing around the original complaint the whole time — he KNEW. The relation-back stamp lands right on his nose."
    },
    "civpro:21": {
      rule: "The Class Action Fairness Act (§ 1332(d)) gives federal jurisdiction over class actions with minimal diversity — any one plaintiff diverse from any one defendant — at least 100 class members, and more than $5,000,000 in controversy in the aggregate. The home-state and local-controversy exceptions send genuinely local cases back to state court, one mandatory and one discretionary.",
      link: "See a fishing net hauled up by a federal crane: inside flop one hundred little fish (the 100 class members) and five million dollars in wet bills. The net needs only ONE fish from a different pond than ONE fisherman — minimal diversity: a single out-of-state plaintiff is enough to open the federal gate. But when nearly all the fish and all the fishermen come from the same home pond, the crane lowers the net back into state water: the home-state exception.",
      sub: ["minimal diversity", "mini-mal diversity", "the smallest diversity that can exist — one single diverse pair in a sea of a hundred plaintiffs is enough under CAFA."],
      peg: "Peg 21 is NET, and the net itself is the picture: see it bulging with a hundred fish and five million dollars, hoisted over the federal courthouse wall."
    },
    "civpro:22": {
      rule: "A stakeholder facing multiple claims to a single fund may interplead the claimants and exit. Rule 22 interpleader needs ordinary subject-matter jurisdiction — typically complete diversity between stakeholder and claimants and more than $75,000. Statutory interpleader (§ 1335) is far easier: minimal diversity between any two claimants, only $500 in controversy, and deposit of the fund with the court — backed by nationwide service under § 2361.",
      link: "See a nun holding a single pot of money while a crowd of claimants circles her, each waving a claim to the whole pot. She does not care who wins. She sets the pot on the court's altar — the deposit — folds her hands, and walks out of the lawsuit entirely, leaving the claimants to fight each other. Under the statute her pot needs only $500 in it and two claimants from different states. Under Rule 22 she needs the full regalia: complete diversity and $75,000.",
      sub: ["interpleader", "enter-pleader", "the stakeholder ENTERING the courtroom only to plead: 'Not mine to decide — here is the fund; let the claimants plead against each other.'"],
      peg: "Peg 22 is NUN: the nun with the money pot — picture her depositing it and gliding out while the claimants' shouting fades behind the closing door."
    },
    "civpro:23": {
      rule: "Nonmutual offensive issue preclusion: a plaintiff who was not a party to the first action invokes an issue decided there against a defendant who was. Parklane Hosiery permits it only subject to fairness: the plaintiff could not easily have joined the first action; the defendant had every incentive to litigate the first action fully; there are no inconsistent prior judgments; and the second action affords procedural opportunities unavailable in the first that could produce a different result.",
      link: "See a second plaintiff arriving at a finished courtroom holding a NAME tag that is not his: he tries to pin the first jury's finding — 'the drug was defective' — onto his new lawsuit like a borrowed medal. The judge inspects the medal with four questions. Could you have joined the first fight? Did the defendant fight the first one at full strength? Are there other medals saying the opposite? Was the first fight fair? Only then does the borrowed NAME tag stick.",
      sub: ["nonmutual", "the borrowed medal", "wearing a medal you did not win, from a race you did not run — allowed only when the loser ran his hardest the first time."],
      peg: "Peg 23 is NAME: the name tag itself — see it peeled off the first case file and pressed onto the second, while the judge checks it four times."
    },
    "civpro:24": {
      rule: "The synthesis skill: run every Civil Procedure problem through the gates in sequence — subject-matter jurisdiction first (can this court hear it at all?), then personal jurisdiction, notice and service, venue, pleadings, joinder, discovery, disposition, preclusion, and Erie — because a defect at any gate ends the analysis there.",
      link: "See Nero, the Roman emperor, working as an airport-security chief, walking a lawsuit through ten scanners in a row, each labeled with one doctrine. The suitcase that beeps at scanner one (no SMJ) never reaches scanner ten (Erie): the chief stamps the file at the FIRST beep and sends it home. The exam's integrated question sets hide the beep inside client emails and intake notes — your job is to walk the line in order and hear it.",
      peg: "Peg 24 is NERO: the emperor-chief wears a laurel wreath and carries a metal detector, humming the order as he walks: power over the case, power over the person, notice, place, papers, parties, proof, ending, effect, Erie."
    },
    "civpro:25": {
      rule: "New York's CPLR Article 2 sets a limitations period for each claim type. The borrowing statute (CPLR 202) makes a claim that accrued outside New York, brought by a nonresident, borrow the SHORTER of New York's period and the period of the place where the claim accrued. Tolls include infancy and insanity (CPLR 208) and discovery-based accrual for specific claims such as toxic exposure (CPLR 214-c).",
      link: "See a nail being hammered into a calendar: every claim gets nailed to its deadline day. A claim that wandered in from another state is handed TWO calendars and must live by the shorter one — the borrowing statute drives the nail into the earlier hole. A child's claim wears a helmet (the infancy toll): the hammer hangs frozen mid-swing until the child turns eighteen.",
      sub: ["borrowing statute", "the borrowed calendar", "a claim borrowing its neighbor's shorter calendar — and being held to the earlier deadline it borrowed."],
      peg: "Peg 25 is NAIL: the nail in the calendar — see the borrowed claim nailed down on the earlier of the two dates, squeaking."
    },
    "civpro:26": {
      rule: "New York general jurisdiction (CPLR 301) rests on presence — for a corporation, doing business in New York with continuity and system. The long-arm statute (CPLR 302(a)) reaches a nondomiciliary who transacts business in New York, commits a tortious act in New York, commits a tortious act outside New York causing injury inside it (with the statute's added contacts), or owns, uses, or possesses real property in New York. But § 302(a)(2) and (a)(3) expressly exclude defamation claims.",
      link: "See New York as a giant bear trap with a notch cut in its rim for each long-arm hook. A business deal transacted in New York snaps the trap. A punch thrown in New York snaps it. A punch thrown in Ohio that breaks a nose in Buffalo snaps it too — if the thrower regularly does business here or earned substantial revenue here. But a libel slips through a notch deliberately left smooth: defamation claims slide off the trap entirely, because § 302 excludes them.",
      sub: ["long-arm", "the long arm", "New York's arm stretching across state lines to grab a defendant's collar — but only by the grips the statute lists."],
      peg: "Peg 26 is NOTCH: count the notches in the trap's rim as the defendant is pulled in — transact, tort-here, tort-there-injury-here, property."
    },
    "civpro:27": {
      rule: "CPLR 308: service on a natural person is by personal delivery; or by delivering the papers to a person of suitable age and discretion at the dwelling or place of business AND mailing a copy (deliver-and-mail, with filing to complete it); or by court-ordered service; or by 'nail and mail' — affixing to the door and mailing — only after due diligence. A New York action is commenced by filing, and a summons with notice states the nature of the action and the relief sought when no complaint is served with it.",
      link: "See a process server stretching his neck around a defendant's locked gate. First he knocks for personal delivery. Then he hands the papers to the defendant's teenage son at the house and mails a second copy: deliver-and-mail. Only after three honest knocks on different days — due diligence — may he NAIL the summons to the door and mail the copy: the famous nail-and-mail. And the nail counts only because the neck stretched first.",
      sub: ["nail and mail", "the nail in the door", "a summons nailed to the defendant's door with a twin copy in the mailbox — allowed only after real, documented attempts to hand it over."],
      peg: "Peg 27 is NECK: the server's giraffe neck, stretching over the gate with the summons in its teeth, counting its knocks — one, two, three — then the nail."
    },
    "civpro:28": {
      rule: "CPLR 3211(a) lists the grounds for dismissal — including documentary evidence, lack of jurisdiction, and failure to state a cause of action. A party generally gets only ONE such motion (the single-motion rule), and the court may treat the motion as one for summary judgment on notice to the parties. Unlike federal practice, orders deciding many interlocutory motions are appealable to the Appellate Division as of right (CPLR 5701).",
      link: "See a defendant holding ONE knife — the single 3211 motion. He gets one swing, so he tapes every blade he has onto that single handle: documentary evidence, no claim, no jurisdiction — because there is no second swing. And when the judge rules, the loser does not wait for the war to end: a staircase spirals straight up from the motion room to the Appellate Division — appeal as of right.",
      sub: ["the single-motion rule", "the one-swing knife", "one knife, one swing — every ground must be on the blade, because CPLR 3211 gives a party only one such motion."],
      peg: "Peg 28 is KNIFE: the single knife with many blades taped to one handle, swinging once beneath the chandelier of the Appellate Division."
    },
    "civpro:29": {
      rule: "Exam execution for Civil Procedure: on select-two items, eliminate down to the two answers the doctrine actually supports; on integrated question sets, mine the documents first — the emails, intake notes, and docket entries carry the jurisdictional and procedural facts — before reading the calls of the question.",
      link: "See a door knob shaped like a gavel: behind the door is the exam room. The knob turns only for the candidate who checks the documents first. The docket sheet whispers the filing date (timeliness). The intake memo whispers the client's domicile (diversity). The email chain whispers who was served, and how. Turn the knob with those whispers in your ears, and the questions answer in the order the doctrines taught you.",
      peg: "Peg 29 is KNOB: your hand on the gavel-knob — feel the whole Civil Procedure course as one door: power, person, notice, place, papers, parties, proof, ending, effect, Erie."
    },
    "contracts:1": {
      rule: "For a mixed deal, the predominant purpose of the transaction decides the governing law: the common law for services, land, and employment; UCC Article 2 for sales of goods — whose Statute of Frauds bites at $500. The two regimes differ on the mirror-image rule, firm offers, and the battle of the forms, so the choice of law is often the whole case.",
      link: "See a fork in a road shaped like a giant necktie. The left fork is paved with marble (the common law — services, land, employment). The right fork is a loading dock stacked with crates (the UCC — goods). A truck carrying both crates and a driver-for-hire stops at the fork while a weighmaster weighs which load is HEAVIER — the predominant purpose — and waves the truck down the heavier side.",
      sub: ["predominant purpose", "the heavier load", "a scale weighing the goods against the services inside one deal — the heavier side picks the law."],
      peg: "The fork itself is the necktie: its knot is the scale, one tail marble, one tail crates."
    },
    "contracts:2": {
      rule: "Assent is judged objectively — by what a reasonable person would understand from the words and conduct, not by secret intent (Lucy v. Zehmer). An offer needs sufficiently definite terms and must communicate a power of acceptance; it terminates by revocation, rejection, counteroffer, lapse, death, or destruction of the subject matter. Advertisements are invitations to deal, not offers, unless they are definite and limited enough to leave nothing open (Lefkowitz).",
      link: "See Noah at a market stall shouting offers into the crowd — but only the offers written on stone tablets (definite terms) create a power of acceptance; the ones printed on party balloons ('great deals!') pop as mere invitations. A joker (Zehmer) scribbles a farm sale on a napkin while drunk, and the law reads the NAPKIN, not his laughing mind. Each stone offer carries a candle: a counteroffer blows it out, a rejection blows it out, time blows it out.",
      sub: ["mutual assent", "the outside handshake", "two actors shaking hands on a stage while their real thoughts float in thought-bubbles the law refuses to read — assent lives on the outside."],
      peg: "Noah holds the stone-tablet offer in one hand and a candle in the other — watch which wind blows the candle out; that wind is the termination."
    },
    "contracts:3": {
      rule: "At common law an acceptance must mirror the offer. The mailbox rule makes an acceptance effective on dispatch, while revocations and rejections count on receipt; under an option contract the mailbox rule switches off and acceptance counts on receipt. UCC § 2-207: a definite, seasonable acceptance is still an acceptance even with additional terms; between merchants the additional terms enter the contract unless they materially alter it, the offer expressly limits acceptance to its own terms, or objection was already made — and directly conflicting terms knock each other out.",
      link: "See your Ma at a mailbox. She drops the acceptance letter in and — POOF — the contract exists the second the letter leaves her fingers (dispatch), while a rejection letter travels slowly and counts only when read. But when she holds an OPTION — a paid promise to keep the offer open — the mailbox magic is switched off and everything counts on arrival. In the merchants' warehouse next door, two forms battle: the acceptance form throws extra terms like paper punches, and the extra terms that survive get taped onto the contract — unless they materially alter it; those get knocked out cold.",
      sub: ["mailbox rule", "the magic mailbox", "a mailbox that stamps CONTRACT FORMED on an acceptance the instant it is dropped in — but only while no option contract holds the offer."],
      peg: "Ma herself at the mailbox: one hand on an acceptance (instant on dispatch), the other holding an option receipt that freezes the magic."
    },
    "contracts:4": {
      rule: "Consideration is a bargained-for exchange: a benefit to the promisor or a detriment to the promisee, sought in exchange for the promise. Past consideration is no consideration, and the pre-existing duty rule voids a modification promised for doing what one already owes (Stilk; Foakes) — while UCC § 2-209 needs no new consideration for a good-faith modification. Promissory estoppel (Restatement § 90) enforces a promise that foreseeably induces detrimental reliance, to the extent justice requires.",
      link: "See a loaf of rye bread on a scale: a promise rises only when something is placed on the other pan — the bargain. A sailor already owed his voyage demands extra gold mid-storm just to finish sailing; the captain's promise drops straight through the scale: no new weight (pre-existing duty). Then a grandfather promises his grandson money to stop smoking (Hamer v. Sidway): the boy's forbearance is real weight, and the scale balances. Last, a subcontractor's bid lands on a general contractor who builds his entire bid on top of it — the scale is gone, but a giant ESTOPPEL hand slams down and holds the promise in place anyway.",
      sub: ["consideration", "the other pan of the scale", "nothing is an enforceable promise until something bargained-for lands on the other pan of the scale."],
      peg: "Peg 4 is RYE, and the rye loaf IS the scale's first weight — see it thud onto the pan every time a real bargain is struck."
    },
    "contracts:5": {
      rule: "The Statute of Frauds requires a signed writing for MYLEGS: contracts in consideration of Marriage; contracts not performable within one Year; interests in Land; promises by an Executor; Goods of $500 or more (UCC § 2-201); and Suretyship promises. Exceptions include part performance for land, admission in pleadings or testimony, and specially manufactured goods. Under § 2-201(2), a signed written confirmation between merchants binds the recipient who has reason to know its contents and does not object in writing within 10 days.",
      link: "See a policeman guarding a gate shaped like a giant pair of legs — MYLEGS — each leg stamped with one category. Handshake deals try to sneak through and bounce off unless they carry a signed writing. Two merchants stroll through a side door: one mails a confirmation memo, and the other's silence is stamped RECEIVED = BOUND by a clock on the gate that ticks for exactly ten days.",
      sub: ["Statute of Frauds", "the statue of frauds", "a stone statue of a fraudster frozen mid-handshake, holding a sign: SOME DEALS MUST BE IN WRITING — a statue, not a statute book."],
      peg: "Peg 5 is LAW: the policeman IS the guard at the MYLEGS gate — hear his boots as he checks every deal for its writing."
    },
    "contracts:6": {
      rule: "Mutual mistake about a basic assumption that materially affects the exchange can make the contract voidable (Sherwood's barren cow); a unilateral mistake generally cannot, unless the other party knew or had reason to know, or the error is clerical. Misrepresentation — fraudulent or material — makes the contract voidable by the misled party. Duress (an improper threat leaving no reasonable alternative) and undue influence also void the contract. Unconscionability requires both procedural unfairness (no meaningful choice) and substantive unfairness (oppressive terms) — Williams v. Walker-Thomas.",
      link: "See a shoe store where every shoe hides a defense. One shoe is a cow in disguise (Sherwood): buyer and seller both believed the cow was barren; when she turns out to be pregnant, the very subject of the deal was mutually mistaken. A second shoe is squeezed in a vice until the buyer signs (duress). A third shoe's price tag grows extra zeros while the buyer is not looking, and the fine print keeps breeding new charges (Walker-Thomas) — the judge stomps that shoe flat: unconscionable.",
      sub: ["unconscionability", "the conscience-less contract", "a contract with no conscience at all — a grinning contract in a top hat picking a poor buyer's pockets under its fine print."],
      peg: "Peg 6 is SHOE, and the shoe store itself is the picture: every formation defense is a shoe on its shelves, and you try them on one by one."
    },
    "contracts:7": {
      rule: "The parol evidence rule bars extrinsic evidence that contradicts a fully integrated writing. A partially integrated writing may be supplemented — never contradicted — by consistent additional terms. The rule never bars evidence of later modifications, of defenses to formation, of the meaning of an ambiguous term, or (under the UCC) of course of performance, course of dealing, and usage of trade.",
      link: "See a cow — the written contract — standing in a fenced pasture labeled THE FOUR CORNERS. Outside the fence, a flock of parrots (PAROL evidence) squawks the parties' earlier promises, trying to fly in. If the fence is complete (total integration), every parrot bounces off. If a gate stands open (partial integration), parrots carrying CONSISTENT extra terms may land — but any parrot contradicting the cow gets pecked away. Parrots about fraud and about later deals fly through a separate, always-open gate.",
      sub: ["parol evidence", "parrot evidence", "parrots repeating everything said before the writing was signed — the rule decides which parrots may land inside the fence."],
      peg: "Peg 7 is COW: the cow in the pasture IS the final writing — count the parrots it lets in; the fence's completeness is the whole case."
    },
    "contracts:8": {
      rule: "An express condition must be strictly satisfied. A constructive condition — the implied order of performance — is satisfied by substantial performance, and whether a breach is material is judged by the Jacob & Youngs factors: the benefit the injured party received, the adequacy of compensation, the extent of performance, the hardship on the breaching party, and willfulness. Contracts for goods flip the default: the UCC's perfect tender rule (§ 2-601), tempered by cure and the installment-contract rules.",
      link: "See the house from Jacob & Youngs: the owner demanded Reading pipe; the builder installed Cohoes pipe of identical quality, hidden inside the walls. The owner screams 'tear out the walls!' The judge climbs the ivy on the house, inspects, and rules: the performance is substantial, the difference is a few dollars of damages — the brand condition was constructive, not express. Next door, a goods buyer holds a magnifying glass over a single shirt (perfect tender): one wrong button and he may reject the whole shipment — but the seller gets a chance to cure with a new shirt.",
      sub: ["substantial performance", "the almost-finished house", "a house missing only a nameplate — built, livable, and worth nearly the whole price: performance substantial enough that damages, not forfeiture, follow."],
      peg: "Ivy grows over the hidden pipes of the Jacob & Youngs house — what the ivy covers, the court weighs by benefit received, not by brand name."
    },
    "contracts:9": {
      rule: "An unequivocal and definite refusal to perform before the due date is an anticipatory repudiation: the innocent party may treat it as a breach at once, or urge performance and wait — but the repudiation may be retracted until the other side materially relies or treats it as final. Mere insecurity is not repudiation: demand adequate assurance (UCC § 2-609; Restatement § 251), and failure to give it becomes the repudiation. Hochster v. De La Tour: the courier hired for a future tour could sue immediately when told his services were not needed.",
      link: "See a beekeeper (the promisor) shouting through a megaphone in May: 'I will NOT deliver your bees in June!' The buyer treats the shout itself as the breach and buys bees elsewhere that very day — Hochster's courier, suing before the tour date. But when the keeper merely mumbles and his hives look shaky, the buyer may not sue: he may only demand a written promise with teeth (adequate assurance) — and silence after that demand turns into the shout.",
      sub: ["repudiation", "the shouted refusal", "a promisor shouting his refusal through a megaphone before performance is even due — the shout itself is the breach."],
      peg: "Peg 9 is BEE: the bees swarm out of the hive spelling NO in the sky the moment the repudiation is shouted — before June ever arrives."
    },
    "contracts:10": {
      rule: "Performance is excused when a supervening event destroys the subject matter or the means of performance (objective impossibility — Taylor v. Caldwell's burned music hall), or renders performance impracticable through extreme and unreasonable difficulty (UCC § 2-615), or wholly frustrates the contract's principal purpose known to both parties (Krell v. Henry — the room rented to watch a coronation that never happened). Mere increased cost or a market shift never excuses.",
      link: "See ten toes as ten pillars holding up a contract stage. A fire burns the music hall to ash (impossibility — the subject matter is gone and the stage collapses). A flood makes delivering the goods cost a hundred times the price (impracticability — the pillars crack but stand until the burden is truly extreme). And a king's coronation parade is cancelled: the rented balcony room still exists and the rent is still payable in coin — but the PURPOSE the room was rented for has vanished, and the pillars dissolve into confetti (frustration).",
      sub: ["frustration of purpose", "the cancelled parade", "renting a balcony to watch a parade that never comes — the room is fine, the rent is real, but the reason is gone."],
      peg: "Your ten toes are the pillars — feel which one is burned (impossibility), which one is cracked (impracticability), and which one turns to confetti (frustration): each toe is a different excuse."
    },
    "contracts:11": {
      rule: "Expectation damages put the innocent party where performance would have put him — limited by foreseeability (Hadley v. Baxendale), certainty, and mitigation. Reliance damages restore the pre-contract position. Restitution prevents the breaching party's unjust enrichment. Liquidated damages are enforceable only if, judged at contracting, they are a reasonable forecast of a loss that is difficult to prove — otherwise they are an unenforceable penalty.",
      link: "See a tot with three measuring cups. The biggest cup (EXPECTATION) he fills to the level the finished contract would have reached — but he may pour only what the breaching party could foresee at the start: in Hadley, the mill shaft's lost profits stay in the jug because the carrier never knew the mill was stopped. The second cup (RELIANCE) pours back exactly what was spent. The third (RESTITUTION) tips the defendant's pockets upside down. A fourth cup, labeled LIQUIDATED, has a line drawn on it at signing: filled to the line, it holds; filled to overflowing as punishment, the judge pours it out — a penalty.",
      sub: ["expectation damages", "the expected cup", "the cup filled to where performance would have put you — and no higher than the breaching party could have foreseen when you both signed."],
      peg: "Peg 11 is TOT: the tot with his measuring cups — he is small, but every damages question in Contracts is measured in his kitchen."
    },
    "contracts:12": {
      rule: "An intended beneficiary — a creditor or donee beneficiary, as in Lawrence v. Fox — may enforce the promise; an incidental beneficiary may not. The beneficiary's rights vest when he assents, sues, or detrimentally relies. Contract rights are assignable unless assignment would materially change the obligor's burden or the contract bars it. Duties are delegable unless the obligor has a substantial interest in personal performance (skill, judgment, trust) — and the delegator remains liable unless a novation discharges him.",
      link: "See a tin-can telephone line. Lawrence lends money to Holly, who promises to pay Fox. Fox, a stranger holding the third can, can sue on a promise he never made, because the line was strung FOR him — the intended beneficiary. The neighbor listening through the wall (incidental) gets nothing. The can is then handed to a new holder (assignment) and the string still works. The speaker hands his speaking duty to a substitute (delegation) but stays standing behind him, still responsible — unless everyone agrees to let him walk away: novation.",
      sub: ["intended beneficiary", "the third can on the string", "the person the promise was strung for — he may enforce it; the eavesdropper at the wall may not."],
      peg: "Peg 12 is TIN: the tin-can telephone — Lawrence, Holly, and Fox on one string; hear Fox's voice come through a promise he never spoke."
    },
    "contracts:13": {
      rule: "The synthesis run: governing law, formation, defenses, terms, performance and excuse, breach, remedies — in that order — with New York's General Obligations Law laid over the top: GOL § 5-701 (the state Statute of Frauds, including the one-year and suretyship provisions), § 5-1103 (a contract that bars oral modification can be changed only by a signed writing), and § 5-321 (exculpatory clauses in real-property leases are void).",
      link: "See a tombstone in a New York cemetery engraved as a contract's gravestone, with the letters G-O-L chiseled deep into the stone. A landlord tries to bury his negligence under an exculpatory clause carved at the bottom — the stone cracks straight across that line (§ 5-321: void). A party waves an oral modification at the stone; the stone demands a signed writing before any carving changes (§ 5-1103).",
      sub: ["General Obligations Law", "the GOL-den stone", "New York's own contract rules carved in stone — GOL — standing over the handshake deals buried beneath it."],
      peg: "Peg 13 is TOMB: the tombstone itself — every New York contract question in this lecture is answered by reading what is carved on it."
    },
    "contracts:14": {
      rule: "UCC § 2-205: a merchant's signed written firm offer is irrevocable for the time stated — up to three months — without any consideration. UCC § 2-403: entrusting goods to a merchant who deals in goods of that kind gives the merchant the power to transfer all the entruster's rights to a buyer in the ordinary course of business.",
      link: "See a tire shop. The merchant signs a firm offer and the tire is bolted to the ground: no revocation can roll it away for up to three months, no consideration needed — the signature is the bolt. In the same shop, a customer leaves his own tires for repair (entrusting). The merchant sells them off the rack to an innocent buyer — and the buyer keeps them, because leaving goods with a dealer hands the dealer the power to sell them.",
      sub: ["firm offer", "the bolted tire", "an offer bolted down by a merchant's signature — irrevocable for its stated time, up to three months, with no consideration at all."],
      peg: "Peg 14 is TIRE: the tire shop — one tire bolted to the floor (the firm offer), one tire sold out from under its owner (entrusting)."
    },
    "contracts:15": {
      rule: "Express warranties arise from affirmations of fact, descriptions, and samples (§ 2-313). The implied warranty of merchantability (§ 2-314) — goods fit for their ordinary purposes — comes from a merchant of such goods. The implied warranty of fitness (§ 2-315) arises when the seller knows the buyer's particular purpose and that the buyer relies on the seller's judgment. Disclaimer (§ 2-316): merchantability must be disclaimed by name, in a conspicuous writing; 'as is' language excludes implied warranties. The Magnuson-Moss Act polices written warranties on consumer products.",
      link: "See a beach towel sold with three labels sewn on. The first label is the seller's own words — 'this towel dries in seconds!' (express). The second label is invisible but is always sewn in by merchants (merchantability: the towel must actually dry). The third appears only when the buyer says 'I need a towel for a Sahara crossing' and the seller nods and picks one out (fitness). Then the seller tries to rip the labels off with a disclaimer: for merchantability he must SAY the word, conspicuously — or the invisible label stays sewn.",
      sub: ["merchantability", "merchant-ABILITY", "the invisible sewn-in label: a merchant's goods must have the ABILITY to do the ordinary job of such goods."],
      peg: "Peg 15 is TOWEL: the towel with its three labels — touch each one: spoken, sewn-in, and purpose-fitted."
    },
    "contracts:16": {
      rule: "Risk of loss (§ 2-509): absent agreement or breach, if the seller is a merchant the risk passes to the buyer on receipt of the goods; if not, on tender of delivery; in a shipment contract it passes when the goods are duly delivered to the carrier. A nonconforming tender may be rejected if timely and with notice, but the seller may cure within the contract time — or beyond it, if he had reasonable grounds to believe the tender would be acceptable (§ 2-508). Revocation of acceptance (§ 2-608) requires a nonconformity that substantially impairs the goods' value to the buyer, which was not discovered (or was promised a cure) earlier.",
      link: "See a dish of goods passed hand to hand around a table — that passing IS the risk of loss. While the merchant-seller holds the dish, the risk is his; the moment the buyer's hands close on it, a dropped dish is the buyer's loss. A dish arrives with the wrong sauce (nonconforming tender): the buyer may send it back, but the cook gets one trip to the kitchen to fix it (cure), if time remains. Only when the wrong sauce ruins the whole meal AND the buyer could not taste it at first — substantial impairment, latent — may he throw the dish back after accepting it: revocation.",
      sub: ["risk of loss", "who holds the dish", "the dropped-dish question: whoever's hands the dish is in when it falls bears the loss — § 2-509 is the passing schedule."],
      peg: "Peg 16 is DISH: the passed dish — feel it leave the merchant's hands; that instant is where the risk jumps."
    },
    "contracts:17": {
      rule: "On the seller's breach, the buyer may cover — buy substitute goods in good faith and without unreasonable delay — and recover cover price minus contract price (§ 2-712), or take market damages: market price minus contract price, measured when the buyer learned of the breach (§ 2-713). On the buyer's breach, the seller may resell (§ 2-706) or take market damages (§ 2-708(1)) — but a lost-volume seller recovers his profit under § 2-708(2), because reselling to a second buyer does not replace the sale he lost.",
      link: "See a tack pinning two price tags to a board: CONTRACT and MARKET; the string stretched between them is the damages. A buyer whose seller bailed runs to another shop and buys the same goods (cover) — the tack-string stretches to the cover price instead. A dealer who sells one car to a walk-in after his first buyer breached stands in his showroom pointing at the empty space beside the sold car: he had TWO buyers and stock for both, so the resale does not heal him — the judge awards the profit on the lost sale: lost volume.",
      sub: ["cover", "the replacement purchase", "the buyer covering himself by buying substitute goods in good faith — the law measures his loss by the cover he actually bought."],
      peg: "Peg 17 is TACK: the tack through the two price tags — damages is the string stretched between them."
    },
    "contracts:18": {
      rule: "At common law a modification needs new consideration; under UCC § 2-209 it needs only good faith (with a signed writing when the contract as modified is for $500 or more, and for a no-oral-modification clause). An accord is a new agreement to settle a bona fide dispute; its performance — satisfaction — discharges the original duty, which is why a check marked 'payment in full' on a genuinely disputed claim can end the matter. A novation substitutes a new party with everyone's consent and discharges the old one.",
      link: "See a dove carrying three envelopes between the parties. The first envelope (MODIFICATION) crosses under the UCC flag with no coin inside — good faith is postage enough. The second (ACCORD) holds a truce flag: 'take $700 for the disputed $1,000.' When the money is paid (SATISFACTION), the dove eats the original contract. The third (NOVATION) carries a new signer: the dove delivers the old obligor's discharge papers, signed by all three, and he walks free.",
      sub: ["accord and satisfaction", "the truce and the payment", "an accord is the truce — a new deal about a disputed debt; satisfaction is paying it. Together they bury the original claim."],
      peg: "Peg 18 is DOVE: the dove with its three envelopes — truce, payment, substitution: one flight per doctrine."
    },
    "contracts:19": {
      rule: "Requirements and output contracts (§ 2-306) are measured by good faith, and no quantity may be unreasonably disproportionate to a stated estimate or to prior actual requirements or output. A repudiation may be retracted until the aggrieved party cancels, materially changes position in reliance, or treats the repudiation as final. On reasonable grounds for insecurity, a party may demand adequate assurance in writing (§ 2-609); failure to provide it within a reasonable time — never more than 30 days — is a repudiation.",
      link: "See a bathtub as a factory's output tank. The buyer must take the water the seller actually makes (output), and the seller must supply what the buyer actually needs (requirements) — but neither may open the tap to flood the other: a demand ten times last year's bursts the tub (unreasonably disproportionate). When one party's pipes start rattling (insecurity), the other may demand a plumber's written guarantee (adequate assurance); thirty days of silence, and the rattling becomes a repudiation.",
      sub: ["adequate assurance", "the plumber's guarantee", "when the other side's pipes rattle, you may demand a written guarantee that the performance is coming — silence turns worry into breach."],
      peg: "Peg 19 is TUB: the output bathtub — good faith keeps the water between the taps, and disproportion floods the floor."
    },
    "contracts:20": {
      rule: "The full Contracts run, in order: governing law (goods or common law?) → formation (offer, acceptance, consideration) → defenses → terms (parol evidence, warranties) → performance and excuse → breach → remedies — with the NY GOL overlay on New York questions. A mixed common-law/UCC problem is decided doctrine by doctrine, not by one global label.",
      link: "See a giant nose sniffing its way along a contract's life from left to right. It sniffs the fork (goods or services?), the handshake (formation), the fine print (defenses and terms), the delivery truck (performance), the crack (breach), and finally the measuring cups (remedies). The nose never skips a smell — and neither may you: most wrong answers come from sniffing remedies before formation.",
      peg: "Peg 20 is NOSE: the nose on the trail — the whole Contracts course is one scent-line, and this lecture teaches you to walk it without skipping."
    },
    "torts:1": {
      rule: "Negligence requires duty, breach, causation, and damages. Under Palsgraf, a defendant owes a duty only to plaintiffs within the foreseeable zone of danger created by his conduct: negligence toward one person is not negligence toward an unforeseeable plaintiff outside that zone (Cardozo). Intentional torts, by contrast, require intent to perform the act (or knowledge to a substantial certainty) — not intent to cause the harm.",
      link: "See a railroad platform. A guard helps a man carrying a plain package board a moving train; the package — fireworks — explodes. At the FAR end of the platform, the shock topples a scale onto Mrs. Palsgraf. Now draw a chalk circle (the zone of danger) around the explosion: the boarding passenger stands inside it; Mrs. Palsgraf, at the platform's far end, stands outside the chalk — and Cardozo's gavel comes down: no duty outside the circle, however real her injury.",
      sub: ["zone of danger", "the chalk circle", "a chalk circle drawn around the risk — duty lives inside the circle; the unforeseeable plaintiff stands outside it."],
      peg: "The guard's necktie is the chalk line — it stretches only as far as foreseeability reaches, and Mrs. Palsgraf stands beyond its end."
    },
    "torts:2": {
      rule: "Battery requires intent to cause a contact (or its imminent apprehension) and a harmful or offensive contact. Assault requires intent to cause imminent apprehension of a battery, and that apprehension. False imprisonment requires intent to confine within fixed boundaries, with no reasonable means of escape, and the plaintiff's awareness of the confinement (or harm from it). The privileges: consent; self-defense with proportionate force against imminent harm; defense of others and of property; and necessity — public necessity is a complete defense, while private necessity requires paying for the damage actually caused (Vincent).",
      link: "See Noah's ark as a courtroom menagerie, each animal demonstrating one tort. The goat butts a visitor (battery: the intent was to move the head, not to injure). The lion roars an inch from a visitor's face (assault: apprehension, no touch). The monkey locks a cabin door (false imprisonment). Then the privileges march aboard two by two: CONSENT carrying a signed ticket; SELF-DEFENSE carrying a shield exactly as big as the attack; and NECESSITY — a captain who smashes another's dock to save his ship in the storm, and pays for the dock: private necessity.",
      sub: ["false imprisonment", "the locked cabin", "a cabin door locked from outside with no other exit — confinement needs boundaries and no reasonable way out, not bars and chains."],
      peg: "Noah counts his torts aboard in pairs — contact and apprehension, confinement and trespass — and the privileges follow behind, two by two."
    },
    "torts:3": {
      rule: "The standard of care is the reasonable person under the circumstances. Children are judged against a child of like age, intelligence, and experience — except when engaged in an adult activity. Professionals are judged by their profession's custom. Landowners' duties at common law turn on the entrant's status: invitee, licensee, trespasser. And violation of a statute is negligence per se when the plaintiff is within the class the statute protects and the harm is the kind the statute guards against.",
      link: "See your Ma as a schoolteacher holding four different report cards. For the CHILD she grades against the other children at the little desks — never the adults — unless the child is driving a car, when she moves him to the big desk. For the DOCTOR she asks the other doctors what they customarily do. For the LANDOWNER she keeps three guest lists: the invited guest (inspect and warn), the social guest (warn of known traps), the trespasser (set no traps). And a statute nailed to her classroom wall grades by itself: violate it, and the negligence box comes pre-checked — negligence per se.",
      sub: ["negligence per se", "per se — by itself", "the statute deciding BY ITSELF: break the safety statute and negligence is established without more, if you are the person it protects from this very harm."],
      peg: "Peg 3 is MA: Ma the teacher with her four report cards — child, professional, landowner, statute — each graded on its own scale."
    },
    "torts:4": {
      rule: "But-for causation: the harm would not have occurred without the defendant's act. Where causes combine, or each would independently suffice, the substantial factor test applies (Anderson v. Minneapolis — two fires merging into one). In Summers v. Tice, where two defendants were both negligent and only one caused the harm but the plaintiff cannot prove which, the burden of proof on causation shifts to the defendants.",
      link: "See two fires racing across a prairie toward a rye-field courthouse: one fire from the railroad's sparks, one from an unknown source. They merge into a single wall of flame and burn the building down. Neither fire alone can be proven the but-for cause of the whole loss — so the court asks whether each was a SUBSTANTIAL FACTOR. Then two hunters (Summers) fire at the same moment and one pellet strikes the plaintiff's eye: both hunters are marched to the front of the courtroom and must prove it was not theirs. The burden itself has been shifted.",
      sub: ["but-for causation", "the world without the act", "rewind the film and delete the defendant's act: if the harm vanishes, the act is a but-for cause; if the harm stays, ask whether it was a substantial factor."],
      peg: "Peg 4 is RYE: the rye field lies between the two fires — see both flames merge over it; the field burns once, and both fire-setters answer."
    },
    "torts:5": {
      rule: "Proximate cause limits liability to harms within the scope of the risk. For indirect cases the question is foreseeability of the general kind of harm (the Wagon Mound line); direct consequences follow the Polemis approach. Foreseeable intervening acts — rescues, medical treatment, ordinary negligence — do not break the chain; extraordinary, intentional, or criminal interventions may be superseding. And the eggshell-skull rule: the defendant takes his plaintiff as he finds him, and pays for the full extent of the injury however unforeseeable its severity.",
      link: "See a policeman unrolling a chain from the defendant's act toward the injury, testing every link for foreseeability. A rescuer dashes in — danger invites rescue — and the link holds. A doctor treats the injury clumsily, and the link holds. But a stranger's deliberate, extraordinary wrongdoing forges a link of a different metal, and the chain snaps: superseding cause. At the chain's end stands a plaintiff with a skull made of EGGSHELL: the tap that would bruise another man cracks him completely — and the defendant pays for the whole crack.",
      sub: ["eggshell skull", "the eggshell plaintiff", "a plaintiff whose skull is an eggshell: tap him gently and he shatters — the defendant takes his victim as he finds him and pays for all of it."],
      peg: "Peg 5 is LAW: the policeman holding the chain — he tests every link for foreseeability, and the eggshell at the end is his to protect."
    },
    "torts:6": {
      rule: "A commercial seller is strictly liable for a product that was defective when it left his control. Manufacturing defect: the product departs from its own design. Design defect: the whole line is unreasonably dangerous, judged by consumer expectations or the risk-utility test. Warning defect: foreseeable risks that reasonable instructions or warnings could have reduced. Defenses include product misuse and assumption of risk; comparative fault reduces recovery in most states.",
      link: "See a shoe factory with three defect doors. Through door one rolls a shoe with a nail through the sole (manufacturing: this shoe differs from its brothers). Through door two rolls a shoe whose entire model has a heel that snaps sideways (design: every shoe is dangerous; the blueprint is the defect). Through door three rolls a perfect shoe with no label warning that its laces are flammable (warning). The factory owner pays for injuries from all three doors without any proof he was careless — the shipping crate is stamped STRICT LIABILITY.",
      sub: ["strict liability", "the strict teacher", "a strict teacher who punishes the broken result without asking whether you MEANT it or were careful — liability without fault."],
      peg: "Peg 6 is SHOE: the shoe factory itself — three doors, three defects, and the crate stamped NO FAULT NEEDED."
    },
    "torts:7": {
      rule: "Defamation requires a false statement of fact about the plaintiff, published to a third party, with the requisite fault, and damages. Public officials and public figures must prove actual malice — knowledge of falsity or reckless disregard of the truth (New York Times v. Sullivan). Private figures on matters of public concern need at least negligence for actual damages, and actual malice for presumed or punitive damages (Gertz). Libel is written, slander spoken, and the per se categories excuse proof of special damages.",
      link: "See a cow in a newspaper office wearing a press hat — the Times. She prints an advertisement containing errors about a police commissioner. The commissioner sues, and the Supreme Court hands the cow a shield stamped ACTUAL MALICE: a public official must prove she KNEW it was false or recklessly ignored the truth; honest error is protected. Beside her, a private citizen (Gertz), falsely branded in a magazine, needs only negligence to recover his real losses — the shield shrinks for private figures.",
      sub: ["actual malice", "knowing ice", "a block of ice with a lie frozen inside, handed over by someone who KNEW it was a lie — knowledge or reckless disregard, not mere spite."],
      peg: "Peg 7 is COW: the newspaper cow with her shield — public figure, big shield (actual malice); private figure, smaller shield (negligence)."
    },
    "torts:8": {
      rule: "The privacy torts: intrusion upon seclusion, public disclosure of private facts, false light, and appropriation of name or likeness. Vicarious liability (respondeat superior) makes an employer liable for an employee's torts committed within the scope of employment — a detour stays within the scope, a frolic leaves it. New York Labor Law § 240(1), the Scaffold Law, imposes absolute liability on owners and contractors for elevation-related injuries caused by inadequate safety devices.",
      link: "See a construction site swallowed by ivy. High up, a worker falls from a scaffold with no safety line: under § 240(1) the building's owner pays absolutely, because gravity is the very risk the statute owns. Below, an employer watches his delivery driver: on a small detour for coffee, the ivy of liability still clings to the employer; on a midnight frolic across the state, the ivy is cut — outside the scope. Through the site fence, a camera pokes into a bedroom window (intrusion) and a billboard wears a stranger's face (appropriation).",
      sub: ["respondeat superior", "let the master answer", "the master must ANSWER for the servant's torts done in his service — the superior responds."],
      peg: "Ivy climbs the scaffold — where the ivy clings (the scope of employment, the gravity risks), liability climbs with it."
    },
    "torts:9": {
      rule: "Negligent infliction of emotional distress takes three shapes: the impact rule (a physical impact is required) in a minority of states; the zone-of-danger rule (the plaintiff was within the zone of physical peril and feared for himself); and bystander recovery — in New York, Bovsun allows a bystander who was himself in the zone of danger and contemporaneously observed the serious injury or death of an immediate family member. Pure emotional harm, without more, generally fails.",
      link: "See a bee swarm as a runaway truck barreling toward a family. The mother stands IN the swarm's path — the zone of danger — and may recover for her terror. The father stands safely across the street but watches the swarm engulf his child: in New York he recovers only because he was inside the zone AND saw it happen as it happened (Bovsun). A cousin who hears about it by phone that night stands outside both circles — no recovery, however real the grief.",
      sub: ["zone of danger", "the chalk circle again", "the same chalk circle from Palsgraf, now drawn around physical peril: inside it, emotional distress counts; outside it, grief alone does not."],
      peg: "Peg 9 is BEE, and the swarm IS the danger: stand in its path and your fear is compensable; watch from inside the circle as family is struck, and Bovsun lets you recover."
    },
    "torts:10": {
      rule: "A wrongful death action (purely statutory) compensates the survivors' own losses — support, services, society — and is brought by the estate's personal representative for the designated beneficiaries. A survival action continues the decedent's own claims, including his conscious pain and suffering before death. Loss of consortium compensates a spouse for the lost companionship and services caused by the other's injury. Each action has its own measure and its own beneficiaries.",
      link: "See a family standing on ten toes as on ten stepping stones across a river, after the bridge — the decedent — is gone. Three boats ferry claims across. The WRONGFUL DEATH boat carries the family's own losses: the wages and guidance that will never arrive. The SURVIVAL boat carries the decedent's own ticket: his conscious pain between injury and death rides in it, because his claim survives him. The third, smaller boat (CONSORTIUM) carries the spouse's lost companionship. Each boat has its own passenger list — mixing them up sinks the answer.",
      sub: ["survival action", "the surviving ticket", "the dead man's own claim holding a ticket that survives him — his pain and suffering boards the estate's boat."],
      peg: "Peg 10 is TOES: the stepping-stone toes — three boats, three claims; count the boats on your toes before you answer."
    },
    "torts:11": {
      rule: "At common law, joint tortfeasors are jointly and severally liable for an indivisible injury; many statutes now make liability several-only for a defendant's fault share, and New York's CPLR 1601 limits joint liability for noneconomic loss when a defendant is 50% or less at fault. Contribution redistributes a paid judgment among tortfeasors by comparative fault (CPLR Article 14; Dole v. Dow). Indemnity shifts the entire loss — by contract, or impliedly for one only vicariously or passively liable. A Mary Carter agreement is a settlement in which the settling defendant stays in the case with a secret financial stake in the plaintiff's success.",
      link: "See a tot carrying one huge bill for a broken window (an indivisible injury) that three boys broke together. Under the old rule the tot may demand the WHOLE bill from any one boy — joint and several. That boy then chases the others for their shares (contribution, weighed by fault). One boy was only holding the ladder for his father (vicarious): he hands the entire bill upward — indemnity. And one boy secretly agreed with the tot: the more the others pay, the less he does. He stays at the scene pretending to fight — Mary Carter — and the jury must be told.",
      sub: ["joint and several", "the whole bill from any one", "any single defendant can be made to pay the entire judgment — joint in the wrongdoing, several in the paying."],
      peg: "Peg 11 is TOT: the tot with the bill — one bill, many boys, and the tot chooses which pocket to empty first."
    },
    "torts:12": {
      rule: "Pure comparative fault reduces the plaintiff's recovery by his percentage of fault — even at 99% (New York's CPLR 1411 is pure). Modified systems bar recovery entirely once the plaintiff's fault reaches 50% or 51%. Implied assumption of risk is merged into comparative fault; express assumption of risk (a valid waiver) survives, and primary assumption of risk — the inherent risks of an activity, like a foul ball at a game — means no duty was owed at all.",
      link: "See a tin measuring cup filled with fault, the plaintiff's share poured in as colored water. In a PURE system (New York), he still drinks whatever is left — even a single sip at 99% fault. In a MODIFIED system, once his color passes the halfway line (50% or 51%), the cup is snatched away entirely. A skier who signed a waiver (express assumption) hands his cup over at the gate. A baseball fan hit by a foul ball never gets a cup at all: the risk is part of the game — primary assumption of risk.",
      sub: ["comparative fault", "the measured cup", "fault poured and measured in percentages — recovery is what is left after your own share is poured out."],
      peg: "Peg 12 is TIN: the tin measuring cup — pure systems let you drink the remainder; modified systems take the cup at the halfway line."
    },
    "torts:13": {
      rule: "Keepers are strictly liable for harm caused by wild animals, and for harm by domestic animals whose dangerous propensities the keeper knows or has reason to know — scienter, the 'one bite' rule. Abnormally dangerous activities attract strict liability under the Rylands v. Fletcher lineage and Restatement §§ 519–520: high degree of risk, likelihood of great harm, inability to eliminate the risk with reasonable care, uncommon usage, inappropriateness of the place, and value to the community outweighed by the danger.",
      link: "See a tombstone pet cemetery. Behind it, a tiger (a wild animal — strict liability, no first bite needed) paces in its cage. Beside it, a dog wears a muzzle tag reading ONE FREE BITE: until the owner KNOWS the dog bites (scienter), the first bite is on the house; after that, strict. Behind them both, a reservoir (Rylands) bursts over a neighbor's mine: storing a lake of water above another's land is so uncommon and so dangerous that the loss is the storer's, without any negligence at all.",
      sub: ["scienter", "knowledge enters", "knowledge ENTERING the owner's mind: once he knows the animal is dangerous, strict liability enters with the knowledge."],
      peg: "Peg 13 is TOMB: the tombstone at the pet cemetery — wild animals buried under STRICT, the one-bite dog under KNOWN."
    },
    "torts:14": {
      rule: "Private nuisance is a substantial and unreasonable interference with the use and enjoyment of land — no physical invasion required. Public nuisance is an unreasonable interference with a right common to the general public, and a private plaintiff needs particular damage. Trespass to land requires a physical invasion. Trespass to chattels requires intermeddling causing actual harm. Conversion is an exercise of dominion over another's property so serious that the defendant may justly be required to pay its full value — a forced sale.",
      link: "See a tire rolling across three yards. In the first yard it physically flattens the fence (trespass to land — invasion). In the second it never enters, but its smoke and roar fill the house day and night (nuisance — interference without invasion). In the third yard it runs over a bicycle: a scratch is trespass to chattels, but driving the bicycle away forever is CONVERSION — the owner may force the driver to 'buy' it at full value. Down the street, the tire blocks the whole public road (public nuisance) — and only the driver who missed his own wedding because of it (particular damage) may sue privately.",
      sub: ["conversion", "the forced sale", "treating another's property as your own so completely that the law forces you to buy it at full value."],
      peg: "Peg 14 is TIRE: the rolling tire — invasion, interference, intermeddling, forced sale: four stops on one roll."
    },
    "torts:15": {
      rule: "Intentional interference with contract requires knowledge of the contract, intentional inducement of its breach, and damages — subject to privileges for fair competition and honest advice. Fraud (tortious misrepresentation) requires a false representation of material fact, scienter, intent to induce reliance, justifiable reliance, and damages. Negligent misrepresentation reaches false information supplied in a business transaction to the limited group of persons the supplier intends to guide.",
      link: "See a beach towel spread between two merchants closing a deal. A rival dives onto the towel and whispers to one merchant until he walks away from the deal (inducing breach) — actionable, unless the rival is merely competing fairly by selling his own better towel. Then a seller embroiders a lie into the towel — 'genuine silk!' — knowing it is cotton (fraud: the lie he KNEW is the scienter). A careless accountant, meanwhile, hands a mis-measured towel to a bank he knows will rely on its size: negligent misrepresentation.",
      sub: ["scienter", "the knowing embroidery", "the lie stitched knowingly — scienter is the speaker's knowledge that his statement was false, or his recklessness about its truth."],
      peg: "Peg 15 is TOWEL: the deal-towel — rivals may compete ON it, but may not whisper a party off it, and may never embroider lies into it."
    },
    "torts:16": {
      rule: "False imprisonment is intentional confinement without legal privilege. Malicious prosecution requires the initiation of proceedings against the plaintiff, termination in the plaintiff's favor, absence of probable cause, malice, and damages. Abuse of process requires the use of legal process for an ulterior purpose, together with a definite act or threat in the use of the process — and probable cause is no defense to it.",
      link: "See a dish served in three restaurants. In the first, the waiter locks the dining-room door until a customer pays a disputed bill (false imprisonment). In the second, a rival chef has the health inspector raid the restaurant on invented charges; the case collapses, and the chef is sued for starting it without probable cause and with malice (malicious prosecution). In the third, a creditor uses a lawful subpoena not to obtain testimony but to squeeze a settlement of an unrelated debt — the process itself twisted to a purpose it was never meant for (abuse of process).",
      sub: ["malicious prosecution", "the prosecution boomerang", "a prosecution thrown without probable cause and with malice flies back at its thrower once it terminates in the accused's favor."],
      peg: "Peg 16 is DISH: three restaurants, three dishes — confinement, a boomerang prosecution, and a twisted subpoena."
    },
    "torts:17": {
      rule: "Attractive nuisance (Restatement § 339): a landowner is liable for physical harm to trespassing children caused by an artificial condition when he knows children trespass there, the condition poses an unreasonable risk of death or serious bodily harm that children cannot appreciate, the burden of eliminating the danger is slight compared with the risk, and he fails to exercise reasonable care. The firefighter's rule bars a professional rescuer from recovering for the very risks that summoned him.",
      link: "See a thumbtack pinning a warning sign to the fence around an unfenced swimming pool — the classic attractive nuisance. Children squeeze under the fence daily; the pool is deep; a proper fence costs little: every § 339 element is a pin in the sign. Then a firefighter climbs the same fence to fight a blaze inside and is hurt by the fire itself. The sign flips over — NO RECOVERY — because the risk that called him is the risk he is paid to face: the firefighter's rule.",
      sub: ["attractive nuisance", "the magnet for children", "an artificial condition that pulls children in like a magnet — the landowner must child-proof what predictably attracts and can kill them."],
      peg: "Peg 17 is TACK: the thumbtack on the warning sign — one side for the trespassing child, the other for the firefighter who may not sue over the risk that summoned him."
    },
    "torts:18": {
      rule: "Medical malpractice is judged by the profession's own standard — a national standard for specialists in most states. Informed consent: a physician must disclose the material risks of the proposed treatment, the alternatives, and the consequences of refusal (measured by the reasonable patient in most states); nondisclosure is actionable when a reasonable patient would have declined. Res ipsa loquitur permits an inference of negligence when the accident is of a kind that ordinarily does not occur without negligence, the instrumentality was in the defendant's exclusive control, and the plaintiff did not contribute.",
      link: "See a dove in a surgical theater: it coos the risks of the operation to the patient BEFORE the anesthesia (informed consent — the patient must hear the material risks and the alternatives, or the consent is no consent). On the operating table, a sponge is left inside the patient (res ipsa): sponges do not ordinarily remain in abdomens without negligence, the sponge was in the team's exclusive control, and the unconscious patient contributed nothing. The sponge speaks for itself.",
      sub: ["res ipsa loquitur", "the thing speaks for itself", "Latin for 'the thing speaks for itself' — picture the sponge speaking from inside the patient: 'I do not get left here without negligence.'"],
      peg: "The dove coos the risks beforehand — and when the sponge speaks afterward, the dove translates."
    },
    "torts:19": {
      rule: "Compensatory damages make the plaintiff whole: special damages (economic loss, proved with specificity) and general damages (pain and suffering). Punitive damages punish and deter, and due process constrains them under the BMW v. Gore guideposts: the reprehensibility of the conduct, the ratio to compensatory damages (single-digit ratios are the presumptive ceiling, per State Farm v. Campbell), and comparable civil or criminal penalties. Nominal damages vindicate a right with a token sum. The collateral source rule traditionally bars reducing the recovery by payments from independent sources such as the plaintiff's insurance, subject to statutory reforms.",
      link: "See a bathtub being filled to the line marked WHOLE (compensatory): the faucet pours medical bills and lost wages (specials — countable), then pain and suffering (generals — poured by feel). A second, scalding tap (PUNITIVE) may be opened only to punish — and a judge's gauge (the Gore guideposts) caps its heat: how wicked was the conduct, how many times hotter than the bath itself (the ratio), and what do similar scaldings cost elsewhere. A kind neighbor pours in a bucket of insurance money (collateral source): the defendant may not demand that the bath be drained by that amount.",
      sub: ["punitive damages", "the scalding tap", "damages meant to PUNISH, not to fill the bath — due process keeps a gauge on the heat: reprehensibility, ratio, comparable penalties."],
      peg: "Peg 19 is TUB: the bathtub filled to WHOLE — one careful faucet for compensation, one gauged scalding tap for punishment."
    },
    "torts:20": {
      rule: "The Torts run, in order: name the tort and prove each element; find the privilege or defense; work causation (actual, then proximate); check the special doctrines (strict liability, vicarious liability, comparative fault); finish with damages. Most lost points are an element skipped, not a rule misstated.",
      link: "See a giant nose sniffing an accident scene like a bloodhound working a grid. It sniffs the ACT (which tort?), the SHIELD (privilege?), the CHAIN (but-for, then proximate), the STAMPS (strict? vicarious? comparative?), and finally the measuring cups (damages). The nose checks every square of the grid before it barks — a skipped square is exactly where the exam hides its points.",
      peg: "Peg 20 is NOSE: the bloodhound's nose over the grid — elements, defenses, causation, special doctrines, damages, in that order, every time."
    },
    "crim:1": {
      rule: "A crime generally requires a voluntary act (actus reus) and a culpable mental state (mens rea), united in time — concurrence. An omission is punishable only where a legal duty exists: by status or relationship, by contract, by voluntary assumption of care, or by creation of the peril. The Model Penal Code grades culpability as purposely, knowingly, recklessly, and negligently; strict liability is disfavored and usually confined to regulatory offenses.",
      link: "See a criminal statute as a two-key lock set into a necktie knot. One key is a HAND actually moving (the voluntary act — a sleepwalker's hand holds no key). The other key is a BRAIN glowing with its purpose (mens rea). The lock opens only when both keys turn together: concurrence. A bystander watches a drowning and holds no key at all — no duty, no crime — until a lifeguard's badge (a legal duty) is pinned onto his chest.",
      sub: ["actus reus / mens rea", "the two racers", "actus reus: the guilty ACT racing across the scene; mens rea: the guilty MIND racing inside the skull — the crime needs both racers to finish together."],
      peg: "The two-key lock sits in the tie's knot — act and mind must turn together, or the knot will not open."
    },
    "crim:2": {
      rule: "Murder is an unlawful killing with malice aforethought: intent to kill; intent to inflict serious bodily injury; depraved-heart (extreme recklessness); or felony murder. Voluntary manslaughter is an intentional killing in the heat of passion upon adequate provocation, with no cooling time. Involuntary manslaughter is a killing by criminal negligence, or during a misdemeanor (misdemeanor-manslaughter). Felony murder is limited by the inherently-dangerous-felony requirement (the BARRK felonies on most lists), the merger doctrine, and the agency-versus-proximate-cause split on killings by third parties.",
      link: "See Noah's ark in a storm as a homicide ladder. The top deck is MURDER, where four animals wear the malice crowns: the Intent-to-Kill lion, the Serious-Injury tiger, the Depraved-Heart wolf (firing a gun into the crowded ark for fun), and the Felony-Murder fox (whose robbery drowns a passenger). One deck down, VOLUNTARY MANSLAUGHTER: a husband who finds his wife with another man and kills in the same boiling minute — heat of passion, no cooling. The bottom deck, INVOLUNTARY: the sailor whose criminally careless knot-work lets a passenger drown.",
      sub: ["malice aforethought", "the thought before", "a thought formed BEFORE the act, glowing in the mind like a coal carried into the killing: intent to kill, to maim, depraved indifference, or a felony underway."],
      peg: "Noah counts his homicide decks as the waters rise — murder above with its four crowns, manslaughter below with passion and negligence."
    },
    "crim:3": {
      rule: "Attempt requires intent to commit the target crime plus a substantial step toward it (Model Penal Code) or dangerous proximity (common law). Solicitation — asking another to commit a crime — is complete at the asking. Conspiracy requires an agreement, intent to agree, and intent to achieve the objective (plus an overt act in many jurisdictions); under Pinkerton, conspirators are liable for the foreseeable crimes of co-conspirators committed in furtherance of the conspiracy. Accomplice liability requires aiding or encouraging with the intent that the crime succeed; mere presence is not enough.",
      link: "See your Ma running a criminal bakery with three unfinished cakes. The ATTEMPT cake is in the oven — a substantial step (ingredients bought, oven hot, batter mixed) but not yet a cake. The SOLICITATION cake is just Ma asking YOU to bake it — her crime is complete the moment she asks. The CONSPIRACY cake needs two bakers shaking hands over the recipe (the agreement) — and under Pinkerton, if your partner secretly adds poison to his half, the poison is charged to you too, if it was foreseeable and in furtherance. The ACCOMPLICE merely hands Ma the eggs, hoping the cake gets baked — the intent makes the handing a crime.",
      sub: ["inchoate", "the unfinished cake", "crimes caught at their beginning — 'inchoate' is the cake still in the oven: begun, but not yet baked."],
      peg: "Peg 3 is MA: Ma in her bakery of unfinished crimes — attempt in the oven, solicitation on her lips, conspiracy in the handshake."
    },
    "crim:4": {
      rule: "The Fourth Amendment bans unreasonable searches and seizures. A search occurs when the government invades a reasonable expectation of privacy (Katz) or physically trespasses on a constitutionally protected area to gather information (Jones). A valid warrant requires probable cause and particularity. The exceptions include search incident to arrest, the automobile exception, plain view, consent, exigent circumstances, and Terry stops.",
      link: "See a man in a phone booth made of rye bread (Katz). He closes the booth door and the Constitution draws a curtain: the government's listening device stuck on the booth's outer crust is a SEARCH, because he justifiably expected privacy — whatever the booth was made of. A police dog sniffs the booth (contraband only — no legitimate privacy interest invaded); a drone reads a license plate in plain view from the street. Each government act is tested the same way: curtain invaded, or fair game?",
      sub: ["reasonable expectation of privacy", "the phone-booth curtain", "Katz's curtain: what a person seeks to preserve as private, and society accepts as reasonable, the government may not invade without a warrant."],
      peg: "Peg 4 is RYE: the rye phone booth — Katz inside, curtain drawn; every Fourth Amendment question starts by asking whether the government tore the curtain."
    },
    "crim:5": {
      rule: "Miranda warnings are required before custodial interrogation; a waiver must be knowing and voluntary. Invocation of the right to silence must be scrupulously honored, and invocation of Miranda counsel bars police-initiated re-approach unless counsel is present or the suspect himself initiates (Edwards) — subject to the 14-day break-in-custody rule (Shatzer). The Sixth Amendment right to counsel attaches at formal charge and is offense-specific. New York's indelible right to counsel attaches on indictment, or when a represented suspect with a pending matter asks, and cannot be waived in counsel's absence in the settings the Court of Appeals has marked.",
      link: "See a policeman holding a MIRROR up to a handcuffed suspect: the mirror is Miranda — in it the suspect sees his rights reflected (silence, warnings, counsel) before any question may be asked. When the suspect says 'lawyer,' a glass wall drops (Edwards), and the policeman may not knock on it again on his own. In New York the mirror is INDELIBLE — written in ink that no waiver outside counsel's presence can wash off once the right has attached.",
      sub: ["Miranda", "Miranda the mirror", "a mirror held up in the interrogation room: the suspect must SEE his rights reflected before the questioning counts."],
      peg: "Peg 5 is LAW: the policeman with the mirror — custody plus interrogation means mirror up; no mirror, no statements."
    },
    "crim:6": {
      rule: "Self-defense requires an honest and reasonable belief in imminent unlawful force, answered with proportionate force; deadly force answers deadly force (or, in some states, enumerated felonies). The aggressor loses the right unless he withdraws and communicates the withdrawal. Most states impose no duty to retreat outside the home, and the castle doctrine protects the home; New York requires retreat before deadly force if it can be done safely, except in the home. Defense of others mirrors the right of the person defended (with a split between the alter-ego and reasonable-appearance rules). Defense of property never justifies deadly force — Katko's spring gun.",
      link: "See a shoe used as a shield. It may block a blow of its own size (proportionate force): a shoe may stop a shoe, never a cannon. When a cannon (deadly force) is aimed at you, the shield may become a sword. The man who threw the first punch watches his shield dissolve — until he runs waving a white flag (withdrawal, communicated), when it re-forms. At his front door (the castle) he need not run at all in most states. But the spring gun he rigged in his empty barn (Katko) is melted down: property alone never earns a shield of death.",
      sub: ["castle doctrine", "the castle shield", "your home is your castle: inside it, there is no duty to retreat before using defensive force in most jurisdictions."],
      peg: "Peg 6 is SHOE: the shoe-shield — sized to the attack, dissolved for the aggressor, restored on withdrawal, rooted at the castle door."
    },
    "crim:7": {
      rule: "Necessity is a lesser-evil choice made to avoid a greater imminent harm — and at common law it does not justify intentional homicide. Duress is coercion by an imminent threat of death or serious bodily harm, and it is no defense to intentional homicide at common law. Voluntary intoxication may negate a specific intent only; involuntary intoxication is a fuller defense. Insanity: M'Naghten (the defendant did not know the nature of the act, or that it was wrong), the irresistible-impulse test, and the MPC's substantial-capacity test; New York's Penal Law § 40.15 asks whether he lacked substantial capacity to know or appreciate the nature and consequences of his conduct, or that it was wrong.",
      link: "See a cow on a witness stand wearing four different hats, changing them as the judge calls the defenses. The NECESSITY hat is a life jacket: she broke into a cabin to survive a blizzard (the lesser evil). The DURESS hat has a gun pressed to it: she drove the getaway car with a pistol at her ribs — but the hat vanishes if the charge is intentional killing. The INTOXICATION hat is crooked: she put it on herself (voluntary — it only blurs specific intent), or someone spiked her drink (involuntary — a real defense). The INSANITY hat is inside-out: under M'Naghten the question is whether she KNEW what she was doing, or that it was wrong.",
      sub: ["M'Naghten", "the not-knowing rule", "the defendant who did NOT KNOW — the nature of his act, or that it was wrong: not-knowing is the heart of the insanity test."],
      peg: "Peg 7 is COW: the cow and her four hats — life jacket, gun-pressed, crooked, inside-out: necessity, duress, intoxication, insanity."
    },
    "crim:8": {
      rule: "Evidence obtained in violation of the Fourth Amendment is excluded (Weeks; Mapp), together with its fruits (Wong Sun) — unless an exception applies: an independent source; inevitable discovery (Nix); attenuation of the taint (the Brown factors; Strieff); or good-faith reliance on a warrant (Leon) — which does not protect a facially deficient warrant or a lying affidavit. Voluntary statements obtained in violation of Miranda may still impeach. And standing is personal: a defendant must show his OWN Fourth Amendment rights were violated (Rakas), with automatic standing for possessory offenses and protection for overnight guests (Olson).",
      link: "See a poisoned ivy vine growing from an illegal search: every fruit on the vine is poisoned too (fruit of the poisonous tree), and the jury may not eat. But three gardeners prune the rule. One shows the same fruit growing on a SEPARATE, clean vine (independent source). One proves the fruit would have been found anyway by a search team already combing the field (inevitable discovery). One points to fruit so far down the vine — years and intervening events later — that the poison has faded (attenuation). And a policeman who honestly trusted a judge's warrant (Leon good faith) serves his fruit with a warning label instead of a ban.",
      sub: ["fruit of the poisonous tree", "the poisoned ivy", "evidence grown from an illegal search is fruit of a poisoned tree — excluded, unless a clean vine, certain discovery, or distance detoxifies it."],
      peg: "Peg 8 is IVY: the poisoned ivy itself — trace every piece of evidence back along the vine to its root search."
    },
    "crim:9": {
      rule: "A Terry stop requires reasonable suspicion of crime afoot — specific, articulable facts, more than a hunch. A frisk requires reasonable suspicion that the person is armed and dangerous, and is limited to a pat-down of outer clothing for weapons; contraband felt during a lawful pat-down whose identity is immediately apparent may be seized under plain feel. An arrest requires probable cause. And a stop prolonged beyond its mission becomes an arrest (Dunaway; Rodriguez).",
      link: "See a bee officer who may briefly land on a suspect's shoulder (the STOP) when specific facts buzz around him — a bulge, headlong flight, a matched description. But he may sting only the OUTER clothing, in a pat-down for weapons (the FRISK). If the bee keeps the suspect pinned for an hour of questioning, the landing has become a capture (an arrest) and needs probable cause. In the bee's pocket: contraband felt through the cloth whose identity is immediately apparent (plain feel) may be seized; squeezing and probing may not.",
      sub: ["reasonable suspicion", "the buzzing facts", "less than probable cause but more than a hunch: specific facts buzzing around the suspect that a court can articulate."],
      peg: "Peg 9 is BEE: the bee lands briefly (stop), pats for a stinger (frisk), and may capture only with probable cause."
    },
    "crim:10": {
      rule: "The home receives the Fourth Amendment's strongest protection: warrantless entry is presumptively unreasonable (Payton), and arresting a guest in a third party's home requires a search warrant for that home (Steagald). The automobile exception (Carroll) permits a warrantless search of a vehicle on probable cause, including containers that might hold the object sought (Houghton). Search incident to arrest covers the area within the arrestee's immediate control (Chimel); for vehicles, the passenger compartment may be searched when the arrestee is unsecured or the vehicle holds evidence of the crime of arrest (Gant). Consent must be voluntary under the totality of the circumstances (Schneckloth).",
      link: "See ten toes as the ten rooms of a house: the home is the whole foot, protected — police may not enter without a warrant. Outside stands a CAR on wheels: because it can drive away, probable cause alone unlocks its doors, and every container inside that could hold the thing sought. An arrested man stands beside the car: police may search the circle his arms could reach (Chimel's wingspan) — but once he is handcuffed in the squad car, the circle shrinks (Gant), unless the car holds evidence of the crime he was arrested for.",
      sub: ["automobile exception", "the rolling home", "a car is a home on wheels that can roll away — probable cause alone searches it, because waiting for a warrant loses the evidence."],
      peg: "Peg 10 is TOES: the ten toes are the home's rooms — warrant territory. The car outside lives by different rules."
    },
    "crim:11": {
      rule: "Under Carpenter v. United States, the government generally needs a warrant to obtain seven days or more of historical cell-site location information. Deeply revealing records held by third parties can retain Fourth Amendment protection: the third-party doctrine (Smith; Miller) is not extended to records that are deeply revealing, automatically collected, and effortlessly comprehensive.",
      link: "See a tot with a smartphone leaving a trail of glowing breadcrumbs everywhere he goes for months — every tower he passes drops a crumb. The phone company sweeps the crumbs into a giant ledger (CSLI). The government asks for the ledger without a warrant, claiming the tot 'shared' his trail (third-party doctrine) — but the Supreme Court stops it: a trail this long and this detailed is a diary of a life, and seven days or more of it needs a warrant (Carpenter).",
      sub: ["third-party doctrine", "the shared ledger", "what you hand to a third party — a bank, a phone company — traditionally loses Fourth Amendment protection; Carpenter refuses to extend that to a diary of a life."],
      peg: "Peg 11 is TOT: the tot and his breadcrumb trail — a short trail is an errand; a week's trail is a diary, and a diary needs a warrant."
    },
    "crim:12": {
      rule: "A confession must be voluntary under the totality of the circumstances — and due process requires state coercion (Colorado v. Connelly). After indictment, the Sixth Amendment bars the state from deliberately eliciting statements about the charged offense without counsel (Massiah); Miranda governs custodial interrogation before charge. Waivers of either right must be knowing, voluntary, and intelligent.",
      link: "See a tin-can telephone between a suspect and the state: every confession travels down the string. The judge shakes the can and listens for COERCION — threats, promises, exhaustion (voluntariness). At the moment of indictment, a lawyer's hand grips the string (Massiah): the state may not deliberately draw words out of the can about that charge without counsel. Before charge, the Miranda mirror hangs over the can whenever the suspect is in custody and being interrogated.",
      sub: ["deliberate elicitation", "drawing words out", "the state deliberately drawing statements out of an indicted defendant — undercover questions count; a passive listener who only listens (Kuhlmann's jail plant) does not elicit."],
      peg: "Peg 12 is TIN: the tin-can line — shake it for coercion, check for the lawyer's grip after indictment, hold up the mirror before it."
    },
    "crim:13": {
      rule: "An identification procedure violates due process only if it was unnecessarily suggestive AND created a substantial likelihood of misidentification — judged by the Manson reliability factors: opportunity to view, degree of attention, accuracy of the prior description, the witness's certainty, and the time between crime and confrontation. Wade and Gilbert require counsel at post-indictment lineups; there is no right to counsel at pre-indictment lineups (Kirby) or at photographic arrays (Ash).",
      link: "See a tombstone lineup: six stone faces in a row, but one face is lit by a spotlight and wearing the suspect's name tag — an unnecessarily suggestive procedure. The judge does not ask only 'was it rigged?' He weighs the witness's own eyesight at the scene: how long she looked, how closely, how well her first description matched, how sure she is, how fresh the memory (Manson). If her view was strong, the identification survives despite the spotlight. And a lawyer must stand beside post-indictment lineups (Wade) — but not beside a spread of photographs (Ash).",
      sub: ["suggestiveness", "the spotlighted face", "an identification rigged by a spotlight on one face — due process asks whether the rigging was unnecessary AND likely to misidentify."],
      peg: "Peg 13 is TOMB: the tombstone lineup — one lit face, five reliability factors weighed, counsel present only after indictment."
    },
    "crim:14": {
      rule: "The Fifth Amendment requires a grand jury indictment for federal capital or infamous crimes; New York likewise requires indictment, with waiver possible. Speedy trial is judged by the Barker v. Wingo balance — length of delay, reason for it, the defendant's assertion of the right, and prejudice — while the federal Speedy Trial Act sets hard clocks. Venue lies where the crime was committed. Joinder of offenses and defendants follows the federal pattern of Rules 8, 13, and 14, with severance for prejudice — classically the Bruton problem, where one defendant's confession implicates another.",
      link: "See a tire as a courtroom clock rolling toward trial: four weights hang on its rim (Barker's factors) — how long the delay, whose fault it was, whether the defendant shouted for speed, and what the delay spoiled (prejudice). Beside the clock, a grand jury of neighbors sits behind a closed door, voting on a true bill. Two defendants are chained to the same tire (joinder) — until one's confession, naming the other, forces the chain to be cut: Bruton severance.",
      sub: ["true bill", "the grand jury's stamp", "the grand jury's 'true bill' is its stamp on the indictment — the charge is found; a 'no bill' sends the prosecution home."],
      peg: "Peg 14 is TIRE: the rolling clock-tire — the grand jury's stamp, Barker's four weights, and the joinder chain that Bruton can cut."
    },
    "crim:15": {
      rule: "The Double Jeopardy Clause bars a second prosecution, or cumulative punishment, by the same sovereign for the same offense. Under Blockburger, two offenses are the same unless each requires an element the other does not. Under the dual-sovereignty doctrine, separate sovereigns may each prosecute the same act (Gamble). Jeopardy attaches when the jury is sworn (or, in a bench trial, when the first witness is sworn). A mistrial declared for manifest necessity — a hung jury is the classic — permits retrial; an acquittal is absolutely final, even if it was wrong (Fong Foo).",
      link: "See a beach towel printed with a game board: the defendant may be made to play the SAME game only once per sovereign. Two statutes are compared square by square (Blockburger): if each has a square the other lacks, they are different games, and both may be played. A second sovereign — the federal government after a state trial — brings its OWN towel: a different game board entirely (Gamble). An acquittal stamps the towel FINAL in indelible ink; a hung jury merely folds the towel for a replay — manifest necessity.",
      sub: ["double jeopardy", "Jeopardy! twice", "the game-show buzzer pressed twice for the same offense — the Clause forbids the second game by the same sovereign."],
      peg: "Peg 15 is TOWEL: the game-board towel — one game per sovereign per offense; acquittals are printed in ink that never washes out."
    },
    "crim:16": {
      rule: "The Sixth Amendment guarantees a jury trial for serious offenses — those carrying a possible imprisonment of more than six months (Baldwin; Blanton). The verdict must be unanimous in federal court and, after Ramos, in state court as well. The prosecution must prove every element beyond a reasonable doubt (Winship); an affirmative defense may be placed on the defendant only if it does not negate an element (Patterson).",
      link: "See a dish on the prosecution's side of a scale, into which the prosecutor must pile proof until the beam tips PAST reasonable doubt. Every element is a separate weight — and a missing weight (one unproven element) leaves the beam floating (Winship). Twelve jurors stand around the dish: after Ramos, all twelve hands must push together; one holdout hand means no verdict. Petty offenses — six months or less — do not get the twelve at all: the judge alone holds a smaller dish.",
      sub: ["beyond a reasonable doubt", "the tipped beam", "the beam must tip so far that no reasonable doubt balances it — the heaviest burden in the law, laid on every element."],
      peg: "Peg 16 is DISH: the prosecution's dish on the beam — twelve hands, every element weighed, the beam tipped past doubt."
    },
    "crim:17": {
      rule: "A guilty plea waives the trial rights and must be voluntary and knowing, made on a record showing the defendant understands the charge and the consequences (Boykin; federal Rule 11; New York's plea allocution under the CPL). The prosecution must keep its plea promises (Santobello) — if it breaks one, the plea may be withdrawn. Before sentencing, a plea may be withdrawn for a fair and just reason under federal practice; after sentencing, only to correct a manifest injustice. An Alford plea maintains innocence while conceding the strength of the state's proof.",
      link: "See a tack pinning a plea agreement to the courthouse door: the defendant's signature is the pin — but first the judge reads the paper aloud, line by line (rights waived, the charge, the maximum), and the defendant must nod to each line (the allocution) before the pin holds. If the prosecutor's promised thumb — the agreed sentence recommendation — is pulled off the paper (Santobello), the whole agreement comes off the door: the defendant may withdraw. An Alford plea is pinned with a second note attached: 'I do not admit it — but the state's proof is strong, and I plead anyway.'",
      sub: ["allocution", "the spoken plea", "the plea SPOKEN aloud in court: the judge questions, the defendant answers on the record — the speaking is what makes the plea valid."],
      peg: "Peg 17 is TACK: the pin in the plea — it holds only after the words are spoken aloud and the prosecutor keeps his thumb on the bargain."
    },
    "crim:18": {
      rule: "Apprendi: any fact other than a prior conviction that increases the penalty beyond the statutory maximum must be submitted to a jury and proved beyond a reasonable doubt; Alleyne extends the rule to facts that increase a mandatory minimum. After Booker, the federal Sentencing Guidelines are advisory. The Eighth Amendment bars cruel and unusual punishment: no death penalty for juveniles (Roper) or for non-homicide crimes against individuals (Kennedy), and strict limits on life without parole for juveniles (Graham; Miller).",
      link: "See a dove carrying a sentence up a staircase: each stair is a year. A judge may climb only the stairs the JURY built (Apprendi): a judge-found fact — the drug quantity, the gun — cannot add a stair beyond the statutory landing; the jury must find it, beyond a reasonable doubt. At the top of the stairs stands the Eighth Amendment as a ceiling of mercy, striking down what crushes: death for a child (Roper), death where no life was taken (Kennedy).",
      sub: ["Apprendi", "the jury must apprehend it", "every stair-adding fact must be APPREHENDED by the jury — found by them, beyond a reasonable doubt, not by the judge alone."],
      peg: "The dove on the staircase — jury-built stairs only, and the Eighth Amendment ceiling above them all."
    },
    "crim:19": {
      rule: "New York suppression practice runs three hearings: Mapp (searches and seizures under the Fourth Amendment), Wade (identification procedures), and Huntley (the voluntariness of statements) — often combined into one. New York gives defendants more protection than the federal floor in key places, notably the indelible right to counsel. CPL Article 245, the 2020 discovery reform, requires swift, broad, automatic discovery, backed by certificates of compliance and strict readiness timelines, with later amendments adjusting the regime.",
      link: "See a bathtub with three faucets labeled MAPP, WADE, and HUNTLEY: every New York suppression motion turns all three — the search faucet, the identification faucet, the confession faucet — and the judge tests the water from each before trial. Flowing into the tub on a strict timer is CPL 245 discovery: the prosecution must pour in its evidence early and certify the tub is full (the certificate of compliance) before it may declare itself ready for trial.",
      sub: ["Huntley hearing", "the hunt for voluntariness", "the hearing that HUNTS for coercion in a confession: was the statement voluntary? The Huntley judge hunts through the totality of the circumstances."],
      peg: "Peg 19 is TUB: the three-faucet tub — Mapp, Wade, Huntley — with CPL 245 pouring in on a timer."
    },
    "crim:20": {
      rule: "Common-law larceny is a trespassory taking and carrying away (asportation — even a slight movement suffices) of the tangible personal property of another, with intent to permanently deprive. False pretenses fills the gap where the victim is induced by a misrepresentation of past or existing fact to pass TITLE. Embezzlement fills the gap where the defendant lawfully possessed the property and then converted it. Modern statutes consolidate the three as theft. Receiving stolen property requires knowledge that the property was stolen.",
      link: "See a bloodhound's nose sorting stolen goods into three bins. Bin one (LARCENY): a hand snatches a wallet from a pocket it had no right to touch (trespassory taking) and moves it an inch (asportation) meaning to keep it. Bin two (FALSE PRETENSES): the victim himself hands over TITLE, fooled by a lie about a past or existing fact. Bin three (EMBEZZLEMENT): the trusted cashier, lawfully holding the money, quietly converts it to his own. The nose sniffs WHICH wrong opened the door — trespass, lie, or trust.",
      sub: ["asportation", "the carrying-away", "the slightest carrying away — moving the goods even an inch completes a larceny's taking."],
      peg: "Peg 20 is NOSE: the sorting bloodhound — trespass, lie, or trust: the nose names the theft."
    },
    "evidence:1": {
      rule: "Relevant evidence (FRE 401) makes a fact of consequence more or less probable than it would be without the evidence. Rule 403 excludes even relevant evidence when its probative value is substantially outweighed by unfair prejudice, confusion, or waste of time. Character evidence (FRE 404) is generally barred to prove conduct in conformity. Expert testimony (FRE 702) is gated federally by Daubert (testability, peer review, error rate, standards, general acceptance); New York applies Frye — general acceptance in the relevant scientific community.",
      link: "See a necktie as a courtroom doorway curtain: evidence may enter only if it tugs the curtain toward a fact that matters (401). The judge holds a balance (403): probative value on one pan, unfair prejudice on the other — the evidence is thrown out only when prejudice SUBSTANTIALLY outweighs. A witness tries to enter wearing the defendant's past costumes ('he did it before' — character) and is turned away (404). At the door for experts, two bouncers alternate: Daubert, with a five-point inspection flashlight, and New York's Frye, who asks one question only — 'does your scientific community accept this?'",
      sub: ["relevance", "the tug toward a fact", "evidence is relevant if it TUGS a fact of consequence even slightly toward more or less probable — a small tug is enough to enter."],
      peg: "The doorway curtain itself is the tie — relevance tugs it, 403 weighs it, 404 keeps the costumes out."
    },
    "evidence:2": {
      rule: "Character is proved by reputation or opinion testimony (FRE 405(a)); specific instances are allowed only on cross-examination or when character is an essential element (405(b)). A criminal defendant may open the door with evidence of his own pertinent good character, and the prosecution may then rebut; a victim's character is admissible in defined homicide and self-defense settings. Habit (FRE 406) — a regular, semi-automatic response to a specific situation — is admissible to prove conduct on a given occasion. The policy exclusions bar: subsequent remedial measures (407), compromise offers (408), payment of medical expenses (409), plea negotiations (410), and liability insurance (411).",
      link: "See Noah inspecting animals two by two as they board. For CHARACTER he may ask the herd what they SAY about the lion (reputation) but may not list the lion's past kills — unless the lion himself brags about his gentleness first (the defendant opens the door). HABIT boards without questions: the animal that has climbed the same ramp a thousand times will climb it today — a regular response to a specific situation. Behind them, five animals are turned away for policy reasons: the repairman who fixed the ramp after the accident (407), the settler offering peace (408), the nurse paying a bill (409), the plea-bargainer (410), and the insured (411) — not because they are irrelevant, but because the law wants to encourage what they did.",
      sub: ["habit", "the automatic ramp-climb", "habit is what a person does automatically in the same specific situation — so regular that it proves the conduct without any character judgment."],
      peg: "Noah's boarding line: reputation may speak, specific acts wait, habit walks on, and five policy animals are waved off for the law's own reasons."
    },
    "evidence:3": {
      rule: "Every person is competent to testify unless the Rules provide otherwise (FRE 601); a witness needs personal knowledge (602) and an oath (603). Any party may impeach any witness (607): by prior inconsistent statements (613 — extrinsic evidence only after the witness has a chance to explain or deny), by bias, by character for untruthfulness (608), and by prior convictions (609 — crimes of dishonesty are admitted automatically; other convictions are balanced, and for the accused the probative value must outweigh the prejudicial effect under 609(a)(1)(B), a reverse-403).",
      link: "See your Ma as a trial judge running the witness stand like a classroom. Any student may take the stand (competency) if she saw it herself (personal knowledge) and raises her hand to swear (oath). Then the cross-examiner attacks with five weapons laid out on Ma's desk: the witness's own earlier words that do not match (prior inconsistent statement); a grudge (bias); a reputation for lying (608); an old conviction (609 — a perjury conviction walks straight in, while the ACCUSED's theft conviction must survive a balance tipped toward exclusion); and a broken sense or memory.",
      sub: ["impeachment", "im-PEACH-ment", "cracking the witness open like a peach on the stand — every impeachment method splits the testimony to test the soft credibility inside."],
      peg: "Peg 3 is MA: Ma's desk with five impeachment tools in a row — inconsistency, bias, character, convictions, capacity."
    },
    "evidence:4": {
      rule: "Hearsay (FRE 801(c)) is a statement the declarant does not make while testifying at the current trial, offered to prove the truth of the matter asserted. Defined out of hearsay: certain prior statements by a witness who testifies and is subject to cross-examination (801(d)(1) — prior inconsistent statements given under oath at a proceeding, prior consistent statements offered to rebut a charge of recent fabrication, and prior identifications); and statements by an opposing party (801(d)(2)) — including adoptive admissions, authorized statements, agent or employee statements within the scope of the relationship, and co-conspirator statements made during and in furtherance of the conspiracy.",
      link: "See a loaf of rye bread labeled with a statement — 'the light was red' — baked OUTSIDE the courtroom. The hearsay rule asks one question: are you offering the loaf as proof the light WAS red (the truth of the matter asserted)? If yes, it stays out unless an exception feeds it in. But some loaves were never hearsay at all. The baker himself now sits on the stand and can be cross-examined about his sworn earlier loaf (801(d)(1)). And a loaf baked by the OPPOSING PARTY is served to him on his own plate (801(d)(2)) — your own words are never hearsay when used against you.",
      sub: ["hearsay", "hear-say parrots", "a parrot repeating what it heard outside court, offered to prove the words were true — the parrot cannot be cross-examined, so the words stay out."],
      peg: "Peg 4 is RYE: the loaf baked out of court — a truth-purpose makes it hearsay; the baker on the stand, or the opponent's own loaf, takes it out of the rule."
    },
    "evidence:5": {
      rule: "FRE 803 exceptions apply whether or not the declarant is available — present sense impression, excited utterance, then-existing state of mind, statements for medical diagnosis, records of regularly conducted activity, public records, and more. FRE 804 requires the declarant's unavailability (privilege, refusal, memory loss, death or illness, or absence despite process) and covers former testimony, dying declarations (made under a belief of imminent death, about its cause), statements against interest, and forfeiture by wrongdoing. Under Crawford, testimonial hearsay from an unavailable declarant is barred by the Confrontation Clause absent a prior opportunity for cross-examination. New York's Dead Man's Statute (CPLR 4519) bars an interested witness from testifying about personal transactions with a decedent in a claim against the estate.",
      link: "See a policeman guarding two gates of hearsay exceptions. Gate 803 swings freely — the declarant may be sitting right there; the exceptions enter because their circumstances guarantee trust: the excited scream, the record made in the regular course of business. Gate 804 is locked behind an UNAVAILABLE sign: it opens only when the declarant cannot testify, and inside wait the dying man's last words about who shot him, and testimony already cross-examined once. At a third, smaller gate stands Crawford, the constitutional guard: TESTIMONIAL statements — made for prosecution — may not pass at all unless the accused once had the chance to cross-examine. In the New York corner, a ghost sits silent (the Dead Man's Statute): the living claimant may not tell the jury about his private deals with the dead man.",
      sub: ["hearsay exceptions", "the two gates", "803: the declarant's availability does not matter — reliability lets it in. 804: the declarant must be UNAVAILABLE — necessity lets it in."],
      peg: "Peg 5 is LAW: the policeman at the two gates and the constitutional third — availability, unavailability, and confrontation."
    },
    "evidence:6": {
      rule: "The attorney-client privilege protects confidential communications between client and counsel made for the purpose of obtaining or providing legal advice; it belongs to the client, survives the client's death, and is lost by waiver or under the crime-fraud exception. The spousal privileges are two: the confidential marital communications privilege (protecting communications made during the marriage, and surviving divorce) and, in federal court, the adverse-testimony privilege, which is held by the witness spouse (Trammel). New York recognizes the communications privilege in CPLR 4502(b).",
      link: "See a shoe box with a lock, labeled CLIENT. Inside it, letters between a client and his lawyer sit in darkness — no judge may lift the lid on confidential communications made for legal advice. The client alone holds the key (the holder), and the lock outlives him. Two cracks can break the box: the client himself opens it in public (waiver), or the letters inside plot a FUTURE crime (crime-fraud). Beside it sits a wedding-ring box — marital communications: what spouses whisper in confidence during the marriage stays locked even after the marriage ends.",
      sub: ["privilege", "the locked box", "a locked box no court may open: the communication is sealed, the holder alone holds the key, and only waiver or crime-fraud breaks the seal."],
      peg: "Peg 6 is SHOE: the locked shoe box — client letters inside, the client's key outside, and the wedding-ring box beside it."
    },
    "evidence:7": {
      rule: "Authentication (FRE 901) requires evidence sufficient to support a finding that the item is what its proponent claims — by a witness with knowledge, by distinctive characteristics, by chain of custody; some documents are self-authenticating under FRE 902 (certified public records, newspapers, acknowledged documents). The original-writing rule (FRE 1002) requires the original to prove the CONTENTS of a writing, recording, or photograph. A duplicate is admissible (1003) unless a genuine question is raised about the original's authenticity or admission would be unfair. Other evidence of contents is allowed (1004) when the originals are lost or destroyed without bad faith, cannot be obtained, are in the opponent's control after notice, or concern a collateral matter.",
      link: "See a cow at the courthouse door with a painting of herself. Before the painting enters, someone must swear 'this is really our cow' — authentication, and the bar is low: enough for a jury to find it. Then the bailiff demands the ORIGINAL cow, not the painting, whenever the fight is about what is written on her hide (the contents). A photograph of the cow — a duplicate — usually serves, unless someone genuinely disputes the original or cries unfairness. And if the cow has died without the proponent's bad faith (the original is lost), testimony about her markings may come in (1004).",
      sub: ["original-writing rule", "the original cow", "to prove what is written ON the cow, bring the cow — the rule demands the original whenever contents are the issue."],
      peg: "Peg 7 is COW: the cow at the door — identified first (authentication), then produced herself when the writing on her hide is the question."
    },
    "evidence:8": {
      rule: "Crawford bars testimonial hearsay from an unavailable declarant whom the accused never had the opportunity to cross-examine. Under Davis v. Washington, statements are nontestimonial when their primary purpose is to enable police assistance in an ongoing emergency, and testimonial when their primary purpose is to establish past events potentially relevant to prosecution; Michigan v. Bryant makes the inquiry objective. Laboratory reports are testimonial (Melendez-Diaz), and a surrogate analyst may not present another's report (Bullcoming); a young child's statements to teachers were nontestimonial in Ohio v. Clark.",
      link: "See ivy growing over a courthouse wall, and carved into the wall a single question: WHY WAS THE STATEMENT MADE? A woman screams to a 911 operator while her attacker is still in the house (Davis — ongoing emergency): her words climb over the wall freely — nontestimonial. Her sister, at the station an hour later, calmly recounts the same attack for the record (testimonial): the ivy strangles those words unless she testifies and is crossed. A lab certificate (Melendez-Diaz) is ivy-covered too — the analyst himself must come, not a substitute (Bullcoming).",
      sub: ["testimonial", "made for the trial", "a statement is testimonial when its primary purpose is to create evidence for prosecution — picture it wearing a tiny tag: FOR TRIAL."],
      peg: "Peg 8 is IVY: the ivy asks every out-of-court statement one question — emergency, or evidence? — and strangles only the evidence-makers who never faced cross-examination."
    },
    "evidence:9": {
      rule: "Judicial notice (FRE 201) covers adjudicative facts not subject to reasonable dispute — facts capable of accurate and ready determination from sources whose accuracy cannot reasonably be questioned. In a civil case the jury must accept a noticed fact; in a criminal case the jury may. A presumption shifts the burden of production; under FRE 301 the burden of persuasion stays where it was (the Thayer 'bursting bubble' approach governs most civil presumptions). The burdens themselves run from preponderance, through clear and convincing evidence, to beyond a reasonable doubt.",
      link: "See a bee judge who refuses to waste the hive's time: the date on a calendar and the geography of the state are stamped NOTICED — no proof needed (judicial notice), and in a civil case the jury must accept the stamp. A presumption is a balloon on a scale: prove the basic fact (a letter was properly mailed) and the balloon lifts the presumed fact (it was received) onto the scale — until the other side pops it with contrary evidence (the bursting bubble), and the scale returns to honest weighing. Three scales stand in the room, marked by weight: preponderance (a feather tips it), clear and convincing, and the criminal scale that needs a boulder.",
      sub: ["presumption", "the balloon on the scale", "a balloon that lifts a presumed fact into place once the basic fact is proved — until contrary evidence pops it: the bursting bubble."],
      peg: "Peg 9 is BEE: the bee judge with his stamp, his balloon, and his three scales — notice, presumption, burden."
    },
    "evidence:10": {
      rule: "The psychotherapist-patient privilege is recognized in federal court (Jaffee v. Redmond) and in New York (CPLR 4507). The clergy-penitent privilege protects confidential communications made for spiritual counsel (CPLR 4505). New York's Shield Law (Civil Rights Law § 79-h) gives journalists an absolute privilege for confidential sources and materials, and a qualified privilege for nonconfidential material. Governmental privileges include state secrets and the informer's privilege, the latter balanced under Roviaro between the public interest in protecting the informer and the defendant's need.",
      link: "See ten toes as ten locked diaries on a shelf, each one a privilege. The therapist's diary (Jaffee) is locked because healing needs honesty. The priest's diary holds what was whispered for spiritual counsel. The journalist's diary has TWO locks in New York: the confidential-source lock is absolute (the Shield Law); the nonconfidential lock is merely qualified. The government's diaries are chained to the wall — state secrets heaviest of all — but the informer's diary sits on a scale (Roviaro): the defendant's need weighed against the danger of exposure.",
      sub: ["Shield Law", "the journalist's shield", "New York's Shield Law is a shield held over the reporter's notebook — absolute for confidential sources, qualified for the rest."],
      peg: "Peg 10 is TOES: ten diaries on ten toes — therapist, priest, journalist, government — each locked, each with its own key-holder."
    },
    "evidence:11": {
      rule: "Present sense impression (FRE 803(1)): a statement describing or explaining an event, made while perceiving it or immediately thereafter — no excitement is required; contemporaneity is the guarantee. Excited utterance (803(2)): a statement about a startling event, made while the declarant was still under the stress it caused — the excitement substitutes for reflection. Then-existing state of mind (803(3)): statements of intent, sensation, or emotion — under Hillmon, a statement of intent is admissible to prove the intended act followed — but the exception does not cover statements of memory or belief offered to prove the fact remembered (Shepard).",
      link: "See a tot narrating his day in three voices. Voice one, calm and live (PRESENT SENSE IMPRESSION): 'The red car is running the light — right now,' spoken as it happens, with no time to invent. Voice two, screaming (EXCITED UTTERANCE): seconds after the crash, still shaking — 'He never braked!' — the shock itself guarantees the honesty. Voice three, pointing forward (STATE OF MIND): 'I am going to meet the rancher tomorrow' — admissible to show he went (Hillmon). But the voice may not point backward: 'the doctor poisoned me last week' is memory, not state of mind, and it is turned away.",
      sub: ["excited utterance", "the scream before reflection", "a statement screamed while the shock still shakes the speaker — no time to fabricate, so the law lets it in."],
      peg: "Peg 11 is TOT: the tot's three voices — narrating now, screaming under shock, pointing forward: present sense, excited utterance, state of mind."
    },
    "evidence:12": {
      rule: "Business records (FRE 803(6)): records of a regularly conducted activity, made at or near the time by (or from information transmitted by) someone with knowledge, kept in the regular course, and shown to be the regular practice — proved by a custodian's testimony or certification; the opponent may still show the source or method lacks trustworthiness. Public records (803(8)) cover the office's own activities, matters observed under a legal duty (with law-enforcement limits in criminal cases), and factual findings from authorized investigations in civil cases and against the government in criminal cases. Learned treatises (803(18)) may be read into evidence when established as reliable authority, but are not received as exhibits.",
      link: "See a tin filing cabinet in a hospital basement: every chart inside was written at the time, by a nurse with knowledge, because charting is the hospital's regular business — the cabinet's ROUTINE is its oath (803(6)). A clerk stamps each drawer with a custodian's certification; a drawer stamped by a forger (untrustworthy) is wheeled out. Beside it stands a government cabinet (803(8)) holding inspectors' findings. And on top sits a medical textbook (803(18)): an expert may be confronted with its pages and passages may be READ aloud — but the book itself may not go to the jury room.",
      sub: ["business records", "the routine cabinet", "records kept by routine, not for litigation — the regularity of the habit is what makes them trustworthy enough to be an exception."],
      peg: "Peg 12 is TIN: the tin cabinet — routine charts in, litigation memos doubted, and the treatise read aloud but never handed over."
    },
    "evidence:13": {
      rule: "Former testimony (FRE 804(b)(1)): testimony given at a prior hearing or deposition by a now-unavailable declarant, offered against a party who had an opportunity and a similar motive to develop it. Dying declarations (804(b)(2)): in a homicide prosecution or a civil case, a statement made under a belief of imminent death, concerning the cause or circumstances of that death. Statements against interest (804(b)(3)) require corroborating circumstances when a statement exposing the declarant to criminal liability is offered in a criminal case. The residual exception (FRE 807) demands equivalent circumstantial guarantees of trustworthiness, materiality, greater probative value than other reasonably available evidence, service of the interests of justice, and advance notice.",
      link: "See a tombstone with three inscriptions and one blank space. The first inscription is the witness's OLD TESTIMONY, already cross-examined once at a prior hearing — it may be read aloud because the other side already had its chance, with a similar motive. The second is the DYING DECLARATION: words carved by a man who believed death was minutes away, about who caused it — no man, the law reasons, meets his maker with a lie. The third is a statement AGAINST the speaker's own interest — people do not fabricate their own ruin. The blank space is the RESIDUAL exception: a statement that fits no inscription may still be carved in, if its trustworthiness is equivalent and the other side received notice.",
      sub: ["dying declaration", "the last words", "words spoken believing death is imminent, about its cause — admitted because the shadow of death is treated as an oath."],
      peg: "Peg 13 is TOMB: the tombstone's inscriptions — former testimony, dying words, against-interest statements — and the blank space the residual exception rarely fills."
    },
    "evidence:14": {
      rule: "Other acts (FRE 404(b)) may not be used to prove propensity, but may prove motive, opportunity, intent, preparation, plan, knowledge, identity, or absence of mistake — M-O-I-P-P-K-I-A — with reasonable notice in criminal cases and Rule 403 balancing (under Huddleston, the judge asks whether a jury could find by a preponderance that the act occurred). The sexual-offense rules cut both ways: FRE 412 (the rape shield) generally bars evidence of the victim's sexual history, with narrow exceptions; FRE 413–415 make the defendant's prior sexual assaults or child molestation admissible — propensity included — in cases of that kind.",
      link: "See a tire with a locked gate at its center: the defendant's past acts may NOT roll through to prove 'he is the type' — propensity, gate locked. But the tire has side doors, each lettered: Motive, Opportunity, Intent, Preparation, Plan, Knowledge, Identity, Absence of mistake. Through these the same acts may roll, if the judge's 403 scale allows. Then the road forks strangely: the VICTIM's sexual past runs into a shield wall (412), while the DEFENDANT's prior sexual assaults roll through an open gate labeled 413 — propensity itself, admitted by Congress's command.",
      sub: ["404(b)", "the side doors", "past acts enter through side doors — motive, intent, identity, and the rest — never through the front gate of propensity."],
      peg: "Peg 14 is TIRE: the tire with the locked front gate and the lettered side doors — plus the 412 shield and the 413 open gate."
    },
    "evidence:15": {
      rule: "Under Daubert, the trial judge is gatekeeper for all expert testimony (FRE 702): the methodology must be reliable — testable and falsifiable, subjected to peer review, carrying a known error rate and controlling standards, and generally accepted (the factors guide, they do not check off mechanically). Joiner bars conclusions that leap too far from the data (the ipse dixit gap). Kumho Tire extends gatekeeping to every expert, including experience-based ones. As amended in 2023, Rule 702 requires the proponent to demonstrate each requirement by a preponderance of the evidence.",
      link: "See a laboratory door with a judge as gatekeeper, holding four inspection tools: a TEST TUBE (can the theory be tested and falsified?), a JOURNAL (peer review and publication), a SPEEDOMETER (the known error rate), and a CENSUS form (general acceptance — one Daubert factor, not the whole Frye test). An expert whose conclusion leaps across a canyon from his data (Joiner) is turned back at the door. The locksmith and the tire engineer queue at the same door (Kumho) — experience is no exemption.",
      sub: ["gatekeeping", "the laboratory door", "the judge stands at the laboratory door: no expert enters until his METHOD — not his résumé — passes inspection."],
      peg: "The gatekeeper judge dries his hands on the towel after handling each expert's method — testability, peer review, error rate, acceptance: the towel's four corners."
    },
    "evidence:16": {
      rule: "Demonstrative aids illustrate testimony but are not themselves evidence unless admitted as substantive exhibits. Summaries (FRE 1006): writings or recordings too voluminous to be conveniently examined in court may be presented as a chart or summary, provided the originals are made available to the opponent for examination or copying. The rule of completeness (FRE 106): when a party introduces all or part of a writing or recorded statement, the opponent may immediately introduce any other part — or any related writing — that in fairness ought to be considered at the same time.",
      link: "See a dish served as a SUMMARY: a mountain of ten thousand receipts — too voluminous to eat one by one — is reduced by the chef to a single chart-dish (1006), but the kitchen must leave the receipt mountain available for the other side to inspect. Then a lawyer serves only the tastiest half of a letter; the rule of completeness (106) lets the opponent demand the WHOLE letter be served at the same sitting — the bitter half included, if fairness requires the context. The plastic model of the accident on the side table is a demonstrative aid: it illustrates, but the jury may not 'eat' it as evidence.",
      sub: ["rule of completeness", "the whole letter", "serve part of a writing, and fairness may force the whole of it onto the table at once — context cannot be sliced away."],
      peg: "Peg 16 is DISH: the summary dish and the whole letter — one reduces a mountain fairly, the other refuses to be served in slices."
    },
    "evidence:17": {
      rule: "CPLR Article 45 collects New York's evidence rules: 4502 (spousal privilege), 4503 (attorney-client), 4518 (business records, with New York's own foundation requirements), 4545 (collateral-source offsets in personal-injury actions), and 4519 — the Dead Man's Statute: an interested witness is incompetent to testify about a personal transaction or communication with a decedent, in an action against the decedent's executor, administrator, or survivor, unless the estate opens the door.",
      link: "See a tack pinning Article 45 to a corkboard as a row of labeled cards. The biggest card is 4519: a GHOST sits in the shadow of the witness chair — the claimant who dealt with the dead man may not narrate their private transaction to the jury, because the only other witness is in the grave (the Dead Man's Statute). The card flips only if the estate itself opens the door by testifying about the transaction. Around it hang the spouse card, the lawyer card, and the business-records card with New York's own foundation checklist.",
      sub: ["Dead Man's Statute", "the silent ghost", "the dead man cannot contradict you, so the interested survivor may not testify about their private dealings — the ghost's silence seals the living witness's lips."],
      peg: "Peg 17 is TACK: the tack through Article 45's cards — and the ghost's card is pinned deepest."
    },
    "evidence:18": {
      rule: "A Sandoval ruling decides in advance whether, and how far, the prosecution may impeach a testifying defendant with his prior crimes: the court balances the prior act's value on credibility against the risk that the jury will use it as propensity or that the defendant will be deterred from testifying — and may compromise by 'sanding down' the conviction to an unspecified felony. Under Molineux, the defendant's prior uncharged crimes are inadmissible to prove propensity but admissible for motive, intent, absence of mistake, identity, or a common scheme — and a Ventimiglia hearing decides their admissibility before trial.",
      link: "See a dove carrying a defendant's past in its beak toward the witness stand. At the Sandoval hearing, the judge trims the dove's feathers: the jury may hear that he was convicted of 'a felony,' but not that it was the same kind of crime now on trial (sanding down) — credibility may enter, propensity may not. At the Ventimiglia hearing next door, the judge inspects OTHER uncharged acts (Molineux): the dove may deliver them only if they prove motive, intent, identity, or a common scheme — never merely that the defendant is a bad man.",
      sub: ["Sandoval", "sanding down the conviction", "the judge SANDS the sharp edges off a prior conviction — the jury learns enough to judge credibility, not enough to convict the character."],
      peg: "The dove with the defendant's past in its beak — sanded at one hearing, inspected at another, and never allowed to argue propensity."
    },
    "evidence:19": {
      rule: "The Evidence run at trial speed: relevance first (401/403); then the character gates (404/405/406); then the witness rules (competency, impeachment); then hearsay (the definition, the 801(d) exclusions, the 803 and 804 exceptions, and the Confrontation Clause); then privilege, authentication, and the original-writing rule. The objection must name the right gate at the right moment, or it is waived.",
      link: "See a bathtub filled with the whole trial's evidence, and you standing over it with seven labeled strainers: Relevance, Character, Witness, Hearsay, Privilege, Authentication, Originals. Each item of proof is poured through the strainers IN ORDER — most objections die at the first strainer they fail. The lab skill is speed: name the strainer the moment the question is asked, because in a real trial — and in the exam's objections drill — a late objection is no objection.",
      peg: "Peg 19 is TUB: the tub of evidence and your seven strainers — pour in order, object on time, and never let hearsay reach the jury unstrained."
    },
    "evidence:20": {
      rule: "Objections-drill discipline: hear the question, name the single best objection — or the exception that defeats it — and state the cure if one exists. The most-tested reflexes: hearsay within hearsay (FRE 805 — each layer needs its own exception), leading questions on direct examination, beyond the scope of the direct, asked and answered, and lack of foundation.",
      link: "See a bloodhound's nose at a shooting range of flying questions: each question is a clay target, and you must call the hit before it lands — 'Hearsay!' 'Leading!' 'Lacks foundation!' One target is a DOUBLE clay (hearsay within hearsay): a business record quoting an excited utterance needs TWO hits, one per layer (805), or it sails into evidence. The drill's rule is the trial's rule: the objection not spoken in time does not exist.",
      sub: ["hearsay within hearsay", "the double clay", "two layers of out-of-court statement stacked in one target — each layer needs its own exception, or the whole thing is excluded."],
      peg: "Peg 20 is NOSE: the nose at the range — call the objection as the target flies; silence is waiver."
    },
    "busassoc:1": {
      rule: "An agency relationship forms when the principal manifests assent that the agent act on the principal's behalf and subject to the principal's control, and the agent consents — no writing or consideration is needed. The principal is bound by the agent's acts within actual authority (express, or implied from the grant and the position), apparent authority (the principal's own manifestations to the third party), or ratification; and an employer is liable for an employee's torts committed within the scope of employment (respondeat superior).",
      link: "See a puppet-master (the principal) holding four ribbons tied to his agent. The first ribbon is his spoken order (express authority); the second is the ribbon the agent's job title itself weaves (implied); the third is a glowing sign the MASTER hung over the agent's desk — 'Regional Purchasing Director' — which third parties are entitled to read even after the master privately fires her (apparent authority, until they get notice). The fourth ribbon the master ties AFTER the act, nodding at a deal he never ordered (ratification). In Watteau v. Fenwick the manager was forbidden to buy cigars, bought them anyway, and the hidden owner still had to pay the cigar merchant: the sign over the pub, not the secret instruction, is what the third party sees.",
      sub: ["agency", "the agent", "a secret agent acting on his boss's orders — the boss is bound by what the agent does within the mission the boss gave him, or appeared to give him."],
      peg: "Peg 1 is TIE: the necktie is the ribbon itself — one tie binds agent to principal, and every authority question asks which ribbon of the tie the act hangs from."
    },
    "busassoc:2": {
      rule: "A general partnership is an association of two or more persons to carry on as co-owners a business for profit (RUPA § 202) — no filing and no intent to 'form a partnership' is required, and profit-sharing is the strongest signal of its existence. Each partner is an agent of the partnership whose ordinary-course acts bind the firm (§ 301), partners are personally liable for partnership obligations, and partners owe each other fiduciary duties of loyalty and care.",
      link: "See the partner-ship: two captains steering ONE ship, each with a hand on the wheel — whatever either captain does on the ordinary voyage binds the ship and the other captain. The ship exists the moment they sail for shared profit, even if they never painted the word 'partnership' on the hull. Now watch Salmon (Meinhard v. Salmon): the silent captain sleeps below deck while Salmon is offered a grand new ship — a new lease swallowing the old one's site and far more — and Salmon signs for it alone, in secret. Cardozo hauls him up: co-adventurers owe 'the punctilio of an honor the most sensitive,' stricter than the morals of the marketplace, and the silent partner takes a share of the new ship.",
      sub: ["partnership", "partner-ship", "two captains steering one ship together — each captain's ordinary acts bind the ship, and neither may secretly take the ship's opportunities for himself."],
      peg: "Peg 2 is NOAH: Noah loads his ark two by two, and partners board the same way — in pairs, sharing one vessel and one fate; check the manifest for profit-sharing and you have found the partnership."
    },
    "busassoc:3": {
      rule: "A corporation comes into existence when its articles of incorporation are filed (de jure); the de facto corporation and corporation-by-estoppel doctrines rescue good-faith defects only narrowly under modern statutes. A promoter is personally liable on contracts made for a corporation not yet formed unless the contract says otherwise. The corporate veil is pierced only in exceptional cases — domination of the corporation plus fraud or injustice — and undercapitalization or a shareholder's use of multiple thin corporations, without more, is not enough (Walkovszky v. Carlton).",
      link: "See Carlton standing behind a row of TEN cardboard taxi cabs, each holding exactly two real cabs' worth of business and a wallet-sized minimum insurance card. A gravely injured pedestrian (Walkovszky) tries to tear through the cardboard to reach the man behind all ten — and the Court of Appeals holds the cardboard up: running many thin corporations to cabin liability within the insurance the statute itself set states no piercing case, absent allegations that the shareholder ran the corporations as his personal pocket or stripped them to defeat this very claim. Beside the cabs, a promoter sells tickets to a theater that has not been built: until the corporation exists and adopts his contract, every ticket debt is his own.",
      sub: ["piercing the veil", "tearing the cardboard", "the court lets a claimant tear through the corporation's cardboard wall to the owner behind it only when the owner dominated the wall and used it to work a fraud or injustice."],
      peg: "Peg 3 is MA: your Ma holds the cardboard veil up to the light and refuses to tear it — thin cardboard alone is not fraud; she looks for the owner's own hand moving money through it as if it were his wallet."
    },
    "busassoc:4": {
      rule: "Directors and officers owe the corporation duties of care and loyalty. Care means an INFORMED decision: the business judgment rule protects only decisions made in good faith, disinterestedly, and on a reasonably informed basis — approving a merger without reading the agreement or obtaining any valuation is gross negligence (Smith v. Van Gorkom). Loyalty forbids self-dealing and the taking of a corporate opportunity — an opportunity the corporation is financially able to exploit, in its line of business, in which it has an interest or expectancy (Guth v. Loft).",
      link: "See the Trans Union boardroom (Van Gorkom): a giant clock spins through a two-hour meeting while the merger agreement sits UNOPENED on the table and the $55 price tag is pulled out of the chairman's hat — no valuation study, no reading, no deliberation. The business judgment rule's shield hangs on the wall, but it covers only directors who did their homework; this board reaches for the shield and finds it is made of paper. In the corner, a second director (Guth) watches a golden egg labeled PEPSI OPPORTUNITY being laid in the corporation's own nest — and slips it into his own basket. That is the loyalty breach in one picture: the egg belonged to the nest.",
      sub: ["corporate opportunity", "the golden egg in the company's nest", "an opportunity laid in the corporation's nest — in its line of business, which it could have taken — may not be carried off in a fiduciary's own basket."],
      peg: "Peg 4 is RYE: the unread merger agreement is a loaf of rye bread the board approved without slicing — they priced the loaf, praised the loaf, and sold the company, all without ever looking inside it."
    },
    "busassoc:5": {
      rule: "In a close corporation the shareholders owe one another a strict, partnership-like duty of good faith and loyalty: when the corporation repurchases a controlling shareholder's shares, it must offer every shareholder an equal opportunity to sell a proportionate share on the same terms (Donahue v. Rodd Electrotype). Voting trusts separate the vote from the economics by depositing legal title with trustees for a stated period (commonly capped at ten years). And under New York BCL § 630, the ten largest shareholders of a corporation whose shares are not publicly traded are personally liable for unpaid wages owed to the corporation's employees.",
      link: "See a family bakery (Donahue): the father sells his slice back to the bakery at a premium price while his daughter, a minority holder, is refused any chance to sell hers — frozen into an illiquid minority while the family extracts the value. The court re-slices the pie: an equal opportunity for every holder, on the same terms. Next to the bakery, shareholders drop their ballots into a locked vault (the voting trust) whose trustees vote the shares for the trust's term. And at the bakery's counter stand the unpaid bakers: BCL § 630 sends their wage bill not to the empty till but to the TEN LARGEST pie-holders personally.",
      sub: ["voting trust", "ballots in a vault", "the shares' votes are locked in a vault and voted by the trustees, while the owners keep the economic slices — voting and ownership, separated on purpose."],
      peg: "Peg 5 is LAW, the policeman: he counts off the ten largest shareholders on his fingers and hands them the unpaid wage bill — in New York, the biggest owners are the backstop for wages."
    },
    "busassoc:6": {
      rule: "A limited partnership is formed by filing a certificate of limited partnership: at least one general partner, who manages and is personally liable, and at least one limited partner, who contributes capital and is not liable beyond that contribution. The old ULPA control rule — a limited partner who participated in control forfeited the shield — has been abolished or narrowed to nothing by RULPA and the 2001 Act: participation alone no longer forfeits limited liability; liability requires that a third party reasonably believed, from the limited partner's own conduct, that he was a general partner.",
      link: "See a ship with ONE captain on the bridge (the general partner — his own house and goods answer for the ship's debts) and the investors riding in a glass cabin below deck (the limited partners — they may watch, advise, and vote on fundamental matters, and their loss stops at their ticket price). Under the OLD law, a passenger who so much as touched the wheel was thrown out of the cabin and made a captain, liable for everything. Under the modern statutes the passenger keeps his seat and his shield even with a hand on the wheel — unless a creditor can show he reasonably believed, from the passenger's own conduct at the helm, that the passenger WAS the captain.",
      sub: ["limited partner", "the passenger investor", "a passenger who pays for the voyage but does not sail the ship — his risk ends at his ticket, and grabbing the wheel no longer makes him captain."],
      peg: "Peg 6 is SHOE: the general partner's shoe is on the gas pedal and the limited partner's shoes are up on the dashboard — the exam trap is the old rule that a shoe near the pedal forfeited the shield; the modern shoe stays safe."
    },
    "busassoc:7": {
      rule: "Where an agent with actual authority contracts for an UNDISCLOSED principal, both the agent and the principal (once discovered) are liable to the third party — but the third party gets only ONE satisfaction: an election to hold one, made with knowledge, bars recovery from the other. The undisclosed principal may enforce the contract unless its terms exclude him or the agent's misrepresentation about dealing for himself was material. Termination of the agency ends actual authority at once, but apparent authority lingers until third parties receive notice.",
      link: "See an agent signing contracts at a desk while his principal hides behind a curtain, masked (the undisclosed principal). When the curtain is pulled back, the third party points his collecting finger — and must choose: he may take his one judgment from the man at the desk OR from the man behind the curtain, never both; the finger that settles on one makes the other vanish. Across the room, a FIRED agent still wears the company uniform and keeps signing deals: his actual authority died with the firing, but his apparent authority lives on in the uniform until the principal mails out notice letters that snatch the uniform back from everyone who had seen him wear it.",
      sub: ["undisclosed principal", "the man behind the curtain", "a principal the third party never saw: he is bound when discovered, but the third party must elect one satisfaction — the curtain hides him, it does not multiply the recovery."],
      peg: "Peg 7 is COW: picture the principal as a cow hidden behind the barn door while her calf signs at the fence — the buyer who discovers the cow must milk ONE of them; the law allows a single bucket, not two."
    },
    "busassoc:8": {
      rule: "Dissolution begins a partnership's end but does not end it: the partnership continues for the purpose of WINDING UP (RUPA §§ 801–803). On winding up, assets are applied in the § 807 waterfall — partnership creditors first (partner-creditors among them), then the partners' capital and profit accounts, with partners personally liable for any shortfall. A partner who merely DISSOCIATES from a partnership that continues does not force liquidation: the partnership buys out his interest at its § 701 value instead.",
      link: "See the partner-ship from Lecture 2 sailing into its last port and being taken apart plank by plank on the dock — that is dissolution: the ship still legally floats, but only to be dismantled, never to sail again. The harbor master pays out the ship's value down a three-tier WATERFALL carved into the dock: the outside creditors drink first, then the partners who lent the ship money, and only then do the captains divide what is left by their accounts — and if the waterfall runs dry before the creditors are paid, the captains pay from their own pockets. One captain refuses the dismantling altogether: he steps into a lifeboat with a buyout check (§ 701) while the ship sails on without him — dissociation, not dissolution.",
      sub: ["winding up", "winding the ship's rope", "coiling the partnership's ropes on the dock for the last time — the business still exists, but only to be finished: debts paid, accounts settled, nothing new begun."],
      peg: "Peg 8 is IVY: ivy creeps over the dismantled ship and across the waterfall carved in the dock — creditors, capital, then profits, in that order, and the ivy covers any partner who tries to climb out of order."
    },
    "busassoc:9": {
      rule: "Shareholder voting runs on mechanics: the shareholder of RECORD on the record date votes; a proxy is revocable by default and becomes irrevocable only if it states so and is coupled with an interest; treasury shares and shares held by a majority-owned subsidiary do not vote or count toward quorum; cumulative voting multiplies each share's votes by the number of seats and lets them be concentrated on one candidate. And management may not manipulate the voting machinery inequitably — advancing the meeting date to obstruct a proxy contest is void even if a bylaw permits it (Schnell v. Chris-Craft).",
      link: "See the annual meeting as a town hall. Management, facing insurgents at the door, secretly drags the meeting a month EARLIER and shrinks the room (Schnell) — the Delaware court drags the chairs back and voids the maneuver: machinery that is legal in form is void when turned against the franchise itself. In the hall, shareholders who cannot attend hand paper ballots to stand-ins (proxies): most ballots can be snatched back at any moment, but one is CHAINED to a mortgage deed (a proxy coupled with an interest) and cannot be revoked. A shareholder with cumulative voting takes his pile of ballots — shares times seats — and stacks every one on a single candidate, guaranteeing a cohesive minority its seat.",
      sub: ["proxy", "a stand-in with your ballot", "an agent for voting only: he holds your ballot at the meeting, and you may take it back — unless the ballot is chained to an interest of his own, like a pledge."],
      peg: "Peg 9 is BEE: every shareholder-bee may send a proxy bee to cast its ballot — a chained bee (coupled with an interest) cannot be called home, and the queen may not move the hive's meeting to dodge the swarm."
    },
    "busassoc:10": {
      rule: "Dividends may be paid only from lawful funds. In Delaware (DGCL § 170) that means SURPLUS — net assets minus capital — or, if there is no surplus, net profits of the current and/or preceding fiscal year (the 'nimble dividends' rule); the board may create surplus by a good-faith revaluation of assets to fair value (Klang v. Smith's Food). Under the MBCA the tests are solvency-based. A dividend may never be paid while the corporation is insolvent, and directors who assent to an unlawful dividend are liable for it, subject to a good-faith reliance defense.",
      link: "See the corporation's cash as water in a glass tank with a bold line painted around it labeled CAPITAL. The directors may ladle dividends only from the water ABOVE the line — that water is surplus. In Klang the book numbers said the water sat below the line, so the board re-measured the tank with a fair-value ruler (fresh appraisals, accepted methods) and the waterline lawfully rose: revaluation surplus is real surplus. Below the line sits a small separate cup of this year's and last year's profits — the nimble-dividend cup — from which Delaware lets the board ladle even when the tank shows a deficit. But a director who ladles from the capital water itself watches the corporation's creditors march the ladle back to HIM, personally.",
      sub: ["surplus", "the water above the capital line", "net assets minus capital: only the water above the painted line may be ladled out as dividends — the line itself is the shareholders' stake the creditors stand behind."],
      peg: "Peg 10 is TOES: count the lawful dividend on your toes — surplus first, nimble profits second, and never a toe dipped below the capital line or into an insolvent tank."
    },
    "busassoc:11": {
      rule: "In a statutory merger the surviving corporation succeeds to all assets and liabilities of the constituents BY OPERATION OF LAW, after board adoption and shareholder approval of the merger agreement (with short-form exceptions for parent-subsidiary mergers). Structure controls everything — approvals, successor liability, and appraisal all follow the form chosen, not the economics. A shareholder who dissents and perfects his rights gets APPRAISAL: a judicial determination of the fair value of his shares, paid in cash (Weinberger v. UOP liberalized appraisal proof and held freeze-out mergers to entire fairness — fair dealing plus fair price).",
      link: "See two rivers merging into one (the statutory merger): the surviving river carries BOTH fleets' cargo and both fleets' debts downstream automatically — no separate deeds, because the law itself does the carrying. On the bank stands a shareholder who refuses to sail: he holds a ticket stamped APPRAISAL, and a judge weighs his shares on a great scale and pays him their fair value in cash. In Weinberger the parent company (Signal, owning 50.5% of UOP) hid its own study showing the shares were worth up to $24 while paying the minority $21 — the scale was rigged with a thumb, and the court threw out the weighing: a freeze-out must be entirely fair, in dealing and in price.",
      sub: ["appraisal", "the judge's scale on the riverbank", "the dissenter's exit: instead of sailing with the merged company, he has a judge weigh his shares and takes their fair value in cash."],
      peg: "Peg 11 is TOT: the little tot stands on the riverbank clutching his shares, too small to stop the merger — so the law gives him the scale instead: perfect the appraisal, and the judge weighs what the tot is owed."
    },
    "busassoc:12": {
      rule: "A claim is DERIVATIVE only if the corporation suffered the harm AND the corporation receives the recovery (Tooley); a claim for harm to the shareholders individually is direct. A derivative plaintiff must have owned stock when the wrong occurred and must first make a DEMAND on the board to sue — unless demand is excused as futile: under Aronson, particularized facts creating reasonable doubt that the directors were disinterested and independent, or that the challenged act was a valid exercise of business judgment (Rales governs where the board made no decision). A special litigation committee's motion to dismiss is reviewed under Zapata's two steps in Delaware; New York's Auerbach defers to the committee's independence and procedures.",
      link: "See the corporation as a giant patient in a hospital bed, injured by its own doctors (the directors). A shareholder-relative wants to sue the doctors ON THE PATIENT'S BEHALF — that is a derivative suit, and every dollar recovered is paid into the patient's own account, never the relative's pocket (Tooley's two questions: who was hurt? who gets paid?). Before suing, the relative must hand the hospital board a written DEMAND asking it to sue its own doctors — unless the board IS the doctors (futility: Aronson asks whether particularized facts raise reasonable doubt about their independence or their judgment). If the board appoints a committee of outside specialists to investigate (the SLC), Delaware's Zapata lets the court check the committee's work AND apply its own judgment; New York's Auerbach checks only the committee's independence and the adequacy of its investigation.",
      sub: ["derivative suit", "suing for the patient", "the shareholder sues in the corporation's name for the corporation's injury — he is the relative at the bedside, and the recovery belongs to the patient."],
      peg: "Peg 12 is TIN: the recovery is coins dropped into the corporation's tin, never the plaintiff's — and the demand letter goes into the tin first, unless the tin's own keepers are the thieves."
    },
    "busassoc:13": {
      rule: "When the board acts in a control contest, enhanced scrutiny replaces the business judgment rule. UNOCAL: a defensive measure requires reasonable grounds for believing a danger to corporate policy and effectiveness existed, and a response reasonable in relation to the threat (Unitrin adds: not draconian — neither coercive nor preclusive). REVLON: once the sale or breakup of the company is inevitable, the board's duty changes from defending the enterprise to obtaining the best value reasonably available for the shareholders. Entire fairness governs conflicted-controller deals, and under CORWIN a fully informed, uncoerced vote of disinterested shareholders restores business-judgment review of an arm's-length sale.",
      link: "See a castle under siege. While the board merely DEFENDS it, the court measures the castle's new walls against the attacker's battering ram: walls proportioned to the ram stand (Unocal); a wall so total it locks the shareholders inside forever (draconian) falls. But the moment the board hangs a FOR SALE sign on the gate (Revlon), the game changes completely: the defenders must put down their shields, pick up an AUCTIONEER'S GAVEL, and their only remaining duty is the highest bid reasonably available. After the sale, if the disinterested shareholders approved it fully informed and uncoerced, the whole transaction is washed clean in the Corwin bath and the business judgment rule returns.",
      sub: ["Revlon duties", "the auctioneer's gavel", "once the sale is inevitable, the board stops being the castle's defenders and becomes its auctioneers — the only question left is the best price reasonably available."],
      peg: "Peg 13 is TOMB: the tombstone is the castle's sale marker — once Revlon mode begins, the board's job is to chisel the highest price onto the stone before the company is buried in the buyer's hands."
    },
    "busassoc:14": {
      rule: "Rule 10b-5 liability requires a material misrepresentation or omission, scienter, a connection with the purchase or sale of a security, reliance, and loss causation; only actual purchasers and sellers may sue. Insider trading rests on a breached duty: the CLASSICAL theory (insiders trading in their own company's stock) and the MISAPPROPRIATION theory (outsiders trading on information taken in breach of a duty to its source); a tippee is liable only if the tipper breached for a PERSONAL BENEFIT (Dirks). Section 16(b) is separate and strict: statutory insiders must disgorge ANY profit from a purchase and sale (in either order) within six months — no scienter and no actual misuse of information required.",
      link: "See a casino where one player (the insider) plays with the deck's marked cards visible only to him — that is classical insider trading. At the next table sits Dirks, an analyst told by whistleblowers that a company's books are fraud: the whistleblowers gained NOTHING by telling (they were exposing the fraud), so there was no breach, and Dirks — who passed the warning to clients who sold — walks free; tippee liability is only as strong as the tipper's breach and benefit. Over both tables hangs a mechanical six-month claw (§ 16(b)): an officer who buys and sells within six months watches the claw sweep his profit back to the company automatically — the claw never asks what he knew or intended.",
      sub: ["short-swing profits", "the six-month claw", "§ 16(b)'s mechanical claw: any insider profit from a buy and a sell inside six months is swept back to the corporation — strict liability, no scienter, no excuses."],
      peg: "Peg 14 is TIRE: the tire rolls over every buy-sell pair an insider makes inside six months and flattens the profit out of his pocket and back to the company — the tire does not care what he knew."
    },
    "busassoc:15": {
      rule: "A corporation is voluntarily dissolved by board proposal and shareholder approval followed by articles of dissolution; it then continues in existence for WINDING UP — collecting assets, paying creditors in priority order, and distributing the remainder. Courts may dissolve involuntarily for deadlock, oppression, or insolvency, but dissolution is a last resort: for a deadlocked yet solvent and functioning corporation, Delaware prefers appointing a CUSTODIAN (or provisional director) to break the tie over destroying the enterprise (DGCL § 226), and directors who distribute assets ahead of creditors answer personally.",
      link: "See a profitable company as a car with TWO steering wheels and two 50/50 drivers, each steering against the other — the car is deadlocked but its engine runs and its tank is full. The shareholders beg the court to scrap it (dissolution). Delaware's court refuses the crusher: it installs a third driver in the middle seat — the CUSTODIAN — whose hands break every tie while the car keeps earning. Only a truly wrecked car (insolvent, abandoned, or oppressively run) goes to dissolution, where the winding-up crew must pay the creditors standing at the gate before a single part is handed to the shareholders.",
      sub: ["custodian", "the tie-break driver", "a court-appointed third driver for a deadlocked corporation: he breaks the tie and keeps the company alive instead of letting the court scrap a going concern."],
      peg: "Peg 15 is TOWEL: nobody throws in the towel on a solvent company — the towel stays folded on the custodian's middle seat while he drives, and it is thrown only when the enterprise is truly wrecked."
    },
    "busassoc:16": {
      rule: "A judgment creditor of an LLC member gets a CHARGING ORDER against the member's transferable interest: the creditor receives only the distributions the member would receive, if and when the LLC declares them — no vote, no management rights, no power to compel a distribution or a dissolution. In most states the charging order is the creditor's EXCLUSIVE remedy, protecting the non-debtor members from an unwanted co-owner; foreclosure of the charged interest, where allowed, transfers only the economic interest. The exception is the SINGLE-MEMBER LLC (Olmstead v. FTC): with no innocent members to protect, the creditor may levy on the whole interest.",
      link: "See a creditor standing at the LLC's kitchen door holding an empty BOWL (the charging order). He may catch only the soup the members choose to ladle out — distributions, when and if declared. He may not enter the kitchen, stir the pot, order dinner, or sell the stove: the bowl is his whole remedy, because the other cooks inside never agreed to cook with him. But Olmstead's LLC has only ONE cook: the FTC walks straight through the door and takes the entire kitchen — with no innocent co-members to protect, the charging order is not exclusive and the whole interest may be seized.",
      sub: ["charging order", "the bowl at the door", "the member's creditor holds a bowl outside the LLC's door: distributions may be ladled into it, but the creditor never gets a seat at the table or a hand on the stove."],
      peg: "Peg 16 is DISH: the creditor's dish stays outside the door — it is filled only when the members serve a distribution, unless the LLC has a single member, in which case the dish becomes the whole kitchen."
    },
    "busassoc:17": {
      rule: "A stockholder may inspect the corporation's books and records for a PROPER PURPOSE — a purpose reasonably related to his interest as a stockholder — on a written demand under oath stating the purpose and the records sought (DGCL § 220; New York's BCL § 624 is broader for financial records and minutes). Investigating wrongdoing is a proper purpose, but the stockholder must first show a CREDIBLE BASIS — some evidence from which the court can infer possible mismanagement, the lowest possible burden — and the inspection is confined to records shown to be necessary and essential to that purpose (Thomas & Betts).",
      link: "See a shareholder detective admitted to the corporation's record room holding a FLASHLIGHT (his § 220 demand — written, under oath, purpose stated). He may not ransack the room: the flashlight's beam may touch only the drawers tied to his stated purpose, category by category (Thomas & Betts). And before the beam may hunt for wrongdoing, he must show the judge a single suspicious FINGERPRINT — a restatement, a fine, an odd pattern: that is the credible basis, the lowest burden in the law, but a real one. What the beam finds becomes the particularized facts that power the derivative suit of Lecture 12 — § 220 is the front door of modern fiduciary litigation.",
      sub: ["credible basis", "one fingerprint", "the smallest possible showing — a single fingerprint of evidence suggesting mismanagement — is enough to open the books for an investigation, and nothing less will do."],
      peg: "Peg 17 is TACK: the demand is pinned to the boardroom door with a thumbtack — under oath, purpose written on its face — and the tack holds only the pages that the stated purpose names."
    },
    "busassoc:18": {
      rule: "The capstone method: work every problem through its stations in order — classify the claim (direct or derivative under Tooley), pick the standard of review (business judgment, Unocal, Revlon, entire fairness), and run the process facts. And open every practice question with ENTITY SELECTION: score each candidate form on the liability shield, the tax treatment (pass-through versus entity-level double tax), management and control, transferability and exit, and the formalities each form demands — check-the-box lets an eligible LLC choose its tax classification.",
      link: "See a tailor's shop with five suits on a rack — sole proprietorship, general partnership, limited partnership, LLC, corporation — and FIVE measuring tapes hanging beside them: SHIELD, TAX, CONTROL, EXIT, FORMALITY. The founder is measured with every tape before any suit is chosen; the same client is a different fit in a different suit. Behind the counter the capstone's two files run the course's stations like a railway: the founder dispute stops at loyalty, oppression, and the derivative-demand station; the hostile bid stops at the poison pill, the white knight, and the controller — and at each station the conductor asks the same three questions: whose claim, which standard, what process?",
      sub: ["entity selection", "trying on the five suits", "choosing a business form is fitting a suit with five tapes — shield, tax, control, exit, formality — and the right answer is a comparison, not a conclusion."],
      peg: "Peg 18 is DOVE: the dove is released over the rack of suits carrying the five measuring tapes in its beak — it lands on the one form measured to fit, and peace (the right choice) is a comparison honestly made."
    },
    "busassoc:19": {
      rule: "A BENEFIT CORPORATION is a for-profit corporation whose charter states a public-benefit purpose: its directors must BALANCE the shareholders' pecuniary interests, the interests of those materially affected by the corporation's conduct, and the specific public benefit in the charter — and only shareholders (in a benefit-enforcement proceeding) can police that balance; the beneficiaries themselves acquire no enforceable rights. A NONPROFIT corporation's core is the NON-DISTRIBUTION constraint: its income and assets may never be distributed to insiders, and its charitable assets are dedicated to their purposes under attorney-general supervision. 'Certified B Corp' is a private certification, not a legal form.",
      link: "See a THREE-LEGGED STOOL (the benefit corporation): one leg is the shareholders' money, one leg is everyone materially affected by the company's conduct, and one leg is the public benefit written in the charter — the board must keep the seat level on all three legs, and if it saws one off, only the shareholders may complain. Beside it stands the nonprofit VAULT: money flows in through donations and revenue, but there is NO SPIGOT on the inside wall — nothing may flow out to the directors or members, and the attorney general holds a key to audit the vault. Across the street, an ordinary corporation wears a paper 'Certified B Corp' sticker bought from a private club: a sticker of pride, not a charter — peel it off and the corporation underneath is unchanged.",
      sub: ["non-distribution constraint", "the vault with no spigot", "the nonprofit's defining rule: assets flow in for the mission and may never flow out to insiders — the absence of the spigot is what makes it a nonprofit."],
      peg: "Peg 19 is TUB: the nonprofit's money sits in a tub with the drain welded shut to insiders — funds pour in for the charitable purpose, and the attorney general, not the tub's keepers, watches the waterline."
    },
    "conlaw:1": {
      rule: "Federal courts decide only genuine Cases and Controversies (Article III): no advisory opinions, and the plaintiff must establish STANDING at every stage — (1) a concrete and particularized injury in fact, actual or imminent; (2) causation, the injury fairly traceable to the defendant's conduct; and (3) redressability, a likelihood that a favorable decision will redress it (Lujan v. Defenders of Wildlife). Marbury v. Madison grounds the whole structure: the Court claimed the power of judicial review while denying itself the mandamus the Constitution did not authorize.",
      link: "See Marbury's undelivered commission: Chief Justice Marshall holds the little paper commission in one hand — and lets it go, because the statute authorizing the Court to issue it exceeded Article III — while with the other hand he lifts the giant gavel of JUDICIAL REVIEW, the power to strike down acts of Congress, which the case itself created. Then see the courthouse door guarded by a THREE-LEGGED STOOL (standing): injury, causation, redressability. The Lujan plaintiffs try to stand on it with one leg made of fog — 'someday' they may return to Egypt or Sri Lanka to see the endangered animals — and the stool collapses: a someday intention is not an imminent injury, and a leg of fog holds no one.",
      sub: ["standing", "standing on the stool", "someone standing on a three-legged stool to reach the courthouse door — saw off any leg (injury, causation, redressability) and the plaintiff falls before the merits begin."],
      peg: "Peg 1 is TIE: Marshall's necktie is the commission's ribbon — he trades the little tie for the great gavel, and every plaintiff since must first tie the three standing legs tight."
    },
    "conlaw:2": {
      rule: "Congress's powers are enumerated, implied, and limited. Under McCulloch v. Maryland, the Necessary and Proper Clause authorizes means plainly adapted to legitimate enumerated ends, and the states may not tax or burden federal instrumentalities. Congress may tax and spend for the general welfare: a levy whose features are punitive is a PENALTY outside the taxing power, while one that raises revenue through the IRS without scienter may stand as a tax (NFIB v. Sebelius). Conditions on federal funds must serve the general welfare, be unambiguous, be related to the program, violate no independent constitutional bar, and stop short of coercion (South Dakota v. Dole). Section 5 of the Fourteenth Amendment lets Congress ENFORCE the Amendment's guarantees with legislation congruent and proportional to the violations — not redefine them.",
      link: "See Maryland's tax collector stamping a tax onto the federal Bank's banknotes (McCulloch) — and the stamp MELTS: the power to tax a federal instrumentality is the power to destroy it, and the Supremacy Clause forbids the states to retard the nation's operations. Beside the Bank, Congress holds a giant CARROT of highway funds offered to South Dakota with five strings tied to it (Dole's five conditions) — a carrot with strings is encouragement and is allowed. But in NFIB the carrot has become a GUN: accept the Medicaid expansion or lose every existing Medicaid dollar — and the Court calls that what it is, coercion, not a condition. Behind both, Congress carries a toolbox (the Necessary and Proper Clause) behind its enumerated list: any tool plainly adapted to a listed job comes along.",
      sub: ["necessary and proper", "the elastic toolbox", "a toolbox Congress carries behind the enumerated powers — any tool plainly adapted to a listed job fits inside; the toolbox stretches, but it is still tied to the list."],
      peg: "Peg 2 is NOAH: Noah builds the federal Bank like an ark with tools that never appeared on his manifest — if the tool is plainly adapted to the voyage, it comes aboard; Maryland's tax stamp is thrown overboard."
    },
    "conlaw:3": {
      rule: "Presidential power is measured against Congress under Justice Jackson's YOUNGSTOWN framework: Category 1 — the President acts with Congress's express or implied authorization, and his authority is at its maximum (his own plus all Congress can give). Category 2 — Congress has neither granted nor denied authority: the zone of twilight, where the President relies on his independent powers. Category 3 — the President acts against Congress's express or implied will: his power is at its lowest ebb, his own minus Congress's. President Truman's seizure of the steel mills fell in Category 3 and was invalidated.",
      link: "See the President as a great BALLOON with three air gauges on its side. In Category 1, Congress itself works the pump — the balloon swells to maximum size, carrying the President's own air plus all the air Congress can give. In Category 2 the pump stands unplugged beside him (Congress silent): the balloon floats on his own air alone, in the twilight. In Category 3, Congress is actively sucking the air OUT — the balloon is a wrinkled skin holding only the President's own constitutional breath, minus Congress's. Now watch Truman, holding that wrinkled skin, try to lift the nation's steel mills during the Korean War: the mills do not move. Lawmaking is not execution, and at the lowest ebb there is nothing to lift them with.",
      sub: ["Youngstown framework", "the three gauges", "three gauges on the presidential balloon: Congress pumping (maximum), Congress silent (twilight), Congress draining (lowest ebb) — read the gauge before judging the act."],
      peg: "Peg 3 is MA: your Ma reads the three gauges on the balloon at the steel-mill gate and shakes her head at the wrinkled skin: at its lowest ebb, the presidency cannot seize the mills."
    },
    "conlaw:4": {
      rule: "Equal protection is a sorting doctrine: identify the classification, then the tier. STRICT SCRUTINY — for suspect classes (race, national origin) and burdens on fundamental rights — requires a compelling governmental interest and narrow tailoring; ALL racial classifications, federal or state, benign or invidious, get strict scrutiny (Adarand). INTERMEDIATE SCRUTINY — for quasi-suspect classes such as sex — requires an important interest and a substantial relation. Everything else gets RATIONAL-BASIS review. After Students for Fair Admissions v. Harvard, race-conscious admissions programs fail strict scrutiny: the interests asserted were not measurable, and the means were not narrowly tailored.",
      link: "See three staircases up to the courthouse. The strict-scrutiny staircase is nearly vertical and GREASED — the government almost always slides down it ('strict in theory, fatal in fact'). The intermediate staircase is steep but climbable with real effort. The rational-basis staircase is a flat welcome mat the government strolls across. Now watch the classification being sorted: a racial classification is carried to the greased stair NO MATTER whose ox is gored — Adarand's federal set-aside and a state's alike, benign and invidious alike — and Harvard's admissions file, with its unmeasurable diversity goals and its racial plus-factors, slides all the way down in SFFA.",
      sub: ["strict scrutiny", "the greased stair", "a staircase so steep and greased the government almost never climbs it: a compelling interest, narrowly tailored — skepticism, consistency, and congruence for every racial classification."],
      peg: "Peg 4 is RYE: the racial classification is a loaf of rye that must be carried up the greased stair without dropping it — the loaf almost never arrives, and that is the point of the test."
    },
    "conlaw:5": {
      rule: "The Fourteenth Amendment's liberty protects SUBSTANTIVE rights beyond procedure: those deeply rooted in the nation's history and tradition and implicit in the concept of ordered liberty, carefully described (Glucksberg; Dobbs). The family's composition is such a right: the state may not define 'family' so narrowly that a grandmother living with her son and her two grandsons — cousins to each other — commits an offense (Moore v. City of East Cleveland); and parents hold a protected liberty to direct their children's upbringing and education (Meyer v. Nebraska).",
      link: "See a grandmother's house in East Cleveland (Moore): the city's zoning inspector arrives with a SAW to cut her household to the ordinance's definition of family — her son may stay, but one grandson must go, because the two boys are cousins, not brothers. The saw strikes the house's FOUNDATION and bounces off: the foundation is the extended family itself, sunk deep in the nation's history and tradition, and the Constitution protects the sanctity of the family precisely because the institution is that deeply rooted. Next door, a Nebraska teacher (Meyer) teaches a child German while the state tries to tape her mouth shut — the tape peels away: directing a child's education is the parents' liberty, not the state's.",
      sub: ["deeply rooted", "the family tree's roots", "a right counts as fundamental when its roots reach deep into the nation's history and tradition — picture the family tree whose roots crack the zoning ordinance."],
      peg: "Peg 5 is LAW, the policeman: the policeman-inspector at the grandmother's door is turned away by the roots bursting up through her porch — the law may police the house, but it may not saw the family."
    },
    "conlaw:6": {
      rule: "Congress may delegate legislative power only with an INTELLIGIBLE PRINCIPLE to guide the delegate (the nondelegation doctrine — dormant since 1935's Panama Refining and Schechter, the only two invalidations). All legislative action must satisfy bicameralism and presentment: the one-House LEGISLATIVE VETO is unconstitutional (INS v. Chadha). And the President's removal power limits Congress's ability to insulate officers: a single agency head protected by for-cause removal unduly restricts the President (Seila Law), while multimember commissions and inferior officers may receive protection (Humphrey's Executor; Morrison).",
      link: "See Chadha standing at a door while ONE House of Congress tries to stamp DEPORTED on his papers with a one-handed stamp — the Court melts the stamp: action that alters legal rights is legislative, and legislation needs BOTH Houses and presentment to the President; efficiency does not amend Article I. Across the room, Congress hands an agency a giant checkbook with one line of instructions written in it — the intelligible principle — and the checkbook is allowed (only the 1935 delegations, with no instructions at all, were torn up). In the corner, a single CFPB director sits in a chair with the LOCK sawn off his tenure chain (Seila Law): a lone director the President cannot remove is a chain on the executive himself.",
      sub: ["legislative veto", "the one-handed stamp", "one House trying to make law with a stamp held in one hand — void: law needs two Houses to pass it and the President's desk to receive it."],
      peg: "Peg 6 is SHOE: the one-handed stamp comes down on the shoe — Congress must walk on both feet (two Houses) and knock at the President's door before its step becomes law."
    },
    "conlaw:7": {
      rule: "PREEMPTION is always a question of Congress's PURPOSE: federal law displaces state law expressly, by occupying a field, or by conflict — impossibility of dual compliance, or state law standing as an obstacle to federal purposes. Neither government may tax or directly regulate the other's instrumentalities (intergovernmental immunity). And Congress may not COMMANDEER the states: it may not order state legislatures to enact or administer a federal program, nor conscript state officers to execute it (New York v. United States; Printz) — it may only encourage through spending conditions or regulate directly and preempt.",
      link: "See Congress as a PUPPETEER leaning over a state governor, tying strings to her arms to make her sign Congress's radioactive-waste law (New York v. United States). The Court cuts every string: Congress may build its own stage and regulate the waste itself (preemption), and it may PAY the governor to dance (spending conditions) — but it may not work her arms. The statute's supposed 'choice' is exposed as two strings painted to look like doors: regulate as directed, or take title to the waste — both doors are locked from Congress's side, and a choice between two unconstitutional commands saves neither. Beside the stage, a federal statute book leans against the state's law library: wherever Congress's book truly covers the shelf (express, field, or conflict preemption), the state volumes on that shelf slide off.",
      sub: ["commandeering", "the puppet strings", "Congress tying strings to a state government's arms — forbidden: Congress may regulate or preempt or pay, but it may never work the states' own limbs."],
      peg: "Peg 7 is COW: the state cow will not be yoked to Congress's plow — Congress may fence the field (preempt it) or buy the milk (condition its funds), but it cannot harness the cow."
    },
    "conlaw:8": {
      rule: "The commerce power reaches (1) the CHANNELS of interstate commerce, (2) the INSTRUMENTALITIES of interstate commerce and persons and things in it, and (3) activities that SUBSTANTIALLY AFFECT interstate commerce (Lopez). For economic activity, effects may be AGGREGATED: one farmer's home-consumed wheat is trivial, but all such wheat together substantially affects the market (Wickard v. Filburn), and Congress may reach intrastate economic activity as part of a comprehensive regulatory scheme (Raich). But Congress may not compel INACTIVE individuals to enter commerce (NFIB): regulating activity is not a power to create it.",
      link: "See Filburn's wheat field: one farmer's tiny pile of home-grown wheat — fed to his own livestock, milled for his own table — is a single grain of sand. The camera pulls back: a MILLION identical piles, and the national wheat market is buried under the dune. That pull-back is aggregation, and it is why the trivial pile is regulable. Then see the line the power may not cross: a man asleep on his couch who has bought no insurance and entered no market at all (NFIB) — Congress waves a 'BUY NOW' ticket at him and the Court pushes the ticket away: the commerce power regulates commerce that exists; it does not conscript the inactive into creating it. Lopez's gun near a school lies beside the couch — a non-economic act, in no comprehensive scheme, beyond the third category.",
      sub: ["aggregation", "the sand piles", "one grain of sand is nothing; a million identical piles bury the market — for economic activity, Congress may count every pile together."],
      peg: "Peg 8 is IVY: ivy is aggregation growing — a million tiny leaves, each trivial alone, together covering the whole wall; the wheat market is the wall, and Filburn's leaf is already on it."
    },
    "conlaw:9": {
      rule: "The Bill of Rights binds the states through the Fourteenth Amendment's Due Process Clause by SELECTIVE INCORPORATION — a guarantee applies to the states if it is fundamental to the American scheme of justice and deeply rooted in history (McDonald v. City of Chicago, incorporating the Second Amendment); the Privileges or Immunities Clause remains narrow after the Slaughter-House Cases. The Fourteenth Amendment reaches only STATE ACTION: private conduct counts only through the exceptions — the public-function doctrine, entanglement with the state, and judicial enforcement (Shelley). And Congress's § 5 enforcement legislation must show congruence and proportionality to the constitutional violations it remedies or prevents (Boerne).",
      link: "See a great BRIDGE — the Fourteenth Amendment — carrying the Bill of Rights' ten stone tablets across the river to the states, one tablet at a time. At the bridge gate each tablet is weighed: is it fundamental to ordered liberty, deeply rooted? The jury-trial tablet crosses (Duncan); the Second Amendment tablet crosses in McDonald's arms; the grand-jury-indictment tablet is still waiting on the federal bank. On the bridge, only travelers wearing a STATE BADGE may carry tablets — a private citizen's hands pass through them (no state action) — unless the private party is running the state's own ferry (a public function), is lashed to the state by entanglement, or a court itself lifts the tablet against him (Shelley's judicial enforcement).",
      sub: ["state action", "the state actor's badge", "no badge, no Fourteenth Amendment: private conduct needs a badge — a public function, entanglement with the state, or a court's own enforcement — before the Amendment touches it."],
      peg: "Peg 9 is BEE: the bee carries each tablet across the bridge and stings only badge-wearers — state actors; private hands it flies past, unless the private hand is doing the state's own work."
    },
    "conlaw:10": {
      rule: "A class becomes SUSPECT by weighing the Carolene Products factors: a history of purposeful unequal treatment; whether the trait bears any relation to ability to perform or contribute; the trait's immutability or visibility; and the class's political powerlessness as a discrete and insular minority. Wealth is not a suspect class and education is not a fundamental right, so school-funding disparities get rational-basis review (Rodriguez). But even rational-basis review has bite where the classification rests on ANIMUS — a bare desire to harm a politically unpopular group (Moreno; Cleburne; Romer).",
      link: "See a gatekeeper stamping passports with a four-question checklist (history of discrimination? trait irrelevant to ability? immutable? politically powerless?). Race's passport gets the gold SUSPECT stamp; sex gets the silver QUASI stamp; the passports of age and wealth are waved to the ordinary rational-basis line — and Rodriguez's school-funding map, with its rich and poor districts, stays in place. But three laws are thrown out even from the ordinary line, each giving off a smell the gatekeeper sniffs at once: a food-stamp law aimed at 'hippies' (Moreno), a permit refused to a group home for the intellectually disabled out of neighborhood fear (Cleburne), and a constitutional amendment stripping gay citizens of legal protection across the board (Romer). The smell is ANIMUS — and even the weakest review cannot hold its nose.",
      sub: ["animus", "the skunk smell", "a bare desire to harm a group, detectable even under rational-basis review — when the law smells of animus, the weakest tier still strikes it down."],
      peg: "Peg 10 is TOES: count the four suspect-class factors on your toes — history, irrelevance, immutability, powerlessness — and keep the fifth toe free to sniff for the skunk: animus fails every tier."
    },
    "conlaw:11": {
      rule: "Content-based speech regulation is presumptively unconstitutional and faces STRICT SCRUTINY (Reed v. Town of Gilbert); content-neutral regulation of conduct with an incidental speech burden is tested under O'Brien. PRIOR RESTRAINTS bear a heavy presumption against validity. A few categories are unprotected, each narrowly defined — including INCITEMENT: advocacy may be punished only where it is directed to inciting or producing IMMINENT lawless action and is likely to incite or produce it (Brandenburg v. Ohio), plus true threats, fighting words, obscenity, defamation, and fraud.",
      link: "See a censor's office with a giant PRE-APPROVED stamp: before any newspaper may print, the censor must stamp it — and the court confiscates the stamp itself, because a prior restraint is presumed void before its content is even read. Then see Brandenburg's Klansman at a filmed rally in a field, shouting advocacy of revenge against the government: his words are a MATCH held near a haystack — but the match is not pressed to the hay (not directed at producing action now), the crowd is not surging forward (not imminent), and the hay is in no danger of catching (not likely). Abstract advocacy stays protected. The match loses protection only when all three meet: pressed to the hay, the hay dry NOW, and fire actually likely to follow.",
      sub: ["prior restraint", "the pre-stamp", "the censor's stamp that must approve speech BEFORE it is uttered — the heaviest presumption of invalidity in the First Amendment falls on the stamp itself."],
      peg: "Peg 11 is TOT: the tot holds the match an inch from the haystack, frozen — until direction, imminence, and likelihood meet, the match stays unlit, and the speech stays protected."
    },
    "conlaw:12": {
      rule: "Government property is sorted by FORUM: in traditional and designated public forums, content-based exclusions face strict scrutiny and content-neutral time, place, and manner rules must serve a significant interest, be narrowly tailored, and leave ample alternatives; in limited and nonpublic forums, restrictions need only be reasonable and viewpoint-neutral — but viewpoint discrimination is fatal everywhere. The government may not COMPEL speech: no official may force a citizen to confess a belief by word or act (Barnette — the flag salute). COMMERCIAL speech is tested by Central Hudson: lawful, non-misleading speech may be restricted only for a substantial interest, directly advanced, with a fit no broader than necessary.",
      link: "See three courtyards. The first is the public PARK, its gates open since time immemorial — strict rules guard it. The second is a school meeting room the board opens only for club business (a limited forum): the board may police the room's purpose but may not favor one viewpoint inside it. The third is a military office with the door shut (a nonpublic forum). In the park stands a schoolchild (Barnette) whose hand the state tries to force to her heart for the pledge: the hand will not move, and the Court holds it still — no official may prescribe orthodoxy or compel its confession. At the park gate, a beer billboard is measured against four yardsticks laid end to end (Central Hudson): lawful and honest? substantial interest? directly advanced? no broader than needed?",
      sub: ["public forum", "the park gate", "streets and parks held in trust for speech since time immemorial — the forum's category sets the test, and viewpoint discrimination is fatal in every forum."],
      peg: "Peg 12 is TIN: the child's tin lunchbox stays shut — the state cannot force it open and put its own words inside; compelled speech is the lunchbox the government may never fill."
    },
    "conlaw:13": {
      rule: "FREE EXERCISE: a NEUTRAL law of GENERAL APPLICABILITY that incidentally burdens religion is not subject to strict scrutiny (Employment Division v. Smith). But a law that TARGETS religious practice (Lukumi) or is not generally applicable because it permits comparable secular conduct or carries a system of individualized exemptions (Fulton) faces strict scrutiny and usually fails; the ministerial exception bars employment claims by a religious organization's ministers. ESTABLISHMENT after Kennedy v. Bremerton is measured by historical practices and understandings, with coercion at the center — the Lemon test is abandoned.",
      link: "See the church-state wall being rebuilt brick by brick. On the Free Exercise side, a peyote-using counselor (Smith) walks into a plain, even stretch of wall: the drug law is neutral and applies to everyone, so no door is cut for his sacrament. But walk to Hialeah (Lukumi): here the wall has doors cut for every secular animal killing — hunting, restaurants, pest control — and a single bricked-up doorway shaped exactly like a Santeria sacrifice. The targeting shows in the wall's own masonry, and that section falls. On the Establishment side, a football coach kneels at midfield (Bremerton): the referees no longer consult the Lemon test's three-pronged card — they open the old rulebook of history and tradition and listen for a coercion whistle that never blows.",
      sub: ["general applicability", "the wall with no secret doors", "a law is generally applicable only if it has no doors cut for secular conduct while the religious doorway is bricked up — underinclusion is targeting by architecture."],
      peg: "Peg 13 is TOMB: the Lemon test lies under this tombstone, its three prongs carved on the stone — Bremerton buried it, and history and tradition now stand over the grave holding the rulebook."
    },
    "conlaw:14": {
      rule: "The Second Amendment protects an INDIVIDUAL right to keep and bear arms, whose core is possessing a handgun in the HOME for self-defense (Heller), incorporated against the states (McDonald) — subject to longstanding categories such as felon and mental-illness disarmament, sensitive-place restrictions, and bans on dangerous and unusual weapons. After BRUEN there is no means-end scrutiny: if the Amendment's text covers the conduct, the government must justify the regulation by demonstrating a historical tradition of analogous firearms regulation — the analogue's HOW and WHY must fit. In Rahimi, disarming a person found by a court to pose a credible threat fit that tradition.",
      link: "See a judge at a bench with only TWO tools: a magnifying glass for the TEXT and a dusty HISTORY BOOK of old regulations. His balancing scale — the old means-end scrutiny — has been thrown out of the courtroom window by Bruen. On the bench sits Heller's handgun in a glass case labeled HOME SELF-DEFENSE. A modern gun law is brought in: first the magnifying glass — does the text cover this conduct? If yes, the judge opens the history book and searches for the law's ANCESTOR: a regulation that burdened the right in a comparable way, for a comparable reason. Rahimi's law — disarming a man a court found dangerous to his partner — finds its ancestors in the old surety and affray laws and survives; a law with no ancestor is carried out.",
      sub: ["Bruen method", "text, then history", "a magnifying glass over the Amendment's text, then a search of the history book for an analogue — the two moves, in that order, with no balancing scale between them."],
      peg: "Peg 14 is TIRE: the tire rolls over the judge's balancing scale and flattens it — after Bruen there is no more weighing of interests; the magnifier and the history book ride on the tire into every case."
    },
    "conlaw:15": {
      rule: "The Takings Clause permits the taking but prices it: private property shall not be taken for PUBLIC USE without just compensation, and public use means public purpose, deferentially judged (Kelo — economic development within a comprehensive plan qualifies; a purely private transfer would not). A permanent physical occupation is a PER SE taking (Loretto); a regulation destroying ALL economically beneficial use is a per se taking unless background principles of state law already barred the use (Lucas); everything else is balanced under PENN CENTRAL — economic impact, interference with distinct investment-backed expectations, and the character of the government action. Permit exactions must show an essential nexus and rough proportionality (Nollan; Dolan).",
      link: "See the government's giant HAND taking a house — and, as the Constitution requires, handing back cash with the other hand. Three measuring tools hang from the hand's belt. First, a cable box bolted permanently to a roof (Loretto): even a thimble-sized permanent physical occupation is a taking, automatically. Second, an empty measuring cup (Lucas): a beachfront regulation that leaves the lot with ZERO economically beneficial use takes the whole cup's worth. Third, a three-pan scale (Penn Central) for everything else, weighing Grand Central's blocked air rights — impact, expectations, character — while the terminal below keeps running and its development rights are transferred elsewhere. At the permit window, an officer demands a public easement as the price of a building permit: his demand must fit the Nollan/Dolan measuring tape — nexus and rough proportionality — or the demand itself becomes the taking.",
      sub: ["takings", "the taking hand", "a giant government hand taking a house and handing back cash — the clause does not forbid the taking; it forbids the taking without the cash."],
      peg: "Peg 15 is TOWEL: the taking hand dries itself on a towel woven from dollar bills — every taking must be paid for; count the towel's three stripes for Penn Central: impact, expectations, character."
    },
    "conlaw:16": {
      rule: "Procedural due process asks two questions in strict order: (1) has the government deprived the person of a protected LIFE, LIBERTY, or PROPERTY interest? and (2) what process is due? PROPERTY is not created by the Constitution — it arises from an independent source (state law, contract, rules or mutually explicit understandings) creating a legitimate claim of ENTITLEMENT (Roth; Sindermann's de facto tenure); reputation alone is not liberty (Paul v. Davis). The process due is then set by MATHEWS v. Eldridge: the private interest affected, the risk of erroneous deprivation and the value of added safeguards, and the government's interest.",
      link: "See two teachers at a university gate. The first (Roth) holds a one-year contract that DISSOLVES in his hands at the year's end — no rule or understanding promised renewal, so there is no entitlement, no property, and no hearing: the gate never opens. The second (Sindermann) stands under a de facto tenure UMBRELLA woven from the institution's own rules and practices — the umbrella is real though nobody signed it, and the gate opens. Inside stands the Mathews MACHINE with three pans: the person's stake (Goldberg's welfare check — the very means to live, requiring a hearing BEFORE it stops), the risk that the paper process gets it wrong, and the government's cost of doing more. The pans settle, and however they settle is the process that is due — Eldridge's disability benefits, reviewed on paper first, balance differently from Goldberg's survival check.",
      sub: ["Mathews balancing", "the three-pan scale", "private stake, error risk, government cost — the process due is whatever the three pans settle at, and the interest must exist before the scale comes out at all."],
      peg: "Peg 16 is DISH: the welfare check is served on a dish — Goldberg holds the recipient gets a hearing BEFORE the dish is taken away; how heavily the dish weighs on the Mathews scale sets the hearing's size."
    },
    "conlaw:17": {
      rule: "Election regulations are judged on the ANDERSON-BURDICK sliding scale: weigh the character and magnitude of the burden on voting rights against the state's precise justifications and the burden's necessity — severe burdens face strict scrutiny, while reasonable, nondiscriminatory regulations are sustained on the state's important regulatory interests (Crawford's photo-ID law). Beneath the balancing sits a floor: state legislative districts must be as nearly equal in population as practicable — one person, one vote (Reynolds v. Sims). Racial gerrymandering claims arise when race PREDOMINATES in a district's design (Shaw), triggering strict scrutiny the state usually fails on tailoring; VRA § 2 results claims survive after Allen v. Milligan.",
      link: "See a polling place with a SLIDING SCALE at its door. Every regulation is placed on the scale with the state's justifications as counterweights: Crawford's photo-ID card tips the scale only slightly — modest burden, generally applied — and the state's fraud-prevention and election-modernization weights hold it steady, so the law stands. A rule that slams the gate on a whole class of voters crashes the scale, and strict scrutiny marches in. Behind the polling place stands Alabama's old legislative map (Reynolds): one district drawn as a GIANT and another as a DWARF, from a census frozen in 1900 — the Court takes out its scissors and redraws both to the same size, because legislators represent people, not trees or acres.",
      sub: ["one person, one vote", "the same-size districts", "every legislative district redrawn to the same population size — a vote in one district must weigh the same as a vote in every other."],
      peg: "Peg 17 is TACK: every ballot is pinned to the map with a tack of exactly the same weight — one person, one vote; a heavier tack in a malapportioned district is pulled out and the map redrawn."
    },
    "conlaw:18": {
      rule: "The President's portfolio includes commander in chief (the conduct of war, not its declaration), the pardon, recognition of foreign governments, and treaty negotiation — checked by the Youngstown frame of Lecture 3. EXECUTIVE PRIVILEGE is qualified, not absolute: presidential communications are presumptively privileged, but a demonstrated, specific need for evidence in a pending criminal prosecution overcomes the claim, and the courts decide the privilege's scope (United States v. Nixon). PRESIDENTIAL IMMUNITY after Trump v. United States is tiered: absolute for core constitutional acts, presumptive for other official acts, none for unofficial acts — and evidence of official acts is walled off even in prosecutions over unofficial ones.",
      link: "See a President wrapped in THREE CLOAKS. The innermost is solid STEEL — his core constitutional acts (commanding the military, granting pardons, recognizing governments): immunity there is absolute, and no blade reaches him. Over it hangs a cloak of CHAIN MAIL — his other official acts: presumptive immunity, heavy but pierceable on a proper showing. Underneath both, he wears his PRIVATE clothes: unofficial acts, with no cloak at all. Now see Nixon's tape recorder sitting OUTSIDE the cloaks on a prosecutor's subpoena: the generalized claim of privilege must yield to the demonstrated, specific need of a criminal trial — the tapes are reeled out for the judge's own review, because it is the courts, not the President, who finally measure the privilege.",
      sub: ["official acts", "the steel cloak", "the President's core acts wear a steel cloak of absolute immunity; other official acts wear chain mail; unofficial acts wear nothing at all."],
      peg: "Peg 18 is DOVE: the dove of foreign affairs nests on the steel cloak — recognition and command are the President's core plumage, where the cloak is absolute and the dove cannot be reached."
    },
    "conlaw:19": {
      rule: "The justiciability suite decides whether a federal court may hear the case at all: standing (Lecture 1), ripeness, mootness, the ban on advisory opinions, and the POLITICAL QUESTION doctrine, marked by Baker v. Carr's six formulations — above all a textually demonstrable constitutional commitment of the issue to a coordinate political department, and a lack of judicially discoverable and manageable standards. MOOTNESS ends a case when the dispute dies — unless an exception applies: collateral consequences, voluntary cessation (which moots nothing unless the conduct cannot reasonably recur), and controversies capable of repetition yet evading review.",
      link: "See a courtroom door fitted with SIX PADLOCKS (Baker's six factors). A case arriving with the first two locks engaged — the Constitution's text commits the question to another branch (the Senate's impeachment manual is locked behind this door), and no manageable standards exist for a court — never gets in at all, however meritorious. Beside the door stands a case that keeps DYING and RESURRECTING: a pregnancy-based challenge is moot by the time any court could decide it, yet it is capable of repetition and forever evading review — so it rises from its coffin each term and is heard. Next to it, a defendant who stopped the challenged conduct the moment he was sued tries to bury his case too — voluntary cessation digs no grave unless he proves the conduct cannot reasonably return.",
      sub: ["political question", "the six padlocks", "Baker's six locks on the courtroom door — a textually committed issue and no manageable standards are the two that almost always keep the case outside."],
      peg: "Peg 19 is TUB: the moot case floats in the tub and keeps bobbing back up — capable of repetition, yet evading review; a case that will not stay sunk gets decided."
    },
    "conlaw:20": {
      rule: "The Constitutional Law run, in the order the simulation demands: THRESHOLD first — standing and the justiciability suite decide whether any court may act. STRUCTURE second — which level of government, acting under which power, checked by which limit (commerce, delegation, preemption, commandeering, Youngstown)? RIGHTS third — which right, which tier of scrutiny, and the doctrine's own method (the tiers for equal protection, the categories for speech, text-then-history for the Second Amendment)? Then the deciding fact: name the doctrine, state the test, apply the one fact that decides it.",
      link: "See a RELAY RACE run across the whole course, the baton passing through four gates in strict order. Gate one is the courthouse DOOR (justiciability): a runner without standing drops the baton before the race begins. Gate two is the POWER MAP: commerce channels, the delegation checkbook, preemption's covered shelf, the cut commandeering strings, the Youngstown gauges. Gate three is the TIER STAIRS: the greased strict-scrutiny stair, the climbable intermediate stair, the rational-basis mat with its animus skunk. Gate four is the HISTORY BOOK, where Bruen's magnifier and Smith's even wall are checked one last time. The drill is naming each gate before running it — ninety seconds an item, and the gate's name is half the ruling.",
      peg: "Peg 20 is NOSE: your nose at the starting line — smell which gate the item belongs to before you run it; threshold, structure, rights, in that order, and the ruling follows the smell."
    },
    "property:1": {
      rule: "Ownership begins with CAPTURE and first possession: mere pursuit of a wild animal is not possession — the animal is taken only by actual killing, capture, or mortal wounding with continued pursuit (Pierson v. Post). Regulatory takings run in three buckets: a permanent physical occupation authorized by the government is a PER SE taking however small (Loretto); a regulation destroying ALL economically beneficial use is a per se taking unless it merely enforces background principles (Lucas); everything else is balanced under Penn Central — economic impact, investment-backed expectations, and the character of the government action.",
      link: "See Post's hounds baying after a fox across the beach, the hunt in full cry — while Pierson, who has watched the chase, steps in, kills the fox, and carries it off. The court hands the fox to PIERSON: hot pursuit, however close, is not possession until the animal is actually taken; the chase gives no title the law will protect. Above the beach hang the course's THREE BUCKETS for takings: the first holds a cable box bolted forever to a roof (Loretto — a permanent physical occupation, a taking however tiny); the second is an EMPTY bucket (Lucas — a regulation that empties the land of all economic use); the third is a scale (Penn Central) for weighing everything in between.",
      sub: ["capture", "the bagged fox", "the fox belongs to the hunter who actually bags it — pursuit alone ties no knot; possession requires the taking itself."],
      peg: "Peg 1 is TIE: the necktie is the knot on the caught fox — pursuit holds no tie at all; the knot is tied only by the capture."
    },
    "property:2": {
      rule: "Ownership is sliced in TIME. The FEE SIMPLE ABSOLUTE is the largest estate — potentially infinite, freely transferable. A LIFE ESTATE lasts for a measuring life; the life tenant may take the land's profits but must not commit WASTE. Defeasible fees turn on their words: durational language ('so long as,' 'while') creates a FEE SIMPLE DETERMINABLE that ends AUTOMATICALLY, leaving a possibility of reverter; conditional language with a right of entry creates a fee simple subject to condition subsequent, which continues until the grantor acts. Concurrently, a JOINT TENANCY requires the four unities (time, title, interest, possession) and carries survivorship; severance destroys it; the TENANCY IN COMMON is the modern default.",
      link: "See ownership as a layer cake sliced in TIME. The fee-simple slice is the whole cake, forever. The life-estate slice is exactly one lifetime thick: the life tenant may eat the frosting (the profits and use) but may not smash the cake for the remaindermen behind him — that is waste. Now watch the two defeasible slices: the DETERMINABLE slice has a string tied to it that YANKS it back to the grantor by itself the moment the stated use stops — no hand needed, the estate ends by its own limit. The CONDITION-SUBSEQUENT slice has the same string, but it lies slack until the grantor reaches out and pulls (the right of entry must be exercised). Beside the cake, four joint tenants hold one slice on four strings (TTIP): when one cuts his string to convey his share, his slice drops out and he holds it alone as a tenant in common.",
      sub: ["life estate", "one lifetime's slice", "a slice of the cake exactly one lifetime thick — the holder may enjoy it fully but must hand the cake on unsmashed: no waste."],
      peg: "Peg 2 is NOAH: Noah measures every slice with the ark's ruler — the fee simple runs off the ruler's end, and the life estate ends exactly at a named heartbeat."
    },
    "property:3": {
      rule: "The leasehold estates: tenancy for years (a fixed term ending automatically), periodic tenancy (renewing until proper notice), tenancy at will, and tenancy at sufferance (the holdover, whom the landlord may treat as a trespasser or as a periodic tenant). The landlord must deliver POSSESSION, and residential leases carry a non-waivable IMPLIED WARRANTY OF HABITABILITY. CONSTRUCTIVE EVICTION requires the landlord's wrongful act or omission substantially interfering with the tenant's use, plus the tenant's vacating within a reasonable time. New York's RPL § 227-e imposes on residential landlords an affirmative duty to MITIGATE damages when a tenant abandons early.",
      link: "See the tenant as a tent-ant (an ant living in a tent on the lord's land) whose flat the landlord slowly makes unlivable: the heat dies, the water stops, the ceiling rains indoors. The landlord never touches the lock — but the ant packs its suitcase and leaves PROMPTLY, and the law calls that an eviction all the same (constructive eviction: the conditions did the evicting, and the prompt departure proves it). Across the hall, a second ant abandons a sound flat mid-lease: in New York the landlord may not sit in his armchair collecting rent from an empty flat — § 227-e sends him out with a FOR RENT sign to mitigate, re-letting in good faith or watching his damages shrink by what he could have recovered.",
      sub: ["constructive eviction", "evicted by conditions", "the landlord evicts without touching the lock: his own wrongful conditions empty the flat, and the tenant's prompt leaving completes the eviction."],
      peg: "Peg 3 is MA: Ma is the tenant, leaving the freezing flat with her suitcase while the pipes burst behind her — her prompt exit is what makes the landlord's conduct an eviction."
    },
    "property:4": {
      rule: "An EASEMENT is a nonpossessory right to use another's land for a specific purpose, created expressly (in a writing), by implication from a prior existing use that was apparent, continuous, and reasonably necessary at severance, by strict NECESSITY for a landlocked parcel, or by prescription. A REAL COVENANT binds successors at law with writing, intent, touch and concern, and privity; an EQUITABLE SERVITUDE binds successors in equity on writing, intent, touch and concern, and NOTICE — no privity required (Tulk v. Moxhay).",
      link: "See the garden of Leicester Square (Tulk v. Moxhay): its owner sold it with a covenant to keep it forever an open garden, and the promise is carved on a STONE chained to the garden gate. The garden passes hand to hand until it reaches Moxhay, who SAW the chain when he bought (he had notice) and paid a price discounted by it — and when he tries to build on the garden, equity yanks him back by the chain: a successor who takes with notice cannot use the land against the bargain. Beside the garden runs the EASY PATH across a neighbor's field (the easement): a mint-green path, worn by an apparent, continuous use from before the parcels were severed — or cut fresh by strict necessity where a parcel is landlocked with no legal way out.",
      sub: ["equitable servitude", "the stone promise with notice", "a promise carved on stone that travels with the land: it binds every later buyer who took with notice of the stone, in equity, privity or no privity."],
      peg: "Peg 4 is RYE: the path across the field is sown with rye — apparent to the eye, continuous underfoot, and necessary to the parcel it serves: the three marks of the easement the law implies."
    },
    "property:5": {
      rule: "A land sale contract needs a Statute of Frauds writing and implies a duty to deliver MARKETABLE TITLE at closing; under EQUITABLE CONVERSION the buyer is treated in equity as the owner from signing, so the classic common law puts casualty risk on the buyer (modern risk statutes reverse this where the buyer is not in possession). The deed's covenants split by time: the PRESENT covenants (seisin, right to convey, against encumbrances) are breached, if at all, AT DELIVERY, and limitations runs from then; the FUTURE covenants (quiet enjoyment, warranty, further assurances) are breached only when the grantee is actually disturbed by a superior title (Brown v. Lober).",
      link: "See TWO CLOCKS mounted on the Lobers' deed. The PRESENT-covenant clock (seisin) starts ticking the very second the deed is delivered — and it ticks in silence: the grantor in fact owned only a one-third mineral interest, but the buyers never mined, never were evicted, and discovered the defect decades later, when the first clock had long since run out. The FUTURE-covenant clock (warranty) never started at all: it rings only when an evictor with superior title actually disturbs possession, and nobody ever knocked. Brown v. Lober is the two clocks' whole lesson — a present covenant's claim can die of old age while the buyer sleeps peacefully on the land, because its breach happened at the closing table.",
      sub: ["seisin", "the deed's 'I own it' promise", "seisin sounds like 'season' the deed with its promise: the grantor's claim to own what he conveys — judged the moment the deed is delivered, not when trouble comes."],
      peg: "Peg 5 is LAW, the policeman: he winds both clocks at the closing table — the present covenants' clock starts at delivery, the future covenants' clock waits for an eviction knock."
    },
    "property:6": {
      rule: "ADVERSE POSSESSION transfers title to a possessor whose use is (1) ACTUAL — the use an owner of such land would make; (2) OPEN AND NOTORIOUS — visible to a diligent owner; (3) EXCLUSIVE; (4) HOSTILE — without the owner's permission; and (5) CONTINUOUS for the statutory period. Successive possessors may TACK their periods if they are in privity (by deed, devise, or transfer of possession), and seasonal use can be continuous for land of that character (Howard v. Kunto). Disabilities of the record owner may toll the period.",
      link: "See the Puget Sound beach cottages of Howard v. Kunto: by a survey error copied through every deed, each summer family occupies the lot NEXT to the one its deed describes — openly, exclusively, as owners, without permission. Summer follows summer and the seasons stack like rings on a tree: each family hands its possession to the next through the deed chain (privity), and the court TACKS the summers together and calls the pattern CONTINUOUS, because summer use is exactly how beach land is used. Over the cottages hangs a fence-post clock that ticks only while the use is visible to a diligent record owner walking his line — hidden use stops the clock, and permission poisons hostility.",
      sub: ["adverse possession", "the open squatter", "a squatter living openly in a house, year after year — open, hostile, exclusive, continuous — until the statute hands him the title the sleeping owner lost."],
      peg: "Peg 6 is SHOE: each summer the squatter's shoeprints return to the same wrong lot — print on print, season on season, tacked together until the statutory period fills the path."
    },
    "property:7": {
      rule: "Classify every future interest by two questions: is the TAKER ascertained, and is there a CONDITION PRECEDENT? A remainder is CONTINGENT if the taker is unascertained (the 'heirs of A' while A lives — nemo est haeres viventis, no one is the heir of a living person) or a condition precedent stands before possession ('to B if B reaches 25'). A remainder is VESTED if the taker is ascertained and no condition precedent bars it — though it may be vested subject to OPEN (a class gift with at least one living member, which later-born members may join) or vested subject to DIVESTMENT. An interest that cuts short a prior estate rather than waiting for its natural end is an EXECUTORY interest.",
      link: "See the crystal ball (the future interests' own picture) hovering over a row of GIFT BOXES. The first box is labeled 'to B if B reaches 25' and its lid is LOCKED — a condition precedent: contingent. The second is addressed to a named, living B with the lid open: vested. The third, 'to A's children,' keeps STRETCHING as more children climb in — vested, but subject to open. The fourth is addressed 'to the heirs of living A' — and it is addressed to GHOSTS: while A lives, A has no heirs, so the box can never be delivered as addressed and the interest is contingent. Behind the boxes, an executory interest waits with a pair of scissors to CUT a prior estate short instead of waiting politely for it to end.",
      sub: ["contingent remainder", "the locked box", "a gift box whose lid is locked by a condition precedent, or addressed to a taker not yet ascertained — it opens only when the lock turns and the taker exists."],
      peg: "Peg 7 is COW: the cow wears the crystal ball as a bell — every clang asks the lecture's two questions: is the taker ascertained? is there a condition precedent?"
    },
    "property:8": {
      rule: "THE RULE AGAINST PERPETUITIES: no interest is good unless it MUST vest, if at all, not later than 21 years after some LIFE IN BEING at the interest's creation. The test is logical certainty at creation, not probable outcomes — a possibility, however fantastical, of vesting outside the period voids the interest from the start. The classic traps: the FERTILE OCTOGENARIAN (a person is conclusively presumed able to have children at any age — Jee v. Audley), the UNBORN WIDOW (a gift measured by the life of a spouse who may not yet be born), and the administrative contingency. Modern reforms (wait-and-see, cy pres, USRAP's 90-year period) soften the classic rule where adopted.",
      link: "See the maternity ward of Jee v. Audley: an elderly Mary lies in the court's imagination, conclusively presumed able to bear another child — and that impossible baby, a life NOT in being when the testator died, might take a share vesting far outside the period, so the whole gift to the class dies in the cradle. Beside her stands the UNBORN WIDOW: a gift to A, then to A's widow for life, then to A's children — the widow may be a woman not yet born at the grant, and her lifetime pushes vesting past every life in being plus 21. Over both hangs a STOPWATCH started at the moment of the grant: the interest survives only if the stopwatch can PROVE — at creation, with no maybes — that every share lands inside the period.",
      sub: ["rule against perpetuities", "the 21-year stopwatch", "a stopwatch started at the grant: every interest must be certain to vest or fail within a life in being plus 21 years — possibilities, not probabilities, decide."],
      peg: "Peg 8 is IVY: ivy grows over the family tree while the stopwatch runs — any branch that MIGHT flower after lives in being plus 21 years is pruned at planting, however absurd the possibility."
    },
    "property:9": {
      rule: "The transfer line is PRIVITY. An ASSIGNMENT transfers the tenant's ENTIRE remaining term: the assignee stands in privity of ESTATE with the landlord (liable for rent and running covenants while he holds) but not privity of contract unless he assumes the lease. A SUBLEASE retains some reversion in the tenant — even a single day — so the sublessee has no privity with the landlord at all. The original tenant remains liable on privity of CONTRACT after assigning, as a surety for his successors, unless released. Labels do not control: the retention of one day makes a 'assignment' a sublease. And where a commercial lease requires the landlord's consent to assignment, the consent must be REASONABLY withheld (Kendall v. Ernest Pestana).",
      link: "See the lease as a RELAY BATON. The tenant who hands over the ENTIRE baton (an assignment) puts the new runner face to face with the landlord — privity of estate — while the original tenant keeps wearing the team's contract jersey and pays if the runner drops the baton: privity of contract makes him a surety for every later holder. But if the tenant keeps ONE DAY of the term in his back pocket, the handoff is only a sublease whatever the paper calls itself: he stays standing between the landlord and the newcomer, and the landlord cannot reach past him. At the track's gate stands Kendall's landlord, refusing the handoff because he wants a higher rent from a fresh tenant — the judge waves the baton through: consent withheld to grab a windfall is unreasonable, and the clause protects the tenancy, not a better bargain.",
      sub: ["privity of estate", "holding the whole baton", "whoever holds the tenant's whole estate faces the landlord directly — the baton's holder owes the rent while he holds it, by the estate itself, not by contract."],
      peg: "Peg 9 is BEE: the bee carries the baton the whole way (an assignment) or stops one flower short (a sublease) — a single day retained changes which legal flower it lands on."
    },
    "property:10": {
      rule: "An easement's SCOPE follows its ORIGIN: an express easement is measured by its text; an implied easement by the use contemplated at severance; a prescriptive easement by the use actually made during the prescriptive period. The dominant estate's normal development may increase the burden within the easement's kind, but not change its kind or exceed the grant. There is NO easement of light, air, or view by prescription in American law (Fontainebleau — the ancient-lights doctrine is rejected). Easements END by release, abandonment (nonuse plus intent), estoppel, merger of the tenements, end of necessity, prescription against the dominant owner, or condemnation.",
      link: "See the Fontainebleau's new tower rising over Miami Beach and throwing its afternoon SHADOW across the Eden Roc's pool. The Eden Roc waves a claim to an easement of light earned by years of unobstructed sunshine — and the Florida court shakes its head: American law recognizes no ancient lights; sunshine never granted is sunshine never protected, and a landowner may build on his own land though he darkens his neighbor's beach. Below the tower, a farm lane easement is being widened into a subdivision road, and the judge measures it against its BIRTH CERTIFICATE: an express easement by its words, an implied one by the use contemplated when the parcels split, a prescriptive one by exactly the use that was actually made — three different rulers, and mixing them is the classic error.",
      sub: ["prescriptive easement", "the worn path", "a path worn into the land by the use actually made, season after season — the easement is exactly as wide, and for exactly the purposes, as the wear on the path."],
      peg: "Peg 10 is TOES: measure the prescriptive path with your toes — each toe a year of actual use; the easement reaches exactly as far as the toes walked, and no step further."
    },
    "property:11": {
      rule: "Neighbors' conflicts run on two tracks. TRESPASS is an intentional physical invasion of another's possessory interest — actionable WITHOUT proof of damage, because the right violated is exclusivity itself. PRIVATE NUISANCE is a substantial and UNREASONABLE interference with use and enjoyment, judged by balancing the harm against the conduct's utility; coming to the nuisance is a factor, not a bar. Remedies are tailored: where a proven nuisance's economic value dwarfs the harm and the harm is compensable in money, equity may award PERMANENT DAMAGES instead of an injunction (Boomer v. Atlantic Cement). ZONING is presumptively valid (Euclid); relief from its rigors runs through variances and the protection of nonconforming uses.",
      link: "See Boomer's cement plant — a $45 million works employing a town — raining dirt, smoke, and vibration onto the neighbors' homes. The homeowners prove the nuisance and demand the padlock. The Court of Appeals refuses the padlock and makes the plant BUY the harm instead: permanent damages, the full diminution of the homes' value, paid once for a servitude the plant effectively takes. Nuisance is a balance, and the balance includes the remedy. Next door, a boy throws a single stone over a fence: no dust, no damage, no balancing at all — TRESPASS, because the crossing itself violates the owner's exclusivity. Behind both scenes the city map hangs divided into colored ZONES (Euclid), its districts presumed valid, with the variance window open for the parcel the zones squeeze unjustly.",
      sub: ["private nuisance", "the dust that settles", "dust, smoke, and vibration settling on a neighbor's land day after day — a substantial and unreasonable interference, weighed against the activity's utility."],
      peg: "Peg 11 is TOT: the tot stands between the plant and the houses holding a tiny scale — for nuisance, the scale weighs harm against utility; for trespass, the scale is locked away, because the invasion alone decides."
    },
    "property:12": {
      rule: "A mortgage is security for a debt: the NOTE is the debt and the mortgage follows the note. Under the majority LIEN THEORY the mortgage is a mere lien — the borrower keeps title and possession until foreclosure; under title theory the lender holds legal title subject to the borrower's EQUITY OF REDEMPTION. That equity cannot be CLOGGED: any term of the original mortgage bargain that fetters the borrower's right to redeem on payment (a stipulation that the land becomes the lender's on default, or an option to buy the equity at a set price) is void — 'once a mortgage, always a mortgage.' Foreclosure, conducted judicially in lien-theory states, cuts off the interests of junior lienors properly joined; deficiency judgments may be limited by the property's fair value.",
      link: "See the CAGED HOUSE: the borrower's home sits inside a cage (the mortgage), but the borrower keeps the keys, lives in the house, and holds its title — the cage is only a lien, a security, not an ownership. Welded to the cage at the signing is a shiny padlock stamped 'ON DEFAULT THIS HOUSE IS THE LENDER'S OUTRIGHT' — and a court of equity arrives with bolt-cutters and SNIPS it off: that is a clog on the equity of redemption, void from the start, because a mortgage is a security and nothing else. Until the foreclosure gavel falls, the borrower may always free the house by paying the debt in full; only the foreclosure sale, with every junior lienor joined and cut off in order, can take the keys away for good.",
      sub: ["equity of redemption", "the borrower's last key", "the borrower's right to get the house back free of the mortgage by paying the debt — a key the mortgage bargain itself may never take away or clog."],
      peg: "Peg 12 is TIN: the debt is coins in a tin — drop the full amount in before foreclosure and the cage springs open; no clause written at the start may weld the tin shut."
    },
    "property:13": {
      rule: "The recording acts replace first-in-time with a public-notice regime for the double-conveyance problem (O to A, unrecorded; then O to B). Under a RACE act, the subsequent purchaser who records first wins, notice or not. Under a NOTICE act, the subsequent purchaser who takes without notice wins, whenever he records. Under a RACE-NOTICE act (the majority; New York's RPL § 291), he must take without notice AND record first. A bona fide purchaser needs value and no notice — actual, record (constructive), or inquiry. A WILD DEED, recorded outside the chain of title, imparts no constructive notice; and a purchaser from a BFP is SHELTERED in the BFP's protection even if he himself had notice.",
      link: "See the giant RECORD BOOK chained in the courthouse basement, and O selling the same farm twice. A hides his deed in a kitchen drawer. B, knowing nothing, pays value and races his deed to the book: in a race-notice state B wins only if his page is stamped into the book BEFORE A's — innocence and speed, both. Now see a stranger's deed glued into the WRONG book entirely (a wild deed): no searcher is charged with reading pages outside his grantor's chain, so the glued page gives no notice at all. And C, who buys from B knowing all about A, stands dry under B's umbrella — the shelter rule lets the BFP pass his protection down the line, lest his title be unmarketable.",
      sub: ["race-notice", "the race to the record book", "innocence plus speed: the later buyer wins only if he took without notice of the earlier deed AND wins the race to record his own."],
      peg: "Peg 13 is TOMB: the record book is bound like a tombstone register — a deed outside the chain might as well be buried in another graveyard; searchers answer only for the stones in their own row."
    },
    "property:14": {
      rule: "TITLE INSURANCE is a contract of INDEMNITY against loss from defects in the insured title EXISTING AT THE POLICY DATE and within the policy's coverage — it is not a guaranty of the land's condition or of the future. The insurer's whole defense lives in the policy's EXCLUSIONS and the Schedule B EXCEPTIONS. MARKETABLE TITLE ACTS heal the record from the other end: they set a ROOT OF TITLE (commonly 30–40 years back) and extinguish interests older than the root that are not preserved by a recorded notice. Curative statutes similarly heal old formal defects in instruments after a stated period.",
      link: "See an UMBRELLA held over the buyer at the closing (the title policy). It covers only the rain that was already in the clouds ON THE POLICY DATE: a defect born afterward soaks the buyer uninsured. Pre-cut holes are stitched across the canopy (the Schedule B exceptions — the matters this title is taken subject to), and whole categories of storm are printed around the rim as exclusions — the insurer's defense is to point at the rim. Behind the buyer stands a gardener with shears (the Marketable Title Act): he prunes the title's family tree back to the ROOT OF TITLE, and every claim branching below that root is cut away unless its holder re-recorded a notice to keep it alive.",
      sub: ["title insurance", "the dated umbrella", "an umbrella stamped with the policy's date: it indemnifies against defects already in the title that day, within its coverage — never against tomorrow's storms."],
      peg: "Peg 14 is TIRE: the tire rolls back exactly as far as the root of title and flattens everything older — interests below the root are gone unless a recorded notice lifts them out of the tire's path."
    },
    "property:15": {
      rule: "Water is allocated by system, and the system must be identified first. In the RIPARIAN East, owners of land abutting a watercourse hold correlative rights to make REASONABLE USE of the water, with natural (domestic) uses preferred in a shortage. In the PRIOR-APPROPRIATION West, rights rank by seniority — 'first in time, first in right' — and depend on diversion and BENEFICIAL USE; the latecomer takes nothing in a drought. Groundwater follows its own rules by state. Separately, every owner owes LATERAL and SUBJACENT SUPPORT: withdrawing lateral support that causes land in its natural state to subside is STRICT liability; damage to buildings requires negligence unless the land would have subsided anyway. And the state holds submerged lands under navigable waters in PUBLIC TRUST (Illinois Central).",
      link: "See TWO RIVERS side by side. On the eastern river, neighbors dip their buckets under a referee's eye (riparian reasonable use): each may take a fair share for his purposes, but in a drought the drinking-water buckets are filled before the irrigation buckets. On the western river there is no referee — there is a QUEUE: the first farmer who diverted water and put it to beneficial use stands at the head forever, and in a drought the buckets are filled strictly in line order until the river runs dry; the last man's bucket stays empty, lawfully. Beneath both rivers, a digger excavates at his boundary and his neighbor's raw land slides into the pit: strict liability for the lost support of the land itself. And under the harbor, the state holds the lakebed in trust for the public — Illinois Central teaches it cannot give the whole harbor away.",
      sub: ["prior appropriation", "first bucket in line", "the western water queue: the first diverter to put water to beneficial use holds the first bucket forever — first in time, first in right."],
      peg: "Peg 15 is TOWEL: two towels are wrung out over the two rivers — the eastern towel's drops are shared by reasonableness, the western towel's drops are queued by seniority; ask whose towel was wrung first."
    },
    "property:16": {
      rule: "A CONDOMINIUM unit owner holds FEE SIMPLE title to the unit plus an undivided percentage interest in the COMMON ELEMENTS; a CO-OP resident holds no deed at all — shares in the corporation plus a proprietary lease. The community's DECLARATION, recorded by the developer BEFORE the first sale, creates the regime and binds every buyer who takes with notice of it: recorded covenants are enforced AS WRITTEN unless arbitrary, contrary to public policy, or imposing a burden far outweighing their benefit (Nahrstedt); rules the association adopts LATER are judged only for reasonableness. Common charges are a lien on the unit and may be foreclosed.",
      link: "See Nahrstedt's THREE CATS padding silently around her condo — entirely indoors, concededly disturbing no one — while the association waves the recorded DECLARATION with its no-animals clause. She bought with the book recorded against her title, and the California Supreme Court enforces the book as written: a recorded restriction is not re-weighed case by case for the hardship of a buyer who had notice. Beside her building stands the co-op: its residents hold no deeds at all, only fistfuls of SHARES and proprietary leases — they own stock in the building, not its walls. And the association's bookkeeper levies the common charges by the declaration's percentages, the unpaid charge hardening into a lien that can be foreclosed like a small mortgage.",
      sub: ["declaration", "the book you buy with the unit", "the recorded declaration is part of the title itself: restrictions written in it bind every later buyer who had notice — read the book before blaming the rule."],
      peg: "Peg 16 is DISH: the common charges are a shared dish every unit owner must help fill — the declaration sets the size of each owner's spoon: his percentage interest in the common elements."
    },
    "property:17": {
      rule: "Condemnation in practice: the sovereign (or its delegate) files for an identified parcel for a stated public use; the owner may contest the USE (rarely successfully after Kelo) and the NECESSITY of the parcel (reviewed only for fraud, bad faith, or gross abuse). The real fight is VALUE: just compensation is fair market value at the taking, and under the SCOPE-OF-THE-PROJECT rule (United States v. Reynolds) the value excludes any enhancement or diminution caused by the very project for which the land is taken, where the parcel was within the project's original scope. Partial takings add severance damages to the remainder. After Knick, an owner need not exhaust state remedies before bringing a federal takings claim (inverse condemnation).",
      link: "See the government's reservoir rising in Reynolds: farms are condemned for the lake, and the owners demand prices fattened by the LAKE ITSELF — replacement farms near the project are suddenly precious because the project exists. The Supreme Court washes the number clean in the reservoir's own water: compensation is the land's value as the world was WITHOUT the project; the government neither pays for value its project created nor pockets a discount its project caused. Beside the reservoir stands a federal courthouse with its side door open (Knick): the owner whose property is taken without a proceeding need not queue first in state court — he may walk straight in and file his inverse-condemnation claim, suing in reverse.",
      sub: ["inverse condemnation", "the owner sues in reverse", "when the government takes first and files nothing, the owner reverses the proceeding: he brings the condemnation action himself to force the compensation."],
      peg: "Peg 17 is TACK: the compensation figure is pinned to the wall with a tack on the day of the taking — later project glitter and later project blight are both torn off the page before the number is read."
    },
    "property:18": {
      rule: "An INTER VIVOS GIFT requires (1) donative INTENT to make a present transfer, (2) DELIVERY — manual where the thing can be handed over, constructive (the means of control, like a key) or symbolic (a writing representing the thing) where it cannot — and (3) ACCEPTANCE. A gift fails on delivery more often than on intent. A gift CAUSA MORTIS, made in contemplation of imminent death, is revocable and is revoked by recovery. A BAILMENT delivers possession without title, the bailee's duty of care varying with the bailment's benefit. A FINDER holds title good against all the world except the TRUE OWNER (Armory v. Delamirie) — relativity of title.",
      link: "See the chimney sweep's boy of Armory v. Delamirie: he finds a jewel in a fireplace, carries it to a goldsmith to learn its worth, and the goldsmith's apprentice palms the stones and refuses to return them. The court makes the goldsmith answer to the BOY: a finder's possession is title against every wrongdoer, and only the jewel's true owner could outrank him. Beside the sweep, a grandfather gives his grand piano by handing his granddaughter a signed DEED OF GIFT (symbolic delivery — the piano is too grand to pass hand to hand) with present intent, and she accepts: the three elements shake hands and the gift is complete. A deathbed donor (causa mortis) keeps a string on his gift: if he recovers, the string pulls it back.",
      sub: ["gift causa mortis", "the deathbed gift", "a gift made staring at imminent death, with a string attached: recovery revokes it, and it must still be delivered like any other gift."],
      peg: "Peg 18 is DOVE: the dove carries the jewel back to the sweep's boy — a finder keeps against all the world but one, and the dove still watches for the true owner, the only better claim."
    },
    "property:19": {
      rule: "The capstone method is SEQUENCE: answer each doctrine at the moment of the transaction it governs. On the Hart Farm: classify the 2015 deed first (a life estate to Alice; a remainder to Ben contingent on his surviving Alice; otherwise an executory interest in the Hart Family Trust); measure every later grant by the grantor's estate (NEMO DAT — a life tenant's easement is measured by her life estate); test the contract's promise of marketable title against what the search disclosed; run the warranty deed's covenants on Brown v. Lober's two clocks; and let the recording acts supply every priority — the 2015 deed, recorded and in the chain, charged every later taker.",
      link: "See the Hart Farm riding a CONVEYOR BELT past every lecture's station in order. At the classification station the 2015 deed is stamped: Alice — life estate; Ben — remainder IF he survives her; the Trust waits with executory scissors. At the servitudes station, Alice's written easement to Ned is measured against Alice's own estate and trimmed to its size: she could not grant more than she had. At the contract station, Clara's promise of marketable title is read against her own search, which disclosed the easement. At the deed station the general warranty deed starts Brown v. Lober's two clocks. And at every station the 2015 deed GLOWS in the chain of title — recorded first, charging Clara, the mortgagee, and everyone downstream with notice of exactly what it says.",
      sub: ["nemo dat", "no one gives what he has not got", "the Latin is the rule: a grant is measured by the grantor's own estate — a life tenant cannot deed a fee, an easement beyond her estate, or anything she does not hold."],
      peg: "Peg 19 is TUB: the whole farm is poured into the tub for one final wash — every doctrine of the course is a strainer, and the farm must pass through them in the transaction's own order."
    },
    "property:20": {
      rule: "The final simulation's discipline is the course in miniature, at ninety seconds an item: name the doctrine, state the test, apply the fact that decides it. The drill's recurring rulings: a determinable fee ends AUTOMATICALLY at the stated limit (the gift over takes; no re-entry is needed); a survival condition makes a remainder contingent (the deceased child's share fails; grandchildren outside the class take nothing); retaining one day of the term makes the transfer a SUBLEASE whatever its label; under the Uniform Vendor and Purchaser Risk Act the SELLER bears pre-closing casualty risk where the buyer is not in possession; and a purchaser from a bona fide purchaser is SHELTERED even with notice.",
      link: "See a STOPWATCH held over a row of ten doors, each door an item, each item decided by ONE fact. Behind the church door: 'so long as used as a church' — the determinable fee ends by itself and the gift over walks in; no re-entry key exists. Behind the widow's door: 'to my children who survive her' — the child who dies first leaves grandchildren knocking at a door the class never opens to them. Behind the one-day door: a transfer for the whole term minus a single retained day is a sublease, and privity stops at the tenant. Behind the storm door: the house burns before closing, the buyer is not in possession, and the Act lays the loss on the seller. The drill is passed when the doctrine is named before the second hand moves — the ruling follows the name.",
      peg: "Peg 20 is NOSE: your nose at each of the ten doors — sniff the doctrine (determinable? survival? one day? shelter?) before the stopwatch moves; in this drill, the name IS the ruling."
    },
    "property:21": {
      rule: "In housing, the owner's right to exclude is sharply limited. The FAIR HOUSING ACT forbids discrimination in the sale or rental of housing, its terms and services, and its ADVERTISING, because of race, color, religion, sex, national origin, disability, or familial status. Liability runs on two theories: DISPARATE TREATMENT (intentional discrimination) and DISPARATE IMPACT (a neutral practice that falls disproportionately on a protected class without a substantial, legitimate, nondiscriminatory justification — Inclusive Communities, with robust causality required). The exemptions are narrow — the owner-occupied four-unit 'Mrs. Murphy' exemption and the single-family-owner exemption — and they have two ceilings: the advertising ban has NO exemption, and 42 U.S.C. § 1982 bars ALL racial discrimination in property, public and private, with no exemption at all (Jones v. Alfred H. Mayer).",
      link: "See a landlord's front door fitted with SEVEN LOCKS he is forbidden to use — race, color, religion, sex, national origin, disability, familial status. Beside the big house stands Mrs. Murphy's tiny four-flat, with one small side door of exemption in its wall. But TWO GUARDS stand even at that little door: the first is the advertising ban — Mrs. Murphy may live within her exemption, but she may not ADVERTISE a preference, ever; the second wears § 1982's badge (Jones v. Mayer): for RACE there is no exemption anywhere, in any housing, public or private. Across the street, a landlord waves a neutral rule — a blanket criminal-history ban — and the court weighs its SHADOW: if the rule's shadow falls far more heavily on one protected group and no substantial justification holds it up, the rule itself falls (disparate impact).",
      sub: ["disparate impact", "the neutral rule's shadow", "judge the rule by its shadow: a practice neutral on its face is unlawful when its shadow falls disproportionately on a protected class without sufficient justification."],
      peg: "Peg 21 is NET: the Fair Housing Act is a net spread over the whole housing market — a few small fish (the narrow exemptions) slip through its mesh, but race never does, and no advertisement may be nailed to the net."
    },
    "family:1": {
      rule: "Family Law stands on four pillars. (1) PREMARITAL AGREEMENTS are tested for voluntariness and financial disclosure, and for fairness (in New York the agreement must also be acknowledged with deed-like formality). (2) PROPERTY: separate property (premarital assets, gifts, inheritances) stays separate unless commingled or transmuted; everything acquired during the marriage is marital and divided equitably. (3) JURISDICTION splits: custody follows the UCCJEA's six-month HOME STATE; support follows the UIFSA's continuing exclusive jurisdiction in the issuing state. (4) THE CONSTITUTIONAL FLOOR: a fit parent's decisions about third-party visitation receive SPECIAL WEIGHT — a court may not grant visitation merely because it thinks visits would be better for the child (Troxel v. Granville).",
      link: "See a courthouse standing on FOUR PILLARS. On the first, a couple signs a premarital agreement with their asset ledgers laid OPEN on the desk and a notary's seal rising beside the signatures. On the second, two piles of gold: the separate pile (an inheritance, a premarital account) kept apart in its own vault, and the marital pile poured into the shared pot — pour the separate gold into the pot (commingling) and it cannot be fished back out. On the third, a child's calendar with SIX MONTHS circled in one state: that state is the home state, and it holds the custody case. On the fourth stands a fit mother (Troxel) holding a scale: on one pan her own decision about the grandparents' visits, on the other a judge's personal opinion of what would be 'better' — her pan slams down, because the Constitution requires her choice to be given special weight.",
      sub: ["home state", "the six-month calendar", "the state where the child has lived with a parent for the six months before the case — count the calendar, and you have found the custody court."],
      peg: "Peg 1 is TIE: the two wedding rings are tied together by a ribbon running through all four pillars — test any family problem against the pillars in order, and the tie shows where the case will break."
    },
    "family:2": {
      rule: "The right to marry is FUNDAMENTAL: it may not be denied on the basis of race (Loving v. Virginia), withheld from those behind on child support by a statute that directly and substantially burdens it (Zablocki), or denied to same-sex couples (Obergefell v. Hodges — due process and equal protection together). The PREMARITAL AGREEMENT is where that freedom meets contract: under the UPAA it is unenforceable if involuntary, or if unconscionable AND made without fair financial disclosure; New York additionally requires a writing subscribed and ACKNOWLEDGED in the manner of a deed (DRL § 236(B)(3)), with strict compliance (Galetta).",
      link: "See a courthouse gate with two wedding RINGS hanging on it as its lock — and the state forbidden to close the lock by race (Loving), by a support-debt ledger (Zablocki), or by the sex of the couple (Obergefell): the rings turn freely for every couple because the right is fundamental. Before walking through the gate, one couple stops at a notary's desk to sign their premarital agreement: the notary's seal rises over the signatures exactly as it would over a DEED (New York's formality — and Galetta voids the agreement when the acknowledgment is defective), while both parties' asset schedules lie open on the desk between them: no open schedules and no free consent, no enforceable waiver.",
      sub: ["premarital agreement", "the contract before the rings", "a contract signed in the shadow of the wedding: it will be read for voluntariness, disclosure, and form — the rings do not cure a defective contract."],
      peg: "Peg 2 is NOAH: Noah marries the couples two by two under the fundamental-right banner — and each pair first lays its asset ledgers open on the ark's table and seals the agreement like a deed."
    },
    "family:3": {
      rule: "EQUITABLE DISTRIBUTION works in two steps: CLASSIFY, then distribute. Marital property is everything acquired during the marriage, from whatever source of effort; separate property — premarital assets, gifts, inheritances, and personal-injury recoveries — stays with its owner unless commingled or transmuted into marital property. Only the marital pool is distributed, EQUITABLY (fairly, by the statutory factors — not presumptively equally). In O'Brien v. O'Brien New York treated a professional LICENSE earned during the marriage as marital property valued by its enhanced earning capacity; the legislature abrogated that rule in 2016 — licenses and degrees are no longer marital property, and enhanced earning capacity is now only a distribution factor.",
      link: "See a marriage as a BAKERY PARTNERSHIP. Everything baked during the marriage goes onto the shared tray (marital property). The wife's premarital recipe book and her inherited rolling pin stay on her own shelf (separate property) — unless she stirs them into the shared batter, when commingling makes them the bakery's. On the tray sits a gleaming medical LICENSE, baked while the wife worked to pay the household's rent: in O'Brien the court put the license itself on the tray and priced its enhanced earning capacity. After the 2016 statute, the license goes back into the husband's pocket — but its AROMA still drifts over the tray, weighed as a factor when the court decides what fairness requires for the spouse whose labor helped bake it.",
      sub: ["equitable distribution", "fair slices, not equal slices", "the judge slices the marital pie by the statutory factors — equitable means a fair slice on these facts, not a slice measured to exactly one half."],
      peg: "Peg 3 is MA: Ma slices the marital pie at her kitchen table, her knife following the factors rather than the ruler — long marriage, contributions, needs — because equitable is a fair slice, not always a half."
    },
    "family:4": {
      rule: "Three interstate systems meet here, and they must never be confused. CUSTODY (UCCJEA): one state makes the initial determination — the HOME STATE (where the child lived with a parent for the six months before filing) has priority; the decree state then keeps EXCLUSIVE, CONTINUING JURISDICTION until neither the child nor a parent remains there or its connections have genuinely faded. SUPPORT (UIFSA): there is one controlling order at a time, and the ISSUING state keeps continuing, exclusive jurisdiction over it while any party or the child remains. PARENTAGE: the MARITAL PRESUMPTION can be conclusive against a biological father's claim where the mother and her husband hold the family intact (Michael H. v. Gerald D.).",
      link: "See TWO FLAGS planted in two different maps. The CUSTODY flag flies where the child has lived for six months — the home state — and it cannot be replanted while the decree state's roots hold: another state may not seize the case merely because the child is visiting. The SUPPORT flag is planted by the issuing state and stays planted (continuing, exclusive jurisdiction) as long as one parent or the child still stands in that soil — two flags, two soils, and confusing them loses the case. Between the maps stands a married couple's CLOSED FRONT DOOR (Michael H.): a biological father knocks, waving blood tests showing a 98.2% probability, and the door stays shut — California's conclusive presumption protects the intact marital family's unity against his claim.",
      sub: ["continuing exclusive jurisdiction", "the planted flag", "the issuing state's flag stays planted for support while any party remains — one controlling order, one state, until the soil is truly empty."],
      peg: "Peg 4 is RYE: the custody flag is planted in a rye field where the child has lived a full growing season — count the season: six months of rye makes a home state."
    },
    "family:5": {
      rule: "A judgment is modified only through the gate of CHANGE: custody and support orders require a SUBSTANTIAL CHANGE of circumstances since the order, after which custody is re-decided on the child's best interests; a voluntary reduction of one's own income does not lower support. RELOCATION is decided on the Tropea totality — each case on its own facts, weighing the reasons for and against the move, the child's relationships, the impact on the noncustodial parent's contact, and the feasibility of preserving that relationship — with NO presumption for or against the move. Adoption requires the necessary consents or their lawful dispensation, and orders of protection issue on proof of a family offense by a fair preponderance.",
      link: "See a custodial mother (Tropea v. Tropea) packing a moving truck for Arizona, where a genuine job and her family wait, the children waving from the cab. The old law placed a giant THUMB on the scale against her move; Tropea lifts BOTH thumbs off the scale — hers and the father's — and the judge weighs only the child's interests, factor by factor: why the move, what it does to the child's bonds, whether the father's relationship can be preserved across the distance. Behind the truck stands the modification courtroom's door, and it opens only to a ticket stamped SUBSTANTIAL CHANGE: no ticket, no re-litigation — the judgment stands as written until the family's facts have genuinely moved.",
      sub: ["substantial change", "the ticket back into court", "no order is re-opened on the same facts: a substantial change of circumstances is the ticket, and without the ticket the judgment's door stays shut."],
      peg: "Peg 5 is LAW, the policeman: he guards the modification door checking tickets — no substantial-change ticket, no entry — and he confiscates both sides' presumptions at the relocation gate."
    },
    "family:6": {
      rule: "A divorce needs a GROUND. The FAULT grounds (adultery, cruelty, abandonment, imprisonment) carried the fault DEFENSES: recrimination (both spouses guilty), condonation (forgiveness by resumed cohabitation), connivance, and collusion. The universal modern ground is NO-FAULT: New York's DRL § 170(7) requires one spouse's sworn statement that the relationship has been broken down irretrievably for at least six months — and the judgment still waits until the economic issues (distribution, support, custody) are resolved. ANNULMENT is different in kind: a VOID marriage never existed (bigamy, incest), while a VOIDABLE marriage (fraud, incapacity, underage) is valid until a court annuls it.",
      link: "See THREE DOORS out of a marriage. The FAULT door is old and rusty, guarded by four battered shields — both spouses guilty (recrimination), the wrong forgiven and the bed re-shared (condonation), the trap consented to (connivance), the whole case fabricated (collusion). The NO-FAULT door is plain and modern: it opens on ONE SWORN SENTENCE — 'the relationship has broken down irretrievably for at least six months' — no misconduct need be proved and none may be litigated. The third door (annulment) leads somewhere stranger: for a void marriage, the room behind it NEVER EXISTED; for a voidable one, the room existed until the judge erases it. And note the cashier standing before every exit: the divorce judgment is not handed over until the economics — property, support, custody — are settled or decided.",
      sub: ["no-fault divorce", "the sworn sentence", "one sworn sentence of irretrievable breakdown for six months opens the modern divorce door — the sentence replaces the trial of the marriage's sins."],
      peg: "Peg 6 is SHOE: the sworn statement is the shoe that fits the no-fault lock — six months of breakdown, sworn, and the shoe turns; but the economics must be paid at the cashier before you walk out."
    },
    "family:7": {
      rule: "The division answer is an accounting before it is an argument: build the NET MARITAL ESTATE asset by asset and debt by debt — schedule everything, classify it (Lecture 3), value it, then distribute the total by the factors. Valuation fights center on businesses and professional practices (capitalization of earnings, comparable sales, asset value). And beware the DOUBLE DIP (Grunfeld v. Grunfeld): an income stream capitalized into the value of a practice the payor must buy out may not be counted AGAIN, undiminished, as the income base for that same payor's maintenance.",
      link: "See an accountant's ledger through which one earnings stream flows like a RIVER. In Grunfeld, the husband's practice is valued by damming the river into a LAKE (capitalized earnings — the value he must pay out to keep the practice), and then the maintenance calculation tries to dam the SAME river again into a second reservoir. The Court of Appeals installs a single sluice gate: water counted in the lake cannot be counted again, undiminished, in the reservoir — the same dollar of earning capacity may be an asset or an income stream in the judgment, but the judgment must coordinate the two so it is not spent twice. Around the ledger, every asset and debt of the marriage is being tagged, classified, and priced: the net marital estate is the sum the factors then divide.",
      sub: ["double counting", "one river, one count", "a single earnings stream dammed twice — once into the practice's value, once into maintenance — spends the same water twice; the judgment must count it once."],
      peg: "Peg 7 is COW: the cow is priced once for the herd sale and her milk priced once for the season — sell the cow AND charge full price for the same milk, and you have counted the cow twice."
    },
    "family:8": {
      rule: "MAINTENANCE is the divorce's income bridge, and in New York it is computed, not intuited: run the GUIDELINE FORMULA first (in its basic shape, 30% of the payor's income minus 20% of the payee's, subject to the statutory cap and the alternative formula where the payee is the custodial parent), then test the result against the deviation factors. DURATION follows the advisory schedule keyed to the marriage's length — roughly 15–30% of the marriage for marriages up to 15 years, 30–40% for 15–25 years, 35–50% for 25 years or more. Its purposes are layered: rehabilitative (a bridge to self-support), compensatory (for contributions to the payor's career), and need at the marital standard in long marriages. Modification requires a substantial change; retirement is judged by its good faith and overall effect.",
      link: "See a BRIDGE built across the income gap the divorce opens (the support beam made visible). Its WIDTH is poured by formula: the guideline numbers — thirty percent of the payor's income less twenty percent of the payee's — set the span's dimensions before any judge's sympathy is consulted, and the deviation factors adjust the tolls. Its LENGTH is measured off the marriage itself: pace out the years, and the durational schedule pours a span of fifteen to thirty percent of that length for a short marriage, stretching toward half the marriage's length for a marriage of twenty-five years. A short, sturdy bridge serves the spouse who can retrain and cross quickly (rehabilitative); a long one carries the spouse who gave the marriage her earning years and cannot reach the marital standard alone.",
      sub: ["maintenance", "the support beam", "a strong beam holding up the lower-earning spouse's house after the split — its width set by the guideline formula, its length by the marriage's own length."],
      peg: "Peg 8 is IVY: ivy grows across the maintenance bridge at the schedule's pace — the longer the marriage it climbs from, the further the ivy (and the award) reaches."
    },
    "family:9": {
      rule: "CHILD SUPPORT is the child's right, computed by formula (New York's CSSA is the model): determine each parent's GROSS INCOME (broadly defined, with limited deductions — and with income IMPUTED to a parent who voluntarily reduces earnings), combine the incomes, apply the statutory PERCENTAGE (17% for one child, 25% for two, 29% for three, 31% for four, 35% or more for five or more), and split the result PRO RATA by income. Add the mandatory ADD-ONS (health insurance, child care, unreimbursed medical costs) pro rata; educational expenses are discretionary. Above the statutory income cap, support is set on the paragraph (f) factors with the children's actual needs as the evidence.",
      link: "See a CALCULATOR the size of a door standing in the courtroom (the CSSA machine). Both parents' gross incomes are fed in at the top; the percentage crank turns — seventeen, twenty-five, twenty-nine, thirty-one, thirty-five — and the support figure drops out, split between the parents in proportion to their incomes. Then the ADD-ONS fall onto the scale like extra brass weights: the health-insurance weight, the child-care weight, the unreimbursed-medical weight. One father tries to starve the machine by quitting his job — and the judge feeds his OLD salary in anyway (imputed income: the machine charges the hive for the honey he could have made). Where combined income runs off the top of the machine (above the cap), the machine stops and the judge weighs the children's real budget on the (f)-factor scale.",
      sub: ["imputed income", "the ghost salary", "the salary a voluntarily underemployed parent COULD earn, fed into the formula as if real — the court charges the parent for the ghost of his own paycheck."],
      peg: "Peg 9 is BEE: the bee works the calculator's crank — 17, 25, 29, 31, 35 — and its sting is pro rata; a parent hiding his honey is charged for the hive he could have filled."
    },
    "family:10": {
      rule: "Custody between parents is decided by the child's BEST INTERESTS on the TOTALITY of the circumstances (Eschbach v. Eschbach) — no single factor is dispositive. The factors marched in every answer: the quality of each home and each parent's fitness; the child's existing BONDS and the primary caretaker's history of care; STABILITY — continuity of home, school, community, and siblings; each parent's willingness to FOSTER the child's relationship with the other parent; and the child's own PREFERENCE, weighted by age and maturity. Joint custody presupposes parents who can cooperate about the child.",
      link: "See the CHILD'S SCHEDULE — a great calendar the judge reads page by page before deciding (Eschbach's totality). The heaviest pages are the past-care pages: who fed, who taught, who drove to the doctor, year after year — the history of care is the strongest predictor the court credits. Then the stability pages (the same school, the same friends, the siblings un-split); then the page where one parent has scribbled angrily over the other's visiting days — the parent who blocks and bad-mouths loses ink under the friendly-parent factor; and near the back, a page written in a fourteen-year-old's own hand (her reasoned preference), weighed for her maturity. The judge's rule is the calendar's rule: NO SINGLE PAGE decides — the whole calendar does.",
      sub: ["best interests", "the whole calendar", "custody is read from the child's whole calendar — care, bonds, stability, fostering, preference — and no single page, however dramatic, decides the case."],
      peg: "Peg 10 is TOES: count the custody factors on your toes — fitness, home, bonds, stability, fostering, preference — and remember that no single toe can stand for the child."
    },
    "family:11": {
      rule: "Parentage is decided by a HIERARCHY, not by a blood test alone: (1) the MARITAL PRESUMPTION (a child born during a marriage is the spouses' child — rebuttable in most states, conclusive in the Michael H. configuration); (2) a voluntary ACKNOWLEDGMENT of paternity, with a limited rescission window; (3) ADJUDICATION, with genetic testing; and (4) ESTOPPEL, which can gate the genetics themselves: a parent whose conduct created and fostered the child's relationship with the man she knows as her father may be ESTOPPED to deny his paternity where the denial would harm the child (Matter of Shondel J. v. Mark D.). Assisted reproduction follows the intended-parent statutes.",
      link: "See a little girl who knows exactly one man as 'Daddy' (Shondel): he has raised her from infancy, she carries his name in her heart, and he is the only father in her world. When the adults' relationship ends, the mother tries to ERASE him with a DNA ribbon — another man's biology, produced to destroy his standing. The Court of Appeals stops her hand mid-erase: her own conduct built this bond, invited the child to rely on it, and estoppel bars her from denying the paternity where the denial would harm the child. The DNA ribbon is powerful evidence — but it enters the courtroom only through the hierarchy's gates (presumption, acknowledgment, adjudication), and estoppel can close the gate in the child's face-protecting name.",
      sub: ["estoppel", "the stopped eraser", "a parent's hand stopped mid-erase: having built the child's bond with the man she knows as father, the parent may not erase him when erasure would harm the child."],
      peg: "Peg 11 is TOT: the tot calls one man Daddy, and the court protects the name she knows — biology must queue behind the bond her own parents built for her."
    },
    "family:12": {
      rule: "Every adoption answer MAPS THE CONSENTS FIRST: whose consent is required (birth parents, the agency holding custody, an older adoptee), whose may be DISPENSED WITH, and on what proof — a decree falls if a required consent is missing. Behind contested adoptions stands the TERMINATION proceeding, and its standard is constitutional: before the state may sever the parent-child bond it must prove the statutory ground by CLEAR AND CONVINCING EVIDENCE (Santosky v. Kramer) — a preponderance is too light for so grave a deprivation. Interstate placements run through the ICPC. The decree then creates the new parent-child relation and extinguishes the old.",
      link: "See a WELCOME HOME sign hung over a front door that cannot yet open. Before it lights, every CONSENT KEY must be laid on the table: the birth mother's key, the birth father's key (or a lawful order dispensing with it), the agency's key — one missing key and the decree cannot turn. Where a key must be taken away by force, the case moves to a heavier room (Santosky): the state places its proof of permanent neglect on a scale, and the scale's counterweight is stamped CLEAR AND CONVINCING — the ordinary preponderance weight is lifted off and set aside as too light to cut a family. Only when the old bond is lawfully severed and every key accounted for does the sign light up, the ICPC stamp the child's papers for the journey, and the new family walk through the door.",
      sub: ["clear and convincing", "the heavier scale", "proof weighed on Santosky's heavier scale — more than a preponderance's tip, less than proof beyond reasonable doubt — the weight required to sever a family."],
      peg: "Peg 12 is TIN: the termination proof is weighed in a tin pan against the heavier counterweight — the state's evidence must sink the pan clearly, not merely tip it, before the bond can be cut."
    },
    "family:13": {
      rule: "A FAMILY-OFFENSE proceeding has three working parts: a listed OFFENSE (harassment, assault, menacing, stalking, strangulation, criminal mischief, and the rest of the FCA § 812 catalogue), committed between QUALIFYING PARTIES (spouses and former spouses, family members by blood or marriage, persons with a child in common, and persons in an INTIMATE relationship — dating relationships qualify; casual and workplace acquaintances do not), proved by a FAIR PREPONDERANCE of the evidence. Corroboration is not required: the petitioner's credited testimony alone can carry the burden. The resulting ORDER OF PROTECTION is civil protection, not a criminal conviction.",
      link: "See a SHIELD raised between the petitioner and the respondent (the order of protection). To raise it, the petitioner lays her OFFENSE CARDS face-up on the hearing table — a flood of threatening texts, night after night, with no legitimate purpose (a single angry message is one card, not a flood, and ordinarily does not make the offense) — and shows that her relationship KEY fits the courthouse door: spouse, family, child in common, or a real dating relationship of months with regular contact. The hearing judge weighs the cards on the preponderance scale, and her credited word alone may tip it. The shield, once raised, excludes and protects — but it brands nothing on the respondent: it is a fence, not a conviction, and its violation, not its issuance, is what carries criminal consequence.",
      sub: ["family offense", "the offense cards", "the listed offenses laid face-up on the table — identify the offense, the relationship, and the preponderance, in that order, before the shield can rise."],
      peg: "Peg 13 is TOMB: the order is NOT a tombstone over the respondent's record — no conviction is carved on it; it is a protective fence, and only its violation is a crime."
    },
    "family:14": {
      rule: "Keep the child-protection system's STAGES separate. NEGLECT (FCA § 1012(f)) has two eternal elements: the caretaker's failure to exercise a MINIMUM DEGREE OF CARE, and the child's condition impaired or in imminent danger of impairment — poverty alone is not neglect, and a child's witnessing of domestic violence is not neglect per se: the agency must prove, case by case, actual or imminent harm AND the caretaker's own failure of care (Nicholson v. Scoppetta). The Article 10 fact-finding is by a PREPONDERANCE; the disposition serves the child's interests; TERMINATION of parental rights demands clear and convincing proof (Santosky). Over it all runs the ASFA permanency clock: a termination petition is generally required when a child has been in foster care for 15 of the most recent 22 months, subject to stated exceptions.",
      link: "See a foster-care CALENDAR with fifteen of its twenty-two months circled in red — the ASFA clock. A child cannot spend a childhood in pencil: when the fifteenth circle closes, the agency must move toward permanency, filing for termination or documenting why an exception (relative placement, a compelling reason) keeps the pen still. Beside the calendar stands a battered mother (Nicholson) holding her children while an agency worker labels her NEGLECT for failing to protect them from the violence SHE suffered. The Court of Appeals tears the label off: her victimization is not her failure of care — the agency must prove her own failure AND the child's actual or imminent harm, element by element, before the state's hand may reach into this family.",
      sub: ["permanency clock", "the 15-of-22 calendar", "fifteen of the last twenty-two months circled in red: ASFA's clock forces the system to move a foster child toward a permanent home instead of an endless temporary one."],
      peg: "Peg 14 is TIRE: the ASFA clock's tire rolls over the calendar — fifteen months of its tread inside twenty-two, and the case must change lanes toward a permanent home."
    },
    "family:15": {
      rule: "The unmarried partner's claims sound in CONTRACT and EQUITY, not in status (Marvin v. Marvin): an EXPRESS agreement between nonmarital partners is enforceable unless it rests solely on sexual consideration; absent an express contract, the accumulated property is divided through implied contract, implied partnership or joint venture, quantum meruit, and constructive or resulting trusts. There is no maintenance as of right and no equitable-distribution statute between cohabitants — 'palimony' is simply an express support promise enforced as a contract. The putative spouse who believed in good faith in a void marriage takes equitable protection in many states.",
      link: "See Marvin's seven-year household at the moment it ends: shared home, shared years, her career given up on his alleged promise to support her and share what they accumulated. She waves no marriage certificate — there is none — she waves a CONTRACT: the promises actually made. The California Supreme Court enforces the promises as contracts (unless the sex was the whole consideration) and divides the accumulated property with equity's tools — an implied partnership's accounting, a constructive trust on the house. But the divorce court's great machinery stays locked in its room: no maintenance as of right, no equitable distribution, because STATUS never opened that door. What the partners keep is measured by their promises and their contributions, never by a marriage that wasn't.",
      sub: ["Marvin agreement", "the contract instead of rings", "no rings, no status, no divorce law — the cohabitants' rights are exactly the contract they made and the equity their contributions earn."],
      peg: "Peg 15 is TOWEL: the couple's shared life is folded into a towel with no ring box beside it — at the parting, each takes what the promises and the proof of contribution assign, nothing more."
    },
    "family:16": {
      rule: "New York polices matrimonial agreements on CHRISTIAN v. Christian's TWO CLOCKS: the support and maintenance provisions must have been FAIR AND REASONABLE AT THE TIME OF THE MAKING of the agreement, while the agreement's other terms are subject to set-aside if UNCONSCIONABLE AT THE TIME OF THE ENTRY OF THE DIVORCE JUDGMENT — and all terms are scrutinized for overreaching, because spouses owe each other fair dealing. The drafting discipline is disclosure schedules attached, independent counsel, and deed-form execution. At the divorce comes the MERGER ELECTION: terms MERGED into the judgment become the court's own and are modifiable as orders; terms that SURVIVE retain their contract armor — enforced as written and far harder to modify.",
      link: "See Christian's agreement lying on a table beneath TWO CLOCKS. The first clock is stopped at the SIGNING: read the maintenance terms by its hands — fair and reasonable THEN, between the parties as they were? The second clock runs to the JUDGMENT: read the property terms by ITS hands — unconscionable NOW, in the world as it has become? An agreement must pass both readings, and the judge leans close for overreaching, because spouses are not strangers at arm's length. Then the judgment is entered and the agreement meets it: watch the clauses divide — those that MERGE sink into the judgment like sugar into tea and become modifiable court orders; those that SURVIVE stand beside the judgment in contract armor, enforced as written, their terms changeable only as contracts are.",
      sub: ["Christian standard", "the two clocks", "one agreement read by two clocks: maintenance judged fair at the making, the rest judged unconscionable (or not) at the judgment — check both times or miss the claim."],
      peg: "Peg 16 is DISH: the agreement is served on a dish at two dinners — tasted for fairness at the signing dinner (maintenance) and again at the judgment dinner (everything else); a dish spoiled at either tasting is sent back."
    },
    "family:17": {
      rule: "Every conflicts answer starts with the order's PEDIGREE — the issuing court's jurisdiction under its uniform act decides the order's force everywhere else. A divorce court needs one spouse's bona fide DOMICILE for the STATUS (Williams v. North Carolina), but the ECONOMICS require personal jurisdiction over the absent spouse: the DIVISIBLE DIVORCE (Estin v. Estin) — an ex parte divorce ends the marriage yet cannot extinguish the absent spouse's support rights. Custody decrees rendered consistently with the UCCJEA receive full faith and credit under the PKPA; support travels under UIFSA's one-controlling-order rule; protection orders travel under VAWA. A child wrongfully removed to another country is promptly RETURNED under the Hague Convention to the state of habitual residence, where the merits belong.",
      link: "See Estin's Nevada divorce decree as a pair of SCISSORS cutting a marriage certificate cleanly in half — the status is severed, validly, on the husband's Nevada domicile alone. But pinned to the certificate is the wife's NEW YORK SUPPORT ORDER, and the scissors cannot reach it: she never appeared in Nevada, Nevada had no personal jurisdiction over her, and her economic rights survive the cut — the divisible divorce, in one image. Across the ocean, a child snatched from her habitual residence is placed on the Hague CONVEYOR BELT and carried back: the belt decides only WHERE the custody fight happens — the home court decides who wins it — and the belt moves promptly, because return, not merits, is the Convention's whole remedy.",
      sub: ["divisible divorce", "the half-cutting scissors", "scissors that cut the marriage but not the money: status ends on domicile alone, while the absent spouse's economic rights survive for want of personal jurisdiction."],
      peg: "Peg 17 is TACK: the support order is pinned to the board with a tack Nevada's scissors cannot reach — the marriage is severed, and the pinned economics stay exactly where they were."
    },
    "family:18": {
      rule: "A matrimonial case is litigated twice — fast, then fully. On filing and service, the AUTOMATIC ORDERS attach (DRL § 236B(2)(b)): neither party may transfer, encumber, or hide assets outside the ordinary course, change insurance coverages or beneficiaries, remove the children from the jurisdiction as defined, or incur unreasonable debt — violation is contempt. PENDENTE LITE relief aims at the STATUS QUO, not the merits: temporary maintenance and support on the guideline formulas, temporary custody, and interim counsel fees (with the statutory presumption favoring the less-monied spouse), all on affidavits and the compulsory sworn financial disclosure. The remedy for a bad interim order is a speedy trial, not an appeal.",
      link: "See the moment the summons lands: FOUR PADLOCKS click shut across the family's life — the bank accounts (no transfers, no hiding), the insurance policies (no beneficiary changes), the children's passports (no removal), and the credit cards (no unreasonable debt). The automatic orders bind the plaintiff from filing and the defendant from service, and a snapped padlock is contempt. The pendente lite hearing that follows is a PHOTOGRAPH, not a trial: on affidavits and formulas the judge freezes the family's economics exactly where the marriage left them — the bills paid as they were paid, the children housed as they were housed — and if the freeze is wrong, the thaw is a speedy trial; the appellate door in this corridor is painted on the wall.",
      sub: ["pendente lite", "the freeze photograph", "relief 'while the suit hangs': a photograph of the family's status quo, frozen on affidavits — it preserves; it does not decide."],
      peg: "Peg 18 is DOVE: the dove — the family's peace and status quo — is kept in a glass case while the case runs; the interim orders feed it exactly what it had before, no more and no less."
    },
    "family:19": {
      rule: "The capstone grades SEQUENCE and GATES — each doctrine at its own moment. On Anna and Ben's file: test the 2012 PRENUP first (counselled, scheduled, deed-acknowledged — but its 'joint and equal custody and support' clause cannot bind the court, because parents may not contract away the CHILDREN'S rights); then the FORUM (New York may hold the divorce on its own jurisdictional predicates, while the divisible-divorce line protects the absent spouse's economics); then the UCCJEA LADDER (the family has lived in Ohio since 2016 — Ohio is the children's home state, and a New York filing does not move custody); then classification and the 2016 abrogation for the property pool; then the CSSA and maintenance computations; and throughout, the assumption sentence where the facts leave a question open.",
      link: "See one family's file riding a CONVEYOR BELT past the course's stations, like the Hart Farm in Property. At the agreements station the 2012 prenup is stamped VALID AS TO THE ADULTS — counselled, disclosed, acknowledged — and its custody clause is stamped with a second mark: NOT BINDING ON THE COURT, because the children's rights are not the parents' to trade. At the forum station the file splits: the divorce papers roll toward New York, the children's papers are diverted onto the Ohio track — the home-state flag replanted itself in 2016 and nine years of Ohio life outweigh a kept New York apartment. At the money stations the classification stamps fall (premarital separate, marital shared, the license a factor and not an asset), the CSSA calculator cranks, and the maintenance bridge is measured. At every station the file must show its ticket — and where the file is silent, the analyst writes the assumption on the ticket before proceeding.",
      sub: ["parents' custody clause", "a ticket the court need not honor", "parents may agree about custody and support, and their agreement informs the court — but the child's interests are decided by the court itself; the clause never binds."],
      peg: "Peg 19 is TUB: the whole family's life is poured into the tub and strained station by station — prenup, forum, custody, money, protection — each strainer at its own moment, in order."
    },
    "family:20": {
      rule: "The final simulation's three moves, per item: NAME the doctrine, STATE its test, ATTACH the deciding fact. Family Law's items turn on single facts — the acknowledgment, the six months, the home state, the timing of a signature. The drill's anchor item: a premarital agreement signed on the wedding MORNING, the bride unrepresented, the schedules complete — the EXECUTION side is the strong attack (Petracca's configuration), while the disclosure was complete; the maintenance waiver is then judged for fairness AT THE MAKING under Christian (between two earners, it was not unfair then), and the property terms face unconscionability AT THE JUDGMENT, where the wife's present dependence is the argument.",
      link: "See a STOPWATCH held over the simulation's ten doors, each door opening on ONE deciding fact. Behind the first door: a signature written on the wedding morning itself, no lawyer beside the bride — the execution fact, and Petracca's shadow falls across the agreement before its terms are even read. Behind the second: a calendar with six months circled in a new state — the home-state fact, moving the children's case across the country. Behind the third: a notary's acknowledgment stamp, defective — the form fact that voids a New York agreement outright. Behind the fourth: Santosky's heavier scale, waiting for any item that would sever a family. The drill is passed when the fact is spotted first — in this subject, the doctrine names itself the moment the single fact is seen.",
      peg: "Peg 20 is NOSE: your nose again, now trained on family facts — sniff the single fact each item hides (the timing, the acknowledgment, the six months) and the ruling follows the smell."
    }
  };
  function pegWordFor(n) {
    if (n >= 1 && n <= 20) return PEGS[n - 1][1];
    var parts = PEGS_21_100.split(" · ");
    for (var i = 0; i < parts.length; i++) { var m = parts[i].match(/^(\d+)\s+(.*)$/); if (m && parseInt(m[1], 10) === n) return m[2]; }
    return "";
  }
  function hookCounts() {
    var tot = 0, done = 0, bySubj = {};
    subjData().forEach(function (s) {
      var chs = s.chapters || []; tot += chs.length;
      var d = 0; chs.forEach(function (c) { if (LEC_HOOKS[s.id + ":" + c.num]) d++; });
      done += d; bySubj[s.id] = { name: s.name, tot: chs.length, done: d };
    });
    return { tot: tot, done: done, bySubj: bySubj };
  }
  function hookStatusLine(subj, ch) {
    if (LEC_HOOKS[subj.id + ":" + ch.num]) return '<div style="font-size:13px;line-height:1.6;margin-top:6px;">This lecture also has its <b>own hand-written memory hook</b> for its main rule — a Link picture, a Substitute Word, and its Peg Word. Open the panel to see it.</div>';
    var hc = hookCounts();
    return '<div style="font-size:13px;line-height:1.6;margin-top:6px;">This lecture\'s own hand-written memory hook is still in the authoring queue — <b>' + hc.done + ' of ' + hc.tot + ' lectures</b> have theirs so far. Hooks are written one at a time, by hand.</div>';
  }
  function hookSectionHtml(subj, ch) {
    var hk = LEC_HOOKS[subj.id + ":" + ch.num];
    var counts = hookCounts();
    if (!hk) {
      return '<div style="margin-top:14px;border-top:1px solid var(--border-color);padding-top:12px;">'
        + '<div style="font-size:15px;font-weight:800;">This lecture\'s own memory hook — still in the authoring queue</div>'
        + '<div style="font-size:13.5px;line-height:1.65;margin-top:4px;">Every lecture is getting ONE hand-written hook for its main rule — a Link picture in action, a Substitute Word where the term is tricky or Latin, and the lecture\'s number hung on the book\'s Peg Word for that number. They are written one at a time, by hand, never generated from a template: <b>' + counts.done + ' of ' + counts.tot + ' lectures have theirs</b>; this lecture is one of the ' + (counts.tot - counts.done) + ' still waiting. The Peg and Link steps below work for this lecture today.</div></div>';
    }
    var pw = pegWordFor(ch.num);
    var h = '<div style="margin-top:14px;border-top:1px solid var(--border-color);padding-top:12px;">'
      + '<div style="font-size:11px;font-weight:700;letter-spacing:.6px;opacity:.75;">ONE HOOK FOR THIS LECTURE · HAND-WRITTEN</div>'
      + '<div style="font-size:15px;font-weight:800;margin-top:2px;">The hook for ' + esc(subj.name) + ' · Chapter ' + ch.num + '</div>'
      + '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>The rule it carries:</b> ' + esc(hk.rule) + '</div>'
      + '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>The Link picture</b> — see it once, clearly: gigantic, moving, ridiculous (the book\'s four picture rules: Substitution, Out of Proportion, Exaggeration, Action): ' + esc(hk.link) + '</div>';
    if (hk.sub) h += '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Substitute Word</b> — <i>' + esc(hk.sub[0]) + '</i> → picture <b>' + esc(hk.sub[1]) + '</b>: ' + esc(hk.sub[2]) + '</div>';
    h += '<div style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Hang this lecture on its Peg:</b> this is lecture ' + ch.num + ', and the book\'s Peg Word for ' + ch.num + ' is <b>' + esc(pw) + '</b>. ' + esc(hk.peg) + ' The lectures before and after this one hang on their own Pegs the same way — so the number alone hands you the lecture, and the whole subject chains in order.</div>';
    h += '</div>';
    return h;
  }

  var LINK_ACTIONS = [
    "is wearing, instead of its own clothes, a gigantic version of",
    "is being chased by millions of",
    "smashes straight through a gigantic",
    "is pouring millions of tiny copies of itself over"
  ];
  function memPanelHtml(subj, ch) {
    var docs = lecDocs(subj.id, ch.num, ch.title).slice(0, 5);
    var key = subj.id + ":" + ch.num;
    var open = S15.memOpen && S15.memKey === key;
    var h = '<div class="bf15-card bf15-mem-panel" id="bf15-mem-panel">'
      + '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;">'
      + '<div><div style="font-size:11px;font-weight:700;letter-spacing:.6px;opacity:.75;">THE MEMORY BOOK · LORAYNE &amp; LUCAS</div>'
      + '<div style="font-size:17px;font-weight:800;margin-top:2px;">Key Takeaways &amp; How to Memorize This Lecture</div></div>'
      + '<button class="bf15-btn primary" onclick="bf15MemToggle()">' + (open ? "Hide the takeaways" : "Show key takeaways & how to memorize them") + '</button></div>';
    if (!open) { h += '<div style="font-size:13.5px;line-height:1.6;opacity:.85;margin-top:8px;">The ' + docs.length + ' takeaways of this lecture, and the exact Memory Book systems — the Link, Substitute Words, and the Peg Words — for locking every one of them in.</div>' + hookStatusLine(subj, ch) + '</div>'; return h; }
    h += '<div style="font-size:13.5px;line-height:1.65;margin-top:10px;">The book\'s one rule, on which everything else stands: <b>' + esc(BOOK_RULE) + '</b> Trying to build the ridiculous picture is itself the point — the book calls that effort <b>Original Awareness</b>, and it is what makes the memory stick.</div>';
    h += hookSectionHtml(subj, ch);
    /* takeaways on Peg Words */
    h += '<div style="font-size:15px;font-weight:800;margin:16px 0 4px;">Step 1 — Hang each takeaway on a Peg Word (the book\'s Peg system)</div>'
      + '<div style="font-size:13.5px;line-height:1.6;opacity:.85;">A Peg Word is a picture that always stands for a number, so you can recall a list by number, in or out of order. Each Peg Word is built from the book\'s phonetic alphabet (1 = t/d, 2 = n, 3 = m, 4 = r, 5 = l…). See the ridiculous picture clearly, for just a second — clarity is what counts, not time.</div>';
    docs.forEach(function (d, i) {
      var peg = PEGS[i];
      var sf = substFor(d.t);
      var imgTxt = sf ? sf.img : ('the words "' + d.t + '" on a giant sign — then swap in a picture of your own, which the book says works even better');
      h += '<div class="bf15-step"><div class="bf15-step-n">' + (i + 1) + '</div><div>'
        + '<b>' + esc(d.t) + '</b><br><span style="opacity:.9;">' + esc(firstSentences(d.r, 2)) + '</span><br>'
        + '<span><b>Peg ' + peg[0] + ' — ' + peg[1] + '</b> (' + peg[2] + '). Picture this: ' + esc(peg[2]) + ' tangled up with ' + esc(imgTxt) + ' — make it impossible, huge, and moving.</span>'
        + (sf ? '<br><span><b>Substitute Word</b> for the abstract term <i>' + esc(sf.word) + '</i>: picture <b>' + esc(sf.sub) + '</b> — ' + esc(sf.img) + '. A sound-alike you can see is the book\'s way of picturing anything abstract.</span>' : '')
        + '</div></div>';
    });
    /* the Link chain */
    if (docs.length > 1) {
      h += '<div style="font-size:15px;font-weight:800;margin:16px 0 4px;">Step 2 — Link the takeaways into one chain (the book\'s Link system)</div>'
        + '<div style="font-size:13.5px;line-height:1.6;opacity:.85;">The Link remembers things <i>in order</i>: each item reminds you of the next. The book\'s four rules for a picture that sticks: <b>Substitution</b> (one thing instead of the other), <b>Out of Proportion</b> (gigantic), <b>Exaggeration</b> (millions of them), and <b>Action</b> (always get action in). A logical picture is too vague — it must be ridiculous.</div>';
      for (var i = 0; i < docs.length - 1; i++) {
        var A = substFor(docs[i].t), B = substFor(docs[i + 1].t);
        var imgA = A ? A.img : ('"' + docs[i].t + '" on a giant sign');
        var imgB = B ? B.img : ('"' + docs[i + 1].t + '" on a giant sign');
        h += '<div class="bf15-step"><div class="bf15-step-n">→</div><div><b>' + esc(docs[i].t) + '</b> → <b>' + esc(docs[i + 1].t) + '</b>: see ' + esc(imgA) + ' — it ' + LINK_ACTIONS[i % LINK_ACTIONS.length] + ' ' + esc(imgB) + '. See it once, clearly.</div></div>';
      }
      h += '<div style="font-size:13.5px;line-height:1.6;">Now close the chain in your head: run it forward once, then backward once. If one link feels weak, strengthen that one picture — the book is explicit that a missed item only means that one association needs a stronger picture.</div>';
    }
    /* analogy: the rule as a picture, from the doctrine's own application */
    if (docs.length) {
      h += '<div style="font-size:15px;font-weight:800;margin:16px 0 4px;">The analogy to keep</div>'
        + '<div style="font-size:14px;line-height:1.65;">For <b>' + esc(docs[0].t) + '</b>, the picture that carries the rule is the fact pattern itself: ' + esc(docs[0].cx) + ' When the exam gives you new facts, ask which takeaway\'s picture they match — that is the doctrine talking.</div>';
    }
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">'
      + '<button class="bf15-btn" onclick="bf15MemDeckLec()">Drill this lecture\'s memory-tactic cards</button>'
      + '<button class="bf15-btn" onclick="bfGo15(\'memory15\')">The book\'s systems, in full</button></div>';
    h += '</div>';
    return h;
  }
  window.bf15MemToggle = function () {
    try { S15.memKey = getCurrentSubject().id + ":" + getCurrentChapter().num; } catch (e) {}
    S15.memOpen = !S15.memOpen;
    if (window.renderAll) window.renderAll();
    var el = document.getElementById("bf15-mem-panel");
    if (el) el.scrollIntoView({ block: "center" });
  };
  window.bf15MemDeckLec = function () { S15.deck = "lec"; S15.deckIdx = 0; S15.deckFlip = false; window.bfGo15("memory15"); };

  /* ==========================================================================
     6 · MEMORY-TACTIC FLASHCARDS — the book's systems as cards, and doctrine
     cards whose backs teach the tactic step by step. Printable at index-card
     size with cut lines, ready to laminate (Print Studio extension below).
     ========================================================================== */
  function systemsDeck() {
    var cards = [
      { q: "The Memory Book's one fundamental rule — what is it?", a: BOOK_RULE + " The effort of forming the picture forces Original Awareness — the book's name for the conscious attention that makes anything memorable in the first place." },
      { q: "Original Awareness — what is it, and why does the book build everything on it?", a: "It is the awareness you have of a thing at the moment you first meet it. Most forgetting is really never having been Originally Aware. Every system in the book works because trying to apply it forces you to be Originally Aware — the book: even if the systems did not work, they would have to work, because the trying itself improves the memory." },
      { q: "The Link system — how does it work, step by step?", a: "1) Take the first item as known. 2) Form a ridiculous picture joining it to the second item, and see it clearly for a second. 3) Join the second to the third the same way, and so on. To recall, start at the first item: each picture hands you the next. There is no limit to the length of the chain." },
      { q: "The book's four rules for making a picture ridiculous?", a: "Substitution — picture one item instead of the other. Out of Proportion — see the items larger than life (the book's suggestions say 'gigantic' again and again). Exaggeration — see millions of the item. Action — get action into the picture; action is always easy to remember. A logical, sensible picture is too vague and will not work." },
      { q: "Substitute Words — how do you picture something abstract?", a: "Think of anything that sounds like the abstract thing and can be pictured. The book: Minnesota -> a mini soda; Maryland -> marry land(ing); Massachusetts -> a mass of people who chew and sit. Then associate that picture like any other item. If a suggested Substitute Word does not remind you, make your own — yours usually works better." },
      { q: "The phonetic alphabet — digits 1 to 5?", a: PHONETIC.slice(0, 5).map(function (p) { return p[0] + " = " + p[1] + " (" + p[2] + ")"; }).join(" · ") },
      { q: "The phonetic alphabet — digits 6 to 0?", a: PHONETIC.slice(5).map(function (p) { return p[0] + " = " + p[1] + " (" + p[2] + ")"; }).join(" · ") },
      { q: "Phonetic alphabet rules — vowels, silent and double letters?", a: "The vowels a, e, i, o, u have no value, and neither do w, h, or y. Silent letters are disregarded: knee transposes to 2, not 72; bomb to 93, not 939. Double letters make only one sound: patter is 914, not 9114. It is always the sound, never the letter." },
      { q: "Peg Words 1 to 10 — recite them.", a: PEGS.slice(0, 10).map(function (p) { return p[0] + " " + p[1]; }).join(" · ") + ". Each contains only the consonant sound(s) of its number: tie can only be 1, toes can only be 10." },
      { q: "Peg Words 11 to 20 — recite them.", a: PEGS.slice(10, 20).map(function (p) { return p[0] + " " + p[1]; }).join(" · ") + ". Tot is 11 (t+t), tin is 12 (t+n), tomb is 13 (t+m) — the sounds tell you the word." },
      { q: "The Peg system — how is it used?", a: "Associate the item to the Peg Word for its number with a ridiculous picture. The book's example: number 8 is cracker -> Peg 8 is ivy -> see millions of crackers growing instead of ivy all over a brick wall. Then any number gives you its item instantly, and any item gives you its number — in or out of order, which the Link alone cannot do." },
      { q: "Link or Peg — which one, when?", a: "The Link remembers a sequence in order (the steps of a test, the parts of a speech — the book's speech method links one key word per thought). The Peg remembers by number, in or out of order (the elements of a rule, a numbered list). The book's three basic systems — Link, Substitute Word, Peg — solve every memory problem it raises, alone or combined." }
    ];
    return cards;
  }
  function tacticCard(d) {
    var peg = null;
    var sf = substFor(d.t);
    var steps = [];
    steps.push("1) PICTURE IT (Substitute Word): " + (sf ? "For '" + sf.word + "', picture " + sf.sub + " — " + sf.img + "." : "Say the doctrine's name and grab the first concrete picture it suggests; if the name is abstract, swap in a sound-alike you can see, the book's Substitute Word move."));
    steps.push("2) MAKE IT RIDICULOUS: blow the picture out of proportion, multiply it by millions, and put action in it — the book's rules. A sensible picture will not stick.");
    steps.push("3) THE RULE IN ONE LINE: " + firstSentences(d.r, 1));
    steps.push("4) SEE THE RULE WORK: " + d.cx);
    steps.push("5) RECALL TEST: look away and say the rule out loud from the picture alone. If it does not come, strengthen that one picture — do not re-read the rule.");
    return { q: "Memorize this doctrine — " + d.t + ". Which picture do you build?", a: steps.join("\n") };
  }
  function deckCards() {
    if (S15.deck === "systems") return systemsDeck();
    if (S15.deck === "lec") {
      try {
        var subj = getCurrentSubject(), ch = getCurrentChapter();
        return lecDocs(subj.id, ch.num, ch.title).map(tacticCard);
      } catch (e) { return systemsDeck(); }
    }
    return doctrines().filter(function (d) { return d.s === S15.deck; }).map(tacticCard);
  }
  function deckTitle() {
    if (S15.deck === "systems") return "The Book's Own Systems";
    if (S15.deck === "lec") { try { var s = getCurrentSubject(), c = getCurrentChapter(); return s.name + " · Ch. " + c.num + " — this lecture"; } catch (e) { return "This lecture"; } }
    var s = subjData().filter(function (x) { return x.id === S15.deck; })[0];
    return s ? s.name : S15.deck;
  }
  window.bf15DeckSet = function (d) { S15.deck = d; S15.deckIdx = 0; S15.deckFlip = false; window.bfGo15("memory15"); };
  window.bf15DeckFlip = function () { S15.deckFlip = !S15.deckFlip; window.bfGo15("memory15"); };
  window.bf15DeckMove = function (d) { var n = deckCards().length; S15.deckIdx = Math.max(0, Math.min(n - 1, S15.deckIdx + d)); S15.deckFlip = false; window.bfGo15("memory15"); };

  function laminateHtml(deckId) {
    var save = S15.deck; S15.deck = deckId; var cards = deckCards(); var title = deckTitle(); S15.deck = save;
    function cardBox(txt, back) {
      return '<div style="width:5in;height:3in;border:1.5px dashed #000;box-sizing:border-box;padding:14px;overflow:hidden;font-size:12.5px;line-height:1.5;page-break-inside:avoid;">'
        + '<div style="font-size:9.5px;letter-spacing:.5px;color:#000;">BARFORGE · MEMORY-TACTIC CARD' + (back ? " · BACK" : " · FRONT") + '</div>'
        + '<div style="margin-top:6px;white-space:pre-wrap;">' + esc(txt) + '</div></div>';
    }
    var pages = "";
    for (var i = 0; i < cards.length; i += 4) {
      var chunk = cards.slice(i, i + 4);
      pages += '<div style="display:grid;grid-template-columns:5in 5in;gap:0;page-break-after:always;">' + chunk.map(function (c) { return cardBox(c.q, false); }).join("") + '</div>';
      var backs = chunk.slice();
      var mirrored = [];
      for (var r = 0; r < backs.length; r += 2) { var pair = backs.slice(r, r + 2); if (pair.length === 2) mirrored.push(pair[1], pair[0]); else mirrored.push(pair[0]); }
      pages += '<div style="display:grid;grid-template-columns:5in 5in;gap:0;page-break-after:always;">' + mirrored.map(function (c) { return cardBox(c.a, true); }).join("") + '</div>';
    }
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>BarForge — Memory-Tactic Laminate Cards — ' + esc(title) + '</title>'
      + '<style>@page{size:landscape;margin:.4in;}body{font-family:Georgia,serif;color:#000;}</style></head><body>'
      + '<h1 style="font-size:17px;">Memory-Tactic Laminate Cards — ' + esc(title) + '</h1>'
      + '<p style="font-size:12.5px;max-width:9in;">Print double-sided, flip on the LONG edge (landscape), then cut on the dashed lines. Each card is 5 x 3 in — standard index-card size — with room to spare inside a laminating pouch. Fronts print first, then their backs, four cards per sheet.</p>'
      + pages + '</body></html>';
  }
  window.bf15PrintLaminate = function (deckId) {
    dlFile("barforge-memory-tactic-cards-" + slug(deckId) + ".html", laminateHtml(deckId || S15.deck));
    toast("Laminate card file downloaded — print double-sided, cut on the dashed lines.");
  };

  function vMemory() {
    var h = head("The Memory Book — Systems, Takeaways & Tactic Cards", "The systems of The Memory Book by Harry Lorayne and Jerry Lucas, exactly as the book teaches them — the same systems behind the Key Takeaways button at the end of every lecture, and behind the memory-tactic flashcards below.");
    /* the systems, in full */
    h += card('<div style="font-weight:800;font-size:16px;">The fundamental rule</div>'
      + '<p style="font-size:14.5px;line-height:1.7;margin-top:6px;">' + esc(BOOK_RULE) + '</p>'
      + '<p style="font-size:13.5px;line-height:1.65;opacity:.88;">That four-word ending — <i>in some ridiculous way</i> — does three things at once, the book says: it forces the <b>Original Awareness</b> necessary to remember anything, it forces you to concentrate, and it forces you to form associations consciously. A logical picture will not do: an airplane parked near a tree is possible, so it slips away; a gigantic tree flying instead of an airplane is impossible — and unforgettable.</p>');
    h += card('<div style="font-weight:800;font-size:16px;">The Link (Chapter 3)</div>'
      + '<p style="font-size:13.5px;line-height:1.65;margin-top:6px;">For anything in sequence. Join each item to the next with one ridiculous picture, seen clearly for a split second — clarity matters, not the time spent. The book\'s four picture rules: <b>Substitution</b>, <b>Out of Proportion</b>, <b>Exaggeration</b>, <b>Action</b>. The book\'s own first chain runs airplane → tree → envelope → earring → bucket → sing → basketball → salami → star → nose: millions of envelopes growing on a tree; wearing buckets instead of earrings; a gigantic bucket, singing. Recall runs the chain forward — and, once the pictures are strong, backward too.</p>');
    h += card('<div style="font-weight:800;font-size:16px;">Substitute Words (Chapter 4)</div>'
      + '<p style="font-size:13.5px;line-height:1.65;margin-top:6px;">For anything abstract or intangible — which is most of the law. Think of something that <i>sounds like</i> it and can be pictured, then use that picture. The book: <b>Minnesota</b> → a mini soda. <b>Maryland</b> → marry-land. <b>Massachusetts</b> → a mass of people who chew and sit. Every lecture panel and tactic card in BarForge builds its pictures this way.</p>');
    var phRows = PHONETIC.map(function (p) { return '<tr><td><b>' + p[0] + '</b></td><td>' + esc(p[1]) + '</td><td>' + esc(p[2]) + '</td></tr>'; }).join("");
    h += card('<div style="font-weight:800;font-size:16px;">The phonetic alphabet (Chapter 10)</div>'
      + '<p style="font-size:13.5px;line-height:1.65;margin-top:6px;">Ten digit-sounds, learned once and used for life — they are what the Peg Words are built from. It is the <i>sound</i> that counts, never the letter: t and d are one sound, as are f and v, p and b.</p>'
      + '<div class="bf15-tablewrap"><table class="bf15-table"><tr><th>Digit</th><th>Sound</th><th>The book\'s memory aid</th></tr>' + phRows + '</table></div>'
      + '<p style="font-size:13px;line-height:1.6;opacity:.88;margin-top:8px;">Vowels and w, h, y have no value. Silent letters do not count (knee = 2). Double letters make one sound (patter = 914). With it, the book memorizes long numbers — statutes, section numbers, dates — by turning digits into words and Linking them.</p>');
    var pegRows = "";
    for (var r = 0; r < 10; r++) { pegRows += '<tr><td><b>' + PEGS[r][0] + '</b> ' + PEGS[r][1] + '</td><td><b>' + PEGS[r + 10][0] + '</b> ' + PEGS[r + 10][1] + '</td></tr>'; }
    h += card('<div style="font-weight:800;font-size:16px;">The Peg system (Chapter 11)</div>'
      + '<p style="font-size:13.5px;line-height:1.65;margin-top:6px;">Peg Words are pictures that always stand for their number, built from the phonetic sounds — tie holds only the t sound, so it can only be 1; toes is t+s, so it can only be 10. Hang the item for a number on that number\'s Peg Word with a ridiculous picture, and you can recall by number, in or out of order. The book\'s example: item 8 is cracker, Peg 8 is ivy — millions of crackers growing instead of ivy on a brick wall.</p>'
      + '<div class="bf15-tablewrap"><table class="bf15-table">' + pegRows + '</table></div>'
      + '<details style="margin-top:10px;"><summary style="cursor:pointer;font-weight:600;font-size:13.5px;">Peg Words 21–100 (the book\'s full list)</summary><p style="font-size:13px;line-height:1.7;margin-top:6px;">' + esc(PEGS_21_100) + '</p></details>');
    h += card('<div style="font-weight:800;font-size:16px;">Where the art comes from</div>'
      + '<p style="font-size:13.5px;line-height:1.65;margin-top:6px;">The book opens with the history: Simonides (c. 500 B.C.), who remembered a hall of guests by their places after its roof fell — the "place" (loci) method behind the phrase <i>in the first place</i> — and the orators who placed each thought of a speech on a place in a familiar building and took a mental tour to deliver it. The book\'s speech method is the Link applied the same way: one key word per thought, linked in order. Its closing word on all of it: the ridiculous pictures are a means to an end — once you have used the information a few times, you simply know it, and the silly pictures fade away.</p>');
    /* one hook per lecture — the honest count and the open queue */
    var hc = hookCounts();
    var hcRows = subjData().map(function (s) { var b = hc.bySubj[s.id]; if (!b) return ""; return '<tr><td>' + esc(b.name) + '</td><td>' + b.tot + '</td><td>' + b.done + '</td><td>' + (b.tot - b.done) + '</td></tr>'; }).join("");
    h += card('<div style="font-weight:800;font-size:16px;">One hook per lecture — the honest count</div>'
      + '<p style="font-size:13.5px;line-height:1.65;margin-top:6px;">Every lecture\'s Memory panel is getting ONE hand-written hook for that lecture\'s main rule: a Link picture in action, a Substitute Word where the key term is tricky or Latin, and the lecture\'s number hung on the book\'s Peg Word for that number, so the lectures chain in order. Each hook is written for its own lecture, by hand — never generated from a template. So far: <b>' + hc.done + ' of ' + hc.tot + ' lectures have their hook</b>; the other ' + (hc.tot - hc.done) + ' are the open authoring queue, and a lecture still waiting says so inside its own Memory panel. The counts on this card are computed live from the app\'s chapter data and the hooks actually written.</p>'
      + '<div class="bf15-tablewrap"><table class="bf15-table"><tr><th>Subject</th><th>Lectures</th><th>Hooks written</th><th>In the queue</th></tr>' + hcRows + '</table></div>');
    /* tactic decks */
    var cards = deckCards();
    var idx = Math.min(S15.deckIdx, Math.max(0, cards.length - 1));
    var deckBtns = ['<button class="bf15-btn' + (S15.deck === "systems" ? " on" : "") + '" onclick="bf15DeckSet(\'systems\')">The Book\'s Systems</button>',
      '<button class="bf15-btn' + (S15.deck === "lec" ? " on" : "") + '" onclick="bf15DeckSet(\'lec\')">This Lecture</button>']
      .concat(subjData().map(function (s) { return '<button class="bf15-btn' + (S15.deck === s.id ? " on" : "") + '" onclick="bf15DeckSet(\'' + s.id + '\')">' + esc(s.name) + '</button>'; })).join("");
    h += '<div style="font-size:18px;font-weight:800;margin:20px 0 4px;">Memory-tactic flashcards</div>'
      + '<div style="font-size:13.5px;opacity:.85;line-height:1.6;">Doctrine cards teach the tactic itself: the back walks the book\'s method step by step — picture, ridiculous picture, rule, worked example, recall test.</div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">' + deckBtns + '</div>';
    if (cards.length) {
      var c = cards[idx];
      h += '<div class="bf15-flip" onclick="bf15DeckFlip()"><div style="font-size:11px;font-weight:700;letter-spacing:.5px;opacity:.7;">' + esc(deckTitle().toUpperCase()) + ' · CARD ' + (idx + 1) + ' OF ' + cards.length + (S15.deckFlip ? ' · ANSWER' : ' · QUESTION — TAP TO FLIP') + '</div>'
        + '<div style="font-size:16.5px;line-height:1.6;margin-top:10px;white-space:pre-wrap;">' + esc(S15.deckFlip ? c.a : c.q) + '</div></div>'
        + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center;">'
        + btn("← Previous", "bf15DeckMove(-1)") + btn("Next →", "bf15DeckMove(1)")
        + btn("Print this deck as laminate cards", "bf15PrintLaminate('" + S15.deck + "')") + '</div>';
    }
    h += card('<b>Laminate printing.</b><span style="font-size:13.5px;line-height:1.6;"> The print file lays the cards out at 5 × 3 in (standard index-card size) with dashed cut lines — fronts, then their backs in flip order. Print double-sided (flip on long edge), cut on the dashes, and each card drops into a laminating pouch. The same print lives in the Print Studio.</span>');
    return h;
  }

  /* ==========================================================================
     INJECTIONS — additive panels inside existing views (nothing replaced):
     the Memory Book panel at the end of every lecture, a Mistakes Outline
     strip on the Tests tab, the subject-notebook PDFs inside the existing
     Highlights Notebook, and laminate printing inside the Print Studio.
     ========================================================================== */
  function inject15() {
    var m = main(); if (!m) return;
    var view = null; try { view = STATE.deskView; } catch (e) {}
    try {
      if (view === "subject") {
        var subj = getCurrentSubject(), ch = getCurrentChapter();
        if (STATE.workspaceTab === "lectures" && !document.getElementById("bf15-mem-panel")) {
          var wrap = document.createElement("div");
          wrap.innerHTML = memPanelHtml(subj, ch);
          m.appendChild(wrap.firstChild);
        }
        if (STATE.workspaceTab === "tests" && !document.getElementById("bf15-tests-strip")) {
          var n = collectMistakes().length;
          var strip = document.createElement("div");
          strip.id = "bf15-tests-strip"; strip.className = "bf15-card";
          strip.innerHTML = '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;"><div style="font-size:14px;line-height:1.55;"><b>Mistakes Outline</b> — built from the questions you miss, in very simple English, with examples.' + (n ? ' You have <b>' + n + '</b> mistake' + (n === 1 ? '' : 's') + ' in the outline so far.' : '') + '</div>'
            + '<button class="bf15-btn primary" onclick="bfGo15(\'mistakes15\')">Build my Mistakes Outline</button></div>';
          m.insertBefore(strip, m.firstChild);
        }
        if (STATE.workspaceTab === "flashcards" && !document.getElementById("bf15-flash-strip")) {
          var fs = document.createElement("div");
          fs.id = "bf15-flash-strip"; fs.className = "bf15-card";
          fs.innerHTML = '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;"><div style="font-size:14px;line-height:1.55;"><b>Memory-tactic cards for this lecture</b> — the doctrines of ' + esc(ch.title) + ', taught with The Memory Book\'s Link, Substitute Word, and Peg systems, printable for lamination.</div>'
            + '<button class="bf15-btn" onclick="bf15MemDeckLec()">Open the tactic cards</button></div>';
          m.appendChild(fs);
        }
      }
      if (view === "notebook" && !document.getElementById("bf15-hl-ext")) {
        var ext = document.createElement("div");
        ext.id = "bf15-hl-ext"; ext.className = "bf15-card";
        ext.innerHTML = '<div style="font-weight:800;font-size:16px;">Subject notebooks — black-and-white PDFs</div>'
          + '<div style="font-size:13.5px;line-height:1.6;opacity:.88;margin-top:4px;">Your highlights compiled into one notebook per subject, in lecture order. Two types: the highlighted texts only, or the texts with explanations and examples. Real PDF files, black and white only.</div>'
          + '<div style="margin-top:8px;">' + hlButtonsHtml() + '</div>';
        m.appendChild(ext);
      }
      if (view === "print14" && !document.getElementById("bf15-print-ext")) {
        var g = hlGroups();
        var opts = ['<option value="systems">The Book\'s Systems</option>', '<option value="lec">This lecture</option>']
          .concat(subjData().map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; })).join("");
        var pe = document.createElement("div");
        pe.id = "bf15-print-ext"; pe.className = "bf15-card";
        pe.innerHTML = '<div style="font-weight:700;margin-bottom:6px;">Memory-tactic laminate cards (The Memory Book)</div>'
          + '<div style="font-size:13.5px;line-height:1.6;margin-bottom:8px;">The book\'s Link, Peg, and Substitute Word tactics as flashcards — 5 × 3 in index-card size with dashed cut lines, fronts then backs, ready to print, cut, and laminate.</div>'
          + '<select class="bf15-sel" id="bf15-lam-sel">' + opts + '</select> '
          + '<button class="bf15-btn" onclick="bf15PrintLaminate(document.getElementById(\'bf15-lam-sel\').value)">Print memory-tactic laminate cards</button>';
        m.appendChild(pe);
      }
    } catch (e) {}
  }

  /* ==========================================================================
     ROUTER — same pattern as features14: bfGo15 + renderAll wrap (last layer).
     ========================================================================== */
  var BF15_VIEWS = { stickies15: 1, snotebook15: 1, mistakes15: 1, hlbooks15: 1, memory15: 1 };
  window.BF15_VIEWS = BF15_VIEWS;
  function render15(view) {
    if (view === "stickies15") return vStickies();
    if (view === "snotebook15") return vSNotebook();
    if (view === "mistakes15") return vMistakes();
    if (view === "hlbooks15") return vHlBooks();
    if (view === "memory15") return vMemory();
    return "";
  }
  window.bfGo15 = function (view) {
    S15.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };
  var __b15OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __b15OrigRenderAll();
    try {
      if (BF15_VIEWS[S15.view] && STATE.deskView === S15.view) {
        var m = main(); if (m) m.innerHTML = render15(S15.view);
      } else if (!BF15_VIEWS[STATE.deskView]) {
        S15.view = null;
      }
      Object.keys(BF15_VIEWS).forEach(function (v) {
        var el = document.getElementById("desk15-" + v);
        if (el) el.classList.toggle("active", STATE.deskView === v);
      });
    } catch (e) {}
    try { inject15(); } catch (e) {}
    try { ensureStickyChrome(); renderStickies(); } catch (e) {}
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { ensureStickyChrome(); renderStickies(); });
  else { ensureStickyChrome(); renderStickies(); }
})();
