export interface PartnerOrganisation {
  name: string;
  sector: string;
  logoSrc?: string;
}

export interface StudioValue {
  number: string;
  title: string;
  description: string;
}

export const PARTNER_ORGANISATIONS: PartnerOrganisation[] = [
  { name: 'She Writes Woman', sector: 'Health & Social Impact' },
  { name: 'Over Easy Solar', sector: 'Clean Energy & Sustainability' },
  { name: 'African Energy Commission', sector: 'Energy Policy & Research' },
  { name: 'PLAC', sector: 'Policy & Legislative Advocacy' },
  { name: 'African Agriculture Dialogue', sector: 'Agriculture & Convenings' },
  { name: 'ISUNA', sector: 'Policy Research & Data' },
  {
    name: 'Nigerian Wind Energy Council',
    sector: 'Energy & Sustainability',
    logoSrc: '/assets/aistudio/Asset_14_026332e5.webp',
  },
  { name: 'UNICEF', sector: 'UN & International Development' },
  { name: 'IOM — UN Migration', sector: 'UN & International Development' },
  { name: 'OxFam', sector: 'UN & International Development' },
  { name: 'CRS (Catholic Relief Services)', sector: 'UN & International Development' },
  { name: 'All On (Shell Foundation)', sector: 'Energy & Sustainability' },
  { name: 'NPHCDA', sector: 'Health & Social Impact' },
  { name: 'NEITI', sector: 'Policy & Governance' },
  { name: 'Fund for Greater Hartford (USA)', sector: 'Philanthropy & Education' },
  { name: 'AfriLabs', sector: 'Innovation & Foundations', logoSrc: '/assets/aistudio/Asset_11_0a7efa73.webp' },
  { name: 'Crossboda', sector: 'Enterprise & Advisory', logoSrc: '/assets/aistudio/Asset_17_df75fb33.webp' },
  { name: 'Aviva', sector: 'Enterprise & Advisory', logoSrc: '/assets/aistudio/Asset_13_18cf3278.webp' },
  { name: 'dowins', sector: 'Enterprise & Advisory', logoSrc: '/assets/aistudio/Layer_2__2__f620e282.webp' },
  { name: 'Creditpoint', sector: 'Enterprise & Advisory', logoSrc: '/assets/aistudio/Asset_10_9ed5e1e2.webp' },
  { name: 'Gravity', sector: 'Enterprise & Advisory', logoSrc: '/assets/aistudio/Asset_16_0a438f1f.webp' },
  {
    name: 'Nadroi Facility Management LTD',
    sector: 'Enterprise & Advisory',
    logoSrc: '/assets/aistudio/Asset_15_602018c3.webp',
  },
];

export const VALUES_DATA: StudioValue[] = [
  {
    number: '01',
    title: 'Clarity over decoration.',
    description:
      "Every design decision is in service of communication. If an element doesn't make the message clearer, faster, or more credible — it doesn't belong.",
  },
  {
    number: '02',
    title: 'Impact-first thinking.',
    description:
      "We don't measure success by how a project looks. We measure it by whether it moved the right people — donors, policymakers, communities, decision-makers.",
  },
  {
    number: '03',
    title: 'Data as narrative.',
    description:
      "Numbers don't speak for themselves. We believe the job of design is to give them a voice — and make sure that voice is heard across a boardroom, a parliament, or a browser.",
  },
];

export const CLARITY_QUESTIONS: string[] = [
  'What are you trying to say?',
  'Who needs to understand it?',
  'What matters most to them?',
  'What should they be able to see, understand, or do after engaging with the information?',
];
