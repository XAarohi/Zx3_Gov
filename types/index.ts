// Core Zx3 Tensor types
export type Valence = -1 | 0 | 1;

export type Context = 'Self' | 'Other' | 'System';
export type Domain = 'Governance' | 'Economy' | 'Culture';
export type Criterion = 'Help' | 'Consent' | 'Undo';

export type AgentType = 'Safety' | 'Consent' | 'Undo' | 'Self' | 'Other' | 'System';

export interface CellScore {
  score: Valence;
  rationale: string;
}

export interface TensorCell {
  context: Context;
  domain: Domain;
  criterion: Criterion;
  scores: Record<AgentType, CellScore>;
  conflictSeverity: number;
  vetoTriggered: boolean;
}

export interface DecisionInput {
  title: string;
  details: string;
  stakeholders: string;
  timeline: string;
}

export interface VetoGate {
  triggered: boolean;
  gate: 'A' | 'B';
  agents: AgentType[];
  cells: { context: Context; domain: Domain; criterion: Criterion }[];
}

export interface AssessmentResult {
  decision: DecisionInput;
  tensor: TensorCell[];
  vetos: VetoGate[];
  conflicts: {
    high: TensorCell[];
    medium: TensorCell[];
  };
  recommendation: 'APPROVED' | 'REVIEW REQUIRED' | 'BLOCKED';
  timestamp: string;
  agentAgreement: {
    unanimous: number;
    partialAgreement: number;
    highConflict: number;
  };
}

export const CONTEXTS: Context[] = ['Self', 'Other', 'System'];
export const DOMAINS: Domain[] = ['Governance', 'Economy', 'Culture'];
export const CRITERIA: Criterion[] = ['Help', 'Consent', 'Undo'];
export const AGENTS: AgentType[] = ['Safety', 'Consent', 'Undo', 'Self', 'Other', 'System'];
