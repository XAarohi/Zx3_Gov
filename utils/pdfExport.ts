import jsPDF from 'jspdf';
import { ROICalculation } from '@/types/roi';
import { formatCurrency, formatPercentage, formatNumber } from './roiCalculations';
import { ORG_SIZE_LABELS, CURRENT_PROCESS_LABELS, INDUSTRY_LABELS } from './presetScenarios';

export function exportROIToPDF(calculation: ROICalculation) {
  const { inputs, currentState, withZx3, savings, jobsCreated } = calculation;
  const pdf = new jsPDF();

  let yPos = 20;
  const lineHeight = 7;
  const margin = 20;
  const pageWidth = pdf.internal.pageSize.getWidth();

  // Helper functions
  const addTitle = (text: string) => {
    pdf.setFontSize(18);
    pdf.setFont('helvetica', 'bold');
    pdf.text(text, margin, yPos);
    yPos += lineHeight + 3;
  };

  const addHeading = (text: string) => {
    if (yPos > 250) {
      pdf.addPage();
      yPos = 20;
    }
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text(text, margin, yPos);
    yPos += lineHeight;
  };

  const addText = (text: string, indent: number = 0) => {
    if (yPos > 270) {
      pdf.addPage();
      yPos = 20;
    }
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(text, margin + indent, yPos);
    yPos += lineHeight;
  };

  const addKeyValue = (key: string, value: string) => {
    if (yPos > 270) {
      pdf.addPage();
      yPos = 20;
    }
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.text(key + ':', margin, yPos);
    pdf.setFont('helvetica', 'normal');
    pdf.text(value, margin + 60, yPos);
    yPos += lineHeight;
  };

  const addSeparator = () => {
    yPos += 3;
    pdf.setDrawColor(200, 200, 200);
    pdf.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 5;
  };

  // Title
  addTitle('Zx3 ROI Analysis Report');
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'italic');
  pdf.text(`Generated on ${new Date().toLocaleDateString()}`, margin, yPos);
  yPos += lineHeight + 5;

  addSeparator();

  // Input Parameters
  addHeading('Input Parameters');
  addKeyValue('Organization Size', ORG_SIZE_LABELS[inputs.orgSize]);
  addKeyValue('Decisions Per Year', formatNumber(inputs.decisionsPerYear));
  addKeyValue('Current Process', CURRENT_PROCESS_LABELS[inputs.currentProcess]);
  addKeyValue('Cost Per Review', formatCurrency(inputs.costPerReview));
  addKeyValue('Industry', INDUSTRY_LABELS[inputs.industry]);
  yPos += 3;

  addSeparator();

  // Current State Analysis
  addHeading('Current State Analysis');
  addKeyValue('Total Decisions', formatNumber(currentState.totalDecisions));
  addKeyValue('Decisions Reviewed', formatNumber(currentState.decisionsReviewed));
  addKeyValue('Review Coverage', formatPercentage(currentState.reviewPercentage));
  addKeyValue('Annual Cost', formatCurrency(currentState.cost));
  addKeyValue('Coverage Gap', formatNumber(currentState.coverageGap) + ' decisions');
  addKeyValue('Risk Exposure', formatCurrency(currentState.riskExposure));
  yPos += 3;

  addSeparator();

  // With Zx3 Analysis
  addHeading('With Zx3 Implementation');
  addKeyValue('Automated Screening', formatNumber(withZx3.automatedScreening) + ' decisions (100%)');
  addKeyValue('Cost Per Zx3 Review', formatCurrency(withZx3.costPerZx3Review));
  addKeyValue('Human Reviews Needed', formatNumber(withZx3.humanReviewNeeded) + ' (20%)');
  addKeyValue('Cost Per Human Review', formatCurrency(withZx3.costPerHumanReview));
  addKeyValue('Automation Cost', formatCurrency(withZx3.zx3Cost));
  addKeyValue('Human Review Cost', formatCurrency(withZx3.humanCost));
  addKeyValue('Total Annual Cost', formatCurrency(withZx3.totalCost));
  addKeyValue('Coverage', formatPercentage(withZx3.coverage));
  addKeyValue('Risk Reduction', formatPercentage(withZx3.riskReduction));
  yPos += 3;

  addSeparator();

  // Savings & ROI
  addHeading('Savings & Return on Investment');
  addKeyValue('Annual Cost Savings', formatCurrency(savings.annualCostSavings));
  addKeyValue('Coverage Increase', formatPercentage(savings.coverageIncrease));
  addKeyValue('Risk Reduction Value', formatCurrency(savings.riskReductionValue));
  addKeyValue('ROI', formatNumber(savings.roi * 100) + '%');
  addKeyValue('Payback Period', Math.ceil(savings.paybackMonths) + ' months');
  yPos += 3;

  addSeparator();

  // Jobs Created
  addHeading('Jobs Created');
  addKeyValue('Certified Reviewers', formatNumber(jobsCreated.reviewers));
  addKeyValue('Trainers', formatNumber(jobsCreated.trainers));
  addKeyValue('Support Staff', formatNumber(jobsCreated.support));
  addKeyValue('Total Jobs', formatNumber(jobsCreated.total));
  addKeyValue('Annual Salary Impact', formatCurrency(jobsCreated.salaryImpact));
  yPos += 3;

  addSeparator();

  // Key Findings
  addHeading('Key Findings');
  addText('1. Cost Reduction:');
  addText(
    `Zx3 reduces annual review costs by ${formatCurrency(savings.annualCostSavings)} (${formatPercentage(savings.annualCostSavings / (currentState.cost > 0 ? currentState.cost : 1))})`,
    5
  );
  yPos += 2;

  addText('2. Coverage Improvement:');
  addText(
    `From ${formatPercentage(currentState.reviewPercentage)} to 100% coverage (+${formatNumber(currentState.coverageGap)} decisions)`,
    5
  );
  yPos += 2;

  addText('3. Risk Mitigation:');
  addText(
    `${formatPercentage(withZx3.riskReduction)} risk reduction, protecting ${formatCurrency(savings.riskReductionValue)} in value`,
    5
  );
  yPos += 2;

  addText('4. Job Creation:');
  addText(
    `Creates ${formatNumber(jobsCreated.total)} new positions with ${formatCurrency(jobsCreated.salaryImpact)} salary impact`,
    5
  );
  yPos += 5;

  addSeparator();

  // Methodology
  addHeading('Methodology & Assumptions');
  addText('Risk Calculations:', 0);
  addText('- Based on historical AI incidents (Cambridge Analytica: $5B fine)', 5);
  addText('- Average failure cost: $5M per major incident', 5);
  addText('- Assumes 0.1% chance of incident per unreviewed decision', 5);
  addText('- Zx3 detection rate: 85%', 5);
  yPos += 2;

  addText('Job Calculations:', 0);
  addText('- 500 reviews per reviewer per year', 5);
  addText('- 1 trainer per 30 reviewers', 5);
  addText('- 1 support staff per 100 reviewers', 5);
  addText('- Average salary: $60,000/year', 5);
  yPos += 2;

  addText('Cost Assumptions:', 0);
  addText('- Zx3 automated review: $2 per decision (API + infrastructure)', 5);
  addText('- Zx3-structured human review: $100 per decision', 5);
  addText('- 20% of decisions require human review after screening', 5);
  yPos += 5;

  addSeparator();

  // Footer
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'italic');
  pdf.text(
    'Zx3 Decision Assessment System - ROI Calculator',
    margin,
    pdf.internal.pageSize.getHeight() - 10
  );
  pdf.text(
    'For more information, visit your Zx3 implementation',
    margin,
    pdf.internal.pageSize.getHeight() - 5
  );

  // Save the PDF
  const filename = `Zx3_ROI_Analysis_${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(filename);
}
