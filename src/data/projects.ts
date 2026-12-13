/**
 * Portfolio entries. Set `show: false` to hide one without deleting it.
 * Keep descriptions to what is public — no client-confidential details, metrics you
 * cannot back up, or third-party logos.
 *
 * To add a small-business website, copy the template at the bottom, fill it in,
 * and set show: true.
 */
export type Project = {
  show: boolean;
  title: string;
  kind: string;            // short label, e.g. "Enterprise product"
  summary: string;
  role: string;            // what YOU did
  stack: string[];
  url?: string;            // live link, optional
  visual: 'dashboard' | 'sites' | 'browser' | 'chat';
  accent: 'green' | 'violet' | 'coral';
};

export const projects: Project[] = [
  {
    show: true,
    title: 'Analec Resonate',
    kind: 'Enterprise product',
    // VERIFY: adjust wording to match your role and what the product publicly does.
    summary:
      'A research management platform used by investment research teams to plan, author and distribute research and manage client interactions.',
    role: 'Product engineering as part of the development team: features, integrations and quality across the web application.',
    stack: ['.NET', 'Angular', 'SQL Server', 'Azure'],
    visual: 'dashboard',
    accent: 'violet',
  },
  {
    show: true,
    title: 'Small-business websites',
    kind: 'Client websites',
    summary:
      'Mobile-first websites for local businesses: service pages, enquiry forms, WhatsApp chat buttons, Google Maps and basic SEO, set up on the owner’s own domain.',
    role: 'Design, build, hosting setup and handover, end to end.',
    stack: ['HTML/CSS', 'Astro', 'JavaScript', 'Cloudflare'],
    visual: 'sites',
    accent: 'green',
  },

  // ── Template: copy, fill in, set show: true ──────────────────
  {
    show: false,
    title: 'Business name',
    kind: 'Restaurant website',
    summary: 'One or two sentences on what the site does for the business.',
    role: 'What you delivered.',
    stack: ['Astro', 'Web3Forms'],
    url: 'https://example.com',
    visual: 'browser',
    accent: 'coral',
  },
];
