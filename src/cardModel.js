'use strict';

/**
 * Pure domain model for GiftCardComposer.
 * Supports 4 foldable card structures (Z-Fold, Gate-Fold, Tri-Fold, Origami Diamond),
 * 3 laser/inkjet print modes, single-sided or duplex printing with X/Y alignment calibration,
 * and paper-contrast analysis.
 */
(function (root, factory) {
  const exportsObj = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = exportsObj;
  } else {
    root.GiftCardModel = exportsObj;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const PAPER_PRESETS = Object.freeze([
    { id: 'grey-cardstock', name: 'Grey Cardstock', hex: '#b8bcc2' },
    { id: 'warm-grey', name: 'Warm Stone', hex: '#c7c2b8' },
    { id: 'kraft', name: 'Kraft Brown', hex: '#c8b496' },
    { id: 'cream', name: 'Cream Ivory', hex: '#f2eadc' },
    { id: 'white', name: 'Classic White', hex: '#ffffff' },
    { id: 'sage', name: 'Sage Green', hex: '#a9baa6' },
    { id: 'sky', name: 'Powder Blue', hex: '#acc2d6' },
    { id: 'lavender', name: 'Soft Lilac', hex: '#c7bdd6' },
    { id: 'berry', name: 'Festive Red', hex: '#c26b6b' },
    { id: 'slate-dark', name: 'Dark Slate', hex: '#777e88' },
  ]);

  const SHEET_SIZES = Object.freeze({
    a4: { label: 'A4 Landscape (297 × 210 mm)', widthMm: 297, heightMm: 210 },
    letter: { label: 'US Letter Landscape (279.4 × 215.9 mm)', widthMm: 279.4, heightMm: 215.9 },
  });

  const FOLD_STYLES = Object.freeze({
    'z-fold': {
      id: 'z-fold',
      name: '3-Face Z-Fold',
      badge: 'Best Single-Sided',
      summary: 'Accordion fold: cover stays visible outside while greeting & code stay sealed face-to-face inside.',
      cardWidthMm: 255,
      cardHeightMm: 135,
      panelWidthsMm: [85, 85, 85],
      foldDirections: ['mountain', 'valley'],
      duplexRecommended: false,
      steps: [
        'Cut along the 4 outer corner crop marks (255 × 135 mm).',
        'Valley-fold the right panel (Secret Code) inward onto the middle panel.',
        'Mountain-fold the left panel (Cover) backward so the Cover Face is visible outside.',
      ],
    },
    'gate-fold': {
      id: 'gate-fold',
      name: 'Double-Door Gate Fold',
      badge: 'Dramatic Reveal',
      summary: 'Two front doors swing open from the center to reveal a panoramic greeting & secret code stage.',
      cardWidthMm: 252,
      cardHeightMm: 135,
      panelWidthsMm: [63, 126, 63],
      foldDirections: ['valley', 'valley'],
      duplexRecommended: true,
      steps: [
        'Cut along the 4 outer corner crop marks (252 × 135 mm).',
        'Valley-fold the left door inward to the center line.',
        'Valley-fold the right door inward to meet the left door — enable Duplex for artwork on the closed doors!',
      ],
    },
    'tri-fold': {
      id: 'tri-fold',
      name: 'Classic C-Fold Brochure',
      badge: 'Best Duplex',
      summary: 'Traditional letter-fold enclosure. Great with Duplex printing for a full front & back cover.',
      cardWidthMm: 255,
      cardHeightMm: 135,
      panelWidthsMm: [85, 85, 85],
      foldDirections: ['valley', 'valley'],
      duplexRecommended: true,
      steps: [
        'Cut along the 4 outer corner crop marks (255 × 135 mm).',
        'Valley-fold the right panel (Secret Code) inward over the center panel.',
        'Valley-fold the left panel over top to seal it shut (enable Duplex so the outer face has your cover!).',
      ],
    },
    'diamond-origami': {
      id: 'diamond-origami',
      name: 'Origami Diamond Envelope',
      badge: 'No Glue • Origami',
      summary: 'Simple 4-flap square origami letterfold: 4 corner triangles fold inward to lock your code inside!',
      cardWidthMm: 168,
      cardHeightMm: 168,
      panelWidthsMm: [168],
      foldDirections: ['valley', 'valley', 'valley', 'valley'],
      duplexRecommended: false,
      steps: [
        'Cut out the 168 × 168 mm square along the 4 corner crop marks.',
        'Fold Step 1 (Left) and Step 2 (Right) corner triangles inward along the dashed lines.',
        'Fold Step 3 (Bottom) up, then fold Step 4 (Top Cover Flap) down and tuck its tip into the pocket!',
      ],
    },
  });

  const VALID_PRINT_MODES = Object.freeze(['mono-laser', 'color', 'ink-saver']);

  const DEFAULT_CARD_STATE = Object.freeze({
    themeId: 'roblox',
    foldStyle: 'z-fold',
    recipient: 'Super Builder',
    sender: 'Mom & Dad',
    headline: 'ROBUX DROP!',
    subheadline: 'A special surprise is waiting inside',
    greeting:
      'Happy Holidays!\nHave an awesome time building, exploring, and leveling up your favorite worlds!',
    code: 'RI12-3456-7890',
    autoGroupCode: false,
    scratchStickerBox: false,
    badgeText: 'ROBLOX GIFT CODE',
    redeemHint: 'Redeem at roblox.com/redeem',
    paperColor: '#b8bcc2',
    printMode: 'mono-laser', // 'mono-laser' | 'color' | 'ink-saver'
    paperSize: 'a4', // 'a4' | 'letter'
    duplexMode: false,
    duplexFlip: 'short-edge', // 'short-edge' | 'long-edge'
    duplexOffsetXMm: 0, // -8 to +8 mm back-side registration nudge
    duplexOffsetYMm: 0, // -8 to +8 mm
    showGuides: true,
  });

  function clampNumber(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Number(n.toFixed(1))));
  }

  /**
   * Creates a normalized card state by merging partial overrides onto sensible defaults.
   *
   * Pseudocode:
   * 1. Merge overrides onto DEFAULT_CARD_STATE.
   * 2. Validate constrained enums (paperSize, printMode, foldStyle, duplexFlip).
   * 3. Clamp duplex calibration offsets to [-8, +8] mm.
   * 4. Sanitize hex paperColor and boolean flags.
   */
  function createCardState(overrides) {
    const raw = Object.assign({}, DEFAULT_CARD_STATE, overrides || {});
    const validPaperSize = Object.prototype.hasOwnProperty.call(SHEET_SIZES, raw.paperSize)
      ? raw.paperSize
      : DEFAULT_CARD_STATE.paperSize;
    const validPrintMode = VALID_PRINT_MODES.includes(raw.printMode)
      ? raw.printMode
      : DEFAULT_CARD_STATE.printMode;
    const validFoldStyle = Object.prototype.hasOwnProperty.call(FOLD_STYLES, raw.foldStyle)
      ? raw.foldStyle
      : DEFAULT_CARD_STATE.foldStyle;
    const validDuplexFlip =
      raw.duplexFlip === 'long-edge' || raw.duplexFlip === 'short-edge'
        ? raw.duplexFlip
        : DEFAULT_CARD_STATE.duplexFlip;
    const validColor = /^#[0-9a-fA-F]{6}$/.test(String(raw.paperColor || ''))
      ? String(raw.paperColor)
      : DEFAULT_CARD_STATE.paperColor;

    return {
      themeId: String(raw.themeId || DEFAULT_CARD_STATE.themeId),
      foldStyle: validFoldStyle,
      recipient: String(raw.recipient ?? ''),
      sender: String(raw.sender ?? ''),
      headline: String(raw.headline ?? ''),
      subheadline: String(raw.subheadline ?? ''),
      greeting: String(raw.greeting ?? ''),
      code: String(raw.code ?? ''),
      autoGroupCode: Boolean(raw.autoGroupCode),
      scratchStickerBox: Boolean(raw.scratchStickerBox),
      badgeText: String(raw.badgeText ?? ''),
      redeemHint: String(raw.redeemHint ?? ''),
      paperColor: validColor,
      printMode: validPrintMode,
      paperSize: validPaperSize,
      duplexMode: Boolean(raw.duplexMode),
      duplexFlip: validDuplexFlip,
      duplexOffsetXMm: clampNumber(raw.duplexOffsetXMm, -8, 8, 0),
      duplexOffsetYMm: clampNumber(raw.duplexOffsetYMm, -8, 8, 0),
      showGuides: Boolean(raw.showGuides),
    };
  }

  /**
   * Formats a gift code for clear readability on printed paper.
   */
  function formatGiftCode(rawCode, autoGroup) {
    const trimmed = String(rawCode || '').trim();
    if (!trimmed || !autoGroup) {
      return trimmed;
    }
    const compact = trimmed.replace(/[\s-]+/g, '').toUpperCase();
    const groups = compact.match(/.{1,4}/g);
    return groups ? groups.join('-') : trimmed;
  }

  /**
   * Escapes HTML special characters to safely interpolate user text into rendered markup.
   */
  function escapeHtml(text) {
    return String(text ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Computes exact physical sheet and card geometry in millimeters for the chosen fold style.
   *
   * Pseudocode:
   * 1. Look up sheet dimensions (A4 or Letter) and fold style dimensions.
   * 2. Center the card rectangle on the sheet to compute marginXMm and marginYMm.
   * 3. Compute cumulative fold X positions for strip-based fold styles.
   */
  function getSheetGeometry(paperSize, foldStyle) {
    const sheet = SHEET_SIZES[paperSize] || SHEET_SIZES.a4;
    const fold = FOLD_STYLES[foldStyle] || FOLD_STYLES['z-fold'];
    const cardWidthMm = fold.cardWidthMm;
    const cardHeightMm = fold.cardHeightMm;
    const marginXMm = Number(((sheet.widthMm - cardWidthMm) / 2).toFixed(2));
    const marginYMm = Number(((sheet.heightMm - cardHeightMm) / 2).toFixed(2));

    const foldPositionsXMm = [];
    if (fold.panelWidthsMm.length > 1) {
      let acc = marginXMm;
      for (let i = 0; i < fold.panelWidthsMm.length - 1; i++) {
        acc += fold.panelWidthsMm[i];
        foldPositionsXMm.push(Number(acc.toFixed(2)));
      }
    }

    return {
      paperSize: SHEET_SIZES[paperSize] ? paperSize : 'a4',
      foldStyle: fold.id,
      sheetWidthMm: sheet.widthMm,
      sheetHeightMm: sheet.heightMm,
      panelCount: fold.panelWidthsMm.length,
      panelWidthsMm: fold.panelWidthsMm,
      panelWidthMm: fold.panelWidthsMm[0],
      panelHeightMm: cardHeightMm,
      cardWidthMm,
      cardHeightMm,
      marginXMm,
      marginYMm,
      foldPositionsXMm,
      fold1XMm: foldPositionsXMm[0] ?? marginXMm,
      fold2XMm: foldPositionsXMm[1] ?? marginXMm,
    };
  }

  /**
   * Evaluates paper luminance so we can warn the user if their cardstock is too dark
   * for black/colored laser toner to remain legible.
   */
  function assessPaperContrast(hexColor) {
    const match = /^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/.exec(String(hexColor || ''));
    if (!match) {
      return { luminance: 200, isDark: false, warning: '' };
    }
    const r = parseInt(match[1], 16);
    const g = parseInt(match[2], 16);
    const b = parseInt(match[3], 16);
    const luminance = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
    const isDark = luminance < 95;
    return {
      luminance,
      isDark,
      warning: isDark
        ? 'This paper color is quite dark — laser printers cannot print white ink, so dark toner may be hard to read. Lighter grey, kraft, cream, or pastel cardstock gives the sharpest result.'
        : '',
    };
  }

  function listFoldStyles() {
    return Object.values(FOLD_STYLES);
  }

  return {
    PAPER_PRESETS,
    SHEET_SIZES,
    FOLD_STYLES,
    DEFAULT_CARD_STATE,
    createCardState,
    formatGiftCode,
    escapeHtml,
    getSheetGeometry,
    assessPaperContrast,
    listFoldStyles,
  };
});
