# Viva la Pizza — Project Context

> This file exists so any new Claude session can pick up exactly where we left off. Read this before doing anything.

## What This Project Is

**Client:** Viva la Pizza — Premium pizza restaurant in Panama (Est. 2019), 4 locations, 4.8-4.9 Google ratings, 1,800+ reviews.

**What we built:** A complete website redesign + automation suite:
1. **Next.js website** — Refined Italian Editorial design aesthetic, all Spanish
2. **WhatsApp ordering bot** — n8n workflow with Claude AI agent
3. **Google Review auto-responder** — Modal webhook agent

---

## Current Status (as of 2026-02-11)

| Deliverable | Status | Notes |
|-------------|--------|-------|
| Next.js website | **Built, builds clean** | `npm run build` passes. All 10 components (9 original + RevealImage). |
| Design overhaul | **Complete** | Full redesign with editorial aesthetic, grain texture, parallax, sharp geometry |
| High-quality images | **Complete** | 12 Unsplash images across all sections — hero, menu, about, locations, pizza club |
| Pizza logo & branding | **Complete** | SVG pizza slice logo in Navbar, Footer, and all section dividers |
| n8n WhatsApp bot | **JSON ready** | `vlp_whatsapp_bot.json` — needs credential IDs before import |
| Review responder directive | **Written** | `directives/vlp_review_responder.md` |
| Review fetch script | **Written** | `execution/vlp_fetch_reviews.py` |
| Modal webhook tool | **Added** | `google_reviews_api` added to `execution/modal_webhook.py` |
| Webhooks registry | **Updated** | `vlp-review-responder` entry in `execution/webhooks.json` |
| Deploy to Vercel | **Not done** | Website not yet deployed |
| Modal deploy | **Not done** | `modal deploy execution/modal_webhook.py` not yet run |
| n8n import | **Not done** | Workflow JSON not yet imported into n8n instance |

---

## Tech Stack

- **Next.js 16.1.6** + React 19.2.3 + TypeScript 5
- **Tailwind CSS 4** (theme vars in `@theme` block, not config file)
- **Framer Motion 12.34** (all animations — parallax, scroll-linked, stagger, blur-in, clip-path reveals)
- **next/image** with remote Unsplash images (AVIF/WebP optimization via next.config.ts)
- **Lucide React** (icons: MapPin, Clock, Phone, Star)
- **Clash Display** (display font, local woff2 files — Medium/Semibold/Bold) + **Inter** (body, Google Fonts)
- **@motionone/utils** (wrap function for ticker)
- **clsx + tailwind-merge** (cn() utility)

---

## Color Palette

| Name | Hex | Tailwind Class | Usage |
|------|-----|----------------|-------|
| Cream | `#F5F0E8` | `bg-cream`, `text-cream` | Primary background |
| Cream Dark | `#EDE7DB` | `bg-cream-dark` | Subtle background variation |
| Olive | `#2D3319` | `bg-olive`, `text-olive` | Primary text, dark sections |
| Red | `#D94F3B` | `bg-red`, `text-red` | CTAs, accents, "PIZZA" headline, pizza slice logo |
| Red Deep | `#B83A2A` | `bg-red-deep` | Button hover states |
| Gold | `#C8A951` | `bg-gold`, `text-gold` | Highlights, prices, crust arc on logo, pepperoni dots |
| Gold Light | `#D4BA6A` | `bg-gold-light` | Gold button hover states |
| Dark Olive | `#1A1F0E` | `bg-dark-olive` | Footer, Pizza Club section |

---

## Design Language — "Refined Italian Editorial"

**Aesthetic direction:** Premium restaurant meets print editorial. Sharp, intentional, warm.

