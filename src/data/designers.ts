import type { Designer } from '@/types/catalog';

export const DESIGNERS: Designer[] = [
  {
    slug: 'studio-workshop',
    name: 'Studio Joinery Workshop',
    role: 'In-House Master Joiners & Millwork Team',
    location: 'North Design District',
    portrait: '/images/samples/modular-cabinets.jpg',
    cropMode: 'clean',
    bio: 'Our workshop oversees every stage from kiln-seasoning and slab selection to hand-rubbed satin oil finishing and architectural installation.',
    productSlugs: ['dining-table-01', 'dining-set-01', 'bed-frame-01', 'modular-cabinet-01'],
  },
  {
    slug: 'collaborating-architects',
    name: 'Atelier North',
    role: 'Trade & Bespoke Partners',
    location: 'Metro Studio',
    portrait: '/images/samples/coffee-table-sets.jpg',
    cropMode: 'clean',
    bio: 'Partner interior designers and residential architects commissioning custom solid-wood editions and built-in architectural joinery.',
    productSlugs: ['coffee-table-set-01', 'hallway-console-01'],
  },
];
