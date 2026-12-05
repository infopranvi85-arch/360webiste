import { TOKENS } from './design-tokens';

export const SITE_NAME = 'Romoire';
export const SITE_TAGLINE = 'Cafe style coffee Anywhere you are';
export const LOGO_SRC = '/20260812_Romoire_Logo-01-removebg-preview.png';

/** Brand palette — Coconut Variant */
export const BRAND = {
  espresso: TOKENS.espresso,
  vanilla: TOKENS.vanilla,
  mocha: TOKENS.mocha,
  hazelnut: TOKENS.hazelnut,
  cream: TOKENS.cream,
  burgundy: TOKENS.burgundy,
  text: TOKENS.text,
  muted: TOKENS.muted,
} as const;

export const SITE_DESCRIPTION =
  'Romoire sources and roasts premium coffee beans from the world\'s finest growing regions. Discover single-origin lots, signature blends, and fresh roasts delivered to your door.';

export const DEFAULT_ABOUT_TEXT = `${SITE_NAME} is a specialty coffee roaster dedicated to sourcing exceptional beans, roasting in small batches, and delivering peak freshness with every bag.`;

export const DEFAULT_SERVICES_TEXT =
  'Single-origin beans, Signature blends, Espresso roasts, Whole bean & ground options, Wholesale & subscriptions';

export const CONTACT_EMAIL = 'info@explore360.co.in';
export const CONTACT_PHONE = '+91 97972 61107';
export const CONTACT_PHONE_TEL = 'tel:+919797261107';
export const CONTACT_EMAIL_MAILTO = 'mailto:info@explore360.co.in';
export const CONTACT_WHATSAPP = 'https://wa.me/919797261107';
export const CONTACT_ADDRESS = 'Mumbai, Maharashtra, India';
export const CONTACT_ADDRESS_LINE = 'Head Office — Mumbai, Maharashtra, India';
export const CONTACT_MAP_SEARCH = 'https://www.google.com/maps/search/Mumbai,+Maharashtra,+India';
export const CONTACT_MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c1!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1699123456789!5m2!1sen!2sin';

/** Replace legacy travel branding in stored product copy when rendering. */
export function brandedText(text?: string | null): string {
  if (!text) return '';
  return text
    .replace(/Explore\s*360/gi, SITE_NAME)
    .replace(/Premium Sky\s*Go Tours/gi, `Premium ${SITE_NAME}`)
    .replace(/Premium Skygo Tours/gi, `Premium ${SITE_NAME}`)
    .replace(/Sky\s*Go/gi, SITE_NAME)
    .replace(/Skygo/gi, SITE_NAME)
    .replace(/\b(tour|tours|travel package|travel packages|ticketing)\b/gi, (match) => {
      const map: Record<string, string> = {
        tour: 'coffee',
        tours: 'coffees',
        'travel package': 'coffee bag',
        'travel packages': 'coffee bags',
        ticketing: 'ordering',
      };
      return map[match.toLowerCase()] ?? match;
    });
}