**Key design patterns used throughout:**
- **No rounded corners** — All buttons, cards, and elements use sharp rectangular edges
- **Film grain overlay** — Subtle SVG noise texture at 3.5% opacity over the entire page (`.grain` class on `<main>`)
- **Pizza slice separator motif** — A tiny red pizza slice icon (PizzaSlice component) between two horizontal lines, used as section divider across Hero, Menu, About, Locations, and Pizza Club
- **Pizza logo** — Custom SVG pizza slice (triangle body, gold crust arc, gold pepperoni dots) in Navbar wordmark, Footer brand area, and all section dividers
- **Gold overline labels** — Every section has a small gold uppercase tracking-wide label above the headline (e.g., "Lo Mejor de la Casa", "Visítanos")
- **Numbered indices** — Menu items and Pizza Club benefits use `01`, `02`, `03` numbering
- **Dotted leaders** — Menu items use dotted lines connecting dish names to prices (classic restaurant menu style)
- **Parallax scroll** — Hero headline/subtitle move at different speeds, hero background zooms, About section has moving background text
- **Fill-sweep hover** — CTA buttons have a background color that sweeps up from the bottom on hover
- **Corner accents** — Location cards reveal gold corner brackets on hover
- **Alternating dark/light sections** — Cream → Cream → Olive (Locations) → Cream → Dark Olive (Pizza Club) → Dark Olive (Footer)
- **Vertical decorative text** — Hero has "EST. 2019" and "PANAMÁ" in vertical orientation on the sides
- **Background watermark text** — About section has giant "DESDE 2019", Pizza Club has rotated "CLUB"
- **Editorial image borders** — `.img-editorial` class adds subtle gold inset border on image containers
- **Clip-path image reveals** — Images animate into view with a wipe-up clip-path transition (`.img-reveal` / `.revealed`)

**Typography system:**
- Clash Display for all headings, prices, stats, logo (font-display)
- Inter for body text, descriptions, navigation labels (font-sans)
- Hero headline uses `clamp(3.5rem, 12vw, 11rem)` for fluid responsive sizing
- Section headings: `text-4xl md:text-6xl` or `text-5xl md:text-7xl`
- Overline labels: `text-[11px]` with `tracking-[0.3em]` uppercase
- Nav links: `text-[13px]` with `tracking-[0.15em]` uppercase

**Animation system (lib/animations.ts):**
- `fadeUp` — opacity 0→1, y 40→0, custom cubic-bezier easing
- `fadeIn` — opacity only
- `blurIn` — opacity + blur(10px)→blur(0px), used on hero headline
- `slideInLeft` / `slideInRight` — opacity + x offset (used in AboutUs 2-column layout, PizzaClub side image)
- `revealUp` — opacity + y 80 + rotateX 15°
- `scaleIn` — opacity + scale 0.92→1
- `imageReveal` — clip-path inset(100% 0 0 0) → inset(0 0 0 0), 0.8s cubic-bezier(0.77, 0, 0.175, 1)
- `staggerContainer` — staggerChildren 0.12s
- `staggerSlow` — staggerChildren 0.2s
- All use custom easing: `[0.25, 0.46, 0.45, 0.94]`

**CSS utilities (globals.css):**
- `.grain::before` — Fixed position SVG noise overlay
- `.stroke-text` — Outlined text (olive stroke, transparent fill)
- `.stroke-text-cream` — Outlined text (cream stroke)
- `.dotted-leader` — Flexible dotted bottom border for menu price alignment
- `.gold-shimmer` — Gradient background with shimmer animation on hover
- `.hr-diamond` — Horizontal rule with diamond (flexbox pseudo-elements)
- `.num-badge` — Circular numbered badge with gold border
- `.img-reveal` / `.img-reveal.revealed` — Clip-path reveal animation (CSS transition)
- `.img-editorial` — Subtle gold inset `box-shadow` border on image containers
- `.no-scrollbar` — Hidden scrollbar for overflow areas

---

## Image System

**Config:** `next.config.ts` has `remotePatterns` for `images.unsplash.com` + AVIF/WebP format optimization.

**12 Unsplash images total:**

