import { STUDIO_MEDIA } from '../utils/media';

export interface ServiceItem {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  shortSummary: string;
  tagline: string;
  description: string;
  whatsIncluded: string[];
  idealFor: string[];
  startingRate: string;
}

export interface HomeServiceCard {
  number: string;
  title: string;
  description: string;
  serviceId: string;
  imageSrc: string;
  imageAlt: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'impact-reports',
    number: '01',
    shortTitle: 'Impact Reports',
    title: '01 — Impact Reports & Annual Reports',
    shortSummary:
      'Annual and thematic impact reports designed to inspire donors, stakeholders, and communities — not collect dust on a shelf.',
    tagline: 'Reports that get read, not filed.',
    description:
      'We take your data, findings, stories, and programme outcomes and design them into annual or thematic reports that stakeholders actually engage with. From single-page executive summaries to 30-page flagship publications — every page is built to communicate, not just fill space.',
    whatsIncluded: [
      'Full layout design',
      'Data visualisation',
      'Infographic creation',
      'Cover design',
      'Print-ready PDF',
      'Screen-optimised PDF',
      'Editable source files (InDesign/Figma/PowerPoint)',
    ],
    idealFor: [
      'NGOs',
      'Foundations',
      'UN agencies',
      'Research institutions',
      'Government programmes',
    ],
    startingRate: 'From $2,000',
  },
  {
    id: 'policy-decks',
    number: '02',
    shortTitle: 'Policy Decks',
    title: '02 — Policy Decks & Research Briefs',
    shortSummary:
      'Research briefings and advocacy presentations built for decision-makers who have 10 minutes, not 10 hours.',
    tagline: 'Influence starts with being understood.',
    description:
      "Decision-makers don't have time to read 60-page reports. We distil your policy research into sharp, visually compelling presentations that brief, persuade, and move. Every slide is designed to answer one question: what does this person need to believe by the time they close this deck?",
    whatsIncluded: [
      'Deck narrative structure',
      'Slide design',
      'Data charts and tables',
      'Supporting infographics',
      'PowerPoint, Keynote, and PDF delivery',
      'Speaker notes (on request)',
    ],
    idealFor: [
      'Think tanks',
      'Policy institutes',
      'Advocacy organisations',
      'Government agencies',
      'Multilateral bodies',
    ],
    startingRate: 'From $1,200',
  },
  {
    id: 'data-visualisation',
    number: '03',
    shortTitle: 'Data Visualisation',
    title: '03 — Data Visualisation & Infographics',
    shortSummary:
      'Numbers tell stories. We turn your datasets and survey findings into visuals that communicate at a glance — charts, maps, and infographic systems.',
    tagline: "Numbers that don't need explaining.",
    description:
      'We turn datasets, survey findings, and complex statistics into visuals that communicate at a glance. We design custom chart systems, thematic maps, comparison graphics, dot maps, and bespoke infographic layouts — all built to match your brand and serve your specific data.',
    whatsIncluded: [
      'Custom chart design',
      'Statistical graphics',
      'Nigeria/Africa and global maps',
      'Dot maps',
      'Waffle charts',
      'Timeline visuals',
      'SDG-linked graphics',
      'Multi-page infographic systems',
    ],
    idealFor: [
      'Research organisations',
      'Data and M&E teams',
      'Development sector communicators',
      'Academic institutions',
      'Advocacy campaigns',
    ],
    startingRate: 'From $400',
  },
  {
    id: 'infographics',
    number: '04',
    shortTitle: 'Infographics',
    title: '04 — One-Page & Multi-Page Infographics',
    shortSummary:
      'One-page and multi-page infographics that distil complex findings into something shareable, memorable, and immediately clear.',
    tagline: 'Complex findings distilled to a single glance.',
    description:
      'Designed to stand alone on social feeds, executive tables, or parliamentary desks. We structure dense research evidence into visual narratives that guide the eye through key takeaways, methodology, and calls to action without losing analytical rigour.',
    whatsIncluded: [
      'Information hierarchy mapping',
      'Bespoke iconography and diagrams',
      'Statistical callout modules',
      'Web, print, and social format exports',
      'Editable vector source files',
    ],
    idealFor: [
      'Advocacy campaigns',
      'Research launches',
      'Public awareness initiatives',
      'Donor briefings',
    ],
    startingRate: 'From $400',
  },
  {
    id: 'pitch-decks',
    number: '05',
    shortTitle: 'Pitch Decks',
    title: '05 — Pitch Decks & Funding Proposals',
    shortSummary:
      'Funding proposals and donor presentations designed to build a compelling case — and secure the yes.',
    tagline: 'The deck that gets the yes.',
    description:
      "Whether you're presenting to a donor, a board, a conference audience, or a funding committee — your deck needs to do more than display information. It needs to tell a story that builds trust, communicates value, and earns commitment. We design decks that are both visually compelling and narratively airtight.",
    whatsIncluded: [
      'Narrative structure and flow',
      'Slide design',
      'Supporting data charts',
      'Programme logic and theory of change visuals',
      'Print or screen-ready formats',
      'PowerPoint / PDF delivery',
    ],
    idealFor: [
      'NGOs seeking donor funding',
      'Project leads presenting to leadership',
      'International development organisations',
      'Civil society organisations',
    ],
    startingRate: 'From $1,200',
  },
  {
    id: 'brochures',
    number: '06',
    shortTitle: 'Brochures & Editorial Design',
    title: '05 — Brochures & Editorial Design',
    shortSummary:
      'Programme brochures, theory of change documents, campaign flyers, and organisational profiles built with lasting editorial care.',
    tagline: 'Printed materials people keep.',
    description:
      "Programme brochures, theory of change documents, campaign flyers, event materials, and corporate profiles — designed with the same care and intention as our flagship reports. Whether it's a 2-pager or a 12-page programme brief, every piece is designed to communicate clearly and reflect the quality of your work.",
    whatsIncluded: [
      'A4, A5, and letter format layout',
      'Branded typography and colour systems',
      'Photography integration',
      'Print-ready files',
      'Digital PDF versions',
    ],
    idealFor: [
      'Events and conferences',
      'Stakeholder communications',
      'Training programmes',
      'Awareness campaigns',
      'Organisational profiles',
    ],
    startingRate: 'Custom quote',
  },
  {
    id: 'campaign-visuals',
    number: '07',
    shortTitle: 'Campaign Visuals',
    title: '06 — Campaign Visuals',
    shortSummary:
      'Social media graphics, awareness campaigns, event materials, and digital advertising — designed to carry your message without losing its power.',
    tagline: 'Design that travels.',
    description:
      'Social media graphics, digital advertising, event branding, and campaign collateral — created to carry your message across platforms without losing its clarity or impact. We work from your brand identity or help you develop a campaign-specific visual language from scratch.',
    whatsIncluded: [
      'Social media templates (Instagram, LinkedIn, Twitter/X)',
      'Print flyers and posters',
      'Event banners and signage',
      'Digital display ads',
      'Short-form motion graphics (on request)',
    ],
    idealFor: [
      'Awareness campaigns',
      'Public health communications',
      'Political and advocacy campaigns',
      'Annual events',
      'Product or programme launches',
    ],
    startingRate: 'Retainers from $1,500/mo',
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
