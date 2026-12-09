import type { Product } from '@/types/catalog';

function makeDesign(opts: {
  slug: string;
  sku: string;
  name: string;
  collection: string;
  category: Product['category'];
  story: string;
  materials: string[];
  finishName: string;
  swatchHex: string;
  imageSrc: string;
  dimensions: Product['dimensions'];
  leadTime?: Product['leadTime'];
  care?: string;
  featured?: boolean;
  relatedSpaces?: string[];
  relatedProducts?: string[];
}): Product {
  return {
    slug: opts.slug,
    sku: opts.sku,
    name: opts.name,
    collection: opts.collection,
    designerSlug: 'studio-workshop',
    category: opts.category,
    story: opts.story,
    materials: opts.materials,
    finishes: [
      {
        id: 'natural-oil',
        name: opts.finishName,
        materialGroup: 'Timber',
        swatchImage: opts.imageSrc,
        swatchHex: opts.swatchHex,
        productImages: [
          {
            src: opts.imageSrc,
            cropMode: 'clean',
            alt: opts.name,
          },
        ],
      },
      {
        id: 'dark-roast',
        name: 'Deep Roast Oil',
        materialGroup: 'Timber',
        swatchImage: opts.imageSrc,
        swatchHex: '#3B2316',
        productImages: [
          {
            src: opts.imageSrc,
            cropMode: 'clean',
            alt: `${opts.name} in Deep Roast Oil`,
          },
        ],
      },
    ],
    dimensions: opts.dimensions,
    leadTime: opts.leadTime ?? { min: 5, max: 7, unit: 'weeks' },
    indoorOutdoor: 'indoor',
    care: opts.care ?? 'Wipe with a dry cotton cloth. Avoid standing moisture.',
    downloads: [{ label: 'Specification Sheet (PDF)', format: 'PDF', url: null }],
    relatedSpaces: opts.relatedSpaces ?? [],
    relatedProducts: opts.relatedProducts ?? [],
    featured: opts.featured,
    isPreviewAsset: true,
  };
}

