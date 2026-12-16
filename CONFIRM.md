# QUADROS PH — Client Confirmation Checklist

Every unverified business detail across the codebase is marked with an explicit `[[CONFIRM: ...]]` token instead of invented facts. Confirm these items with QUADROS and replace the placeholders before production launch.

## 1. Domain & Deployment
- **`[[CONFIRM: domain]]`** (`src/lib/site.ts`)
  - Set `NEXT_PUBLIC_SITE_URL` in production `.env.local` (e.g. `https://quadros.ph`) and update the fallback domain constant in `src/lib/site.ts`.
  - Used by `src/app/robots.ts`, `src/app/sitemap.ts`, and `src/app/layout.tsx` metadata.

## 2. Workshop Address, Map & Hours
- **`[[CONFIRM: workshop address]]`** (`src/data/brand.ts` → Footer, Visit & Contact `/showroom`, Contact `/contact`)
- **`[[CONFIRM: hours]]`** (`src/data/brand.ts` → Footer, Visit & Contact `/showroom`, Contact `/contact`)
- **`[[CONFIRM: Google Maps URL]]`** (`src/data/brand.ts` → Visit & Contact `/showroom`)

## 3. Wood Species, Finishes, Laminates & Hardware
- **`[[CONFIRM with Quadros: hardwood slab sourcing & curing]]`** (`src/data/materials.ts`)
- **`[[CONFIRM with Quadros: primary timber species]]`** (`src/data/materials.ts`)
- **`[[CONFIRM with Quadros: dark stain & matte topcoat system]]`** (`src/data/materials.ts`)
- **`[[CONFIRM with Quadros: door timber species & clear sealer]]`** (`src/data/materials.ts`)
- **`[[CONFIRM with Quadros: upholstery textile suppliers & grades]]`** (`src/data/materials.ts`)
- **`[[CONFIRM with Quadros: marine ply / PVC / HPL laminate brands]]`** (`src/data/materials.ts`)
- **`[[CONFIRM with Quadros: pivot hardware & pull specifications]]`** (`src/data/materials.ts`)

## 4. Product Lead Times & Pricing
- **`[[CONFIRM: lead time]]`** (`src/components/catalog/ProductDetailClient.tsx`)
  - Confirm typical fabrication lead time ranges per category (e.g. dining sets vs. doors vs. modular cabinets) or set per-piece lead time via `/admin`.
  - Pricing currently displays *"Made to order — message for a free quote"* unless a specific price is added in `/admin`.

## 5. Pending Category Photography (`hasMedia: false`)
- Add real QUADROS build photos when ready for:
  - `modular-cabinets` (`Modular Cabinets`)
  - `interior-fit-outs` (`Interior Fit-outs`)
  - `custom-pieces` (`Custom Pieces`)
- Once photos are added under `public/images/quadros/...`, flip `hasMedia: true` in `src/data/categories.ts` so they automatically appear in the homepage category carousel.

## 6. Optional Proof / Testimonials
- No client testimonials, project years, architect credits, or shop metric counters were invented. If QUADROS wants a stats row or client quotes in `CraftValuesBand.tsx` or `spaces.ts`, gather approved figures first.

## 7. Admin Environment Configuration
- Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in `.env.local` on the deployment host (`.env.example` documents both keys; there is no fallback default password).
