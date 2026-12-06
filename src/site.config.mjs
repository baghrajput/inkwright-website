// Central settings. Replace bracketed values before launch.
export const SITE = {
  name: 'Inkwright Technologies',
  tagline: 'Document intelligence, inside your walls.',
  url: 'https://inkwrighttech.com',
  email: '[hello@inkwrighttech.com]',
  linkedin: '[https://www.linkedin.com/company/inkwright]',
  location: 'Karachi, Pakistan',
  founderName: '[Founder name]',
  // Create a free form at formspree.io (or Tally) and paste its endpoint here.
  formEndpoint: 'https://formspree.io/f/[FORM_ID]',
};

export const NAV = [
  { label: 'Products', items: [{ label: 'Cheque Intelligence', href: '/cheque-intelligence/' }] },
  {
    label: 'Solutions',
    items: [
      { label: 'Banking Operations', href: '/banking-operations/' },
      { label: 'Document Automation', href: '/document-automation/' },
      { label: 'Integrations & Custom Software', href: '/integrations/' },
    ],
  },
  {
    label: 'Technology',
    items: [
      { label: 'Technology & Deployment', href: '/technology/' },
      { label: 'Security & Compliance', href: '/security/' },
    ],
  },
  { label: 'Industries', href: '/industries/' },
  { label: 'About', href: '/about/' },
];
