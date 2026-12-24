/* Sage & Oak — 07 圖庫｜sample-photo filter + native lightbox with arrows / swipe */
(() => {
  'use strict';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------------- category filter ---------------- */
  const tabs = $$('.gallery-filter[data-filter]');
  const cards = $$('.shot-card[data-category]');
  const statusEl = $('#gallery-status');
  if (tabs.length && cards.length) {
    const applyFilter = (key) => {
      let shown = 0;
      tabs.forEach((tab) => tab.setAttribute('aria-pressed', tab.dataset.filter === key ? 'true' : 'false'));
      cards.forEach((card) => {
        const show = key === 'all' || card.dataset.category === key;
        card.hidden = !show;
        if (show) shown += 1;
      });
      if (statusEl) {
        const tab = tabs.find((t) => t.dataset.filter === key);
        const label = tab ? (tab.dataset.label || '全部') : '全部';
        statusEl.textContent = key === 'all' ? `顯示全部 ${shown} 張樣片` : `顯示${label}：${shown} 張樣片`;
      }
    };
    tabs.forEach((tab) => tab.addEventListener('click', () => applyFilter(tab.dataset.filter)));
  }

  /* ---------------- gallery dialog ---------------- */
  const dialog = $('#gallery-dialog');
  if (!dialog || !cards.length) return;
  const img = $('#gallery-dialog-img', dialog);
  const stage = $('.gallery-dialog__stage', dialog);
  const titleEl = $('#gallery-dialog-title', dialog);
  const descEl = $('#gallery-dialog-desc', dialog);
  const catEl = $('#gallery-dialog-tag', dialog);
  const counterEl = $('#gallery-dialog-counter', dialog);
  const sizeEl = $('#gallery-dialog-size', dialog);
  const originalEl = $('#gallery-dialog-original', dialog);
  const btnPrev = $('.gallery-dialog__arrow--prev', dialog);
  const btnNext = $('.gallery-dialog__arrow--next', dialog);

  const items = $$('.shot-card[data-category] .shot-card__open[data-gallery-index]').map((btn) => {
    const card = btn.closest('.shot-card');
    const d = btn.dataset;
    return {
      title: $('h3', card).textContent.trim(),
      desc: $('p', card).textContent.trim(),
      cat: $('.shot-card__cat', card).textContent.trim(),
      large: d.large,
      largeW: d.largeW,
      largeH: d.largeH,
      original: d.original,
      originalFormat: d.originalFormat,
      originalW: d.originalW,
      originalH: d.originalH
    };
  });
  if (!items.length) return;
  let current = 0;
  let opener = null;
  const pad = (n) => String(n).padStart(2, '0');

  const render = (index, { focusStage = false } = {}) => {
    current = (index + items.length) % items.length;
    const it = items[current];
    stage.classList.add('is-loading');
    img.onload = () => stage.classList.remove('is-loading');
    img.onerror = () => stage.classList.remove('is-loading');
    img.width = it.largeW;
    img.height = it.largeH;
    img.src = it.large;
    img.alt = `${it.title} — ${it.cat}室內參考樣片`;
    titleEl.textContent = it.title;
    descEl.textContent = it.desc;
    catEl.textContent = it.cat;
    counterEl.textContent = `${pad(current + 1)} / ${pad(items.length)}`;
    sizeEl.textContent = `${it.originalW} × ${it.originalH} px · ${it.originalFormat}`;
    originalEl.href = it.original;
    originalEl.setAttribute('download', it.original.split('/').pop() || 'sample-photo');
    originalEl.textContent = `下載原圖（${it.originalFormat}）`;
    // Warm the neighbouring frames in the background for immediate arrow/swipe turns.
    [current + 1, current - 1].forEach((i) => {
      const next = items[(i + items.length) % items.length];
      const pre = new Image();
      pre.src = next.large;
    });
    if (focusStage) btnNext.focus({ preventScroll: true });
  };
  const openGallery = (index, trigger = null) => {
    opener = trigger;
    render(index);
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  };
  const step = (delta) => render(current + delta);

  $$('[data-gallery-index]').forEach((btn) => {
    btn.addEventListener('click', () => openGallery(Number(btn.dataset.galleryIndex) || 0, btn));
  });
  btnPrev.addEventListener('click', () => step(-1));
  btnNext.addEventListener('click', () => step(1));
  $$('.gallery-dialog__close, [data-gallery-close]', dialog).forEach((btn) => {
    btn.addEventListener('click', (e) => { e.preventDefault(); dialog.close(); });
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });

  // Horizontal swipe on the picture area (arrows / keyboard remain the explicit controls).
  let sx = 0, sy = 0, tracking = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    tracking = true; sx = e.clientX; sy = e.clientY;
  });
  stage.addEventListener('pointerup', (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) >= 46 && Math.abs(dx) > Math.abs(dy) * 1.25) step(dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', () => { tracking = false; });

})();
