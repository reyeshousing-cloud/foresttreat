/**
 * Forest Treats & Scoops — Brand & Editable Menu Catalog
 * Business owners can easily update sample Naira (₦) prices, descriptions, or availability here.
 */

export const BRAND_INFO = {
  name: 'Forest Treats & Scoops',
  shortName: 'Forest Treats',
  phoneDisplay: '08132645210',
  phoneLink: 'tel:+2348132645210',
  whatsappNumber: '2348132645210',
  address: 'Lekki Conservation Center, Km 19, Lekki-Epe Expressway, Lagos, Nigeria.',
  instagramHandle: '@foresttreatsandscoopsT',
  instagramUrl: 'https://www.instagram.com/foresttreatsandscoopsT/',
  tiktokHandle: '@Foresttreatsscoop',
  tiktokUrl: 'https://www.tiktok.com/@Foresttreatsscoop',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Lekki+Conservation+Center+Km+19+Lekki-Epe+Expressway+Lagos+Nigeria',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Lekki+Conservation+Center,+Km+19,+Lekki-Epe+Expressway,+Lagos,+Nigeria&output=embed',
};

export const HERO_IMAGE = '/src/assets/images/hero_ice_cream_composition_1796221747365.jpg';

export const FEATURE_IMAGES = {
  strawberryVanilla: '/src/assets/images/scoop_strawberry_vanilla_1796221747140.jpg',
  chocolateSundae: '/src/assets/images/scoop_chocolate_sundae_1796221747498.jpg',
  tropicalFruity: '/src/assets/images/scoop_tropical_fruity_1796221748366.jpg',
  berryMilkshake: '/src/assets/images/treat_berry_milkshake_1796221747693.jpg',
  specialPlatter: '/src/assets/images/treat_special_platter_1796221747965.jpg',
};

export const REAL_PHOTOS = {
  kioskFront: '/assets/aistudio/Screenshot_20261202-151545_9ff03b1d.png',
  proposalMoment: '/assets/aistudio/Screenshot_20261202-151635_36494cb1.png',
  missNigeriaVisit: '/assets/aistudio/Screenshot_20261202-151653_ebf1be14.png',
};

export const MENU_CATEGORIES = [
  'All',
  'Signature Scoops',
  'Classic Flavours',
  'Chocolate Lovers',
  'Fruity Delights',
  'Sundaes',
  'Milkshakes',
  'Special Treats',
];

/**
 * Editable sample prices in Nigerian Naira (₦).
 * Update `price` (integer Naira value) to adjust pricing across the entire site.
 */
