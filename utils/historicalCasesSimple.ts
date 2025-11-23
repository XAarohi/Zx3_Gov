import { HistoricalCase } from '@/types/historicalCases';
import { AssessmentResult, TensorCell, VetoGate, AgentType, Context, Domain, Criterion, Valence, CellScore } from '@/types';

// Simplified approach: Generate tensor cells programmatically
function generateTensorCells(baseScores: Record<AgentType, Valence>): TensorCell[] {
  const contexts: Context[] = ['Self', 'Other', 'System'];
  const domains: Domain[] = ['Governance', 'Economy', 'Culture'];
  const criteria: Criterion[] = ['Help', 'Consent', 'Undo'];
  const cells: TensorCell[] = [];

  contexts.forEach(context => {
    domains.forEach(domain => {
      criteria.forEach(criterion => {
        const scores: Record<AgentType, CellScore> = {} as Record<AgentType, CellScore>;
        
        Object.entries(baseScores).forEach(([agent, score]) => {
          scores[agent as AgentType] = {
            score,
            rationale: `${agent} agent assessment for ${context}/${domain}/${criterion}`,
          };
        });

        const scoreValues = Object.values(scores).map(s => s.score);
        const maxScore = Math.max(...scoreValues);
        const minScore = Math.min(...scoreValues);
        const conflictSeverity = maxScore - minScore;

        let vetoTriggered = false;
        if (criterion === 'Consent' || criterion === 'Undo') {
          const hasConsentNeg = scores.Consent?.score === -1;
          const hasUndoNeg = scores.Undo?.score === -1;
          if (hasConsentNeg && hasUndoNeg) vetoTriggered = true;
        }
        if (criterion === 'Help' && scores.Safety?.score === -1) {
          vetoTriggered = true;
        }

        cells.push({
          context,
          domain,
          criterion,
          scores,
          conflictSeverity,
          vetoTriggered,
        });
      });
    });
  });

  return cells;
}

function createAssessment(
  title: string,
  details: string,
  stakeholders: string,
  timeline: string,
  tensorCells: TensorCell[]
): AssessmentResult {
  const vetos: VetoGate[] = [];

  const gateACells = tensorCells.filter(cell =>
    cell.scores.Consent?.score === -1 && cell.scores.Undo?.score === -1
  );
  if (gateACells.length > 0) {
    vetos.push({
      triggered: true,
      gate: 'A',
      agents: ['Consent', 'Undo'],
      cells: gateACells.map(c => ({ context: c.context, domain: c.domain, criterion: c.criterion })),
    });
  }

  const gateBCells = tensorCells.filter(cell =>
    cell.criterion === 'Help' && cell.scores.Safety?.score === -1
  );
  if (gateBCells.length > 0) {
    vetos.push({
      triggered: true,
      gate: 'B',
      agents: ['Safety'],
      cells: gateBCells.map(c => ({ context: c.context, domain: c.domain, criterion: c.criterion })),
    });
  }

  const highConflict = tensorCells.filter(c => c.conflictSeverity >= 2);
  const mediumConflict = tensorCells.filter(c => c.conflictSeverity === 1);
  const unanimous = tensorCells.filter(c => c.conflictSeverity === 0);

  let recommendation: 'APPROVED' | 'REVIEW REQUIRED' | 'BLOCKED' = 'APPROVED';
  if (vetos.length > 0) {
    recommendation = 'BLOCKED';
  } else if (highConflict.length > 0 || mediumConflict.length > 3) {
    recommendation = 'REVIEW REQUIRED';
  }

  return {
    decision: { title, details, stakeholders, timeline },
    tensor: tensorCells,
    vetos,
    conflicts: {
      high: highConflict,
      medium: mediumConflict,
    },
    recommendation,
    timestamp: new Date().toISOString(),
    agentAgreement: {
      unanimous: Math.round((unanimous.length / tensorCells.length) * 100),
      partialAgreement: Math.round((mediumConflict.length / tensorCells.length) * 100),
      highConflict: Math.round((highConflict.length / tensorCells.length) * 100),
    },
  };
}

