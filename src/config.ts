/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — edit this file, nothing else needs to change.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Shubham Jha',
  initials: 'SJ',
  tagline: 'Websites, apps & WhatsApp campaigns',
  description:
    'Freelance developer building fast websites, web and mobile apps, and WhatsApp Business campaigns with automation, chatbots and reporting.',

  /** Public email shown on the site (leave '' to hide). */
  email: '',

  /** WhatsApp number in international format, digits only, e.g. '919876543210'. Leave '' to send visitors to the contact page instead. */
  whatsapp: '',
  /** How the number is displayed, e.g. '+91 98765 43210'. */
  whatsappDisplay: '',

  /**
   * Web3Forms access key — the contact form emails inquiries to the address you register with.
   * Get a free key at https://web3forms.com (enter your email, the key arrives by email).
   * This key is designed to be public; it can only send mail to *your* inbox.
   */
  web3formsKey: '5a15c908-f29e-4936-8ec4-60864885fbbb',

  /** Starting prices shown on the package cards. Leave '' to show "Quote on request". */
  prices: {
    website: '',
    whatsapp: '',
    app: '',
  },

  /** Optional profile links. Leave '' to hide. */
  social: {
    linkedin: '',
    github: '',
  },
};

export const services = [
  { value: 'website', label: 'Business website' },
  { value: 'store', label: 'Online store' },
  { value: 'webapp', label: 'Web app / portal' },
  { value: 'mobile', label: 'Mobile app' },
  { value: 'whatsapp', label: 'WhatsApp campaigns' },
  { value: 'chatbot', label: 'WhatsApp chatbot' },
  { value: 'care', label: 'Care & support plan' },
] as const;

/** Site base path, always ending in "/" (works for root and GitHub project pages). */
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Internal link helper: link('contact/') → '/contact/' or '/repo/contact/'. */
export const link = (path = '') => base + path.replace(/^\//, '');

/** Builds a WhatsApp link, or falls back to the contact page if no number is set. */
export function waLink(text = "Hi Shubham, I'd like to discuss a project.") {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
    : link('contact/');
}
