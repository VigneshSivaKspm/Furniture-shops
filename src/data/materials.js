export const MATERIAL_CATEGORIES = [
  {
    id: 'natural-wood',
    category: 'Natural Wood Concepts',
    summary: 'Teak-inspired, oak-inspired and walnut-inspired finishes highlighting natural grain appearances.',
    swatches: [
      {
        id: 'smoked-walnut',
        name: 'Smoked Walnut Concept',
        color: '#594437',
        textureImage: '/images/mat-wood.webp',
        visualTexture: 'Deep chocolate-brown straight and cathedral wood grain with subtle matte sheen.',
        characteristics:
          'Rich warm undertones that ground open living spaces and pair effortlessly with linen or brass accents.',
        applications: 'Dining tables, executive desks, fluted console fronts, coffee table bases',
        care: 'Dust with a dry soft cloth along the grain; wipe moisture promptly and avoid direct heat.',
      },
      {
        id: 'teak-inspired',
        name: 'Warm Teak-Inspired Finish',
        color: '#8C5E3C',
        textureImage: '/images/mat-wood.webp',
        visualTexture: 'Golden-amber timber tone with flowing linear grain variation.',
        characteristics:
          'Evokes classic Indian and Scandinavian timber warmth across living and sheltered outdoor silhouettes.',
        applications: 'Lounge chair frames, dining chairs, balcony seating, sideboards',
        care: 'Follow finish-specific conditioning guidance and shield from prolonged standing water.',
      },
      {
        id: 'oak-inspired',
        name: 'Natural Oak-Inspired Finish',
        color: '#C29E75',
        textureImage: '/images/mat-wood.webp',
        visualTexture: 'Light honey-blonde grain appearance with fine natural pore texture.',
        characteristics:
          'Brightens compact apartments and calm minimalist bedrooms without visual heaviness.',
        applications: 'Bedside tables, bookshelves, study desks, four-seater dining tables',
        care: 'Clean gently with a barely damp microfibre cloth and dry immediately.',
      },
    ],
  },
  {
    id: 'engineered-wood',
    category: 'Engineered Wood Concepts',
    summary: 'Smooth laminate finishes, veneer-inspired surfaces and contemporary decorative finishes.',
    swatches: [
      {
        id: 'matte-oat-laminate',
        name: 'Smooth Soft-Oat Laminate',
        color: '#DFD6C7',
        textureImage: '/images/mat-linen.webp',
        visualTexture: 'Uniform low-glare matte surface with subtle warm-ivory softness.',
        characteristics:
          'Offers calm visual continuity for tall wardrobes, storage units and modular cabinets.',
        applications: 'Sliding-door wardrobes, bedroom storage, study shelving',
        care: 'Wipe with a soft damp cloth and mild soap solution if needed; avoid abrasive pads.',
      },
      {
        id: 'veneer-ash',
        name: 'Dark Ash Veneer-Inspired Surface',
        color: '#3F3A35',
        textureImage: '/images/mat-wood.webp',
        visualTexture: 'Fine-grain architectural dark timber veneer appearance.',
        characteristics:
          'Creates clean shadow lines for entertainment consoles and contemporary office cabinetry.',
        applications: 'Low-profile TV consoles, conference credenzas, reception panels',
        care: 'Avoid harsh ammonia cleaners; use dry or lightly dampened lint-free cloths.',
      },
    ],
  },
  {
    id: 'upholstery-fabrics',
    category: 'Upholstery Fabrics',
    summary: 'Linen-style textures, velvet-style upholstery and tactile woven neutral or accent fabrics.',
    swatches: [
      {
        id: 'oat-linen-weave',
        name: 'Oat Linen-Style Weave',
        color: '#E5DDD0',
        textureImage: '/images/mat-linen.webp',
        visualTexture: 'Breathable slubbed cross-weave with relaxed organic texture.',
        characteristics:
          'Inviting, airy tactile character suited to family sofas and upholstered bed headboards.',
        applications: 'Modular sofas, three-seater sofas, upholstered beds, dining chair seats',
        care: 'Remove surface dust with a soft upholstery brush; follow fabric-specific spot care.',
      },
      {
        id: 'terracotta-boucle',
        name: 'Warm Terracotta Textured Weave',
        color: '#B76D51',
        textureImage: '/images/mat-fabric.webp',
        visualTexture: 'Looped tactile yarn texture in rich earthy terracotta tones.',
        characteristics:
          'Adds focal warmth and depth to reading chairs, accent ottomans and throw seating.',
        applications: 'Accent armchairs, lounge seating, bolster cushions',
        care: 'Blot spills gently rather than rubbing; vacuum lightly using low suction.',
      },
      {
        id: 'muted-olive-velvet',
        name: 'Muted Olive Velvet-Style Upholstery',
        color: '#737B63',
        textureImage: '/images/mat-fabric.webp',
        visualTexture: 'Soft directional pile with calm muted botanical sheen.',
        characteristics:
          'Refined upholstery option for hospitality lounges, dining chairs and statement sofas.',
        applications: 'Hospitality seating, accent chairs, headboard panels',
        care: 'Brush lightly in the direction of the pile and consult material-specific cleaning notes.',
      },
    ],
  },
  {
    id: 'leather-style',
    category: 'Leather-Style Materials',
    summary:
      'Illustrative warm tan, deep brown and charcoal leather-style concepts (distinct from genuine animal hide).',
    swatches: [
      {
        id: 'warm-tan-synthetic',
        name: 'Warm Tan Leather-Style (Illustrative Synthetic)',
        color: '#A96B42',
        textureImage: '/images/mat-leather.webp',
        visualTexture: 'Supple pebbled grain appearance with warm saddle undertones.',
        characteristics:
          'Demonstrates an illustrative synthetic leather-style alternative distinct from genuine natural leather.',
        applications: 'Lounge chairs, headboard straps, study chair upholstery',
        care: 'Wipe with a soft damp cloth; use only cleaners intended for synthetic/leather-style finishes.',
      },
      {
        id: 'espresso-leather-style',
        name: 'Deep Brown & Charcoal Leather-Style',
        color: '#3B2F2A',
        textureImage: '/images/mat-leather.webp',
        visualTexture: 'Smooth matte grain aesthetic in deep espresso and charcoal tones.',
        characteristics:
          'Suited to executive offices, reception seating and structured lounge silhouettes. Actual genuine vs. synthetic specification must be confirmed with a supplier.',
        applications: 'Executive seating, reception benches, study chairs',
        care: 'Avoid harsh solvents or alcohol-based wipes; condition only per exact material guide.',
      },
    ],
  },
  {
    id: 'metal-finishes',
    category: 'Metal Finishes',
    summary: 'Matte black, brushed metal and warm metallic accents for structural legs and hardware.',
    swatches: [
      {
        id: 'matte-charcoal-metal',
        name: 'Matte Charcoal Powder-Coat',
        color: '#2A2E2B',
        textureImage: '/images/mat-metal.webp',
        visualTexture: 'Low-sheen architectural dark mineral finish.',
        characteristics:
          'Anchors desks, shelving uprights and minimalist chair legs with slim structural profiles.',
        applications: 'Executive desk legs, bookcase frames, side table bases',
        care: 'Wipe with a dry or slightly damp cloth; avoid abrasive sponges.',
      },
      {
        id: 'brushed-warm-brass',
        name: 'Brushed Warm Metallic Accent',
        color: '#B69A6B',
        textureImage: '/images/mat-metal.webp',
        visualTexture: 'Fine directional satin sheen in muted champagne-brass tone.',
        characteristics:
          'Provides subtle architectural detail on cabinet pulls, lamp stems and table inlays.',
        applications: 'Wardrobe handles, dining chair ferrules, decorative console trim',
        care: 'Clean gently with a dry microfibre cloth; avoid acidic metal polishes.',
      },
    ],
  },
  {
    id: 'stone-surface',
    category: 'Stone and Surface Concepts',
    summary: 'Marble-inspired surfaces, ceramic-inspired finishes and neutral decorative tabletops.',
    swatches: [
      {
        id: 'travertine-inspired',
        name: 'Sand Travertine-Inspired Surface',
        color: '#DDD3C3',
        textureImage: '/images/mat-marble.webp',
        visualTexture: 'Honed warm limestone aesthetic with subtle linear sedimentary movement.',
        characteristics:
          'Brings serene architectural permanence to coffee tables, side tables and console tops.',
        applications: 'Round coffee tables, end tables, reception countertops',
        care: 'Use coasters for beverages and wipe with a pH-neutral damp cloth.',
      },
      {
        id: 'ceramic-linen-top',
        name: 'Neutral Ceramic-Inspired Tabletop',
        color: '#EDE7DC',
        textureImage: '/images/mat-marble.webp',
        visualTexture: 'Fine matte mineral surface in warm ivory-grey tones.',
        characteristics:
          'Contemporary decorative tabletop concept for dining and hospitality environments.',
        applications: 'Extendable dining concepts, café tables, sideboards',
        care: 'Clean with mild soap and water; avoid dropping heavy objects onto corners.',
      },
    ],
  },
];
