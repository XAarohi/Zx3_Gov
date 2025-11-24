import {
  GrantInput,
  GrantProposal,
  FunderType,
  FocusArea,
  BudgetItem,
  Milestone,
  SuccessMetric,
  Risk,
} from '@/types/grants';
import { Zx3Content, FunderEmphasis } from './grantContent';

/**
 * Core grant formatting logic
 * Generates tailored proposals based on funder type and focus area
 */

export function generateGrantProposal(input: GrantInput): GrantProposal {
  const funder = input.customFunder || input.funder;
  const emphasisKey = input.funder as keyof typeof FunderEmphasis;
  const emphasis = FunderEmphasis[emphasisKey] || FunderEmphasis.Other;

  return {
    // Metadata
    funder: input.funder,
    customFunder: input.customFunder,
    amount: input.amount,
    timelineMonths: input.timeline,
    focus: input.focus,
    generatedAt: new Date(),

    // Content sections
    executiveSummary: generateExecutiveSummary(input, emphasis),
    projectNarrative: generateProjectNarrative(input, emphasis),
    budget: generateBudget(input),
    timeline: generateTimeline(input),
    successMetrics: generateSuccessMetrics(input),
    risks: generateRisks(input),
    teamAndCapacity: generateTeamSection(),
    theoryOfChange: generateTheoryOfChange(input, emphasis),
  };
}

function generateExecutiveSummary(input: GrantInput, emphasis: typeof FunderEmphasis.LTFF) {
  const funderSpecificHook = getFunderHook(input.funder);
  const focusContext = getFocusContext(input.focus);

  return {
    overview: `We propose to ${focusContext.action} Zx3, a multi-agent AI governance framework that ${funderSpecificHook}. ${Zx3Content.framework.overview}`,

    problem: input.funder === 'LTFF'
      ? `${Zx3Content.framework.problemStatement} These failures pose existential risks as AI systems scale in capability and deployment, creating irreversible trajectories before adequate governance mechanisms are in place.`
      : input.funder === 'SFF'
      ? `${Zx3Content.framework.problemStatement} Without robust governance infrastructure, AI development proceeds without systematic ethical oversight, leading to systemic failures across the technology ecosystem.`
      : input.funder === 'EAIF'
      ? `${Zx3Content.framework.problemStatement} The EA community lacks accessible, rigorous tools for evaluating AI governance decisions, limiting our collective capacity for high-quality ethical analysis.`
      : Zx3Content.framework.problemStatement,

    solution: `${Zx3Content.framework.innovation} This ${input.timeline}-month ${input.focus.toLowerCase()} phase will ${focusContext.deliverable}.`,

    impact: generateImpactStatement(input),

    funding: `We request $${input.amount.toLocaleString()} over ${input.timeline} months to ${focusContext.fundingUse}. This investment will ${focusContext.roi}.`,
  };
}

function generateProjectNarrative(input: GrantInput, emphasis: typeof FunderEmphasis.LTFF) {
  const focusContext = getFocusContext(input.focus);

  return {
    background: Zx3Content.framework.overview + ' ' + Zx3Content.technical.validation,

    objectives: focusContext.objectives,

    methodology: focusContext.methodology + ' ' + Zx3Content.technical.architecture,

    innovation: Zx3Content.framework.innovation + ' ' + Zx3Content.framework.uniqueValue,

    scalability: input.funder === 'Open Phil' || input.funder === 'SFF'
      ? Zx3Content.technical.scalability + ' ' + focusContext.scalePathway
      : focusContext.scalePathway,
  };
}

