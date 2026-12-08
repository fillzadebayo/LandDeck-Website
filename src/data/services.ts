import { STUDIO_MEDIA } from '../utils/media';

export interface ServiceShowcaseImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceItem {
  id: string;
  shortTitle: string;
  title: string;
  shortSummary: string;
  tagline: string;
  description: string;
  expandedContext: string;
  whatsIncluded: string[];
  idealFor: string[];
  outcomes: string[];
  deliverableTags: string[];
  caseStudySlug: string;
  caseStudyLabel: string;
  showcaseImages: [ServiceShowcaseImage, ServiceShowcaseImage];
}

export interface HomeServiceCard {
  number: string;
  title: string;
  description: string;
  serviceId: string;
  imageSrc: string;
  imageAlt: string;
}

export const KEY_DELIVERABLE_FILTERS: string[] = [
  'All',
  'Annual Impact Reports',
  'Thematic & Decade Reports',
  'Policy Briefings & Decks',
  'Ministerial Briefing Books',
  'Custom Statistical Charts',
  'Geographic & LGA Maps',
  'Research Brief Series',
  'One-Page Infographics',
  'Multi-Page Visual Explainers',
  'Theory of Change Diagrams',
  'Donor & Grant Proposals',
  'Executive Prospectuses',
  'Programme Brochures',
  'Technical Datasheets',
  'Event & Summit Branding',
  'Venue Banners & Signage',
  'Social Campaign Toolkits',
  'Short-Form Motion Explainers',
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'impact-reports',
    shortTitle: 'Impact Reports',
    title: 'Impact Reports & Annual Publications',
    shortSummary:
      'Annual and thematic impact reports designed to inspire donors, stakeholders, and communities — not collect dust on a shelf.',
    tagline: 'Reports that get read, not filed.',
    description:
      'We take your programme data, field stories, and evaluation outcomes and structure them into annual, thematic, or decade impact reports that donors, boards, and partners genuinely engage with.',
    expandedContext:
      'Flagship publications fail when dense findings are poured straight into uniform pages with no reading path. We establish chapter hierarchy, pull key human stories to the surface, and build clear graphic anchors so both a time-pressed funder and a technical reviewer get the full picture quickly.',
    whatsIncluded: [
      'Full editorial layout & pacing architecture',
      'Custom data visualisation & statistical tables',
      'Thematic infographic spreads & callouts',
      'Print-ready & screen-optimised PDF delivery',
      'Editable source files (InDesign / Figma)',
    ],
    idealFor: [
      'NGOs & civil society organisations',
      'Philanthropic foundations & grantmakers',
      'UN agencies & multilateral programmes',
      'Independent research institutions',
    ],
    outcomes: [
      'Faster executive scanning across 20–60 page reports',
      'Unified visual tone between numbers, stories, and photography',
      'Ready for both high-resolution offset print and low-bandwidth digital sharing',
    ],
    deliverableTags: ['Annual Impact Reports', 'Thematic & Decade Reports'],
    caseStudySlug: 'she-writes-woman-10-year-impact-and-communications',
    caseStudyLabel: 'She Writes Woman 10-Year Impact Report',
    showcaseImages: [
      {
        src: '/assets/aistudio/SWW1_716750ed.jpg',
        alt: 'She Writes Woman 10-Year Impact Report opening spread showing programme statistics and photography',
        caption: 'Flagship decade impact report spread pairing helpline evidence with lived stories.',
      },
      {
        src: STUDIO_MEDIA.reportCraft,
        alt: 'Print proofing and editorial layout refinement on a studio desk',
        caption: 'Typographic calibration and physical print proofing before publication.',
      },
    ],
  },
  {
    id: 'policy-decks',
    shortTitle: 'Policy Decks',
    title: 'Policy Decks & Research Briefs',
    shortSummary:
      'Research briefings and advocacy presentations built for decision-makers who have 10 minutes, not 10 hours.',
    tagline: 'Influence starts with being understood.',
    description:
      "Decision-makers rarely have time to read 60-page technical papers before walking into a chamber or committee room. We distil policy research into sharp, evidence-led presentations and briefing packs that persuade.",
    expandedContext:
      'Every slide or brief spread is engineered around one core question: what does this minister, commissioner, or partner need to understand and decide before closing the document? We trim repetition, sequence arguments cleanly, and back every policy ask with clear visual proof.',
    whatsIncluded: [
      'Argument flow & narrative restructuring',
      'Bespoke slide & brief layout system',
      'Decision-ready charts, tables, and comparisons',
      'PowerPoint, Keynote, and PDF deliverables',
      'Optional speaker notes & microsite summaries',
    ],
    idealFor: [
      'Think tanks & policy institutes',
      'Legislative & democratic advocacy teams',
      'Government ministries & regulatory bodies',
      'Multilateral coalitions & working groups',
    ],
    outcomes: [
      'Presentations built to hold a room in 10–15 minutes',
      'Editable master slide templates internal teams can reuse',
      'Cohesive handoff between digital briefings and printed leave-behinds',
    ],
    deliverableTags: ['Policy Briefings & Decks', 'Ministerial Briefing Books', 'Research Brief Series'],
    caseStudySlug: 'plac-policy-advocacy-and-data-storytelling',
    caseStudyLabel: 'PLAC Special Seats Bill Advocacy',
    showcaseImages: [
      {
        src: '/assets/aistudio/PlAC5_6871ca69.png',
        alt: 'PLAC Special Seats Bill digital legislative briefing displayed on laptop',
        caption: 'Interactive legislative briefing transforming constitutional language for public debate.',
      },
      {
        src: STUDIO_MEDIA.policyDeck,
        alt: 'Policy advisors collaborating around presentation structure in the studio',
        caption: 'Collaborative briefing structure and slide narrative planning.',
      },
    ],
  },
  {
    id: 'data-visualisation',
    shortTitle: 'Data Visualisation',
    title: 'Data Visualisation & Mapping',
    shortSummary:
      'Numbers tell stories. We turn your datasets and survey findings into visuals that communicate at a glance — charts, maps, and infographic systems.',
    tagline: "Numbers that don't need explaining.",
    description:
      'We transform raw survey tables, monitoring datasets, and sub-national indicators into clear visual evidence—custom charts, geographic maps, dot plots, and multi-state statistical systems.',
    expandedContext:
      'Default spreadsheet charts bury comparisons and confuse non-technical readers. Working directly from your verified figures, we choose the right visual encoding for each metric—from 36-state LGA prevalence maps to clean comparative benchmarks.',
    whatsIncluded: [
      'Custom statistical chart libraries',
      'Sub-national, regional, and global geographic maps',
      'Dot-density, waffle charts, and timeline series',
      'Multi-brief repeatable chart templates',
      'SDG-linked visual indicators & methodology notes',
    ],
    idealFor: [
      'Monitoring & evaluation (M&E) teams',
      'Public health & epidemiology programmes',
      'Energy, climate & agriculture researchers',
      'Development sector data portals',
    ],
    outcomes: [
      'Complex sub-national datasets made scannable in seconds',
      'Zero visual distortion—every scale, label, and source stays rigorous',
      'Consistent graphic language across dozens of state or country briefs',
    ],
    deliverableTags: ['Custom Statistical Charts', 'Geographic & LGA Maps', 'Research Brief Series'],
    caseStudySlug: 'isuna-policy-brief-series-state-level-data-visualisation',
    caseStudyLabel: 'ISUNA 36-State Policy Brief Series',
    showcaseImages: [
      {
        src: '/assets/aistudio/ISP2_42e0eeb3.jpg',
        alt: 'ISUNA policy brief spread featuring state LGA distribution maps and prevalence data',
        caption: 'LGA geographic mapping paired with demographic breakdowns across 36 states.',
      },
      {
        src: STUDIO_MEDIA.dataViz,
        alt: 'Researcher and designer analysing regional data maps and statistical charts',
        caption: 'Data accuracy checks and visual hierarchy reviews alongside M&E teams.',
      },
    ],
  },
  {
    id: 'infographics',
    shortTitle: 'Infographics',
    title: 'One-Page & Multi-Page Infographics',
    shortSummary:
      'One-page and multi-page infographics that distil complex findings into something shareable, memorable, and immediately clear.',
    tagline: 'Complex findings distilled to a single glance.',
    description:
      'Built to travel across social feeds, parliamentary desks, community briefings, and web articles—condensing heavy research into structured visual stories people can grasp without a translator.',
    expandedContext:
      'Great infographics don’t cram twenty disconnected stats onto one poster. We establish a clear visual reading sequence—problem, evidence, comparison, and action—so audiences retain the point immediately on mobile or in print.',
    whatsIncluded: [
      'Information hierarchy & storyboards',
      'Bespoke iconography & process diagrams',
      'Interactive web & desktop/mobile adaptations',
      'Social-ready cutdowns & print poster exports',
      'Editable vector source files',
    ],
    idealFor: [
      'Public awareness & civic education campaigns',
      'Research & whitepaper launches',
      'Parliamentary & donor leave-behinds',
      'Fact-checking & myth-busting series',
    ],
    outcomes: [
      'High social shareability with zero loss of factual accuracy',
      'Clear side-by-side myth-vs-fact and before/after storytelling',
      'Formats tailored cleanly for print, tablet, and mobile screens',
    ],
    deliverableTags: ['One-Page Infographics', 'Multi-Page Visual Explainers'],
    caseStudySlug: 'plac-policy-advocacy-and-data-storytelling',
    caseStudyLabel: 'Special Seats Bill Interactive Infographics',
    showcaseImages: [
      {
        src: '/assets/aistudio/PlAC_25842025.png',
        alt: 'Hands holding tablet showing Nigeria Special Seats Bill dot map and chamber seat allocations',
        caption: 'Tablet-friendly infographic comparing legislative seat allocations.',
      },
      {
        src: '/assets/aistudio/PLC1_76f317f2.jpg',
        alt: 'Interactive Senate women representation timeline displayed on a laptop screen',
        caption: 'Historical political representation timeline built for interactive reading.',
      },
    ],
  },
  {
    id: 'pitch-decks',
    shortTitle: 'Pitch Decks',
    title: 'Pitch Decks & Funding Proposals',
    shortSummary:
      'Funding proposals and donor presentations designed to build a compelling case — and secure the yes.',
    tagline: 'The deck that gets the yes.',
    description:
      'When pitching a consortium partner, institutional donor, or executive board, your document has to do more than list activities—it must communicate urgency, credibility, and a clear path to outcomes.',
    expandedContext:
      'We help programme leads translate dense logframes and multi-year budgets into confident funding narratives, programme logic diagrams, and executive prospectuses that stand apart in competitive grant rounds.',
    whatsIncluded: [
      'Proposal narrative & proof sequencing',
      'Theory of Change & programme logic diagrams',
      'Executive prospectus & partnership decks',
      'Financial & milestone visualisations',
      'Editable PowerPoint & PDF handoff',
    ],
    idealFor: [
      'NGOs & consortia seeking institutional grants',
      'Clean energy & climate ventures raising capital',
      'Programme directors presenting to boards',
      'Think tanks launching multi-year initiatives',
    ],
    outcomes: [
      'Stronger donor confidence during grant reviews and partner pitches',
      'Complex Theories of Change simplified onto clean visual frameworks',
      'Modular slides your team can tailor for individual funders',
    ],
    deliverableTags: ['Donor & Grant Proposals', 'Theory of Change Diagrams', 'Executive Prospectuses'],
    caseStudySlug: 'african-energy-commission-publications-and-data-visualisation',
    caseStudyLabel: 'African Energy Council Prospectuses',
    showcaseImages: [
      {
        src: '/assets/aistudio/AEC3_4d4f4af0.jpg',
        alt: 'Printed African Energy Council Sustainability & ESG executive prospectus spreads',
        caption: 'Executive programme prospectus and capability suite for African Energy Council.',
      },
      {
        src: STUDIO_MEDIA.pitchWorkshop,
        alt: 'Designers and strategists reviewing printed proposal booklets in the studio',
        caption: 'Studio review of narrative pacing, printed proofs, and stakeholder clarity.',
      },
    ],
  },
  {
    id: 'brochures',
    shortTitle: 'Brochures & Editorial Design',
    title: 'Brochures & Editorial Design',
    shortSummary:
      'Programme brochures, theory of change documents, campaign flyers, and organisational profiles built with lasting editorial care.',
    tagline: 'Printed materials people keep.',
    description:
      'Technical datasheets, programme brochures, institutional profiles, and conference handbooks crafted with the same typographic discipline and editorial weight as our flagship reports.',
    expandedContext:
      'Physical touchpoints carry outsized authority in stakeholder meetings, exhibitions, and field offices. Whether designing a 2-page technical engineering sheet or a 16-page capability profile, every fold, margin, and grid line is purposeful.',
    whatsIncluded: [
      'Tri-fold, A4, A5, and booklet formats',
      'Technical product & engineering datasheets',
      'Photography curation & brand alignment',
      'Press-ready CMYK files with bleed marks',
      'Lightweight interactive PDF equivalents',
    ],
    idealFor: [
      'Clean energy & climate hardware teams',
      'International conferences & investor forums',
      'Training academies & capacity programmes',
      'Institutional capability introductions',
    ],
    outcomes: [
      'Sales and stakeholder leave-behinds that stay on the desk',
      'Consistent visual identity across diverse service lines or products',
      'Print-tested paper, typography, and colour reproduction',
    ],
    deliverableTags: ['Programme Brochures', 'Technical Datasheets'],
    caseStudySlug: 'over-easy-solar-visual-identity-and-communications',
    caseStudyLabel: 'Over Easy Solar Editorial System',
    showcaseImages: [
      {
        src: '/assets/aistudio/OES3_b9f42790.jpg',
        alt: 'Over Easy Solar tri-fold product brochures, datasheets, and performance cards',
        caption: 'Unified brochure and technical datasheet suite for Over Easy Solar.',
      },
      {
        src: '/assets/aistudio/AEC6_710d5b86.jpg',
        alt: 'Stacked printed policy reports titled Making Hydrogen Happen in Nigeria',
        caption: 'Printed hydrogen policy briefs produced with full cover and interior grids.',
      },
    ],
  },
  {
    id: 'campaign-visuals',
    shortTitle: 'Campaign Visuals',
    title: 'Campaign Visuals, Events & Motion',
    shortSummary:
      'Social media graphics, awareness campaigns, event materials, and digital advertising — designed to carry your message without losing its power.',
    tagline: 'Design that travels.',
    description:
      'High-visibility campaign systems spanning social media toolkits, event stage branding, exhibition signage, digital web experiences, and short-form motion explainers that keep one visual voice across every channel.',
    expandedContext:
      'Important convenings and public campaigns break down when every banner, social card, and video feels made by a different contractor. We build complete visual toolkits your communications team can deploy at speed before, during, and after launch day.',
    whatsIncluded: [
      'Full convening & summit visual identities',
      'Stage backdrops, pull-up banners & venue signage',
      'Social carousel & broadcast media toolkits',
      'Digital campaign landing UI & mockups',
      'Short-form animated video & motion assets',
    ],
    idealFor: [
      'National & continental policy convenings',
      'Renewable energy & public health campaigns',
      'Month-long awareness drives & launches',
      'Advocacy coalitions across radio, TV & social',
    ],
    outcomes: [
      'Seamless visual consistency from plenary stage to mobile feeds',
      'Fast campaign rollouts using ready-to-adapt templates',
      'Higher audience recall through cohesive motion and print graphics',
    ],
    deliverableTags: [
      'Event & Summit Branding',
      'Venue Banners & Signage',
      'Social Campaign Toolkits',
      'Short-Form Motion Explainers',
    ],
    caseStudySlug: 'nigerian-wind-energy-council-digital-experience-and-campaign',
    caseStudyLabel: 'NWEC 30 Days of Wind Campaign',
    showcaseImages: [
      {
        src: '/assets/aistudio/NWEC_5f965dfa.png',
        alt: 'Nigerian Wind Energy Council desktop and mobile campaign experience with capacity metrics',
        caption: 'Digital flagship and multi-channel campaign kit for Nigerian Wind Energy Council.',
      },
      {
        src: '/assets/aistudio/african_dialogue_053e6ebf.jpg',
        alt: 'Live speaker at podium in front of Africa Agriculture Dialogue 2025 stage backdrop',
        caption: 'Physical event identity carried seamlessly across plenary stage and venue signage.',
      },
    ],
  },
];

