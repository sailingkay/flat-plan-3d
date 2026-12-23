/* Sage & Oak — 03 VR gate.
   Brief cover first: nothing heavy (three.js / GLB) is requested until the visitor presses
   "開始第一身導覽". This classic script only reveals the stage, moves focus and imports
   the existing module engine (assets/js/vr.js). No dependencies, no external requests. */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const root = document.documentElement;
  const body = document.body;
  const cover = $('#vr-cover');
  const stage = $('#vr-stage');
  const startBtn = $('#vr-start-btn');
  const loadingEl = $('#vr-loading');
  const errorEl = $('#vr-error');
  const errorText = $('#vr-error-text');
  const retryBtn = $('#vr-retry-btn');
  const helpDialog = $('#vr-help');
  const coverHelpBtn = $('#vr-cover-help');

  if (!cover || !stage || !startBtn) return;

  const scriptEl = document.currentScript;
  const scriptBase = scriptEl && scriptEl.src ? scriptEl.src : window.location.href;
  const engineUrl = new URL('../vr.js', scriptBase);

  const isTouch = window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
  if (isTouch) root.classList.add('vr-touch');

  /* cover | loading | ready | error — kept in sync with the stage state for debugging/tests */
  let phase = 'cover';
  let entryFailed = false;
  let importAttempt = 0;

  function focusEl(el) {
    if (!el) return;
    try { el.focus({ preventScroll: true }); } catch (_) { /* older focus signature */ }
  }

  function setLoadingUi() {
    if (errorEl) errorEl.hidden = true;
    if (loadingEl) {
      loadingEl.classList.remove('is-done');
      if (!loadingEl.hasAttribute('tabindex')) loadingEl.setAttribute('tabindex', '-1');
    }
    const pct = $('#vr-load-pct');
    const bar = $('#vr-load-bar');
    if (pct) pct.textContent = '0';
    if (bar) bar.style.width = '0%';
    stage.dataset.state = 'loading';
    stage.setAttribute('aria-busy', 'true');
  }

  function enterLive() {
    cover.hidden = true;
    stage.hidden = false;
    body.classList.add('vr-live');
    root.classList.add('vr-live-html');
    try { window.scrollTo(0, 0); } catch (_) { /* ignore */ }
    setLoadingUi();
    focusEl(loadingEl);
  }

  function showEntryError(message) {
    phase = 'error';
    entryFailed = true;
    stage.dataset.state = 'error';
    stage.setAttribute('aria-busy', 'false');
    if (loadingEl) loadingEl.classList.add('is-done');
    if (errorEl) {
      errorEl.hidden = false;
      if (errorText && message) errorText.textContent = message;
    }
    focusEl(retryBtn);
  }

  async function start({ retry = false } = {}) {
    if (phase === 'loading' || phase === 'ready') return;

    if (phase === 'error' && entryFailed) {
      /* Module import itself failed earlier: retry in place with a fresh URL. */
      entryFailed = false;
      setLoadingUi();
      focusEl(loadingEl);
    } else if (phase === 'cover') {
      enterLive();
    } else {
      return;
    }

    phase = 'loading';
    importAttempt += 1;

    /* Optional cache-buster only for retries, so a failed module fetch is not reused. */
    if (retry || importAttempt > 1) {
      engineUrl.searchParams.set('retry', String(importAttempt));
    }

    try {
      await import(engineUrl.href);
      if (!window.__vr) {
        showEntryError('第一身導覽引擎未能啟動。請重新載入頁面再試；若你以 file:// 開啟，請改用本機 HTTP 伺服器或線上網址。');
        return;
      }
      phase = window.__vr.ready ? 'ready' : 'loading';
    } catch (err) {
      console.error('VR engine failed to load', err);
      showEntryError('未能載入第一身導覽引擎（three.js 模組）。請檢查網絡連線後重試；若你以 file:// 開啟，請改用本機 HTTP 伺服器或線上網址。');
    }
  }

  startBtn.addEventListener('click', () => { start(); });

  /* Retry: once the engine module is present it owns #vr-retry-btn (in-place GLB retry);
     this handler only covers a failed module import. */
  if (retryBtn) {
    retryBtn.addEventListener('click', (e) => {
      if (!entryFailed) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      start({ retry: true });
    });
  }

  /* Help is reachable from the cover too (one shared native dialog). The in-scene
     button is wired by vr.js once the engine boots. */
  function openCoverHelp() {
    if (!helpDialog || helpDialog.open) return;
    try { helpDialog.showModal(); } catch (_) { /* ignore */ }
  }
  if (coverHelpBtn) coverHelpBtn.addEventListener('click', openCoverHelp);
  if (helpDialog) {
    /* Backdrop-click fallback before vr.js is loaded (the engine wires its own too). */
    helpDialog.addEventListener('click', (e) => { if (e.target === helpDialog) helpDialog.close(); });
    helpDialog.addEventListener('close', () => {
      if (phase === 'cover' || body.classList.contains('vr-live')) {
        if (phase === 'cover' && coverHelpBtn) focusEl(coverHelpBtn);
      }
    });
  }

  window.__vrEntry = {
    start: (opts) => start(opts),
    get phase() { return phase; },
    get entryFailed() { return entryFailed; },
    get isTouch() { return isTouch; },
    openHelp: openCoverHelp,
  };
})();
