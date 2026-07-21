// scripts.js — Crazy Example Product
// Motion level: subtle — IntersectionObserver fade-ins + mobile nav toggle

(function () {
  'use strict';

  // ── FADE-IN ON SCROLL ──────────────────────────────────────────────────────
  // Observes elements with class .fade-in and adds .is-visible when they enter
  // the viewport. Unobserves each element after it becomes visible.

  var fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeElements.length > 0) {
    var fadeObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    fadeElements.forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    // Fallback: show all immediately if IntersectionObserver unsupported
    fadeElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // ── MOBILE NAV HAMBURGER TOGGLE ────────────────────────────────────────────
  var hamburger = document.querySelector('.nav-hamburger');
  var mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    // Close mobile menu when any link inside it is clicked
    var mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && hamburger.classList.contains('is-open')) {
        hamburger.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        hamburger.focus();
      }
    });
  }

  // ── STAGGERED FADE-IN FOR SIBLING CARDS ───────────────────────────────────
  // Adds a small CSS transition-delay to sibling .fade-in cards so they
  // animate in one after another rather than all at once.

  var cardGroups = document.querySelectorAll('.features-grid, .testimonials-band');

  cardGroups.forEach(function (group) {
    var cards = group.querySelectorAll('.fade-in');
    cards.forEach(function (card, index) {
      card.style.transitionDelay = (index * 0.1) + 's';
    });
  });

})();