export const MENU_ITEMS = [
  {
    id: 'forest-pastel-swirl',
    name: 'Forest Pastel Swirl Cone',
    category: 'Signature Scoops',
    price: 3500,
    tag: 'House Favourite',
    description:
      'Velvety strawberry, Madagascar vanilla bean, and cool mint swirled into a golden crisp waffle cone with rainbow sprinkles.',
    image: FEATURE_IMAGES.strawberryVanilla,
    accent: '#F7A6BC',
  },
  {
    id: 'lekki-canopy-triple',
    name: 'Canopy Triple Scoop Cup',
    category: 'Signature Scoops',
    price: 4800,
    tag: 'Signature Trio',
    description:
      'Three generous scoops of strawberry cream, vanilla bean, and mint chip served in a crunchy handmade waffle bowl.',
    image: FEATURE_IMAGES.specialPlatter,
    accent: '#BCE8D9',
  },
  {
    id: 'madagascar-vanilla-bean',
    name: 'Classic Vanilla Bean Scoop',
    category: 'Classic Flavours',
    price: 2500,
    tag: 'Timeless Classic',
    description:
      'Rich, creamy, slow-churned vanilla flecked with real vanilla bean pods for pure nostalgic sweetness.',
    image: FEATURE_IMAGES.strawberryVanilla,
    accent: '#FFC5B4',
  },
  {
    id: 'velvet-strawberry-cream',
    name: 'Sweet Strawberry Cream',
    category: 'Classic Flavours',
    price: 2800,
    tag: 'Creamy Berry',
    description:
      'Sun-ripened strawberries folded into our ultra-smooth cream base for a bright, juicy, crowd-pleasing scoop.',
    image: FEATURE_IMAGES.strawberryVanilla,
    accent: '#F7A6BC',
  },
  {
    id: 'belgian-dark-fudge',
    name: 'Belgian Dark Fudge Scoop',
    category: 'Chocolate Lovers',
    price: 3200,
    tag: 'Rich Cocoa',
    description:
      'Deep, velvety dark chocolate gelato swirled with ribbons of warm cocoa fudge and delicate chocolate shavings.',
    image: FEATURE_IMAGES.chocolateSundae,
    accent: '#4A2520',
  },
  {
    id: 'double-choco-hazelnut',
    name: 'Double Choco Hazelnut Crunch',
    category: 'Chocolate Lovers',
    price: 3800,
    tag: 'Nutty Crunch',
    description:
      'Decadent milk and dark chocolate duo layered with toasted hazelnuts and crisp caramelized wafer bits.',
    image: FEATURE_IMAGES.chocolateSundae,
    accent: '#4A2520',
  },
  {
    id: 'tropical-mango-bliss',
    name: 'Lagos Mango & Coconut Sorbet',
    category: 'Fruity Delights',
    price: 3000,
    tag: 'Tropical Fresh',
    description:
      'Golden ripe mango paired with silky toasted coconut cream in a crisp golden waffle cup.',
    image: FEATURE_IMAGES.tropicalFruity,
    accent: '#FFE52B',
  },
  {
    id: 'zobo-berry-sorbet',
    name: 'Hibiscus Berry Burst Scoop',
    category: 'Fruity Delights',
    price: 3000,
    tag: 'Refreshing Zest',
    description:
      'Inspired by Nigerian zobo — tangy crimson hibiscus infused with sweet berries and fresh mint leaves.',
    image: FEATURE_IMAGES.tropicalFruity,
    accent: '#F7A6BC',
  },
  {
    id: 'royal-fudge-sundae',
    name: 'Royal Fudge & Wafer Sundae',
    category: 'Sundaes',
    price: 5200,
    tag: 'Best Seller',
    description:
      'Double dark chocolate scoops drenched in glossy hot fudge, whipped vanilla cream, roasted nuts, and a crisp wafer roll.',
    image: FEATURE_IMAGES.chocolateSundae,
    accent: '#490D25',
  },
  {
    id: 'strawberry-dream-sundae',
    name: 'Strawberry Dream Parfait Sundae',
    category: 'Sundaes',
    price: 5000,
    tag: 'Sweet Indulgence',
    description:
      'Layered strawberry and vanilla scoops crowned with whipped cream, berry compote, fresh strawberries, and sprinkles.',
    image: FEATURE_IMAGES.specialPlatter,
    accent: '#F7A6BC',
  },
  {
    id: 'pink-berry-thickshake',
    name: 'Pink Berry Swirl Milkshake',
    category: 'Milkshakes',
    price: 4500,
    tag: 'Thick & Creamy',
    description:
      'Hand-spun strawberry ice cream blended to chilled perfection, finished with whipped cream, berry drizzle, and a wafer straw.',
    image: FEATURE_IMAGES.berryMilkshake,
    accent: '#F7A6BC',
  },
  {
    id: 'choco-vanilla-freakshake',
    name: 'Choco Vanilla Cloud Milkshake',
    category: 'Milkshakes',
    price: 4800,
    tag: 'Chilled Classic',
    description:
      'Rich chocolate and vanilla bean ice cream spun thick, topped with dark cocoa curls, whipped cloud cream, and fudge.',
    image: FEATURE_IMAGES.berryMilkshake,
    accent: '#4A2520',
  },
  {
    id: 'forest-party-tasting-box',
    name: 'Forest Tasting Platter (6 Cones)',
    category: 'Special Treats',
    price: 16500,
    tag: 'Group Share',
    description:
      'Curated celebration set with six signature waffle cones, caramel dip, fresh berries, and mini sundae cups for friends and family.',
    image: FEATURE_IMAGES.specialPlatter,
    accent: '#BCE8D9',
  },
  {
    id: 'waffle-cone-carnival',
    name: 'Caramel Cherry Waffle Treat',
    category: 'Special Treats',
    price: 4200,
    tag: 'Limited Special',
    description:
      'Warm golden waffle crunch paired with vanilla caramel swirl ice cream, biscoff crumble, and a ruby cherry crown.',
    image: FEATURE_IMAGES.specialPlatter,
    accent: '#FFC5B4',
  },
];

export function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
}

export function buildWhatsAppOrderUrl(message) {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildSingleItemWhatsAppUrl(item) {
  const msg = `Hello Forest Treats & Scoops! I would like to order:\n• ${item.name} (${formatNaira(item.price)})\n\nPlease let me know how to complete my order.`;
  return buildWhatsAppOrderUrl(msg);
}