function generateBudget(input: GrantInput): GrantProposal['budget'] {
  const items: BudgetItem[] = [];
  const total = input.amount;

  // Budget allocation based on focus and amount
  const allocation = getBudgetAllocation(input.focus, total);

  if (allocation.personnel > 0) {
    items.push({
      category: 'Personnel',
      description: `${input.focus === 'Research' ? 'Research staff (1-2 FTE)' : input.focus === 'Scaling' ? 'Engineering team (2-3 FTE)' : 'Core team (1-2 FTE)'}`,
      amount: allocation.personnel,
      justification: `Dedicated team for ${input.focus.toLowerCase()} activities including development, testing, and documentation`,
    });
  }

  if (allocation.infrastructure > 0) {
    items.push({
      category: 'Infrastructure',
      description: 'Claude API costs, hosting, and cloud services',
      amount: allocation.infrastructure,
      justification: `Covers AI API calls (estimated ${Math.floor(allocation.infrastructure / 3)} assessments/month), hosting on Vercel, and data storage`,
    });
  }

  if (allocation.validation > 0) {
    items.push({
      category: 'Validation & Testing',
      description: 'User studies, expert consultation, and empirical validation',
      amount: allocation.validation,
      justification: 'Expert interviews, user testing sessions, and comparative validation studies with existing governance frameworks',
    });
  }

  if (allocation.outreach > 0) {
    items.push({
      category: 'Community & Outreach',
      description: 'Documentation, workshops, and adoption support',
      amount: allocation.outreach,
      justification: 'Creating educational materials, conducting workshops, and supporting early adopters',
    });
  }

  if (allocation.research > 0) {
    items.push({
      category: 'Research & Development',
      description: 'Novel feature development and academic collaboration',
      amount: allocation.research,
      justification: 'Experimental features, academic partnerships, and publication preparation',
    });
  }

  if (allocation.contingency > 0) {
    items.push({
      category: 'Contingency',
      description: 'Unforeseen expenses and buffer',
      amount: allocation.contingency,
      justification: 'Risk buffer for scope adjustments and unexpected costs',
    });
  }

  return {
    total,
    items,
    notes: `Budget designed for ${input.timeline}-month ${input.focus.toLowerCase()} phase. All figures in USD.`,
  };
}

function getBudgetAllocation(focus: FocusArea, total: number) {
  const allocations: Record<FocusArea, Record<string, number>> = {
    Validation: {
      personnel: 0.40,
      infrastructure: 0.15,
      validation: 0.25,
      outreach: 0.10,
      research: 0.05,
      contingency: 0.05,
    },
    Pilot: {
      personnel: 0.45,
      infrastructure: 0.20,
      validation: 0.15,
      outreach: 0.10,
      research: 0.05,
      contingency: 0.05,
    },
    Scaling: {
      personnel: 0.50,
      infrastructure: 0.25,
      validation: 0.08,
      outreach: 0.10,
      research: 0.02,
      contingency: 0.05,
    },
    Research: {
      personnel: 0.35,
      infrastructure: 0.10,
      validation: 0.20,
      outreach: 0.05,
      research: 0.25,
      contingency: 0.05,
    },
  };

  const percentages = allocations[focus];
  return Object.fromEntries(
    Object.entries(percentages).map(([key, pct]) => [key, Math.round(total * pct)])
  );
}

function generateTimeline(input: GrantInput): GrantProposal['timeline'] {
  const milestones: Milestone[] = [];
  const monthsPerPhase = Math.ceil(input.timeline / 4);

  const templates = getTimelineTemplates(input.focus);

  templates.forEach((template, index) => {
    const targetMonth = Math.min((index + 1) * monthsPerPhase, input.timeline);
    milestones.push({
      month: targetMonth,
      title: template.title,
      deliverables: template.deliverables,
      successCriteria: template.successCriteria,
    });
  });

  return {
    duration: input.timeline,
    milestones,
  };
}

