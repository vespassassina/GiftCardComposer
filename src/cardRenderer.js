'use strict';

/**
 * Pure HTML/SVG renderer for GiftCardComposer.
 * Supports:
 *  - 4 foldable geometries: z-fold, gate-fold, tri-fold, diamond-origami
 *  - Single-sided (1 page) AND Duplex (2 pages with flip-edge rotation + X/Y mm calibration nudge)
 *  - Outer trim-margin crop marks, fold labels, and a 50mm true-scale calibration ruler
 *  - Interactive 3D fold preview markup for every fold style
 */
(function (root, factory) {
  const model =
    typeof module === 'object' && module.exports
      ? require('./cardModel')
      : root.GiftCardModel;
  const exportsObj = factory(model);
  if (typeof module === 'object' && module.exports) {
    module.exports = exportsObj;
  } else {
    root.GiftCardRenderer = exportsObj;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (model) {
  const { escapeHtml, formatGiftCode, getSheetGeometry, FOLD_STYLES } = model;

  function formatMultiline(text) {
    return escapeHtml(text).replace(/\r?\n/g, '<br>');
  }

  function resolvePalette(state, theme) {
    if (state.printMode === 'mono-laser') return theme.monoPalette;
    if (state.printMode === 'ink-saver') return theme.inkSaverPalette || theme.monoPalette;
    return theme.palette;
  }

  function buildThemeStyleAttr(state, theme) {
    const palette = resolvePalette(state, theme);
    return [
      `--theme-ink:${palette.ink}`,
      `--theme-accent:${palette.accent}`,
      `--theme-accent-2:${palette.accent2 || palette.accent}`,
      `--theme-accent-soft:${palette.accentSoft}`,
      `--theme-panel-tint:${palette.panelTint || 'transparent'}`,
      `--theme-muted:${palette.muted}`,
      `--theme-border:${palette.border}`,
      `--theme-font:${theme.fontFamily}`,
      `--theme-display-font:${theme.displayFont}`,
      `--paper-color:${state.paperColor}`,
    ].join(';');
  }

  function renderCodeVault(state) {
    const displayCode = formatGiftCode(state.code, state.autoGroupCode) || 'XXXX-XXXX-XXXX';
    const scratchClass = state.scratchStickerBox ? 'code-vault scratch-box' : 'code-vault';
    const scratchNote = state.scratchStickerBox
      ? '<div class="scratch-hint">Sized for 25 × 50 mm scratch-off sticker</div>'
      : '';
    return `
      <div class="${scratchClass}">
        <div class="code-vault-label">YOUR CODE</div>
        <div class="code-value">${escapeHtml(displayCode)}</div>
        ${scratchNote}
      </div>
    `;
  }

  /* ========================================================================
     Reusable Panels
     ======================================================================== */
  function renderCoverPanel(state, theme, widthMm) {
    const style = widthMm ? `style="width:${widthMm}mm;"` : '';
    const recipient = state.recipient.trim()
      ? `<div class="cover-recipient"><span class="label-small">FOR</span><strong>${escapeHtml(state.recipient)}</strong></div>`
      : '';

    return `
      <section class="card-panel panel-cover ${theme.borderClass}" data-panel="cover" ${style}>
        <div class="panel-inner">
          <div class="cover-top-tag">${escapeHtml(state.badgeText || 'GIFT CARD')}</div>
          <div class="cover-art-wrap">${theme.coverArtSvg}</div>
          <h1 class="cover-headline">${escapeHtml(state.headline || 'SURPRISE!')}</h1>
          ${state.subheadline ? `<p class="cover-subheadline">${escapeHtml(state.subheadline)}</p>` : ''}
          ${recipient}
          <div class="cover-unfold-cue">UNFOLD TO OPEN &#8594;</div>
        </div>
      </section>
    `;
  }

  function renderMessagePanel(state, theme, widthMm) {
    const style = widthMm ? `style="width:${widthMm}mm;"` : '';
    const recipientLine = state.recipient.trim()
      ? `<div class="msg-greeting-to">Dear ${escapeHtml(state.recipient)},</div>`
      : '';
    const senderLine = state.sender.trim()
      ? `<div class="msg-sender"><span class="label-small">FROM</span><strong>${escapeHtml(state.sender)}</strong></div>`
      : '';

    return `
      <section class="card-panel panel-message ${theme.borderClass}" data-panel="message" ${style}>
        <div class="panel-inner">
          <div class="panel-kicker">A NOTE FOR YOU</div>
          ${theme.messageDividerSvg}
          <div class="msg-body-wrap">
            ${recipientLine}
            <p class="msg-body">${formatMultiline(state.greeting || 'Enjoy your gift!')}</p>
          </div>
          ${theme.messageDividerSvg}
          ${senderLine}
        </div>
      </section>
    `;
  }

  function renderCodePanel(state, theme, widthMm) {
    const style = widthMm ? `style="width:${widthMm}mm;"` : '';
    const redeemHint = state.redeemHint.trim()
      ? `<div class="code-redeem-hint">${escapeHtml(state.redeemHint)}</div>`
      : '';

    return `
      <section class="card-panel panel-code ${theme.borderClass}" data-panel="code" ${style}>
        <div class="panel-inner">
          <div class="panel-kicker">SECRET CODE INSIDE</div>
          <div class="code-emblem-wrap">${theme.codeEmblemSvg}</div>
          ${state.badgeText ? `<div class="code-badge">${escapeHtml(state.badgeText)}</div>` : ''}
          ${renderCodeVault(state)}
          ${redeemHint}
          <div class="code-footer-note">Keep this code safe until redeemed</div>
        </div>
      </section>
    `;
  }

  function renderGateDoorPanel(state, theme, side, widthMm, isOuter) {
    const style = widthMm ? `style="width:${widthMm}mm;"` : '';
    if (isOuter) {
      const label = side === 'left' ? escapeHtml(state.headline || 'OPEN') : escapeHtml(state.badgeText || 'GIFT');
      const sub =
        side === 'left'
          ? state.recipient.trim()
            ? `FOR ${escapeHtml(state.recipient)}`
            : 'PULL LEFT'
          : state.sender.trim()
          ? `FROM ${escapeHtml(state.sender)}`
          : 'PULL RIGHT';
      return `
        <section class="card-panel panel-gate-door ${theme.borderClass}" ${style}>
          <div class="panel-inner">
            <div class="panel-kicker">${side === 'left' ? 'OPEN' : 'ME'}</div>
            <div class="code-emblem-wrap">${theme.codeEmblemSvg}</div>
            <div class="gate-door-title">${label}</div>
            <div class="gate-door-sub">${sub}</div>
          </div>
        </section>
      `;
    }

    // Inside of the gate doors
    if (side === 'left') {
      return `
        <section class="card-panel panel-gate-door ${theme.borderClass}" ${style}>
          <div class="panel-inner">
            <div class="panel-kicker">FOR YOU</div>
            <div class="code-emblem-wrap">${theme.codeEmblemSvg}</div>
            <div class="gate-door-title">${escapeHtml(state.recipient || 'FRIEND')}</div>
            <div class="gate-door-sub">${escapeHtml(state.badgeText || 'GIFT CARD')}</div>
          </div>
        </section>
      `;
    }
    return `
      <section class="card-panel panel-gate-door ${theme.borderClass}" ${style}>
        <div class="panel-inner">
          <div class="panel-kicker">FROM</div>
          ${theme.messageDividerSvg}
          <div class="gate-door-title">${escapeHtml(state.sender || 'WITH LOVE')}</div>
          <div class="code-redeem-hint">${escapeHtml(state.redeemHint || '')}</div>
        </div>
      </section>
    `;
  }

  function renderGateCenterPanel(state, theme, widthMm) {
    const style = widthMm ? `style="width:${widthMm}mm;"` : '';
    return `
      <section class="card-panel panel-gate-center ${theme.borderClass}" ${style}>
        <div class="panel-inner">
          <div class="cover-top-tag">${escapeHtml(state.headline || 'SURPRISE!')}</div>
          <div class="gate-center-body">
            <p class="msg-body">${formatMultiline(state.greeting || 'Enjoy your gift!')}</p>
          </div>
          ${renderCodeVault(state)}
          ${state.redeemHint ? `<div class="code-redeem-hint">${escapeHtml(state.redeemHint)}</div>` : ''}
        </div>
      </section>
    `;
  }

  function renderDuplexPatternPanel(state, theme, widthMm, footerText) {
    const style = widthMm ? `style="width:${widthMm}mm;"` : '';
    return `
      <section class="card-panel panel-duplex-back ${theme.borderClass}" ${style}>
        <div class="panel-inner">
          <div class="duplex-pattern-grid" aria-hidden="true"></div>
          <div class="code-emblem-wrap">${theme.codeEmblemSvg}</div>
          <div class="duplex-colophon">${escapeHtml(footerText || 'Handmade with GiftCardComposer')}</div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     Origami Diamond Envelope (168mm × 168mm square, 4 folding triangles!)
     ======================================================================== */
  function renderOrigamiDiamondFront(state, theme) {
    const recipient = state.recipient.trim()
      ? `FOR ${escapeHtml(state.recipient)}`
      : 'SPECIAL GIFT';
    const sender = state.sender.trim() ? `FROM ${escapeHtml(state.sender)}` : '';

    return `
      <div class="origami-square ${theme.borderClass}">
        <!-- Inner diamond crease lines (connecting midpoints of the 4 square edges) -->
        <svg class="origami-creases" viewBox="0 0 168 168" aria-hidden="true">
          <polygon points="84,4 164,84 84,164 4,84" fill="none" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2.5 2"/>
        </svg>

        <!-- Flap 4 (Top Cover Flap — folds down last!) -->
        <div class="origami-flap flap-top">
          <div class="origami-step-pill">STEP 4 &bull; COVER</div>
          <div class="origami-flap-title">${escapeHtml(state.headline || 'SURPRISE!')}</div>
          <div class="origami-flap-sub">${recipient}</div>
        </div>

        <!-- Flap 1 (Left Triangle) -->
        <div class="origami-flap flap-left">
          <div class="origami-step-pill">STEP 1</div>
          <div class="origami-flap-sub">${escapeHtml(state.badgeText || 'GIFT')}</div>
        </div>

        <!-- Flap 2 (Right Triangle) -->
        <div class="origami-flap flap-right">
          <div class="origami-step-pill">STEP 2</div>
          <div class="origami-flap-sub">${sender || 'OPEN ME'}</div>
        </div>

        <!-- Flap 3 (Bottom Triangle) -->
        <div class="origami-flap flap-bottom">
          <div class="origami-step-pill">STEP 3 &bull; TUCK</div>
          <div class="origami-flap-sub">${escapeHtml(state.redeemHint || '')}</div>
        </div>

        <!-- Center Heart (Greeting + Secret Code enclosed by all 4 flaps!) -->
        <div class="origami-center">
          <div class="origami-center-emblem">${theme.codeEmblemSvg}</div>
          <p class="origami-greeting">${formatMultiline(state.greeting || 'Enjoy your gift!')}</p>
          ${renderCodeVault(state)}
        </div>
      </div>
    `;
  }

  function renderOrigamiDiamondBack(state, theme) {
    return `
      <div class="origami-square origami-back ${theme.borderClass}">
        <div class="origami-back-outer">
          <div class="cover-art-wrap">${theme.coverArtSvg}</div>
          <div class="cover-headline">${escapeHtml(state.headline || 'SURPRISE!')}</div>
          ${state.recipient ? `<div class="cover-recipient"><span class="label-small">FOR</span><strong>${escapeHtml(state.recipient)}</strong></div>` : ''}
          <div class="duplex-colophon">Origami Envelope &bull; Unfold 4 Flaps</div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     Outer Trim-Margin Guides + 50mm Calibration Ruler
     ======================================================================== */
  function renderCutAndFoldGuides(geometry, foldMeta, pageIndex) {
    const { marginXMm, marginYMm, cardWidthMm, cardHeightMm, foldPositionsXMm } = geometry;
    const rightX = marginXMm + cardWidthMm;
    const bottomY = marginYMm + cardHeightMm;

    let foldTagsHtml = '';
    if (foldMeta.id !== 'diamond-origami' && pageIndex === 0) {
      foldPositionsXMm.forEach((xMm, idx) => {
        const dir = foldMeta.foldDirections[idx] || 'valley';
        const topLabel = dir === 'mountain' ? '&#9650; MOUNTAIN FOLD' : '&#9660; VALLEY FOLD';
        const botLabel = dir === 'mountain' ? 'FOLD BACK &#9650;' : 'FOLD IN &#9660;';
        foldTagsHtml += `
          <div class="fold-tag fold-tag-top" style="left:${xMm}mm; top:${marginYMm - 9}mm;">
            <span>${topLabel}</span>
            <i class="fold-tick"></i>
          </div>
          <div class="fold-tag fold-tag-bottom" style="left:${xMm}mm; top:${bottomY + 1.5}mm;">
            <i class="fold-tick"></i>
            <span>${botLabel}</span>
          </div>
        `;
      });
    }

    const pageLabel =
      pageIndex === 0
        ? `PAGE 1 (FRONT / INSIDE) &bull; ${foldMeta.name.toUpperCase()} (${cardWidthMm} × ${cardHeightMm} mm)`
        : `PAGE 2 (DUPLEX BACK / OUTSIDE) &bull; ALIGN WITH PAGE 1`;

    return `
      <div class="print-guides" aria-hidden="true">
        <span class="crop-mark crop-tl" style="left:${marginXMm}mm; top:${marginYMm}mm;"></span>
        <span class="crop-mark crop-tr" style="left:${rightX}mm; top:${marginYMm}mm;"></span>
        <span class="crop-mark crop-bl" style="left:${marginXMm}mm; top:${bottomY}mm;"></span>
        <span class="crop-mark crop-br" style="left:${rightX}mm; top:${bottomY}mm;"></span>
        ${foldTagsHtml}

        <!-- 50mm True-Scale Calibration Ruler in outer trim margin -->
        <div class="scale-ruler" style="left:${marginXMm}mm; top:${Math.max(4, marginYMm - 12)}mm;">
          <div class="ruler-bar"></div>
          <span>50 mm scale check (print at 100%)</span>
        </div>

        <div class="sheet-legend" style="top:${bottomY + 10.5}mm;">
          ${pageLabel}
        </div>
      </div>
    `;
  }

  /* ========================================================================
     Page Assembly (Single-Sided OR Duplex 2-Page)
     ======================================================================== */
  function renderFrontContent(state, theme, geometry) {
    if (state.foldStyle === 'diamond-origami') {
      return renderOrigamiDiamondFront(state, theme);
    }
    if (state.foldStyle === 'gate-fold') {
      const [wL, wC, wR] = geometry.panelWidthsMm;
      return `
        ${renderGateDoorPanel(state, theme, 'left', wL, false)}
        <div class="fold-crease" style="left:${wL}mm;" aria-hidden="true"></div>
        ${renderGateCenterPanel(state, theme, wC)}
        <div class="fold-crease" style="left:${wL + wC}mm;" aria-hidden="true"></div>
        ${renderGateDoorPanel(state, theme, 'right', wR, false)}
      `;
    }
    // z-fold and tri-fold share the 3 equal 85mm panels on Page 1
    const [w1, w2, w3] = geometry.panelWidthsMm;
    return `
      ${renderCoverPanel(state, theme, w1)}
      <div class="fold-crease fold-mountain" style="left:${w1}mm;" aria-hidden="true"></div>
      ${renderMessagePanel(state, theme, w2)}
      <div class="fold-crease fold-valley" style="left:${w1 + w2}mm;" aria-hidden="true"></div>
      ${renderCodePanel(state, theme, w3)}
    `;
  }

  function renderBackContent(state, theme, geometry) {
    if (state.foldStyle === 'diamond-origami') {
      return renderOrigamiDiamondBack(state, theme);
    }
    if (state.foldStyle === 'gate-fold') {
      const [wL, wC, wR] = geometry.panelWidthsMm;
      // On the back of a gate-fold, Left/Right swap horizontally when flipped along short edge
      return `
        ${renderGateDoorPanel(state, theme, 'right', wL, true)}
        <div class="fold-crease" style="left:${wL}mm;" aria-hidden="true"></div>
        ${renderDuplexPatternPanel(state, theme, wC, 'Made with GiftCardComposer')}
        <div class="fold-crease" style="left:${wL + wC}mm;" aria-hidden="true"></div>
        ${renderGateDoorPanel(state, theme, 'left', wR, true)}
      `;
    }
    // Back of tri-fold / z-fold: 3 panels (Back Pattern | Back Colophon | Outer Cover)
    const [w1, w2, w3] = geometry.panelWidthsMm;
    return `
      ${renderDuplexPatternPanel(state, theme, w1, state.sender ? `From ${state.sender}` : 'Special Delivery')}
      <div class="fold-crease" style="left:${w1}mm;" aria-hidden="true"></div>
      ${renderDuplexPatternPanel(state, theme, w2, 'Handmade with GiftCardComposer')}
      <div class="fold-crease" style="left:${w1 + w2}mm;" aria-hidden="true"></div>
      ${renderCoverPanel(state, theme, w3)}
    `;
  }

  /**
   * Renders 1 sheet (single-sided) or 2 sheets (duplex) as an array of HTML strings.
   *
   * Pseudocode:
   * 1. Compute geometry and theme CSS custom properties.
   * 2. Build Page 1 (Front/Inside) with optional trim-margin guides.
   * 3. If state.duplexMode is true, build Page 2 (Back/Outside):
   *    - Apply optional 180deg rotation class when duplexFlip === 'long-edge'.
   *    - Apply translate(duplexOffsetXMm, duplexOffsetYMm) to calibrate home laser printer shift.
   * 4. Return [page1Html] or [page1Html, page2Html].
   */
  function renderPrintPagesHtml(state, theme) {
    const geometry = getSheetGeometry(state.paperSize, state.foldStyle);
    const foldMeta = FOLD_STYLES[state.foldStyle] || FOLD_STYLES['z-fold'];
    const styleAttr = buildThemeStyleAttr(state, theme);
    const modeClass = `mode-${state.printMode}`;

    const page1 = `
      <div
        class="print-sheet ${modeClass} theme-${escapeHtml(theme.id)} fold-${escapeHtml(foldMeta.id)}"
        data-paper-size="${geometry.paperSize}"
        data-page-number="1"
        style="width:${geometry.sheetWidthMm}mm; height:${geometry.sheetHeightMm}mm; ${styleAttr};"
      >
        <div class="paper-sim-bg" style="background-color:${escapeHtml(state.paperColor)};"></div>
        ${state.showGuides ? renderCutAndFoldGuides(geometry, foldMeta, 0) : ''}
        <div
          class="card-strip"
          style="left:${geometry.marginXMm}mm; top:${geometry.marginYMm}mm; width:${geometry.cardWidthMm}mm; height:${geometry.cardHeightMm}mm;"
        >
          ${renderFrontContent(state, theme, geometry)}
        </div>
      </div>
    `;

    if (!state.duplexMode) {
      return [page1];
    }

    const rotatedClass = state.duplexFlip === 'long-edge' ? 'duplex-rotated' : '';
    const nudgeTransform = `transform: translate(${state.duplexOffsetXMm}mm, ${state.duplexOffsetYMm}mm)${
      state.duplexFlip === 'long-edge' ? ' rotate(180deg)' : ''
    };`;

    const page2 = `
      <div
        class="print-sheet print-sheet-back ${modeClass} ${rotatedClass} theme-${escapeHtml(theme.id)} fold-${escapeHtml(foldMeta.id)}"
        data-paper-size="${geometry.paperSize}"
        data-page-number="2"
        style="width:${geometry.sheetWidthMm}mm; height:${geometry.sheetHeightMm}mm; ${styleAttr};"
      >
        <div class="paper-sim-bg" style="background-color:${escapeHtml(state.paperColor)};"></div>
        ${state.showGuides ? renderCutAndFoldGuides(geometry, foldMeta, 1) : ''}
        <div
          class="card-strip"
          style="left:${geometry.marginXMm}mm; top:${geometry.marginYMm}mm; width:${geometry.cardWidthMm}mm; height:${geometry.cardHeightMm}mm; ${nudgeTransform}"
        >
          ${renderBackContent(state, theme, geometry)}
        </div>
      </div>
    `;

    return [page1, page2];
  }

  /**
   * Convenience wrapper returning Page 1 (or all pages joined) for backward compatibility.
   */
  function renderCardSheetHtml(state, theme) {
    return renderPrintPagesHtml(state, theme).join('\n');
  }

  /**
   * Renders the interactive 3D fold preview stage tailored to the active fold style.
   */
  function renderInteractivePanelsHtml(state, theme) {
    const styleAttr = buildThemeStyleAttr(state, theme);
    const modeClass = `mode-${state.printMode}`;

    if (state.foldStyle === 'diamond-origami') {
      return `
        <div class="fold3d-origami-stage ${modeClass} theme-${escapeHtml(theme.id)}" style="${styleAttr};">
          <div class="origami3d-rig" id="origami3dRig">
            <!-- Center square (inner diamond heart containing greeting + secret code) -->
            <div class="origami3d-center">
              <div class="origami3d-center-inner ${theme.borderClass}">
                <div class="origami3d-emblem">${theme.codeEmblemSvg}</div>
                <p class="origami3d-greeting">${formatMultiline(state.greeting || 'Enjoy your gift!')}</p>
                ${renderCodeVault(state)}
              </div>

              <!-- Step 1: Left Triangle Flap (hinged on left edge) -->
              <div class="origami3d-flap origami3d-flap-left" id="origamiFlap1">
                <div class="origami3d-tri origami3d-tri-front">
                  <div class="origami3d-tri-label"><span>STEP 1</span><strong>${escapeHtml(state.badgeText || 'GIFT')}</strong></div>
                </div>
                <div class="origami3d-tri origami3d-tri-back"></div>
              </div>

              <!-- Step 2: Right Triangle Flap (hinged on right edge) -->
              <div class="origami3d-flap origami3d-flap-right" id="origamiFlap2">
                <div class="origami3d-tri origami3d-tri-front">
                  <div class="origami3d-tri-label"><span>STEP 2</span><strong>${escapeHtml(state.sender || 'OPEN ME')}</strong></div>
                </div>
                <div class="origami3d-tri origami3d-tri-back"></div>
              </div>

              <!-- Step 3: Bottom Triangle Flap (hinged on bottom edge) -->
              <div class="origami3d-flap origami3d-flap-bottom" id="origamiFlap3">
                <div class="origami3d-tri origami3d-tri-front">
                  <div class="origami3d-tri-label"><span>STEP 3</span><strong>TUCK</strong></div>
                </div>
                <div class="origami3d-tri origami3d-tri-back"></div>
              </div>

              <!-- Step 4: Top Cover Flap (hinged on top edge — folds down last on top!) -->
              <div class="origami3d-flap origami3d-flap-top" id="origamiFlap4">
                <div class="origami3d-tri origami3d-tri-front">
                  <div class="origami3d-tri-label"><span>STEP 4</span><strong>${escapeHtml(state.headline || 'SURPRISE!')}</strong></div>
                </div>
                <div class="origami3d-tri origami3d-tri-back">
                  <div class="origami3d-cover-outer">
                    <span class="origami3d-cover-tag">${escapeHtml(state.badgeText || 'GIFT')}</span>
                    <strong>${escapeHtml(state.headline || 'SURPRISE!')}</strong>
                    ${state.recipient ? `<small>FOR ${escapeHtml(state.recipient)}</small>` : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (state.foldStyle === 'gate-fold') {
      return `
        <div class="fold3d-scene fold3d-gate ${modeClass} theme-${escapeHtml(theme.id)}" style="${styleAttr};">
          <div class="fold3d-rig" id="fold3dRig">
            <div class="fold3d-wing fold3d-center fold3d-gate-center">
              <div class="fold3d-face fold3d-front">
                ${renderGateCenterPanel(state, theme)}
              </div>
              <div class="fold3d-face fold3d-back">
                ${
                  state.duplexMode
                    ? renderDuplexPatternPanel(state, theme, null, 'GiftCardComposer')
                    : '<div class="paper-back-label">Blank Paper Back</div>'
                }
              </div>

              <div class="fold3d-wing fold3d-left fold3d-gate-wing" id="fold3dLeft">
                <div class="fold3d-face fold3d-front">
                  ${renderGateDoorPanel(state, theme, 'left', null, false)}
                </div>
                <div class="fold3d-face fold3d-back">
                  ${
                    state.duplexMode
                      ? renderGateDoorPanel(state, theme, 'left', null, true)
                      : '<div class="paper-back-label">Left Door Outer (Enable Duplex for Art!)</div>'
                  }
                </div>
              </div>

              <div class="fold3d-wing fold3d-right fold3d-gate-wing" id="fold3dRight">
                <div class="fold3d-face fold3d-front">
                  ${renderGateDoorPanel(state, theme, 'right', null, false)}
                </div>
                <div class="fold3d-face fold3d-back">
                  ${
                    state.duplexMode
                      ? renderGateDoorPanel(state, theme, 'right', null, true)
                      : '<div class="paper-back-label">Right Door Outer (Enable Duplex for Art!)</div>'
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Z-Fold & Tri-Fold 3D stage
    const backCoverHtml = state.duplexMode
      ? renderCoverPanel(state, theme)
      : '<div class="paper-back-label">Blank Paper Back</div>';

    return `
      <div class="fold3d-scene ${modeClass} theme-${escapeHtml(theme.id)}" style="${styleAttr};">
        <div class="fold3d-rig" id="fold3dRig">
          <div class="fold3d-wing fold3d-center">
            <div class="fold3d-face fold3d-front">
              ${renderMessagePanel(state, theme)}
            </div>
            <div class="fold3d-face fold3d-back">
              <div class="paper-back-label">Back of Card</div>
            </div>

            <div class="fold3d-wing fold3d-left" id="fold3dLeft">
              <div class="fold3d-face fold3d-front">
                ${renderCoverPanel(state, theme)}
              </div>
              <div class="fold3d-face fold3d-back">
                ${state.foldStyle === 'tri-fold' ? backCoverHtml : '<div class="paper-back-label">Blank Paper Back</div>'}
              </div>
            </div>

            <div class="fold3d-wing fold3d-right" id="fold3dRight">
              <div class="fold3d-face fold3d-front">
                ${renderCodePanel(state, theme)}
              </div>
              <div class="fold3d-face fold3d-back">
                <div class="paper-back-label">Back of Card</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return {
    renderPrintPagesHtml,
    renderCardSheetHtml,
    renderInteractivePanelsHtml,
    buildThemeStyleAttr,
  };
});
