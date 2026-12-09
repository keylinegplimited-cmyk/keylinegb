export interface PaidValue {
  id: string;
  letter: string;
  name: string;
  summary: string;
  detail: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  metric: string;
  summary: string;
  deliverables: string[];
}

export interface OperationPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
}

export interface ExpansionStage {
  phase: string;
  location: string;
  title: string;
  summary: string;
}

export interface GeopoliticalZone {
  id: string;
  name: string;
  regionLabel: string;
  hubs: string;
  x: number;
  y: number;
  status: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  subtitle: string;
  bio: string;
  markets?: string[];
  image: string;
  featured?: boolean;
}

export interface ClientBrand {
  name: string;
  sector: string;
  logo: string;
  alt: string;
}

export const BRAND_INFO = {
  name: 'Keyline Growth Partners Limited',
  shortName: 'Keyline Growth Partners',
  tagline: 'Strategy, Partnership, Execution, Growth',
  coverQuote: 'Building strategic partnership for sustainable growth',
  positioning: 'Outsourcing, Recruitment and Consulting',
  foundedYear: 2023,
  rcNumber: '9834133',
  country: 'Nigeria',
  phoneDisplay: '08035259620',
  phoneInternational: '+234 803 525 9620',
  primaryEmail: 'Olumide@keylinegroup.com.ng',
  corporateEmail: 'keylinegrowthpartnerslimited@gmail.com',
  website: 'https://keylinegroup.com.ng',
} as const;

export const HERO_METRICS = [
  { value: 6, suffix: '/6', label: 'Geopolitical Zones Covered' },
  { value: 100, suffix: '+', label: 'Client Brand Accounts Managed' },
  { value: 3, suffix: '+ Yrs', label: 'Auditable Ground Execution' },
  { value: 7, suffix: '-Stage', label: 'Workforce Lifecycle Governance' },
] as const;

export const ABOUT_STORY = {
  aboutHeadline:
    'Turning Fragmented Markets Into Reliable Revenue',
  aboutCopy:
    'Keyline Growth Partners Limited is a Nigerian outsourcing, recruitment, and consulting firm helping businesses build reliable revenue and stronger operations. We recruit, deploy, and manage commercial teams, while providing the consulting structure and execution support businesses need to grow. Founded in 2023, Keyline has grown into a nationwide operation spanning all six geopolitical zones of Nigeria, with West Africa next on the horizon.',
  aboutDiscipline:
    'At the core of Keyline’s model is daily discipline: our operation is backed by CRM and sales-tracking technology, and guided by our PAID-AI values, becoming a trusted execution partner for corporates and MSMEs alike.',
  storyParagraphs: [
    'Since its founding in 2023, Keyline Growth Partners Limited has grown into a trusted outsourcing, recruitment, and consulting partner for businesses across Nigeria, supporting client brands spanning FMCG, agro-allied, and consumer goods sectors.',
    'What began as a small team managing a handful of field accounts has scaled into a nationwide operation driven by a simple conviction: that disciplined execution on the ground, not just strategy on paper, is what actually grows a brand’s market share.',
    'Keyline’s defining strength has been its partnership with distributors and ability to recruit, deploy, and manage field sales executives across all six geopolitical zones of Nigeria, combined with a rigorous daily accountability system for cash, stock, and performance.',
    'Today, Keyline stands as proof that with the right people, the right discipline, and the right structure, an outsourcing, recruitment, and consulting partner can help a business turn fragmented markets into reliable revenue.',
  ],
} as const;

export const MISSION_VISION = {
  mission:
    'We deliver disciplined outsourcing, recruitment, and consulting solutions that help our clients build capable teams, expand into new markets, strengthen operations, and grow revenue without unnecessary cost or risk.',
  vision:
    "To be the most trusted outsourcing, recruitment, and consulting partner for growing businesses across Africa's fragmented markets.",
} as const;