| Slot | Component | Unsplash Photo ID | Behavior |
|------|-----------|-------------------|----------|
| Hero background | Hero.tsx | `photo-1513104890138-7c749659a591` | `priority`, parallax zoom on scroll, cream gradient overlays |
| Pizzas Clásicas | MenuSection.tsx | `photo-1604382355076-af4b0eb60143` | Clip-path wipe animation on tab switch |
| Pizzas Premium | MenuSection.tsx | `photo-1565299624946-b28f40a0ae38` | Clip-path wipe animation on tab switch |
| Entradas | MenuSection.tsx | `photo-1572695157366-5e585ab2b69f` | Clip-path wipe animation on tab switch |
| Bebidas | MenuSection.tsx | `photo-1514362545857-3bc16c4c7d1b` | Clip-path wipe animation on tab switch |
| Restaurant interior | AboutUs.tsx | `photo-1517248135467-4c7edcad34c4` | RevealImage, slideInLeft, aspect-[4/5] |
| Pizza making | AboutUs.tsx | `photo-1588315029754-2dd089d39a1a` | RevealImage, overlapping offset, cream border |
| Location 1 (San Francisco) | Locations.tsx | `photo-1555396273-367ea4eb4db5` | Hover zoom, olive gradient |
| Location 2 (Condado) | Locations.tsx | `photo-1414235077428-338989a2e8c0` | Hover zoom, olive gradient |
| Location 3 (Clayton) | Locations.tsx | `photo-1552566626-52f8b828add9` | Hover zoom, olive gradient |
| Location 4 (Vía Argentina) | Locations.tsx | `photo-1466978913421-dad2ebd01d17` | Hover zoom, olive gradient |
| Pizza Club lifestyle | PizzaClub.tsx | `photo-1590947132387-155cc02f3212` | RevealImage, slideInRight, hidden on mobile |

**Performance:**
- Only hero gets `priority` — all others lazy-load
- AVIF + WebP formats via next.config
- `sizes` attribute on every image for correct responsive loading
- Blur placeholder via SVG `blurDataURL` on all images (cream-colored for light sections, olive for dark)
- Film grain overlay (`.grain::before`) renders above all at z-9999

**RevealImage component (`components/RevealImage.tsx`):**
- Wraps `next/image` with `.img-reveal` CSS animation
- Uses `useInView` from Framer Motion to toggle `.revealed` class on viewport entry
- Props: `src`, `alt`, `fill`, `width`, `height`, `sizes`, `priority`, `className`, `containerClassName`, `overlay`
- All images get `object-cover` by default

---

## Pizza Logo System

**Component: `components/PizzaLogo.tsx`** — Three exports:

1. **`PizzaSlice`** — Standalone SVG pizza slice icon
   - Geometric triangle body (curved top = crust arc)
   - Body color: `currentColor` (adapts to context — olive on light, cream on dark)
   - Crust arc: `var(--color-gold)` — 2px stroke
   - 3 pepperoni dots: `var(--color-gold)` at 50% opacity
   - Props: `size` (default 24), `className`

2. **`PizzaWordmark`** — Icon + "VIVA LA PIZZA" text lockup
   - Used in Navbar as the main logo
   - Pizza slice icon (red) + display font brand name
   - Props: `iconSize`, `className`, `textClassName`

3. **`PizzaDivider`** — Reusable section divider
   - Horizontal lines flanking a small pizza slice
   - Replaces the old diamond `◆` separator

**Where the logo appears:**
- **Navbar** — `PizzaWordmark` replaces plain text logo
- **Hero** — Tiny pizza slice in overline + pizza slice separator (replaces diamond)
- **Footer** — Large (36px) red pizza slice above "VIVA LA PIZZA"
- **MenuSection** — Pizza slice separator
- **AboutUs** — Pizza slice separator
- **Locations** — Pizza slice separator
- **PizzaClub** — Pizza slice separator

---

## File Structure

