# QUADROS PH — Full Rebrand & Redesign Prompt

> Copy everything below the line into your coding agent, working in `d:\Yeshu Meridian\quadrosph`.

---

## ROLE

You are a senior creative developer and brand designer. You're working on a **Next.js 15 (App Router) + React 19 + Tailwind v4 + Framer Motion + Lenis** project. It's a clone of an earlier client site called **"Meridian Woodworks"**. Keep the **architecture, routing, component system, quote drawer, admin CMS, and code quality**. Remove **every trace** of Meridian (name, copy, images, colors, fonts, mark, fake addresses, storage keys, passwords) and rebuild the site's identity, content, and motion for a new client: **QUADROS — Woodworks & Custom Furniture (Philippines)**.

Nothing in the final build should look, read, or feel like Meridian. The structure stays; the soul changes.

---

## 1. THE BRAND: QUADROS

| Field | Value |
|---|---|
| Name | **QUADROS** (UI wordmark always uppercase; "Quadros" in body text) |
| Descriptor | Woodworks & Custom Furniture |
| Tagline | **"Passion crafted, precision carved."** |
| Positioning | Made-to-order custom furniture. Solid-wood furniture, modular cabinets & more. |
| Primary CTA | **DM for a free consult & quote** |
| Facebook | https://www.facebook.com/quadros.ph |
| Messenger | https://m.me/quadros.ph |
| Instagram | https://www.instagram.com/quadros_ph (`@quadros_ph`) |
| TikTok | https://www.tiktok.com/@quadros_ph (`@quadros_ph`) |
| Phone / Viber | +63 998 958 0708 (`tel:+639989580708`, `viber://chat?number=%2B639989580708`) |
| Email | quadros.woodworks@gmail.com |
| Address / hours | **Unknown.** Use `[[CONFIRM: workshop address]]` and `[[CONFIRM: hours]]` placeholders. Don't invent them. |

### Services offered (official list, keep this order)
1. Woodworks
2. Custom Furniture
3. Live Edge Tables
4. Doors & Jambs
5. Modular Cabinets
6. Interior Fit-outs
7. General Carpentry

### Brand personality
Precise, geometric, honest, workshop-proud. Think **architectural monochrome frame + warm natural wood inside it**. Craftsmanship backed by precision engineering. Confident and modern, not rustic and not old-world. The copy voice is direct and warm, the way a Filipino master carpenter would talk to a homeowner: short sentences, no fluff. Light Taglish is fine in micro-copy only (e.g. "Message us, libre ang consult."). Use sparingly.

### Visual DNA (taken from their logo, flyer, and shirt)
- **Logo mark:** a square rotated 45° (a diamond) holding a geometric lowercase "q" hook, with **isometric 3D bevel faces** on the right and bottom edges in two greys. It reads like a cut timber block or cube.
- **Flyer layout:** off-white background, **diagonal 45° diamond-tiled photo collage** with thick black borders, **charcoal slabs** with angled edges, and wide geometric uppercase type.
- **Wordmark:** wide, squared, geometric uppercase with generous tracking.
- **Palette:** pure monochrome (black, charcoal, two bevel greys, off-white). The **only** warm color comes from the wood in the photos.

---

## 2. DESIGN SYSTEM (replace the Meridian tokens completely)

### 2.1 Color tokens: rewrite `src/app/globals.css`
Delete every Meridian token name (`basalt`, `limestone`, `timber`, `ash`, `chalk`, `narra`). Replace them with:

```css
--q-black: #0D0D0D;        /* logo black, primary dark surface */
--q-graphite: #1A1A1A;     /* elevated dark surface */
--q-charcoal: #2B2B2B;     /* flyer slab / cards on dark */
--q-steel: #4D4B4B;        /* logo dark bevel face */
--q-ash: #8A8A8A;          /* logo light bevel face, muted text on dark */
--q-mist: #EDEEEC;         /* flyer off-white, primary light surface */
--q-paper: #F7F7F5;        /* lightest surface / text on dark */
--q-ink: #111111;          /* body text on light */
--q-ink-muted: #5E5E5E;
--q-grain: #A0612F;        /* warm wood accent, use rarely (focus ring, active states, 1 to 2 highlights per page) */
--q-grain-light: #C98A55;  /* grain accent on dark */
--q-line: rgba(17,17,17,0.12);
--q-line-dark: rgba(247,247,245,0.14);
```
Expose them through `@theme inline` as `--color-black-q`, `--color-graphite`, `--color-charcoal`, `--color-steel`, `--color-ash-q`, `--color-mist`, `--color-paper`, `--color-ink`, `--color-ink-muted`, `--color-grain`, `--color-grain-light`. Then **replace every old utility class across the codebase**:

