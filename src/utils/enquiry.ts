const RUNTIME_BASE =
  (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';

export function assetUrl(relPath: string): string {
  const clean = relPath.replace(/^\.?\//, '');
  const prefix = RUNTIME_BASE.endsWith('/') ? RUNTIME_BASE : `${RUNTIME_BASE}/`;
  return `${prefix}${clean}`;
}

export const BUSINESS = {
  name: 'OM SAIRAM TELECOM',
  tagline: 'Your Trusted Mobile & Gadget Destination in Kestopur.',
  logoPath: assetUrl('assets/aistudio/logo_ca9d62e2.jpg'),
  phoneDisplay: '+91 98317 79007',
  phoneHref: 'tel:+919831779007',
  whatsappDigits: '919831779007',
  owner: 'Amit Das',
  gst: '19ALAPD7767Q1ZD',
  landmark: 'Near Ashirbad Kali Temple',
  plusCode: 'JC2G+VM Kolkata, West Bengal',
  hours: {
    weekday: 'Mon–Sat: 10:30 AM – 10:30 PM',
    sunday: 'Sun: 10:30 AM – 11:00 PM',
  },
  rating: {
    value: '4.8',
    count: '55+',
    source: 'Google Maps',
  },
  addressLine1: 'Shop No. 6, Debarati Apartment, BD\u00A034/A',
  addressLine2: 'Rabindrapally, Kestopur, Kolkata, West Bengal 700101',
  fullAddress:
    'Shop No. 6, Debarati Apartment, BD 34/A, Rabindrapally, Kestopur, Kolkata – 700101',
  coordinates: {
    lat: 22.6021844,
    lng: 88.4266332,
  },
  mapsUrl:
    'https://www.google.com/maps/place/OM+SAIRAM+TELECOM/@22.6021844,88.4266332,17z/data=!3m1!4b1!4m6!3m5!1s0x3a0275854550bc15:0xf4020e2a5ad01dfd!8m2!3d22.6021844!4d88.4266332!16s%2Fg%2F11j007yns6',
  googlePhotosUrl:
    'https://www.google.com/maps/place/OM+SAIRAM+TELECOM/@22.6021844,88.4266332,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhCygcXdNQbS2qaLDGdhntUk!2e10!3e12!4m11!1m2!2m1!1som+sai+ram+telecom+kestopur!3m7!1s0x3a0275854550bc15:0xf4020e2a5ad01dfd!8m2!3d22.6021844!4d88.4266332!10e5!16s%2Fg%2F11j007yns6',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=22.6021844,88.4266332',
  embedMapUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d472294.13061692263!2d87.98600654094025!3d22.36125884306919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275854550bc15%3A0xf4020e2a5ad01dfd!2sOM%20SAIRAM%20TELECOM!5e0!3m2!1sen!2sin!4v1798802998182!5m2!1sen!2sin',
  // Replace with exact Facebook & Instagram profile URLs anytime:
  social: {
    facebook: 'https://www.facebook.com/search/top?q=OM%20SAIRAM%20TELECOM%20Kestopur',
    instagram: 'https://www.instagram.com/explore/tags/omsairamtelecom/',
  },
} as const;

export const WHATSAPP_MESSAGES = {
  general:
    'Hello OM SAIRAM TELECOM! I found your website and would like to know more about your products.',
  smartphone:
    'Hello! I am interested in purchasing a smartphone. Could you please share the available models and prices?',
  accessories:
    'Hello! I would like to enquire about mobile accessories.',
  budget:
    'Hello! I am looking for a smartphone within my budget. Could you please suggest some options?',
  smartwatch:
    'Hello OM SAIRAM TELECOM! I would like to know about the smartwatches currently available in your store.',
  audio:
    'Hello OM SAIRAM TELECOM! I would like to enquire about wireless earbuds and headphones.',
  chargers:
    'Hello OM SAIRAM TELECOM! I need a fast charger or charging cable. Could you share what options you have?',
  covers:
    'Hello OM SAIRAM TELECOM! I am looking for a mobile cover or protective case for my phone model.',
  gadgets:
    'Hello OM SAIRAM TELECOM! I would like to ask about everyday gadgets available at your Kestopur store.',
  feedback:
    'Hello OM SAIRAM TELECOM! I recently visited your store in Kestopur and would like to share my feedback.',
} as const;

export type ProductFilterGroup = 'all' | 'smartphones' | 'wearables' | 'power';

export interface ContactFormValues {
  name: string;
  phone: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanMessage = message.trim() || WHATSAPP_MESSAGES.general;
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(cleanMessage)}`;
}

export function buildProductEnquiryMessage(productName: string, categoryLabel: string): string {
  const name = productName.trim();
  const category = categoryLabel.trim();
  if (!name) return WHATSAPP_MESSAGES.general;
  return `Hello OM SAIRAM TELECOM! I would like to enquire about ${name}${
    category ? ` (${category})` : ''
  }. Could you please share current stock and pricing?`;
}

export function buildContactWhatsAppMessage(values: ContactFormValues): string {
  const name = values.name.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();
  return [
    'Hello OM SAIRAM TELECOM!',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Enquiry: ${message}`,
  ].join('\n');
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const digits = normalizePhoneDigits(values.phone);
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (trimmedMessage.length < 8) {
    errors.message = 'Please share a short note about what you are looking for.';
  }

  return errors;
}

export function filterShowcaseItems<T extends { group: Exclude<ProductFilterGroup, 'all'> }>(
  items: readonly T[],
  activeFilter: ProductFilterGroup
): T[] {
  if (activeFilter === 'all') {
    return [...items];
  }
  return items.filter((item) => item.group === activeFilter);
}