```
viva-la-pizza/
├── app/
│   ├── page.tsx              # Homepage — imports all 9 components, .grain class on <main>
│   ├── menu/page.tsx         # Dedicated menu page
│   ├── layout.tsx            # Root layout — Clash Display + Inter fonts, SEO meta, lang="es"
│   └── globals.css           # Tailwind 4 @theme + all custom utilities (grain, dotted-leader, shimmer, img-reveal, img-editorial, etc.)
├── components/
│   ├── Navbar.tsx            # Fixed nav, PizzaWordmark logo, gold top accent, animated underlines, full-screen mobile menu
│   ├── Hero.tsx              # Parallax bg image + zoom, cream overlays, "VIVA LA / PIZZA" (red), pizza slice separators
│   ├── Ticker.tsx            # Dual-row parallax marquee (solid + outlined), diamond separators between items
│   ├── MenuSection.tsx       # Tabbed categories, animated category image with clip-path wipe, editorial list, dotted leaders
│   ├── Locations.tsx         # Olive dark bg, 2x2 grid, photo at top of each card with hover zoom, gold corner accents
│   ├── AboutUs.tsx           # 2-column: overlapping image stack (left) + text (right), slideInLeft/Right animations
│   ├── PizzaClub.tsx         # 5-col grid: content (3) + lifestyle image (2, desktop only), dark olive bg
│   ├── Footer.tsx            # Large PizzaSlice icon, 3-tier layout (brand mark / 4 columns / copyright)
│   ├── WhatsAppButton.tsx    # Floating button with ping pulse, tooltip, spring entrance animation
│   ├── RevealImage.tsx       # Reusable: next/image + .img-reveal CSS + useInView viewport detection + overlay
│   └── PizzaLogo.tsx         # PizzaSlice icon, PizzaWordmark lockup, PizzaDivider — all SVG-based
├── lib/
│   ├── brand.ts              # ALL data: menu, locations, copy, contact, colors, types
│   ├── animations.ts         # fadeUp, fadeIn, blurIn, slideInLeft/Right, revealUp, scaleIn, imageReveal, stagger variants
│   └── utils.ts              # cn() — clsx + tailwind-merge
├── public/fonts/
│   ├── ClashDisplay-Medium.woff2
│   ├── ClashDisplay-Semibold.woff2
│   └── ClashDisplay-Bold.woff2
├── next.config.ts            # Unsplash remotePatterns + AVIF/WebP image formats
├── vlp_whatsapp_bot.json     # Complete n8n workflow (25 nodes)
├── PROJECT_CONTEXT.md        # This file
└── package.json
```

### Workspace-level files we created/modified:
```
directives/vlp_review_responder.md    # Review response SOP
execution/vlp_fetch_reviews.py        # Google reviews fetcher
execution/modal_webhook.py            # Added google_reviews_api tool + impl
execution/webhooks.json               # Added vlp-review-responder entry
```

---

## Page Layout (top to bottom)

```
Navbar (fixed, PizzaWordmark logo, gold top accent line, blur on scroll)
  → Hero (full-screen bg image + parallax zoom, cream overlays, "VIVA LA / PIZZA", pizza slice separators)
  → Ticker (dual-row parallax marquee — solid olive + outlined stroke)
  → MenuSection (#menu — tabbed categories, animated category image, editorial list with dotted leaders)
  → Locations (#ubicaciones — olive dark bg, photo-topped cards, 2x2 grid, gold corner accents)
  → AboutUs (#nosotros — 2-col: image stack left + text right, slideIn animations, parallax watermark)
  → PizzaClub (#pizza-club — 5-col grid: content + lifestyle image, dark olive bg, rotated watermark)
  → Footer (dark olive, PizzaSlice icon, 3-tier: brand mark → 4 columns → copyright bar)
WhatsAppButton (floating, bottom-right, ping pulse, appears on scroll)
```

**Section background alternation:**
```
Hero        → cream (with full-bleed bg image + cream overlays)
Ticker      → cream (border-y)
Menu        → cream (with category images)
Locations   → olive (dark, photos in cards)
About       → cream (2-column with image stack)
Pizza Club  → dark-olive (darkest, side image on desktop)
Footer      → dark-olive (continues)
```

