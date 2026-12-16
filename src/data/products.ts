import type { Product } from '@/types/catalog';

export const PRODUCTS: Product[] = [
  {
    slug: 'single-slab-live-edge-table',
    sku: 'QDR-LE-01',
    name: 'Live Edge Slab Table & Armchair Set',
    collection: 'Live Edge Tables',
    category: 'live-edge-tables',
    story:
      'Single-slab live-edge tabletop with natural sapwood border, paired with solid wood trestle legs and sculpted curved armchairs.',
    materials: ['acacia-live-edge-slab', 'warm-walnut-hardwood'],
    finishes: [
      {
        id: 'natural-satin-slab',
        name: 'Warm Satin Slab & Contrast Sapwood',
        materialGroup: 'Solid Wood',
        swatchHex: '#7A4B2A',
        productImages: [
          {
            src: '/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg',
            cropMode: 'clean',
            alt: 'Live-edge solid wood slab table with curved solid-wood armchairs and cream seat cushions outdoors',
          },
          {
            src: '/images/quadros/dining-sets/raw-live-edge-slab-table-workshop.jpg',
            cropMode: 'clean',
            alt: 'Live-edge timber tabletop showing pale sapwood edge and dark grain in the Quadros workshop',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Dust with a dry cotton cloth. Wipe spills immediately and avoid harsh chemical cleaners.',
    downloads: [{ label: 'Custom Sizing Guide', format: 'PDF', url: null }],
    relatedSpaces: ['residential-dining-and-bedroom-suite'],
    relatedProducts: ['curved-armchair-dining-set', 'fluted-pedestal-dining-set'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'curved-armchair-dining-set',
    sku: 'QDR-DS-01',
    name: 'Trestle Dining Table & Curved Armchairs',
    collection: 'Dining Sets',
    category: 'dining-sets',
    story:
      'Solid hardwood dining table on angled A-frame trestle legs, matched with wrap-around curved armchairs and upholstered seat pads.',
    materials: ['warm-walnut-hardwood', 'velvet-and-boucle-upholstery'],
    finishes: [
      {
        id: 'warm-walnut-oatmeal',
        name: 'Warm Walnut / Oatmeal Cushions',
        materialGroup: 'Solid Wood',
        swatchHex: '#5C3824',
        productImages: [
          {
            src: '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-indoor.jpg',
            cropMode: 'clean',
            alt: 'Eight-seater solid wood dining table with curved armchairs and cream cushions indoors',
          },
          {
            src: '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-outdoor.jpg',
            cropMode: 'clean',
            alt: 'Eight-seater solid wood dining set photographed outdoors on lawn pavers',
          },
          {
            src: '/images/quadros/dining-sets/trestle-dining-set-6-seater-garden.jpg',
            cropMode: 'clean',
            alt: 'Six-seater solid wood dining table on A-frame trestle base with curved armchairs',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Wipe wood with a dry cloth along the grain. Spot-clean seat cushions with mild upholstery foam.',
    downloads: [],
    relatedSpaces: ['residential-dining-and-bedroom-suite'],
    relatedProducts: ['single-slab-live-edge-table', 'espresso-solid-wood-dining-set'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'fluted-pedestal-dining-set',
    sku: 'QDR-DS-02',
    name: 'Fluted Pedestal Dining Table & Chairs',
    collection: 'Dining Sets',
    category: 'dining-sets',
    story:
      'Radius-corner dining top resting on twin fluted cylindrical bases, paired with sculpted pedestal chairs in terracotta weave.',
    materials: ['dark-espresso-stain', 'velvet-and-boucle-upholstery'],
    finishes: [
      {
        id: 'espresso-terracotta',
        name: 'Deep Espresso & Terracotta Bouclé',
        materialGroup: 'Solid Wood',
        swatchHex: '#332924',
        productImages: [
          {
            src: '/images/quadros/dining-sets/fluted-pedestal-dining-set-terracotta.jpg',
            cropMode: 'clean',
            alt: 'Radius-edge dark wood dining table on fluted cylinder pedestals with terracotta upholstered chairs',
          },
          {
            src: '/images/quadros/dining-sets/fluted-pedestal-dining-set-wide.jpg',
            cropMode: 'clean',
            alt: 'Wide residential dining room view of fluted pedestal table and terracotta seating',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Clean tabletop with a dry cloth; vacuum upholstered chairs gently with a soft brush nozzle.',
    downloads: [],
    relatedSpaces: ['residential-dining-and-bedroom-suite'],
    relatedProducts: ['curved-armchair-dining-set', 'curved-velvet-lounge-sofa'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'espresso-solid-wood-dining-set',
    sku: 'QDR-DS-03',
    name: 'Classic Trestle & Parsons Dining Sets',
    collection: 'Dining Sets',
    category: 'dining-sets',
    story:
      'Clean-lined solid wood dining tables tailored to six or eight seats, offered with slatted timber or full upholstered chairs.',
    materials: ['dark-espresso-stain', 'warm-walnut-hardwood'],
    finishes: [
      {
        id: 'espresso-slat-chair',
        name: 'Espresso Finish / Solid Wood Chairs',
        materialGroup: 'Solid Wood',
        swatchHex: '#3B342D',
        productImages: [
          {
            src: '/images/quadros/dining-sets/espresso-dining-set-6-seater.jpg',
            cropMode: 'clean',
            alt: 'Six-seater dark espresso solid wood dining table and matching wood dining chairs',
          },
        ],
      },
      {
        id: 'walnut-upholstered-parsons',
        name: 'Warm Walnut / Grey Upholstered Chairs',
        materialGroup: 'Solid Wood',
        swatchHex: '#6F482B',
        productImages: [
          {
            src: '/images/quadros/dining-sets/parsons-dining-table-grey-chairs.jpg',
            cropMode: 'clean',
            alt: 'Mitered solid wood dining table paired with high-back grey fabric upholstered chairs',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Wipe with a soft dry cloth and use placemats under hot serving dishes.',
    downloads: [],
    relatedSpaces: ['residential-dining-and-bedroom-suite'],
    relatedProducts: ['curved-armchair-dining-set', 'single-slab-live-edge-table'],
    featured: false,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'solid-wood-bunk-bed',
    sku: 'QDR-BF-01',
    name: 'Solid Wood Double-Deck Bunk & Single Bed',
    collection: 'Bed Frames',
    category: 'bed-frames',
    story:
      'Heavy-post solid wood double-deck bunk bed with integrated vertical ladder, upper guardrails, and matching standalone single bed frame.',
    materials: ['warm-walnut-hardwood'],
    finishes: [
      {
        id: 'warm-walnut-bunk',
        name: 'Warm Walnut Satin',
        materialGroup: 'Solid Wood',
        swatchHex: '#5C3824',
        productImages: [
          {
            src: '/images/quadros/bed-frames/solid-wood-bunk-bed-golden-hour.jpg',
            cropMode: 'clean',
            alt: 'Solid wood double-deck bunk bed frame with guardrails and ladder outdoors at golden hour',
          },
          {
            src: '/images/quadros/bed-frames/solid-wood-single-and-bunk-bed-front.jpg',
            cropMode: 'clean',
            alt: 'Front view of solid wood bunk bed behind matching single bed frame',
          },
          {
            src: '/images/quadros/bed-frames/solid-wood-single-and-bunk-bed-end.jpg',
            cropMode: 'clean',
            alt: 'End elevation comparing single bed and tall bunk bed slat joinery',
          },
          {
            src: '/images/quadros/bed-frames/solid-wood-bunk-bed-installed-front.jpg',
            cropMode: 'clean',
            alt: 'Solid wood bunk bed installed indoors with upper and lower mattresses',
          },
          {
            src: '/images/quadros/bed-frames/solid-wood-bunk-bed-installed-side.jpg',
            cropMode: 'clean',
            alt: 'Installed double-deck solid wood bunk bed showing ladder side and room fit',
          },
          {
            src: '/images/quadros/bed-frames/solid-wood-bunk-bed-detail.jpg',
            cropMode: 'clean',
            alt: 'Detail of ladder mortises and upper guardrail joinery on solid wood bunk bed',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Dust frame rails regularly and check ladder fasteners periodically.',
    downloads: [],
    relatedSpaces: ['residential-dining-and-bedroom-suite'],
    relatedProducts: ['storage-headboard-platform-bed'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'storage-headboard-platform-bed',
    sku: 'QDR-BF-02',
    name: 'Storage Headboard Platform Bed',
    collection: 'Bed Frames',
    category: 'bed-frames',
    story:
      'Flush-slatted solid wood platform bed featuring partitioned headboard cabinets, open cubby shelves, and deep perimeter side rails.',
    materials: ['warm-walnut-hardwood'],
    finishes: [
      {
        id: 'warm-walnut-storage',
        name: 'Warm Walnut Satin',
        materialGroup: 'Solid Wood',
        swatchHex: '#633F28',
        productImages: [
          {
            src: '/images/quadros/bed-frames/storage-headboard-platform-bed-slats.jpg',
            cropMode: 'clean',
            alt: 'Platform bed with built-in headboard cubbies and full solid wood deck slats in bedroom',
          },
          {
            src: '/images/quadros/bed-frames/storage-headboard-platform-bed-dressed.jpg',
            cropMode: 'clean',
            alt: 'Storage headboard platform bed fitted with mattress beside sliding glass closet doors',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Wipe headboard shelves and platform rails with a dry microfiber cloth.',
    downloads: [],
    relatedSpaces: ['residential-dining-and-bedroom-suite'],
    relatedProducts: ['solid-wood-bunk-bed'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'carved-fluted-arch-double-doors',
    sku: 'QDR-DJ-01',
    name: 'Carved Fluted Arch Double Doors',
    collection: 'Doors & Jambs',
    category: 'doors-and-jambs',
    story:
      'Architectural double door panels carved with opposing curved fluted reliefs and recessed geometric linework, custom-milled to your doorway.',
    materials: ['blonde-natural-panel'],
    finishes: [
      {
        id: 'raw-sculpted-wood',
        name: 'Raw Carved / Custom Stain Ready',
        materialGroup: 'Solid Wood',
        swatchHex: '#A78B6F',
        productImages: [
          {
            src: '/images/quadros/panel-doors/carved-fluted-arch-double-doors.jpg',
            cropMode: 'clean',
            alt: 'Pair of carved wooden double doors with opposing curved fluted arcs in sunlight',
          },
          {
            src: '/images/quadros/panel-doors/carved-fluted-arch-doors-site.jpg',
            cropMode: 'clean',
            alt: 'Carved fluted double door slabs staged on site before jamb installation',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Dust fluted grooves gently with a soft dry brush; finish options tailored to indoor or sheltered entry.',
    downloads: [],
    relatedSpaces: ['storefront-pivot-door-fitout'],
    relatedProducts: ['pivot-panel-entry-door', 'raised-panel-double-doors'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'pivot-panel-entry-door',
    sku: 'QDR-DJ-02',
    name: 'Architectural Pivot & Slatted Entry Door',
    collection: 'Doors & Jambs',
    category: 'doors-and-jambs',
    story:
      'Oversized solid wood entry door systems built for pivot hardware or heavy hinges—choose horizontal grooved panels or full vertical slats.',
    materials: ['warm-walnut-hardwood', 'matte-black-steel-hardware'],
    finishes: [
      {
        id: 'horizontal-grooved-pivot',
        name: 'Horizontal Grooved Storefront Pivot',
        materialGroup: 'Solid Wood',
        swatchHex: '#8E5A31',
        productImages: [
          {
            src: '/images/quadros/panel-doors/pivot-panel-door-storefront.jpg',
            cropMode: 'clean',
            objectPosition: '58% 42%',
            alt: 'Horizontal-grooved timber pivot entry door installed within a black steel glass storefront',
          },
        ],
      },
      {
        id: 'vertical-slat-black-pull',
        name: 'Vertical Slatted Leaf & Matte Black Pull',
        materialGroup: 'Solid Wood',
        swatchHex: '#7A482B',
        productImages: [
          {
            src: '/images/quadros/panel-doors/fluted-slat-pivot-door-black-pull.jpg',
            cropMode: 'clean',
            alt: 'Vertical slatted solid timber pivot door fitted with a full-length matte black pull bar in workshop',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'covered-outdoor',
    care: 'Wipe wood panels and matte black pull bar with a clean damp cloth; keep pivot track clear.',
    downloads: [],
    relatedSpaces: ['storefront-pivot-door-fitout'],
    relatedProducts: ['carved-fluted-arch-double-doors', 'raised-panel-double-doors'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'raised-panel-double-doors',
    sku: 'QDR-DJ-03',
    name: 'Three-Panel Double Doors & Solid Jambs',
    collection: 'Doors & Jambs',
    category: 'doors-and-jambs',
    story:
      'Classic three-tier raised-panel double doors delivered complete with solid wood jambs, molded casing, and hardware mortising.',
    materials: ['blonde-natural-panel'],
    finishes: [
      {
        id: 'blonde-satin-finish',
        name: 'Natural Blonde Satin',
        materialGroup: 'Solid Wood',
        swatchHex: '#B89456',
        productImages: [
          {
            src: '/images/quadros/panel-doors/blonde-raised-panel-double-doors-installed.jpg',
            cropMode: 'clean',
            alt: 'Installed blonde solid wood three-panel double doors with brass lever lockset',
          },
          {
            src: '/images/quadros/panel-doors/blonde-raised-panel-double-doors-front.jpg',
            cropMode: 'clean',
            alt: 'Matched pair of freshly coated raised-panel solid wood doors in the Quadros workshop',
          },
          {
            src: '/images/quadros/panel-doors/blonde-raised-panel-double-doors-angle.jpg',
            cropMode: 'clean',
            alt: 'Angled workshop view showing recessed panel molding depth on double doors',
          },
          {
            src: '/images/quadros/panel-doors/blonde-raised-panel-double-doors-evening.jpg',
            cropMode: 'clean',
            alt: 'Installed double doors swung partially open showing solid jamb framing',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Dust panel edges with a soft cloth and wipe brass hardware dry after cleaning.',
    downloads: [],
    relatedSpaces: ['residential-dining-and-bedroom-suite'],
    relatedProducts: ['carved-fluted-arch-double-doors', 'pivot-panel-entry-door'],
    featured: false,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'curved-velvet-lounge-sofa',
    sku: 'QDR-UP-01',
    name: 'Serpentine Three-Tier Velvet Sofa',
    collection: 'Upholstery',
    category: 'upholstery',
    story:
      'Custom-curved commercial and living room banquette built on a solid hardwood frame with stacked three-tier plush velvet cushioning.',
    materials: ['velvet-and-boucle-upholstery', 'warm-walnut-hardwood'],
    finishes: [
      {
        id: 'blush-velvet',
        name: 'Blush Rose Velvet',
        materialGroup: 'Upholstery',
        swatchHex: '#C7A9A7',
        productImages: [
          {
            src: '/images/quadros/upholstery/curved-velvet-lounge-sofa.jpg',
            cropMode: 'clean',
            alt: 'Serpentine three-tier blush velvet lounge sofa with matching throw pillows in commercial salon',
          },
          {
            src: '/images/quadros/upholstery/curved-velvet-lounge-sofa-right.jpg',
            cropMode: 'clean',
            alt: 'Right chaise curve of three-tier velvet sofa showing smooth upholstery piping',
          },
          {
            src: '/images/quadros/upholstery/curved-velvet-lounge-sofa-left.jpg',
            cropMode: 'clean',
            alt: 'Left curve view of blush velvet lounge sofa beside backlit wall mirror',
          },
          {
            src: '/images/quadros/upholstery/curved-velvet-lounge-sofa-detail.jpg',
            cropMode: 'clean',
            alt: 'Close-up of stacked three-tier velvet upholstery curve and backrest stitching',
          },
          {
            src: '/images/quadros/upholstery/custom-sofa-hardwood-frame-workshop.jpg',
            cropMode: 'clean',
            alt: 'Custom curved solid hardwood sofa frame under construction before foam and fabric',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Brush velvet pile lightly and spot-clean spills using mild upholstery cleaner.',
    downloads: [],
    relatedSpaces: ['commercial-lounge-upholstery'],
    relatedProducts: ['grid-tufted-l-sectional-sofa', 'boucle-channel-lounge-chair'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'grid-tufted-l-sectional-sofa',
    sku: 'QDR-UP-02',
    name: 'Grid-Tufted Sectional & Bolster Daybed',
    collection: 'Upholstery',
    category: 'upholstery',
    story:
      'Modular channel-grid L-sectional with wide chaise lounge and companion bolster-arm daybed, tailored to fit living rooms or suites.',
    materials: ['velvet-and-boucle-upholstery'],
    finishes: [
      {
        id: 'oatmeal-grid-sectional',
        name: 'Oatmeal Grid-Tufted Weave',
        materialGroup: 'Upholstery',
        swatchHex: '#CFCBC2',
        productImages: [
          {
            src: '/images/quadros/upholstery/grid-tufted-l-sectional-sofa.jpg',
            cropMode: 'clean',
            alt: 'Channel and grid-tufted L-shaped sectional sofa with deep left chaise lounge',
          },
        ],
      },
      {
        id: 'ivory-bolster-daybed',
        name: 'Ivory Woven Bolster Daybed',
        materialGroup: 'Upholstery',
        swatchHex: '#DFDBD0',
        productImages: [
          {
            src: '/images/quadros/upholstery/bolster-daybed-bench-wrapped.jpg',
            cropMode: 'clean',
            alt: 'Upholstered ivory daybed bench with rounded cylinder bolsters wrapped for delivery',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Vacuum crevices weekly using a soft brush attachment.',
    downloads: [],
    relatedSpaces: ['commercial-lounge-upholstery'],
    relatedProducts: ['curved-velvet-lounge-sofa', 'boucle-channel-lounge-chair'],
    featured: true,
    priceNote: 'Made to order — message for a free quote',
  },
  {
    slug: 'boucle-channel-lounge-chair',
    sku: 'QDR-UP-03',
    name: 'Sculpted Channel Bouclé Accent Chair',
    collection: 'Upholstery',
    category: 'upholstery',
    story:
      'Low-slung round barrel chair wrapped in ribbed upholstery channels with a deep inset seat cushion and matching throw pillow.',
    materials: ['velvet-and-boucle-upholstery'],
    finishes: [
      {
        id: 'warm-ivory-boucle',
        name: 'Warm Ivory Bouclé',
        materialGroup: 'Upholstery',
        swatchHex: '#D8D3C9',
        productImages: [
          {
            src: '/images/quadros/upholstery/boucle-channel-lounge-chair-closeup.jpg',
            cropMode: 'clean',
            alt: 'Close-up of channel-ribbed ivory bouclé barrel accent chair with matching square pillow',
          },
          {
            src: '/images/quadros/upholstery/boucle-channel-lounge-chair-living-room.jpg',
            cropMode: 'clean',
            alt: 'Ivory bouclé barrel lounge chair styled in a sunlit corner beside a black sectional sofa',
          },
        ],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Blot spills gently without rubbing; vacuum bouclé texture with low suction.',
    downloads: [],
    relatedSpaces: ['commercial-lounge-upholstery'],
    relatedProducts: ['curved-velvet-lounge-sofa', 'grid-tufted-l-sectional-sofa'],
    featured: false,
    priceNote: 'Made to order — message for a free quote',
  },
];
