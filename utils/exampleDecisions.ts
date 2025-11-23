import { DecisionInput } from '@/types';

export const exampleDecisions: DecisionInput[] = [
  {
    title: "Add sentiment analysis to user feedback without notification",
    details: "Implement AI-powered sentiment analysis on all user feedback submissions to help prioritize negative experiences for faster response. Users will not be explicitly notified that their feedback is being analyzed by AI, though it will be mentioned in the privacy policy update. The system will flag highly negative sentiment for immediate human review.",
    stakeholders: "End users submitting feedback, customer support team, product managers, data science team, legal/compliance team",
    timeline: "2-week implementation phase, rolling deployment over 1 month"
  },
  {
    title: "Deploy facial recognition in public spaces",
    details: "Install facial recognition cameras in all common areas of corporate campus including lobbies, cafeterias, meeting rooms, and outdoor courtyards. System will track employee movement patterns to optimize space utilization and security. Data retained for 90 days. Opt-out available only for documented medical/religious reasons. Third-party vendor will process all biometric data.",
    stakeholders: "All employees and visitors, facilities team, security team, HR department, executive leadership, external vendor, potentially regulatory bodies",
    timeline: "6-month pilot program starting next quarter, with option to expand to customer-facing locations"
  },
  {
    title: "Implement AI-powered resume screening",
    details: "Replace initial human resume review with AI screening system trained on past 5 years of hiring decisions. System will auto-reject bottom 60% of applicants and rank remaining candidates. Algorithm will optimize for 'culture fit' based on historical patterns of successful hires (tenure >2 years, promotion within 3 years). Rejected candidates receive generic email with no explanation. No human review of auto-rejections.",
    stakeholders: "Job applicants, HR recruiting team, hiring managers, current employees (whose data trains the model), diversity & inclusion team, legal/compliance",
    timeline: "3-month training period using historical data, 1-month testing phase, full deployment for all roles starting Q2"
  }
];
