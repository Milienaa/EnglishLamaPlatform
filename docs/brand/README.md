# EnglishLama · Brand identity (brand book)

> **Status:** approved by the owner on 2026-12-16. Style: **Calm Night → Moonstone**.
> This document is the source of truth for the identity. The code follows it: `src/styles/tokens.css` (colors, fonts) and `src/i18n.js` (interface copy, voice).
> If something here changes, update the tokens and copy in the code too, and vice versa.

---

## 1. Who we are

**EnglishLama** is an English language school from Kremenchuk (groups and one-to-one lessons, children and adults) and an online self-study platform from A1 to B1.

| | |
|---|---|
| Instagram | [@englishlama.course](https://www.instagram.com/englishlama.course/) |
| Website | englishlama01.wixsite.com/englishlama |
| Brand promise | «Підкори світ англійської з нами» / «[ долай бар'єр ]» |
| Logo tagline | «відчуй любов і комфорт з нами» (EN: *feel love and comfort with us*) |
| Mascot | a white llama meditating, with a heart in a speech bubble |

**Brand essence:** calm and care instead of pressure. Learning English should feel like a cosy evening, not an exam.
Design makes up 90% of the experience: people should *want* to come back.

---

## 2. Logo

Source: `docs/curriculum/EnglishLama.ai` (vector, Illustrator/PDF, 250×150 pt).
Exported for the web in `assets/brand/`:

| File | What it is | Where it's used |
|---|---|---|
| `englishlama-logo.svg` | Horizontal lockup ENGLISH/LAMA + llama, **white**, transparent background | Platform header (on a black tile) |
| `englishlama-logo-square.svg` | Square crop of the full logo on `#1D1D1B` | Avatars, social media, favicon |
| `llama.svg` | Llama alone, transparent background | Platform illustrations (mascot) |
| `llama-square-dark.svg` | Llama on a black square | Social media, stickers |

### Logo rules
- **One format only:** a white logo on black `#1D1D1B`, **in both themes** (light and dark). Never recolor it, never put it on a light background, never make a "dark version".
- In the interface the logo sits on a black tile (`--brand-black`, radius `--radius-sm`) with clear space of at least 5–12 px.
- Minimum lockup height: 32 px (mobile), 40 px (desktop).
- Never stretch it, add shadows, outlines or effects, or replace the font.
- The llama is the brand character. It can appear on its own in illustrations (plan card, next lesson, results screen, onboarding).

---

## 3. Colour: Moonstone palette

**Only six roles per theme.** No blue, green, orange or other extra colours.
Lines, hover states and sunken surfaces are mixed from these six (`color-mix`); they are not new colours.

### Dark theme (default)

| Role | Token | HEX | Use |
|---|---|---|---|
| Background | `--paper` | `#171614` | Page background |
| Surface | `--surface` | `#21201E` | Cards, panels, fields |
| Ink | `--ink` | `#E9E8E5` | Main text, headings |
| Muted | `--ink-muted` | `#A6A4A1` | Secondary text, captions |
| Accent | `--accent` | `#E58DA5` | Main buttons, progress, active state, «correct» |
| Accent soft | `--accent-soft` | `#372428` | Soft background: next lesson, instructions, «correct» feedback |
| Text on accent | `--on-accent` | `#171614` | Dark text on pink buttons |

### Light theme

| Role | Token | HEX |
|---|---|---|
| Background | `--paper` | `#F4F2EF` |
| Surface | `--surface` | `#FCFCFA` |
| Ink | `--ink` | `#2D2B28` |
| Muted | `--ink-muted` | `#686662` |
| Accent | `--accent` | `#A54564` |
| Accent soft | `--accent-soft` | `#FDDFE5` |
| Text on accent | `--on-accent` | `#FFFFFF` |

**Brand black** `--brand-black: #1D1D1B` is used only behind the logo.

### Derived values (not new colours)
- `--line` = ink at 13% (borders, dividers)
- `--line-strong` = ink 55% mixed with paper (field and outline borders)
- `--surface-sunken` = ink 6% over paper (card footers, inactive elements)
- `--accent-hover` = accent 86% mixed with ink

### Contrast (WCAG 2.1, all ≥ 4.5:1)
- Light: ink/bg 12.6 · muted/bg 5.1 · muted/soft 4.6 · accent/bg 5.2 · accent/soft 4.6 · white/accent 5.8
- Dark: ink/bg 14.8 · muted/bg 7.3 · accent/bg 7.5 · text/accent 7.5

### Calm-contrast principles
- No big black banners on a light page. Highlighted blocks use `surface` or `accent-soft`, not a dark fill.
- One accent per screen area: a single main button (accent); the rest are outline or soft.
- «Correct» and «wrong» never use green and red:
  - **Correct:** `accent-soft` fill + `accent` border + ✓.
  - **Wrong:** neutral fill + **dashed** muted border + strikethrough / ✗. Never rely on colour alone.

---

## 4. Typography

| Role | Font | Where |
|---|---|---|
| Display / headings / numbers | **Unbounded** 500–700 | H1–H3, card titles, statistics |
| Body / UI | **Manrope** 400–800 | Text, buttons, navigation, forms |
| Voice / tagline | **PT Serif** *italic* | Brand voice lines, footer tagline |
| Phonetics (functional exception) | Charis SIL | IPA transcription only |

All four support Cyrillic. They are loaded from Google Fonts.
Scale (desktop → mobile): display-xl 52→34 · display-lg 38→28 · heading-lg 28→22 · heading-md 22 · heading-sm 18 · body 16 · body-sm 14 · label 13 (uppercase, +6% tracking).

---

## 5. Voice and tone

**Character:** calm, warm, supportive. Short sentences. No pressure, no fear of mistakes, no exclamation marks in every line.
We speak to the learner informally and kindly in the brand's voice lines (UA «ти»). In the UI instructions we use the polite «ви» in Ukrainian.

### Approved key lines (app voice)

| Moment | English | Українська |
|---|---|---|
| Lesson start / encouragement | **Breathe. You can do this.** | **Видихни. У тебе вийде.** |
| Mistake / «almost» | **Almost. Every try counts.** | **Майже. Кожна спроба важлива.** |
| Success / lesson finished | **Barrier broken. Keep going.** | **Бар'єр подолано. Так тримати.** |

Where they appear in the platform: the next-lesson card and lesson intro (start); feedback on a wrong answer in tests and «almost» results (mistake); the lesson-complete screen, a strong test score, and finishing a word review (success).
Keys in the code: `voiceStart`, `voiceMistake`, `voiceDone` in `src/i18n.js`.

### Do / Don't
- ✅ «Майже. Кожна спроба важлива.» ❌ «Неправильно!», «Помилка!»
- ✅ «Повертайтеся завтра.» ❌ «Не втрачай серію, інакше…»
- ✅ Short, calm verbs: *Почати, Продовжити, Перевірити.* ❌ Caps lock, «СУПЕР!!!», shouting emoji.

---

## 6. Interface (platform)

**Mandatory requirements:**
- **Two interface languages:** English (**default**) and Ukrainian. The switch is in the header and in Progress → Settings.
  Lesson content stays bilingual by design (English material + Ukrainian support lines).
- **Two themes:** dark (**default**) and light. The switch is in the header and in Settings. The choice is saved.
- **Adaptive layout:** desktop ≥ 1024 (top navigation) · tablet 640–1023 (two-column grids, floating bottom navigation) · mobile < 640 (one column, bottom navigation).

**Shapes and rhythm:** radius 10/14/20/28 px, pills for buttons and chips; spacing on a 4 px grid; thin borders `--line`; soft shadows only on hover and floating elements.
**Motion:** short (150–600 ms), soft easing; the llama gently «breathes» (float). Everything turns off with `prefers-reduced-motion`.
**Icons:** linear, stroke 2, round caps.

---

## 7. Where things live in the code

| What | File |
|---|---|
| Colours, fonts, spacing (tokens) | `src/styles/tokens.css` |
| Components | `src/styles/components.css` |
| Page layout | `src/styles/layout.css` |
| Interface copy UA/EN, voice, theme/language switching | `src/i18n.js` |
| Logo and llama | `assets/brand/` |
| Page head, fonts | `tools/head.html` |
| Build of a single `index.html` | `node tools/build.mjs` (or `python3 tools/build.py`) |

## 8. Decision history
- 2026-12-16: the platform was renamed from «Orchard English» to **EnglishLama**.
- 2026-12-16: of three directions (Calm Night, Soft Cloud, Bold Frame) the owner chose **Calm Night**, with these refinements: logo only white on black; Unbounded + Manrope + PT Serif; 6 colour roles; no harsh black banners.
- 2026-12-16: of three Calm Night refinements (Warm Linen, Rose Dusk, Moonstone) the owner chose **Moonstone**.
- 2026-12-16: the app voice was approved (table above). Defaults: **EN + dark theme**.
- Design canvas with the variants: https://claude.ai/artifact/2HPt4YdzGT1sMiavrFcscM