| Old | New |
|---|---|
| `bg-basalt` / `text-basalt` | `bg-black-q` / `text-black-q` |
| `basalt-elev` | `graphite` |
| `limestone` | `mist` |
| `limestone-soft` | `paper` (or a darker `mist` variant) |
| `timber` | `ink` |
| `ash` | `ink-muted` |
| `chalk` | `paper` |
| `chalk-muted` | `ash-q` |
| `narra` | `grain` |
| `narra-dark` | `grain-light` |
| `--line-hairline(-dark)` | `--q-line(-dark)` |

### 2.2 Typography
Drop Newsreader (a serif doesn't fit this brand). Load these through `next/font/google`:
- **Display / wordmark / labels:** `Michroma` (wide squared geometric, close to the QUADROS wordmark). Use it **only** for uppercase eyebrows, nav, the wordmark, and big numerals. Never for body text.
- **Headings + body:** `Poppins` (their flyer typeface). Weights 300/400/500/600. Headlines in 500 with tight tracking (`-0.02em`).
- **Technical / mono:** `JetBrains Mono` 400 for specs, indices (`01 / 07`), and dimension labels.

Rename and retune the `.type-*` helpers: `.type-hero` (Poppins 500, `clamp(2.75rem, 6vw, 5.5rem)`, line-height 1.0), `.type-h2`, `.type-card`, `.type-body`, `.type-eyebrow` (Michroma, 0.7rem, tracking 0.28em, uppercase), `.type-mono`.

### 2.3 Shape language: "the 45° rule"
The site's signature geometry comes from the logo:
- A reusable **`<Diamond>`** primitive: a container clipped to a rotated square (`clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%)`), with an optional **isometric bevel** made of two grey faces (`--q-ash`, `--q-steel`) offset on the right and bottom, exactly like the logo.
- Section dividers are **45° angled cuts** (`clip-path` on section edges), not straight lines.
- Buttons are sharp rectangles with a **chamfered (45° clipped) corner** on the bottom-right.
- Hairline borders stay. Cards get a **thick 3–4px black frame** on hover, echoing the flyer's black-bordered tiles.
- No rounded corners anywhere.

### 2.4 Logo
- Delete `src/components/brand/StudioMark.tsx` and create **`src/components/brand/QuadrosMark.tsx`**. It's a hand-built **inline SVG** recreation of the logo (black diamond outline, "q" hook, two grey bevel faces). Use the logo JPG in `public/quadros images/logos and stuff/` as the trace reference. Props: `size`, `className`, `variant: 'color' | 'mono-light' | 'mono-dark'`, and `animate?: boolean`. When animated, the outline draws in with `pathLength` and the bevels slide in afterward.
- Create **`QuadrosWordmark.tsx`**: the mark, a vertical hairline divider, then "QUADROS" (Michroma) over "Woodworks & Custom Furniture" (Poppins 400, small). This matches the flyer lockup.
- Generate a favicon and app icon from the mark (`src/app/icon.tsx` via `ImageResponse`, plus `apple-icon.tsx`) and an Open Graph image (`opengraph-image.tsx`): black background, diamond mark, the tagline.

---

## 3. PURGE MERIDIAN COMPLETELY

1. **Delete** `public/images/samples/` and `public/images/hero/` entirely.
2. **Reorganize Quadros photos.** The folder names contain spaces, which breaks URLs. Move them to kebab-case paths:
   ```
   public/images/quadros/brand/        ← logo + "back of shirt" photo
   public/images/quadros/dining-sets/  ← 9 photos
   public/images/quadros/bed-frames/   ← 8 photos
   public/images/quadros/panel-doors/  ← 8 photos
   public/images/quadros/upholstery/   ← 9 photos
   ```
   Rename every file descriptively after looking at it (e.g. `live-edge-dining-set-curved-armchairs.jpg`, `solid-wood-bunk-bed.jpg`, `pivot-panel-door-storefront.jpg`, `curved-velvet-lounge-sofa.jpg`). Then delete the old `public/quadros images/` folder.
3. **Open and look at every photo before using it.** Pick the cleanest shots for hero and feature slots. Some site photos show construction debris or busy backgrounds; crop them with `object-position`, keep them for gallery-only use, or leave them out. Strong candidates:
   - `dining sets/653713676_...` (live-edge slab table with curved armchairs) → hero / feature
   - `Panel doors/913806386_...` (wood-panel pivot door, black steel storefront) → Doors & Fit-outs feature
   - `Upholstery/906473350_...` (curved blush velvet sofa, commercial lounge) → Upholstery feature
   - `Bedframes/736420462_...` (solid wood bunk bed at golden hour) → Bed Frames feature
4. **Image constraint:** the source photos are about 1080px and phone-shot. **Don't** run any single photo as a 100vw full-bleed hero on large screens. Use the diamond collage, framed, and split layouts below, which present smaller images in a premium way. Always use `next/image` with correct `sizes`. Add a subtle grain/noise overlay plus a light CSS filter (`contrast(1.04) saturate(1.05)`) so the photos look consistent.
5. **Global search and destroy.** After the work is done, this search must return **zero** results in `src/`, `data/`, `public/`, `.env.example`, `package.json`:
   `meridian | basalt | limestone | narra | chalk | timber (as a token) | studio-hero | images/samples | example.com | Timberline | North Design District | 900 123 4567 | StudioMark | meridian-admin | meridian-quote-list`
   - `package.json` name → `quadros-ph`
   - `QuoteProvider` storage key → `quadros-quote-list`
   - Admin password → read from `ADMIN_PASSWORD` env only. Remove the hard-coded default-password hint from the login UI. Update `.env.example`.
   - `layout.tsx` metadata → title template `%s | QUADROS`, default `QUADROS | Custom Furniture & Woodworks Philippines`, plus a description that uses the positioning line.
   - `products/[slug]/page.tsx` JSON-LD brand → Quadros. `sitemap.ts` / `robots.ts` base URL → a `[[CONFIRM: domain]]` constant in one shared `src/lib/site.ts`.
6. **Reset the catalog data.** Wipe the 16 Meridian products in `src/data/products.ts` **and** `data/products.json`. Reseed with **real Quadros pieces built only from the actual photos** (about 8 to 12 products across dining sets, bed frames, panel doors, upholstery). Rules:
   - **No invented prices.** Use `priceNote: "Made to order — message for a free quote"`.
   - No invented dimensions or lead times. Make `dimensions` optional / `customizable: true` and show "Made to your measurements". Lead time = `[[CONFIRM]]` or hidden.
   - No fake designers. Remove the designers concept (see §4).
   - Short, honest product stories (≤ 40 words).
7. **Contact data** → rewrite `src/data/showroom.ts` as `src/data/brand.ts` (rename the `Showroom` type to `BrandContact`) with all §1 contact fields: messenger, instagram, tiktok, viber, email. **Messenger is the primary CTA channel** (it's how PH customers DM). Update `src/lib/messaging.ts`: `getMessengerUrl()` is primary; keep WhatsApp only as a secondary option, or remove it. The quote drawer's "Send" action should open Messenger with the quote summary copied to the clipboard, since `m.me` can't reliably prefill text. Offer Viber and email as alternatives.

---

## 4. INFORMATION ARCHITECTURE (same skeleton, Quadros content)

| Old route | New label / purpose | Notes |
|---|---|---|
| `/` | Home | Full redesign (§5) |
| `/products` | **Furniture** | Catalog with category filter |
| `/products/category/[category]` | Category pages | New category set below |
| `/products/[slug]` | Piece detail | Keep the gallery and quote-add flow |
| `/materials` | **Woods & Finishes** | Wood species and finishes. Mark species as `[[CONFIRM with Quadros]]` (likely acacia/monkeypod slabs, narra, mahogany, laminates for modular) |
| `/spaces` | **Projects** | Real fit-out work: storefront doors, commercial lounge upholstery, kitchens |
| `/commission` | **Custom Order** | "Free consult & quote" multi-step brief form → Messenger/email |
| `/showroom` | **Visit / Contact** | Workshop info with `[[CONFIRM]]` address, socials, map placeholder |
| `/designers` | **Remove** → replace with **`/about` "The Workshop"** | Story, craft values, tagline. Add a `redirects()` entry in `next.config.ts` for `/designers/:path*` → `/about` |
| `/contact` | Keep, merge styling with Visit | |
| `/admin` | **QUADROS Admin** | Rebrand only, logic untouched |

**New `CategorySlug` set** (update `src/types/catalog.ts`, `categories.ts`, and the admin form selects):
`dining-sets`, `live-edge-tables`, `bed-frames`, `upholstery`, `doors-and-jambs`, `modular-cabinets`, `interior-fit-outs`, `custom-pieces`.
Categories with no photos yet (live-edge-tables, modular-cabinets, interior-fit-outs) **must not use stock or Meridian images**. They show a branded placeholder tile: a charcoal diamond pattern, the bevel mark, and "Photos coming soon — ask us for samples on Messenger". Add a `hasMedia` flag and hide them from the homepage carousel.

Header nav: `Furniture · Services · Projects · Woods · About`, plus a **"Free Quote"** button (keeps the quote-count badge), replacing "Quote (n)".

---

## 5. HOMEPAGE: NEW SECTION DESIGNS (in this order)

All copy below is a starting draft. Keep it tight.

### 5.0 Intro loader (first visit per session only)
- Black screen. The **QuadrosMark draws itself**: diamond outline `pathLength 0→1` (0.9s), then the "q" hook, then the two grey bevel faces slide out isometrically (0.35s each, staggered).
- "QUADROS" tracks in from `letter-spacing: 0.6em → 0.28em` with opacity, and the tagline types in under it in mono.
- Exit: a **45° diagonal wipe** (a charcoal panel sweeping corner to corner via `clip-path`) reveals the hero.
- Total ≤ 2.2s. Skipped through `sessionStorage` on later navigations. Fully skipped when `prefers-reduced-motion` is on.

### 5.1 Hero: "Diamond Collage"
- Light `mist` background, a direct callback to the flyer.
- **Left (5 cols):** eyebrow `WOODWORKS & CUSTOM FURNITURE · PH`, headline **"Passion crafted, precision carved."** with a masked per-line reveal, subcopy "Made-to-order solid-wood furniture, modular cabinets, doors and full interior fit-outs — built to your space, your size, your style.", then two CTAs: **"Get a free quote"** (primary, chamfered black button that opens Messenger/quote drawer) and "See our work →" (link).
- **Right (7 cols):** a **cluster of 4–5 diamond-clipped photo tiles with thick black borders**, arranged on a 45° grid like the flyer. On load, tiles **assemble** from offset positions with stagger (0.08s), scale 0.9→1, `EASE_SETTLE`. On scroll, each tile gets its own parallax speed, and the cluster rotates very slightly (0→2°). On desktop hover, a tile lifts and shows its isometric bevel.
- A charcoal angled slab behind the text block (the flyer's dark panel), sliding in from the left.
- Bottom: a mono ticker `01 / 07 SERVICES — SCROLL`.

### 5.2 Services marquee strip
- Full-width black band, cut at a 45° angle top and bottom. An infinite marquee of the 7 services in Michroma, separated by small grey diamonds (◆). Scroll velocity speeds it up or reverses it (Framer `useVelocity`). Pauses on hover.

### 5.3 "What we build": Services Index (signature interactive section)
- Big numbered list `01 Woodworks … 07 General Carpentry`, one service per row, hairline separators.
- **Desktop hover:** the row text shifts right with a grain-colored index. A **diamond-masked image preview follows the cursor** (spring-smoothed) showing a relevant photo. The mask opens from a point to a full diamond.
- **Mobile:** rows become an accordion that reveals a framed image plus a 1-line description.
- Each row links to the matching category or project page.

### 5.4 Featured category carousel (keep the existing `FocusProductSlider`, restyled)
- Keep the focus-slider mechanics. Restyle the cards with black frames, a diamond index badge, Michroma labels, and a "Made to order" chip. Feed it only categories with `hasMedia`.

### 5.5 "Live Edge" spotlight: pinned scroll story
- Sticky section, 250vh tall. The live-edge dining set photo sits in a frame that **morphs from a diamond clip to a full rectangle** as you scroll (`useScroll` + `useTransform` on `clip-path`).
- Text steps fade through beside it: **"One slab." → "One-of-a-kind grain." → "Built to your table size."** Mono spec callouts slide in from the edges with leader lines (reuse `OpenFrameDatum`), e.g. `SOLID SLAB`, `CUSTOM LENGTH`, `STEEL OR WOOD BASE`.

### 5.6 Process: "From DM to delivery"
- Horizontal scroll-jacked track on desktop (vertical stack on mobile) with 5 steps connected by a line that draws itself:
  1. **Message us** — Send a photo, a sketch, or just an idea.
  2. **Free consult & quote** — We talk sizes, wood, finish, and budget.
  3. **Design & approval** — Drawings and material samples before we cut.
  4. **Precision fabrication** — Built in our workshop, made to order.
  5. **Delivery & install** — We bring it in and fit it right.
- Each step's number sits inside a small bevelled diamond that flips (3D `rotateY`) as it activates.

### 5.7 Projects / Work gallery: "Recent builds"
- Filter chips: `All · Dining · Bed Frames · Doors · Upholstery`. Switching filters reflows the masonry grid with Framer `layout` animations (`AnimatePresence` for enter/exit).
- Images reveal with a **diagonal clip-path wipe** (bottom-left → top-right) as they enter the viewport.
- Click opens a **lightbox** with a shared-element `layoutId` transition, keyboard navigation, swipe on mobile, and Esc to close.

### 5.8 Craft values band (dark)
- Black section with three columns, each led by a bevelled diamond icon: **Passion crafted** (handmade by skilled Filipino craftsmen), **Precision carved** (measured, fitted, finished to spec), **Made for you** (100% made-to-order, no catalog limits).
- **Don't invent statistics or testimonials.** If you want a stats row, use `[[CONFIRM]]` placeholders hidden behind a feature flag.

### 5.9 Final CTA: "Let's build yours."
- Big statement on a `mist` background: **"Got a space? Let's build for it."** plus "DM us for a free consult & quote."
- **Magnetic buttons** (they follow the cursor within a radius, spring back): Messenger (primary), Instagram, TikTok, Call/Viber, Email.
- A giant outlined **"QUADROS"** in Michroma runs across the background with a slow horizontal parallax.

### 5.10 Footer (rebuild)
- Black. Wordmark lockup, tagline, services list, nav, every contact channel with icons (lucide plus simple inline SVGs for TikTok and Messenger), `[[CONFIRM address]]`, and © year QUADROS Woodworks & Custom Furniture.
- Oversized cropped "QUADROS" wordmark at the bottom edge, revealed by a mask as the footer scrolls in.

---

## 6. MOTION & TRANSITION SYSTEM

Build these into `src/components/ui/MotionPrimitives.tsx` (extend it, don't replace it) and new files under `src/components/motion/`:

| Primitive | Behavior |
|---|---|
| `Reveal`, `TextReveal`, `StaggerGroup` | Keep them, retune the timing to feel crisper: duration 0.6–0.7s, `EASE_SETTLE` |
| `DiamondReveal` | Clip-path animates from a center point → diamond → (optional) full rect |
| `DiagonalWipe` | 45° clip-path wipe reveal for images and section entrances |
| `SplitText` | Per-word or per-char masked rise for headlines |
| `Magnetic` | Cursor-attracted wrapper for CTAs (spring: stiffness 200, damping 15) |
| `Marquee` | Velocity-aware infinite marquee |
| `CursorPreview` | Spring-following floating image for the Services Index |
| `BevelHover` | Hover state that reveals the logo's isometric grey bevel faces under a card |

**Page transitions:** add `src/app/template.tsx` with an enter animation: a charcoal panel cut at a 45° edge sweeps off the screen diagonally (0.6s, `EASE_WEIGHT`) while the page content rises 16px and fades in. Add a small `TransitionLink` wrapper so internal nav plays the cover-in half before `router.push`, giving a full cover → reveal transition. A mini QuadrosMark pulses at the center during the cover. Skip all of it under reduced motion.

**Header:** keep the smart header behavior and the scroll-progress hairline (recolor it to grain). Add hide-on-scroll-down / show-on-scroll-up. Animate the mark's bevel on hover.

**Mobile nav (`MobileThumbNav`):** rebrand it, and make the open state a full-screen black sheet where links stagger in with Michroma numerals and a diamond pattern backdrop.

**Smooth scroll:** keep Lenis and sync it with Framer scroll hooks.

**Rules:**
- Animate only `transform`, `opacity`, `clip-path`.
- Every looping or scroll-linked effect must check `useReducedMotion()` and fall back to static.
- Scroll-pinned sections become simple stacked layouts below `lg`.
- Nothing may block interaction or delay LCP. The hero headline must be readable within 1s of the loader ending.

---

## 7. INNER PAGES (restyle with the same system)
- **Furniture (`/products`)**: hero band with a diamond-pattern background and category chips (animated active pill with `layoutId`). Product cards get black-frame hover plus a bevel reveal and a "Made to order" chip.
- **Product detail**: keep the gallery and finishes logic. Replace prices with "Message for a free quote". Primary CTA "Ask about this piece" (Messenger), secondary "Add to quote list".
- **Woods & Finishes**: swatch grid with diamond swatches. Mark all species details `[[CONFIRM]]`.
- **Projects**: case cards built from the panel-door storefront and the commercial upholstery lounge. Use honest captions only, with no fake clients, years, or architects. Make `architectCredit`/`year` optional in the type.
- **Custom Order**: multi-step form (What do you need? → Space & size → Wood/finish preference → Photos/notes → Contact). Steps slide horizontally, with a progress diamond. Submit composes a message for Messenger or email.
- **About / The Workshop**: story, the tagline treatment, the crew shirt photo (rename to `brand/workshop-crew.jpg`) as a human, behind-the-scenes moment, and craft values.
- **404**: big bevelled diamond, "This piece hasn't been built yet.", link home.
- **Admin**: rebrand the header (QuadrosMark + "QUADROS Admin"), new tokens, new category list. No logic changes.

---

## 8. ACCESSIBILITY, SEO, PERFORMANCE
- Real, descriptive `alt` text for every Quadros photo, written after you've viewed it.
- Focus ring uses `--q-grain`. All interactive targets ≥ 44px. Keep contrast AA (`#8A8A8A` text only on black, never on mist).
- `LocalBusiness` / `FurnitureStore` JSON-LD with confirmed fields only (name, phone, email, `sameAs` socials).
- Per-page metadata and OG images.
- Lighthouse targets: Performance ≥ 90, Accessibility ≥ 95, CLS < 0.05.
- No new heavy dependencies. Framer Motion + Lenis + lucide are enough.

---

## 9. DEFINITION OF DONE
1. `npm run build` passes with zero TypeScript or lint errors.
2. The §3.5 purge search returns **zero** matches.
3. `public/images/samples`, `public/images/hero`, and `public/quadros images` no longer exist. All images live in `public/images/quadros/**` with kebab-case names.
4. No invented facts: no prices, addresses, stats, testimonials, clients, or designers. Anything unknown is a visible `[[CONFIRM: …]]` token, collected into a **`CONFIRM.md`** checklist at the repo root.
5. Every section in §5 is implemented, responsive (360px → 1920px), and has a reduced-motion fallback.
6. Every CTA leads to a real Quadros channel (Messenger, IG, TikTok, phone, Viber, email).
7. Deliver a short summary: files changed, files deleted, new components, and the `CONFIRM.md` list.

**Work order:** purge & reorganize assets → tokens/fonts/logo → data & types → layout chrome (header, footer, mobile nav, transitions) → homepage sections → inner pages → admin rebrand → SEO → build & purge check.
