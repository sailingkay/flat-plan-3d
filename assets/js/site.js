/* Sage & Oak — shared interactions (v2: dialogs, filters, disclosures). No reveal animations. */
(() => {
  'use strict';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------------- Native dialogs / lightbox ---------------- */
  const openDialog = (dialog) => {
    if (!dialog || typeof dialog.showModal !== 'function') return;
    if (dialog.open) return;
    dialog.showModal();
    const scroller = dialog.querySelector('.lightbox__body');
    if (scroller) scroller.scrollTop = 0;
  };
  $$('[data-dialog-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.getAttribute('data-dialog-open');
      const dialog = id ? document.getElementById(id) : null;
      if (dialog) openDialog(dialog);
    });
  });
  $$('dialog.lightbox').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target.closest('[data-dialog-close]')) {
        e.preventDefault();
        dialog.close();
      }
    });
    // Backdrop closing fallback for browsers without closedby support.
    if (dialog.getAttribute('closedby') === 'any' && !('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e)) dialog.close();
        pressedOutside = false;
      });
      dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    }
  });

  /* ---------------- Drawings library: discipline filter ---------------- */
  const filterTabs = $$('.disc-tab[data-filter]');
  const discGroups = $$('.disc-group[data-disc]');
  const cadBase = $('#cad-base');
  if (filterTabs.length && discGroups.length) {
    const statusEl = $('#filter-status');
    const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollToFilterResult = (key) => {
      const target = key === 'cad' ? cadBase : $('#library');
      if (!target) return;
      requestAnimationFrame(() => target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' }));
    };
    const applyFilter = (key, { updateHash = false } = {}) => {
      let shown = 0;
      filterTabs.forEach((tab) => tab.setAttribute('aria-pressed', tab.dataset.filter === key ? 'true' : 'false'));
      discGroups.forEach((group) => {
        const show = key !== 'cad' && (key === 'all' || group.dataset.disc === key);
        group.hidden = !show;
        if (show) shown += Number(group.querySelectorAll('.sheet-card').length) || 1;
      });
      // The original CAD base is a separate package above the register: it is its own filter,
      // appears with 「全部圖則」, and is hidden while a specific engineering discipline is shown.
      if (cadBase) cadBase.hidden = !(key === 'all' || key === 'cad');
      if (statusEl) {
        if (key === 'cad') {
          statusEl.textContent = '顯示原始整理底圖：1 個 DWG → FreeCAD 原始檔組合（PDF／DXF／FCStd）';
        } else {
          const label = key === 'all' ? '全部' : (filterTabs.find((t) => t.dataset.filter === key)?.textContent || '').replace(/\s+/g, ' ').trim();
          statusEl.textContent = `顯示${label}：${shown} 張圖則`;
        }
      }
      if (updateHash) {
        const url = new URL(window.location.href);
        if (key === 'all') url.hash = ''; else url.hash = `disc-${key}`;
        history.replaceState(null, '', url);
      }
    };
    filterTabs.forEach((tab) => tab.addEventListener('click', () => {
      const key = tab.dataset.filter;
      applyFilter(key, { updateHash: true });
      // The CAD package sits above this menu; bring it into view when it is selected.
      if (key === 'cad') scrollToFilterResult(key);
    }));
    const fromHash = () => {
      const m = (location.hash || '').match(/^#disc-(cad|[enwav])$/i);
      const key = m ? m[1].toLowerCase() : 'all';
      applyFilter(key);
      if (m) scrollToFilterResult(key);
    };
    window.addEventListener('hashchange', fromHash);
    if (/^#disc-(cad|[enwav])$/i.test(location.hash || '')) fromHash();
  }

  const drawingDialog = $('#drawing-dialog');
  if (drawingDialog) {
    const dImg = $('#drawing-dialog-img', drawingDialog);
    const dTitle = $('#drawing-dialog-title', drawingDialog);
    const dSub = $('#drawing-dialog-sub', drawingDialog);
    const dPdf = $('#drawing-dialog-pdf', drawingDialog);
    $$('[data-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const { src = '', title = '圖則預覽', sub = 'A3 · 向量 PDF', pdf = '' } = btn.dataset;
        dImg.src = src;
        dImg.alt = `${title} 預覽`;
        dTitle.textContent = title;
        dSub.textContent = sub;
        if (pdf) dPdf.href = pdf;
        openDialog(drawingDialog);
      });
    });
  }

  /* ---------------- 05 原圖則: original artefact lightbox ---------------- */
  const origDialog = $('#orig-dialog');
  if (origDialog) {
    const oImg = $('#orig-dialog-img', origDialog);
    const oTitle = $('#orig-dialog-title', origDialog);
    const oSub = $('#orig-dialog-sub', origDialog);
    const oDl = $('#orig-dialog-download', origDialog);
    const oOpen = $('#orig-dialog-open', origDialog);
    $$('[data-orig-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = btn.dataset;
        const original = d.full || '';
        oImg.src = d.lg || original;
        oImg.alt = (d.title || '原件') + ' — 原始參考圖（保留原有水印及註解）';
        oTitle.textContent = d.title || '原件預覽';
        oSub.textContent = d.sub || '';
        if (original) {
          oDl.href = original;
          oDl.setAttribute('download', d.file || '');
          oDl.hidden = false;
          oOpen.href = original;
          oOpen.hidden = false;
        } else {
          oDl.hidden = true; oOpen.hidden = true;
        }
        openDialog(origDialog);
      });
    });
  }

  /* ---------------- Deep links into disclosures (06 release ledger, notes) ---------------- */
  const openHashDisclosures = ({ scroll = true } = {}) => {
    let hash = '';
    try { hash = decodeURIComponent((location.hash || '').slice(1)); } catch (_) { return; }
    if (!hash) return;
    let el = document.getElementById(hash);
    if (!el) return;
    let opened = false;
    let parent = el;
    while (parent && parent !== document.body) {
      if (parent.tagName === 'DETAILS') { parent.open = true; opened = true; }
      parent = parent.parentElement;
    }
    if (opened && scroll) {
      requestAnimationFrame(() => el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
    }
  };
  window.addEventListener('hashchange', () => openHashDisclosures());
  openHashDisclosures();

  const yearEls = $$('[data-year]');
  yearEls.forEach((el) => { if (!el.textContent.trim()) el.textContent = String(new Date().getFullYear()); });
})();
