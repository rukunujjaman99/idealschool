/* =========================================================
   IDEAL STUDENTS CARE SCHOOL — main script
   EDIT OFFICIAL SCHOOL DETAILS HERE.
   Leave a value empty ("") to keep the [placeholder].
   ========================================================= */
window.SCHOOL = {
  info: {
    address: "",
    phone: "",
    email: "",
    helpline: "",
    hours: "",
    session: ""       // admission session name or dates
  },
  stats: { students: "", teachers: "", classrooms: "", years: "" }, // numbers only
  social: { facebook: "", youtube: "", instagram: "", linkedin: "" }, // full https:// links
  mapQuery: "",       // optional; the address is used if this is empty
  formEndpoint: ""    // URL that accepts a POST from the contact, admission and newsletter forms
};

(function () {
  "use strict";
  var S = window.SCHOOL;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Official details */
  Object.keys(S.info).forEach(function (key) {
    var v = S.info[key];
    if (!v) return;
    $$('[data-info="' + key + '"]').forEach(function (el) { el.textContent = v; });
    if (key === "phone") $$('[data-href="phone"]').forEach(function (a) { a.href = "tel:" + v.replace(/[^\d+]/g, ""); });
    if (key === "email") $$('[data-href="email"]').forEach(function (a) { a.href = "mailto:" + v; });
  });
  $$("[data-social]").forEach(function (a) {
    var url = S.social[a.dataset.social];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; return; }
    a.title = "Link not added yet";
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });
  var place = S.mapQuery || S.info.address;
  if (place) $$("[data-map]").forEach(function (box) {
    var f = document.createElement("iframe");
    f.src = "https://www.google.com/maps?q=" + encodeURIComponent(place) + "&output=embed";
    f.title = "Map showing the school location";
    f.loading = "lazy";
    box.replaceChildren(f);
  });

  /* Dynamic year */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Sticky header + back to top */
  var nav = $(".mainnav"), top = $(".to-top");
  function onScroll() {
    nav.classList.toggle("stuck", window.scrollY > 0 && nav.getBoundingClientRect().top <= 0);
    top.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });

  /* Close mobile menu on Escape */
  document.addEventListener("keydown", function (e) {
    var menu = $("#menu");
    if (e.key === "Escape" && menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
      $(".navbar-toggler").focus();
    }
  });

  /* Reveal on scroll + animated counters */
  function count(el) {
    var target = parseInt(S.stats[el.dataset.stat], 10);
    if (isNaN(target)) return;
    var start = null, dur = reduced ? 1 : 1600;
    requestAnimationFrame(function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + (p === 1 ? "+" : "");
      if (p < 1) requestAnimationFrame(step);
    });
  }
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (en.target.dataset.stat) count(en.target); else en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.08 });
    $$(".reveal, [data-stat]").forEach(function (el) { io.observe(el); });
  } else $$("[data-stat]").forEach(count);

  /* Filters and search */
  $$("[data-filter-scope]").forEach(function (scope) {
    var cat = "all", search = $("[data-search]", scope), empty = $(".empty", scope);
    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "", shown = 0;
      $$("[data-cat]", scope).forEach(function (item) {
        var ok = (cat === "all" || item.dataset.cat === cat) && (!q || item.textContent.toLowerCase().indexOf(q) > -1);
        item.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    }
    $$("[data-filter]", scope).forEach(function (b) {
      b.addEventListener("click", function () {
        cat = b.dataset.filter;
        $$("[data-filter]", scope).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
  });

  /* Gallery lightbox */
  var links = $$("[data-lightbox]");
  if (links.length) {
    var box = document.createElement("div");
    box.className = "lightbox"; box.hidden = true;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Image viewer");
    box.innerHTML = '<button type="button" class="lb-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>' +
      '<button type="button" class="lb-prev" aria-label="Previous image"><i class="fa-solid fa-arrow-left"></i></button>' +
      '<figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>' +
      '<button type="button" class="lb-next" aria-label="Next image"><i class="fa-solid fa-arrow-right"></i></button>';
    document.body.appendChild(box);
    var list = [], at = 0, opener;
    var show = function (i) {
      at = (i + list.length) % list.length;
      var im = $("img", box);
      im.src = list[at].href; im.alt = list[at].dataset.caption;
      $("figcaption", box).textContent = list[at].dataset.caption + " (" + (at + 1) + " of " + list.length + ")";
    };
    var close = function () { box.hidden = true; document.body.style.overflow = ""; opener.focus(); };
    links.forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault(); opener = a;
        list = links.filter(function (x) { return !x.closest("[hidden]"); });
        box.hidden = false; document.body.style.overflow = "hidden";
        show(list.indexOf(a)); $(".lb-close", box).focus();
      });
    });
    $(".lb-close", box).onclick = close;
    $(".lb-prev", box).onclick = function () { show(at - 1); };
    $(".lb-next", box).onclick = function () { show(at + 1); };
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    var x0 = 0;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      var d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1));
    });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
      if (e.key === "Tab") {
        var b = $$("button", box), i = b.indexOf(document.activeElement);
        e.preventDefault(); b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus();
      }
    });
  }

  /* Teacher and news detail pages: ?id=N */
  var detail = $("[data-detail]"), data = $("#detail-data");
  if (detail && data) {
    var items = JSON.parse(data.textContent);
    var item = items[(parseInt(new URLSearchParams(location.search).get("id"), 10) || 1) - 1];
    if (item) {
      var decode = function (s) { var t = document.createElement("textarea"); t.innerHTML = s; return t.value; };
      $$("[data-t]", detail).forEach(function (el) { el.textContent = decode(item[el.dataset.t]); });
      var pic = $("img", detail);
      pic.src = item.img;
      if (item.title) { pic.alt = decode(item.title) + " illustration"; document.title = decode(item.title) + " | IDEAL STUDENTS CARE SCHOOL"; }
    }
  }

  /* Share and print */
  $$("[data-share]").forEach(function (b) {
    b.addEventListener("click", function () {
      var done = function (t) { b.textContent = t; };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { done("Link copied"); }, function () { done("Copy from the address bar"); });
      else done("Copy from the address bar");
    });
  });
  $$("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
})();
