// Central settings. Replace bracketed values before launch.
export const SITE = {
  name: 'Inkwright Technologies',
  tagline: 'Document intelligence, inside your walls.',
  url: 'https://inkwrighttech.com',
  email: 'baghirajput2326@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dileep-singh-6a713b263/',
  location: 'Karachi, Pakistan',
  founderName: 'Dileep Singh',
  // Create a free form at formspree.io (or Tally) and paste its endpoint here.
  formEndpoint: 'https://formspree.io/f/[FORM_ID]',
};

export const NAV = [
  {
    label: 'Products',
    items: [
      { label: 'Cheque Intelligence', href: '/cheque-intelligence/', icon: 'cheque', desc: 'MICR extraction, validation and review for clearing teams' },
      { label: 'Document AI', href: '/document-automation/', icon: 'doc', desc: 'Forms, KYC and trade documents into checked data' },
      { label: 'Private Enterprise AI', href: '/enterprise-ai/', icon: 'brain', desc: 'Answers from your own documents, on your own servers' },
      { label: 'Workflow & Integrations', href: '/integrations/', icon: 'flow', desc: 'Connect AI to the systems you already run' },
    ],
  },
  {
    label: 'Solutions',
    narrow: true,
    items: [
      { label: 'Banking Operations', href: '/banking-operations/', icon: 'bank', desc: 'Clearing, central ops and branch back offices' },
      { label: 'Industries', href: '/industries/', icon: 'globe', desc: 'Banks, microfinance, NBFCs, vendors' },
    ],
  },
  {
    label: 'Platform',
    narrow: true,
    items: [
      { label: 'Technology & Deployment', href: '/technology/', icon: 'server', desc: 'Architecture, install, upgrades, support' },
      { label: 'Security & Compliance', href: '/security/', icon: 'shield', desc: 'Data residency, access, audit, PECS' },
    ],
  },
  { label: 'About', href: '/about/' },
];
