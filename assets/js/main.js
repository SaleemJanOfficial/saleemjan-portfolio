/* Renders the portfolio from window.PORTFOLIO (assets/js/data.js) and wires up the page. */
(function () {
  "use strict";

  var P = window.PORTFOLIO;
  if (!P) return;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function whatsapp(text) {
    return "https://wa.me/" + P.whatsappNumber + "?text=" + encodeURIComponent(text || P.whatsappHello);
  }

  /* Simple line icons (24x24, stroke = currentColor) */
  var ICONS = {
    pos: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10M12 16v4M7 8h6M7 11h4"/>',
    restaurant: '<path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 2-3 4-3 7h3v11"/>',
    tax: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    desktop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    mobile: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    tablet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M11 17h2"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    bug: '<rect x="8" y="7" width="8" height="12" rx="4"/><path d="M12 7V4M9 4l1 3M15 4l-1 3M4 11h4M16 11h4M4 17h4M16 17h4"/>',
    upgrade: '<path d="M12 19V5M5 12l7-7 7 7"/><path d="M5 21h14"/>',
    chef: '<path d="M6 13a4 4 0 1 1 2-7.5 4 4 0 0 1 8 0A4 4 0 1 1 18 13v6H6z"/><path d="M6 17h12"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "icon") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.layers) + "</svg>";
  }

  /* ---------- static links from data ---------- */
  $all("[data-wa]").forEach(function (a) { a.href = whatsapp(a.getAttribute("data-wa") || ""); });
  $all("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    if (k === "email") a.href = "mailto:" + P.email;
    else if (k === "phone") a.href = "tel:+" + P.whatsappNumber;
    else if (P.links[k]) a.href = P.links[k];
  });
  $all("[data-text]").forEach(function (el) {
    var k = el.getAttribute("data-text");
    if (P[k] != null) el.textContent = P[k];
  });

  /* ---------- stats ---------- */
  var stats = $("#stats");
  if (stats) {
    stats.innerHTML = P.stats.map(function (s) {
      return '<div class="stat reveal"><span class="stat-value">' + esc(s.value) + '</span><span class="stat-label">' + esc(s.label) + "</span></div>";
    }).join("");
  }

  /* ---------- what I do: pillars + specialties ---------- */
  var pillars = $("#pillars");
  if (pillars) {
    pillars.innerHTML = P.pillars.map(function (x, i) {
      return '<article class="pillar reveal">' +
        '<div class="pillar-top"><span class="pillar-no">0' + (i + 1) + "</span>" + icon(x.icon, "pillar-icon") + "</div>" +
        "<h3>" + esc(x.title) + "</h3>" +
        "<p>" + esc(x.text) + "</p>" +
        '<div class="tags">' + x.tech.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
        "</article>";
    }).join("");
  }
  var specialties = $("#specialties");
  if (specialties) {
    specialties.innerHTML = P.specialties.map(function (s) {
      return "<li>" + icon("check", "icon-sm") + "<span>" + esc(s) + "</span></li>";
    }).join("");
  }

  /* ---------- projects + filters + modal ---------- */
  var filters = $("#project-filters");
  var grid = $("#project-grid");
  var modal = $("#project-modal");
  var modalBody = $("#project-modal-body");

  function cover(p, big) {
    if (p.image) {
      return '<img class="project-img" src="' + esc(p.image) + '" alt="' + esc(p.title) + ' screenshot" loading="lazy">';
    }
    return '<span class="project-cover' + (big ? " big" : "") + '" aria-hidden="true"><span class="cover-badge">' +
      icon(p.icon, "cover-icon") + "</span>" +
      '<span class="cover-tech">' + p.tech.slice(0, 3).map(esc).join(" · ") + "</span></span>";
  }

  function categoryLabel(p) {
    return p.categories.map(function (c) { return P.projectCategories[c] || c; }).join(" · ");
  }

  if (filters && grid) {
    filters.innerHTML = Object.keys(P.projectCategories).filter(function (key) {
      return key === "all" || P.projects.some(function (p) { return p.categories.indexOf(key) !== -1; });
    }).map(function (key, i) {
      return '<button type="button" class="chip-btn" data-filter="' + key + '" aria-pressed="' + (i === 0) + '">' +
        esc(P.projectCategories[key]) + "</button>";
    }).join("");

    grid.innerHTML = P.projects.map(function (p, i) {
      return '<button type="button" class="work-item reveal" data-index="' + i + '" data-cats="' + p.categories.join(" ") + '">' +
        '<span class="work-icon">' + icon(p.icon) + "</span>" +
        '<span class="work-main">' +
        '<span class="eyebrow">' + esc(categoryLabel(p)) + "</span>" +
        '<span class="project-title">' + esc(p.title) + "</span>" +
        '<span class="project-summary">' + esc(p.summary) + "</span>" +
        '<span class="work-tech">' + p.tech.slice(0, 4).map(esc).join('<span aria-hidden="true"> / </span>') + "</span>" +
        "</span>" +
        '<span class="work-arrow" aria-hidden="true">' + icon("arrow") + "</span>" +
        "</button>";
    }).join("");

    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      $all("[data-filter]", filters).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      $all(".work-item", grid).forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cats").split(" ").indexOf(f) !== -1;
        card.hidden = !show;
      });
    });

    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".work-item");
      if (!card || !modal) return;
      openProject(P.projects[+card.getAttribute("data-index")]);
    });
  }

  function openProject(p) {
    modalBody.innerHTML =
      '<p class="eyebrow">' + esc(categoryLabel(p)) + "</p>" +
      '<h3 id="project-modal-title">' + esc(p.title) + "</h3>" +
      '<p class="muted">' + esc(p.context) + "</p>" +
      cover(p, true) +
      '<div class="modal-cols">' +
      "<div><h4>Challenge</h4><p>" + esc(p.problem) + "</p></div>" +
      "<div><h4>My solution</h4><p>" + esc(p.solution) + "</p></div>" +
      "</div>" +
      "<h4>Highlights</h4>" +
      '<ul class="check-list">' + p.features.map(function (f) { return "<li>" + icon("check", "icon-sm") + "<span>" + esc(f) + "</span></li>"; }).join("") + "</ul>" +
      "<h4>Built with</h4>" +
      '<div class="tags">' + p.tech.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<div class="modal-cta"><a class="btn btn-primary" target="_blank" rel="noopener" href="' +
      esc(whatsapp("Hi Saleem, I saw your " + p.title + " work on your portfolio and would like to talk.")) + '">Talk to me about this</a></div>';
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
    modal.scrollTop = 0;
  }

  if (modal) {
    $("#project-modal-close").addEventListener("click", function () { modal.close(); });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  }

  /* ---------- skills ---------- */
  var skills = $("#skills-list");
  if (skills) {
    skills.innerHTML = P.skills.map(function (g) {
      return '<div class="skill-group"><h4>' + esc(g.group) + '</h4><div class="tags">' +
        g.items.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div></div>";
    }).join("");
  }

  /* ---------- experience + education ---------- */
  var timeline = $("#timeline");
  if (timeline) {
    timeline.innerHTML = P.experience.map(function (x) {
      return '<li class="timeline-item reveal"><span class="period">' + esc(x.period) + "</span>" +
        "<h3>" + esc(x.role) + ' <span class="at">at ' + esc(x.company) + "</span></h3>" +
        '<p class="muted">' + esc(x.location) + "</p>" +
        '<ul class="check-list">' + x.bullets.map(function (b) { return "<li>" + icon("check", "icon-sm") + "<span>" + esc(b) + "</span></li>"; }).join("") + "</ul></li>";
    }).join("");
  }
  var edu = $("#education-list");
  if (edu) {
    edu.innerHTML = P.education.map(function (e) {
      return '<div class="card edu reveal"><span class="period">' + esc(e.period) + "</span><h4>" + esc(e.title) + "</h4>" +
        '<p class="muted">' + esc(e.place) + "</p>" + (e.detail ? '<p class="edu-detail">' + esc(e.detail) + "</p>" : "") + "</div>";
    }).join("");
  }

  /* ---------- principles (About) ---------- */
  var principles = $("#principles");
  if (principles) {
    principles.innerHTML = P.principles.map(function (x) {
      return "<li><strong>" + esc(x.title) + "</strong><span>" + esc(x.text) + "</span></li>";
    }).join("");
  }

  /* ---------- restaurant platform diagram ---------- */
  var map = $("#platform-map");
  if (map && P.platform) {
    var findProject = function (title) {
      for (var i = 0; i < P.projects.length; i++) { if (P.projects[i].title === title) return i; }
      return -1;
    };
    var node = function (n, side) {
      var idx = findProject(n.project);
      return '<button type="button" class="pf-node pf-' + side + ' reveal" data-index="' + idx + '">' +
        '<span class="pf-icon">' + icon(n.icon) + "</span>" +
        '<span class="pf-text"><span class="pf-title">' + esc(n.title) + "</span>" +
        '<span class="pf-tech">' + esc(n.tech) + "</span></span>" +
        '<span class="pf-wire" aria-hidden="true"><span class="pf-pulse"></span></span>' +
        "</button>";
    };
    var hub = P.platform.hub;
    map.innerHTML =
      '<div class="pf-col pf-col-left"><p class="pf-label">Orders come in</p>' + P.platform.left.map(function (n) { return node(n, "left"); }).join("") + "</div>" +
      '<div class="pf-hub reveal"><span class="pf-hub-ring" aria-hidden="true">' + icon("bolt", "pf-hub-icon") + "</span>" +
      '<span class="pf-title">' + esc(hub.title) + "</span>" +
      '<span class="pf-tech">' + esc(hub.tech) + "</span>" +
      '<span class="pf-hub-text">' + esc(hub.text) + "</span></div>" +
      '<div class="pf-col pf-col-right"><p class="pf-label">Screens that act on them</p>' + P.platform.right.map(function (n) { return node(n, "right"); }).join("") + "</div>";
    map.addEventListener("click", function (e) {
      var n = e.target.closest(".pf-node");
      if (!n || !modal) return;
      var idx = +n.getAttribute("data-index");
      if (idx >= 0) openProject(P.projects[idx]);
    });
  }

  /* ---------- footer year ---------- */
  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- theme toggle ---------- */
  var root = document.documentElement;
  var themeBtn = $("#theme-toggle");
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0c1116" : "#f7f8f6");
  }
  setTheme(root.getAttribute("data-theme") || "dark");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
    });
  }

  /* ---------- mobile menu ---------- */
  var menuBtn = $("#menu-toggle");
  var nav = $("#site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menuBtn.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
      }
    });
  }

  /* ---------- active section in the menu ---------- */
  var navLinks = $all('#site-nav a[href^="#"]');
  if ("IntersectionObserver" in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) {
          navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
          byId[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- reveal on scroll ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = $all(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    root.classList.add("can-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }
})();
