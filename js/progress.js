/* ============================================================
   GROW UP DATA ANALYTICS — READING PROGRESS
   progress.js · Top progress bar tracking scroll depth
   ============================================================ */

(function () {
  'use strict';

  let bar   = null;
  let rafId = null;

  function updateProgress() {
    const scrollTop    = window.scrollY || window.pageYOffset;
    const docHeight    = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const scrollable   = docHeight - windowHeight;

    if (scrollable <= 0) {
      if (bar) bar.style.width = '0%';
      return;
    }

    const progress = Math.min(100, Math.max(0, (scrollTop / scrollable) * 100));
    if (bar) bar.style.width = progress + '%';
    rafId = null;
  }

  function onScroll() {
    if (!rafId) {
      rafId = requestAnimationFrame(updateProgress);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    bar = document.getElementById('readProgress');
    if (!bar) return;
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
  });
})();
