/* Runs outside the Hatch sandbox. Missing lecture files must not break a lesson. */
(function () {
  try {
    var params = new URLSearchParams(location.search);
    if (params.has("hatch_share") || params.has("share_key")) {
      params.delete("hatch_share");
      params.delete("share_key");
      var next = location.pathname + (params.toString() ? "?" + params.toString() : "") + location.hash;
      history.replaceState(null, "", next);
    }
  } catch (e) {}

  window.bfVideoMissing = function (el) {
    if (!el || el.getAttribute("data-bf-missing") === "1") return;
    el.setAttribute("data-bf-missing", "1");
    var src = el.getAttribute("src") || "assets/video/<name>.mp4";
    var box = document.createElement("div");
    box.className = "video-missing";
    box.setAttribute("role", "status");
    var title = document.createElement("strong");
    title.textContent = "Video not uploaded yet";
    var p = document.createElement("p");
    p.appendChild(document.createTextNode("This lesson still works. Add "));
    var code = document.createElement("code");
    code.textContent = src;
    p.appendChild(code);
    p.appendChild(document.createTextNode(" and reload."));
    box.appendChild(title);
    box.appendChild(p);
    if (el.parentNode) el.parentNode.replaceChild(box, el);
  };
})();
