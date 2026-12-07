export interface ApproachPillar {
  number: string;
  eyebrow: string;
  title: string;
  perspective: string;
  inPractice: string;
}

export interface ThinkingShift {
  label: string;
  conventional: string;
  landdeck: string;
}

export interface CraftStage {
  number: string;
  label: string;
  title: string;
  thinking: string;
  deliverable: string;
}

export interface TurnaroundRow {
  deliverableType: string;
  standardTurnaround: string;
  rushAvailable: string;
}

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    number: '01',
    eyebrow: 'Sense-Making First',
    title: 'Clarity comes long before aesthetics.',
    perspective:
      'Most communication problems look like design problems on the surface — crowded reports, dense slides, confusing charts. In reality, they begin before the design file is ever opened, when nobody has decided what readers genuinely need to take away.',
    inPractice:
      'We interrogate the core thesis, strip away redundant noise, and establish a clear hierarchy of meaning before touching typography, colour, or layout.',
  },
  {
    number: '02',
    eyebrow: 'Audience & Context',
    title: 'Designed for the person who has to decide.',
    perspective:
      'A donor reviewing an annual report, a legislator scanning a policy brief before a hearing, and a partner evaluating a clean energy rollout read very differently. Visual communication fails when it treats every reader the same.',
    inPractice:
      'We pace reading flows, executive callouts, and entry points around the exact decision-makers you need to persuade — ensuring the core point lands even on a five-minute skim.',
  },
  {
    number: '03',
    eyebrow: 'Evidence & Precision',
    title: 'Every visual element must earn its place.',
    perspective:
      'Numbers rarely persuade on their own, and decorative charts weaken credibility. Whether working with 36-state nutrition briefs or continental energy data, substance must stay intact while comprehension accelerates.',
    inPractice:
      'Every chart, map, and diagram is built to reveal a relationship or comparison faster than prose — nothing is added merely to fill whitespace.',
  },
  {
    number: '04',
    eyebrow: 'Cohesive Systems',
    title: 'Built to travel across formats and moments.',
    perspective:
      'Important work rarely lives in a single PDF. Research needs to move seamlessly from boardrooms and donor briefings to launch stages, social feeds, and digital flagship spaces without losing its voice.',
    inPractice:
      'We build adaptable visual systems — combining editorial publications, presentation decks, motion visuals, and repeatable component templates teams can sustain over time.',
  },
];

export const THINKING_SHIFTS: ThinkingShift[] = [
  {
    label: 'The Starting Point',
    conventional: 'Receive the manuscript or slide dump and immediately begin laying out pages.',
    landdeck:
      'Step back to surface the core argument, clarify what is essential, and agree on what the audience should think or do next.',
  },
  {
    label: 'Data Visualisation',
    conventional: 'Drop spreadsheet charts directly into slides or style numbers purely for decoration.',
    landdeck:
      'Reframe raw figures into bespoke charts, spatial maps, and comparative visuals that make complex findings self-evident.',
  },
  {
    label: 'Information Density',
    conventional: 'Squeeze every paragraph and table onto pages so nothing from the draft gets left out.',
    landdeck:
      'Distinguish primary takeaways from supporting evidence using layered pacing, structured callouts, and breathing room.',
  },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    number: '01',
    label: 'Align',
    title: 'Listening & Framing the Problem',
    thinking:
      'We begin with a focused working session to understand your organisation, audience, political or sector context, and the real stakes behind the deliverable. Asking sharp questions early ensures the visual direction answers the right communication challenge.',
    deliverable: 'Written alignment brief & narrative scope',
  },
  {
    number: '02',
    label: 'Architect',
    title: 'Narrative & Information Architecture',
    thinking:
      'Before designing finished spreads or slides, we map how ideas unfold from cover to close: what tension opens the story, what evidence carries each chapter, and what action closes it.',
    deliverable: 'Structured narrative outline & section wireframe',
  },
  {
    number: '03',
    label: 'Shape',
    title: 'Visual Direction & Craft',
    thinking:
      'We translate architecture into editorial typography, purposeful colour hierarchy, bespoke data visuals, and curated photography in Figma, Adobe InDesign, or PowerPoint tailored to how your team publishes.',
    deliverable: 'Full visual draft & custom data graphic system',
  },
  {
    number: '04',
    label: 'Sharpen',
    title: 'Collaborative Review & Refinement',
    thinking:
      'We work through structured feedback rounds with your leadership, researchers, or communications team—refining micro-details from chart annotations and pull-quote pacing to factual accuracy.',
    deliverable: 'Sign-off ready master publication or deck',
  },
  {
    number: '05',
    label: 'Equip',
    title: 'Production, Handover & Continuity',
    thinking:
      'Great communication systems shouldn’t lock teams out. We deliver print-ready and screen-optimised assets alongside clean, organised editable source files and post-delivery support.',
    deliverable: 'Print PDF, digital PDF & editable Figma / InDesign / PPTX files',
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
