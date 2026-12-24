'use strict';

/**
 * Smörgåsbord of ready-to-print gift card & voucher presets.
 * Covers Gaming, Holidays, Experiences/IOU Vouchers, and Shopping/Creative.
 * Every preset references valid themeId, foldStyle, and paperColor values.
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
    root.GiftCardPresets = exportsObj;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (model) {
  const { createCardState } = model;

  const PRESET_CATEGORIES = Object.freeze([
    { id: 'all', label: 'All' },
    { id: 'gaming', label: 'Gaming' },
    { id: 'holidays', label: 'Holidays' },
    { id: 'experiences', label: 'Experiences & IOU' },
    { id: 'shopping', label: 'Shopping & Creative' },
  ]);

  const PRESETS = Object.freeze([
    // --- GAMING ---
    {
      id: 'roblox-robux',
      name: 'Roblox Robux Drop',
      category: 'gaming',
      tag: 'Gaming • Z-Fold',
      patch: {
        themeId: 'roblox',
        foldStyle: 'z-fold',
        printMode: 'mono-laser',
        paperColor: '#b8bcc2',
        headline: 'ROBUX DROP!',
        subheadline: 'Unfold to claim your loot',
        greeting: 'Have an awesome time building, exploring, and leveling up your favorite worlds!',
        badgeText: 'ROBLOX GIFT CODE',
        redeemHint: 'Redeem at roblox.com/redeem',
        code: 'RI12-3456-7890',
      },
    },
    {
      id: 'minecraft-minecoins',
      name: 'Minecraft Minecoins',
      category: 'gaming',
      tag: 'Gaming • Z-Fold',
      patch: {
        themeId: 'minecraft',
        foldStyle: 'z-fold',
        printMode: 'mono-laser',
        paperColor: '#c8b496',
        headline: 'RARE LOOT DROP!',
        subheadline: 'Open your crafting chest inside',
        greeting: 'Time for new worlds, skins, and epic builds. Dig deep and have a blast!',
        badgeText: 'MINECOINS CODE',
        redeemHint: 'Redeem at minecraft.net/redeem',
        code: 'MC99-CRAFT-2026',
      },
    },
    {
      id: 'steam-wallet',
      name: 'Steam Wallet Quest',
      category: 'gaming',
      tag: 'Gaming • Gate-Fold',
      patch: {
        themeId: 'arcade',
        foldStyle: 'gate-fold',
        printMode: 'mono-laser',
        paperColor: '#b8bcc2',
        headline: 'NEW QUEST!',
        subheadline: 'Open the gates to your next game',
        greeting: 'Pick something awesome from your wishlist and enjoy hours of adventure!',
        badgeText: 'STEAM WALLET CODE',
        redeemHint: 'Redeem in Steam -> Activate Wallet Code',
        code: 'STM1A-2B3C4-5D6E7',
      },
    },
    {
      id: 'nintendo-eshop',
      name: 'Nintendo eShop Pass',
      category: 'gaming',
      tag: 'Gaming • Z-Fold',
      patch: {
        themeId: 'arcade',
        foldStyle: 'z-fold',
        printMode: 'color',
        paperColor: '#f2eadc',
        headline: 'PLAYER 1 READY!',
        subheadline: 'Power-up waiting inside',
        greeting: 'Grab a new game, DLC, or indie gem on the Nintendo eShop. Game on!',
        badgeText: 'NINTENDO eSHOP',
        redeemHint: 'Redeem at ec.nintendo.com/redeem',
        code: 'E012-3456-7890-ABCD',
      },
    },
    {
      id: 'console-pass',
      name: 'PlayStation / Xbox Pass',
      category: 'gaming',
      tag: 'Gaming • Gate-Fold',
      patch: {
        themeId: 'space',
        foldStyle: 'gate-fold',
        printMode: 'mono-laser',
        paperColor: '#acc2d6',
        headline: 'LEVEL UP PASS!',
        subheadline: 'Next-gen mission unlocked',
        greeting: 'Unlock new worlds, co-op nights, and your next favorite title!',
        badgeText: 'CONSOLE GIFT CODE',
        redeemHint: 'Redeem in your Console Store',
        code: 'XXXX-YYYY-ZZZZ',
      },
    },
    {
      id: 'fortnite-vbucks',
      name: 'V-Bucks Supply Drop',
      category: 'gaming',
      tag: 'Gaming • Origami',
      patch: {
        themeId: 'roblox',
        foldStyle: 'diamond-origami',
        printMode: 'mono-laser',
        paperColor: '#a9baa6',
        headline: 'SUPPLY DROP!',
        subheadline: 'Unfold all 4 flaps to claim',
        greeting: 'Drop in, grab your Battle Pass or favorite skin, and go for the Victory Royale!',
        badgeText: 'V-BUCKS CODE',
        redeemHint: 'Redeem at fortnite.com/vbuckscard',
        code: 'VBUCK-1234-5678',
      },
    },

    // --- HOLIDAYS & OCCASIONS ---
    {
      id: 'christmas-morning',
      name: 'Christmas Morning',
      category: 'holidays',
      tag: 'Holiday • Gate-Fold',
      patch: {
        themeId: 'holiday',
        foldStyle: 'gate-fold',
        printMode: 'color',
        paperColor: '#f2eadc',
        headline: 'MERRY CHRISTMAS!',
        subheadline: 'Open the doors for your holiday surprise',
        greeting: 'Wishing you a cozy, joyful holiday season filled with magic, laughter, and fun!',
        badgeText: 'HOLIDAY GIFT',
        redeemHint: 'Redeem your holiday code online',
        code: 'HOHO-2026-GIFT',
      },
    },
    {
      id: 'birthday-vip',
      name: 'Birthday Bash VIP',
      category: 'holidays',
      tag: 'Birthday • Z-Fold',
      patch: {
        themeId: 'birthday',
        foldStyle: 'z-fold',
        printMode: 'color',
        paperColor: '#f2eadc',
        headline: 'HAPPY BIRTHDAY!',
        subheadline: 'Unfold your birthday surprise',
        greeting: 'Another awesome year around the sun! Treat yourself to something you really love!',
        badgeText: 'BIRTHDAY VIP',
        redeemHint: 'Redeem online anytime',
        code: 'BDAY-WISH-2026',
      },
    },
    {
      id: 'graduation-blastoff',
      name: 'Graduation Blast-Off',
      category: 'holidays',
      tag: 'Milestone • C-Fold',
      patch: {
        themeId: 'space',
        foldStyle: 'tri-fold',
        printMode: 'mono-laser',
        paperColor: '#c7c2b8',
        headline: 'BLAST OFF!',
        subheadline: 'So proud of everything you achieved',
        greeting: 'You worked hard and earned this milestone. Here is to your next big adventure!',
        badgeText: 'CONGRATS GIFT',
        redeemHint: 'Enjoy your well-earned reward',
        code: 'GRAD-STAR-2026',
      },
    },
    {
      id: 'teacher-thank-you',
      name: 'Thank You / Teacher',
      category: 'holidays',
      tag: 'Gratitude • C-Fold',
      patch: {
        themeId: 'minimal',
        foldStyle: 'tri-fold',
        printMode: 'mono-laser',
        paperColor: '#f2eadc',
        headline: 'THANK YOU!',
        subheadline: 'A small token of big appreciation',
        greeting: 'Thank you for your kindness, patience, and inspiration all year long. You make a real difference!',
        badgeText: 'APPRECIATION GIFT',
        redeemHint: 'Treat yourself to something nice',
        code: 'THANK-YOU-2026',
      },
    },

    // --- EXPERIENCES & IOU VOUCHERS ---
    {
      id: 'movie-night-pass',
      name: 'Movie Night + Popcorn',
      category: 'experiences',
      tag: 'Voucher • Gate-Fold',
      patch: {
        themeId: 'arcade',
        foldStyle: 'gate-fold',
        printMode: 'mono-laser',
        paperColor: '#c8b496',
        headline: 'MOVIE NIGHT!',
        subheadline: 'VIP Admit One — Your Pick!',
        greeting: 'Good for one movie night of your choice, complete with unlimited popcorn and cozy blankets!',
        badgeText: 'VIP CINEMA PASS',
        redeemHint: 'Hand this ticket to Mom or Dad anytime',
        code: 'UNLIMITED-POPCORN',
      },
    },
    {
      id: 'ice-cream-date',
      name: 'Ice Cream Date Pass',
      category: 'experiences',
      tag: 'Voucher • Origami',
      patch: {
        themeId: 'kawaii',
        foldStyle: 'diamond-origami',
        printMode: 'color',
        paperColor: '#c7bdd6',
        headline: 'SWEET TREAT!',
        subheadline: 'Unfold for a delicious outing',
        greeting: 'Good for one special ice cream date — double scoop, sprinkles, and waffle cone included!',
        badgeText: 'ICE CREAM PASS',
        redeemHint: 'Redeemable at your favorite ice cream shop',
        code: 'DOUBLE-SCOOP-VIP',
      },
    },
    {
      id: 'stay-up-late',
      name: 'Stay Up Late Pass',
      category: 'experiences',
      tag: 'Voucher • Z-Fold',
      patch: {
        themeId: 'space',
        foldStyle: 'z-fold',
        printMode: 'mono-laser',
        paperColor: '#acc2d6',
        headline: 'LATE NIGHT PASS!',
        subheadline: 'Official Bedtime Extension',
        greeting: 'Valid for +1 extra hour past bedtime for games, reading, or stargazing on a weekend night!',
        badgeText: 'GOLDEN TICKET',
        redeemHint: 'Show this card before bedtime!',
        code: 'PLUS-ONE-HOUR',
      },
    },
    {
      id: 'coffee-on-me',
      name: 'Coffee & Pastry On Me',
      category: 'experiences',
      tag: 'Voucher • C-Fold',
      patch: {
        themeId: 'minimal',
        foldStyle: 'tri-fold',
        printMode: 'mono-laser',
        paperColor: '#c8b496',
        headline: 'COFFEE ON ME',
        subheadline: 'Your favorite cup, anytime',
        greeting: 'Take a breather and enjoy your favorite latte, espresso, or pastry — my treat!',
        badgeText: 'CAFE VOUCHER',
        redeemHint: 'Redeem in person or with the code above',
        code: 'LATTE-AND-CROISSANT',
      },
    },
    {
      id: 'adventure-day-trip',
      name: 'Adventure Day-Trip',
      category: 'experiences',
      tag: 'Voucher • Gate-Fold',
      patch: {
        themeId: 'space',
        foldStyle: 'gate-fold',
        printMode: 'color',
        paperColor: '#a9baa6',
        headline: 'ADVENTURE TIME!',
        subheadline: 'Pack your bag — we are going out',
        greeting: 'Good for one surprise day-trip adventure together — zoo, museum, park, or hike of your choice!',
        badgeText: 'EXPLORER PASS',
        redeemHint: 'Pick a sunny weekend to redeem',
        code: 'PACK-YOUR-BAGS',
      },
    },

    // --- SHOPPING & CREATIVE ---
    {
      id: 'amazon-wishlist',
      name: 'Amazon Wishlist Pick',
      category: 'shopping',
      tag: 'Shopping • Z-Fold',
      patch: {
        themeId: 'minimal',
        foldStyle: 'z-fold',
        printMode: 'mono-laser',
        paperColor: '#c7c2b8',
        headline: 'PICK YOUR GIFT!',
        subheadline: 'Something from your wishlist awaits',
        greeting: 'Could not decide on just one thing — so pick your absolute favorite and enjoy!',
        badgeText: 'AMAZON GIFT CODE',
        redeemHint: 'Redeem at amazon.com/gc/redeem',
        code: 'AMZN-1234-567890',
      },
    },
    {
      id: 'lego-builder-spree',
      name: 'Brick & Toy Store Spree',
      category: 'shopping',
      tag: 'Kids • Gate-Fold',
      patch: {
        themeId: 'roblox',
        foldStyle: 'gate-fold',
        printMode: 'color',
        paperColor: '#f2eadc',
        headline: 'BUILD ANYTHING!',
        subheadline: 'Master Builder Shopping Pass',
        greeting: 'Time to pick out your next epic building set! Cannot wait to see what you create.',
        badgeText: 'MASTER BUILDER',
        redeemHint: 'Bring this card on our toy store trip',
        code: 'BRICK-MASTER-PASS',
      },
    },
    {
      id: 'color-in-kids',
      name: 'Color-In Origami Card',
      category: 'shopping',
      tag: 'Ink-Saver • Origami',
      patch: {
        themeId: 'kawaii',
        foldStyle: 'diamond-origami',
        printMode: 'ink-saver',
        paperColor: '#ffffff',
        headline: 'COLOR & UNFOLD!',
        subheadline: 'Grab your markers & make it yours',
        greeting: 'Color in the stars and borders, then unfold all 4 flaps to find your secret surprise inside!',
        badgeText: 'COLOR-IN GIFT',
        redeemHint: 'Unfold to reveal your code',
        code: 'SUPER-ARTIST-CODE',
      },
    },
  ]);

  function listPresets(category) {
    if (!category || category === 'all') return PRESETS.slice();
    return PRESETS.filter((p) => p.category === category);
  }

  function getPresetById(id) {
    return PRESETS.find((p) => p.id === id) || null;
  }

  /**
   * Applies a preset onto an existing card state.
   *
   * Pseudocode:
   * 1. Look up preset by id; if missing, return normalized copy of currentState.
   * 2. Merge currentState + preset.patch.
   * 3. If preserveCode is true and currentState.code is non-empty, keep currentState.code.
   * 4. Preserve recipient & sender names so users don't lose personalization while browsing.
   * 5. Return normalized card state via createCardState.
   */
  function applyPresetToState(currentState, presetId, options) {
    const opts = options || {};
    const preset = getPresetById(presetId);
    if (!preset) return createCardState(currentState);

    const merged = Object.assign({}, currentState, preset.patch);
    if (opts.preserveCode && String(currentState.code || '').trim()) {
      merged.code = currentState.code;
    }
    if (opts.preserveNames !== false) {
      merged.recipient = currentState.recipient;
      merged.sender = currentState.sender;
    }
    return createCardState(merged);
  }

  return {
    PRESET_CATEGORIES,
    PRESETS,
    listPresets,
    getPresetById,
    applyPresetToState,
  };
});
