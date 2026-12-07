export interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface TurnaroundRow {
  deliverableType: string;
  standardTurnaround: string;
  rushAvailable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    label: 'Discover',
    title: 'Brief & Discovery Call',
    description:
      "We start with a structured 30–60 minute briefing call. We learn your audience, your objectives, your data, your existing brand, and your delivery timeline. We ask the uncomfortable questions early — about scope, decision-makers, and what success actually looks like — so the design doesn't answer the wrong questions later.",
    deliverable: 'Written brief confirmation + agreed project timeline',
  },
  {
    number: '02',
    label: 'Strategy',
    title: 'Content & Narrative Structure',
    description:
      'Before a single visual is created, we organise your content into a narrative structure. What is the first thing the reader should feel? What question does each section answer? What should they remember when they close the document? Structure is strategy. We build it before design begins.',
    deliverable: 'Content outline or low-fidelity wireframe — approved by client before design starts',
  },
  {
    number: '03',
    label: 'Design',
    title: 'Visual Design & Build',
    description:
      'We build the visual language of your document: layout, typography, colour, charts, maps, photography placement, and illustration. We work in Figma, Adobe InDesign, and PowerPoint depending on your delivery format. You review the first full draft at this stage.',
    deliverable: 'First design draft — full document in agreed format',
  },
  {
    number: '04',
    label: 'Refine',
    title: 'Revisions & Polish',
    description:
      'We incorporate your feedback, refine the details, and push the work until it is exactly right. Our standard engagement includes two rounds of revisions. We are thorough at this stage because small details — the spacing of a pull quote, the label on a chart axis, the weight of a subheading — are what separate a good document from a great one.',
    deliverable: 'Revised design — approved by client',
  },
  {
    number: '05',
    label: 'Deliver',
    title: 'Final Files & Handoff',
    description:
      'You receive print-ready PDF, screen-optimised PDF, and editable source files. For multi-page reports, we include a brief handoff call to walk your team through the files, explain how to update data fields, and answer any questions. We stay available for minor fixes for 7 days after delivery.',
    deliverable:
      'Final files: print PDF, screen PDF, editable source files (Figma/InDesign/PowerPoint)',
  },
];

export const TURNAROUND_TIMES: TurnaroundRow[] = [
  {
    deliverableType: 'Impact Reports (20–30 pages)',
    standardTurnaround: '3–4 weeks',
    rushAvailable: 'Yes — discuss at briefing',
  },
  {
    deliverableType: 'Policy Decks (10–20 slides)',
    standardTurnaround: '1–2 weeks',
    rushAvailable: 'Yes — 5–7 business days',
  },
  {
    deliverableType: 'Infographics (1–2 pages)',
    standardTurnaround: '5–7 business days',
    rushAvailable: 'Yes — 48–72 hours',
  },
  {
    deliverableType: 'Brochures (4–8 pages)',
    standardTurnaround: '1–2 weeks',
    rushAvailable: 'Yes — discuss at briefing',
  },
  {
    deliverableType: 'Campaign Visuals (set of 6–10)',
    standardTurnaround: '5–7 business days',
    rushAvailable: 'Yes — discuss at briefing',
  },
];
