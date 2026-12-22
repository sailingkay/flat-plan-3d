/* Sage & Oak — shared interactions (navigation, reveal, dialogs, plan index) */
(() => {
  'use strict';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- Responsive navigation (one semantic tree) ---------------- */
  const header = $('[data-site-header]');
  if (header) {
    const inner = $('.site-header__inner', header);
    const nav = $('.site-nav', header);
    const menu = $('#site-menu', header);
    const btn = $('.menu-button', header);

    const syncNav = () => {
      if (!menu || !inner || !nav || !btn) return;
      const wasOpen = menu.matches(':popover-open');
      header.classList.add('is-measuring');
      if (wasOpen) menu.hidePopover();
      header.classList.remove('is-wide');
      menu.removeAttribute('popover');
      // The menu is now in normal flow; if the row overflows it does not fit inline.
      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      if (fits) {
        header.classList.add('is-wide');
      } else {
        menu.setAttribute('popover', 'auto');
        if (wasOpen) { try { menu.showPopover(); } catch (_) {} }
      }
      btn.setAttribute('aria-expanded', menu.matches(':popover-open') ? 'true' : 'false');
      requestAnimationFrame(() => requestAnimationFrame(() => header.classList.remove('is-measuring')));
    };

    menu.addEventListener('toggle', () => {
      const open = menu.matches(':popover-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Navigating inside the popover: close it so the browser restores focus predictably
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a') && menu.matches(':popover-open')) {
        try { menu.hidePopover(); } catch (_) {}
      }
    });
    let resizeRaf = 0;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(syncNav);
    }, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncNav).catch(() => {});
    syncNav();
    window.addEventListener('load', syncNav, { once: true });
    header.__syncNav = syncNav;
  }

  /* ---------------- Scroll reveals ---------------- */
  const revealEls = $$('[data-reveal]');
  if (revealEls.length) {
    if (!('IntersectionObserver' in window) || reducedMotion.matches) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
      revealEls.forEach((el) => io.observe(el));
      // Scroll fallback: with fast scrolling or a janky frame, IO can jump past a tall
      // element; a cheap rect check on scroll guarantees nothing stays hidden.
      const catchUp = () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        revealEls.forEach((el) => {
          if (el.classList.contains('is-in')) return;
          const r = el.getBoundingClientRect();
          // Anything at or above the fold (including sections already scrolled past)
          // is revealed — content must never stay hidden when scrolling back up.
          if (r.top < vh * 0.95) { el.classList.add('is-in'); io.unobserve(el); }
        });
      };
      // Run synchronously on scroll (24 cheap rect reads) so instant jumps, restored
      // scroll positions or slow frames can never skip an element.
      window.addEventListener('scroll', catchUp, { passive: true });
      window.addEventListener('resize', catchUp, { passive: true });
      window.addEventListener('load', catchUp, { once: true });
      setTimeout(catchUp, 120);
    }
  }

  /* ---------------- Native dialogs (lightbox) ---------------- */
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
    // Backdrop click: for native `closedby="any"` the browser handles this.
    // For browsers without closedby, a press + release on the backdrop closes.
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
      // A plain click on the <dialog> itself (padding area around content) is also a backdrop tap
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });
    }
  });

  /* ---------------- Plan index: highlight the matching room ---------------- */
  const planRooms = $$('.plan-room[data-room]');
  const roomLinks = $$('.room-link[data-room]');
  if (planRooms.length && roomLinks.length) {
    let pinned = null;
    const paint = () => {
      [...planRooms, ...roomLinks].forEach((el) => {
        const active = el.dataset.room === pinned;
        el.classList.toggle('is-active', active);
        if (el.classList.contains('room-link')) el.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    };
    const setPreview = (room) => {
      [...planRooms, ...roomLinks].forEach((el) => el.classList.toggle('is-active', el.dataset.room === room || el.dataset.room === pinned));
    };
    const toggle = (room) => { pinned = pinned === room ? null : room; paint(); };
    planRooms.forEach((el) => {
      el.addEventListener('pointerenter', () => setPreview(el.dataset.room));
      el.addEventListener('pointerleave', () => paint());
      el.addEventListener('focus', () => setPreview(el.dataset.room));
      el.addEventListener('blur', () => paint());
      el.addEventListener('click', () => toggle(el.dataset.room));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(el.dataset.room); }
      });
    });
    roomLinks.forEach((el) => {
      el.addEventListener('pointerenter', () => setPreview(el.dataset.room));
      el.addEventListener('pointerleave', () => paint());
      el.addEventListener('focus', () => setPreview(el.dataset.room));
      el.addEventListener('blur', () => paint());
      el.addEventListener('click', () => toggle(el.dataset.room));
    });
  }

  /* ---------------- Drawings library: discipline filter + preview dialog ---------------- */
  const filterTabs = $$('.disc-tab[data-filter]');
  const discGroups = $$('.disc-group[data-disc]');
  if (filterTabs.length && discGroups.length) {
    const statusEl = $('#filter-status');
    const applyFilter = (key, { updateHash = false } = {}) => {
      let shown = 0;
      filterTabs.forEach((tab) => tab.setAttribute('aria-pressed', tab.dataset.filter === key ? 'true' : 'false'));
      discGroups.forEach((group) => {
        const show = key === 'all' || group.dataset.disc === key;
        group.hidden = !show;
        if (show) shown += Number(group.querySelectorAll('.sheet-card').length) || 1;
      });
      if (statusEl) {
        const label = key === 'all' ? '全部' : (filterTabs.find((t) => t.dataset.filter === key)?.textContent || '').replace(/\s+/g, ' ').trim();
        statusEl.textContent = `顯示${label}：${shown} 張圖則`;
      }
      if (updateHash) {
        const url = new URL(window.location.href);
        if (key === 'all') url.hash = ''; else url.hash = `disc-${key}`;
        history.replaceState(null, '', url);
      }
    };
    filterTabs.forEach((tab) => tab.addEventListener('click', () => applyFilter(tab.dataset.filter, { updateHash: true })));
    const fromHash = () => {
      const m = (location.hash || '').match(/^#disc-([enwav])$/i);
      applyFilter(m ? m[1].toLowerCase() : 'all');
      if (m) $('#library')?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    };
    window.addEventListener('hashchange', fromHash);
    if (/^#disc-[enwav]$/i.test(location.hash || '')) fromHash();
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

  /* ---------------- Tiny status helper for inline readers (optional) ---------------- */
  const yearEls = $$('[data-year]');
  yearEls.forEach((el) => { if (!el.textContent.trim()) el.textContent = String(new Date().getFullYear()); });
})();