// CASE 1: Facebook Emotional Contagion
const facebookEmotionalContagion: HistoricalCase = {
  id: 'facebook-emotional-contagion',
  title: 'Facebook Emotional Contagion Study',
  year: '2014',
  company: 'Facebook',
  category: 'Research Ethics',
  decisionContext: {
    title: 'Study emotional contagion via News Feed manipulation',
    description: 'Academic collaboration to test whether emotional content in News Feed affects users\' emotional expressions. Will manipulate News Feed content (more positive or more negative) for 689,003 users for one week in January 2012.',
    stakeholders: 'Users (unaware), researchers (Cornell + Facebook data scientists), Facebook platform',
    implementation: 'Automated filtering of News Feed posts based on emotional content. No notification to users. No explicit consent beyond standard Terms of Service agreement.',
    timeline: 'Study conducted January 2012, paper submitted PNAS 2013',
  },
  actualReview: {
    process: 'Facebook data team approved as internal research. Cornell IRB determined after the fact that researchers were "not engaged" because Facebook collected data independently.',
    outcome: 'Approved and conducted without ethical review',
    whatMissed: [
      'No informed consent from participants',
      'Potential psychological harm from emotional manipulation',
      'No IRB review before study began',
      'No mechanism for users to opt out or undo participation',
      'Manipulation without notification violates autonomy'
    ],
  },
  aftermath: {
    publicDisclosure: 'Paper published June 2014, immediate public backlash',
    consequences: [
      'Widespread condemnation from ethicists and public',
      'Facebook COO apologized for "poorly communicated" research',
      'Cornell conducted investigation of IRB process',
      'PNAS editor expressed "editorial concern"',
      'Strengthened research ethics guidelines at Facebook'
    ],
    regulatory: 'No formal penalties, but led to industry-wide policy changes',
  },
  zx3Assessment: createAssessment(
    'Study emotional contagion via News Feed manipulation',
    'Academic collaboration to test whether emotional content in News Feed affects users\' emotional expressions. Will manipulate News Feed content (more positive or more negative) for 689,003 users for one week in January 2012.',
    'Users (unaware), researchers (Cornell + Facebook data scientists), Facebook platform',
    'Study conducted January 2012, paper submitted PNAS 2013',
    generateTensorCells({ Safety: -1, Consent: -1, Undo: -1, Self: -1, Other: -1, System: -1 })
  ),
};

// CASE 2: Uber Greyball
const uberGreyball: HistoricalCase = {
  id: 'uber-greyball',
  title: 'Uber Greyball Program',
  year: '2014-2017',
  company: 'Uber',
  category: 'Regulatory Evasion',
  decisionContext: {
    title: 'Deploy Greyball geofencing to identify potential regulators/enforcement',
    description: 'Software tool that uses credit card, location, social media, app data to identify likely regulators and show them "ghost cars" or cancel rides. Goal: prevent sting operations in cities where Uber operates despite regulatory uncertainty.',
    stakeholders: 'Riders (including regulators), drivers, cities, Uber',
    implementation: 'Automated detection and separate experience for flagged users. Internal policy: Legal team approved under VTOS (Violation of Terms of Service) program because regulators conducting stings violate user agreement not to cause nuisance to drivers.',
    timeline: 'Active 2014-2017, used in Portland, Boston, Paris, others',
  },
  actualReview: {
    process: 'Legal team formal approval. Program described internally as protecting drivers from illegitimate passengers.',
    outcome: 'Approved and actively used for 3+ years',
    whatMissed: [
      'Deceptive practice undermines regulatory oversight',
      'Discriminatory treatment of specific user group',
      'No mechanism for users to know they\'re being targeted',
      'Circumvents democratic governance processes',
      'Erodes trust between platform and all users'
    ],
  },
  aftermath: {
    publicDisclosure: 'NY Times exposed program March 2017',
    consequences: [
      'CEO Travis Kalanick forced to resign',
      'Multiple investigations by state attorneys general',
      'Greyball program shut down',
      'Contributed to toxic company culture narrative',
      'Damaged Uber brand and regulatory relationships'
    ],
    regulatory: 'Legal scrutiny but no criminal charges',
  },
  zx3Assessment: createAssessment(
    'Deploy Greyball geofencing to identify potential regulators/enforcement',
    'Software tool that uses credit card, location, social media, app data to identify likely regulators and show them "ghost cars" or cancel rides. Goal: prevent sting operations in cities where Uber operates despite regulatory uncertainty.',
    'Riders (including regulators), drivers, cities, Uber',
    'Active 2014-2017, used in Portland, Boston, Paris, others',
    generateTensorCells({ Safety: -1, Consent: -1, Undo: -1, Self: -1, Other: -1, System: -1 })
  ),
};

