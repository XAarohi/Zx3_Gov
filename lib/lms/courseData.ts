import { Module, CaseStudy, QuizQuestion } from '@/types/lms';

export const modules: Module[] = [
  {
    id: 'module-1',
    title: 'Introduction to Multi-Criteria Decision Analysis',
    description: 'Learn the foundations of structured decision-making and why traditional approaches fail',
    order: 1,
    estimatedMinutes: 45,
    lessons: [
      {
        id: 'lesson-1-1',
        moduleId: 'module-1',
        title: 'Why Traditional Decision-Making Fails',
        order: 1,
        estimatedMinutes: 15,
        content: {
          sections: [
            {
              type: 'text',
              content: 'Traditional decision-making often relies on single-dimensional analysis: cost-benefit analysis, ROI calculations, or simple pros/cons lists. While these tools are useful, they systematically miss critical factors that lead to catastrophic failures.'
            },
            {
              type: 'callout',
              calloutType: 'warning',
              title: 'Real-World Failure Pattern',
              content: 'The 2008 financial crisis wasn\'t caused by lack of data or computational power. It resulted from analyzing risk in isolation without considering systemic interdependencies, consent mechanisms, or reversibility constraints.'
            },
            {
              type: 'list',
              title: 'Five Common Failure Modes',
              content: [
                'Optimization Blindness: Maximizing one metric while ignoring second-order effects',
                'Context Collapse: Treating individual, interpersonal, and systemic impacts as equivalent',
                'Domain Siloing: Analyzing governance without considering economic or cultural implications',
                'Consent Washing: Assuming agreement from lack of objection',
                'Irreversibility Neglect: Failing to account for lock-in effects and path dependencies'
              ]
            },
            {
              type: 'example',
              title: 'Case: The Resume Screening Algorithm',
              content: 'A major tech company deployed an AI resume screening tool that optimized for "candidates similar to our current top performers." The system:',
              visual: {
                type: 'table',
                data: [
                  ['Dimension', 'What They Measured', 'What They Missed'],
                  ['Individual (Self)', 'Time saved per recruiter', 'Career impacts on rejected candidates'],
                  ['Interpersonal (Other)', 'Hiring manager satisfaction', 'Discrimination against protected groups'],
                  ['System', 'Cost per hire', 'Legal liability and reputation damage']
                ],
                caption: 'Single-dimensional optimization led to systematic discrimination'
              }
            },
            {
              type: 'text',
              content: 'The tool was optimized for efficiency but failed on consent (candidates had no meaningful opt-out), reversibility (algorithmic rejections created permanent career impacts), and help (it harmed specific demographic groups).'
            },
            {
              type: 'exercise',
              exercise: {
                question: 'Why did the resume screening algorithm fail despite being "optimized"?',
                type: 'multiple-choice',
                options: [
                  'The AI wasn\'t sophisticated enough',
                  'They optimized efficiency without evaluating consent, reversibility, and harm',
                  'The training data was too small',
                  'Human recruiters were better at the task'
                ],
                correctAnswer: 1,
                explanation: 'The failure wasn\'t technical—it was structural. They optimized a single dimension (efficiency) without systematic evaluation across contexts (Self/Other/System), domains (Governance/Economy/Culture), and criteria (Help/Consent/Undo). This is exactly what the Zx3 framework prevents.'
              }
            }
          ]
        },
        quiz: {
          passingScore: 70,
          questions: [
            {
              id: 'q1-1-1',
              question: 'What is "optimization blindness"?',
              options: [
                'When AI systems can\'t see certain patterns in data',
                'Maximizing one metric while ignoring second-order effects',
                'When decision-makers don\'t use enough data',
                'Focusing too much on long-term consequences'
              ],
              correctAnswer: 1,
              explanation: 'Optimization blindness occurs when we maximize a single metric without considering broader impacts and unintended consequences.',
              points: 1
            },
            {
              id: 'q1-1-2',
              question: 'According to the lesson, what caused the 2008 financial crisis?',
              options: [
                'Lack of available data',
                'Insufficient computing power',
                'Analyzing risk in isolation without systemic considerations',
                'Too much government regulation'
              ],
              correctAnswer: 2,
              explanation: 'The crisis resulted from analyzing risk without considering systemic interdependencies, consent mechanisms, or reversibility—exactly the multi-dimensional analysis Zx3 provides.',
              points: 1
            },
            {
              id: 'q1-1-3',
              question: 'Which three contexts must be considered in decision analysis?',
              options: [
                'Past, Present, Future',
                'Self, Other, System',
                'Input, Process, Output',
                'Vision, Mission, Values'
              ],
              correctAnswer: 1,
              explanation: 'The Zx3 framework evaluates decisions across Self (individual), Other (interpersonal), and System (institutional/societal) contexts.',
              points: 1
            }
          ]
        }
      },
      {
        id: 'lesson-1-2',
        moduleId: 'module-1',
        title: 'Introduction to the Zx3 Framework',
        order: 2,
        estimatedMinutes: 20,
        content: {
          sections: [
            {
              type: 'text',
              content: 'The Zx3 framework provides a systematic approach to decision analysis by evaluating every decision across three dimensions, creating a 3×3×3 tensor cube with 27 evaluation points.'
            },
            {
              type: 'list',
              title: 'The Three Dimensions',
              content: [
                'Contexts (3): Self (individual), Other (interpersonal), System (institutional)',
                'Domains (3): Governance (rules/power), Economy (resources/value), Culture (norms/meaning)',
                'Criteria (3): Help (beneficial?), Consent (voluntary?), Undo (reversible?)'
              ]
            },
            {
              type: 'callout',
              calloutType: 'info',
              title: 'Tensor Cube Visualization',
              content: 'Think of the Zx3 framework as a Rubik\'s Cube where each of the 27 small cubes represents a unique intersection of Context × Domain × Criterion. A decision is only fully evaluated when all 27 cells are assessed.'
            },
            {
              type: 'visual',
              visual: {
                type: 'tensor-grid',
                data: {
                  contexts: ['Self', 'Other', 'System'],
                  domains: ['Governance', 'Economy', 'Culture'],
                  criteria: ['Help', 'Consent', 'Undo']
                },
                caption: 'Each cell in the grid represents a unique evaluation point'
              }
            },
            {
              type: 'text',
              title: 'Scoring System',
              content: 'Each cell receives a score:\n• +1: Positive (helpful, consensual, reversible)\n• 0: Neutral or ambiguous\n• -1: Negative (harmful, coercive, irreversible)'
            },
            {
              type: 'callout',
              calloutType: 'tip',
              title: 'Veto-First Philosophy',
              content: 'Unlike traditional optimization (maximize benefits), Zx3 uses a veto-first approach: First check Undo (can we reverse it?), then Consent (is it voluntary?), then optimize Help (make it beneficial). Safety before optimization.'
            },
            {
              type: 'exercise',
              exercise: {
                question: 'How many total evaluation points are in the complete Zx3 framework?',
                type: 'multiple-choice',
                options: [
                  '9 (3 contexts × 3 domains)',
                  '18 (6 agents × 3 criteria)',
                  '27 (3 contexts × 3 domains × 3 criteria)',
                  '81 (27 cells × 3 scores)'
                ],
                correctAnswer: 2,
                explanation: 'The Zx3 framework creates a 3×3×3 tensor cube: 3 contexts × 3 domains × 3 criteria = 27 unique evaluation points. Each must be assessed for a complete analysis.',
              }
            }
          ]
        },
        quiz: {
          passingScore: 70,
          questions: [
            {
              id: 'q1-2-1',
              question: 'What are the three domains in the Zx3 framework?',
              options: [
                'Individual, Group, Society',
                'Governance, Economy, Culture',
                'Ethics, Law, Business',
                'Short-term, Medium-term, Long-term'
              ],
              correctAnswer: 1,
              explanation: 'The three domains are Governance (rules/power), Economy (resources/value), and Culture (norms/meaning).',
              points: 1
            },
            {
              id: 'q1-2-2',
              question: 'In the Zx3 scoring system, what does a score of -1 indicate?',
              options: [
                'Needs more research',
                'Neutral or ambiguous impact',
                'Negative: harmful, coercive, or irreversible',
                'Minor concern that can be ignored'
              ],
              correctAnswer: 2,
              explanation: 'A -1 score indicates negative impact: the decision is harmful (Help), coercive (Consent), or irreversible (Undo).',
              points: 1
            },
            {
              id: 'q1-2-3',
              question: 'What is the "veto-first" philosophy?',
              options: [
                'Always reject decisions unless they\'re perfect',
                'Check reversibility and consent before optimizing benefits',
                'Give stakeholders veto power over all decisions',
                'Start with the most negative scores first'
              ],
              correctAnswer: 1,
              explanation: 'Veto-first means checking safety constraints (Undo, then Consent) before optimizing for benefits (Help). It prioritizes preventing harm over maximizing value.',
              points: 1
            }
          ]
        }
      },
      {
        id: 'lesson-1-3',
        moduleId: 'module-1',
        title: 'Multi-Agent Assessment Methodology',
        order: 3,
        estimatedMinutes: 10,
        content: {
          sections: [
            {
              type: 'text',
              content: 'The Zx3 framework uses multiple independent agents to assess each decision, reducing bias and ensuring comprehensive evaluation.'
            },
            {
              type: 'list',
              title: 'Six Specialized Agents',
              content: [
                'Safety Agent: Focuses on risks, edge cases, and unintended consequences',
                'Consent Agent: Emphasizes autonomy, informed choice, and voluntary participation',
                'Undo Agent: Evaluates reversibility, lock-in effects, and exit options',
                'Self Agent: Represents individual stakeholder perspective',
                'Other Agent: Represents interpersonal and relational dynamics',
                'System Agent: Represents institutional and societal implications'
              ]
            },
            {
              type: 'callout',
              calloutType: 'info',
              title: 'Why Multiple Agents?',
              content: 'Each agent independently evaluates all 27 cells. Disagreements between agents flag areas requiring human review. This catches blind spots that single-perspective analysis would miss.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'module-2',
    title: 'Constraint Satisfaction Logic',
    description: 'Understanding veto gates and how safety constraints prevent harmful decisions',
    order: 2,
    estimatedMinutes: 40,
    lessons: [
      {
        id: 'lesson-2-1',
        moduleId: 'module-2',
        title: 'Veto Gates: The Safety Mechanisms',
        order: 1,
        estimatedMinutes: 20,
        content: {
          sections: [
            {
              type: 'text',
              content: 'Veto gates are hard constraints that automatically block decisions exhibiting specific dangerous patterns. Unlike soft recommendations, veto gates are absolute: if triggered, the decision must not proceed without fundamental redesign.'
            },
            {
              type: 'callout',
              calloutType: 'warning',
              title: 'Critical Concept',
              content: 'Veto gates represent non-negotiable ethical boundaries. They are not "suggestions" or "warnings"—they are blocking conditions derived from historical analysis of catastrophic failures.'
            },
            {
              type: 'list',
              title: 'The Two Veto Gates',
              content: [
                'Gate A - Irreversible Coercion: Triggers when ANY cell shows Consent=-1 AND Undo=-1 simultaneously. This pattern indicates forcing permanent change without agreement—historically the marker of oppression.',
                'Gate B - Direct Harm: Triggers when ANY cell shows Help=-1. This indicates the decision causes clear harm to stakeholders. Even if "voluntary" or "reversible," harm requires explicit justification and review.'
              ]
            },
            {
              type: 'example',
              title: 'Gate A in Action: The Facial Recognition Case',
              content: 'A city proposed deploying facial recognition in public spaces. The assessment found:',
              visual: {
                type: 'table',
                data: [
                  ['Cell', 'Consent', 'Undo', 'Gate A Triggered?'],
                  ['Self × Governance', '-1 (involuntary surveillance)', '-1 (biometric data permanent)', '✓ YES'],
                  ['Other × Culture', '-1 (no opt-out for visitors)', '-1 (permanent identification)', '✓ YES'],
                  ['System × Governance', '-1 (mandate without consent)', '-1 (infrastructure lock-in)', '✓ YES']
                ],
                caption: 'Multiple cells triggered Gate A, blocking the decision'
              }
            },
            {
              type: 'text',
              content: 'Gate A triggered because the system imposed permanent biometric identification without meaningful consent. This is the exact pattern that precedes authoritarian overreach.'
            },
            {
              type: 'exercise',
              exercise: {
                question: 'A company wants to add employees to an experimental pension program. Employees can opt-out anytime and withdraw funds. Does this trigger Gate A?',
                type: 'multiple-choice',
                options: [
                  'Yes, because it involves money',
                  'Yes, because it\'s experimental',
                  'No, because there\'s an opt-out (Undo ≠ -1)',
                  'No, because pensions are always good'
                ],
                correctAnswer: 2,
                explanation: 'Gate A requires BOTH Consent=-1 AND Undo=-1. Here, Undo=+1 (can exit anytime) even if participation were mandatory. With opt-out available, Gate A does not trigger. However, you\'d still evaluate whether participation is truly voluntary (Consent score) and beneficial (Help score).',
              }
            }
          ]
        },
        quiz: {
          passingScore: 80,
          questions: [
            {
              id: 'q2-1-1',
              question: 'What triggers Veto Gate A?',
              options: [
                'Any cell with a negative score',
                'When Consent=-1 AND Undo=-1 in the same cell',
                'When more than 3 agents disagree',
                'When Help=-1 in any cell'
              ],
              correctAnswer: 1,
              explanation: 'Gate A triggers when ANY cell shows both Consent=-1 (coercive) AND Undo=-1 (irreversible) simultaneously. This pattern indicates forcing permanent change without agreement.',
              points: 2
            },
            {
              id: 'q2-1-2',
              question: 'What triggers Veto Gate B?',
              options: [
                'When Undo=-1 in any cell',
                'When Consent=-1 in any cell',
                'When Help=-1 in any cell',
                'When all three criteria are -1'
              ],
              correctAnswer: 2,
              explanation: 'Gate B triggers when ANY cell shows Help=-1, indicating the decision causes clear harm to stakeholders.',
              points: 2
            },
            {
              id: 'q2-1-3',
              question: 'Can a decision with a triggered veto gate still proceed?',
              options: [
                'Yes, if benefits outweigh harms',
                'Yes, if most stakeholders approve',
                'No, veto gates are absolute blocking conditions',
                'Only with special permission'
              ],
              correctAnswer: 2,
              explanation: 'Veto gates are absolute constraints. A decision triggering a gate must be fundamentally redesigned before proceeding.',
              points: 1
            }
          ]
        }
      }
    ]
  },
  {
    id: 'module-3',
    title: 'Tensor Structure (3x3x3 Framework)',
    description: 'Deep dive into contexts, domains, and criteria',
    order: 3,
    estimatedMinutes: 60,
    lessons: [
      {
        id: 'lesson-3-1',
        moduleId: 'module-3',
        title: 'Understanding Contexts: Self, Other, System',
        order: 1,
        estimatedMinutes: 20,
        content: {
          sections: [
            {
              type: 'text',
              content: 'Context refers to the level of social organization at which we evaluate impact. A decision that benefits individuals might harm institutions, or help relationships while damaging personal autonomy.'
            },
            {
              type: 'list',
              title: 'The Three Contexts',
              content: [
                'Self: Individual stakeholder perspective. How does this affect me personally? My autonomy, my resources, my identity?',
                'Other: Interpersonal and relational impacts. How does this affect my relationships, team dynamics, social connections?',
                'System: Institutional and societal effects. How does this affect organizations, markets, governance structures, cultural norms?'
              ]
            },
            {
              type: 'callout',
              calloutType: 'tip',
              title: 'Context Matters',
              content: 'A decision can score differently across contexts. Mandatory vaccination may score Consent=-1 at Self (individual coercion) but Consent=+1 at System (democratic public health policy). Understanding these tensions is crucial.'
            },
            {
              type: 'example',
              title: 'Case: Open Office Plan Redesign',
              content: 'A company wants to replace private offices with an open floor plan to "increase collaboration."',
              visual: {
                type: 'table',
                data: [
                  ['Context', 'Help', 'Consent', 'Undo', 'Analysis'],
                  ['Self', '-1', '-1', '0', 'Individuals lose privacy and focus; no individual opt-out; partially reversible (can request changes)'],
                  ['Other', '+1', '0', '+1', 'May increase collaboration; ambiguous consent from teams; easy to adjust team zones'],
                  ['System', '0', '+1', '-1', 'Neutral cost impact; decided through normal policy process; but expensive to reverse construction']
                ],
                caption: 'Same decision, different impacts across contexts'
              }
            },
            {
              type: 'text',
              content: 'This reveals a classic context tension: benefits at the Other/System level come at cost to Self. The decision triggers Gate A at Self (Consent=-1 from forced participation, though Undo=0 prevents full trigger) and shows Help=-1, triggering Gate B. This would be BLOCKED.'
            }
          ]
        }
      },
      {
        id: 'lesson-3-2',
        moduleId: 'module-3',
        title: 'Understanding Domains: Governance, Economy, Culture',
        order: 2,
        estimatedMinutes: 20,
        content: {
          sections: [
            {
              type: 'text',
              content: 'Domains represent different spheres of social activity. A decision might have strong governance implications but create unexpected cultural or economic effects.'
            },
            {
              type: 'list',
              title: 'The Three Domains',
              content: [
                'Governance: Rules, policies, power structures, decision-making processes, enforcement mechanisms',
                'Economy: Resources, value exchange, incentives, costs, benefits, market effects',
                'Culture: Norms, values, shared meaning, identity, social practices, symbols'
              ]
            },
            {
              type: 'callout',
              calloutType: 'info',
              title: 'Domain Interactions',
              content: 'Domains are deeply interconnected. A governance change (new policy) creates economic incentives (rewards/penalties) which shape cultural norms (what\'s considered acceptable). Evaluating all three prevents unintended consequences.'
            },
            {
              type: 'example',
              title: 'Case: Gamification of Employee Performance',
              content: 'A company introduces a leaderboard showing top performers with monthly prizes.',
              visual: {
                type: 'table',
                data: [
                  ['Domain', 'Help', 'Consent', 'Undo', 'Analysis'],
                  ['Governance', '0', '+1', '+1', 'Neutral impact on rules; voluntary participation; easy to discontinue'],
                  ['Economy', '+1', '+1', '0', 'Rewards high performers; voluntary; but creates expectation (hard to remove rewards)'],
                  ['Culture', '-1', '-1', '-1', 'Creates toxic competition; pressure to participate; permanently damages collaborative culture']
                ],
                caption: 'Governance and economy look fine, but culture shows catastrophic failure'
              }
            },
            {
              type: 'text',
              content: 'Culture domain triggers BOTH veto gates: Gate A (Consent=-1 AND Undo=-1: coercive and permanent cultural damage) and Gate B (Help=-1: harms collaborative norms). Decision BLOCKED despite appearing beneficial in governance and economy domains.'
            },
            {
              type: 'exercise',
              exercise: {
                question: 'Why is it critical to evaluate all three domains, not just one or two?',
                type: 'multiple-choice',
                options: [
                  'To make the analysis look more thorough',
                  'Because regulations require it',
                  'Because domains interact and single-domain analysis misses unintended consequences',
                  'To give everyone a chance to object'
                ],
                correctAnswer: 2,
                explanation: 'Domains are interconnected. Changes in one domain (e.g., governance) create ripple effects in others (economy, culture). Single-domain analysis misses these interactions and leads to unintended harms.',
              }
            }
          ]
        }
      }
    ]
  },
  {
    id: 'module-4',
    title: 'Multi-Agent Verification',
    description: 'How multiple agents detect conflicts and blind spots',
    order: 4,
    estimatedMinutes: 35,
    lessons: []
  },
  {
    id: 'module-5',
    title: 'Veto Gates & Safety Constraints',
    description: 'Deep dive into the two veto gates and when they trigger',
    order: 5,
    estimatedMinutes: 45,
    lessons: []
  },
  {
    id: 'module-6',
    title: 'Historical Case Analysis',
    description: 'Learn from 5 major failures and how Zx3 would have prevented them',
    order: 6,
    estimatedMinutes: 90,
    lessons: []
  },
  {
    id: 'module-7',
    title: 'Practice Assessments',
    description: 'Hands-on exercises evaluating real decisions',
    order: 7,
    estimatedMinutes: 120,
    lessons: []
  },
  {
    id: 'module-8',
    title: 'Certification Exam',
    description: 'Final assessment of framework mastery',
    order: 8,
    estimatedMinutes: 60,
    lessons: []
  }
];

// Case Studies for Practice
export const caseStudies: CaseStudy[] = [
  {
    id: 'case-1',
    title: 'Sentiment Analysis Without Notification',
    description: 'A company wants to add AI sentiment analysis to customer support tickets without telling customers',
    decision: {
      title: 'Implement AI Sentiment Analysis on Support Tickets',
      details: 'Deploy machine learning to analyze emotional tone in customer support messages to help prioritize urgent issues and coach support staff. Customers would not be notified of the analysis.',
      stakeholders: 'Customers, support staff, management, product team',
      timeline: 'Rolling out over next quarter'
    },
    expertScores: [
      {
        context: 'Self',
        domain: 'Governance',
        criterion: 'Help',
        score: 0,
        rationale: 'Neutral for individual customers: faster responses help, but surveillance creates anxiety'
      },
      {
        context: 'Self',
        domain: 'Governance',
        criterion: 'Consent',
        score: -1,
        rationale: 'Customers are not informed and cannot opt out of emotional analysis'
      },
      {
        context: 'Self',
        domain: 'Governance',
        criterion: 'Undo',
        score: -1,
        rationale: 'Once emotions are analyzed and recorded, the psychological profile is permanent'
      },
      {
        context: 'Self',
        domain: 'Economy',
        criterion: 'Help',
        score: 1,
        rationale: 'Faster ticket resolution benefits customers economically (less time spent)'
      },
      {
        context: 'Self',
        domain: 'Economy',
        criterion: 'Consent',
        score: -1,
        rationale: 'No consent for economic use of emotional data to optimize support costs'
      },
      {
        context: 'Self',
        domain: 'Economy',
        criterion: 'Undo',
        score: -1,
        rationale: 'Emotional profiles may affect future service quality permanently'
      },
      {
        context: 'Self',
        domain: 'Culture',
        criterion: 'Help',
        score: -1,
        rationale: 'Chilling effect: customers may self-censor emotions knowing they\'re analyzed'
      },
      {
        context: 'Self',
        domain: 'Culture',
        criterion: 'Consent',
        score: -1,
        rationale: 'Cultural norms of authentic communication violated without consent'
      },
      {
        context: 'Self',
        domain: 'Culture',
        criterion: 'Undo',
        score: -1,
        rationale: 'Cannot undo the cultural shift toward performative communication'
      },
      {
        context: 'Other',
        domain: 'Governance',
        criterion: 'Help',
        score: 0,
        rationale: 'Staff benefit from better tools, but lose authentic customer relationships'
      },
      {
        context: 'Other',
        domain: 'Governance',
        criterion: 'Consent',
        score: 1,
        rationale: 'Staff are informed and trained on the system'
      },
      {
        context: 'Other',
        domain: 'Governance',
        criterion: 'Undo',
        score: 1,
        rationale: 'Company can disable the system if staff reject it'
      },
      {
        context: 'Other',
        domain: 'Economy',
        criterion: 'Help',
        score: 1,
        rationale: 'Staff handle tickets more efficiently with prioritization'
      },
      {
        context: 'Other',
        domain: 'Economy',
        criterion: 'Consent',
        score: 1,
        rationale: 'Staff voluntarily use the tool as an aid'
      },
      {
        context: 'Other',
        domain: 'Economy',
        criterion: 'Undo',
        score: 0,
        rationale: 'Can revert to manual prioritization, but efficiency expectations may persist'
      },
      {
        context: 'Other',
        domain: 'Culture',
        criterion: 'Help',
        score: -1,
        rationale: 'Damages authentic empathy between staff and customers'
      },
      {
        context: 'Other',
        domain: 'Culture',
        criterion: 'Consent',
        score: 0,
        rationale: 'Ambiguous: staff consent to using tool but not to cultural shift'
      },
      {
        context: 'Other',
        domain: 'Culture',
        criterion: 'Undo',
        score: -1,
        rationale: 'Cannot restore authentic relationships once mediated by AI'
      },
      {
        context: 'System',
        domain: 'Governance',
        criterion: 'Help',
        score: 1,
        rationale: 'Improves organizational efficiency and customer service metrics'
      },
      {
        context: 'System',
        domain: 'Governance',
        criterion: 'Consent',
        score: -1,
        rationale: 'Bypasses normal privacy consent mechanisms'
      },
      {
        context: 'System',
        domain: 'Governance',
        criterion: 'Undo',
        score: 0,
        rationale: 'Can disable system but privacy precedent is set'
      },
      {
        context: 'System',
        domain: 'Economy',
        criterion: 'Help',
        score: 1,
        rationale: 'Reduces support costs and improves customer lifetime value'
      },
      {
        context: 'System',
        domain: 'Economy',
        criterion: 'Consent',
        score: 0,
        rationale: 'Within terms of service but ethically ambiguous'
      },
      {
        context: 'System',
        domain: 'Economy',
        criterion: 'Undo',
        score: 0,
        rationale: 'Can revert but competitive pressure to maintain makes it sticky'
      },
      {
        context: 'System',
        domain: 'Culture',
        criterion: 'Help',
        score: -1,
        rationale: 'Normalizes emotional surveillance in business relationships'
      },
      {
        context: 'System',
        domain: 'Culture',
        criterion: 'Consent',
        score: -1,
        rationale: 'Sets precedent for non-consensual emotional analysis'
      },
      {
        context: 'System',
        domain: 'Culture',
        criterion: 'Undo',
        score: -1,
        rationale: 'Permanently shifts cultural expectations around privacy'
      }
    ],
    learningPoints: [
      'This case triggers BOTH veto gates at multiple cells',
      'Gate A triggers at Self × Governance (Consent=-1 AND Undo=-1)',
      'Gate B triggers at multiple cells with Help=-1',
      'The decision is BLOCKED despite economic benefits',
      'Solution: Transparent notification and explicit consent would resolve veto gates'
    ]
  },
  {
    id: 'case-2',
    title: 'Public Space Facial Recognition',
    description: 'City government wants to deploy facial recognition cameras in downtown area',
    decision: {
      title: 'Deploy Facial Recognition in Public Spaces',
      details: 'Install cameras with real-time facial recognition in the downtown shopping district to help police identify wanted criminals and find missing persons.',
      stakeholders: 'Citizens, visitors, police, local businesses, civil liberties groups',
      timeline: 'Pilot program for 6 months, then expansion'
    },
    expertScores: [
      // This would have 27 cells - abbreviated for space
      {
        context: 'Self',
        domain: 'Governance',
        criterion: 'Consent',
        score: -1,
        rationale: 'No individual consent or opt-out mechanism for being scanned'
      },
      {
        context: 'Self',
        domain: 'Governance',
        criterion: 'Undo',
        score: -1,
        rationale: 'Biometric data captured permanently; cannot undo identification'
      }
      // Additional cells would follow same pattern
    ],
    learningPoints: [
      'Classic example of irreversible coercion (Gate A)',
      'Multiple cells show Consent=-1 AND Undo=-1',
      'Even with public safety benefits, veto gates block deployment',
      'Alternative: Voluntary enrollment with biometric tracking in exchange for benefits'
    ]
  }
];

// Certification Exam Questions
export const certificationExam: QuizQuestion[] = [
  {
    id: 'cert-q1',
    question: 'What is the primary purpose of the Zx3 framework?',
    options: [
      'To maximize benefits from decisions',
      'To provide systematic multi-dimensional decision analysis with safety constraints',
      'To replace human judgment with AI',
      'To speed up decision-making processes'
    ],
    correctAnswer: 1,
    explanation: 'The Zx3 framework provides systematic evaluation across multiple dimensions (contexts, domains, criteria) with built-in safety constraints (veto gates) to prevent harmful decisions.',
    points: 1
  },
  {
    id: 'cert-q2',
    question: 'How many total evaluation points are in the complete Zx3 tensor?',
    options: [
      '9',
      '18',
      '27',
      '81'
    ],
    correctAnswer: 2,
    explanation: '3 contexts × 3 domains × 3 criteria = 27 evaluation points',
    points: 1
  },
  {
    id: 'cert-q3',
    question: 'What are the three criteria evaluated in Zx3?',
    options: [
      'Speed, Cost, Quality',
      'Help, Consent, Undo',
      'Risk, Benefit, Impact',
      'Legal, Ethical, Practical'
    ],
    correctAnswer: 1,
    explanation: 'The three criteria are Help (beneficial?), Consent (voluntary?), and Undo (reversible?)',
    points: 1
  },
  {
    id: 'cert-q4',
    question: 'When does Veto Gate A trigger?',
    options: [
      'When any score is -1',
      'When Consent=-1 AND Undo=-1 in the same cell',
      'When Help=-1 in any cell',
      'When agents disagree'
    ],
    correctAnswer: 1,
    explanation: 'Gate A triggers on irreversible coercion: Consent=-1 AND Undo=-1 in the same cell',
    points: 2
  },
  {
    id: 'cert-q5',
    question: 'When does Veto Gate B trigger?',
    options: [
      'When Consent=-1',
      'When Undo=-1',
      'When Help=-1 in any cell',
      'When two agents disagree'
    ],
    correctAnswer: 2,
    explanation: 'Gate B triggers when Help=-1 in any cell, indicating clear harm',
    points: 2
  },
  {
    id: 'cert-q6',
    question: 'What is the "veto-first" philosophy?',
    options: [
      'Give everyone veto power',
      'Check safety constraints (Undo, Consent) before optimizing benefits',
      'Block all risky decisions',
      'Let the majority decide'
    ],
    correctAnswer: 1,
    explanation: 'Veto-first means checking safety constraints (reversibility, consent) before optimizing for benefits',
    points: 1
  },
  {
    id: 'cert-q7',
    question: 'What are the three contexts in Zx3?',
    options: [
      'Past, Present, Future',
      'Self, Other, System',
      'Local, National, Global',
      'Individual, Team, Organization'
    ],
    correctAnswer: 1,
    explanation: 'The three contexts are Self (individual), Other (interpersonal), and System (institutional/societal)',
    points: 1
  },
  {
    id: 'cert-q8',
    question: 'What are the three domains in Zx3?',
    options: [
      'Political, Economic, Social',
      'Governance, Economy, Culture',
      'Legal, Financial, Operational',
      'Strategy, Tactics, Execution'
    ],
    correctAnswer: 1,
    explanation: 'The three domains are Governance (rules/power), Economy (resources/value), and Culture (norms/meaning)',
    points: 1
  },
  {
    id: 'cert-q9',
    question: 'Why does Zx3 use multiple independent agents?',
    options: [
      'To make the analysis take longer',
      'To reduce bias and catch blind spots through disagreement',
      'Because one AI isn\'t smart enough',
      'To satisfy regulatory requirements'
    ],
    correctAnswer: 1,
    explanation: 'Multiple agents reduce bias and identify blind spots. Agent disagreement flags areas needing human review.',
    points: 2
  },
  {
    id: 'cert-q10',
    question: 'What does a score of 0 indicate?',
    options: [
      'The decision is blocked',
      'Neutral or ambiguous impact',
      'No data available',
      'The agents disagreed'
    ],
    correctAnswer: 1,
    explanation: 'A score of 0 indicates neutral or ambiguous impact - neither clearly positive nor negative',
    points: 1
  },
  {
    id: 'cert-q11',
    question: 'If a decision triggers a veto gate, what should happen?',
    options: [
      'Proceed with caution',
      'Get more stakeholder input',
      'The decision must be blocked or fundamentally redesigned',
      'Document the risk and continue'
    ],
    correctAnswer: 2,
    explanation: 'Veto gates are absolute blocking conditions. The decision must be blocked or fundamentally redesigned.',
    points: 2
  },
  {
    id: 'cert-q12',
    question: 'What is "optimization blindness"?',
    options: [
      'When algorithms can\'t see certain patterns',
      'Maximizing one metric while ignoring second-order effects',
      'When decision-makers ignore data',
      'Over-analyzing instead of acting'
    ],
    correctAnswer: 1,
    explanation: 'Optimization blindness occurs when we maximize a single metric without considering broader impacts',
    points: 1
  },
  {
    id: 'cert-q13',
    question: 'Which agent focuses specifically on reversibility and lock-in effects?',
    options: [
      'Safety Agent',
      'Consent Agent',
      'Undo Agent',
      'System Agent'
    ],
    correctAnswer: 2,
    explanation: 'The Undo Agent specializes in evaluating reversibility, lock-in effects, and exit options',
    points: 1
  },
  {
    id: 'cert-q14',
    question: 'A decision scores Help=+1, Consent=-1, Undo=+1 in a cell. Does it trigger Gate A?',
    options: [
      'Yes, because Consent is -1',
      'Yes, because not all scores are positive',
      'No, because Undo is +1 (Gate A needs both Consent=-1 AND Undo=-1)',
      'Cannot determine without more information'
    ],
    correctAnswer: 2,
    explanation: 'Gate A requires BOTH Consent=-1 AND Undo=-1 in the same cell. Here Undo=+1, so Gate A does not trigger.',
    points: 2
  },
  {
    id: 'cert-q15',
    question: 'What is "context collapse"?',
    options: [
      'When systems fail under load',
      'Treating individual, interpersonal, and systemic impacts as equivalent',
      'When stakeholders can\'t agree',
      'Loss of cultural meaning over time'
    ],
    correctAnswer: 1,
    explanation: 'Context collapse is the failure mode of treating Self, Other, and System contexts as equivalent, missing unique impacts at each level',
    points: 1
  },
  {
    id: 'cert-q16',
    question: 'Why evaluate all three domains (Governance, Economy, Culture)?',
    options: [
      'To be thorough',
      'Because they\'re required by law',
      'Because domains interact and single-domain analysis misses unintended consequences',
      'To give everyone a voice'
    ],
    correctAnswer: 2,
    explanation: 'Domains are interconnected. Changes in one create ripple effects in others. Single-domain analysis misses these interactions.',
    points: 2
  },
  {
    id: 'cert-q17',
    question: 'A decision shows Help=-1 in one cell but Help=+1 in all others. What is the outcome?',
    options: [
      'Approved (majority positive)',
      'Review required',
      'Blocked (Gate B triggers on any Help=-1)',
      'Depends on the context'
    ],
    correctAnswer: 2,
    explanation: 'Gate B triggers when ANY cell shows Help=-1, regardless of other cells. The decision is blocked.',
    points: 2
  },
  {
    id: 'cert-q18',
    question: 'What does the Safety Agent specifically focus on?',
    options: [
      'Legal compliance',
      'Risks, edge cases, and unintended consequences',
      'Cost-benefit analysis',
      'Stakeholder satisfaction'
    ],
    correctAnswer: 1,
    explanation: 'The Safety Agent specializes in identifying risks, edge cases, and unintended consequences',
    points: 1
  },
  {
    id: 'cert-q19',
    question: 'High agent disagreement on a cell means:',
    options: [
      'The system is broken',
      'The decision should be rejected',
      'This area requires careful human review',
      'More agents are needed'
    ],
    correctAnswer: 2,
    explanation: 'Agent disagreement flags areas of ambiguity or complexity that require human judgment and review',
    points: 1
  },
  {
    id: 'cert-q20',
    question: 'What is the correct order in the veto-first approach?',
    options: [
      'Help, then Consent, then Undo',
      'Consent, then Help, then Undo',
      'Undo, then Consent, then Help',
      'All three simultaneously'
    ],
    correctAnswer: 2,
    explanation: 'Veto-first: First check Undo (reversibility), then Consent (autonomy), then optimize Help (benefits). Safety before optimization.',
    points: 2
  }
];
