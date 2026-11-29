// Small progressive enhancements. Every feature works without this file:
// image links open the full image, and the Writings list shows every post.
(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // Image viewer: links marked [data-lightbox] open in a <dialog> instead of
  // navigating away. Arrow keys / buttons move within the same group.
  // ---------------------------------------------------------------------------
  function initLightbox() {
    var links = Array.prototype.slice.call(document.querySelectorAll("a[data-lightbox]"));
    if (!links.length || typeof HTMLDialogElement !== "function") return;

    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Image viewer");
    dialog.innerHTML =
      '<figure class="lightbox__figure">' +
      '  <img class="lightbox__img" alt="">' +
      '  <figcaption class="lightbox__caption"></figcaption>' +
      "</figure>" +
      '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close image viewer">×</button>' +
      '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous image">‹</button>' +
      '<button type="button" class="lightbox__btn lightbox__next" aria-label="Next image">›</button>';
    document.body.appendChild(dialog);

    var img = dialog.querySelector(".lightbox__img");
    var caption = dialog.querySelector(".lightbox__caption");
    var prev = dialog.querySelector(".lightbox__prev");
    var next = dialog.querySelector(".lightbox__next");
    var group = [];
    var index = 0;

    function show(i) {
      index = (i + group.length) % group.length;
      var link = group[index];
      var thumb = link.querySelector("img");
      img.src = link.href;
      img.alt = thumb ? thumb.alt : "";
      caption.textContent = group.length > 1 ? (index + 1) + " / " + group.length : "";
      prev.hidden = next.hidden = group.length < 2;
    }

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        var key = link.getAttribute("data-lightbox");
        group = links.filter(function (l) { return l.getAttribute("data-lightbox") === key; });
        show(group.indexOf(link));
        dialog.showModal();
      });
    });

    prev.addEventListener("click", function () { show(index - 1); });
    next.addEventListener("click", function () { show(index + 1); });
    dialog.querySelector(".lightbox__close").addEventListener("click", function () { dialog.close(); });
    // Click on the backdrop (outside the image) closes.
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    });
    dialog.addEventListener("close", function () { img.removeAttribute("src"); });
  }

  // ---------------------------------------------------------------------------
  // Writings filter: tag buttons + text search. State is kept in ?tag= / ?q=
  // so a filtered view can be linked (post tags link here).
  // ---------------------------------------------------------------------------
  function initWritingsFilter() {
    var root = document.querySelector("[data-writings-filter]");
    if (!root) return;

    var entries = Array.prototype.slice.call(document.querySelectorAll("[data-post-entry]"));
    var years = Array.prototype.slice.call(document.querySelectorAll("[data-post-year]"));
    var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-tag]"));
    var search = root.querySelector("input[type=search]");
    var status = root.querySelector("[data-filter-status]");
    var empty = document.querySelector("[data-filter-empty]");
    root.hidden = false;

    var params = new URLSearchParams(window.location.search);
    var state = { tag: params.get("tag") || "", q: params.get("q") || "" };
    if (search) search.value = state.q;

    function apply(push) {
      var q = state.q.trim().toLowerCase();
      var shown = 0;
      entries.forEach(function (entry) {
        var tags = (entry.getAttribute("data-tags") || "").split(" ");
        var text = entry.textContent.toLowerCase();
        var match = (!state.tag || tags.indexOf(state.tag) !== -1) && (!q || text.indexOf(q) !== -1);
        entry.hidden = !match;
        if (match) shown += 1;
      });
      years.forEach(function (year) {
        var y = year.getAttribute("data-post-year");
        year.hidden = !entries.some(function (e) {
          return !e.hidden && e.getAttribute("data-year") === y;
        });
      });
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-tag") === state.tag));
      });
      if (empty) empty.hidden = shown !== 0;
      if (status) {
        // Only speak up while a filter is active.
        var filtering = Boolean(state.tag || q);
        status.hidden = !filtering;
        status.textContent = filtering ? shown + (shown === 1 ? " post" : " posts") : "";
      }
      if (push) {
        var next = new URLSearchParams();
        if (state.tag) next.set("tag", state.tag);
        if (state.q) next.set("q", state.q);
        var query = next.toString();
        history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
      }
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var tag = button.getAttribute("data-tag");
        state.tag = state.tag === tag ? "" : tag;
        apply(true);
      });
    });
    if (search) {
      search.addEventListener("input", function () {
        state.q = search.value;
        apply(true);
      });
    }
    apply(false);
  }

  function init() {
    initLightbox();
    initWritingsFilter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