export const HOME_SERVICES: HomeServiceCard[] = [
  {
    number: '01',
    title: 'Impact Reports',
    description:
      'Annual and thematic impact reports designed to inspire donors, stakeholders, and communities — not collect dust on a shelf.',
    serviceId: 'impact-reports',
    imageSrc: STUDIO_MEDIA.collaboration,
    imageAlt: 'Strategists reviewing printed annual impact reports across a studio table',
  },
  {
    number: '02',
    title: 'Policy Decks',
    description:
      'Research briefings and advocacy presentations built for decision-makers who have 10 minutes, not 10 hours.',
    serviceId: 'policy-decks',
    imageSrc: STUDIO_MEDIA.policyDeck,
    imageAlt: 'Policy advisors discussing a presentation deck in a sunlit studio',
  },
  {
    number: '03',
    title: 'Data Visualisation',
    description:
      'Numbers tell stories. We turn your datasets and survey findings into visuals that communicate at a glance — charts, maps, and infographic systems.',
    serviceId: 'data-visualisation',
    imageSrc: STUDIO_MEDIA.dataViz,
    imageAlt: 'Researcher and designer analysing regional data maps and statistical charts',
  },
  {
    number: '04',
    title: 'Pitch Decks',
    description:
      'Funding proposals and donor presentations designed to build a compelling case — and secure the yes.',
    serviceId: 'pitch-decks',
    imageSrc: STUDIO_MEDIA.pitchWorkshop,
    imageAlt: 'Creative team reviewing printed editorial proposals and briefing books together',
  },
  {
    number: '05',
    title: 'Campaign Visuals',
    description:
      'Social media graphics, awareness campaigns, event materials, and digital advertising — designed to carry your message without losing its power.',
    serviceId: 'campaign-visuals',
    imageSrc: STUDIO_MEDIA.campaignShoot,
    imageAlt: 'Strategists reviewing renewable energy campaign posters and report spreads',
  },
];
