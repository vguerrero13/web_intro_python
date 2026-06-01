/* ============================================================
   GROW UP DATA ANALYTICS — NAVIGATION
   navigation.js · Sidebar, hamburger, scroll, active state
   ============================================================ */

(function () {
  'use strict';

  /* ── Selectors ── */
  const sidebar     = document.getElementById('sidebar');
  const overlay     = document.getElementById('sidebarOverlay');
  const hamburger   = document.getElementById('hamburger');
  const closeBtn    = document.getElementById('sidebarClose');
  const header      = document.querySelector('.app-header');
  const sectionToggles = document.querySelectorAll('.nav-section-toggle');

  /* ── Mark active nav item based on current URL ── */
  function markActiveItem() {
    const currentPath = window.location.pathname.replace(/\/$/, '');
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
      const href = item.getAttribute('href');
      if (!href) return;

      // Resolve full path of the link relative to document
      const linkPath = new URL(href, window.location.href).pathname.replace(/\/$/, '');

      if (linkPath === currentPath) {
        item.classList.add('active');
        // Expand parent section — always, even if sessionStorage says collapsed
        const section = item.closest('.nav-section');
        if (section) {
          section.classList.remove('collapsed');
          // Persist expanded state so initSectionToggles respects it
          const key = 'nav-section-' + (section.dataset.module || section.dataset.section || '');
          try { sessionStorage.setItem(key, 'open'); } catch (_) {}
        }
        // Scroll item into view inside sidebar
        requestAnimationFrame(() => {
          item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
      }
    });
  }

  /* ── Collapsible module sections ── */
  function initSectionToggles() {
    sectionToggles.forEach(toggle => {
      const section = toggle.closest('.nav-section');
      if (!section) return;

      // Persist state in sessionStorage
      const key = 'nav-section-' + (section.dataset.module || section.dataset.section || Math.random());
      const saved = sessionStorage.getItem(key);
      if (saved === 'collapsed') section.classList.add('collapsed');

      toggle.addEventListener('click', () => {
        section.classList.toggle('collapsed');
        sessionStorage.setItem(key, section.classList.contains('collapsed') ? 'collapsed' : 'open');
      });
    });
  }

  /* ── Mobile hamburger ── */
  function openSidebar() {
    if (!sidebar || !overlay) return;
    sidebar.classList.add('open');
    overlay.style.display = 'block';
    requestAnimationFrame(() => overlay.classList.add('visible'));
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (!sidebar || !overlay) return;
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    setTimeout(() => { overlay.style.display = 'none'; }, 250);
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', openSidebar);
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeSidebar);
  }
  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });

  /* ── Sticky header shadow on scroll ── */
  function initScrolledHeader() {
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Smooth scroll to anchor links ── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Update URL without triggering scroll again
        history.pushState(null, '', this.getAttribute('href'));
      });
    });
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', () => {
    // Order matters: toggles first (applies sessionStorage state),
    // then markActiveItem re-expands the section containing the active page.
    initSectionToggles();
    markActiveItem();
    initScrolledHeader();
    initSmoothScroll();
  });
})();
