import { assetUrl } from '../utils/enquiry';

export type CatalogueCategory = 'all' | 'smartphones' | 'smartwatches' | 'earbuds';

export interface IndiaProduct {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CatalogueCategory, 'all'>;
  segment: string;
  image: string;
  alt: string;
  surface?: 'light' | 'dark';
  fit?: 'cover' | 'contain';
}

export const INDIA_CATALOGUE: readonly IndiaProduct[] = [
  // Apple iPhones
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/iphone-16-pro-max.jpg'),
    alt: 'Apple iPhone 16 Pro Max series official product photo',
  },
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    brand: 'Apple',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/iphone-16-pro.jpg'),
    alt: 'Apple iPhone 16 Pro official product photo',
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    brand: 'Apple',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/iphone-16.jpg'),
    alt: 'Apple iPhone 16 lineup official product photo',
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    brand: 'Apple',
    category: 'smartphones',
    segment: 'Premium',
    image: assetUrl('assets/real-models/iphone-15.jpg'),
    alt: 'Apple iPhone 15 official product photo',
  },
  {
    id: 'iphone-14',
    name: 'iPhone 14',
    brand: 'Apple',
    category: 'smartphones',
    segment: 'Popular',
    image: assetUrl('assets/real-models/iphone-14.jpg'),
    alt: 'Apple iPhone 14 official product photo',
  },

  // Samsung Galaxy
  {
    id: 'samsung-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra',
    brand: 'Samsung',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/samsung-s25-ultra.jpg'),
    alt: 'Samsung Galaxy Ultra real flagship photograph',
  },
  {
    id: 'samsung-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/samsung-s24-ultra.jpg'),
    alt: 'Samsung Galaxy S24 Ultra real photograph',
  },
  {
    id: 'samsung-s25',
    name: 'Samsung Galaxy S25',
    brand: 'Samsung',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/samsung-s25.jpg'),
    alt: 'Samsung Galaxy S series real photograph',
  },
  {
    id: 'samsung-s24-fe',
    name: 'Samsung Galaxy S24 FE',
    brand: 'Samsung',
    category: 'smartphones',
    segment: 'Upper Mid-Range',
    image: assetUrl('assets/real-models/samsung-s24-fe.jpg'),
    alt: 'Samsung Galaxy S24 FE real photograph',
  },
  {
    id: 'samsung-a55-5g',
    name: 'Samsung Galaxy A55 5G',
    brand: 'Samsung',
    category: 'smartphones',
    segment: 'Mid-Range 5G',
    image: assetUrl('assets/real-models/samsung-a55-5g.jpg'),
    alt: 'Samsung Galaxy A series real photograph',
  },
  {
    id: 'samsung-a35-5g',
    name: 'Samsung Galaxy A35 5G',
    brand: 'Samsung',
    category: 'smartphones',
    segment: 'Mid-Range 5G',
    image: assetUrl('assets/real-models/samsung-a35-5g.jpg'),
    alt: 'Samsung Galaxy A35 5G real photograph',
  },
  {
    id: 'samsung-m35-5g',
    name: 'Samsung Galaxy M35 5G',
    brand: 'Samsung',
    category: 'smartphones',
    segment: 'Value 5G',
    image: assetUrl('assets/real-models/samsung-m35-5g.jpg'),
    alt: 'Samsung Galaxy M series real photograph',
  },

  // OnePlus
  {
    id: 'oneplus-13',
    name: 'OnePlus 13',
    brand: 'OnePlus',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/oneplus-13.jpg'),
    alt: 'OnePlus flagship smartphone official product photo',
  },
  {
    id: 'oneplus-13r',
    name: 'OnePlus 13R',
    brand: 'OnePlus',
    category: 'smartphones',
    segment: 'Performance',
    image: assetUrl('assets/real-models/oneplus-13r.jpg'),
    alt: 'OnePlus R series smartphone official product photo',
  },
  {
    id: 'oneplus-nord-4',
    name: 'OnePlus Nord 4',
    brand: 'OnePlus',
    category: 'smartphones',
    segment: 'Mid-Range 5G',
    image: assetUrl('assets/real-models/oneplus-nord-4.jpg'),
    alt: 'OnePlus Nord 4 smartphone official product photo',
  },
  {
    id: 'oneplus-nord-ce-4',
    name: 'OnePlus Nord CE 4',
    brand: 'OnePlus',
    category: 'smartphones',
    segment: 'Value 5G',
    image: assetUrl('assets/real-models/oneplus-nord-ce-4.png'),
    alt: 'OnePlus Nord CE smartphone official product photo',
  },

  // Xiaomi & Redmi
  {
    id: 'xiaomi-15',
    name: 'Xiaomi 15',
    brand: 'Xiaomi',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/xiaomi-15.jpg'),
    alt: 'Xiaomi flagship smartphone official product photo',
  },
  {
    id: 'xiaomi-14-civi',
    name: 'Xiaomi 14 Civi',
    brand: 'Xiaomi',
    category: 'smartphones',
    segment: 'Camera Phone',
    image: assetUrl('assets/real-models/xiaomi-14-civi.jpg'),
    alt: 'Xiaomi Civi series official product photo',
  },
  {
    id: 'redmi-note-14-pro-plus',
    name: 'Redmi Note 14 Pro+',
    brand: 'Redmi',
    category: 'smartphones',
    segment: 'Popular 5G',
    image: assetUrl('assets/real-models/redmi-note-14-pro-plus.jpg'),
    alt: 'Redmi Note series official product photo',
  },
  {
    id: 'redmi-note-14-pro',
    name: 'Redmi Note 14 Pro',
    brand: 'Redmi',
    category: 'smartphones',
    segment: 'Mid-Range 5G',
    image: assetUrl('assets/real-models/redmi-note-14-pro.jpg'),
    alt: 'Redmi Note Pro official product photo',
  },
  {
    id: 'redmi-14c-5g',
    name: 'Redmi 14C 5G',
    brand: 'Redmi',
    category: 'smartphones',
    segment: 'Budget 5G',
    image: assetUrl('assets/real-models/redmi-14c-5g.jpg'),
    alt: 'Redmi budget 5G smartphone official product photo',
  },

  // Vivo
  {
    id: 'vivo-x200-pro',
    name: 'Vivo X200 Pro',
    brand: 'Vivo',
    category: 'smartphones',
    segment: 'Flagship Camera',
    image: assetUrl('assets/real-models/vivo-x200-pro.jpg'),
    alt: 'Vivo X series flagship smartphone official product photo',
  },
  {
    id: 'vivo-v40-pro',
    name: 'Vivo V40 Pro',
    brand: 'Vivo',
    category: 'smartphones',
    segment: 'Portrait Camera',
    image: assetUrl('assets/real-models/vivo-v40-pro.jpg'),
    alt: 'Vivo V series smartphone official product photo',
  },
  {
    id: 'vivo-v40',
    name: 'Vivo V40',
    brand: 'Vivo',
    category: 'smartphones',
    segment: 'Slim 5G',
    image: assetUrl('assets/real-models/vivo-v40.jpg'),
    alt: 'Vivo V40 smartphone official product photo',
  },
  {
    id: 'vivo-t3-pro-5g',
    name: 'Vivo T3 Pro 5G',
    brand: 'Vivo',
    category: 'smartphones',
    segment: 'Value 5G',
    image: assetUrl('assets/real-models/vivo-t3-pro-5g.jpg'),
    alt: 'Vivo T3 Pro 5G smartphone official product photo',
  },

  // Oppo
  {
    id: 'oppo-find-x8',
    name: 'Oppo Find X8',
    brand: 'Oppo',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/oppo-find-x8.jpg'),
    alt: 'Oppo Find series flagship smartphone official product photo',
  },
  {
    id: 'oppo-reno-13-pro',
    name: 'Oppo Reno 13 Pro',
    brand: 'Oppo',
    category: 'smartphones',
    segment: 'Camera & Design',
    image: assetUrl('assets/real-models/oppo-reno-13-pro.jpg'),
    alt: 'Oppo Reno series smartphone official product photo',
  },
  {
    id: 'oppo-f27-pro-plus',
    name: 'Oppo F27 Pro+ 5G',
    brand: 'Oppo',
    category: 'smartphones',
    segment: 'Rugged Slim 5G',
    image: assetUrl('assets/real-models/oppo-f27-pro-plus.png'),
    alt: 'Oppo F series smartphone official product photo',
  },
  {
    id: 'oppo-a3-pro-5g',
    name: 'Oppo A3 Pro 5G',
    brand: 'Oppo',
    category: 'smartphones',
    segment: 'Budget 5G',
    image: assetUrl('assets/real-models/oppo-a3-pro-5g.jpg'),
    alt: 'Oppo A series budget smartphone official product photo',
  },

  // Realme
  {
    id: 'realme-gt-7-pro',
    name: 'Realme GT 7 Pro',
    brand: 'Realme',
    category: 'smartphones',
    segment: 'Performance',
    image: assetUrl('assets/real-models/realme-gt-7-pro.jpg'),
    alt: 'Realme GT performance smartphone real product photo',
  },
  {
    id: 'realme-14-pro-plus',
    name: 'Realme 14 Pro+',
    brand: 'Realme',
    category: 'smartphones',
    segment: 'Mid-Range 5G',
    image: assetUrl('assets/real-models/realme-14-pro-plus.jpg'),
    alt: 'Realme Pro+ series smartphone real product photo',
  },
  {
    id: 'realme-p2-pro-5g',
    name: 'Realme P2 Pro 5G',
    brand: 'Realme',
    category: 'smartphones',
    segment: 'Value 5G',
    image: assetUrl('assets/real-models/realme-p2-pro-5g.jpg'),
    alt: 'Realme P series smartphone real product photo',
  },
  {
    id: 'realme-narzo-70-turbo',
    name: 'Realme Narzo 70 Turbo',
    brand: 'Realme',
    category: 'smartphones',
    segment: 'Budget Gaming',
    image: assetUrl('assets/real-models/realme-narzo-70-turbo.jpg'),
    alt: 'Realme Narzo smartphone real product photo',
  },

  // Google Pixel
  {
    id: 'pixel-9-pro',
    name: 'Google Pixel 9 Pro',
    brand: 'Google',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/pixel-9-pro.jpg'),
    alt: 'Google Pixel Pro real product photograph',
  },
  {
    id: 'pixel-9',
    name: 'Google Pixel 9',
    brand: 'Google',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/pixel-9.jpg'),
    alt: 'Google Pixel smartphone real photograph',
  },
  {
    id: 'pixel-8a',
    name: 'Google Pixel 8a',
    brand: 'Google',
    category: 'smartphones',
    segment: 'Clean Android',
    image: assetUrl('assets/real-models/pixel-8a.jpg'),
    alt: 'Google Pixel A series real photograph',
  },

  // Nothing
  {
    id: 'nothing-phone-2a-plus',
    name: 'Nothing Phone (2a) Plus',
    brand: 'Nothing',
    category: 'smartphones',
    segment: 'Design 5G',
    image: assetUrl('assets/real-models/nothing-phone-2a-plus.jpg'),
    alt: 'Nothing Phone (2a) real transparent-back photograph',
  },
  {
    id: 'nothing-phone-2a',
    name: 'Nothing Phone (2a)',
    brand: 'Nothing',
    category: 'smartphones',
    segment: 'Mid-Range 5G',
    image: assetUrl('assets/real-models/nothing-phone-2a.jpg'),
    alt: 'Nothing Phone (2a) official product photo',
  },
  {
    id: 'cmf-phone-1',
    name: 'CMF Phone 1',
    brand: 'Nothing',
    category: 'smartphones',
    segment: 'Budget 5G',
    image: assetUrl('assets/real-models/cmf-phone-1.jpg'),
    alt: 'CMF by Nothing smartphone real product photo',
    fit: 'cover',
  },

  // Motorola
  {
    id: 'motorola-edge-50-ultra',
    name: 'Motorola Edge 50 Ultra',
    brand: 'Motorola',
    category: 'smartphones',
    segment: 'Flagship',
    image: assetUrl('assets/real-models/motorola-edge-50-ultra.jpg'),
    alt: 'Motorola Edge flagship smartphone real product photo',
  },
  {
    id: 'motorola-edge-50-fusion',
    name: 'Motorola Edge 50 Fusion',
    brand: 'Motorola',
    category: 'smartphones',
    segment: 'Curved Display 5G',
    image: assetUrl('assets/real-models/motorola-edge-50-fusion.jpg'),
    alt: 'Motorola Edge Fusion smartphone real product photo',
  },
  {
    id: 'moto-g85-5g',
    name: 'Moto G85 5G',
    brand: 'Motorola',
    category: 'smartphones',
    segment: 'Value 5G',
    image: assetUrl('assets/real-models/moto-g85-5g.jpg'),
    alt: 'Motorola G series 5G smartphone real product photo',
  },

  // iQOO & POCO
  {
    id: 'iqoo-13',
    name: 'iQOO 13',
    brand: 'iQOO',
    category: 'smartphones',
    segment: 'Gaming Flagship',
    image: assetUrl('assets/real-models/iqoo-13.jpg'),
    alt: 'iQOO flagship gaming smartphone real product photo',
  },
  {
    id: 'iqoo-z9s-pro',
    name: 'iQOO Z9s Pro 5G',
    brand: 'iQOO',
    category: 'smartphones',
    segment: 'Performance 5G',
    image: assetUrl('assets/real-models/iqoo-z9s-pro.jpg'),
    alt: 'iQOO Z series performance smartphone real product photo',
  },
  {
    id: 'poco-x7-pro',
    name: 'POCO X7 Pro 5G',
    brand: 'POCO',
    category: 'smartphones',
    segment: 'Performance 5G',
    image: assetUrl('assets/real-models/poco-x7-pro.jpg'),
    alt: 'POCO X series real product photograph',
  },
  {
    id: 'poco-f6-5g',
    name: 'POCO F6 5G',
    brand: 'POCO',
    category: 'smartphones',
    segment: 'Performance',
    image: assetUrl('assets/real-models/poco-f6-5g.jpg'),
    alt: 'POCO F series smartphone photograph',
  },
  {
    id: 'poco-m6-plus-5g',
    name: 'POCO M6 Plus 5G',
    brand: 'POCO',
    category: 'smartphones',
    segment: 'Budget 5G',
    image: assetUrl('assets/real-models/poco-m6-plus-5g.jpg'),
    alt: 'POCO M series budget 5G smartphone real product photo',
  },

  // Smartwatches available in India
  {
    id: 'apple-watch-s10',
    name: 'Apple Watch Series 10',
    brand: 'Apple',
    category: 'smartwatches',
    segment: 'Smartwatch',
    image: assetUrl('assets/real-models/apple-watch-s10.jpg'),
    alt: 'Apple Watch Series real product photograph',
  },
  {
    id: 'samsung-watch-7',
    name: 'Samsung Galaxy Watch 7',
    brand: 'Samsung',
    category: 'smartwatches',
    segment: 'Smartwatch',
    image: assetUrl('assets/real-models/samsung-watch-7.jpg'),
    alt: 'Samsung Galaxy Watch real product photograph',
  },
  {
    id: 'oneplus-watch-2r',
    name: 'OnePlus Watch 2R',
    brand: 'OnePlus',
    category: 'smartwatches',
    segment: 'Wear OS Watch',
    image: assetUrl('assets/real-models/oneplus-watch-2r.png'),
    alt: 'OnePlus circular smartwatch real product photo',
  },
  {
    id: 'noise-colorfit-pro-5',
    name: 'Noise ColorFit Pro 5 Max',
    brand: 'Noise',
    category: 'smartwatches',
    segment: 'Fitness Watch',
    image: assetUrl('assets/real-models/noise-colorfit-pro-5.png'),
    alt: 'Noise ColorFit smartwatch real product photo',
  },
  {
    id: 'boat-lunar-discovery',
    name: 'boAt Lunar Discovery',
    brand: 'boAt',
    category: 'smartwatches',
    segment: 'Everyday Watch',
    image: assetUrl('assets/real-models/boat-lunar-discovery.jpg'),
    alt: 'boAt round smartwatch real product photo',
  },

  // Wireless Earbuds available in India
  {
    id: 'airpods-pro-2',
    name: 'Apple AirPods Pro (2nd Gen)',
    brand: 'Apple',
    category: 'earbuds',
    segment: 'ANC Earbuds',
    image: assetUrl('assets/real-models/airpods-pro-2.png'),
    alt: 'Apple AirPods Pro real product photograph',
  },
  {
    id: 'galaxy-buds-3-pro',
    name: 'Samsung Galaxy Buds 3 Pro',
    brand: 'Samsung',
    category: 'earbuds',
    segment: 'ANC Earbuds',
    image: assetUrl('assets/real-models/galaxy-buds-3-pro.png'),
    alt: 'Samsung Galaxy Buds real product photograph',
  },
  {
    id: 'sony-wf-1000xm5',
    name: 'Sony WF-1000XM5',
    brand: 'Sony',
    category: 'earbuds',
    segment: 'Audiophile ANC',
    image: assetUrl('assets/real-models/sony-wf-1000xm5.png'),
    alt: 'Sony WF-1000XM wireless earbuds real photograph',
  },
  {
    id: 'oneplus-buds-pro-3',
    name: 'OnePlus Buds Pro 3',
    brand: 'OnePlus',
    category: 'earbuds',
    segment: 'ANC Earbuds',
    image: assetUrl('assets/real-models/oneplus-buds-pro-3.png'),
    alt: 'OnePlus Buds Pro wireless earbuds real product photo',
  },
  {
    id: 'nothing-ear-a',
    name: 'Nothing Ear (a)',
    brand: 'Nothing',
    category: 'earbuds',
    segment: 'Wireless Earbuds',
    image: assetUrl('assets/real-models/nothing-ear-a.jpg'),
    alt: 'Nothing Ear wireless earbuds real product photo',
  },
  {
    id: 'boat-airdopes-141',
    name: 'boAt Airdopes 141 ANC',
    brand: 'boAt',
    category: 'earbuds',
    segment: 'Budget TWS',
    image: assetUrl('assets/real-models/boat-airdopes-141.jpg'),
    alt: 'boAt Airdopes wireless earbuds real product photo',
  },
  {
    id: 'realme-buds-air-6-pro',
    name: 'Realme Buds Air 6 Pro',
    brand: 'Realme',
    category: 'earbuds',
    segment: 'ANC Earbuds',
    image: assetUrl('assets/real-models/realme-buds-air-6-pro.jpg'),
    alt: 'Realme Buds Air wireless earbuds real product photo',
    surface: 'dark',
    fit: 'cover',
  },
];

export const CATALOGUE_CATEGORIES: ReadonlyArray<{ id: CatalogueCategory; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'smartphones', label: 'Smartphones' },
  { id: 'smartwatches', label: 'Smartwatches' },
  { id: 'earbuds', label: 'Earbuds' },
];

export const CATALOGUE_BRANDS: readonly string[] = [
  'All Brands',
  'Apple',
  'Samsung',
  'OnePlus',
  'Xiaomi',
  'Redmi',
  'Vivo',
  'Oppo',
  'Realme',
  'Google',
  'Nothing',
  'Motorola',
  'iQOO',
  'POCO',
  'Sony',
  'Noise',
  'boAt',
];

export function filterIndiaCatalogue(
  items: readonly IndiaProduct[],
  category: CatalogueCategory,
  brand: string,
  query: string
): IndiaProduct[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchCategory = category === 'all' || item.category === category;
    const matchBrand = brand === 'All Brands' || item.brand === brand;
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.segment.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCategory && matchBrand && matchQuery;
  });
}
