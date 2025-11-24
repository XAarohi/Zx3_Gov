export type FunderType = 'LTFF' | 'SFF' | 'EAIF' | 'Open Phil' | 'Other';
export type FocusArea = 'Validation' | 'Pilot' | 'Scaling' | 'Research';

export interface GrantInput {
  funder: FunderType;
  customFunder?: string; // Used when funder is 'Other'
  amount: number; // in dollars
  timeline: number; // in months
  focus: FocusArea;
  specificAims?: string; // Optional additional context
}

export interface FunderProfile {
  name: string;
  priorities: string[];
  emphasisAreas: string[];
  typicalRange: string;
  formatRequirements: string[];
  toneGuidance: string;
}

export interface BudgetItem {
  category: string;
  description: string;
  amount: number;
  justification: string;
}

export interface Milestone {
  month: number;
  title: string;
  deliverables: string[];
  successCriteria: string[];
}

export interface SuccessMetric {
  category: string;
  metric: string;
  baseline: string;
  target: string;
  measurement: string;
}

export interface Risk {
  category: string;
  description: string;
  likelihood: 'Low' | 'Medium' | 'High';
  impact: 'Low' | 'Medium' | 'High';
  mitigation: string;
}

export interface GrantProposal {
  // Metadata
  funder: FunderType;
  customFunder?: string;
  amount: number;
  timelineMonths: number;
  focus: FocusArea;
  generatedAt: Date;

  // Content sections
  executiveSummary: {
    overview: string;
    problem: string;
    solution: string;
    impact: string;
    funding: string;
  };

  projectNarrative: {
    background: string;
    objectives: string[];
    methodology: string;
    innovation: string;
    scalability: string;
  };

  budget: {
    total: number;
    items: BudgetItem[];
    notes: string;
  };

  timeline: {
    duration: number; // months
    milestones: Milestone[];
  };

  successMetrics: SuccessMetric[];

  risks: Risk[];

  teamAndCapacity: {
    overview: string;
    keyPersonnel: string[];
    trackRecord: string;
  };

  theoryOfChange: {
    inputs: string[];
    activities: string[];
    outputs: string[];
    outcomes: string[];
    impact: string[];
  };
}
