import { PresetScenario } from '@/types/roi';

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    name: 'Small AI Startup',
    description: 'Early-stage AI company with rapid iteration and limited ethics infrastructure',
    inputs: {
      orgSize: 'small',
      decisionsPerYear: 150,
      currentProcess: 'adhoc',
      costPerReview: 500,
      industry: 'tech_ai',
    },
  },
  {
    name: 'Mid-size Healthcare System',
    description: 'Regional healthcare provider implementing AI for patient care and research',
    inputs: {
      orgSize: 'medium',
      decisionsPerYear: 800,
      currentProcess: 'ethics_board',
      costPerReview: 2000,
      industry: 'healthcare',
    },
  },
  {
    name: 'Large Tech Company',
    description: 'Major technology company with thousands of AI/ML model deployments annually',
    inputs: {
      orgSize: 'large',
      decisionsPerYear: 5000,
      currentProcess: 'comprehensive',
      costPerReview: 1000,
      industry: 'tech_ai',
    },
  },
];

export const ORG_SIZE_DEFAULTS = {
  small: 150,
  medium: 800,
  large: 5000,
  enterprise: 10000,
};

export const INDUSTRY_LABELS = {
  tech_ai: 'Tech/AI Company',
  healthcare: 'Healthcare/Research',
  finance: 'Finance/Insurance',
  government: 'Government/Policy',
  gaming: 'Gaming/Entertainment',
};

export const CURRENT_PROCESS_LABELS = {
  none: 'None (0% reviewed)',
  adhoc: 'Ad-hoc (5-10% reviewed)',
  ethics_board: 'Ethics Board (10-20% reviewed)',
  comprehensive: 'Comprehensive (50%+ reviewed)',
};

export const ORG_SIZE_LABELS = {
  small: 'Small (1-100 employees)',
  medium: 'Medium (100-1,000)',
  large: 'Large (1,000-10,000)',
  enterprise: 'Enterprise (10,000+)',
};
