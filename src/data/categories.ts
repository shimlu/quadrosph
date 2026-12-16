import type { CategoryDefinition } from '@/types/catalog';

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'dining-sets',
    name: 'Dining Sets',
    hasMedia: true,
    previewImage: '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-indoor.jpg',
    cropMode: 'clean',
    shortNote:
      'Matched solid-wood tables paired with curved armchairs, fluted pedestals, or upholstered chairs.',
  },
  {
    slug: 'live-edge-tables',
    name: 'Live Edge Tables',
    hasMedia: true,
    previewImage: '/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg',
    cropMode: 'clean',
    shortNote:
      'Natural-edge solid wood slabs finished to preserve organic grain and figure.',
  },
  {
    slug: 'bed-frames',
    name: 'Bed Frames',
    hasMedia: true,
    previewImage: '/images/quadros/bed-frames/solid-wood-bunk-bed-golden-hour.jpg',
    cropMode: 'clean',
    shortNote:
      'Solid-wood bunk beds and custom platform beds with built-in storage headboards.',
  },
  {
    slug: 'upholstery',
    name: 'Upholstery',
    hasMedia: true,
    previewImage: '/images/quadros/upholstery/curved-velvet-lounge-sofa.jpg',
    cropMode: 'clean',
    shortNote:
      'Custom-framed velvet sofas, channel-tufted L-sectionals, and bouclé lounge seating.',
  },
  {
    slug: 'doors-and-jambs',
    name: 'Doors & Jambs',
    hasMedia: true,
    previewImage: '/images/quadros/panel-doors/carved-fluted-arch-double-doors.jpg',
    cropMode: 'clean',
    shortNote:
      'Carved fluted doors, raised-panel double doors, and commercial pivot entry systems.',
  },
  {
    slug: 'modular-cabinets',
    name: 'Modular Cabinets',
    hasMedia: false,
    cropMode: 'clean',
    shortNote:
      'Built-in kitchen cabinets, wardrobes, and room-fitted wall storage cut to your space.',
  },
  {
    slug: 'interior-fit-outs',
    name: 'Interior Fit-outs',
    hasMedia: false,
    cropMode: 'clean',
    shortNote:
      'Complete architectural millwork, ceiling cladding, and commercial lounge installations.',
  },
  {
    slug: 'custom-pieces',
    name: 'Custom Pieces',
    hasMedia: false,
    cropMode: 'clean',
    shortNote:
      'One-off furniture and general carpentry built from your sketch, photo, or room dimensions.',
  },
];
