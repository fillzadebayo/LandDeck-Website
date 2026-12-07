export type WorkCategory =
  | 'All'
  | 'Impact & Publications'
  | 'Data Visualisation'
  | 'Policy & Advocacy'
  | 'Identity & Events'
  | 'Digital & Campaigns';

export interface IndustryItem {
  number: string;
  title: string;
  description: string;
  organisations: string[];
  filterTags: string[];
  workCategory: Exclude<WorkCategory, 'All'>;
}

export const INDUSTRY_FILTER_LABELS: string[] = [
  'All',
  'International Development',
  'Energy and Utilities',
  'Healthcare & Mental Health',
  'Environmental & Climate',
  'Policy & Governance',
  'Legislative Advocacy',
  'Agriculture',
  'Non-profit & NGOs',
  'UN & Multilateral',
  'Education',
  'Philanthropy & Foundations',
  'Innovation & Tech',
  'Finance & Transparency',
  'Government & Public Sector',
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    number: '01',
    title: 'International Development & UN Agencies',
    description:
      'Flagship programme reports, child welfare research, migration briefs, and donor-ready publications built to multilateral standards.',
    organisations: ['UNICEF', 'IOM — UN Migration', 'OxFam', 'CRS', 'Union for the Mediterranean'],
    filterTags: ['International Development', 'UN & Multilateral', 'Non-profit & NGOs', 'Education'],
    workCategory: 'Impact & Publications',
  },
  {
    number: '02',
    title: 'Energy, Climate & Sustainability',
    description:
      'Market intelligence reports, energy transition policy decks, solar identity systems, and wind energy campaigns across Africa.',
    organisations: ['African Energy Commission', 'Over Easy Solar', 'Nigerian Wind Energy Council', 'All On'],
    filterTags: ['Energy and Utilities', 'Environmental & Climate', 'Innovation & Tech'],
    workCategory: 'Digital & Campaigns',
  },
  {
    number: '03',
    title: 'Public Health & Mental Health NGOs',
    description:
      'Human-centred impact storytelling, multi-channel campaign systems, and nationwide public health outreach.',
    organisations: ['She Writes Woman', 'NPHCDA', 'SafeSpaces Initiatives'],
    filterTags: ['Healthcare & Mental Health', 'Non-profit & NGOs', 'Government & Public Sector'],
    workCategory: 'Impact & Publications',
  },
  {
    number: '04',
    title: 'Policy, Governance & Legislative Advocacy',
    description:
      'State-level policy briefs, legislative data storytelling, and accessible public-interest publications.',
    organisations: ['ISUNA', 'PLAC', 'NEITI', 'Nextier Advisory'],
    filterTags: [
      'Policy & Governance',
      'Legislative Advocacy',
      'Finance & Transparency',
      'Government & Public Sector',
    ],
    workCategory: 'Policy & Advocacy',
  },
  {
    number: '05',
    title: 'Agriculture, Innovation & Convenings',
    description:
      'Continental dialogue event identities, technical innovation ecosystems, and philanthropic strategy publications.',
    organisations: ['African Agriculture Dialogue', 'AfriLabs', 'Fund for Greater Hartford'],
    filterTags: ['Agriculture', 'Innovation & Tech', 'Philanthropy & Foundations', 'Education'],
    workCategory: 'Identity & Events',
  },
];
