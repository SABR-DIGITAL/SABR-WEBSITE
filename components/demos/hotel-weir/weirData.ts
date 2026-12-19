export const WEIR_IMAGES = {
  suiteHero: '/images/hotel-demos/weir-suite-hero.webp',
  bathSpa: '/images/hotel-demos/weir-bath-spa.webp',
  diningPlate: '/images/hotel-demos/weir-dining-plate.webp',
  barCocktails: '/images/hotel-demos/weir-bar-cocktails.webp',
  thermalPool: '/images/hotel-demos/weir-thermal-pool.webp',
  riverGrounds: '/images/hotel-demos/weir-river-grounds.webp',
};

if (typeof window !== 'undefined') {
  Object.values(WEIR_IMAGES).forEach((src, idx) => {
    const img = new Image();
    img.decoding = idx === 0 ? 'sync' : 'async';
    (img as any).fetchPriority = idx < 3 ? 'high' : 'auto';
    img.src = src;
    img.decode?.().catch(() => {});
  });
}

export interface WeirHeroSlide {
  image: string;
  alt: string;
  caption: string;
}

export const WEIR_HERO_SLIDES: WeirHeroSlide[] = [
  {
    image: WEIR_IMAGES.suiteHero,
    alt: 'River-facing limestone suite with Belgian linen bed and tall black-framed windows at The Weir House',
    caption: 'The River Suites',
  },
  {
    image: WEIR_IMAGES.bathSpa,
    alt: 'Freestanding soaking bath framed by a tall limestone arch overlooking the misty river bridge',
    caption: 'The Arch Bath Suite',
  },
  {
    image: WEIR_IMAGES.diningPlate,
    alt: 'Seasonal pan-roasted sea bream served on handmade stoneware in the sunlit conservatory',
    caption: 'The Conservatory Kitchen',
  },
  {
    image: WEIR_IMAGES.barCocktails,
    alt: 'Chilled botanical gin martini and amber negroni beside the limestone river terrace',
    caption: 'The Drawing Room & Terrace',
  },
  {
    image: WEIR_IMAGES.riverGrounds,
    alt: 'Golden-hour view of the arched limestone bridge and weeping willows along the millstream',
    caption: 'The Millstream Grounds',
  },
];

export interface WeirRoom {
  id: string;
  sideLabel: string;
  name: string;
  rate: string;
  size: string;
  summary: string;
  details: string[];
  image: string;
  gallery: { src: string; caption: string }[];
}

export const WEIR_ROOMS: WeirRoom[] = [
  {
    id: 'meadow-double',
    sideLabel: '01 · MEADOW',
    name: 'Meadow Double',
    rate: '£265',
    size: '28 sq m',
    summary:
      'Quietly positioned above the wildflower meadow with exposed pale oak timbers, Belgian flax linen, and morning sun pouring through tall casement windows.',
    details: [
      'King-size Harrison Spinks mattress dressed in stonewashed Belgian linen',
      'Walk-in limestone rainfall shower with wild chamomile apothecary',
      'Full thermal bathhouse access and cooked Cotswold breakfast included',
    ],
    image: WEIR_IMAGES.suiteHero,
    gallery: [
      { src: WEIR_IMAGES.suiteHero, caption: 'Sunlit oak beams & river-facing casements' },
      { src: WEIR_IMAGES.bathSpa, caption: 'Limestone bathing sanctuary' },
      { src: WEIR_IMAGES.riverGrounds, caption: 'Morning view across the meadow bridge' },
    ],
  },
  {
    id: 'arch-bath-suite',
    sideLabel: '02 · ARCH SUITE',
    name: 'The Arch Bath Suite',
    rate: '£385',
    size: '44 sq m',
    summary:
      'Our signature riverside sanctuary, centred around a vaulted Cotswold stone arch framing the millstream bridge and a deep sculptural soaking tub set beside the window.',
    details: [
      'Super-king suite with freestanding matte-stone soaking bath overlooking the water',
      'Private seated reading alcove, Roberts radio, and curated vinyl shelf',
      'Complimentary evening aperitif in the Drawing Room and full thermal spa access',
    ],
    image: WEIR_IMAGES.bathSpa,
    gallery: [
      { src: WEIR_IMAGES.bathSpa, caption: 'Arched limestone window & freestanding soaking bath' },
      { src: WEIR_IMAGES.suiteHero, caption: 'Super-king bedroom with natural oak beams' },
      { src: WEIR_IMAGES.thermalPool, caption: 'Direct robe access to the thermal pavilion' },
    ],
  },
  {
    id: 'river-loft',
    sideLabel: '03 · MILL LOFT',
    name: 'The Millstream Loft',
    rate: '£440',
    size: '56 sq m',
    summary:
      'Spanning the gable end of the former grain mill with dual-aspect river views, vaulted timber eaves, honed travertine hearth, and an expansive dressing room.',
    details: [
      'Dual-aspect corner views over the weir pool and willow walk',
      'Dedicated drawing area, espresso bar, and private stocked botanical larder',
      'Priority conservatory dinner seating and late midday check-out',
    ],
    image: WEIR_IMAGES.riverGrounds,
    gallery: [
      { src: WEIR_IMAGES.riverGrounds, caption: 'Views across the historic arched bridge' },
      { src: WEIR_IMAGES.suiteHero, caption: 'Vaulted loft sleeping quarters' },
      { src: WEIR_IMAGES.barCocktails, caption: 'Private aperitif service' },
    ],
  },
];

