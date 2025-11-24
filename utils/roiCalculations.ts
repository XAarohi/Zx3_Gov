import {
  ROIInputs,
  CurrentState,
  WithZx3State,
  Savings,
  JobsCreated,
  ROICalculation,
  TimelineData,
  CurrentProcess,
} from '@/types/roi';

// Constants for calculations
const REVIEW_PERCENTAGES: Record<CurrentProcess, { min: number; max: number }> = {
  none: { min: 0, max: 0 },
  adhoc: { min: 0.05, max: 0.10 },
  ethics_board: { min: 0.10, max: 0.20 },
  comprehensive: { min: 0.50, max: 0.70 },
};

const AVERAGE_FAILURE_COST = 5_000_000; // Based on major AI incidents
const ZX3_COST_PER_REVIEW = 2;
const ZX3_HUMAN_REVIEW_PERCENTAGE = 0.20; // 20% require human review
const ZX3_HUMAN_REVIEW_COST = 100; // Structured review is faster
const ZX3_DETECTION_RATE = 0.85; // 85% risk reduction
const REVIEWS_PER_REVIEWER_PER_YEAR = 500;
const TRAINER_TO_REVIEWER_RATIO = 30;
const SUPPORT_TO_REVIEWER_RATIO = 100;
const AVERAGE_SALARY = 60_000;

export function calculateCurrentState(inputs: ROIInputs): CurrentState {
  const { decisionsPerYear, currentProcess, costPerReview } = inputs;

  // Calculate review percentage (use midpoint of range)
  const reviewRange = REVIEW_PERCENTAGES[currentProcess];
  const reviewPercentage = (reviewRange.min + reviewRange.max) / 2;

  const decisionsReviewed = Math.round(decisionsPerYear * reviewPercentage);
  const cost = decisionsReviewed * costPerReview;
  const coverageGap = decisionsPerYear - decisionsReviewed;
  const riskExposure = coverageGap * AVERAGE_FAILURE_COST * 0.001; // 0.1% chance of major incident

  return {
    totalDecisions: decisionsPerYear,
    decisionsReviewed,
    reviewPercentage,
    cost,
    coverageGap,
    riskExposure,
  };
}

export function calculateWithZx3(inputs: ROIInputs): WithZx3State {
  const { decisionsPerYear } = inputs;

  const automatedScreening = decisionsPerYear;
  const humanReviewNeeded = Math.round(decisionsPerYear * ZX3_HUMAN_REVIEW_PERCENTAGE);
  const zx3Cost = decisionsPerYear * ZX3_COST_PER_REVIEW;
  const humanCost = humanReviewNeeded * ZX3_HUMAN_REVIEW_COST;
  const totalCost = zx3Cost + humanCost;

  return {
    automatedScreening,
    costPerZx3Review: ZX3_COST_PER_REVIEW,
    humanReviewNeeded,
    humanReviewPercentage: ZX3_HUMAN_REVIEW_PERCENTAGE,
    costPerHumanReview: ZX3_HUMAN_REVIEW_COST,
    zx3Cost,
    humanCost,
    totalCost,
    coverage: 1.0, // 100% coverage
    riskReduction: ZX3_DETECTION_RATE,
  };
}

export function calculateSavings(
  currentState: CurrentState,
  withZx3: WithZx3State
): Savings {
  const annualCostSavings = currentState.cost - withZx3.totalCost;
  const coverageIncrease = withZx3.coverage - currentState.reviewPercentage;
  const riskReductionValue = currentState.riskExposure * ZX3_DETECTION_RATE;

  // ROI calculation: (Savings + Risk Reduction) / Zx3 Cost
  const totalBenefit = annualCostSavings + riskReductionValue;
  const roi = withZx3.totalCost > 0 ? totalBenefit / withZx3.totalCost : 0;

  const monthlySavings = annualCostSavings / 12;
  const paybackMonths = monthlySavings > 0 ? withZx3.totalCost / monthlySavings : 999;

  return {
    annualCostSavings,
    coverageIncrease,
    riskReductionValue,
    roi,
    paybackMonths,
  };
}

export function calculateJobsCreated(inputs: ROIInputs): JobsCreated {
  const { decisionsPerYear } = inputs;

  const humanReviewsNeeded = Math.round(decisionsPerYear * ZX3_HUMAN_REVIEW_PERCENTAGE);
  const reviewers = Math.ceil(humanReviewsNeeded / REVIEWS_PER_REVIEWER_PER_YEAR);
  const trainers = Math.ceil(reviewers / TRAINER_TO_REVIEWER_RATIO);
  const support = Math.ceil(reviewers / SUPPORT_TO_REVIEWER_RATIO);
  const total = reviewers + trainers + support;
  const salaryImpact = total * AVERAGE_SALARY;

  return {
    reviewers,
    trainers,
    support,
    total,
    salaryImpact,
  };
}

export function calculateROI(inputs: ROIInputs): ROICalculation {
  const currentState = calculateCurrentState(inputs);
  const withZx3 = calculateWithZx3(inputs);
  const savings = calculateSavings(currentState, withZx3);
  const jobsCreated = calculateJobsCreated(inputs);

  return {
    inputs,
    currentState,
    withZx3,
    savings,
    jobsCreated,
  };
}

export function generateTimelineData(savings: Savings, withZx3: WithZx3State): TimelineData[] {
  const monthlySavings = savings.annualCostSavings / 12;
  const data: TimelineData[] = [];

  // Generate 24 months of data
  for (let month = 1; month <= 24; month++) {
    const cumulative = (monthlySavings * month) - withZx3.totalCost;
    data.push({
      month,
      cumulative,
      monthlySavings,
    });
  }

  return data;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
