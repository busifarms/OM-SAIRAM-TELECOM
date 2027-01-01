import heroShowcaseImg from '../assets/images/hero_flagship_showcase_1798802140436.jpg';
import smartphonesImg from '../assets/images/category_smartphones_1798802141011.jpg';
import smartwatchesImg from '../assets/images/category_smartwatches_1798802141421.jpg';
import audioImg from '../assets/images/category_audio_1798802142367.jpg';
import chargersImg from '../assets/images/category_chargers_1798802141783.jpg';
import coversImg from '../assets/images/category_covers_1798802142799.jpg';
import { WHATSAPP_MESSAGES, assetUrl, type ProductFilterGroup } from '../utils/enquiry';

export const HERO_MEDIA = {
  src: assetUrl('assets/real-shop/shop_main.jpg'),
  alt: 'OM SAIRAM TELECOM real storefront in Rabindrapally, Kestopur, Kolkata',
};

export interface CategoryItem {
  id: string;
  index: string;
  name: string;
  description: string;
  image?: string;
  alt: string;
  artworkVariant?: 'accessories' | 'gadgets';
  whatsappMessage: string;
  featuredSpan?: boolean;
}

export const CATEGORIES: readonly CategoryItem[] = [
  {
    id: 'smartphones',
    index: '01',
    name: 'Smartphones',
    description: 'Latest, flagship, and everyday budget phones tailored to your requirements.',
    image: assetUrl('assets/real-products/galaxy_s24_ultra.jpg'),
    alt: 'Real Samsung Galaxy flagship smartphone on display',
    whatsappMessage: WHATSAPP_MESSAGES.smartphone,
    featuredSpan: true,
  },
  {
    id: 'smartwatches',
    index: '02',
    name: 'Smartwatches',
    description: 'Connected wearables for fitness tracking, calls, and everyday convenience.',
    image: assetUrl('assets/real-products/apple_watch.jpg'),
    alt: 'Real Apple Watch Series smartwatch photograph',
    whatsappMessage: WHATSAPP_MESSAGES.smartwatch,
  },
  {
    id: 'audio',
    index: '03',
    name: 'Earbuds & Headphones',
    description: 'True wireless earbuds, neckbands, and comfortable over-ear headphones.',
    image: assetUrl('assets/real-products/airpods_pro.jpg'),
    alt: 'Real Apple AirPods and AirPods Pro earbuds photograph',
    whatsappMessage: WHATSAPP_MESSAGES.audio,
  },
  {
    id: 'chargers',
    index: '04',
    name: 'Chargers & Cables',
    description: 'Fast wall adapters, braided USB-C cables, and dependable everyday power gear.',
    image: chargersImg,
    alt: 'Compact GaN USB-C fast charger adapter and coiled braided dark cable',
    whatsappMessage: WHATSAPP_MESSAGES.chargers,
  },
  {
    id: 'covers',
    index: '05',
    name: 'Mobile Covers & Cases',
    description: 'Slim matte cases, clear shockproof covers, and raised-edge camera protection.',
    image: coversImg,
    alt: 'Three matte protective smartphone cases in navy, black, and titanium slate',
    whatsappMessage: WHATSAPP_MESSAGES.covers,
  },
  {
    id: 'mobile-accessories',
    index: '06',
    name: 'Mobile Accessories',
    description: 'Tempered glass guards, car mounts, OTG adapters, phone stands, and daily essentials.',
    alt: 'Architectural overview of mobile accessories and screen protection',
    artworkVariant: 'accessories',
    whatsappMessage: WHATSAPP_MESSAGES.accessories,
  },
  {
    id: 'gadgets',
    index: '07',
    name: 'Gadgets',
    description: 'Power banks, portable speakers, smart everyday tech, and compact utility devices.',
    alt: 'Minimal schematic graphic representing portable gadgets and power banks',
    artworkVariant: 'gadgets',
    whatsappMessage: WHATSAPP_MESSAGES.gadgets,
  },
];