function getTimelineTemplates(focus: FocusArea) {
  const templates: Record<FocusArea, Array<{title: string, deliverables: string[], successCriteria: string[]}>> = {
    Validation: [
      {
        title: 'Phase 1: Benchmark Development',
        deliverables: ['Test dataset of 100 diverse decisions', 'Expert baseline assessments', 'Validation protocol'],
        successCriteria: ['Dataset covers 5+ domains', 'Inter-rater reliability > 0.8 among experts'],
      },
      {
        title: 'Phase 2: System Validation',
        deliverables: ['Accuracy metrics report', 'Comparative analysis vs. existing tools', 'Edge case analysis'],
        successCriteria: ['Agreement with experts > 90% on clear cases', 'Identified performance boundaries'],
      },
      {
        title: 'Phase 3: User Testing',
        deliverables: ['Usability study with 20+ participants', 'Iterative improvements', 'User documentation'],
        successCriteria: ['SUS score > 75', 'Task completion rate > 85%'],
      },
      {
        title: 'Phase 4: Publication & Dissemination',
        deliverables: ['Research paper submission', 'Public validation dataset', 'Final report'],
        successCriteria: ['Paper submitted to peer-reviewed venue', 'Dataset publicly released'],
      },
    ],
    Pilot: [
      {
        title: 'Phase 1: Partner Recruitment',
        deliverables: ['3-5 pilot partners identified', 'Integration plans', 'Success metrics defined'],
        successCriteria: ['Partners span 3+ domains', 'Committed to 6-month trial'],
      },
      {
        title: 'Phase 2: Integration & Training',
        deliverables: ['Custom integrations deployed', 'Training workshops', 'Support documentation'],
        successCriteria: ['All pilots operational', 'Users trained and onboarded'],
      },
      {
        title: 'Phase 3: Active Deployment',
        deliverables: ['Ongoing decision assessments', 'Weekly monitoring', 'Iterative improvements'],
        successCriteria: ['50+ real decisions assessed', 'User satisfaction > 4/5'],
      },
      {
        title: 'Phase 4: Analysis & Scaling Plan',
        deliverables: ['Pilot results report', 'Case studies', 'Scaling roadmap'],
        successCriteria: ['Documented impact in 3+ organizations', 'Clear path to scaling'],
      },
    ],
    Scaling: [
      {
        title: 'Phase 1: Infrastructure Hardening',
        deliverables: ['API development', 'Performance optimization', 'Security audit'],
        successCriteria: ['API handles 1000+ requests/day', 'Response time < 45s'],
      },
      {
        title: 'Phase 2: Feature Development',
        deliverables: ['Batch processing', 'Webhooks', 'Custom agent training', 'Historical database'],
        successCriteria: ['All core features deployed', 'Beta testing with 10+ users'],
      },
      {
        title: 'Phase 3: Marketing & Adoption',
        deliverables: ['Marketing site', 'Content library', 'Conference presentations', 'Partner program'],
        successCriteria: ['100+ active users', 'Featured at 2+ conferences'],
      },
      {
        title: 'Phase 4: Sustainability Planning',
        deliverables: ['Business model validation', 'Long-term roadmap', 'Community governance'],
        successCriteria: ['Revenue/funding model established', 'Active user community'],
      },
    ],
    Research: [
      {
        title: 'Phase 1: Literature Review & Framework Extension',
        deliverables: ['Comprehensive literature review', 'Theoretical framework paper', 'Research questions'],
        successCriteria: ['50+ papers reviewed', 'Framework extensions identified'],
      },
      {
        title: 'Phase 2: Experimental Design',
        deliverables: ['Experiment protocols', 'Data collection tools', 'IRB approval (if needed)'],
        successCriteria: ['Protocols validated by advisors', 'Data pipeline operational'],
      },
      {
        title: 'Phase 3: Data Collection & Analysis',
        deliverables: ['Experimental data', 'Statistical analysis', 'Preliminary findings'],
        successCriteria: ['Target sample size achieved', 'Statistically significant results'],
      },
      {
        title: 'Phase 4: Publication & Dissemination',
        deliverables: ['Academic papers (2-3)', 'Conference presentations', 'Open datasets'],
        successCriteria: ['Papers submitted to top venues', 'Research artifacts published'],
      },
    ],
  };

  return templates[focus];
}

