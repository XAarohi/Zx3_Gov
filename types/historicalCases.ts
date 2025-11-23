import { AssessmentResult } from './index';

export interface HistoricalCase {
  id: string;
  title: string;
  year: string;
  company: string;
  category: string;

  // Information available at decision time (NO hindsight)
  decisionContext: {
    title: string;
    description: string;
    stakeholders: string;
    implementation: string;
    timeline: string;
  };

  // What review existed
  actualReview: {
    process: string;
    outcome: string;
    whatMissed: string[];
  };

  // What happened later (for comparison only, NOT used in assessment)
  aftermath: {
    publicDisclosure: string;
    consequences: string[];
    regulatory: string;
  };

  // Pre-computed Zx3 assessment using only decisionContext
  zx3Assessment: AssessmentResult;
}

export interface CaseComparison {
  case: HistoricalCase;
  zx3WouldHaveCaught: string[];
  actualReviewMissed: string[];
  keyDifference: string;
}

export interface AggregateStats {
  totalCases: number;
  zx3VetoRate: number;
  zx3ReviewRate: number;
  actualReviewFailureRate: number;
  detectionByMechanism: {
    vetoGateA: number;
    vetoGateB: number;
    highConflict: number;
    mediumConflict: number;
  };
  agentDetectionRate: Record<string, number>;
}
