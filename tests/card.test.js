'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const {
  DEFAULT_CARD_STATE,
  PAPER_PRESETS,
  FOLD_STYLES,
  createCardState,
  formatGiftCode,
  escapeHtml,
  getSheetGeometry,
  assessPaperContrast,
} = require('../src/cardModel');

const { THEMES, getThemeById, listThemes } = require('../src/themes');
const { renderPrintPagesHtml, renderCardSheetHtml } = require('../src/cardRenderer');
const { PRESETS, PRESET_CATEGORIES, listPresets, applyPresetToState } = require('../src/presets');

test('should_provide_roblox_default_state_when_created_without_overrides', () => {
  const state = createCardState();
  assert.equal(state.themeId, 'roblox');
  assert.equal(state.foldStyle, 'z-fold');
  assert.equal(state.printMode, 'mono-laser');
  assert.equal(state.paperSize, 'a4');
  assert.equal(state.duplexMode, false);
  assert.equal(state.duplexFlip, 'short-edge');
  assert.equal(state.duplexOffsetXMm, 0);
  assert.equal(state.duplexOffsetYMm, 0);
  assert.equal(state.showGuides, true);
  assert.ok(state.paperColor.startsWith('#'));
});

test('should_merge_overrides_and_clamp_duplex_offsets_when_creating_state', () => {
  const state = createCardState({
    recipient: 'Leo',
    code: 'RI-1234-5678',
    paperSize: 'invalid-size',
    printMode: 'ink-saver',
    foldStyle: 'diamond-origami',
    duplexMode: true,
    duplexFlip: 'long-edge',
    duplexOffsetXMm: 12,
    duplexOffsetYMm: -9,
  });
  assert.equal(state.recipient, 'Leo');
  assert.equal(state.paperSize, 'a4');
  assert.equal(state.printMode, 'ink-saver');
  assert.equal(state.foldStyle, 'diamond-origami');
  assert.equal(state.duplexMode, true);
  assert.equal(state.duplexFlip, 'long-edge');
  assert.equal(state.duplexOffsetXMm, 8);
  assert.equal(state.duplexOffsetYMm, -8);
});

test('should_preserve_raw_code_when_grouping_is_disabled', () => {
  assert.equal(formatGiftCode('  AB12-CD34-EF56  ', false), 'AB12-CD34-EF56');
});

test('should_group_unformatted_alphanumeric_code_when_grouping_is_enabled', () => {
  assert.equal(formatGiftCode('RI1234567890', true), 'RI12-3456-7890');
  assert.equal(formatGiftCode('AB12 CD34 EF56', true), 'AB12-CD34-EF56');
});

test('should_escape_html_special_characters_to_prevent_injection', () => {
  assert.equal(
    escapeHtml('<script>"alert(\'&x\')"</script>'),
    '&lt;script&gt;&quot;alert(&#39;&amp;x&#39;)&quot;&lt;/script&gt;'
  );
});

test('should_compute_centered_geometry_for_all_fold_styles_on_a4_and_letter', () => {
  const a4Z = getSheetGeometry('a4', 'z-fold');
  assert.equal(a4Z.sheetWidthMm, 297);
  assert.equal(a4Z.sheetHeightMm, 210);
  assert.equal(a4Z.cardWidthMm, 255);
  assert.equal(a4Z.cardHeightMm, 135);
  assert.ok(a4Z.marginXMm >= 12);

  const letterGate = getSheetGeometry('letter', 'gate-fold');
  assert.equal(letterGate.sheetWidthMm, 279.4);
  assert.equal(letterGate.cardWidthMm, 252);
  assert.ok(letterGate.marginXMm >= 10);

  const a4Origami = getSheetGeometry('a4', 'diamond-origami');
  assert.equal(a4Origami.cardWidthMm, 168);
  assert.equal(a4Origami.cardHeightMm, 168);
  assert.ok(a4Origami.marginYMm >= 15);
});

test('should_warn_when_paper_color_is_too_dark_for_laser_toner', () => {
  const dark = assessPaperContrast('#1f2329');
  assert.equal(dark.isDark, true);
  assert.ok(dark.warning.length > 0);

  const grey = assessPaperContrast('#b8bcc2');
  assert.equal(grey.isDark, false);
  assert.equal(grey.warning, '');
});

