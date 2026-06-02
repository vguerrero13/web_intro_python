/* ============================================================
   GROW UP DATA ANALYTICS — FONT SIZE TOGGLE
   fontsize.js · Cicla entre 3 tamaños de texto con persistencia
   ============================================================ */

(function () {
  'use strict';

  var STORAGE_KEY = 'gu-font';
  var SIZES       = ['normal', 'large', 'xlarge'];
  var LABELS      = { normal: 'A', large: 'A+', xlarge: 'A++' };
  var TITLES      = {
    normal:  'Texto grande',
    large:   'Texto extra grande',
    xlarge:  'Volver al tamaño normal'
  };

  function current() {
    return document.documentElement.getAttribute('data-font-size') || 'normal';
  }

  function apply(size) {
    document.documentElement.setAttribute('data-font-size', size);
    try { localStorage.setItem(STORAGE_KEY, size); } catch (_) {}
    updateBtn(size);
  }

  function cycle() {
    var idx  = SIZES.indexOf(current());
    var next = SIZES[(idx + 1) % SIZES.length];
    apply(next);
  }

  function updateBtn(size) {
    var btn = document.getElementById('fontToggle');
    if (!btn) return;
    btn.textContent = LABELS[size] || 'A';
    btn.title       = TITLES[size] || 'Cambiar tamaño de texto';
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('data-size', size);
  }

  /* Aplica el tamaño guardado antes de que el DOM esté listo
     (el atributo ya se pone en <head> via inline script para evitar salto visual) */
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('fontToggle');
    if (btn) btn.addEventListener('click', cycle);
    updateBtn(current());
  });

  window.GU_cycleFontSize = cycle;
})();
