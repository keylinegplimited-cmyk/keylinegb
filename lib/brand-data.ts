export interface PaidValue {
  id: string;
  letter: string;
  name: string;
  summary: string;
  detail: string;
}

export interface ServiceSubItem {
  label: string;
  description: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  metric: string;
  summary: string;
  subServices?: ServiceSubItem[];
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
  positioning: 'Strategy, Partnership, Execution, Growth',
  foundedYear: 2023,
  rcNumber: '9834133',
  country: 'Nigeria',
  phoneDisplay: '08035259620',
  phoneInternational: '+234 803 525 9620',
  primaryEmail: 'o.owoeye@keylinegroup.com.ng',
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
    'Building People. Transforming Businesses. Driving Growth.',
  aboutCopy:
    'Keyline Growth Partners Limited is a human capital and business solutions company dedicated to helping organisations build strong, productive and sustainable operations. We combine outsourcing, recruitment, consulting, and training and development to give our clients one dependable partner for their people and process needs.',
  aboutDiscipline:
    'We understand that growth depends on having the right people, the right skills and the right systems in place. That is why we go beyond simply supplying services. We take an active role in managing, supporting and improving the work we deliver, so our clients can see real results.',
  whyPartnerPoints: [
    'Hands-on management and support, not just placement',
    'Skilled, well-screened and well-trained people',
    'Clear communication and accountability at every stage',
    'Solutions tailored to your business goals',
  ],
  storyParagraphs: [
    'Since its founding in 2023, Keyline Growth Partners Limited has grown into a trusted growth partner for businesses across Africa, supporting client brands spanning FMCG, agro-allied, fintech, and consumer goods sectors.',
    'What began as a small team managing a handful of field accounts has scaled into a nationwide operation driven by a simple conviction: that disciplined execution on the ground, not just strategy on paper, is what actually grows a brand’s market share.',
    'Keyline’s defining strength has been its ability to connect strategic intent with trusted partnerships, capable teams, and rigorous daily accountability across complex markets.',
    'Today, Keyline stands as proof that with the right people, partnerships, discipline, and structure, a growth partner can help a business turn market complexity into sustainable growth.',
  ],
} as const;

export const MISSION_VISION = {
  mission:
    'To empower businesses to grow by providing reliable workforce solutions and practical business support.',
  vision:
    "To be the most trusted growth partner for businesses navigating Africa's fragmented markets.",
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
    title: 'Full-Spectrum Business Execution',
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

export const SERVICES_SECTION_COPY = {
  eyebrow: 'Four Core Services',
  intro:
    'At Keyline Growth Partners Limited, we help businesses grow by taking care of their people, processes and performance. Our four core services are built to give you reliable support, so you can focus on what you do best.',
  cta: 'Partner with Keyline Growth Partners Limited today. Contact us to find out how we can support your business.',
} as const;

export const SERVICES: ServiceOffering[] = [
  {
    id: 'outsourcing',
    title: 'Outsourcing',
    shortTitle: 'Outsourcing',
    category: 'Core Service 01',
    metric: 'Payroll · Sales & Manpower · BPO',
    summary:
      'Run leaner without losing quality. We manage the day-to-day work behind your operations so your team can stay focused on strategy and growth.',
    subServices: [
      {
        label: 'Payroll Management',
        description:
          'accurate, timely and compliant payroll, handled from start to finish.',
      },
      {
        label: 'Sales and Manpower Outsourcing',
        description:
          'trained, managed field and sales teams deployed to meet your targets.',
      },
      {
        label: 'Business Process Outsourcing (BPO)',
        description:
          'efficient handling of your non-core functions, from customer service to back-office support.',
      },
    ],
    deliverables: [
      'Payroll Management: accurate, timely and compliant payroll, handled from start to finish.',
      'Sales and Manpower Outsourcing: trained, managed field and sales teams deployed to meet your targets.',
      'Business Process Outsourcing (BPO): efficient handling of your non-core functions, from customer service to back-office support.',
    ],
  },
  {
    id: 'recruitment',
    title: 'Recruitment',
    shortTitle: 'Recruitment',
    category: 'Core Service 02',
    metric: 'Professional & Skilled Talent',
    summary:
      'The right people make the difference. We source, screen and place professional and skilled talent who match your needs and fit your culture, so you hire with confidence and fill roles faster.',
    deliverables: [],
  },
  {
    id: 'consulting',
    title: 'Consulting',
    shortTitle: 'Consulting',
    category: 'Core Service 03',
    metric: 'Structure · People · Operations',
    summary:
      'We offer practical, results-driven advice on how to improve your business structure, people management and operations. Our consultants work with you to find the gaps, shape workable solutions and put them into action.',
    deliverables: [],
  },
  {
    id: 'training-development',
    title: 'Training and Development',
    shortTitle: 'Training & Development',
    category: 'Core Service 04',
    metric: 'Tailored Workforce Programmes',
    summary:
      'We equip your workforce with the skills, knowledge and confidence to perform at their best. Our programmes are tailored to your goals and build a stronger, more capable team.',
    deliverables: [],
  },
];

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
      'Expanded into telesales, merchandising, and structured playbooks, replacing pen and paper with real-time CRM tracking across Africa.',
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
    role: 'Business Consultant',
    subtitle: 'HR & Workforce Solutions Strategist · Business Development & Growth Advisor',
    bio: 'Dr. Olumide Owoeye is a seasoned Business Consultant and Commercial Strategy Professional with a Ph.D. in Economics and extensive experience in business transformation, human resource consulting, workforce solutions, business development, and organisational growth. He specialises in developing strategic business solutions, optimising workforce performance, strengthening organisational structures, driving market expansion, and building strategic partnerships. His expertise spans HR advisory, talent acquisition, manpower outsourcing, performance management, stakeholder engagement, commercial strategy, and business growth consulting. With a strong understanding of business dynamics and organisational challenges, he partners with businesses to identify operational gaps, develop practical solutions, enhance productivity, and achieve sustainable business growth.',
    markets: ['Nigeria', 'Ghana', 'Liberia', 'Kenya', 'Netherlands'],
    image: '/team/olumide.jpg',
    featured: true,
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
    location: 'Open-Market Operations Across Africa',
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
  {
    src: '/images/94245382-a56d-4952-8388-041ebaf2fd33.JPG',
    caption: 'Commercial Team Collaboration & Planning',
    location: 'Strategy In Practice',
  },
  {
    src: '/images/4f6a20d7-9854-4c28-b57a-65117e48a2d4.JPG',
    caption: 'Retail Visibility & Brand Activation',
    location: 'Market Presence',
  },
  {
    src: '/images/0ec8a091-8f88-45bd-9fba-2a27a74838e6.JPG',
    caption: 'Partner Engagement On The Ground',
    location: 'Trusted Partnerships',
  },
  {
    src: '/images/e33c8d87-f24a-4d9d-9c0a-24454b14bda9.JPG',
    caption: 'Teams Turning Plans Into Progress',
    location: 'Execution Across Africa',
  },
] as const;
