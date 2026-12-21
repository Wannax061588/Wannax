/* ============================================================
   BARFORGE — FEATURES 32 (Case Entry Behavior, 2026-11-22)
   Giorgi's rule for EVERY case entry in the app — the
   per-lecture case lists, the subject full-list views opened
   by the "All N cases" button, the All Assigned Cases
   collection, the subject brief sections on the Cases tabs,
   and each lecture's own assigned case:
   - every entry starts CLOSED — only the case name shows;
     the brief text opens only when the case is clicked;
   - only ONE case is open at a time, everywhere (accordion):
     opening a case closes the one that was open before it;
   - when a case with a YouTube video is opened, the video
     starts playing AUTOMATICALLY — no Play / Listen click;
   - when a case is closed, its video is removed, so it STOPS;
   - a case with no YouTube video opens to its brief text
     only and keeps its plain "No YouTube video" label.
   Implementation: case entries are <details class=
   "collection-brief"> elements holding an empty video slot,
   <div class="bf-case-video" data-vid="..."></div>. This
   layer wires every such entry's toggle event: on open it
   closes all other open case entries and fills the slot
   with an autoplay YouTube iframe; on close it empties the
   slot, which stops playback. Entries are wired as they are
   added to the page (MutationObserver), so re-renders and
   every view are covered.
   One exception: the read-aloud "Listen to this brief"
   button (features2) opens an entry so the device voice can
   speak it; features2 marks that open with data-no-autoplay
   so the YouTube video stays silent and still.
   Additive only. Nothing existing is changed or removed.
   ============================================================ */
(function () {
  "use strict";

  function fillVideo(det) {
    var slot = det.querySelector(".bf-case-video");
    if (!slot || slot.firstChild) return;
    var id = slot.getAttribute("data-vid");
    if (!id) return;
    slot.innerHTML = '<div class="video-aspect-box" style="padding-bottom:56.25%;">'
      + '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1" '
      + 'title="Case Files video" referrerpolicy="strict-origin-when-cross-origin" '
      + 'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>';
  }

  function emptyVideo(det) {
    var slot = det.querySelector(".bf-case-video");
    if (slot && slot.firstChild) slot.innerHTML = "";
  }

  function onToggle(det) {
    if (det.open) {
      var others = document.querySelectorAll("details.collection-brief[open]");
      for (var i = 0; i < others.length; i++) {
        if (others[i] !== det) others[i].open = false;
      }
      if (det.hasAttribute("data-no-autoplay")) {
        det.removeAttribute("data-no-autoplay");
        return;
      }
      fillVideo(det);
    } else {
      emptyVideo(det);
    }
  }

  function wire(det) {
    if (det.__bf32Wired) return;
    det.__bf32Wired = true;
    det.addEventListener("toggle", function () { onToggle(det); });
    if (det.open) onToggle(det);
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll("details.collection-brief");
    for (var i = 0; i < list.length; i++) wire(list[i]);
  }

  function scanAll() { scan(document); }

  try {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (!n || n.nodeType !== 1) continue;
          if (n.matches && n.matches("details.collection-brief")) wire(n);
          scan(n);
        }
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scanAll);
  }
  scanAll();
})();
