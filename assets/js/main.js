/* =========================================================
   Centrum Kosmetologii Tatiana Frieze — main.js
   ========================================================= */
(function () {
  "use strict";

  /* ----- Aktualny rok w stopce ----- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- Sticky header — cień przy scrollu ----- */
  var header = document.getElementById("header");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----- Menu mobilne ----- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  // Tło (backdrop) tworzone dynamicznie
  var backdrop = document.createElement("div");
  backdrop.className = "nav-backdrop";
  document.body.appendChild(backdrop);

  function openNav() {
    nav.classList.add("is-open");
    backdrop.classList.add("is-open");
    navToggle.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Zamknij menu");
    document.body.classList.add("nav-open");
  }
  function closeNav() {
    nav.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Otwórz menu");
    document.body.classList.remove("nav-open");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.contains("is-open") ? closeNav() : openNav();
    });
    backdrop.addEventListener("click", closeNav);
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) closeNav();
    });
  }

  /* ----- Reveal on scroll (IntersectionObserver) ----- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el, i) {
      // delikatny stagger w obrębie tej samej sekcji
      el.style.transitionDelay = (i % 6) * 70 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ----- Aktywny link w nawigacji (scrollspy) ----- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav__link");

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              link.classList.toggle(
                "is-active",
                link.getAttribute("href") === "#" + id
              );
            });
          }
        });
      },
      { threshold: 0.4, rootMargin: "-30% 0px -55% 0px" }
    );
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ----- Godziny otwarcia: dzisiejszy dzień + status otwarte/zamknięte ----- */
  // Harmonogram: 0=niedziela ... 6=sobota. null = zamknięte.
  var schedule = {
    0: null,                 // niedziela
    1: null,                 // poniedziałek
    2: { open: 9, close: 20 }, // wtorek
    3: { open: 9, close: 20 }, // środa
    4: { open: 9, close: 20 }, // czwartek
    5: { open: 9, close: 20 }, // piątek
    6: { open: 9, close: 13 }  // sobota
  };

  var now = new Date();
  var today = now.getDay();
  var hour = now.getHours() + now.getMinutes() / 60;

  // Podświetl dzisiejszy wiersz
  var todayRow = document.querySelector('.hours__list li[data-day="' + today + '"]');
  if (todayRow) todayRow.classList.add("is-today");

  // Status
  var statusEl = document.getElementById("hoursStatus");
  if (statusEl) {
    var t = schedule[today];
    var isOpen = t && hour >= t.open && hour < t.close;

    if (isOpen) {
      statusEl.textContent = "● Otwarte teraz — zapraszamy do " +
        String(t.close).padStart(2, "0") + ":00";
      statusEl.classList.add("is-open");
    } else {
      // znajdź najbliższy dzień otwarcia
      var nextLabel = "";
      var days = ["niedzielę", "poniedziałek", "wtorek", "środę", "czwartek", "piątek", "sobotę"];
      if (t && hour < t.open) {
        nextLabel = "dziś od " + String(t.open).padStart(2, "0") + ":00";
      } else {
        for (var i = 1; i <= 7; i++) {
          var d = (today + i) % 7;
          if (schedule[d]) {
            nextLabel = (i === 1 ? "jutro" : "w " + days[d]) +
              " od " + String(schedule[d].open).padStart(2, "0") + ":00";
            break;
          }
        }
      }
      statusEl.textContent = "● Zamknięte" + (nextLabel ? " — otwieramy " + nextLabel : "");
      statusEl.classList.add("is-closed");
    }
  }
})();
