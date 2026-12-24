# GiftCardComposer

> **Free, 100% private, offline-capable printable foldable gift card studio** — built for home laser & inkjet printers, colored cardstock, and duplex alignment without paywalls, watermarks, or cloud accounts.

**Live App (GitHub Pages):** https://vespassassina.github.io/GiftCardComposer/

---

## Why GiftCardComposer?

Most online card makers (Canva, Adobe Express, Etsy templates) suffer from the same frustrations:
- **Paywalls & watermarks** after you finish designing.
- **Cloud accounts** — nobody wants to paste a real \$50 Roblox, Steam, or Amazon gift code onto someone else's server.
- **Colored cardstock guesswork** — printers can't print white ink, and simulated paper colors waste toner if not stripped at print time.
- **Duplex misalignment nightmares** — home laser printers commonly shift Page 2 by 1–5 mm on heavy cardstock.

**GiftCardComposer** runs 100% in your browser with **zero dependencies** and solves all four out of the box.

---

## Features

### 4 Simple, No-Glue Foldable Structures
| Fold Style | Best For | Size | How It Works |
|---|---|---|---|
| **3-Face Z-Fold** | Single-sided printing | 255 × 135 mm | Accordion fold: Cover stays visible outside while Greeting & Secret Code stay enclosed face-to-face inside. |
| **Double-Door Gate Fold** | Dramatic reveal | 252 × 135 mm | Two front doors swing open from the center to reveal a panoramic greeting & code stage. |
| **Classic C-Fold Brochure** | Duplex printing | 255 × 135 mm | Traditional 3-panel letter fold with full front/back outer art when Duplex is enabled. |
| **Origami Diamond Envelope** | Fun tactile origami | 168 × 168 mm | 4 numbered corner flaps fold inward to lock the secret code inside — zero glue required! |

### 18 One-Click Quick-Start Presets (Smörgåsbord)
Browse by category (**Gaming**, **Holidays**, **Experiences & IOU**, **Shopping & Creative**) and click any preset to instantly configure matching theme, fold structure, cardstock color, headline, greeting, and redeem instructions (with a toggle to preserve your already-pasted secret code!):
- **Gaming**: Roblox Robux Drop, Minecraft Minecoins, Steam Wallet Quest, Nintendo eShop Pass, PlayStation / Xbox Pass, V-Bucks Supply Drop
- **Holidays & Milestones**: Christmas Morning, Birthday Bash VIP, Graduation Blast-Off, Thank You / Teacher
- **Experiences & IOU Vouchers** *(no store code needed!)*: Movie Night + Popcorn, Ice Cream Date Pass, Stay Up Late Pass, Coffee & Pastry On Me, Adventure Day-Trip
- **Shopping & Creative**: Amazon Wishlist Pick, Brick & Toy Store Spree, Color-In Origami Card

### 8 Hand-Crafted Vector SVG Themes
- **Roblox / Blocky** • **Voxel / Craft** • **Festive Winter** • **Retro Arcade** • **Space Explorer** • **Birthday Bash** • **Cozy Sparkle** • **Minimalist Luxe**

### Laser & Cardstock Print Engine
- **3 Print Modes**:
  - **B&W Laser (High-Contrast)** — crisp black linework & typography engineered for grey, kraft, or pastel cardstock.
  - **Full Color (Laser / Inkjet)** — rich saturated palettes simulated with `multiply` blending over your paper color.
  - **Ink-Saver Outline** — ultra-lean strokes that save toner and double as a color-in card for kids.
- **Paper Color Simulator**: Preview on 10 realistic cardstock colors (or any custom hex) with automatic dark-paper contrast warnings. The simulated background is **never printed**.
- **Duplex (Double-Sided) Engine**:
  - Toggle **2-Sided Duplex** to generate matching outer cover / geometric back-pattern pages.
  - **Flip-Edge Selector** (`Short-Edge` vs `Long-Edge` auto-180° rotation).
  - **Back-Side Calibration Nudge (`-8 mm` to `+8 mm` X/Y)** to compensate for home laser printer duplex drift.
  - **Manual Duplex Buttons** (`Print Page 1 Only` / `Print Page 2 Only`) for heavy cardstock through your bypass tray.
- **Built-In Craft Helpers**:
  - **Interactive 3D Unfold Preview** so you can test the reveal before wasting cardstock.
  - **Trim-Margin Crop Marks & Fold Labels** (disappear cleanly once cut).
  - **50 mm Calibration Ruler** in the trim margin to verify true 100% print scale.
  - **Scratch-Off Sticker Frame** toggle sized for standard 25 × 50 mm (1" × 2") peel-and-stick scratch-off labels.

---

## Laser Printer Tips (Heavy Grey / Colored Cardstock)
1. Set your browser print dialog **Scale** to **100% / Actual Size** (disable *Fit to page*).
2. Use the printer's **Manual / Bypass Tray** and snug the paper guides gently against the cardstock.
3. In printer properties, set Media Type to **Heavy / Cardstock** (slows rollers & raises fuser heat so toner bonds cleanly).
4. For **Duplex** on heavy cardstock (>180 gsm), use **Manual Duplex** (`Print Page 1 Only` → flip manually → `Print Page 2 Only`) and dial in the **X/Y Nudge** if your printer shifts by 1–3 mm.

---

## Local Development & Tests

No build step or `npm install` required!

- **Run offline**: Double-click `index.html` in any modern browser.
- **Run unit tests** (Node 18+):
  ```bash
  node --test tests/card.test.js
  ```

---

## Roadmap & Ideas
- [ ] Optional offline QR code generator for instant redeem links
- [ ] Custom photo / sticker upload on the Cover panel
- [ ] SVG / DXF dieline export for Cricut & Silhouette cutting machines
- [ ] Shareable template URLs (theme + layout only, never the secret code!)

---

## License
MIT — free to use, fork, and share.
