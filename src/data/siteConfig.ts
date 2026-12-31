/**
 * TerraRise Ventures — Single-source-of-truth business & asset configuration.
 * Replace contact details, metrics, or temporary preview imagery here anytime.
 */

// Site root: '/TerraRise-Ventures/' on GitHub Pages (set in vite.config.ts).
const BASE = import.meta.env.BASE_URL;

export const SITE_CONFIG = {
  companyName: 'TerraRise Ventures',
  tagline: 'Integrated Farming. Sustainability. Livestock & Crops.',
  location: 'Salima, Malawi',
  regionDescription: 'Central Region, Malawi',

  // Business contact details (verify before final launch)
  phoneDisplay: '+265 992 75 10 21',
  phoneHref: 'tel:+265992751021',
  whatsappNumber: '265992751021', // Digits only for wa.me links
  generalEmail: 'terrarise@gmail.com',
  careersEmail: 'terrarise@gmail.com',
  facebookUrl: 'https://www.facebook.com/share/1AGkaSrGNG/',

  visitingHours: 'Mon–Sat, 7am–6pm',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Salima%2C+Malawi',
  generalInquiryMessage:
    'Hello TerraRise Ventures, I would like to inquire about your products and availability.',

  // Business highlights shown in the horizontal strip below the hero.
  // Confirm these figures with client records before final launch.
  businessHighlights: [
    { value: '500+', label: 'Broilers per batch' },
    { value: '100+', label: 'Egg trays weekly' },
    { value: '50+', label: 'Customers supplied' },
  ],

  /**
   * Centralised image asset map.
   * Items marked [TEMPORARY] are illustrative AI-generated previews and should
   * be replaced with real client photographs from Salima as soon as available.
   */
  photos: {
    // [TEMPORARY] Full-width hero background slides (all 16:9) — replace with real client photographs anytime
    heroFarmAerial: `${BASE}src/assets/images/hero_medium_farm_aerial_1798736340798.jpg`,
    heroLocalChickens: `${BASE}src/assets/images/hero_medium_chickens_1798736341696.jpg`,
    heroCropsField: `${BASE}src/assets/images/hero_medium_crops_1798736341741.jpg`,
    heroFarmLivestock: `${BASE}src/assets/images/hero_medium_livestock_1798736342857.jpg`,
    heroBrandedDelivery: `${BASE}src/assets/images/hero_delivery_final_1798736073459.jpg`,

    // [TEMPORARY] Homepage category showcase imagery (4:3)
    categoryPoultry: `${BASE}src/assets/images/category_poultry_showcase_1798703126407.jpg`,
    categoryLivestock: `${BASE}src/assets/images/category_livestock_showcase_1798703127302.jpg`,
    categoryProduce: `${BASE}src/assets/images/category_produce_showcase_1798703126968.jpg`,

    // Supplied farm photographs / gallery assets
    broilersHouseWide: `${BASE}assets/aistudio/Gemini_Generated_Image_e1f979ee3257fdc7__3__96284402.jpeg`,
    broilersFlockWide: `${BASE}assets/aistudio/Gemini_Generated_Image_e1f979ee3257fdc7__2__49090811.jpeg`,
    broilersVertical: `${BASE}assets/aistudio/Gemini_Generated_Image_e1f979ee3257fdc7_b6390070.jpeg`,
    localChickens: `${BASE}assets/aistudio/Gemini_Generated_Image_e1f979ee3257fdc7__1__8412a91c.jpeg`,

    // [TEMPORARY] Individual product photographs (4:3)
    productLayers: `${BASE}src/assets/images/product_layers_1798553044071.jpg`,
    productEggs: `${BASE}src/assets/images/product_eggs_1798553043361.jpg`,
    productPigs: `${BASE}src/assets/images/product_pigs_1798553044798.jpg`,
    productGoats: `${BASE}src/assets/images/product_goats_1798553044270.jpg`,
    productCattle: `${BASE}src/assets/images/product_cattle_1798553045591.jpg`,
    productTomatoes: `${BASE}src/assets/images/product_tomatoes_1798553045026.jpg`,
    productBananas: `${BASE}src/assets/images/product_bananas_1798570972509.jpg`,
    productOtherProduce: `${BASE}src/assets/images/product_other_produce_1798570972208.jpg`,
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(email: string, subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${email}?${params.toString().replace(/\+/g, '%20')}`;
}