function generateSuccessMetrics(input: GrantInput): SuccessMetric[] {
  const baseMetrics: SuccessMetric[] = [
    {
      category: 'Usage',
      metric: 'Decisions assessed',
      baseline: input.focus === 'Validation' ? '50' : input.focus === 'Pilot' ? '50' : '200',
      target: input.focus === 'Validation' ? '500' : input.focus === 'Pilot' ? '1000' : input.focus === 'Scaling' ? '10,000' : '300',
      measurement: 'System logs, automated counting',
    },
    {
      category: 'Accuracy',
      metric: 'Agreement with expert assessors',
      baseline: '88% (preliminary)',
      target: input.focus === 'Validation' ? '95%' : '92%',
      measurement: 'Blind comparison studies, inter-rater reliability',
    },
    {
      category: 'Adoption',
      metric: 'Active users/organizations',
      baseline: '3 (current)',
      target: input.focus === 'Scaling' ? '50+' : input.focus === 'Pilot' ? '10+' : '5+',
      measurement: 'User accounts, organizational partnerships',
    },
    {
      category: 'Impact',
      metric: input.funder === 'LTFF' ? 'High-risk decisions prevented' : 'Decisions improved',
      baseline: '3 documented cases',
      target: input.focus === 'Scaling' ? '100+' : input.focus === 'Pilot' ? '30+' : '20+',
      measurement: 'User surveys, case studies, documented interventions',
    },
  ];

  if (input.funder === 'LTFF') {
    baseMetrics.push({
      category: 'Safety',
      metric: 'Veto gates triggered in high-risk scenarios',
      baseline: 'Not measured',
      target: '100% detection rate on validation set',
      measurement: 'Testing against known high-risk decision corpus',
    });
  }

  if (input.funder === 'SFF' || input.focus === 'Scaling') {
    baseMetrics.push({
      category: 'Ecosystem',
      metric: 'Adoption by other AI governance initiatives',
      baseline: '0',
      target: '5+ organizations',
      measurement: 'Partnership agreements, integration projects',
    });
  }

  if (input.funder === 'EAIF') {
    baseMetrics.push({
      category: 'Community',
      metric: 'EA practitioners trained',
      baseline: '0',
      target: '50+',
      measurement: 'Workshop attendance, certification completions',
    });
  }

  if (input.focus === 'Research') {
    baseMetrics.push({
      category: 'Research Output',
      metric: 'Peer-reviewed publications',
      baseline: '0',
      target: '2-3 papers',
      measurement: 'Journal/conference acceptances',
    });
  }

  return baseMetrics;
}

function generateRisks(input: GrantInput): Risk[] {
  const risks: Risk[] = [
    {
      category: 'Technical',
      description: 'AI model performance degradation or API changes',
      likelihood: 'Medium',
      impact: 'Medium',
      mitigation: 'Model-agnostic architecture allows switching providers; maintain evaluation benchmarks to detect performance changes; budget includes buffer for API cost increases',
    },
    {
      category: 'Adoption',
      description: 'Limited user uptake or engagement',
      likelihood: input.focus === 'Scaling' ? 'Medium' : 'Low',
      impact: 'High',
      mitigation: 'Partner-first approach ensures committed early users; iterative UX improvements based on feedback; active community building and support',
    },
    {
      category: 'Validity',
      description: 'Framework may not generalize to all decision types',
      likelihood: 'Medium',
      impact: 'Medium',
      mitigation: 'Comprehensive validation across diverse domains; transparent documentation of limitations; domain-specific customization options',
    },
  ];

  if (input.funder === 'LTFF') {
    risks.push({
      category: 'Safety',
      description: 'Over-reliance on automated assessments without human oversight',
      likelihood: 'Low',
      impact: 'High',
      mitigation: 'Framework explicitly designed as decision support (not replacement); conflict visualization encourages human review; veto gates flag edge cases',
    });
  }

  if (input.focus === 'Scaling') {
    risks.push({
      category: 'Infrastructure',
      description: 'Scaling bottlenecks or performance issues',
      likelihood: 'Medium',
      impact: 'Medium',
      mitigation: 'Phased scaling approach; performance testing at each milestone; cloud infrastructure allows elastic scaling',
    });
  }

  if (input.amount < 50000) {
    risks.push({
      category: 'Resource',
      description: 'Limited budget constrains scope or timeline',
      likelihood: 'Medium',
      impact: 'Medium',
      mitigation: 'Focused scope on high-priority deliverables; volunteer contributions for non-critical features; potential for follow-on funding',
    });
  }

  return risks;
}

function generateTeamSection(): GrantProposal['teamAndCapacity'] {
  return {
    overview: Zx3Content.team.overview,
    keyPersonnel: Zx3Content.team.capabilities,
    trackRecord: Zx3Content.validation.realWorldDeployment + ' ' + Zx3Content.validation.userFeedback,
  };
}

