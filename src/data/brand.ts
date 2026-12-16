import type { BrandContact, CategorySlug } from '@/types/catalog';

export const BRAND: BrandContact = {
  name: 'Quadros',
  wordmark: 'QUADROS',
  descriptor: 'Woodworks & Custom Furniture',
  tagline: 'Passion crafted, precision carved.',
  positioning:
    'Made-to-order custom furniture. Solid-wood furniture, modular cabinets & more.',
  primaryCta: 'DM for a free consult & quote',
  address: '[[CONFIRM: workshop address]]',
  hours: '[[CONFIRM: hours]]',
  phone: '+63 998 958 0708',
  phoneHref: 'tel:+639989580708',
  viberUrl: 'viber://chat?number=%2B639989580708',
  email: 'quadros.woodworks@gmail.com',
  messengerUrl: 'https://m.me/quadros.ph',
  facebookUrl: 'https://www.facebook.com/quadros.ph',
  instagramHandle: '@quadros_ph',
  instagramUrl: 'https://www.instagram.com/quadros_ph',
  tiktokHandle: '@quadros_ph',
  tiktokUrl: 'https://www.tiktok.com/@quadros_ph',
  googleMapsUrl: '[[CONFIRM: Google Maps URL]]',
};

export interface ServiceItem {
  index: string;
  title: string;
  slug: string;
  categorySlug: CategorySlug;
  href: string;
  summary: string;
  previewImage: string;
  objectPosition?: string;
}

/** Official 7 services offered — keep exact §1 order */
export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Woodworks',
    slug: 'woodworks',
    categorySlug: 'dining-sets',
    href: '/products/category/dining-sets',
    summary:
      'Architectural timber fabrication—from joinery details to solid-wood dining tables and custom seating built in our workshop.',
    previewImage: '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-indoor.jpg',
  },
  {
    index: '02',
    title: 'Custom Furniture',
    slug: 'custom-furniture',
    categorySlug: 'upholstery',
    href: '/products',
    summary:
      'Bed frames, dining ensembles, and tailored upholstered pieces sized to your floor plan and finished to spec.',
    previewImage: '/images/quadros/upholstery/curved-velvet-lounge-sofa.jpg',
  },
  {
    index: '03',
    title: 'Live Edge Tables',
    slug: 'live-edge-tables',
    categorySlug: 'live-edge-tables',
    href: '/products/category/live-edge-tables',
    summary:
      'Natural-edge solid wood slabs finished in satin or matte coats on solid timber or powder-coated steel bases.',
    previewImage: '/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg',
  },
  {
    index: '04',
    title: 'Doors & Jambs',
    slug: 'doors-and-jambs',
    categorySlug: 'doors-and-jambs',
    href: '/products/category/doors-and-jambs',
    summary:
      'Solid panel entry doors, fluted carved slabs, pivot storefronts, and matched solid jambs hung cleanly.',
    previewImage: '/images/quadros/panel-doors/carved-fluted-arch-double-doors.jpg',
  },
  {
    index: '05',
    title: 'Modular Cabinets',
    slug: 'modular-cabinets',
    categorySlug: 'modular-cabinets',
    href: '/products/category/modular-cabinets',
    summary:
      'Made-to-measure kitchen cabinetry, wardrobes, vanity units, and built-in wall storage cut to your room.',
    previewImage: '/images/quadros/bed-frames/storage-headboard-platform-bed-slats.jpg',
  },
  {
    index: '06',
    title: 'Interior Fit-outs',
    slug: 'interior-fit-outs',
    categorySlug: 'interior-fit-outs',
    href: '/spaces',
    summary:
      'Commercial lounges, storefront facades, ceiling cladding, and residential millwork packages installed on site.',
    previewImage: '/images/quadros/panel-doors/pivot-panel-door-storefront.jpg',
    objectPosition: '58% 42%',
  },
  {
    index: '07',
    title: 'General Carpentry',
    slug: 'general-carpentry',
    categorySlug: 'custom-pieces',
    href: '/commission',
    summary:
      'Architectural trims, framing, custom shelving, and workshop repairs executed by seasoned Filipino carpenters.',
    previewImage: '/images/quadros/brand/workshop-crew.jpg',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Message us',
    description: 'Send a photo, a sketch, or just an idea.',
  },
  {
    step: '02',
    title: 'Free consult & quote',
    description: 'We talk sizes, wood, finish, and budget.',
  },
  {
    step: '03',
    title: 'Design & approval',
    description: 'Drawings and material samples before we cut.',
  },
  {
    step: '04',
    title: 'Precision fabrication',
    description: 'Built in our workshop, made to order.',
  },
  {
    step: '05',
    title: 'Delivery & install',
    description: 'We bring it in and fit it right.',
  },
] as const;

export const CRAFT_VALUES = [
  {
    index: '01',
    title: 'Passion crafted',
    description:
      'Handmade by skilled Filipino craftsmen who care about clean joints, tight reveals, and natural wood grain.',
  },
  {
    index: '02',
    title: 'Precision carved',
    description:
      'Measured, fitted, and finished to spec—whether a single slab table, fluted door pair, or built-in cabinet wall.',
  },
  {
    index: '03',
    title: 'Made for you',
    description:
      '100% made-to-order with no catalog limits. Built to your space, your size, and your style.',
  },
] as const;
