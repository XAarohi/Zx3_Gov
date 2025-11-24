export type OrgSize = 'small' | 'medium' | 'large' | 'enterprise';
export type CurrentProcess = 'none' | 'adhoc' | 'ethics_board' | 'comprehensive';
export type Industry = 'tech_ai' | 'healthcare' | 'finance' | 'government' | 'gaming';

export interface ROIInputs {
  orgSize: OrgSize;
  decisionsPerYear: number;
  currentProcess: CurrentProcess;
  costPerReview: number;
  industry: Industry;
}

export interface CurrentState {
  totalDecisions: number;
  decisionsReviewed: number;
  reviewPercentage: number;
  cost: number;
  coverageGap: number;
  riskExposure: number;
}

export interface WithZx3State {
  automatedScreening: number;
  costPerZx3Review: number;
  humanReviewNeeded: number;
  humanReviewPercentage: number;
  costPerHumanReview: number;
  zx3Cost: number;
  humanCost: number;
  totalCost: number;
  coverage: number;
  riskReduction: number;
}

export interface Savings {
  annualCostSavings: number;
  coverageIncrease: number;
  riskReductionValue: number;
  roi: number;
  paybackMonths: number;
}

export interface JobsCreated {
  reviewers: number;
  trainers: number;
  support: number;
  total: number;
  salaryImpact: number;
}

export interface ROICalculation {
  inputs: ROIInputs;
  currentState: CurrentState;
  withZx3: WithZx3State;
  savings: Savings;
  jobsCreated: JobsCreated;
}

export interface PresetScenario {
  name: string;
  description: string;
  inputs: ROIInputs;
}

export interface TimelineData {
  month: number;
  cumulative: number;
  monthlySavings: number;
}