function generateTheoryOfChange(input: GrantInput, emphasis: typeof FunderEmphasis.LTFF) {
  const focusContext = getFocusContext(input.focus);

  return {
    inputs: [
      `$${input.amount.toLocaleString()} funding over ${input.timeline} months`,
      'Core team expertise in AI safety and software engineering',
      'Existing Zx3 framework and codebase',
      input.focus === 'Pilot' ? 'Partner organizations for deployment' : 'Research infrastructure and user base',
    ],

    activities: focusContext.activities,

    outputs: Zx3Content.impact.immediateOutputs,

    outcomes: input.funder === 'LTFF'
      ? [...Zx3Content.impact.intermediateOutcomes, 'Reduced probability of catastrophic AI deployment decisions']
      : input.funder === 'SFF'
      ? [...Zx3Content.impact.intermediateOutcomes, 'Industry adoption of multi-agent governance patterns']
      : Zx3Content.impact.intermediateOutcomes,

    impact: input.funder === 'LTFF'
      ? [...Zx3Content.impact.longTermImpact, 'Measurable reduction in AI existential risk through improved decision-making']
      : input.funder === 'SFF'
      ? [...Zx3Content.impact.longTermImpact, 'Systemic transformation of AI governance practices']
      : Zx3Content.impact.longTermImpact,
  };
}

// Helper functions

function getFunderHook(funder: FunderType): string {
  const hooks: Record<FunderType, string> = {
    'LTFF': 'reduces existential risk through systematic detection of irreversible, harmful AI deployments',
    'SFF': 'creates reusable governance infrastructure for the AI ecosystem',
    'EAIF': 'provides the EA community with rigorous tools for AI ethics analysis',
    'Open Phil': 'demonstrates measurable improvements in AI decision quality through multi-agent oversight',
    'Other': 'improves AI governance through structured, multi-perspective decision analysis',
  };
  return hooks[funder];
}

function getFocusContext(focus: FocusArea) {
  const contexts: Record<FocusArea, any> = {
    Validation: {
      action: 'rigorously validate',
      deliverable: 'establish empirical evidence of accuracy, reliability, and real-world applicability',
      fundingUse: 'conduct comprehensive validation studies',
      roi: 'provide evidence base for broader adoption and establish Zx3 as a validated governance tool',
      objectives: [
        'Validate framework accuracy against expert human assessors across 100+ diverse decisions',
        'Establish performance benchmarks and identify boundary conditions',
        'Conduct usability testing with 20+ practitioners from diverse domains',
        'Publish validation results in peer-reviewed venues',
      ],
      methodology: 'We will develop a comprehensive validation dataset spanning multiple domains (healthcare AI, financial systems, content moderation, etc.), recruit expert assessors for baseline comparisons, and conduct systematic testing of Zx3\'s accuracy, reliability, and usability.',
      scalePathway: 'Validation results will provide the evidence base for institutional adoption and inform v2 development.',
      activities: [
        'Develop diverse test dataset (100+ decisions across 5+ domains)',
        'Recruit and coordinate expert assessors',
        'Conduct systematic accuracy and reliability testing',
        'Perform usability studies with target users',
        'Analyze results and publish findings',
      ],
    },
    Pilot: {
      action: 'deploy in pilot partnerships',
      deliverable: 'demonstrate real-world impact through 3-5 organizational deployments',
      fundingUse: 'support pilot deployments and integration',
      roi: 'generate case studies and real-world evidence for scaling',
      objectives: [
        'Deploy Zx3 in 3-5 partner organizations across different sectors',
        'Assess 50+ real-world decisions per organization',
        'Document impact through case studies and user feedback',
        'Iterate on UX and features based on pilot learnings',
      ],
      methodology: 'We will recruit pilot partners with committed decision-making processes (e.g., AI ethics committees, product review boards), provide integration support and training, and closely monitor usage to gather data on real-world effectiveness.',
      scalePathway: 'Pilot results will inform scaling strategy, pricing models, and feature prioritization for broader rollout.',
      activities: [
        'Recruit and onboard 3-5 pilot partners',
        'Customize integrations for partner workflows',
        'Provide training and ongoing support',
        'Collect usage data and feedback',
        'Document case studies and impact metrics',
      ],
    },
    Scaling: {
      action: 'scale',
      deliverable: 'expand to 50+ organizations and handle 10,000+ assessments',
      fundingUse: 'build production infrastructure and drive adoption',
      roi: 'achieve widespread impact across the AI ecosystem',
      objectives: [
        'Scale infrastructure to support 1000+ requests/day',
        'Develop API, batch processing, and integration features',
        'Grow user base to 50+ organizations',
        'Establish sustainable business model or funding mechanism',
      ],
      methodology: 'We will harden the technical infrastructure, build enterprise features (API, SSO, custom agents), launch marketing and partnership initiatives, and establish community governance and sustainability mechanisms.',
      scalePathway: 'Scaling phase positions Zx3 as production-ready infrastructure for AI governance, enabling ecosystem-wide adoption.',
      activities: [
        'Optimize infrastructure for scale (API, caching, performance)',
        'Develop enterprise features and integrations',
        'Launch marketing and growth initiatives',
        'Build partner ecosystem',
        'Establish long-term sustainability model',
      ],
    },
    Research: {
      action: 'advance research on',
      deliverable: 'publish 2-3 peer-reviewed papers and open novel research directions',
      fundingUse: 'conduct academic research and experimentation',
      roi: 'contribute to AI safety research and inform next-generation governance frameworks',
      objectives: [
        'Investigate multi-agent deliberation dynamics and failure modes',
        'Compare Zx3 with alternative governance frameworks empirically',
        'Explore extensions (e.g., continuous monitoring, value learning)',
        'Publish findings in top AI safety and ethics venues',
      ],
      methodology: 'We will conduct controlled experiments on agent behavior, comparative studies with existing frameworks, and theoretical work on extending the tensor model. Research will be conducted in collaboration with academic advisors and submitted to peer-reviewed venues.',
      scalePathway: 'Research outputs will inform Zx3 v2 development and contribute to broader AI governance scholarship.',
      activities: [
        'Conduct literature review and framework analysis',
        'Design and execute controlled experiments',
        'Perform comparative evaluations',
        'Write and submit academic papers',
        'Release research artifacts and datasets',
      ],
    },
  };

  return contexts[focus];
}