export const PAID_AI_VALUES: PaidValue[] = [
  {
    id: 'partnership',
    letter: 'P',
    name: 'Partnership',
    summary: 'Deep commercial alignment with client brands and distributor networks.',
    detail:
      'We operate as an extension of your commercial leadership, aligning distributor relationships, retail trade, and territory targets around shared revenue outcomes.',
  },
  {
    id: 'accountability',
    letter: 'A',
    name: 'Accountability',
    summary: 'Rigorous daily controls for cash, stock, and outlet performance.',
    detail:
      'Every field visit, stock movement, and cash collection is logged and audited daily so brand owners retain complete commercial visibility.',
  },
  {
    id: 'integrity',
    letter: 'I',
    name: 'Integrity',
    summary: 'Faithful brand representation in every market and channel.',
    detail:
      'Consistent, auditable execution at national scale means your brand promise, pricing discipline, and trade trust are protected on every street.',
  },
  {
    id: 'discipline',
    letter: 'D',
    name: '(Execution) Discipline',
    summary: 'Daily ground routines that turn strategy into shelf movement.',
    detail:
      'Strategy on paper never moves cartons; disciplined daily route coverage, follow-up cadence, and supervisor verification grow real market share.',
  },
  {
    id: 'adaptability',
    letter: 'A',
    name: 'Adaptability',
    summary: 'Tailored routes across open markets, van sales, and modern trade.',
    detail:
      'From local open-air markets to regional distributors and corporate MSME playbooks, our teams adapt swiftly to local market realities.',
  },
  {
    id: 'innovation',
    letter: 'I',
    name: 'Innovation',
    summary: 'Real-time CRM and sales-tracking telemetry replacing guesswork.',
    detail:
      'We evolved from pen, paper, and physical stock counts into live CRM and sales-tracking infrastructure across field, telesales, and merchandising.',
  },
];

export const OPERATION_PILLARS: OperationPillar[] = [
  {
    id: 'recruitment',
    number: '01',
    title: 'Recruitment & Deployment',
    summary:
      'Sourcing, vetting, onboarding, and deploying market-ready field executives, telesales agents, and merchandisers across every zone.',
  },
  {
    id: 'discipline',
    number: '02',
    title: 'Daily Field Discipline',
    summary:
      'Structured route plans, morning check-ins, and outlet coverage cadences engineered for consistent retailer-to-retailer execution.',
  },
  {
    id: 'supervision',
    number: '03',
    title: 'Supervision & Quality Control',
    summary:
      'Dedicated field supervisors monitoring execution standards, target attainment, and in-store brand compliance in real time.',
  },
  {
    id: 'technology',
    number: '04',
    title: 'Technology-Enabled Reporting',
    summary:
      'CRM systems and sales-tracking solutions capturing field orders, telesales conversions, and retail visibility with auditable precision.',
  },
  {
    id: 'execution',
    number: '05',
    title: 'Full-Spectrum Sales Execution',
    summary:
      'Coordinated coverage spanning van sales, open-market trade, telephone re-orders, and point-of-sale merchandising.',
  },
  {
    id: 'accountability',
    number: '06',
    title: 'Cash & Stock Accountability',
    summary:
      'Daily reconciliation of cash, inventory, and sales performance, giving clients complete confidence across fragmented retail channels.',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'field-sales',
    title: 'Field Sales Outsourcing',
    shortTitle: 'Field Sales',
    category: 'Ground Execution',
    metric: '6/6 Geopolitical Zones',
    summary:
      'We recruit, deploy, and supervise dedicated field sales executives who penetrate open markets, distributor hubs, and retail outlets on your behalf.',
    deliverables: [
      'Territory & route-to-market coverage across all 6 Nigerian geopolitical zones',
      'Van sales and retailer-to-retailer market expansion',
      'Daily outlet call tracking, cash reconciliation & stock audits',
      'Distributor relationship management & order fulfillment',
    ],
  },
  {
    id: 'telesales',
    title: 'Telesales Outsourcing',
    shortTitle: 'Telesales',
    category: 'Remote Conversion',
    metric: 'High-Frequency Re-orders',
    summary:
      'Phone-based sales specialists who extend your commercial reach beyond physical field visits, driving rapid re-orders, distributor follow-ups, and reactivation.',
    deliverables: [
      'Structured outbound reorder & reactivation campaigns',
      'Inbound trade inquiry conversion and order capture',
      'CRM-logged call outcomes and pipeline reporting',
      'Seamless handoff with regional field reps and distributors',
    ],
  },
  {
    id: 'spo',
    title: 'Sales Process Outsourcing (SPO)',
    shortTitle: 'Sales Process (SPO)',
    category: 'End-to-End Workforce',
    metric: '7-Stage Governance',
    summary:
      'Complete ownership of your external commercial workforce, removing HR friction, compliance overhead, and operational drag while keeping performance transparent.',
    deliverables: [
      'End-to-end sales recruitment, replacement & background checks',
      'Structured onboarding, sales training & KPI coaching',
      'Staff management & full payroll administration',
      'Continuous sales performance management & reporting',
    ],
  },
  {
    id: 'merchandising',
    title: 'Merchandising & Retail Execution Outsourcing',
    shortTitle: 'Merchandising',
    category: 'In-Store Visibility',
    metric: 'Shelf & Brand Presence',
    summary:
      'In-store brand visibility and retail execution teams ensuring your SKUs stay well-stocked, properly positioned, and prominent at the point of purchase.',
    deliverables: [
      'Planogram compliance, shelf-share expansion & POS placement',
      'Stock-level verification & out-of-stock prevention',
      'Promotional activation & price-tag accuracy checks',
      'Photo-verified CRM visibility audits per retail outlet',
    ],
  },
  {
    id: 'advisory',
    title: 'Sales Advisory & Commercial Playbooks',
    shortTitle: 'Sales Advisory',
    category: 'Strategy & MSMEs',
    metric: 'Structured Playbooks',
    summary:
      'Structured sales playbooks and commercial advisory built from ground-level execution, tailored for corporate organisations and growth-focused MSMEs.',
    deliverables: [
      'Bespoke sales playbooks & compensation structure design',
      'Distributor channel structuring & market-access frameworks',
      'MSME commercial readiness & route-to-market design',
      'Executive pipeline diagnostics & sales leadership advisory',
    ],
  },
];

