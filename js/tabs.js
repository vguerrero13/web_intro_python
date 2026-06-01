/* ============================================================
   GROW UP DATA ANALYTICS — TABS
   tabs.js · Tab switching with sessionStorage persistence
   ============================================================ */

(function () {
  'use strict';

  function initTabs(container) {
    const buttons = container.querySelectorAll('.tab-btn');
    const panels  = container.querySelectorAll('.tab-panel');
    const key     = 'tab-' + (container.dataset.tabGroup || container.closest('[data-page]')?.dataset.page || window.location.pathname);

    function activateTab(id) {
      buttons.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === id));
      panels.forEach(panel => {
        const isActive = panel.dataset.panel === id;
        panel.classList.toggle('active', isActive);
        if (isActive) panel.hidden = false;
        else panel.hidden = true;
      });
      try { sessionStorage.setItem(key, id); } catch (_) {}
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => activateTab(btn.dataset.tab));
    });

    // Restore previous tab or activate first
    const saved = (() => { try { return sessionStorage.getItem(key); } catch (_) { return null; } })();
    const firstBtn = buttons[0];
    const target   = saved && container.querySelector(`[data-tab="${saved}"]`) ? saved : (firstBtn?.dataset.tab);
    if (target) activateTab(target);
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tab-container').forEach(initTabs);
  });
})();
