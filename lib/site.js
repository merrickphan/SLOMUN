// Committee details shown on each committee's page. Leave a field undefined
// to show "To be announced"; `guide` turns on the Topic Briefing button.
export const committees = [
  {
    slug: 'sochum',
    chair: 'Maddox Meichtry',
    name: 'Social, Humanitarian & Cultural Committee',
    type: 'General Assembly',
    topic: 'Modern Slavery and Human Trafficking',
    procedure: 'General Assembly',
    image: '/images/committee-sochum.png',
    banner: '/images/committee-sochum-banner.jpg',
  },
  {
    slug: 'crispr-genetic-engineering-ethics',
    chair: 'Diya Menon',
    name: 'CRISPR & Genetic Engineering Ethics',
    type: 'Crisis',
    procedure: 'Crisis',
    image: '/images/committee-crispr.png',
    banner: '/images/committee-crispr-banner.jpg',
  },
  {
    slug: 'ad-hoc',
    chair: 'Otis Grieshop',
    name: 'Ad Hoc',
    type: 'Crisis',
    topic: 'Announced on the day of the conference',
    procedure: 'Crisis',
    // Placeholders until the reveal; the real art is committee-wwii*.png.
    image: '/images/committee-adhoc.png',
    banner: '/images/committee-adhoc-banner.png',
  },
  {
    slug: 'modern-agi-emergency-summit',
    chair: 'Merrick Han',
    name: 'Modern AGI Emergency Summit',
    type: 'Crisis',
    topic: 'Addressing AI Guardrails: Governing Artificial General Intelligence',
    procedure: 'Crisis',
    technology: 'Allowed',
    image: '/images/committee-agi.png',
    banner: '/images/committee-agi-banner.png',
    bannerPosition: 'center 25%',
    guide: '/guides/modern-agi-emergency-summit.pdf',
  },
];

export const aboutLinks = [
  { label: 'What is SLOMUN?', href: '/about' },
  { label: 'Letter from the Secretary-General', href: '/#letter' },
  { label: 'Secretariat', href: '/#secretariat' },
];

export const slomunLinks = [
  { label: 'Committees', href: '/committees' },
  { label: 'Register', href: '/register' },
  { label: 'Logistics', href: '/logistics' },
  { label: 'Position Paper', href: '/position-paper' },
  { label: 'Delegate Resources', href: '/resources' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' },
];
