import type { Space } from '@/types/catalog';

export const SPACES: Space[] = [
  {
    slug: 'showroom-dining-gallery',
    title: 'Showroom Dining Gallery',
    location: 'North Design District',
    year: '2025',
    architectCredit: 'Studio Joinery Workshop',
    heroImage: '/images/samples/dining-sets.jpg',
    cropMode: 'clean',
    gallery: [
      {
        src: '/images/samples/dining-sets.jpg',
        cropMode: 'clean',
        caption: 'Eight-seater dining ensemble with central glass inlay under warm gallery spots.',
      },
    ],
    summary:
      'Installed in our showroom to demonstrate solid hardwood dining proportions against limewash walls and stone floors.',
    productSlugs: ['dining-set-01', 'bar-chair-01', 'hallway-console-01'],
  },
  {
    slug: 'corner-glass-residence',
    title: 'Corner Glass Residence',
    location: 'Southridge Pavilion',
    year: '2025',
    architectCredit: 'Atelier North',
    heroImage: '/images/samples/dining-tables.jpg',
    cropMode: 'clean',
    gallery: [
      {
        src: '/images/samples/dining-tables.jpg',
        cropMode: 'clean',
        caption: 'Single-slab dining table positioned along corner glazing.',
      },
      {
        src: '/images/samples/modular-cabinets.jpg',
        cropMode: 'clean',
        caption: 'Floor-to-ceiling modular timber wall cabinetry.',
      },
    ],
    summary:
      'A daylight-filled residence anchored by a full-width single-slab dining table and custom floor-to-ceiling modular millwork.',
    productSlugs: ['dining-table-01', 'modular-cabinet-01', 'bed-frame-01'],
  },
  {
    slug: 'warm-plaster-suite',
    title: 'Warm Plaster Master Suite',
    location: 'Westwood Residence',
    year: '2024',
    architectCredit: 'Atelier North',
    heroImage: '/images/samples/bed-frames.jpg',
    cropMode: 'clean',
    gallery: [
      {
        src: '/images/samples/bed-frames.jpg',
        cropMode: 'clean',
        caption: 'Floating platform bed with integrated headboard and nightstands.',
      },
      {
        src: '/images/samples/coffee-table-sets.jpg',
        cropMode: 'clean',
        caption: 'Slatted lounge chairs in the adjacent sitting room.',
      },
    ],
    summary:
      'Quiet bedroom and lounge architecture pairing oiled platform joinery with solid-panel interior doors.',
    productSlugs: ['bed-frame-01', 'coffee-table-set-01', 'solid-wood-door-01'],
  },
];
