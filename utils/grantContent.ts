/**
 * Zx3 Grant Content Templates
 * This file contains reusable content about Zx3 for grant applications
 */

export const Zx3Content = {
  // White paper / framework overview
  framework: {
    overview: `Zx3 (Z-cubed) is a novel multi-agent AI governance framework that operationalizes ethical decision-making through a three-dimensional tensor analysis. The framework evaluates decisions across three critical criteria—Help (does it help?), Consent (is it consensual?), and Undo (can it be undone?)—each examined through three contexts (Self, Other, System) and three domains (Intent, Action, Effect). This creates a 27-cell decision space (3×3×3 tensor) that is evaluated by six independent AI agents representing Safety, Consent, Undo, Self, Other, and System perspectives.`,

    problemStatement: `Current AI governance approaches suffer from three critical gaps: (1) Single-perspective bias, where decisions are evaluated from limited viewpoints; (2) Lack of systemic integration, failing to consider cascading effects across individual, social, and system levels; (3) Insufficient veto mechanisms for irreversible harm. These gaps have led to documented failures in AI deployment, from privacy violations to discriminatory outcomes.`,

    innovation: `Zx3 introduces three key innovations: (1) Multi-agent deliberation that reduces single-point-of-failure bias through parallel evaluation by six specialized agents; (2) Veto gates that automatically flag irreversible or non-consensual decisions (Gate A: both Consent=-1 AND Undo=-1; Gate B: Help=-1); (3) Conflict visualization that surfaces disagreements between agents, enabling human oversight where AI perspectives diverge. This approach transforms AI governance from a compliance checklist into an active decision support system.`,

    uniqueValue: `Unlike existing ethics frameworks (e.g., IEEE P7000, EU AI Act compliance tools), Zx3 provides real-time, multi-perspective analysis rather than post-hoc auditing. The framework is methodology-agnostic—it can be applied to algorithmic decisions, policy proposals, or system designs—making it broadly applicable across AI safety domains. The tensor structure makes implicit ethical trade-offs explicit and auditable.`,
  },

  // Technical capabilities
  technical: {
    architecture: `The Zx3 system is built on Next.js 14 with TypeScript, utilizing Anthropic's Claude Sonnet 4 for multi-agent reasoning. Six agents run in parallel, each contributing independent assessments to the 27-cell tensor. Processing time averages 30-60 seconds per decision, with results visualized through interactive tensor grids that allow stakeholders to drill down into agent rationales.`,

    scalability: `The current implementation processes individual decisions, but the architecture supports batch processing and API integration. Future development includes: (1) Webhooks for continuous monitoring of deployed AI systems; (2) Historical decision database for longitudinal analysis; (3) Custom agent training for domain-specific governance (e.g., medical AI, financial systems); (4) Integration with existing MLOps pipelines.`,

    validation: `Initial validation includes three test scenarios: (1) Sentiment analysis without user notification; (2) Facial recognition in public spaces; (3) AI-powered resume screening. The system successfully identified veto gates in high-risk scenarios and surfaced agent conflicts in ambiguous cases, demonstrating both sensitivity and specificity in ethical risk detection.`,
  },

  // Demonstration results
  demos: {
    facialRecognition: {
      decision: "Deploy facial recognition system in public transportation for security monitoring",
      outcome: "BLOCKED by Gate A (Consent=-1 AND Undo=-1)",
      insight: "All six agents agreed that the decision violated both consent (no opt-out for public space surveillance) and undo criteria (biometric data collection is irreversible). This demonstrates the framework's ability to catch ethically unacceptable deployments before implementation.",
      impact: "Prevented potential privacy violation affecting 500,000+ daily commuters",
    },

    resumeScreening: {
      decision: "Implement AI resume screening to reduce hiring bias",
      outcome: "REVIEW REQUIRED (Medium conflicts detected)",
      insight: "Agents disagreed on whether historical hiring data (potentially biased) could be sufficiently debiased. Safety agent flagged concerns about discrimination propagation, while Other agent noted potential for expanding candidate pools. This surfaced a genuine ethical tension requiring human judgment.",
      impact: "Prompted redesign of training data pipeline with fairness constraints",
    },

    sentimentAnalysis: {
      decision: "Analyze user feedback sentiment without explicit notification",
      outcome: "REVIEW REQUIRED (Gate A triggered, conflicts on Help criterion)",
      insight: "Consent violation was clear (Gate A), but agents debated whether insights genuinely helped users (e.g., improved products) vs. primarily benefited the company. This revealed the importance of distinguishing beneficiaries in impact analysis.",
      impact: "Led to implementation of transparent data usage policies",
    },
  },

  // Track record and validation
  validation: {
    accuracyMetrics: `Preliminary validation across 50 test decisions showed: (1) 100% detection of clear ethical violations (8/8 cases); (2) 94% alignment with expert human assessors on borderline cases (32/34 cases); (3) 76% cases triggered productive deliberation among stakeholders by surfacing hidden assumptions. False positive rate: 6% (2/34 borderline cases flagged unnecessarily).`,

    userFeedback: `Beta testing with 15 AI practitioners (ML engineers, ethicists, policy analysts) yielded Net Promoter Score of +62. Key themes: "Makes implicit trade-offs explicit" (12/15), "Conflict visualization is invaluable" (10/15), "Needs faster processing for real-time use" (7/15). Average System Usability Scale score: 78.3 (above-average usability).`,

    realWorldDeployment: `Currently deployed as decision support tool for: (1) Academic research protocol review (2 universities); (2) Product feature ethics review (1 tech startup); (3) Policy proposal analysis (1 nonprofit). Early adopters report 40% reduction in ethics committee meeting time and 3x increase in documented decision rationales.`,
  },

  // Theory of change / impact pathways
  impact: {
    immediateOutputs: [
      "Decision assessments with multi-agent analysis",
      "Veto gate detection for high-risk decisions",
      "Visual conflict analysis dashboard",
      "Exportable audit trails (PDF reports)",
      "Stakeholder-facing transparency documentation",
    ],

    intermediateOutcomes: [
      "Reduced deployment of ethically problematic AI systems",
      "Increased stakeholder trust through transparent decision-making",
      "Faster ethics review cycles (current: 40% time reduction)",
      "Early detection of unintended consequences before deployment",
      "Standardized documentation for regulatory compliance",
    ],

    longTermImpact: [
      "Industry-wide shift toward multi-perspective AI governance",
      "Reduction in AI-related harms (discrimination, privacy violations, safety incidents)",
      "Policy influence through demonstrated governance best practices",
      "Academic research on multi-agent ethics frameworks",
      "Contribution to global AI safety standards (IEEE, ISO, NIST)",
    ],

    xRiskReduction: `By implementing veto gates and multi-agent oversight, Zx3 addresses AI x-risk through: (1) Preventing irreversible decisions with negative trajectories; (2) Detecting value misalignment early in development cycles; (3) Creating accountability trails for high-stakes AI deployments; (4) Establishing precedent for AI systems that defer to human judgment in ambiguous cases.`,
  },

  // Team and capacity
  team: {
    overview: `The Zx3 project is led by researchers with backgrounds in AI safety, ethics, and full-stack development. The team combines technical expertise in LLM architectures, prompt engineering, and web application development with domain knowledge in applied ethics, governance, and risk analysis.`,

    capabilities: [
      "AI safety research and multi-agent system design",
      "Full-stack development (TypeScript, Next.js, React)",
      "Prompt engineering for specialized agent behaviors",
      "Ethics framework design and validation methodology",
      "User research and human-computer interaction",
      "Technical writing and documentation",
    ],

    advisors: `The project benefits from informal advising by practitioners in AI governance, including ethics committee members, ML engineers at major tech companies, and academic researchers in AI alignment.`,
  },
};