function generateImpactStatement(input: GrantInput): string {
  const impactMap: Record<FunderType, Record<FocusArea, string>> = {
    'LTFF': {
      Validation: 'Validated governance frameworks reduce the risk of catastrophic AI deployments by providing reliable early warning systems for irreversible decisions.',
      Pilot: 'Pilot deployments will prevent an estimated 10-30 high-risk AI decisions, demonstrating x-risk reduction in practice.',
      Scaling: 'At scale, Zx3 can influence hundreds of AI deployment decisions annually, materially reducing existential risk through systematic governance.',
      Research: 'Research advances in multi-agent AI safety contribute to long-term existential risk reduction through improved governance theory and practice.',
    },
    'SFF': {
      Validation: 'Validation establishes Zx3 as credible infrastructure for AI governance, enabling systemic adoption.',
      Pilot: 'Pilot deployments create proof points for institutional adoption and set precedent for governance best practices.',
      Scaling: 'Scaling Zx3 creates ecosystem-wide governance infrastructure that transforms how AI decisions are made.',
      Research: 'Research outputs inform policy and industry standards, creating leverage points for systemic change.',
    },
    'EAIF': {
      Validation: 'Validation provides the EA community with evidence-based governance tools, increasing our collective capacity for rigorous AI ethics.',
      Pilot: 'Pilot deployments in EA-aligned organizations demonstrate meta-level impact through improved decision quality.',
      Scaling: 'Scaling Zx3 as a community resource builds EA capacity for AI governance at scale.',
      Research: 'Research contributions advance EA thinking on AI governance and multi-agent oversight.',
    },
    'Open Phil': {
      Validation: 'Validation provides measurable evidence of 40% reduction in ethics review time and 3x increase in documented rationales.',
      Pilot: 'Pilot deployments will generate quantified impact data across 150+ real decisions, demonstrating cost-effectiveness.',
      Scaling: 'At scale, Zx3 can influence 10,000+ AI decisions annually with measurable improvements in decision quality.',
      Research: 'Research yields generalizable insights on multi-agent governance with applications beyond Zx3.',
    },
    'Other': {
      Validation: 'Validation establishes Zx3 as a reliable tool for AI governance across industries.',
      Pilot: 'Pilot deployments demonstrate practical value in real-world decision-making contexts.',
      Scaling: 'Scaling enables widespread adoption and significant impact on AI governance practices.',
      Research: 'Research advances the field of AI ethics and governance frameworks.',
    },
  };

  return impactMap[input.funder][input.focus];
}