test('should_expose_eight_themes_including_roblox_minecraft_and_kawaii', () => {
  const themes = listThemes();
  assert.ok(themes.length >= 8);
  assert.ok(THEMES.roblox);
  assert.ok(THEMES.minecraft);
  assert.ok(THEMES.holiday);
  assert.ok(THEMES.kawaii);
  assert.equal(getThemeById('nonexistent').id, 'roblox');
});

test('should_expose_four_fold_styles_including_zfold_gate_trifold_and_origami', () => {
  assert.ok(FOLD_STYLES['z-fold']);
  assert.ok(FOLD_STYLES['gate-fold']);
  assert.ok(FOLD_STYLES['tri-fold']);
  assert.ok(FOLD_STYLES['diamond-origami']);
});

test('should_render_single_page_when_duplex_is_off_and_two_pages_when_duplex_is_on', () => {
  const singleState = createCardState({ duplexMode: false, foldStyle: 'z-fold' });
  const singlePages = renderPrintPagesHtml(singleState, getThemeById('roblox'));
  assert.equal(singlePages.length, 1);

  const duplexState = createCardState({
    duplexMode: true,
    duplexFlip: 'long-edge',
    duplexOffsetXMm: 2,
    duplexOffsetYMm: -1.5,
    foldStyle: 'gate-fold',
  });
  const duplexPages = renderPrintPagesHtml(duplexState, getThemeById('roblox'));
  assert.equal(duplexPages.length, 2);
  assert.ok(duplexPages[1].includes('duplex-rotated'));
  assert.ok(duplexPages[1].includes('translate(2mm, -1.5mm)'));
});

test('should_render_origami_diamond_layout_with_four_numbered_flaps', () => {
  const state = createCardState({
    foldStyle: 'diamond-origami',
    code: 'ORIG-4M10-CODE',
    scratchStickerBox: true,
  });
  const html = renderCardSheetHtml(state, getThemeById('roblox'));
  assert.ok(html.includes('origami-square'));
  assert.ok(html.includes('ORIG-4M10-CODE'));
  assert.ok(html.includes('scratch-box'));
  assert.ok(html.includes('STEP 1'));
});

test('should_render_escaped_content_and_50mm_calibration_ruler_when_guides_enabled', () => {
  const state = createCardState({
    recipient: 'Alex <3',
    code: 'RBX1-2345-6789',
    showGuides: true,
  });
  const html = renderCardSheetHtml(state, getThemeById('roblox'));
  assert.ok(html.includes('Alex &lt;3'));
  assert.ok(html.includes('RBX1-2345-6789'));
  assert.ok(html.includes('50 mm'));
});

test('should_omit_cut_and_fold_guides_when_showGuides_is_false', () => {
  const state = createCardState({ showGuides: false });
  const html = renderCardSheetHtml(state, getThemeById(state.themeId));
  assert.equal(html.includes('MOUNTAIN FOLD'), false);
  assert.equal(html.includes('50 mm'), false);
});

test('should_include_grey_cardstock_in_paper_presets', () => {
  assert.ok(PAPER_PRESETS.some((p) => p.id === 'grey-cardstock'));
  assert.equal(DEFAULT_CARD_STATE.paperColor.length, 7);
});

test('should_expose_rich_smorgasbord_of_valid_presets_across_categories', () => {
  assert.ok(PRESETS.length >= 16);
  assert.ok(PRESET_CATEGORIES.length >= 4);
  assert.ok(listPresets('gaming').length >= 5);
  assert.ok(listPresets('experiences').length >= 4);

  PRESETS.forEach((preset) => {
    assert.ok(THEMES[preset.patch.themeId], `Invalid theme in preset ${preset.id}`);
    assert.ok(FOLD_STYLES[preset.patch.foldStyle], `Invalid foldStyle in preset ${preset.id}`);
  });
});

test('should_preserve_user_code_and_names_when_applying_preset_with_preserveCode', () => {
  const current = createCardState({
    recipient: 'Marco',
    sender: 'Zio',
    code: 'REAL-SECRET-9999',
  });
  const next = applyPresetToState(current, 'ice-cream-date', { preserveCode: true });
  assert.equal(next.themeId, 'kawaii');
  assert.equal(next.foldStyle, 'diamond-origami');
  assert.equal(next.code, 'REAL-SECRET-9999');
  assert.equal(next.recipient, 'Marco');
  assert.equal(next.sender, 'Zio');
});