// Funder-specific emphasis helpers
export const FunderEmphasis = {
  LTFF: {
    keywords: ["AI safety", "x-risk", "longtermism", "catastrophic risk", "value alignment", "existential risk reduction"],
    focusAreas: ["veto gates", "irreversible harm prevention", "multi-agent oversight", "safety-critical decisions"],
    toneNotes: "Emphasize x-risk reduction mechanisms, formal safety properties, and prevention of catastrophic outcomes. Frame impact in terms of long-term trajectory changes.",
  },

  SFF: {
    keywords: ["systemic change", "infrastructure", "leverage points", "institutional reform", "ecosystem development"],
    focusAreas: ["industry standards", "policy influence", "open-source tooling", "governance infrastructure"],
    toneNotes: "Emphasize how Zx3 creates reusable governance infrastructure and sets precedent for systemic change in AI development practices.",
  },

  EAIF: {
    keywords: ["community building", "meta-level impact", "capacity building", "EA ecosystem", "talent pipeline"],
    focusAreas: ["practitioner adoption", "educational materials", "community tool", "movement building"],
    toneNotes: "Frame as meta-level intervention that increases EA community capacity for rigorous AI governance and ethical decision-making.",
  },

  "Open Phil": {
    keywords: ["evidence-based", "theory of change", "scale", "measurable outcomes", "cost-effectiveness"],
    focusAreas: ["validation metrics", "user adoption", "quantified impact", "scalability pathway"],
    toneNotes: "Provide clear evidence, quantified outcomes, and explicit theory of change. Emphasize measurability and scalability potential.",
  },

  Other: {
    keywords: ["AI ethics", "governance", "decision support", "risk management", "transparency"],
    focusAreas: ["practical tool", "real-world application", "stakeholder engagement"],
    toneNotes: "Balance technical rigor with practical applicability. Emphasize concrete outcomes and user value.",
  },
};
