import { SITE_CONFIG } from './siteConfig';

export type ProductCategory = 'all' | 'poultry' | 'livestock' | 'produce';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  unitSingular: string;
  unitPlural: string;
  price: string;
  showPriceNote: boolean;
  shortDescription: string;
  details: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  featuredOnHome?: boolean;
  whatsappInquiry: string;
}

export function makeOrderMessage(
  productName: string,
  quantity?: number,
  unitSingular?: string,
  unitPlural?: string
): string {
  if (quantity && quantity > 0 && unitSingular && unitPlural) {
    const unit = quantity === 1 ? unitSingular : unitPlural;
    return `Hello TerraRise Ventures, I would like to order ${quantity} ${unit} of ${productName}. Please confirm availability, latest price, and delivery options.`;
  }
  return `Hello TerraRise Ventures, I want to order ${productName}. Please confirm availability, latest price, and delivery options.`;
}

/**
 * Full TerraRise Ventures product catalogue organised into Poultry, Livestock, and Produce.
 * Indicative prices below should be verified with the client before launch.
 */
export const PRODUCTS: ProductItem[] = [
  // Poultry
  {
    id: 'broilers',
    name: 'Broilers',
    category: 'poultry',
    categoryLabel: 'Poultry',
    unitSingular: 'chicken',
    unitPlural: 'chickens',
    price: 'From MK 12,000 each',
    showPriceNote: true,
    shortDescription:
      'Broiler chickens reared in clean deep-litter poultry houses with feed and water stations.',
    details:
      'Message us on WhatsApp to ask about current broiler batches, live or dressed options, and collection in Salima.',
    image: SITE_CONFIG.photos.broilersFlockWide,
    imageAlt: 'White broiler chickens inside a poultry house',
    imagePosition: 'object-center',
    featuredOnHome: true,
    whatsappInquiry: makeOrderMessage('Broilers'),
  },
  {
    id: 'local-chickens',
    name: 'Local chickens',
    category: 'poultry',
    categoryLabel: 'Poultry',
    unitSingular: 'chicken',
    unitPlural: 'chickens',
    price: 'Price on inquiry',
    showPriceNote: false,
    shortDescription:
      'Hardy indigenous and black local chickens reared indoors at our Salima farm.',
    details: 'Message us directly to ask about current local chicken availability and pickup times.',
    image: SITE_CONFIG.photos.localChickens,
    imageAlt: 'Black local chickens gathered around a feeder',
    imagePosition: 'object-[50%_70%]',
    featuredOnHome: true,
    whatsappInquiry: makeOrderMessage('Local chickens'),
  },
  {
    id: 'layers',
    name: 'Layers',
    category: 'poultry',
    categoryLabel: 'Poultry',
    unitSingular: 'chicken',
    unitPlural: 'chickens',
    price: 'Price on inquiry',
    showPriceNote: false,
    shortDescription:
      'Laying hens raised in ventilated poultry housing for steady egg production.',
    details: 'Contact us on WhatsApp to inquire about layers availability and scheduling.',
    image: SITE_CONFIG.photos.productLayers,
    imageAlt: 'Brown laying hens inside a sunlit deep-litter poultry house',
    imagePosition: 'object-center',
    whatsappInquiry: makeOrderMessage('Layers'),
  },
  {
    id: 'eggs',
    name: 'Eggs',
    category: 'poultry',
    categoryLabel: 'Poultry',
    unitSingular: 'tray',
    unitPlural: 'trays',
    price: 'From MK 9,500 / tray',
    showPriceNote: true,
    shortDescription:
      'Fresh farm eggs packed in trays for households and local businesses.',
    details: 'Reach out on WhatsApp to ask about egg tray availability and collection timing.',
    image: SITE_CONFIG.photos.productEggs,
    imageAlt: 'Fresh brown farm eggs arranged in cardboard trays on a wooden table',
    imagePosition: 'object-center',
    featuredOnHome: true,
    whatsappInquiry: makeOrderMessage('Eggs'),
  },

  // Livestock
  {
    id: 'pigs',
    name: 'Pigs',
    category: 'livestock',
    categoryLabel: 'Livestock',
    unitSingular: 'pig',
    unitPlural: 'pigs',
    price: 'Price on inquiry',
    showPriceNote: false,
    shortDescription:
      'Pigs housed in open-air concrete and brick pens with regular feeding.',
    details: 'Contact us via WhatsApp for pig availability and farm viewing inquiries.',
    image: SITE_CONFIG.photos.productPigs,
    imageAlt: 'Farm pigs inside an open-air brick and concrete pigsty in daylight',
    imagePosition: 'object-center',
    whatsappInquiry: makeOrderMessage('Pigs'),
  },
  {
    id: 'goats',
    name: 'Goats',
    category: 'livestock',
    categoryLabel: 'Livestock',
    unitSingular: 'goat',
    unitPlural: 'goats',
    price: 'Price on inquiry',
    showPriceNote: false,
    shortDescription:
      'Goats raised as part of our integrated livestock operations in Salima.',
    details: 'Available for viewing and collection at our farm in Salima.',
    image: SITE_CONFIG.photos.productGoats,
    imageAlt: 'Goats grazing on sunlit pasture with trees in the background',
    imagePosition: 'object-center',
    whatsappInquiry: makeOrderMessage('Goats'),
  },
  {
    id: 'cattle',
    name: 'Cattle',
    category: 'livestock',
    categoryLabel: 'Livestock',
    unitSingular: 'cow',
    unitPlural: 'cattle',
    price: 'Price on inquiry',
    showPriceNote: false,
    shortDescription:
      'Cattle managed on grazing pasture within our livestock programme.',
    details: 'Contact our team via WhatsApp to discuss cattle inquiries and viewing.',
    image: SITE_CONFIG.photos.productCattle,
    imageAlt: 'Brown and white cattle grazing in a sunlit green pasture',
    imagePosition: 'object-center',
    whatsappInquiry: makeOrderMessage('Cattle'),
  },

  // Produce
  {
    id: 'tomatoes',
    name: 'Tomatoes',
    category: 'produce',
    categoryLabel: 'Produce',
    unitSingular: 'crate',
    unitPlural: 'crates',
    price: 'From MK 25,000 / crate',
    showPriceNote: true,
    shortDescription:
      'Freshly harvested ripe tomatoes packed in crates from our crop plots.',
    details: 'Inquire on WhatsApp regarding seasonal tomato harvests and crate availability.',
    image: SITE_CONFIG.photos.productTomatoes,
    imageAlt: 'Fresh ripe red tomatoes packed in wooden farm crates beside a garden field',
    imagePosition: 'object-center',
    whatsappInquiry: makeOrderMessage('Tomatoes'),
  },
  {
    id: 'bananas',
    name: 'Bananas',
    category: 'produce',
    categoryLabel: 'Produce',
    unitSingular: 'bunch',
    unitPlural: 'bunches',
    price: 'From MK 8,000 / bunch',
    showPriceNote: true,
    shortDescription:
      'Fresh banana bunches harvested seasonally alongside our other farm produce.',
    details: 'Message us on WhatsApp to ask about current banana availability.',
    image: SITE_CONFIG.photos.productBananas,
    imageAlt: 'Freshly harvested bunches of green and yellow bananas in a wooden crate',
    imagePosition: 'object-center',
    whatsappInquiry: makeOrderMessage('Bananas'),
  },
  {
    id: 'other-produce',
    name: 'Other agricultural products',
    category: 'produce',
    categoryLabel: 'Produce',
    unitSingular: 'order',
    unitPlural: 'orders',
    price: 'Price on inquiry',
    showPriceNote: false,
    shortDescription:
      'Seasonal crops and assorted agricultural produce from our farm in Salima.',
    details: 'Message us to find out which seasonal items are currently available.',
    image: SITE_CONFIG.photos.productOtherProduce,
    imageAlt: 'Assorted fresh seasonal farm produce in woven baskets beside a vegetable garden',
    imagePosition: 'object-center',
    whatsappInquiry: makeOrderMessage('Other agricultural products'),
  },
];

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'poultry', label: 'Poultry' },
  { id: 'livestock', label: 'Livestock' },
  { id: 'produce', label: 'Agricultural Produce' },
];

export const PRODUCT_SECTIONS: {
  id: Exclude<ProductCategory, 'all'>;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    id: 'poultry',
    title: 'Poultry',
    description: 'Broilers, local chickens, layers, and fresh farm eggs.',
    image: SITE_CONFIG.photos.categoryPoultry,
    imageAlt: 'Broiler chickens inside a clean ventilated poultry house',
  },
  {
    id: 'livestock',
    title: 'Livestock',
    description: 'Pigs, goats, and cattle managed across our farm.',
    image: SITE_CONFIG.photos.categoryLivestock,
    imageAlt: 'Cattle and goats grazing calmly on green pasture',
  },
  {
    id: 'produce',
    title: 'Agricultural Produce',
    description: 'Tomatoes, bananas, and seasonal crops harvested fresh.',
    image: SITE_CONFIG.photos.categoryProduce,
    imageAlt: 'Fresh ripe tomatoes, bananas, and leafy greens harvested in wooden crates',
  },
];