export const WORKFORCE_LIFECYCLE = [
  { step: '01', label: 'Sales Recruitment & Replacement' },
  { step: '02', label: 'Background Verification' },
  { step: '03', label: 'Employee Onboarding' },
  { step: '04', label: 'Commercial & Product Training' },
  { step: '05', label: 'Field & Telesales Management' },
  { step: '06', label: 'Payroll Administration' },
  { step: '07', label: 'Sales Performance Management' },
] as const;

export const EXPANSION_TIMELINE: ExpansionStage[] = [
  {
    phase: 'Phase 01 · Foundation',
    location: 'Ibadan Local Markets',
    title: 'Retailer-to-Retailer Ground Proof',
    summary:
      'Started small on the ground in Ibadan, proving the fundamentals of trust, consistency, and daily discipline in direct retail selling.',
  },
  {
    phase: 'Phase 02 · Acceleration',
    location: 'Lagos Commercial Hubs',
    title: 'Van Sales & Distribution Velocity',
    summary:
      'Graduated to Lagos markets with van sales operations, helping business owners move inventory faster and reach previously inaccessible retail points.',
  },
  {
    phase: 'Phase 03 · Scale & Tech',
    location: 'All 6 Geopolitical Zones',
    title: 'CRM Telemetry & Full-Spectrum SPO',
    summary:
      'Expanded into telesales, merchandising, and structured playbooks, replacing pen and paper with real-time CRM tracking across Nigeria.',
  },
  {
    phase: 'Phase 04 · Horizon',
    location: 'West Africa & Beyond',
    title: 'Cross-Border African Expansion',
    summary:
      'Backed by a nationwide distributor network and leadership experience across Ghana, Liberia, and Kenya, West Africa is our immediate next frontier.',
  },
];

