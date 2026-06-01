/* ============================================================
   GROW UP DATA ANALYTICS — COPY CODE
   copy-code.js · Clipboard copy with success feedback
   ============================================================ */

(function () {
  'use strict';

  const COPY_ICON = `
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
    </svg>`;

  const CHECK_ICON = `
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>`;

  function getCodeText(btn) {
    const block = btn.closest('.code-block');
    if (!block) return '';
    const codeEl = block.querySelector('code');
    return codeEl ? codeEl.innerText : '';
  }

  function setSuccess(btn) {
    btn.classList.add('copied');
    btn.innerHTML = CHECK_ICON + ' Copiado';
  }

  function resetBtn(btn) {
    btn.classList.remove('copied');
    btn.innerHTML = COPY_ICON + ' Copiar';
  }

  async function handleCopy(btn) {
    const text = getCodeText(btn);
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setSuccess(btn);
      setTimeout(() => resetBtn(btn), 2000);
    } catch {
      // Fallback for browsers without clipboard API
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setSuccess(btn);
      setTimeout(() => resetBtn(btn), 2000);
    }
  }

  function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
      // Set initial icon state
      if (!btn.innerHTML.includes('svg')) {
        btn.innerHTML = COPY_ICON + ' Copiar';
      }
      btn.addEventListener('click', () => handleCopy(btn));
    });
  }

  // Global function for inline onclick usage (backward compat)
  window.copyCode = function (btn) {
    handleCopy(btn);
  };

  document.addEventListener('DOMContentLoaded', initCopyButtons);
})();