export interface WeirMenuSection {
  category: string;
  items: { name: string; description: string; price: string }[];
}

export interface WeirMenuTab {
  id: string;
  label: string;
  subtitle: string;
  sections: WeirMenuSection[];
}

export const WEIR_MENUS: WeirMenuTab[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    subtitle: 'Served daily 7:30am – 10:30am in the Conservatory',
    sections: [
      {
        category: 'From the Larder & Bakery',
        items: [
          {
            name: 'Warm Sourdough & Cultured Butter',
            description: 'Orchard plum preserve, Cotswold raw blossom honey',
            price: '£7',
          },
          {
            name: 'Poached Rhubarb & Sheep’s Milk Yoghurt',
            description: 'Toasted oat granola, crushed pistachio, elderflower syrup',
            price: '£11',
          },
          {
            name: 'Buckwheat Galette',
            description: 'Smoked trout roe, crème fraîche, snipped chives',
            price: '£15',
          },
        ],
      },
      {
        category: 'Cooked to Order',
        items: [
          {
            name: 'The Weir House Full Breakfast',
            description: 'Gloucestershire dry-cured bacon, herb sausage, poached Clarence Court eggs, roasted vine tomato, sourdough',
            price: '£19',
          },
          {
            name: 'Severn & Wye Smoked Salmon',
            description: 'Soft-scrambled eggs, brown butter crumpet, lemon',
            price: '£17',
          },
          {
            name: 'Wild Mushrooms on Grilled Country Loaf',
            description: 'Thyme emulsion, aged Berkswell shavings, crispy sage',
            price: '£15',
          },
        ],
      },
    ],
  },
  {
    id: 'all-day',
    label: 'All-Day Dining',
    subtitle: 'Lunch 12:00pm – 2:45pm · Dinner 6:00pm – 9:30pm',
    sections: [
      {
        category: 'First Plates',
        items: [
          {
            name: 'Chalk Stream Trout Crudo',
            description: 'Green gooseberry, pickled cucumber, buttermilk & dill oil',
            price: '£15',
          },
          {
            name: 'Heritage Beetroot & Whipped Goat’s Curd',
            description: 'Candied walnut, bitter leaves, aged cider reduction',
            price: '£13',
          },
          {
            name: 'Hand-Dived Dorset Scallops',
            description: 'Cauliflower purée, sea aster, hazelnut brown butter',
            price: '£18',
          },
        ],
      },
      {
        category: 'Main Courses',
        items: [
          {
            name: 'Pan-Roasted Line-Caught Sea Bream',
            description: 'Charred baby leeks, sea purslane, warm sorrel & herb velouté',
            price: '£31',
          },
          {
            name: 'Cotswold Lamb Rump',
            description: 'Pressed shoulder, wild garlic emulsion, Jersey Royals, rosemary jus',
            price: '£34',
          },
          {
            name: 'Roasted Crown Prince Squash Agnolotti',
            description: 'Sage butter, toasted pumpkin seed praline, 24-month aged Comté',
            price: '£25',
          },
        ],
      },
    ],
  },
  {
    id: 'sunday',
    label: 'Sunday Roast',
    subtitle: 'Served Sundays 12:00pm – 4:30pm · Three Courses £54',
    sections: [
      {
        category: 'From the Hearth',
        items: [
          {
            name: '35-Day Dry-Aged Hereford Sirloin',
            description: 'Duck-fat roast potatoes, Yorkshire pudding, glazed carrots, horseradish cream, bone marrow gravy',
            price: '£32',
          },
          {
            name: 'Slow-Roasted Cotswold Pork Belly',
            description: 'Bramley apple compote, buttered savoy cabbage, crackling, cider jus',
            price: '£28',
          },
          {
            name: 'Celeriac & Wild Mushroom Pithivier',
            description: 'Truffled mash, heritage greens, thyme vegetable reduction',
            price: '£24',
          },
        ],
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Cellar & Bar',
    subtitle: 'Served daily 11:00am – 11:00pm in the Drawing Room & River Terrace',
    sections: [
      {
        category: 'House Cocktails',
        items: [
          {
            name: 'The Weir Vesper',
            description: 'Cotswold botanical gin, dry English vermouth, chilled lemon oil',
            price: '£15',
          },
          {
            name: 'Millstream Negroni',
            description: 'Small-batch bitter aperitivo, aged sweet vermouth, Seville orange peel',
            price: '£14',
          },
          {
            name: 'Meadow Spritz (Zero Proof)',
            description: 'Distilled meadowsweet, verjus blanc, chilled sparkling spring water',
            price: '£9',
          },
        ],
      },
      {
        category: 'By the Glass',
        items: [
          {
            name: 'Gusbourne Blanc de Blancs, Kent',
            description: 'Crisp green apple, toasted brioche, fine chalky minerality',
            price: '£16',
          },
          {
            name: 'Domaine Vacheron Sancerre Blanc',
            description: 'Biodynamic Loire Sauvignon with bright citrus and wet flint',
            price: '£15',
          },
          {
            name: 'Bourgogne Pinot Noir, Domaine Chanson',
            description: 'Silky red cherry, wild violet, delicate French oak',
            price: '£14',
          },
        ],
      },
    ],
  },
];

export interface WeirSpaRitual {
  id: string;
  duration: string;
  title: string;
  price: string;
  description: string;
}

export const WEIR_SPA_RITUALS: WeirSpaRitual[] = [
  {
    id: 'mineral-calm',
    duration: '60 MIN',
    title: 'Warm River Stone & Botanical Massage',
    price: '£125',
    description:
      'Slow, rhythmic myofascial release using hand-warmed Cotswold river stones and organic rosemary, lavender, and sweet almond oil.',
  },
  {
    id: 'cellular-facial',
    duration: '75 MIN',
    title: 'Luminous Botanical Sculpting Facial',
    price: '£145',
    description:
      'Lymphatic drainage, cold-pressed rosehip elixir, and quartz gua sha to restore natural radiance and calm tension.',
  },
  {
    id: 'thermal-morning',
    duration: 'HALF DAY',
    title: 'Morning Thermal Pass & Conservatory Lunch',
    price: '£135',
    description:
      'Three unhurried hours in our indoor-outdoor thermal hydrotherapy pool, cedar sauna, and steam room, followed by two seasonal courses by the water.',
  },
  {
    id: 'twilight-soak',
    duration: 'EVENING',
    title: 'Twilight Thermal Soak & Aperitif',
    price: '£95',
    description:
      'Dusk access to the warm mineral pool overlooking the misty meadows with a chilled glass of English sparkling wine on the terrace.',
  },
];

export const WEIR_USEFUL_INFO = [
  {
    q: 'Check-in & check-out times',
    a: 'Rooms are ready from 3:00pm on the day of arrival, and check-out is at 11:00am. Should you arrive early, our reception team will gladly store your luggage while you enjoy coffee on the river terrace or a walk along the millstream.',
  },
  {
    q: 'Thermal Spa access for residents',
    a: 'All overnight guests receive complimentary access to the indoor-outdoor thermal hydrotherapy pool, cedarwood sauna, and riverside relaxation deck throughout their stay. We recommend reserving bespoke treatments at least 10 days ahead.',
  },
  {
    q: 'Dogs & countryside walks',
    a: 'Well-behaved dogs are warmly welcomed in our ground-floor Meadow Rooms and in the Drawing Room bar (£25 per stay, including a woollen bed, bowls, and natural treats). Scenic riverside footpaths begin directly beyond the stone bridge.',
  },
  {
    q: 'Parking & EV charging',
    a: 'Complimentary private gravel parking is available on the estate for all hotel, dining, and spa guests, including four dedicated 22kW electric vehicle charging bays.',
  },
  {
    q: 'Accessibility & lift access',
    a: 'Our Conservatory restaurant, Drawing Room, Thermal Pavilion, and two ground-floor limestone suites offer step-free access throughout.',
  },
  {
    q: 'Cancellation & flexible stays',
    a: 'Direct reservations may be amended or cancelled free of charge up to 48 hours prior to arrival. Gift vouchers remain valid for 18 months from date of issue.',
  },
];

export const WEIR_EXPLORE_PLACES = [
  {
    sideLabel: '01 · MILLSTREAM',
    title: 'The Coln Valley Footpath',
    distance: '0 mins · From our stone bridge',
    description:
      'Step across the arched limestone bridge at the bottom of our garden onto four miles of peaceful riverside trail winding past water meadows, trout pools, and weeping willows.',
    image: WEIR_IMAGES.riverGrounds,
  },
  {
    sideLabel: '02 · ARCHITECTURE',
    title: 'Arlington Row & Limestone Lanes',
    distance: '6 mins walk',
    description:
      'Wander early in the morning before the village wakes, taking in fourteenth-century weavers’ cottages, ancient dry-stone walls, and quiet Norman parish churches.',
    image: WEIR_IMAGES.bathSpa,
  },
  {
    sideLabel: '03 · SANCTUARY',
    title: 'Private River Terrace & Botanical Gardens',
    distance: 'On the estate',
    description:
      'Spend an unhurried afternoon beneath the willow trees with a chilled glass of English sparkling wine, listening only to the gentle spill of the historic mill weir.',
    image: WEIR_IMAGES.barCocktails,
  },
];
