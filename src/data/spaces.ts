import type { Space } from '@/types/catalog';

export const SPACES: Space[] = [
  {
    slug: 'storefront-pivot-door-fitout',
    title: 'Storefront Pivot Door & Ceiling Fit-out',
    scope: 'Commercial Entry & Fit-out',
    heroImage: '/images/quadros/panel-doors/pivot-panel-door-storefront.jpg',
    objectPosition: '58% 42%',
    cropMode: 'clean',
    gallery: [
      {
        src: '/images/quadros/panel-doors/pivot-panel-door-storefront.jpg',
        cropMode: 'clean',
        objectPosition: '58% 42%',
        caption:
          'Custom horizontal-groove wood pivot door fitted into a black steel glass storefront beneath slatted wood soffit cladding.',
      },
      {
        src: '/images/quadros/panel-doors/fluted-slat-pivot-door-black-pull.jpg',
        cropMode: 'clean',
        caption:
          'Full-height vertical slatted pivot door paired with an elongated matte black pull handle in workshop assembly.',
      },
    ],
    summary:
      'Architectural entry work pairing custom wood-panel pivot doors and soffit cladding with black steel glazing frames.',
    productSlugs: ['pivot-panel-entry-door', 'carved-fluted-arch-double-doors'],
  },
  {
    slug: 'commercial-lounge-upholstery',
    title: 'Commercial Lounge Seating Fit-out',
    scope: 'Custom Commercial Upholstery',
    heroImage: '/images/quadros/upholstery/curved-velvet-lounge-sofa.jpg',
    cropMode: 'clean',
    gallery: [
      {
        src: '/images/quadros/upholstery/curved-velvet-lounge-sofa.jpg',
        cropMode: 'clean',
        caption:
          'Serpentine three-tier blush velvet lounge sofa built around a custom rounded center table.',
      },
      {
        src: '/images/quadros/upholstery/curved-velvet-lounge-sofa-detail.jpg',
        cropMode: 'clean',
        caption:
          'Tailored curved seam work and stacked cylindrical cushion tiers upholstered in velvet.',
      },
      {
        src: '/images/quadros/upholstery/custom-sofa-hardwood-frame-workshop.jpg',
        cropMode: 'clean',
        caption:
          'Kiln-dried hardwood sofa carcass framed in our workshop prior to foam shaping and upholstery.',
      },
    ],
    summary:
      'Curved three-tier velvet banquette seating built from a custom hardwood frame in our shop and installed for a commercial retail lounge.',
    productSlugs: ['curved-velvet-lounge-sofa', 'boucle-channel-lounge-chair'],
  },
  {
    slug: 'residential-dining-and-bedroom-suite',
    title: 'Residential Dining & Bedroom Joinery',
    scope: 'Custom Home Furniture',
    heroImage: '/images/quadros/dining-sets/fluted-pedestal-dining-set-wide.jpg',
    cropMode: 'clean',
    gallery: [
      {
        src: '/images/quadros/dining-sets/fluted-pedestal-dining-set-wide.jpg',
        cropMode: 'clean',
        caption:
          'Custom ten-seater dining table supported by fluted dark drum pedestals with upholstered terracotta pedestal chairs.',
      },
      {
        src: '/images/quadros/bed-frames/storage-headboard-platform-bed-slats.jpg',
        cropMode: 'clean',
        caption:
          'Built-in storage headboard platform bed with solid wood deck slats fitted neatly into a bedroom alcove.',
      },
      {
        src: '/images/quadros/panel-doors/blonde-raised-panel-double-doors-installed.jpg',
        cropMode: 'clean',
        caption:
          'Matched pair of solid raised-panel double doors hung with brass hardware and casing.',
      },
    ],
    summary:
      'Custom-sized dining ensembles, alcove storage bed frames, and raised-panel double doors fabricated to residential room dimensions.',
    productSlugs: [
      'fluted-pedestal-dining-set',
      'storage-headboard-platform-bed',
      'raised-panel-double-doors',
    ],
  },
];
