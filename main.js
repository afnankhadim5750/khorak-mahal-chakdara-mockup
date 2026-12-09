/* Khorak Mahal — vanilla JS: scroll guard, instant mobile menu, nav highlight, reveal, lightbox. */
(function () {
  "use strict";

  /* Scroll guard: always land at the top on a fresh load (no hash), never mid-page. */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!window.location.hash) window.scrollTo(0, 0);

  /* Mobile menu — instant toggle, no transition on the open/close state. */
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (toggle && menu) {
    var setMenu = function (open) {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () { setMenu(menu.hidden); });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
    });
  }

  /* Nav highlight while scrolling. */
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(function (s) { obs.observe(s); });
  }

  /* Subtle reveal on scroll (disabled with reduced motion via CSS). */
  var revealEls = document.querySelectorAll(".story, .menu-board, .fire, .cabins, .journey-text, .gallery, .notes, .faq, .visit, .final-cta");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var robs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); robs.unobserve(entry.target); }
      });
    }, { threshold: 0.06 });
    revealEls.forEach(function (el) { el.classList.add("reveal"); robs.observe(el); });
  }

  /* Lightbox for the photo essay. */
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCap = document.getElementById("lightbox-cap");
  if (lightbox && lbImg) {
    var openLb = function (src, alt) {
      lbImg.src = src; lbImg.alt = alt; lbCap.textContent = alt;
      lightbox.hidden = false; document.body.style.overflow = "hidden";
      lightbox.querySelector("[data-lightbox-close]").focus();
    };
    var closeLb = function () {
      lightbox.hidden = true; document.body.style.overflow = "";
      lbImg.src = "";
    };
    document.querySelectorAll(".gallery-item").forEach(function (btn) {
      btn.addEventListener("click", function () { openLb(btn.getAttribute("data-full"), btn.getAttribute("data-alt")); });
    });
    lightbox.querySelector("[data-lightbox-close]").addEventListener("click", closeLb);
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lightbox.hidden) closeLb();
    });
  }
})();
