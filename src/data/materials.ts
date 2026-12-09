import type { MaterialItem } from '@/types/catalog';

export const MATERIALS: MaterialItem[] = [
  {
    slug: 'walnut',
    name: 'Solid Hardwood (Amber Oil)',
    group: 'Timber',
    origin: 'Kiln-Seasoned Hardwood Stock',
    lightBehavior:
      'Interlocking ribbon grain shifts from warm honey-amber in direct daylight to deep burnished chestnut in raking evening light.',
    care: 'Dust with a dry cotton cloth. Re-apply natural hardwax or satin oil every 18–24 months; wipe spills promptly.',
    swatchHex: '#7D4624',
  },
  {
    slug: 'mahogany',
    name: 'Seasoned Hardwood (Roast)',
    group: 'Timber',
    origin: 'Kiln-Seasoned Hardwood Stock',
    lightBehavior:
      'Fine, even pore structure absorbs satin oil to yield a quiet, uniform reddish-brown lustre without glare.',
    care: 'Avoid direct afternoon sun near unshaded glass. Clean with a lightly dampened cloth and dry immediately along the grain.',
    swatchHex: '#5A321C',
  },
  {
    slug: 'woven-linen',
    name: 'Woven Oatmeal & Charcoal Linen',
    group: 'Upholstery',
    origin: 'Woven Textile Mill',
    lightBehavior:
      'Matte slub weave softens sharp architectural timber edges and diffuses ambient light across seat cushions.',
    care: 'Vacuum weekly with a soft brush nozzle. Spot-clean with pH-neutral upholstery foam.',
    swatchHex: '#9C9488',
  },
  {
    slug: 'powder-coated-steel',
    name: 'Matte Black Powder-Coated Steel',
    group: 'Metal & Glass',
    origin: 'Fabricated in studio',
    lightBehavior:
      'Micro-textured matte finish absorbs light completely, grounding heavy single-slab timber tops.',
    care: 'Wipe with a soft dry or slightly damp microfiber cloth. Do not use abrasive pads.',
    swatchHex: '#1E1D1B',
  },
  {
    slug: 'tempered-glass',
    name: 'Clear & Smoked Tempered Glass',
    group: 'Metal & Glass',
    origin: 'Architectural Glassworks',
    lightBehavior:
      'Inlaid flush between solid timber beams to let floor and base joinery read through the tabletop.',
    care: 'Clean with ammonia-free glass cleaner and a lint-free cloth.',
    swatchHex: '#C8CECE',
  },
];