export const PRODUCTS: Product[] = [
  makeDesign({
    slug: 'dining-table-01',
    sku: 'MW-DT-01',
    name: 'Single Slab Dining Table (V-Legs)',
    collection: 'Dining Tables',
    category: 'dining-tables',
    imageSrc: '/images/samples/dining-tables.jpg',
    story:
      'Milled from a single full-width hardwood slab and anchored on matte powder-coated steel V-legs. Sealed in low-sheen oil.',
    materials: ['walnut', 'powder-coated-steel'],
    finishName: 'Natural Satin Oil',
    swatchHex: '#7D4624',
    dimensions: { w: 260, d: 105, h: 76, customizable: true },
    leadTime: { min: 6, max: 8, unit: 'weeks' },
    featured: true,
    relatedSpaces: ['corner-glass-residence'],
    relatedProducts: ['dining-set-01', 'buffet-cabinet-01', 'dining-chair-01'],
  }),
  makeDesign({
    slug: 'dining-set-01',
    sku: 'MW-DS-01',
    name: 'Eight-Seater Dining Set',
    collection: 'Dining Sets',
    category: 'dining-sets',
    imageSrc: '/images/samples/dining-sets.jpg',
    story:
      'Solid timber dining table paired with sculpted-arm upholstered chairs in warm oatmeal linen.',
    materials: ['mahogany', 'tempered-glass', 'woven-linen'],
    finishName: 'Warm Satin / Oatmeal Linen',
    swatchHex: '#6B3E23',
    dimensions: { w: 240, d: 105, h: 76, customizable: true },
    leadTime: { min: 6, max: 8, unit: 'weeks' },
    featured: true,
    relatedSpaces: ['showroom-dining-gallery'],
    relatedProducts: ['bar-chair-01', 'buffet-cabinet-01'],
  }),
  makeDesign({
    slug: 'dining-chair-01',
    sku: 'MW-DC-01',
    name: 'Dining Chair 01',
    collection: 'Dining Chairs',
    category: 'dining-chairs',
    imageSrc: '/images/samples/dining-chairs.jpg',
    story: 'Tapered solid hardwood frame with angled armrests and padded linen seat.',
    materials: ['mahogany', 'woven-linen'],
    finishName: 'Satin Timber / Oatmeal',
    swatchHex: '#6F4226',
    dimensions: { w: 54, d: 54, h: 82, seatH: 46, customizable: true },
    leadTime: { min: 4, max: 6, unit: 'weeks' },
  }),
  makeDesign({
    slug: 'buffet-cabinet-01',
    sku: 'MW-BC-01',
    name: 'Glass-Front Buffet Cabinet 01',
    collection: 'Buffet Cabinets',
    category: 'buffet-cabinets',
    imageSrc: '/images/samples/buffet-cabinets.jpg',
    story:
      'Four-door solid hardwood credenza with upper drawers and clear glass display doors over timber shelves.',
    materials: ['walnut', 'tempered-glass'],
    finishName: 'Warm Satin / Clear Glass',
    swatchHex: '#7A4828',
    dimensions: { w: 190, d: 48, h: 90, customizable: true },
    relatedSpaces: ['showroom-dining-gallery'],
  }),
  makeDesign({
    slug: 'bed-frame-01',
    sku: 'MW-BF-01',
    name: 'Floating Platform Bed Set',
    collection: 'Bed Frames',
    category: 'bed-frames',
    imageSrc: '/images/samples/bed-frames.jpg',
    story:
      'Cantilevered hardwood platform bed with an integrated full-width headboard and two flush-mounted bedside tables.',
    materials: ['mahogany'],
    finishName: 'Oiled Hardwood',
    swatchHex: '#5A321C',
    dimensions: { w: 310, d: 225, h: 105, customizable: true },
    featured: true,
    relatedSpaces: ['warm-plaster-suite'],
  }),
  makeDesign({
    slug: 'bar-chair-01',
    sku: 'MW-BR-01',
    name: 'Bar Chair 01',
    collection: 'Bar Chairs',
    category: 'bar-chairs',
    imageSrc: '/images/samples/bar-chairs.jpg',
    story:
      'Counter and bar stool featuring sculpted solid hardwood armrests and charcoal woven upholstery.',
    materials: ['mahogany', 'woven-linen'],
    finishName: 'Timber / Charcoal Weave',
    swatchHex: '#4A4947',
    dimensions: { w: 54, d: 52, h: 98, seatH: 74, customizable: true },
    leadTime: { min: 4, max: 6, unit: 'weeks' },
    relatedSpaces: ['showroom-dining-gallery'],
  }),
  makeDesign({
    slug: 'coffee-table-set-01',
    sku: 'MW-CT-01',
    name: 'Coffee Table & Accent Chair Set 01',
    collection: 'Coffee Table Sets',
    category: 'coffee-table-sets',
    imageSrc: '/images/samples/coffee-table-sets.jpg',
    story:
      'Pair of deep lounge armchairs framed in curved, vertical-slatted hardwood ribs with a matching timber side table.',
    materials: ['walnut', 'woven-linen'],
    finishName: 'Satin Timber / Oatmeal Linen',
    swatchHex: '#B8ADA0',
    dimensions: { w: 86, d: 84, h: 78, seatH: 43, customizable: true },
    relatedSpaces: ['warm-plaster-suite'],
  }),
  makeDesign({
    slug: 'accent-chair-01',
    sku: 'MW-AC-01',
    name: 'Slatted Accent Chair',
    collection: 'Accent Chairs',
    category: 'accent-chairs',
    imageSrc: '/images/samples/accent-chairs.jpg',
    story:
      'Standalone armchair wrapping a deep linen cushion inside a slatted solid timber frame.',
    materials: ['walnut', 'woven-linen'],
    finishName: 'Satin Timber / Sand Linen',
    swatchHex: '#7D4624',
    dimensions: { w: 84, d: 82, h: 76, seatH: 42, customizable: true },
  }),
  makeDesign({
    slug: 'center-table-01',
    sku: 'MW-CN-01',
    name: 'Center Table 01',
    collection: 'Center Tables',
    category: 'center-tables',
    imageSrc: '/images/samples/center-tables.jpg',
    story:
      'Low-slung living room center table cut from thick-section hardwood with clean chamfered edges.',
    materials: ['walnut'],
    finishName: 'Natural Satin Oil',
    swatchHex: '#7D4624',
    dimensions: { w: 130, d: 75, h: 38, customizable: true },
  }),
  makeDesign({
    slug: 'side-table-01',
    sku: 'MW-ST-01',
    name: 'Side Table 01',
    collection: 'Side Tables',
    category: 'side-tables',
    imageSrc: '/images/samples/side-tables.jpg',
    story: 'Compact solid hardwood side table proportioned for lounge chairs or sofas.',
    materials: ['mahogany'],
    finishName: 'Satin Timber',
    swatchHex: '#5A321C',
    dimensions: { w: 48, d: 48, h: 55, customizable: true },
    leadTime: { min: 3, max: 5, unit: 'weeks' },
  }),
  makeDesign({
    slug: 'hallway-console-01',
    sku: 'MW-HC-01',
    name: 'Hallway Console Table 01',
    collection: 'Hallway Console Tables',
    category: 'hallway-console-tables',
    imageSrc: '/images/samples/hallway-console-tables.jpg',
    story:
      'Three-drawer solid hardwood entry console resting on twin lathe-turned balusters and a bullnose lower plinth.',
    materials: ['walnut'],
    finishName: 'Amber Satin Oil',
    swatchHex: '#8E5329',
    dimensions: { w: 160, d: 42, h: 82, customizable: true },
  }),
  makeDesign({
    slug: 'tv-console-01',
    sku: 'MW-TV-01',
    name: 'TV Console Table 01',
    collection: 'TV Console Tables',
    category: 'tv-console-tables',
    imageSrc: '/images/samples/tv-console-tables.jpg',
    story:
      'Low-profile media console with continuous grain-matched drawer fronts and concealed cable routing.',
    materials: ['mahogany'],
    finishName: 'Oiled Hardwood',
    swatchHex: '#5A321C',
    dimensions: { w: 210, d: 45, h: 52, customizable: true },
  }),
  makeDesign({
    slug: 'office-table-01',
    sku: 'MW-OT-01',
    name: 'Office Table 01',
    collection: 'Office Tables',
    category: 'office-tables',
    imageSrc: '/images/samples/office-tables.jpg',
    story:
      'Generous solid-wood worktable with integrated drawers for residential studies or executive rooms.',
    materials: ['walnut'],
    finishName: 'Satin Oil',
    swatchHex: '#7D4624',
    dimensions: { w: 180, d: 80, h: 75, customizable: true },
  }),
  makeDesign({
    slug: 'modular-cabinet-01',
    sku: 'MW-MC-01',
    name: 'Modular Cabinet 01',
    collection: 'Modular Cabinets',
    category: 'modular-cabinets',
    imageSrc: '/images/samples/modular-cabinets.jpg',
    story:
      'Site-measured floor-to-ceiling timber shelving, recessed media bay, and lower panel cabinetry.',
    materials: ['mahogany'],
    finishName: 'Satin Hardwood',
    swatchHex: '#5A321C',
    dimensions: { w: 360, d: 55, h: 270, customizable: true },
    leadTime: { min: 8, max: 12, unit: 'weeks' },
    relatedSpaces: ['corner-glass-residence'],
  }),
  makeDesign({
    slug: 'sofa-set-01',
    sku: 'MW-SF-01',
    name: 'Solid Wood Sofa Set',
    collection: 'Sofa Sets',
    category: 'sofa-sets',
    imageSrc: '/images/samples/sofa-sets.jpg',
    story:
      'Three-seater solid hardwood sofa frame with deep removable linen cushions.',
    materials: ['walnut', 'woven-linen'],
    finishName: 'Satin Timber / Oatmeal Linen',
    swatchHex: '#B8ADA0',
    dimensions: { w: 220, d: 90, h: 78, seatH: 42, customizable: true },
  }),
  makeDesign({
    slug: 'solid-wood-door-01',
    sku: 'MW-DR-01',
    name: 'Solid Wood Door',
    collection: 'Doors',
    category: 'doors',
    imageSrc: '/images/samples/doors.jpg',
    story:
      'Solid-stave hardwood interior and main entry doors with matching jambs.',
    materials: ['walnut', 'mahogany'],
    finishName: 'Satin Oil',
    swatchHex: '#7D4624',
    dimensions: { w: 90, d: 4.5, h: 210, customizable: true },
  }),
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}
