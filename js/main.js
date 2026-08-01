/**
 * Sudhir Teja Portfolio — Main JavaScript
 * Calm motion, mobile navigation, scroll reveals, accessibility.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -----------------------------------------------------------------------
     Mobile navigation toggle
     ----------------------------------------------------------------------- */
  const navToggle = document.querySelector('.nav__toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
      mobileMenu.hidden = isOpen;
    });

    /* Close menu when a link is clicked */
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
        mobileMenu.hidden = true;
      });
    });

    /* Close menu on Escape key */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
        mobileMenu.hidden = true;
        navToggle.focus();
      }
    });
  }

  /* -----------------------------------------------------------------------
     Smooth scroll offset for fixed header
     ----------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerOffset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });

      /* Move focus for keyboard users */
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* -----------------------------------------------------------------------
     Calm scroll-reveal — respects reduced motion
     ----------------------------------------------------------------------- */
  if (!prefersReducedMotion) {
    const revealElements = document.querySelectorAll(
      '.section, .case-study, .hero__content, .hero__portrait'
    );

    revealElements.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* -----------------------------------------------------------------------
     Header background on scroll — subtle depth
     ----------------------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.nav');

  if (header && nav && !prefersReducedMotion) {
    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY > 60) {
          nav.style.boxShadow = '0 8px 32px rgba(42, 40, 38, 0.1)';
        } else {
          nav.style.boxShadow = '';
        }
      },
      { passive: true }
    );
  }
})();
