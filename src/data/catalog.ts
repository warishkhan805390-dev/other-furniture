import { Product, RoomHotspot } from '../types/furniture';

export const HERO_IMAGE = '/src/assets/images/hero_sling_chair_1795802901099.jpg';
export const LIVING_BANNER_IMAGE = '/src/assets/images/story_living_room_1795802902198.jpg';
export const DINING_SHOWCASE_IMAGE = '/src/assets/images/showcase_dining_look_1795802902943.jpg';
export const POEIA_PRINTS_IMAGE = '/src/assets/images/product_poeia_prints_1795802904490.jpg';

export const CATEGORIES: Array<'All' | Product['category']> = [
  'All',
  'New in',
  'Sofas',
  'Chairs',
  'Tables',
  'Decor',
];

export const PRODUCTS: Product[] = [
  {
    id: 'carol-armchair',
    name: 'Carol',
    category: 'Chairs',
    subtitle: 'Channel-tufted velvet armchair on walnut legs',
    description:
      'Designed for lingering conversations, Carol pairs tailored vertical upholstery with slender solid walnut legs and a supportive low-slung silhouette.',
    price: 1250,
    isPopular: true,
    visualKind: 'carol-armchair',
    imageAlt: 'Carol channel-tufted velvet armchair on slender walnut wood legs',
    dimensions: '78 W × 82 D × 76 H cm',
    materials: 'OEKO-TEX cotton velvet, FSC-certified walnut',
    leadTime: 'In stock · Ships in 3–5 days',
    variants: [
      { id: 'olive', name: 'Forest Olive', swatchHex: '#3B5733', secondaryHex: '#2A3F24' },
      { id: 'terracotta', name: 'Burnt Sienna', swatchHex: '#C25E33', secondaryHex: '#944321' },
      { id: 'charcoal', name: 'Warm Charcoal', swatchHex: '#3A3936', secondaryHex: '#252422' },
    ],
  },
  {
    id: 'lyra-chair',
    name: 'Lyra',
    category: 'Chairs',
    subtitle: 'Sculptural arched bouclé lounge chair',
    description:
      'Soft architectural curves meet tactile Belgian bouclé. Lyra anchors quiet reading corners with its continuous arched backrest and rounded tubular legs.',
    price: 850,
    isPopular: true,
    isNew: true,
    visualKind: 'lyra-chair',
    imageAlt: 'Lyra sculptural white boucle arched lounge chair',
    dimensions: '72 W × 74 D × 79 H cm',
    materials: 'Belgian wool-blend bouclé, kiln-dried beech core',
    leadTime: 'In stock · Ships in 3–5 days',
    variants: [
      { id: 'chalk', name: 'Warm Chalk', swatchHex: '#EDEAE2', secondaryHex: '#DCD6C9' },
      { id: 'oat', name: 'Oatmeal Linen', swatchHex: '#D8CEBC', secondaryHex: '#BFB29B' },
      { id: 'espresso', name: 'Mocha Bouclé', swatchHex: '#6E5A4B', secondaryHex: '#4E3F33' },
    ],
  },
  {
    id: 'nonna-dining-set',
    name: 'Nonna',
    category: 'Tables',
    subtitle: 'Round smoked walnut pedestal dining table',
    description:
      'Built for intimate gatherings, the Nonna round dining table highlights book-matched walnut veneer and gently chamfered edges that invite touch.',
    price: 1480,
    isPopular: true,
    visualKind: 'nonna-table',
    imageAlt: 'Nonna round walnut dining table with sculpted pedestal base',
    dimensions: '130 Ø × 74 H cm',
    materials: 'FSC smoked walnut, matte natural oil finish',
    leadTime: 'Made to order · 2–3 weeks',
    variants: [
      { id: 'walnut', name: 'Smoked Walnut', swatchHex: '#5C4332', secondaryHex: '#3E2B1E' },
      { id: 'oak', name: 'Natural White Oak', swatchHex: '#C8A984', secondaryHex: '#A68761' },
    ],
  },
  {
    id: 'bari-dining-chair',
    name: 'Bari',
    category: 'Chairs',
    subtitle: 'Minimalist solid oak dining chair',
    description:
      'Lightweight yet remarkably sturdy, the Bari dining chair features an ergonomic curved backrest and splayed legs crafted from sustainably harvested oak.',
    price: 294,
    originalPrice: 420,
    discountPercent: 30,
    visualKind: 'bari-chair',
    imageAlt: 'Bari minimalist solid oak dining chair with curved backrest',
    dimensions: '51 W × 49 D × 78 H cm',
    materials: 'Solid European oak, water-based matte lacquer',
    leadTime: 'In stock · Ships in 2–4 days',
    variants: [
      { id: 'natural-oak', name: 'Natural Oak', swatchHex: '#C9A97E', secondaryHex: '#A38359' },
      { id: 'black-ash', name: 'Ebonized Ash', swatchHex: '#282725', secondaryHex: '#181816' },
      { id: 'sage-seat', name: 'Sage & Oak', swatchHex: '#7A876E', secondaryHex: '#C9A97E' },
    ],
  },
  {
    id: 'poeia-framed-prints',
    name: 'Poeia',
    category: 'Decor',
    subtitle: 'Framed botanical line-art triptych set of 3',
    description:
      'Three archival giclée botanical studies printed on textured 310gsm cotton rag paper and set within solid light oak frames with museum glass.',
    price: 185,
    originalPrice: 230,
    discountPercent: 20,
    visualKind: 'photo',
    imageSrc: POEIA_PRINTS_IMAGE,
    imageAlt: 'Poeia set of three framed minimalist botanical prints in oak frames',
    dimensions: '3 × (40 W × 50 H cm)',
    materials: '310gsm cotton archival paper, solid white oak frames',
    leadTime: 'In stock · Ships in 2 days',
    variants: [
      { id: 'natural-frame', name: 'Light Oak Frame', swatchHex: '#D1B897', secondaryHex: '#F3EFE6' },
      { id: 'black-frame', name: 'Matte Black Frame', swatchHex: '#232321', secondaryHex: '#F3EFE6' },
    ],
  },
  {
    id: 'soren-leather-sofa',
    name: 'Soren',
    category: 'Sofas',
    subtitle: 'Full-grain cognac leather three-seater sofa',
    description:
      'Upholstered in vegetable-tanned full-grain aniline leather that develops a rich patina over decades, resting on an architectural solid oak plinth.',
    price: 2125,
    originalPrice: 2500,
    discountPercent: 15,
    visualKind: 'soren-sofa',
    imageAlt: 'Soren mid-century cognac leather three-seater sofa',
    dimensions: '218 W × 88 D × 75 H cm',
    materials: 'Vegetable-tanned aniline leather, FSC oak frame',
    leadTime: 'In stock · White-glove delivery',
    variants: [
      { id: 'cognac', name: 'Cognac Tan', swatchHex: '#B66F3E', secondaryHex: '#8E5027' },
      { id: 'espresso', name: 'Dark Espresso', swatchHex: '#4E372B', secondaryHex: '#35241B' },
      { id: 'sand-linen', name: 'Warm Sand Linen', swatchHex: '#CFC5B4', secondaryHex: '#B3A792' },
    ],
  },
  {
    id: 'aarhus-sling-chair',
    name: 'Aarhus',
    category: 'New in',
    subtitle: 'Steel-framed natural canvas sling lounge chair',
    description:
      'Relaxed proportion meets industrial precision. Heavyweight unbleached cotton duck canvas suspended across a powder-coated matte black steel frame.',
    price: 680,
    isNew: true,
    visualKind: 'photo',
    imageSrc: HERO_IMAGE,
    imageAlt: 'Aarhus black steel frame and natural canvas sling lounge chair',
    dimensions: '74 W × 79 D × 71 H cm',
    materials: 'Heavyweight organic cotton canvas, powder-coated steel',
    leadTime: 'In stock · Ships in 3–5 days',
    variants: [
      { id: 'unbleached', name: 'Natural Canvas', swatchHex: '#E5DEC9', secondaryHex: '#1F1F1D' },
      { id: 'slate', name: 'Slate Canvas', swatchHex: '#636661', secondaryHex: '#1F1F1D' },
    ],
  },
  {
    id: 'kobe-oak-table',
    name: 'Kobe',
    category: 'Tables',
    subtitle: 'Architectural solid oak dining table',
    description:
      'Clean-lined Scandinavian joinery with wide plank tops and recessed trestle legs that seat up to eight comfortably without corner obstruction.',
    price: 1890,
    isNew: true,
    visualKind: 'kobe-table',
    imageAlt: 'Kobe rectangular architectural solid oak dining table',
    dimensions: '220 W × 95 D × 75 H cm',
    materials: 'Solid quarter-sawn European oak, soap-treated finish',
    leadTime: 'In stock · White-glove delivery',
    variants: [
      { id: 'soap-oak', name: 'Soap-Treated Oak', swatchHex: '#D8C09E', secondaryHex: '#BC9F79' },
      { id: 'smoked-oak', name: 'Smoked Oak', swatchHex: '#7A624B', secondaryHex: '#594533' },
    ],
  },
  {
    id: 'akari-paper-pendant',
    name: 'Sora',
    category: 'Decor',
    subtitle: 'Hand-pleated mulberry paper pendant lantern',
    description:
      'Diffusing warm ambient light across dining tables and living spaces, Sora is crafted from bamboo ribbing and fine handmade washi paper.',
    price: 310,
    isNew: true,
    visualKind: 'akari-pendant',
    imageAlt: 'Sora sculptural hand-pleated paper pendant lantern',
    dimensions: '55 Ø × 52 H cm',
    materials: 'Handmade mulberry washi paper, split bamboo, linen cord',
    leadTime: 'In stock · Ships in 2 days',
    variants: [
      { id: 'warm-ivory', name: 'Natural Ivory', swatchHex: '#F3EFE4', secondaryHex: '#DCD4C2' },
    ],
  },
];

export const DINING_HOTSPOTS: RoomHotspot[] = [
  {
    id: 'hs-pendant',
    productId: 'akari-paper-pendant',
    xPercent: 50,
    yPercent: 25,
    label: 'Sora Paper Pendant',
  },
  {
    id: 'hs-table',
    productId: 'kobe-oak-table',
    xPercent: 48,
    yPercent: 58,
    label: 'Kobe Dining Table',
  },
  {
    id: 'hs-chair',
    productId: 'bari-dining-chair',
    xPercent: 60,
    yPercent: 70,
    label: 'Bari Dining Chair',
  },
];
