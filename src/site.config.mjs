// Central settings. Replace bracketed values before launch.
export const SITE = {
  name: 'Inkwright Technologies',
  tagline: 'Engineering intelligence. Automating what matters.',
  description: 'Inkwright Technologies builds intelligent enterprise solutions that transform complex workflows into faster, smarter and more reliable operations.',
  url: 'https://inkwrighttech.com',
  email: 'baghirajput2326@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dileep-singh-6a713b263/',
  location: 'Karachi, Pakistan',
  founderName: 'Dileep Singh',
  // Create a free form at formspree.io and paste its endpoint here, e.g. https://formspree.io/f/abcdwxyz
  // While it still contains [FORM_ID], forms fall back to a pre-filled email instead of sending.
  formEndpoint: 'https://formspree.io/f/[FORM_ID]',
};

// Status labels keep product claims honest across the site.
export const STATUS = {
  now: { cls: 'now', label: 'Available now' },
  project: { cls: 'project', label: 'Delivered by project' },
  pilot: { cls: 'pilot', label: 'Pilot projects' },
  service: { cls: 'service', label: 'Engineering service' },
};

export const SOLUTIONS = [
  { label: 'MICR Cheque Intelligence', short: 'Cheque Intelligence', href: '/cheque-intelligence/', icon: 'cheque', status: 'now', desc: 'MICR extraction, validation and review for clearing teams' },
  { label: 'Intelligent Document Processing', short: 'Document Processing', href: '/document-automation/', icon: 'doc', status: 'project', desc: 'Forms, KYC and trade documents into checked data' },
  { label: 'Agentic AI', short: 'Agentic AI', href: '/agentic-ai/', icon: 'spark', status: 'service', desc: 'Supervised AI agents designed around your workflows' },
  { label: 'Private Enterprise AI', short: 'Enterprise AI', href: '/enterprise-ai/', icon: 'brain', status: 'pilot', desc: 'Cited answers from your own documents, on your servers' },
  { label: 'Banking Automation', short: 'Banking Automation', href: '/banking-operations/', icon: 'bank', status: 'project', desc: 'Clearing, central operations and back-office workflows' },
  { label: 'Custom Software & Integrations', short: 'Integrations', href: '/integrations/', icon: 'plug', status: 'service', desc: 'Connect AI to the systems you already run' },
];

export const NAV = [
  { label: 'Solutions', wide: true, items: SOLUTIONS, footer: { label: 'All solutions', href: '/solutions/' } },
  {
    label: 'Platform',
    narrow: true,
    items: [
      { label: 'Technology & Deployment', href: '/technology/', icon: 'server', desc: 'Architecture, install, upgrades, support' },
      { label: 'Security & Compliance', href: '/security/', icon: 'shield', desc: 'Data residency, access, audit, PECS' },
      { label: 'Industries', href: '/industries/', icon: 'globe', desc: 'Banks, microfinance, NBFCs, partners' },
    ],
  },
  { label: 'Insights', href: '/insights/' },
  { label: 'About', href: '/about/' },
];
