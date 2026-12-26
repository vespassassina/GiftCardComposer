'use strict';

/**
 * Browser UI Controller for GiftCardComposer.
 * Manages sidebar tabs, 4 fold styles, 8 themes, paper color simulation,
 * Duplex printing + X/Y alignment calibration, manual 1-page print helpers,
 * and interactive 3D fold animations.
 */
(function () {
  const {
    PAPER_PRESETS,
    FOLD_STYLES,
    DEFAULT_CARD_STATE,
    createCardState,
    assessPaperContrast,
    getSheetGeometry,
    listFoldStyles,
  } = window.GiftCardModel;
  const { listThemes, getThemeById } = window.GiftCardThemes;
  const { PRESET_CATEGORIES, listPresets, applyPresetToState } = window.GiftCardPresets;
  const { renderPrintPagesHtml, renderInteractivePanelsHtml } = window.GiftCardRenderer;

  const STORAGE_KEY = 'gift_card_composer_v2';

  let state = loadSavedState();
  let activeTab = 'fold3d'; // 'fold3d' | 'sheet'
  let activeSheetPage = 1; // 1 | 2 (for screen preview in duplex mode)
  let foldOpenPercent = 0; // 0 = closed, 100 = unfolded flat
  let activePresetCategory = 'all';
  let selectedPresetId = 'roblox-robux';

  const els = {
    sidebarTabs: document.querySelectorAll('.sidebar-tab'),
    sidebarPanes: document.querySelectorAll('.sidebar-pane'),
    presetCategories: document.getElementById('presetCategories'),
    presetGrid: document.getElementById('presetGrid'),
    chkPreserveCode: document.getElementById('chkPreserveCode'),
    foldGrid: document.getElementById('foldGrid'),
    themeGrid: document.getElementById('themeGrid'),
    chkApplyThemeDefaults: document.getElementById('chkApplyThemeDefaults'),
    paperSwatches: document.getElementById('paperSwatches'),
    inputPaperColor: document.getElementById('inputPaperColor'),
    paperColorHex: document.getElementById('paperColorHex'),
    contrastWarning: document.getElementById('contrastWarning'),
    selectPrintMode: document.getElementById('selectPrintMode'),
    selectPaperSize: document.getElementById('selectPaperSize'),
    chkShowGuides: document.getElementById('chkShowGuides'),
    chkDuplexMode: document.getElementById('chkDuplexMode'),
    duplexControls: document.getElementById('duplexControls'),
    selectDuplexFlip: document.getElementById('selectDuplexFlip'),
    rangeOffsetX: document.getElementById('rangeOffsetX'),
    rangeOffsetY: document.getElementById('rangeOffsetY'),
    offsetXLabel: document.getElementById('offsetXLabel'),
    offsetYLabel: document.getElementById('offsetYLabel'),
    btnPrintPage1: document.getElementById('btnPrintPage1'),
    btnPrintPage2: document.getElementById('btnPrintPage2'),
    inputRecipient: document.getElementById('inputRecipient'),
    inputSender: document.getElementById('inputSender'),
    inputHeadline: document.getElementById('inputHeadline'),
    inputSubheadline: document.getElementById('inputSubheadline'),
    inputGreeting: document.getElementById('inputGreeting'),
    inputCode: document.getElementById('inputCode'),
    chkAutoGroup: document.getElementById('chkAutoGroup'),
    chkScratchBox: document.getElementById('chkScratchBox'),
    inputBadge: document.getElementById('inputBadge'),
    inputRedeemHint: document.getElementById('inputRedeemHint'),
    btnReset: document.getElementById('btnReset'),
    btnPrint: document.getElementById('btnPrint'),
    tabFold3d: document.getElementById('tabFold3d'),
    tabPrintSheet: document.getElementById('tabPrintSheet'),
    inkQuickSwitch: document.getElementById('inkQuickSwitch'),
    foldControls: document.getElementById('foldControls'),
    sheetPageSwitcher: document.getElementById('sheetPageSwitcher'),
    btnShowSheet1: document.getElementById('btnShowSheet1'),
    btnShowSheet2: document.getElementById('btnShowSheet2'),
    btnToggleFold: document.getElementById('btnToggleFold'),
    foldSlider: document.getElementById('foldSlider'),
    fold3dStage: document.getElementById('fold3dStage'),
    fold3dMount: document.getElementById('fold3dMount'),
    printStage: document.getElementById('printStage'),
    sheetScaleWrap: document.getElementById('sheetScaleWrap'),
    sheetMount: document.getElementById('sheetMount'),
    foldStepsBar: document.getElementById('foldStepsBar'),
    dynamicPageStyle: document.getElementById('dynamicPageStyle'),
  };

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createCardState();
      return createCardState(JSON.parse(raw));
    } catch (_err) {
      return createCardState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore private-mode storage restrictions.
    }
  }

  function renderPresetCategories() {
    els.presetCategories.innerHTML = PRESET_CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          class="preset-cat-pill ${cat.id === activePresetCategory ? 'active' : ''}"
          data-cat-id="${cat.id}"
          role="tab"
          aria-selected="${cat.id === activePresetCategory}"
        >${cat.label}</button>`
    ).join('');
  }

  function renderPresetGrid() {
    const items = listPresets(activePresetCategory);
    els.presetGrid.innerHTML = items
      .map(
        (p) => `
        <button
          type="button"
          class="preset-card-btn ${p.id === selectedPresetId ? 'is-selected' : ''}"
          data-preset-id="${p.id}"
        >
          <div class="preset-card-head">
            <span class="preset-swatch-dot" style="background-color:${p.patch.paperColor};"></span>
            <strong>${p.name}</strong>
          </div>
          <span class="preset-tag">${p.tag}</span>
          <span class="preset-sub">${p.patch.headline}</span>
        </button>`
      )
      .join('');
  }

  function renderFoldPicker() {
    els.foldGrid.innerHTML = listFoldStyles()
      .map(
        (f) => `
        <button
          type="button"
          class="fold-card-btn ${f.id === state.foldStyle ? 'is-selected' : ''}"
          data-fold-id="${f.id}"
          role="radio"
          aria-checked="${f.id === state.foldStyle}"
        >
          <div class="fold-card-top">
            <strong>${f.name}</strong>
            <span class="fold-mini-badge">${f.badge}</span>
          </div>
          <span class="fold-desc">${f.summary}</span>
        </button>`
      )
      .join('');
  }

  function renderThemePicker() {
    els.themeGrid.innerHTML = listThemes()
      .map(
        (t) => `
        <button
          type="button"
          class="theme-card-btn ${t.id === state.themeId ? 'is-selected' : ''}"
          data-theme-id="${t.id}"
          role="radio"
          aria-checked="${t.id === state.themeId}"
        >
          <strong>${t.name}</strong>
          <span>${t.tagline}</span>
        </button>`
      )
      .join('');
  }

  function renderPaperSwatches() {
    els.paperSwatches.innerHTML = PAPER_PRESETS.map(
      (p) => `
        <button
          type="button"
          class="swatch-btn ${p.hex.toLowerCase() === state.paperColor.toLowerCase() ? 'is-selected' : ''}"
          data-hex="${p.hex}"
          title="${p.name} (${p.hex})"
          aria-label="${p.name}"
          style="background-color:${p.hex};"
        ></button>`
    ).join('');
  }

  function syncInputsFromState() {
    els.inputPaperColor.value = state.paperColor;
    els.paperColorHex.textContent = state.paperColor.toLowerCase();
    els.selectPrintMode.value = state.printMode;
    syncInkQuickSwitch();
    els.selectPaperSize.value = state.paperSize;
    els.chkShowGuides.checked = state.showGuides;
    els.chkDuplexMode.checked = state.duplexMode;
    els.duplexControls.hidden = !state.duplexMode;
    els.selectDuplexFlip.value = state.duplexFlip;
    els.rangeOffsetX.value = String(state.duplexOffsetXMm);
    els.rangeOffsetY.value = String(state.duplexOffsetYMm);
    els.offsetXLabel.textContent = `${state.duplexOffsetXMm} mm`;
    els.offsetYLabel.textContent = `${state.duplexOffsetYMm} mm`;
    els.inputRecipient.value = state.recipient;
    els.inputSender.value = state.sender;
    els.inputHeadline.value = state.headline;
    els.inputSubheadline.value = state.subheadline;
    els.inputGreeting.value = state.greeting;
    els.inputCode.value = state.code;
    els.chkAutoGroup.checked = state.autoGroupCode;
    els.chkScratchBox.checked = state.scratchStickerBox;
    els.inputBadge.value = state.badgeText;
    els.inputRedeemHint.value = state.redeemHint;
  }

  /**
   * Updates 3D fold transforms for the active fold style based on foldOpenPercent [0..100].
   *
   * Pseudocode:
   * 1. If diamond-origami: phase the 4 triangular flaps sequentially (Top 0-25%, Bottom 25-50%,
   *    Right 50-75%, Left 75-100%) with distinct Z offsets so they stack cleanly without Z-fighting.
   * 2. If gate-fold: swing left door (+176 -> 0 deg) and right door (-176 -> 0 deg) around center stage.
   * 3. If tri-fold (C-fold): phase Left cover (0-50%) and Right inner panel (50-100%) with Z offsets
   *    so the two panels never intersect or Z-fight!
   * 4. If z-fold: mountain-fold left wing (-176 deg), valley-fold right wing (-176 deg), and rotate rig 180->0 deg.
   */
  function applyFold3dTransform() {
    const t = foldOpenPercent / 100;
    const closed = 1 - t;

    if (state.foldStyle === 'diamond-origami') {
      const rig = document.getElementById('origami3dRig');
      const f1 = document.getElementById('origamiFlap1'); // Left (opens 75-100%)
      const f2 = document.getElementById('origamiFlap2'); // Right (opens 50-75%)
      const f3 = document.getElementById('origamiFlap3'); // Bottom (opens 25-50%)
      const f4 = document.getElementById('origamiFlap4'); // Top Cover (opens 0-25%)
      if (rig && f1 && f2 && f3 && f4) {
        const phase = (start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
        const open4 = phase(0.0, 0.28);
        const open3 = phase(0.24, 0.52);
        const open2 = phase(0.48, 0.76);
        const open1 = phase(0.72, 1.0);

        const a1 = (1 - open1) * 176; // Left folds inward (+Y)
        const a2 = (1 - open2) * -176; // Right folds inward (-Y)
        const a3 = (1 - open3) * 176; // Bottom folds upward (+X)
        const a4 = (1 - open4) * -176; // Top Cover folds downward (-X)

        const tiltX = 12 - t * 6;
        rig.style.transform = `rotateX(${tiltX.toFixed(1)}deg)`;
        f1.style.transform = `translateZ(1px) rotateY(${a1.toFixed(1)}deg)`;
        f2.style.transform = `translateZ(2px) rotateY(${a2.toFixed(1)}deg)`;
        f3.style.transform = `translateZ(3px) rotateX(${a3.toFixed(1)}deg)`;
        f4.style.transform = `translateZ(4px) rotateX(${a4.toFixed(1)}deg)`;
      }
      els.btnToggleFold.textContent = foldOpenPercent < 50 ? 'Unfold Origami' : 'Fold Closed';
      return;
    }

    const rig = document.getElementById('fold3dRig');
    const leftWing = document.getElementById('fold3dLeft');
    const rightWing = document.getElementById('fold3dRight');
    if (!rig || !leftWing || !rightWing) return;

    const subtleTiltX = Math.sin(t * Math.PI) * 8;

    if (state.foldStyle === 'gate-fold') {
      const doorAngle = closed * 176;
      rig.style.transform = `rotateX(${subtleTiltX.toFixed(1)}deg)`;
      leftWing.style.transform = `translateZ(2px) rotateY(${doorAngle.toFixed(1)}deg)`;
      rightWing.style.transform = `translateZ(2px) rotateY(${(-doorAngle).toFixed(1)}deg)`;
    } else if (state.foldStyle === 'tri-fold') {
      // Phased C-Fold: Left cover opens first (0 -> 55%), Right code flap opens second (45 -> 100%)
      // At closed (0%), both lie parallel at 180deg with strict Z-layering (Left 6px > Right 2px > Center 0px)
      const leftOpen = Math.max(0, Math.min(1, t / 0.55));
      const rightOpen = Math.max(0, Math.min(1, (t - 0.45) / 0.55));
      const leftAngle = (1 - leftOpen) * 180;
      const rightAngle = (1 - rightOpen) * -180;
      const leftZ = (1 - leftOpen) * 6;
      const rightZ = (1 - rightOpen) * 2;
      rig.style.transform = `rotateX(${subtleTiltX.toFixed(1)}deg)`;
      leftWing.style.transform = `translateZ(${leftZ.toFixed(1)}px) rotateY(${leftAngle.toFixed(1)}deg)`;
      rightWing.style.transform = `translateZ(${rightZ.toFixed(1)}px) rotateY(${rightAngle.toFixed(1)}deg)`;
    } else {
      // z-fold
      const wingAngle = closed * 176;
      const rigRotateY = closed * 180;
      rig.style.transform = `rotateX(${subtleTiltX.toFixed(1)}deg) rotateY(${rigRotateY.toFixed(1)}deg)`;
      leftWing.style.transform = `rotateY(${(-wingAngle).toFixed(1)}deg)`;
      rightWing.style.transform = `rotateY(${(-wingAngle).toFixed(1)}deg)`;
    }

    els.btnToggleFold.textContent = foldOpenPercent < 50 ? 'Unfold Card' : 'Fold Closed';
  }

  function animateFoldTo(targetPercent) {
    const start = foldOpenPercent;
    const delta = targetPercent - start;
    const durationMs = 550;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      foldOpenPercent = Math.round(start + delta * eased);
      els.foldSlider.value = String(foldOpenPercent);
      applyFold3dTransform();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function updateSheetPageVisibility() {
    const sheets = els.sheetMount.querySelectorAll('.print-sheet');
    const showSwitcher = activeTab === 'sheet' && state.duplexMode && sheets.length > 1;
    els.sheetPageSwitcher.classList.toggle('is-hidden-screen', !showSwitcher);

    if (!state.duplexMode) {
      activeSheetPage = 1;
    }

    sheets.forEach((sheet) => {
      const pageNum = Number(sheet.dataset.pageNumber);
      sheet.classList.toggle('is-hidden-sheet-screen', pageNum !== activeSheetPage);
    });

    els.btnShowSheet1.classList.toggle('active', activeSheetPage === 1);
    els.btnShowSheet2.classList.toggle('active', activeSheetPage === 2);
  }

  function fitSheetPreviewToStage() {
    if (activeTab !== 'sheet') return;
    const sheetEl = els.sheetMount.querySelector(`.print-sheet[data-page-number="${activeSheetPage}"]`);
    if (!sheetEl) return;

    const availW = els.printStage.clientWidth - 24;
    const availH = els.printStage.clientHeight - 24;
    const sheetW = sheetEl.offsetWidth || 1122;
    const sheetH = sheetEl.offsetHeight || 794;
    const scale = Math.min(1, availW / sheetW, availH / sheetH);

    els.sheetScaleWrap.style.transform = `scale(${scale.toFixed(3)})`;
    els.sheetScaleWrap.style.height = `${Math.round(sheetH * scale)}px`;
  }

  function renderFoldStepsBar() {
    const fold = FOLD_STYLES[state.foldStyle] || FOLD_STYLES['z-fold'];
    const stepsHtml = fold.steps
      .map((step, i) => `<span><strong>Step ${i + 1}:</strong> ${step}</span>`)
      .join('');
    els.foldStepsBar.innerHTML = stepsHtml;
  }

  function updatePagePrintRule() {
    const geom = getSheetGeometry(state.paperSize, state.foldStyle);
    const pageKeyword = geom.paperSize === 'letter' ? 'letter' : 'A4';
    els.dynamicPageStyle.textContent = `@page { size: ${pageKeyword} landscape; margin: 0; }`;
  }

  function syncInkQuickSwitch() {
    if (!els.inkQuickSwitch) return;
    els.inkQuickSwitch.querySelectorAll('.ink-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.inkMode === state.printMode);
    });
  }

  function updateContrastBanner() {
    const contrast = assessPaperContrast(state.paperColor);
    if (contrast.isDark) {
      els.contrastWarning.textContent = contrast.warning;
      els.contrastWarning.hidden = false;
    } else {
      els.contrastWarning.hidden = true;
    }
  }

  function renderAll() {
    const theme = getThemeById(state.themeId);
    renderPresetCategories();
    renderPresetGrid();
    renderFoldPicker();
    renderThemePicker();
    renderPaperSwatches();
    updateContrastBanner();
    updatePagePrintRule();
    renderFoldStepsBar();

    const pagesHtml = renderPrintPagesHtml(state, theme);
    els.sheetMount.innerHTML = pagesHtml.join('\n');
    updateSheetPageVisibility();

    els.fold3dMount.innerHTML = renderInteractivePanelsHtml(state, theme);
    applyFold3dTransform();
    fitSheetPreviewToStage();
    saveState();
  }

  function setActiveTab(tab) {
    activeTab = tab;
    const is3d = tab === 'fold3d';
    els.tabFold3d.classList.toggle('active', is3d);
    els.tabFold3d.setAttribute('aria-selected', String(is3d));
    els.tabPrintSheet.classList.toggle('active', !is3d);
    els.tabPrintSheet.setAttribute('aria-selected', String(!is3d));

    els.fold3dStage.classList.toggle('is-hidden-screen', !is3d);
    els.foldControls.classList.toggle('is-hidden-screen', !is3d);
    els.printStage.classList.toggle('is-hidden-screen', is3d);
    updateSheetPageVisibility();

    if (!is3d) {
      requestAnimationFrame(fitSheetPreviewToStage);
    }
  }

  function triggerPrint(pageFilter) {
    document.body.classList.remove('print-only-page-1', 'print-only-page-2');
    if (pageFilter === 1) document.body.classList.add('print-only-page-1');
    if (pageFilter === 2) document.body.classList.add('print-only-page-2');

    const cleanup = () => {
      document.body.classList.remove('print-only-page-1', 'print-only-page-2');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
  }

  function bindEvents() {
    // Sidebar section tabs
    els.sidebarTabs.forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const target = tabBtn.dataset.section;
        els.sidebarTabs.forEach((b) => {
          const active = b.dataset.section === target;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        els.sidebarPanes.forEach((pane) => {
          pane.classList.toggle('is-hidden-pane', pane.dataset.pane !== target);
        });
      });
    });

    // Preset category filter
    els.presetCategories.addEventListener('click', (e) => {
      const btn = e.target.closest('.preset-cat-pill');
      if (!btn) return;
      activePresetCategory = btn.dataset.catId;
      renderPresetCategories();
      renderPresetGrid();
    });

    // Preset one-click apply
    els.presetGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.preset-card-btn');
      if (!btn) return;
      selectedPresetId = btn.dataset.presetId;
      state = applyPresetToState(state, selectedPresetId, {
        preserveCode: els.chkPreserveCode.checked,
        preserveNames: true,
      });
      syncInputsFromState();
      renderAll();
    });

    // Fold style picker
    els.foldGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.fold-card-btn');
      if (!btn) return;
      state.foldStyle = btn.dataset.foldId;
      renderAll();
    });

    // Theme picker
    els.themeGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.theme-card-btn');
      if (!btn) return;
      const theme = getThemeById(btn.dataset.themeId);
      state.themeId = theme.id;
      if (els.chkApplyThemeDefaults.checked && theme.defaults) {
        state.headline = theme.defaults.headline;
        state.subheadline = theme.defaults.subheadline;
        state.badgeText = theme.defaults.badgeText;
        state.redeemHint = theme.defaults.redeemHint;
        syncInputsFromState();
      }
      renderAll();
    });

    // Paper swatches
    els.paperSwatches.addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch-btn');
      if (!btn) return;
      state.paperColor = btn.dataset.hex;
      els.inputPaperColor.value = state.paperColor;
      els.paperColorHex.textContent = state.paperColor.toLowerCase();
      renderAll();
    });

    els.inputPaperColor.addEventListener('input', (e) => {
      state.paperColor = e.target.value;
      els.paperColorHex.textContent = state.paperColor.toLowerCase();
      renderAll();
    });

    els.selectPrintMode.addEventListener('change', (e) => {
      state.printMode = e.target.value;
      syncInkQuickSwitch();
      renderAll();
    });

    els.inkQuickSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('.ink-pill');
      if (!btn) return;
      state.printMode = btn.dataset.inkMode;
      els.selectPrintMode.value = state.printMode;
      syncInkQuickSwitch();
      renderAll();
    });

    els.selectPaperSize.addEventListener('change', (e) => {
      state.paperSize = e.target.value;
      renderAll();
    });

    els.chkShowGuides.addEventListener('change', (e) => {
      state.showGuides = e.target.checked;
      renderAll();
    });

    // Duplex controls
    els.chkDuplexMode.addEventListener('change', (e) => {
      state.duplexMode = e.target.checked;
      els.duplexControls.hidden = !state.duplexMode;
      renderAll();
    });

    els.selectDuplexFlip.addEventListener('change', (e) => {
      state.duplexFlip = e.target.value;
      renderAll();
    });

    els.rangeOffsetX.addEventListener('input', (e) => {
      state.duplexOffsetXMm = Number(e.target.value);
      els.offsetXLabel.textContent = `${state.duplexOffsetXMm} mm`;
      renderAll();
    });

    els.rangeOffsetY.addEventListener('input', (e) => {
      state.duplexOffsetYMm = Number(e.target.value);
      els.offsetYLabel.textContent = `${state.duplexOffsetYMm} mm`;
      renderAll();
    });

    els.btnPrintPage1.addEventListener('click', () => triggerPrint(1));
    els.btnPrintPage2.addEventListener('click', () => triggerPrint(2));

    // Text inputs
    const textBindings = [
      ['inputRecipient', 'recipient'],
      ['inputSender', 'sender'],
      ['inputHeadline', 'headline'],
      ['inputSubheadline', 'subheadline'],
      ['inputGreeting', 'greeting'],
      ['inputCode', 'code'],
      ['inputBadge', 'badgeText'],
      ['inputRedeemHint', 'redeemHint'],
    ];

    textBindings.forEach(([elKey, stateKey]) => {
      els[elKey].addEventListener('input', (e) => {
        state[stateKey] = e.target.value;
        renderAll();
      });
    });

    els.chkAutoGroup.addEventListener('change', (e) => {
      state.autoGroupCode = e.target.checked;
      renderAll();
    });

    els.chkScratchBox.addEventListener('change', (e) => {
      state.scratchStickerBox = e.target.checked;
      renderAll();
    });

    // Preview tabs & fold slider
    els.tabFold3d.addEventListener('click', () => setActiveTab('fold3d'));
    els.tabPrintSheet.addEventListener('click', () => setActiveTab('sheet'));

    els.btnShowSheet1.addEventListener('click', () => {
      activeSheetPage = 1;
      updateSheetPageVisibility();
      fitSheetPreviewToStage();
    });

    els.btnShowSheet2.addEventListener('click', () => {
      activeSheetPage = 2;
      updateSheetPageVisibility();
      fitSheetPreviewToStage();
    });

    els.foldSlider.addEventListener('input', (e) => {
      foldOpenPercent = Number(e.target.value);
      applyFold3dTransform();
    });

    els.btnToggleFold.addEventListener('click', () => {
      animateFoldTo(foldOpenPercent < 50 ? 100 : 0);
    });

    els.btnReset.addEventListener('click', () => {
      state = createCardState(DEFAULT_CARD_STATE);
      syncInputsFromState();
      renderAll();
    });

    els.btnPrint.addEventListener('click', () => triggerPrint(null));
    window.addEventListener('resize', fitSheetPreviewToStage);
  }

  // Initialize
  syncInputsFromState();
  bindEvents();
  renderAll();
})();
