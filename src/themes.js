'use strict';

/**
 * Theme catalog (Strategy pattern) — 8 hand-crafted vector SVG themes.
 * Each theme provides:
 *  - color palette (Full Color Laser / Inkjet)
 *  - mono palette (High-Contrast B&W Laser on grey/colored cardstock)
 *  - ink-saver palette (Ultra-lean minimalist outline mode)
 *  - crisp inline SVG artwork for Cover, Message divider, Code emblem, and Duplex back pattern
 */
(function (root, factory) {
  const exportsObj = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = exportsObj;
  } else {
    root.GiftCardThemes = exportsObj;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const MONO_PALETTE = Object.freeze({
    ink: '#111111',
    accent: '#111111',
    accentSoft: 'rgba(17, 17, 17, 0.11)',
    muted: '#2b2b2b',
    border: '#111111',
  });

  const INK_SAVER_PALETTE = Object.freeze({
    ink: '#1f1f1f',
    accent: '#333333',
    accentSoft: 'transparent',
    muted: '#404040',
    border: '#262626',
  });

  const THEMES = Object.freeze({
    roblox: {
      id: 'roblox',
      name: 'Roblox / Blocky',
      tagline: 'Tilted blocks, Robux coin & gamer grid',
      defaults: {
        headline: 'ROBUX DROP!',
        subheadline: 'Unfold to claim your loot',
        badgeText: 'ROBLOX GIFT CODE',
        redeemHint: 'Redeem at roblox.com/redeem',
      },
      fontFamily: "'Trebuchet MS', 'Segoe UI', system-ui, sans-serif",
      displayFont: "'Impact', 'Arial Black', 'Segoe UI', sans-serif",
      palette: {
        ink: '#14171f',
        accent: '#d91c2b',
        accent2: '#1d4ed8',
        accentSoft: 'rgba(217, 28, 43, 0.16)',
        panelTint: 'rgba(29, 78, 216, 0.06)',
        muted: '#2d3545',
        border: '#1d4ed8',
      },
      monoPalette: MONO_PALETTE,
      inkSaverPalette: INK_SAVER_PALETTE,
      coverArtSvg: `
        <svg viewBox="0 0 220 140" class="theme-art" aria-hidden="true">
          <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1" fill="none">
            <rect x="16" y="16" width="24" height="24" rx="2"/>
            <rect x="44" y="16" width="24" height="24" rx="2"/>
            <rect x="152" y="16" width="24" height="24" rx="2"/>
            <rect x="180" y="16" width="24" height="24" rx="2"/>
            <rect x="16" y="100" width="24" height="24" rx="2"/>
            <rect x="180" y="100" width="24" height="24" rx="2"/>
          </g>
          <g transform="translate(110 70) rotate(-14)">
            <rect x="-42" y="-42" width="84" height="84" rx="8" fill="none" stroke="currentColor" stroke-width="7"/>
            <rect x="-32" y="-32" width="64" height="64" rx="4" fill="var(--theme-accent-soft)" stroke="var(--theme-accent)" stroke-width="3.5"/>
            <rect x="-13" y="-13" width="26" height="26" rx="3" fill="currentColor"/>
          </g>
          <rect x="46" y="64" width="10" height="10" fill="var(--theme-accent)" transform="rotate(15 51 69)"/>
          <rect x="164" y="54" width="12" height="12" fill="currentColor" transform="rotate(-12 170 60)"/>
          <rect x="156" y="88" width="8" height="8" fill="var(--theme-accent)"/>
          <rect x="52" y="92" width="7" height="7" fill="currentColor"/>
        </svg>`,
      messageDividerSvg: `
        <svg viewBox="0 0 180 26" class="theme-divider" aria-hidden="true">
          <line x1="8" y1="13" x2="66" y2="13" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
          <g transform="translate(90 13) rotate(-14)">
            <rect x="-8" y="-8" width="16" height="16" rx="2" fill="none" stroke="var(--theme-accent)" stroke-width="2.5"/>
            <rect x="-3" y="-3" width="6" height="6" fill="currentColor"/>
          </g>
          <line x1="114" y1="13" x2="172" y2="13" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
        </svg>`,
      codeEmblemSvg: `
        <svg viewBox="0 0 64 64" class="theme-emblem" aria-hidden="true">
          <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3.5"/>
          <polygon points="32,12 49,22 49,42 32,52 15,42 15,22" fill="none" stroke="var(--theme-accent)" stroke-width="2.2"/>
          <rect x="25" y="25" width="14" height="14" rx="2" fill="currentColor"/>
        </svg>`,
      borderClass: 'border-blocky',
    },

    minecraft: {
      id: 'minecraft',
      name: 'Voxel / Craft',
      tagline: 'Isometric cubes, pixel hearts & crafting vibe',
      defaults: {
        headline: 'CRAFT & PLAY!',
        subheadline: 'Rare loot drop waiting inside',
        badgeText: 'GAMER GIFT CODE',
        redeemHint: 'Redeem your code online',
      },
      fontFamily: "'Consolas', 'Courier New', monospace",
      displayFont: "'Impact', 'Arial Black', sans-serif",
      palette: {
        ink: '#172116',
        accent: '#15803d',
        accent2: '#0284c7',
        accentSoft: 'rgba(21, 128, 61, 0.18)',
        panelTint: 'rgba(21, 128, 61, 0.07)',
        muted: '#2f4a2c',
        border: '#15803d',
      },
      monoPalette: MONO_PALETTE,
      inkSaverPalette: INK_SAVER_PALETTE,
      coverArtSvg: `
        <svg viewBox="0 0 220 140" class="theme-art" aria-hidden="true">
          <!-- Isometric voxel cube -->
          <g transform="translate(110 70)" stroke="currentColor" stroke-width="3" stroke-linejoin="round">
            <polygon points="0,-42 38,-20 0,2 -38,-20" fill="var(--theme-accent-soft)"/>
            <polygon points="-38,-20 0,2 0,44 -38,22" fill="none"/>
            <polygon points="38,-20 0,2 0,44 38,22" fill="var(--theme-accent-soft)" fill-opacity="0.5"/>
            <polyline points="-22,-11 0,2 22,-11" fill="none" stroke="var(--theme-accent)" stroke-width="2"/>
          </g>
          <!-- Pixel blocks -->
          <rect x="28" y="34" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <rect x="42" y="48" width="14" height="14" fill="var(--theme-accent)"/>
          <rect x="174" y="34" width="14" height="14" fill="var(--theme-accent)"/>
          <rect x="160" y="92" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"/>
        </svg>`,
      messageDividerSvg: `
        <svg viewBox="0 0 180 26" class="theme-divider" aria-hidden="true">
          <line x1="12" y1="13" x2="70" y2="13" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 5"/>
          <rect x="83" y="6" width="14" height="14" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="2.2"/>
          <line x1="110" y1="13" x2="168" y2="13" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 5"/>
        </svg>`,
      codeEmblemSvg: `
        <svg viewBox="0 0 64 64" class="theme-emblem" aria-hidden="true">
          <!-- Diamond gem -->
          <polygon points="32,6 56,26 32,58 8,26" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/>
          <polyline points="8,26 56,26" stroke="var(--theme-accent)" stroke-width="2.2"/>
          <polyline points="20,26 32,6 44,26 32,58 20,26" fill="none" stroke="currentColor" stroke-width="2"/>
        </svg>`,
      borderClass: 'border-pixel',
    },

    holiday: {
      id: 'holiday',
      name: 'Festive Winter',
      tagline: 'Snowflakes, evergreen pines & holiday stars',
      defaults: {
        headline: 'MERRY & BRIGHT!',
        subheadline: 'A festive gift is tucked inside',
        badgeText: 'HOLIDAY GIFT CODE',
        redeemHint: 'Redeem at roblox.com/redeem',
      },
      fontFamily: "'Georgia', 'Times New Roman', serif",
      displayFont: "'Georgia', 'Times New Roman', serif",
      palette: {
        ink: '#14291d',
        accent: '#b91c1c',
        accent2: '#15803d',
        accentSoft: 'rgba(185, 28, 28, 0.16)',
        panelTint: 'rgba(21, 128, 61, 0.07)',
        muted: '#1e462e',
        border: '#15803d',
      },
      monoPalette: MONO_PALETTE,
      inkSaverPalette: INK_SAVER_PALETTE,
      coverArtSvg: `
        <svg viewBox="0 0 220 140" class="theme-art" aria-hidden="true">
          <g transform="translate(110 70)" stroke="currentColor" stroke-width="3" stroke-linecap="round">
            <line x1="0" y1="-44" x2="0" y2="44"/>
            <line x1="-38" y1="-22" x2="38" y2="22"/>
            <line x1="-38" y1="22" x2="38" y2="-22"/>
            <polyline points="-10,-32 0,-22 10,-32" fill="none" stroke="var(--theme-accent)"/>
            <polyline points="-10,32 0,22 10,32" fill="none" stroke="var(--theme-accent)"/>
            <polyline points="-30,-8 -20,-12 -22,-22" fill="none" stroke="var(--theme-accent)"/>
            <polyline points="30,8 20,12 22,22" fill="none" stroke="var(--theme-accent)"/>
            <polyline points="-30,8 -20,12 -22,22" fill="none" stroke="var(--theme-accent)"/>
            <polyline points="30,-8 20,-12 22,-22" fill="none" stroke="var(--theme-accent)"/>
            <circle cx="0" cy="0" r="9" fill="var(--theme-accent-soft)" stroke="var(--theme-accent)" stroke-width="2.5"/>
          </g>
          <g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <polygon points="36,88 24,112 48,112"/>
            <polygon points="36,74 27,92 45,92"/>
            <polygon points="184,88 172,112 196,112"/>
            <polygon points="184,74 175,92 193,92"/>
          </g>
          <path d="M40 28 L43 36 L51 39 L43 42 L40 50 L37 42 L29 39 L37 36 Z" fill="var(--theme-accent)"/>
          <path d="M180 28 L183 36 L191 39 L183 42 L180 50 L177 42 L169 39 L177 36 Z" fill="var(--theme-accent)"/>
        </svg>`,
      messageDividerSvg: `
        <svg viewBox="0 0 180 26" class="theme-divider" aria-hidden="true">
          <line x1="10" y1="13" x2="72" y2="13" stroke="currentColor" stroke-width="1.5"/>
          <path d="M90 3 L93 10 L100 13 L93 16 L90 23 L87 16 L80 13 L87 10 Z" fill="var(--theme-accent)"/>
          <line x1="108" y1="13" x2="170" y2="13" stroke="currentColor" stroke-width="1.5"/>
        </svg>`,
      codeEmblemSvg: `
        <svg viewBox="0 0 64 64" class="theme-emblem" aria-hidden="true">
          <rect x="12" y="26" width="40" height="30" rx="3" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3"/>
          <rect x="9" y="18" width="46" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="3"/>
          <line x1="32" y1="18" x2="32" y2="56" stroke="var(--theme-accent)" stroke-width="3.5"/>
          <path d="M32 18 C22 6, 14 14, 24 18" fill="none" stroke="var(--theme-accent)" stroke-width="3"/>
          <path d="M32 18 C42 6, 50 14, 40 18" fill="none" stroke="var(--theme-accent)" stroke-width="3"/>
        </svg>`,
      borderClass: 'border-festive',
    },

    arcade: {
      id: 'arcade',
      name: 'Retro Arcade',
      tagline: 'Gamepad, pixel sparks & LEVEL UP energy',
      defaults: {
        headline: 'LEVEL UP!',
        subheadline: 'Player 1 — unfold for your power-up',
        badgeText: 'POWER-UP CODE',
        redeemHint: 'Redeem at roblox.com/redeem',
      },
      fontFamily: "'Consolas', 'Courier New', monospace",
      displayFont: "'Impact', 'Arial Black', sans-serif",
      palette: {
        ink: '#1b1433',
        accent: '#7c3aed',
        accent2: '#db2777',
        accentSoft: 'rgba(124, 58, 237, 0.18)',
        panelTint: 'rgba(219, 39, 119, 0.06)',
        muted: '#3b2c66',
        border: '#7c3aed',
      },
      monoPalette: MONO_PALETTE,
      inkSaverPalette: INK_SAVER_PALETTE,
      coverArtSvg: `
        <svg viewBox="0 0 220 140" class="theme-art" aria-hidden="true">
          <g transform="translate(110 72)">
            <rect x="-56" y="-26" width="112" height="52" rx="22" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="4"/>
            <path d="M-36 -6 H-28 V-14 H-20 V-6 H-12 V2 H-20 V10 H-28 V2 H-36 Z" fill="currentColor"/>
            <circle cx="24" cy="-8" r="6" fill="var(--theme-accent)"/>
            <circle cx="38" cy="4" r="6" fill="currentColor"/>
            <circle cx="14" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="2.5"/>
            <rect x="-4" y="6" width="10" height="4" rx="2" fill="currentColor"/>
          </g>
          <rect x="34" y="24" width="8" height="8" fill="var(--theme-accent)"/>
          <rect x="178" y="24" width="8" height="8" fill="var(--theme-accent)"/>
          <rect x="44" y="110" width="6" height="6" fill="currentColor"/>
          <rect x="170" y="110" width="6" height="6" fill="currentColor"/>
        </svg>`,
      messageDividerSvg: `
        <svg viewBox="0 0 180 26" class="theme-divider" aria-hidden="true">
          <line x1="12" y1="13" x2="66" y2="13" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 4"/>
          <polygon points="90,4 95,12 104,13 96,18 98,25 90,20 82,25 84,18 76,13 85,12" fill="var(--theme-accent)"/>
          <line x1="114" y1="13" x2="168" y2="13" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 4"/>
        </svg>`,
      codeEmblemSvg: `
        <svg viewBox="0 0 64 64" class="theme-emblem" aria-hidden="true">
          <circle cx="32" cy="32" r="26" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3.5"/>
          <polygon points="35,12 18,35 30,35 27,52 46,29 34,29" fill="var(--theme-accent)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        </svg>`,
      borderClass: 'border-pixel',
    },

    space: {
      id: 'space',
      name: 'Space Explorer',
      tagline: 'Rocket launch, ringed planet & starlight',
      defaults: {
        headline: 'BLAST OFF!',
        subheadline: 'Mission reward sealed inside',
        badgeText: 'GALACTIC CODE',
        redeemHint: 'Redeem at roblox.com/redeem',
      },
      fontFamily: "'Segoe UI', 'Trebuchet MS', sans-serif",
      displayFont: "'Trebuchet MS', 'Arial Black', sans-serif",
      palette: {
        ink: '#0f1f38',
        accent: '#0284c7',
        accent2: '#4f46e5',
        accentSoft: 'rgba(2, 132, 199, 0.18)',
        panelTint: 'rgba(79, 70, 229, 0.07)',
        muted: '#25436e',
        border: '#0284c7',
      },
      monoPalette: MONO_PALETTE,
      inkSaverPalette: INK_SAVER_PALETTE,
      coverArtSvg: `
        <svg viewBox="0 0 220 140" class="theme-art" aria-hidden="true">
          <ellipse cx="110" cy="72" rx="76" ry="30" fill="none" stroke="currentColor" stroke-opacity="0.3" stroke-width="2" stroke-dasharray="5 5" transform="rotate(-12 110 72)"/>
          <g transform="translate(110 68) rotate(24)">
            <path d="M0 -36 C16 -18, 16 10, 12 24 H-12 C-16 10, -16 -18, 0 -36 Z" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3.5"/>
            <circle cx="0" cy="-6" r="7" fill="none" stroke="var(--theme-accent)" stroke-width="3"/>
            <path d="M-12 12 L-22 26 L-10 24 Z" fill="currentColor"/>
            <path d="M12 12 L22 26 L10 24 Z" fill="currentColor"/>
            <path d="M-6 26 Q0 42 6 26" fill="none" stroke="var(--theme-accent)" stroke-width="3"/>
          </g>
          <g transform="translate(42 40)">
            <circle cx="0" cy="0" r="10" fill="none" stroke="currentColor" stroke-width="2.5"/>
            <ellipse cx="0" cy="0" rx="18" ry="5" fill="none" stroke="var(--theme-accent)" stroke-width="2" transform="rotate(-20)"/>
          </g>
          <circle cx="176" cy="36" r="3" fill="currentColor"/>
          <circle cx="186" cy="96" r="4" fill="var(--theme-accent)"/>
          <circle cx="38" cy="102" r="3" fill="currentColor"/>
        </svg>`,
      messageDividerSvg: `
        <svg viewBox="0 0 180 26" class="theme-divider" aria-hidden="true">
          <line x1="10" y1="13" x2="70" y2="13" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 4"/>
          <circle cx="90" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
          <ellipse cx="90" cy="13" rx="13" ry="4" fill="none" stroke="var(--theme-accent)" stroke-width="1.8" transform="rotate(-15 90 13)"/>
          <line x1="110" y1="13" x2="170" y2="13" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 4"/>
        </svg>`,
      codeEmblemSvg: `
        <svg viewBox="0 0 64 64" class="theme-emblem" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3" stroke-dasharray="6 3"/>
          <polygon points="32,12 37,25 51,26 40,35 43,49 32,41 21,49 24,35 13,26 27,25" fill="none" stroke="var(--theme-accent)" stroke-width="3" stroke-linejoin="round"/>
        </svg>`,
      borderClass: 'border-double',
    },

    birthday: {
      id: 'birthday',
      name: 'Birthday Bash',
      tagline: 'Balloons, bunting & confetti celebration',
      defaults: {
        headline: 'HAPPY BIRTHDAY!',
        subheadline: 'Unfold your birthday surprise',
        badgeText: 'BIRTHDAY GIFT CODE',
        redeemHint: 'Redeem at roblox.com/redeem',
      },
      fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif",
      displayFont: "'Trebuchet MS', 'Arial Black', sans-serif",
      palette: {
        ink: '#291538',
        accent: '#ea580c',
        accent2: '#9333ea',
        accentSoft: 'rgba(234, 88, 12, 0.18)',
        panelTint: 'rgba(147, 51, 234, 0.06)',
        muted: '#582e75',
        border: '#9333ea',
      },
      monoPalette: MONO_PALETTE,
      inkSaverPalette: INK_SAVER_PALETTE,
      coverArtSvg: `
        <svg viewBox="0 0 220 140" class="theme-art" aria-hidden="true">
          <g stroke="currentColor" stroke-width="3" fill="var(--theme-accent-soft)">
            <ellipse cx="74" cy="58" rx="22" ry="28"/>
            <ellipse cx="146" cy="58" rx="22" ry="28"/>
            <ellipse cx="110" cy="46" rx="25" ry="32" stroke="var(--theme-accent)"/>
          </g>
          <g stroke="currentColor" stroke-width="2" fill="none">
            <path d="M74 86 Q82 108 106 126"/>
            <path d="M110 78 Q110 104 110 126"/>
            <path d="M146 86 Q138 108 114 126"/>
          </g>
          <circle cx="36" cy="36" r="4" fill="var(--theme-accent)"/>
          <circle cx="184" cy="40" r="4" fill="var(--theme-accent)"/>
          <rect x="38" y="88" width="8" height="8" fill="currentColor" transform="rotate(25 42 92)"/>
          <rect x="176" y="86" width="8" height="8" fill="currentColor" transform="rotate(-25 180 90)"/>
        </svg>`,
      messageDividerSvg: `
        <svg viewBox="0 0 180 26" class="theme-divider" aria-hidden="true">
          <polyline points="12,8 30,20 48,8 66,20 84,8 102,20 120,8 138,20 156,8 168,16" fill="none" stroke="var(--theme-accent)" stroke-width="2.2"/>
        </svg>`,
      codeEmblemSvg: `
        <svg viewBox="0 0 64 64" class="theme-emblem" aria-hidden="true">
          <polygon points="10,48 14,20 26,32 32,14 38,32 50,20 54,48" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/>
          <line x1="10" y1="53" x2="54" y2="53" stroke="var(--theme-accent)" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`,
      borderClass: 'border-dashed-frame',
    },

    kawaii: {
      id: 'kawaii',
      name: 'Cozy Sparkle',
      tagline: 'Smiling star, sparkles & playful charm',
      defaults: {
        headline: 'YAY! FOR YOU!',
        subheadline: 'Something super cute is inside',
        badgeText: 'MAGIC GIFT CODE',
        redeemHint: 'Redeem your special code online',
      },
      fontFamily: "'Segoe UI', 'Trebuchet MS', sans-serif",
      displayFont: "'Trebuchet MS', 'Segoe UI', sans-serif",
      palette: {
        ink: '#36143b',
        accent: '#db2777',
        accent2: '#9333ea',
        accentSoft: 'rgba(219, 39, 119, 0.17)',
        panelTint: 'rgba(219, 39, 119, 0.06)',
        muted: '#6b2c75',
        border: '#db2777',
      },
      monoPalette: MONO_PALETTE,
      inkSaverPalette: INK_SAVER_PALETTE,
      coverArtSvg: `
        <svg viewBox="0 0 220 140" class="theme-art" aria-hidden="true">
          <!-- Cute smiling star -->
          <g transform="translate(110 70)">
            <polygon points="0,-44 13,-15 44,-11 21,10 27,41 0,25 -27,41 -21,10 -44,-11 -13,-15" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/>
            <circle cx="-10" cy="-2" r="3" fill="currentColor"/>
            <circle cx="10" cy="-2" r="3" fill="currentColor"/>
            <path d="M-6 7 Q0 14 6 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          </g>
          <path d="M44 36 L47 44 L55 47 L47 50 L44 58 L41 50 L33 47 L41 44 Z" fill="var(--theme-accent)"/>
          <path d="M176 82 L179 90 L187 93 L179 96 L176 104 L173 96 L165 93 L173 90 Z" fill="var(--theme-accent)"/>
          <circle cx="176" cy="36" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
          <circle cx="42" cy="98" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
        </svg>`,
      messageDividerSvg: `
        <svg viewBox="0 0 180 26" class="theme-divider" aria-hidden="true">
          <line x1="14" y1="13" x2="72" y2="13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M90 20 C80 12, 80 5, 86 6 C89 6.5, 90 9, 90 9 C90 9, 91 6.5, 94 6 C100 5, 100 12, 90 20 Z" fill="var(--theme-accent)"/>
          <line x1="108" y1="13" x2="166" y2="13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`,
      codeEmblemSvg: `
        <svg viewBox="0 0 64 64" class="theme-emblem" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="3"/>
          <path d="M32 45 C18 35, 18 22, 26 22 C30 22, 32 26, 32 26 C32 26, 34 22, 38 22 C46 22, 46 35, 32 45 Z" fill="var(--theme-accent)"/>
        </svg>`,
      borderClass: 'border-dashed-frame',
    },

    minimal: {
      id: 'minimal',
      name: 'Minimalist Luxe',
      tagline: 'Clean geometric frame — timeless on thick paper',
      defaults: {
        headline: 'A GIFT FOR YOU',
        subheadline: 'Unfold to reveal your code',
        badgeText: 'GIFT VOUCHER',
        redeemHint: 'Redeem online with the code below',
      },
      fontFamily: "'Georgia', 'Times New Roman', serif",
      displayFont: "'Georgia', 'Times New Roman', serif",
      palette: {
        ink: '#161616',
        accent: '#9a6b26',
        accent2: '#334155',
        accentSoft: 'rgba(154, 107, 38, 0.14)',
        panelTint: 'rgba(154, 107, 38, 0.05)',
        muted: '#334155',
        border: '#9a6b26',
      },
      monoPalette: MONO_PALETTE,
      inkSaverPalette: INK_SAVER_PALETTE,
      coverArtSvg: `
        <svg viewBox="0 0 220 140" class="theme-art" aria-hidden="true">
          <polygon points="110,16 164,70 110,124 56,70" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="2.5"/>
          <polygon points="110,28 152,70 110,112 68,70" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <polygon points="110,54 126,70 110,86 94,70" fill="currentColor"/>
          <line x1="20" y1="70" x2="46" y2="70" stroke="currentColor" stroke-width="1.5"/>
          <line x1="174" y1="70" x2="200" y2="70" stroke="currentColor" stroke-width="1.5"/>
        </svg>`,
      messageDividerSvg: `
        <svg viewBox="0 0 180 26" class="theme-divider" aria-hidden="true">
          <line x1="14" y1="13" x2="78" y2="13" stroke="currentColor" stroke-width="1.2"/>
          <polygon points="90,6 97,13 90,20 83,13" fill="currentColor"/>
          <line x1="102" y1="13" x2="166" y2="13" stroke="currentColor" stroke-width="1.2"/>
        </svg>`,
      codeEmblemSvg: `
        <svg viewBox="0 0 64 64" class="theme-emblem" aria-hidden="true">
          <polygon points="32,8 56,32 32,56 8,32" fill="var(--theme-accent-soft)" stroke="currentColor" stroke-width="2.5"/>
          <circle cx="32" cy="32" r="7" fill="currentColor"/>
        </svg>`,
      borderClass: 'border-double',
    },
  });

  function listThemes() {
    return Object.values(THEMES);
  }

  function getThemeById(id) {
    return THEMES[id] || THEMES.roblox;
  }

  return {
    THEMES,
    listThemes,
    getThemeById,
  };
});
