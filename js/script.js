(function () {
  "use strict";

  /* Sticky header background on scroll */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };
  document.addEventListener("DOMContentLoaded", onScroll);
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* Calendly popup wiring for every in-page booking CTA.
     Falls back to a plain link (already set as href) if the Calendly
     script hasn't loaded yet, so the button always does something useful. */
  var CALENDLY_URL = "https://calendly.com/edoublep/30min";

  function openCalendly(event) {
    if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
      event.preventDefault();
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    }
    /* else: let the default link behaviour open Calendly in a new tab */
  }

  document.querySelectorAll(".js-calendly").forEach(function (btn) {
    btn.addEventListener("click", openCalendly);
  });
})();