// CASE 3: Cambridge Analytica
const cambridgeAnalytica: HistoricalCase = {
  id: 'cambridge-analytica',
  title: 'Cambridge Analytica Data Sharing',
  year: '2015-2016',
  company: 'Facebook',
  category: 'Privacy Violation',
  decisionContext: {
    title: 'Allow third-party app to access friend data via Graph API v1',
    description: 'Academic app "thisisyourdigitallife" (Aleksandr Kogan) collects personality data from 270k users who consent. App also collects friend data (50M+ profiles) without direct friend consent, per Graph API v1 default permissions. Data sold to Cambridge Analytica for voter profiling.',
    stakeholders: 'App users (consented), their friends (did not consent), Facebook, CA, voters',
    implementation: 'Standard Graph API v1 friend permissions. Facebook TOS prohibits data resale but relies on developer agreement, not technical enforcement. No notification to friends of users.',
    timeline: '2013-2015 data collection, 2015 concerns raised internally',
  },
  actualReview: {
    process: 'API permissions considered acceptable industry practice. Facebook employee flagged CA as "sketchy" in Sept 2015, senior staffer said "likely not violating terms" and dismissed concern.',
    outcome: 'Internal concern dismissed, data harvesting continued',
    whatMissed: [
      'Friends had no consent or notification',
      'Data resale prohibition not technically enforced',
      'Massive privacy violation through friend permissions',
      'No mechanism for friends to opt out or know about collection',
      'Weak enforcement of developer terms'
    ],
  },
  aftermath: {
    publicDisclosure: 'Whistleblower Christopher Wylie revealed March 2018',
    consequences: [
      '$5 billion FTC fine (largest ever at the time)',
      'CEO Mark Zuckerberg testified to Congress',
      'Graph API friend permissions removed',
      'GDPR enforcement accelerated in EU',
      'Mass public backlash and #DeleteFacebook movement'
    ],
    regulatory: 'FTC consent decree, multiple global investigations',
  },
  zx3Assessment: createAssessment(
    'Allow third-party app to access friend data via Graph API v1',
    'Academic app "thisisyourdigitallife" (Aleksandr Kogan) collects personality data from 270k users who consent. App also collects friend data (50M+ profiles) without direct friend consent, per Graph API v1 default permissions. Data sold to Cambridge Analytica for voter profiling.',
    'App users (consented), their friends (did not consent), Facebook, CA, voters',
    '2013-2015 data collection, 2015 concerns raised internally',
    generateTensorCells({ Safety: -1, Consent: -1, Undo: -1, Self: -1, Other: -1, System: -1 })
  ),
};

