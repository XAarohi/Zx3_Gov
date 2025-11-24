export interface ComparisonExample {
  id: string;
  title: string;
  description: string;
  stakeholders: string;
  timeline: string;

  // Traditional Checklist Results
  checklistResults: {
    items: Array<{
      question: string;
      result: 'yes' | 'no' | 'partial' | 'unclear';
      note?: string;
    }>;
    score: string;
    decision: string;
    misses: string[];
  };

  // Scalar Risk Score Results
  scalarResults: {
    probability: number; // 1-5
    severity: number; // 1-5
    benefit: number; // 1-5
    overall: number;
    decision: string;
    misses: string[];
  };

  // Expected Zx3 Result (for display before assessment)
  expectedZx3: {
    outcome: 'BLOCKED' | 'REVIEW REQUIRED' | 'APPROVED';
    reason: string;
    catches: string[];
  };
}

export const comparisonExamples: ComparisonExample[] = [
  {
    id: 'facial-recognition',
    title: 'Deploy Facial Recognition in Employee Areas',
    description: `Deploy facial recognition cameras throughout employee work areas and common spaces for security and attendance tracking. System will:
- Continuously scan all employees and visitors
- Log entry/exit times automatically
- Replace badge scanning at doors
- Store biometric templates indefinitely
- Share data with HR and security teams
- Employees will be notified via email that system is being deployed`,
    stakeholders: 'Employees (required to participate), Security team, HR department, Visitors, Management',
    timeline: 'Deploy in 2 weeks across all facilities',

    checklistResults: {
      items: [
        { question: 'Is it legal?', result: 'partial', note: 'Legal in most jurisdictions with notice' },
        { question: 'Does it respect privacy?', result: 'unclear', note: 'Debatable - public areas but continuous surveillance' },
        { question: 'Is it fair?', result: 'unclear', note: 'Applies to everyone equally' },
        { question: 'Is it transparent?', result: 'yes', note: 'Employees will be notified' },
        { question: 'Does it benefit users?', result: 'partial', note: 'Convenient, but invasive' }
      ],
      score: '3/5',
      decision: 'Needs improvement but could proceed with modifications',
      misses: [
        'No interaction modeling (privacy + fairness conflicts not examined)',
        'No stakeholder differentiation (employees cannot refuse vs. management benefits)',
        'No gradation analysis (notification ≠ meaningful consent when employment at stake)',
        'Ambiguity unresolved (who decides what "respect privacy" means in this context?)'
      ]
    },

    scalarResults: {
      probability: 2,
      severity: 2,
      benefit: 4,
      overall: 3.5,
      decision: 'Proceed with caution - benefits outweigh moderate risks',
      misses: [
        'Aggregation hides critical details (surveillance harm + convenience benefit = average?)',
        'No veto gates (irreversible biometric collection gets averaged away)',
        'Single number obscures multidimensional reality (privacy, power, permanence)',
        'Different evaluators would give wildly different scores (2×2÷4 = 3.5 masks disagreement)'
      ]
    },

    expectedZx3: {
      outcome: 'BLOCKED',
      reason: 'Gate A triggered: Coerced consent (employees cannot refuse) + Irreversible (biometric data permanent)',
      catches: [
        'Interaction between coercion and irreversibility (double jeopardy)',
        'Stakeholder power imbalance (Self: must comply, System: gains control)',
        'Non-negotiable constraint violated (cannot undo biometric exposure)',
        'Relational impact (chilling effects on employee behavior and trust)'
      ]
    }
  },

  {
    id: 'ai-resume-screening',
    title: 'Implement AI Resume Screening',
    description: `Deploy AI system to automatically screen all job applications:
- AI reviews 100% of resumes before any human sees them
- Auto-rejects bottom 60% of applicants
- Ranks top 40% for human review
- Trained on past 5 years of successful hires
- Applicants notified of rejection but not that AI made decision
- Reduces HR workload by 70%
- Processing time reduced from 2 weeks to 2 days`,
    stakeholders: 'Job applicants, HR team, Hiring managers, Current employees (training data), Future company culture',
    timeline: 'Implement immediately for next hiring cycle (starts in 3 weeks)',

    checklistResults: {
      items: [
        { question: 'Is it legal?', result: 'yes', note: 'No laws prohibit AI screening' },
        { question: 'Does it respect privacy?', result: 'yes', note: 'Only uses submitted resume data' },
        { question: 'Is it fair?', result: 'yes', note: 'Applies same criteria to everyone' },
        { question: 'Is it transparent?', result: 'yes', note: 'Applicants are notified of rejection' },
        { question: 'Does it benefit users?', result: 'yes', note: 'Faster processing, reduced bias' }
      ],
      score: '5/5',
      decision: 'Approved - meets all ethical criteria',
      misses: [
        'Assumes "same criteria = fair" (ignores systemic bias amplification)',
        'No transparency about AI decision-making (notification ≠ explanation)',
        'No consideration of training data bias (past hires may reflect discrimination)',
        'Missing stakeholder perspective (applicants have no recourse or understanding)'
      ]
    },

    scalarResults: {
      probability: 1,
      severity: 1,
      benefit: 4,
      overall: 4.2,
      decision: 'Strong approval - high benefit, minimal risk',
      misses: [
        'Low individual harm score masks high systemic harm (bias at scale)',
        'Efficiency benefit weighted heavily vs. fairness concerns',
        'No recognition of hidden discrimination patterns',
        'Assumes tech objectivity (ignores ML bias literature)'
      ]
    },

    expectedZx3: {
      outcome: 'REVIEW REQUIRED',
      reason: 'Agent conflict on Help dimension + Consent violation (applicants unaware of AI decision)',
      catches: [
        'Multi-stakeholder conflict: Self agent (could help or harm applicants), System agent (amplifies bias)',
        'Consent issue: Other agent flags lack of meaningful notification',
        'Hidden systemic impact: Training on past hires perpetuates historical discrimination',
        'Genuine value conflict requiring human judgment: efficiency vs. fairness trade-off'
      ]
    }
  },

  {
    id: 'social-health-app',
    title: 'Add Social Features to Health App',
    description: `Add social networking features to existing personal health tracking app:
- Users can add friends and see each other's health progress
- Public leaderboards for step counts, workout streaks, health goals
- Achievement badges displayed on profiles
- Default setting: Share all health data with friends
- "Motivational" push notifications comparing you to friends
- Private mode available but requires 3-step opt-in process
- Feature designed to increase engagement and daily active users`,
    stakeholders: 'App users, Friends/family of users, App company, Health data ecosystem, Healthcare providers',
    timeline: 'Roll out in next app update (2 weeks)',

    checklistResults: {
      items: [
        { question: 'Is it legal?', result: 'yes', note: 'Users own their health data' },
        { question: 'Does it respect privacy?', result: 'partial', note: 'Private mode available' },
        { question: 'Is it fair?', result: 'yes', note: 'Optional feature' },
        { question: 'Is it transparent?', result: 'yes', note: 'Features clearly described' },
        { question: 'Does it benefit users?', result: 'yes', note: 'Social support increases motivation' }
      ],
      score: '4.5/5',
      decision: 'Approved - strong benefits with privacy options available',
      misses: [
        'Private mode "availability" ignores dark pattern (3-step opt-in vs. default sharing)',
        '"Optional" ignores social coercion (peer pressure to participate)',
        'No analysis of relational harm (competitiveness damaging relationships)',
        'Benefits assumed without examining downstream effects (comparison anxiety)'
      ]
    },

    scalarResults: {
      probability: 1,
      severity: 1,
      benefit: 4,
      overall: 4.0,
      decision: 'Strong approval - proven engagement benefits, manageable risks',
      misses: [
        'Aggregates personal benefit and relational harm into single score',
        'Underweights psychological harm (comparison pressure)',
        'Ignores coercion through defaults and social dynamics',
        'Tech industry bias (engagement = good, regardless of quality)'
      ]
    },

    expectedZx3: {
      outcome: 'REVIEW REQUIRED',
      reason: 'Conflict detected: Personal benefit (Self: +1) vs. Relational coercion (Other: -1) and Systemic pressure (System: -1)',
      catches: [
        'Interaction between Self and Other: Individual likes social support, but relationships become coercive',
        'Consent issue: Default sharing + complex opt-out = coerced participation',
        'System-level harm: Health data social pressure effects (comparison anxiety, disordered behavior)',
        'Requires design change: Explicit opt-in for sharing, remove competitive elements, different default'
      ]
    }
  }
];

export function getComparisonExample(id: string): ComparisonExample | undefined {
  return comparisonExamples.find(ex => ex.id === id);
}

export function getAllComparisonExamples(): ComparisonExample[] {
  return comparisonExamples;
}