export interface FeaturedProductItem {
  id: string;
  name: string;
  categoryLabel: string;
  group: Exclude<ProductFilterGroup, 'all'>;
  description: string;
  image: string;
  alt: string;
  imagePosition?: string;
}

export const FILTER_TABS: ReadonlyArray<{ id: ProductFilterGroup; label: string }> = [
  { id: 'all', label: 'All Categories' },
  { id: 'smartphones', label: 'Smartphones' },
  { id: 'wearables', label: 'Wearables & Audio' },
  { id: 'power', label: 'Chargers' },
];

export const FEATURED_PRODUCTS: readonly FeaturedProductItem[] = [
  {
    id: 'latest-smartphones',
    name: 'Latest Smartphones',
    categoryLabel: 'Smartphones',
    group: 'smartphones',
    description: 'Explore newly released models with modern displays, cameras, and fast everyday performance.',
    image: smartphonesImg,
    alt: 'Selection of latest frameless smartphones on dark stone surface',
    imagePosition: 'object-center',
  },
  {
    id: 'premium-smartphones',
    name: 'Premium Smartphones',
    categoryLabel: 'Smartphones',
    group: 'smartphones',
    description: 'Flagship builds designed for photography enthusiasts, creators, and heavy daily multitasking.',
    image: heroShowcaseImg,
    alt: 'Premium flagship smartphone arranged on dark slate showroom table',
    imagePosition: 'object-left',
  },
  {
    id: 'budget-smartphones',
    name: 'Budget Smartphones',
    categoryLabel: 'Smartphones',
    group: 'smartphones',
    description: 'Reliable value-focused smartphones suited for calls, study, messaging, and long battery life.',
    image: coversImg,
    alt: 'Compact matte protective cases reflecting clean everyday smartphone options',
    imagePosition: 'object-center',
  },
  {
    id: 'featured-smartwatches',
    name: 'Smartwatches',
    categoryLabel: 'Wearables',
    group: 'wearables',
    description: 'Everyday smartwatches for notifications, activity monitoring, and wrist-side convenience.',
    image: smartwatchesImg,
    alt: 'Modern smartwatch with dark titanium bezel displayed upright',
    imagePosition: 'object-center',
  },
  {
    id: 'wireless-earbuds',
    name: 'Wireless Earbuds',
    categoryLabel: 'Audio',
    group: 'wearables',
    description: 'Pocket-sized wireless audio built for clear calls, commuting, and balanced listening.',
    image: audioImg,
    alt: 'Matte wireless earbuds resting next to their charging case',
    imagePosition: 'object-center',
  },
  {
    id: 'fast-chargers',
    name: 'Fast Chargers',
    categoryLabel: 'Power & Cables',
    group: 'power',
    description: 'Compact wall chargers and durable charging cables compatible with popular devices.',
    image: chargersImg,
    alt: 'Compact USB-C fast charger and braided charging cable',
    imagePosition: 'object-center',
  },
];

export interface TrustReason {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: readonly TrustReason[] = [
  {
    index: '01',
    title: 'Friendly & Knowledgeable Assistance',
    description: 'Straightforward guidance from a local team that listens before recommending anything.',
  },
  {
    index: '02',
    title: 'Multiple Smartphone & Gadget Options',
    description: 'Compare phones, wearables, earbuds, and everyday accessories under one roof.',
  },
  {
    index: '03',
    title: 'Competitive Pricing',
    description: 'Honest, transparent store pricing — reach out on WhatsApp for today’s exact quotes.',
  },
  {
    index: '04',
    title: 'Helpful Product Recommendations',
    description: 'Tell us how you use your phone and your budget range, and we will shortlist practical options.',
  },
  {
    index: '05',
    title: 'Convenient Local Shopping in Kestopur',
    description: 'Easy to visit at Rabindrapally, Debarati Apartment — inspect products in person before you decide.',
  },
  {
    index: '06',
    title: 'Customer-Focused Service',
    description: 'Quick WhatsApp responses before your visit and attentive support after your purchase.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Accessories', href: '#accessories' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;