export const GEOPOLITICAL_ZONES: GeopoliticalZone[] = [
  {
    id: 'sw',
    name: 'Lagos & South-West',
    regionLabel: 'Origin & Commercial Core',
    hubs: 'Lagos, Ibadan, Abeokuta, Akure, Osogbo',
    x: 24,
    y: 69,
    status: 'Active Flagship Hub',
  },
  {
    id: 'ss',
    name: 'South-South',
    regionLabel: 'Coastal Trade Corridor',
    hubs: 'Port Harcourt, Benin City, Warri, Calabar',
    x: 47,
    y: 80,
    status: 'Active Coverage',
  },
  {
    id: 'se',
    name: 'South-East',
    regionLabel: 'Wholesale Distribution Engine',
    hubs: 'Onitsha, Aba, Enugu, Nnewi, Owerri',
    x: 54,
    y: 71,
    status: 'Active Coverage',
  },
  {
    id: 'nc',
    name: 'North-Central',
    regionLabel: 'Federal & Middle-Belt Hub',
    hubs: 'Abuja FCT, Ilorin, Jos, Lokoja, Makurdi',
    x: 48,
    y: 50,
    status: 'Active Coverage',
  },
  {
    id: 'nw',
    name: 'North-West',
    regionLabel: 'Northern Commercial Gateway',
    hubs: 'Kano, Kaduna, Sokoto, Katsina',
    x: 37,
    y: 26,
    status: 'Active Coverage',
  },
  {
    id: 'ne',
    name: 'North-East',
    regionLabel: 'Regional Frontier Trade',
    hubs: 'Maiduguri, Bauchi, Gombe, Yola',
    x: 73,
    y: 30,
    status: 'Active Coverage',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'olumide',
    name: 'Dr. Olumide Owoeye',
    role: 'Managing Partner',
    subtitle: 'Ph.D. Economics · Commercial Strategy & Sales Outsourcing',
    bio: 'A seasoned sales expert and Commercial Strategy professional with a Ph.D. in Economics and extensive experience in business development, sales strategy, client acquisition, strategic partnerships, and workforce solutions. Skilled in stakeholder engagement, market development, solution selling, proposal development, and pipeline management.',
    markets: ['Nigeria', 'Ghana', 'Liberia', 'Kenya', 'Netherlands'],
    image: '/team/olumide.jpg',
    featured: true,
  },
  {
    id: 'tolulope',
    name: 'Tolulope',
    role: 'Sales Business Partner',
    subtitle: 'Key Account Management & Revenue Growth',
    bio: 'An accomplished Sales Business Partner with decades of experience in sales management, account management, client relationship development, and sustainable revenue growth. Brings strong commercial insight and a results-driven approach to helping organisations achieve business objectives.',
    image: '/team/tolulope.jpg',
  },
  {
    id: 'olayemi',
    name: 'Olayemi Tejuoso',
    role: 'Field Sales Supervisor',
    subtitle: 'Field Operations & Sales Performance Management',
    bio: 'An experienced Field Sales Supervisor skilled in supervising sales activities, coordinating field teams, monitoring execution on the ground, supporting teams to achieve targets, and identifying opportunities for market growth.',
    image: '/team/olayemi.jpg',
  },
];

export const CLIENTS: ClientBrand[] = [
  {
    name: 'Tolaram',
    sector: 'FMCG Conglomerate',
    logo: '/images/client_4.png',
    alt: 'Tolaram Group logo',
  },
  {
    name: 'KIVO',
    sector: 'Packaged Consumer Goods',
    logo: '/images/client_5.jpeg',
    alt: 'KIVO brand logo',
  },
  {
    name: 'Paga',
    sector: 'Fintech & Agency Network',
    logo: '/images/client_9.png',
    alt: 'Paga logo',
  },
  {
    name: 'Rite Foods',
    sector: 'Food & Beverages',
    logo: '/images/client_6.jpeg',
    alt: 'Rite Foods logo',
  },
  {
    name: 'Wigo / 24 Hours Market',
    sector: 'Spices & Retail Distribution',
    logo: '/images/client_7.jpeg',
    alt: 'Wigo Hot Chilli Pepper & 24 Hours Market logo',
  },
  {
    name: 'Vitafoam',
    sector: 'Home & Industrial',
    logo: '/images/client_8.jpeg',
    alt: 'Vitafoam logo',
  },
  {
    name: 'Wigo Cameroon Pepper',
    sector: 'Food & Spices',
    logo: '/images/client_3.jpeg',
    alt: 'Wigo Cameroon Pepper logo',
  },
  {
    name: 'Ebenco Group Limited',
    sector: 'Diversified Conglomerate',
    logo: '/images/client_10.png',
    alt: 'Ebenco Group Limited logo',
  },
  {
    name: 'Mouka',
    sector: 'Consumer Manufacturing',
    logo: '/images/client_2.png',
    alt: 'Mouka logo',
  },
];

export const FIELD_PROOF_GALLERY = [
  {
    src: '/images/86f721ff-fda5-41ec-bcbf-571fc0a6bb56.JPG',
    caption: 'Field Activation & Retail Outreach Team',
    location: 'Nigeria Open-Market Operations',
  },
  {
    src: '/images/1686667a-3274-473f-9bc3-53c7a39aa275.JPG',
    caption: 'Direct Distributor & Retailer Stock Delivery',
    location: 'Trade Channel Fulfillment',
  },
  {
    src: '/images/227142a3-4dc4-43a3-be05-8144b61ee2b0.JPG',
    caption: 'Warehouse & Trade Inventory Reconciliation',
    location: 'Stock Accountability',
  },
  {
    src: '/team/ca784460-affc-4c3c-aad8-605d5dbf00f6.JPG',
    caption: 'Cross-Border Commercial Partnership Engagement',
    location: 'International Stakeholder Forum',
  },
] as const;
