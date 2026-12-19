/**
 * Shared Navigation & Footer Script
 * Handles dynamic footer year and responsive mobile navigation toggle.
 */

'use strict';

(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('primary-nav');
  const backdrop = document.getElementById('nav-backdrop');

  if (!toggle || !navLinks) return;

  const openMenu = () => {
    toggle.classList.add('is-active');
    toggle.setAttribute('aria-expanded', 'true');
    navLinks.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-active');
    document.body.classList.add('nav-open');
  };

  const closeMenu = () => {
    toggle.classList.remove('is-active');
    toggle.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-active');
    document.body.classList.remove('nav-open');
  };

  toggle.addEventListener('click', () => {
    if (toggle.classList.contains('is-active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.classList.contains('is-active')) {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && toggle.classList.contains('is-active')) {
      closeMenu();
    }
  });
})();