---

## Brand Data (lib/brand.ts)

**Contact:**
- Phone: +507 6475-3344
- WhatsApp: https://wa.me/50764753344
- Email: info@vivalapizza.net
- Instagram: @vivalapizzapanama
- Facebook: /vivalapizzapanama

**4 Locations** (all Lun-Dom 11AM-10PM):
| Location | Rating | Reviews |
|----------|--------|---------|
| San Francisco (Calle 71) | 4.9 | 520 |
| Condado del Rey | 4.8 | 480 |
| Clayton | 4.9 | 450 |
| Vía Argentina | 4.8 | 380 |

**Menu (16 items):**
- Pizzas Clásicas (4): Margherita, Pepperoni, Hawaiana, Cuatro Quesos — $6.95-$18.95
- Pizzas Premium (4): Trufa Negra, Prosciutto, BBQ Chicken, Vegetariana — $8.95-$22.95
- Entradas (4): Palitos de Ajo, Alitas BBQ, Ensalada César, Bruschetta — $5.95-$8.95
- Bebidas (4): Limonada, Cerveza, Vino, Refrescos — $2.50-$5.95
- Sizes: Personal / Mediana / Familiar (pizzas), Único (entradas/bebidas)

---

## WhatsApp Bot (vlp_whatsapp_bot.json)

- **Platform:** n8n (workflow automation)
- **AI:** Claude Sonnet via LangChain agent node, temp 0.4
- **Memory:** Window buffer keyed by phone number (per-customer context)
- **Intents:** order, menu_inquiry, hours, reservation, complaint, general
- **Flow:** Webhook trigger → Parse message → AI Agent → Parse intent → Route → Log to Sheets → WhatsApp reply
- **Error handling:** Sends Spanish apology, logs to Errors sheet
- **Language:** All Spanish, warm friendly tone

**Before importing — replace these placeholders:**
- `ANTHROPIC_CREDENTIAL_ID`
- `GOOGLE_SHEETS_CREDENTIAL_ID`
- `WHATSAPP_AUTH_CREDENTIAL_ID`
- `YOUR_SPREADSHEET_ID` / `ORDERS_SHEET_ID`
- Set env var `WHATSAPP_PHONE_ID`

---

## Review Responder Agent

**Webhook slug:** `vlp-review-responder`
**Directive:** `directives/vlp_review_responder.md`
**Fetch script:** `execution/vlp_fetch_reviews.py`
**Tool in modal_webhook.py:** `google_reviews_api` (fetch/reply actions)

**Logic:**
- 4-5 stars → Auto-reply in Spanish (personalized, warm, mention specifics)
- 3 stars → Auto-reply (humble, invite to return)
- 1-2 stars → DO NOT reply. Escalate email to info@vivalapizza.net
- All reviews logged to Google Sheet
- Activity summary posted to Slack

**Env vars needed:**
- `GMB_ACCOUNT_ID`
- `VLP_LOCATION_IDS` (comma-separated)

---

## What's Left To Do

1. ~~Source real pizza images~~ — **DONE.** 12 Unsplash images across all sections.
2. **Deploy website to Vercel** — `npm run build` already passes clean
3. **Import n8n workflow** — replace credential placeholders, import JSON, test
4. **Deploy Modal webhook** — `modal deploy execution/modal_webhook.py`
5. **Set up Google Sheets** — Create "Orders", "Reservations", "Review Log", "Errors" sheets
6. **Configure WhatsApp Business API** — Get phone ID + access token from Meta
7. **Set up Google My Business API** — Get account ID + location IDs
8. **Mobile responsiveness polish** — test on real devices
9. **Favicon + OG image** — replace default Next.js favicon (could use PizzaSlice SVG as favicon)
10. **Verify Unsplash images at runtime** — All 12 URLs use well-known photo IDs but should be visually checked with `npm run dev`