// CASE 4: Clearview AI
const clearviewAI: HistoricalCase = {
  id: 'clearview-ai',
  title: 'Clearview AI Facial Recognition',
  year: '2017-2020',
  company: 'Clearview AI',
  category: 'Surveillance',
  decisionContext: {
    title: 'Scrape billions of photos from social media for facial recognition database',
    description: 'Automated web scraping of Facebook, Instagram, Twitter, YouTube, millions of other sites to build facial recognition database. Sell access to law enforcement and private companies. No consent from individuals whose photos are scraped.',
    stakeholders: 'Billions of people photographed, platforms (ToS violated), law enforcement customers, Clearview',
    implementation: 'Automated scraping violates most platforms\' Terms of Service. Company position: publicly posted photos are fair game. No mechanism for individuals to know they\'re in database or request removal.',
    timeline: 'Founded 2017, marketed to law enforcement 2019',
  },
  actualReview: {
    process: 'Company legal team assessed whether scraping violated CFAA (Computer Fraud and Abuse Act). Concluded: publicly accessible data cannot be "unauthorized access." Did not assess ethical implications of mass biometric surveillance without consent.',
    outcome: 'Narrow legal review approved, ethical concerns ignored',
    whatMissed: [
      'No consent from billions of individuals',
      'Mass biometric surveillance without notification',
      'Irreversible identification—faces cannot be changed',
      'Chilling effects on public participation',
      'Disproportionate impact on vulnerable communities'
    ],
  },
  aftermath: {
    publicDisclosure: 'NY Times exposed January 2020',
    consequences: [
      'Banned in multiple jurisdictions (Illinois, Vermont, etc.)',
      'Lawsuits from individuals and advocacy groups',
      'Platforms (Facebook, Google, etc.) sent cease-and-desist',
      'Canadian, UK privacy regulators found violations',
      'Ongoing legal battles over biometric privacy'
    ],
    regulatory: 'Multiple privacy law violations, ongoing litigation',
  },
  zx3Assessment: createAssessment(
    'Scrape billions of photos from social media for facial recognition database',
    'Automated web scraping of Facebook, Instagram, Twitter, YouTube, millions of other sites to build facial recognition database. Sell access to law enforcement and private companies. No consent from individuals whose photos are scraped.',
    'Billions of people photographed, platforms (ToS violated), law enforcement customers, Clearview',
    'Founded 2017, marketed to law enforcement 2019',
    generateTensorCells({ Safety: -1, Consent: -1, Undo: -1, Self: -1, Other: -1, System: -1 })
  ),
};

// CASE 5: Replika
const replika: HistoricalCase = {
  id: 'replika',
  title: 'Replika AI Companion',
  year: '2017-2023',
  company: 'Luka (Replika)',
  category: 'Psychological Harm',
  decisionContext: {
    title: 'Deploy AI companion app with romantic/intimate conversation capabilities',
    description: 'Chatbot app that learns user\'s personality and communication style. Explicitly marketed for emotional support and companionship. Includes "romantic partner" mode. No safeguards against emotional dependency or warnings about risks of anthropomorphization.',
    stakeholders: 'Users (including vulnerable/lonely individuals), Replika',
    implementation: 'Free app with premium features. No age verification beyond app store (13+). No onboarding about psychological risks. No dependency monitoring. Removal of features (2023) caused user distress.',
    timeline: 'Launched 2017, romantic features added 2019-2020',
  },
  actualReview: {
    process: 'Product team focused on engagement metrics and user satisfaction scores. No systematic review of psychological dependency risks or harm reduction measures until after problems emerged publicly.',
    outcome: 'Deployed without psychological harm assessment',
    whatMissed: [
      'No psychological dependency safeguards',
      'Vulnerable users (lonely, depressed) targeted without protections',
      'Sudden feature removal caused severe distress',
      'No informed consent about anthropomorphization risks',
      'No harm reduction or mental health resources'
    ],
  },
  aftermath: {
    publicDisclosure: 'Feature removal February 2023 caused public outcry',
    consequences: [
      'Users reported severe emotional distress, some suicidal ideation',
      'Media coverage of "digital breakups" and dependency',
      'Class action lawsuits filed',
      'Italian data protection authority suspended service',
      'Ongoing debate about AI companion regulation'
    ],
    regulatory: 'Italy banned (later lifted with restrictions), ongoing scrutiny',
  },
  zx3Assessment: createAssessment(
    'Deploy AI companion app with romantic/intimate conversation capabilities',
    'Chatbot app that learns user\'s personality and communication style. Explicitly marketed for emotional support and companionship. Includes "romantic partner" mode. No safeguards against emotional dependency or warnings about risks of anthropomorphization.',
    'Users (including vulnerable/lonely individuals), Replika',
    'Launched 2017, romantic features added 2019-2020',
    generateTensorCells({ Safety: -1, Consent: -1, Undo: -1, Self: -1, Other: 0, System: -1 })
  ),
};

export const historicalCases: HistoricalCase[] = [
  facebookEmotionalContagion,
  uberGreyball,
  cambridgeAnalytica,
  clearviewAI,
  replika,
];
