// AASU Employee Portal — new design: small, dependency-free behaviours.
(function () {
  "use strict";

  // Sidebar: expand / collapse groups
  document.querySelectorAll(".nav__link[aria-expanded]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".nav__item");
      var open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Sidebar: filter menu items by text
  var search = document.querySelector(".sidebar__search input");
  if (search) {
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      document.querySelectorAll(".nav > .nav__item").forEach(function (item) {
        var text = item.textContent.toLowerCase();
        item.classList.toggle("is-hidden", q !== "" && text.indexOf(q) === -1);
      });
    });
  }

  // Mobile: open / close sidebar
  var menuBtn = document.querySelector(".menu-btn");
  var scrim = document.querySelector(".scrim");
  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setNav(!document.body.classList.contains("nav-open")); });
  if (scrim) scrim.addEventListener("click", function () { setNav(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });

  // PDF viewer zoom (circular page)
  var paper = document.querySelector("[data-zoom-target]");
  var label = document.querySelector("[data-zoom-label]");
  if (paper && label) {
    var zoom = 100;
    function apply() {
      paper.style.transform = "scale(" + zoom / 100 + ")";
      paper.style.marginBottom = ((zoom - 100) / 100) * paper.offsetHeight + "px";
      label.textContent = zoom + "%";
    }
    document.querySelectorAll("[data-zoom]").forEach(function (b) {
      b.addEventListener("click", function () {
        zoom = Math.min(150, Math.max(60, zoom + Number(b.getAttribute("data-zoom"))));
        apply();
      });
    });
  }

  // RSVP button (announcement page) — UI state only; wire to the backend later
  var rsvp = document.querySelector("[data-rsvp]");
  if (rsvp) {
    rsvp.addEventListener("click", function () {
      var done = rsvp.getAttribute("aria-pressed") === "true";
      rsvp.setAttribute("aria-pressed", String(!done));
      rsvp.querySelector("[data-rsvp-label]").textContent = done ? rsvp.dataset.labelOff : rsvp.dataset.labelOn;
      rsvp.querySelector(".icon").textContent = done ? "event_available" : "check_circle";
    });
  }
})();

// Desktop: collapse / expand the sidebar with the gold arrow button
(function () {
  "use strict";
  var sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;
  var ltr = document.documentElement.dir === "ltr";
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "sidebar-toggle";
  btn.setAttribute("aria-controls", "sidebar");
  btn.innerHTML = '<span class="icon" aria-hidden="true">chevron_right</span>';
  document.body.appendChild(btn);

  function set(collapsed) {
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    btn.setAttribute("aria-expanded", String(!collapsed));
    var label = collapsed ? (ltr ? "Show menu" : "إظهار القائمة") : (ltr ? "Hide menu" : "إخفاء القائمة");
    btn.setAttribute("aria-label", label);
    btn.title = label;
    // Show each menu label as a tooltip while only icons are visible
    sidebar.querySelectorAll(".nav > .nav__item > .nav__link").forEach(function (l) {
      if (collapsed) l.title = Array.prototype.filter.call(l.childNodes, function (n) { return n.nodeType === 3; })
        .map(function (n) { return n.textContent; }).join("").trim();
      else l.removeAttribute("title");
    });
    try { localStorage.setItem("aasu-sidebar-collapsed", collapsed ? "1" : "0"); } catch (e) {}
  }
  var saved = false;
  try { saved = localStorage.getItem("aasu-sidebar-collapsed") === "1"; } catch (e) {}
  set(saved);

  btn.addEventListener("click", function () {
    set(!document.body.classList.contains("sidebar-collapsed"));
  });
  // In collapsed mode, clicking a group icon opens the full menu at that group
  sidebar.addEventListener("click", function (e) {
    if (!document.body.classList.contains("sidebar-collapsed")) return;
    var b = e.target.closest("button.nav__link");
    if (b) set(false);
  }, true);
})();

// Links to pages that are not built yet do nothing when clicked
document.addEventListener("click", function (e) {
  var a = e.target.closest('a[href="#"]');
  if (a && !a.classList.contains("icon-btn")) e.preventDefault();
});

// Unread state belongs to the current page view.
document.querySelectorAll(".notices").forEach(function (section) {
  const button = section.querySelector(".notices__read");
  button.addEventListener("click", function () {
    section.querySelectorAll(".notice__dot, .notices__count").forEach(function (badge) {
      badge.remove();
    });
    button.disabled = true;
  });
});
