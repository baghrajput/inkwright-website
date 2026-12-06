// Central settings. Replace bracketed values before launch.
export const SITE = {
  name: 'Inkwright Technologies',
  tagline: 'Engineering intelligence. Automating what matters.',
  vision: 'To make advanced artificial intelligence practical, accessible and reliable for businesses worldwide.',
  mission: 'To engineer intelligent software, AI-powered automation and secure enterprise solutions that solve real operational challenges.',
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

export const PRODUCT = { label: 'MICR Cheque Intelligence', short: 'Cheque Intelligence', href: '/cheque-intelligence/', icon: 'cheque', status: 'now', desc: 'MICR extraction, validation and review for clearing teams' };

// The seven service categories. Status shows what each is today.
export const SOLUTIONS = [
  { label: 'Banking AI & Financial Automation', short: 'Banking AI', href: '/banking-operations/', icon: 'bank', status: 'project', desc: 'Cheque intelligence, validation and banking operations automation' },
  { label: 'OCR & Intelligent Document Processing', short: 'Document AI', href: '/document-automation/', icon: 'doc', status: 'project', desc: 'Classification, extraction and verification of forms, KYC and invoices' },
  { label: 'AI Chatbots & Knowledge Assistants', short: 'Chatbots & RAG', href: '/ai-chatbots-rag/', icon: 'chat', status: 'project', desc: 'RAG assistants, private knowledge search and document Q&A' },
  { label: 'Agentic AI & Intelligent Workflows', short: 'Agentic AI', href: '/agentic-ai/', icon: 'spark', status: 'service', desc: 'Supervised agents, tool use and human approval workflows' },
  { label: 'Private & Enterprise AI', short: 'Private AI', href: '/enterprise-ai/', icon: 'lock', status: 'pilot', desc: 'Local LLMs, private AI infrastructure and secure internal AI apps' },
  { label: 'AI Voice Banking Agent & Virtual Call Centre', short: 'Voice AI', href: '/voice-banking-agent/', icon: 'mic', status: 'project', desc: 'Voice agents that answer calls, verify callers and complete banking requests, in English and Urdu' },
  { label: 'AI & Data Engineering', short: 'Data Engineering', href: '/ai-data-engineering/', icon: 'chart', status: 'project', desc: 'Machine learning, forecasting, data pipelines and integrations' },
];

// Product plus services, for forms and footers.
export const OFFERINGS = [PRODUCT, ...SOLUTIONS, { label: 'Custom Software & Integrations', href: '/integrations/', icon: 'plug', status: 'service', desc: 'Connect AI to the systems you already run' }];

export const NAV = [
  { label: 'Solutions', wide: true, feature: PRODUCT, items: SOLUTIONS, footer: { label: 'All solutions', href: '/solutions/' } },
  {
    label: 'Platform',
    narrow: true,
    items: [
      { label: 'Technology & Architecture', href: '/technology/', icon: 'cpu', desc: 'Reference architecture and engineering stack' },
      { label: 'Security & Deployment', href: '/security/', icon: 'shield', desc: 'On-premises, private cloud, PII protection' },
      { label: 'Custom Software & Integrations', href: '/integrations/', icon: 'plug', desc: 'APIs, connectors and internal tools' },
      { label: 'Industries', href: '/industries/', icon: 'globe', desc: 'Banking, fintech, insurance, enterprise' },
    ],
  },
  {
    label: 'Company',
    narrow: true,
    items: [
      { label: 'About Inkwright', href: '/about/', icon: 'spark', desc: 'Story, vision, mission and principles' },
      { label: 'Founder', href: '/founder/', icon: 'users', desc: 'Dileep Singh, AI engineer and founder' },
      { label: 'Insights', href: '/insights/', icon: 'book', desc: 'Practical notes for operations and IT' },
      { label: 'Brand', href: '/brand/', icon: 'layers', desc: 'Logo, colours and typography' },
    ],
  },
];
