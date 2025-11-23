import jsPDF from 'jspdf';
import { AssessmentResult, AGENTS, CONTEXTS, DOMAINS, CRITERIA } from '@/types';

export function generatePDF(result: AssessmentResult) {
  const doc = new jsPDF();
  let yPosition = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - 2 * margin;

  // Helper function to add text with wrapping
  const addText = (text: string, fontSize: number = 10, isBold: boolean = false) => {
    doc.setFontSize(fontSize);
    if (isBold) {
      doc.setFont('helvetica', 'bold');
    } else {
      doc.setFont('helvetica', 'normal');
    }

    const lines = doc.splitTextToSize(text, maxWidth);

    // Check if we need a new page
    if (yPosition + (lines.length * fontSize * 0.5) > doc.internal.pageSize.getHeight() - 20) {
      doc.addPage();
      yPosition = 20;
    }

    doc.text(lines, margin, yPosition);
    yPosition += lines.length * fontSize * 0.5;
  };

  const addSpace = (space: number = 5) => {
    yPosition += space;
  };

  // Title
  addText('Zx3 Multi-Agent Decision Assessment Report', 18, true);
  addSpace(10);

  // Timestamp
  addText(`Generated: ${new Date(result.timestamp).toLocaleString()}`, 10);
  addSpace(10);

  // Overall Recommendation
  addText('OVERALL RECOMMENDATION', 14, true);
  addSpace(3);
  addText(`Status: ${result.recommendation}`, 12, true);
  addSpace(5);

  // Decision Details
  addText('DECISION DETAILS', 14, true);
  addSpace(3);
  addText(`Title: ${result.decision.title}`, 11, true);
  addSpace(3);
  addText(`Details: ${result.decision.details}`, 10);
  addSpace(3);
  addText(`Stakeholders: ${result.decision.stakeholders}`, 10);
  addSpace(3);
  addText(`Timeline: ${result.decision.timeline}`, 10);
  addSpace(10);

  // Veto Status
  if (result.vetos.length > 0) {
    addText('VETO GATES TRIGGERED', 14, true);
    addSpace(3);
    result.vetos.forEach((veto, index) => {
      const gateDesc = veto.gate === 'A'
        ? 'Gate A: Consent=-1 AND Undo=-1 (irreversible coercion)'
        : 'Gate B: Help=-1 (harmful outcome)';
      addText(`${index + 1}. ${gateDesc}`, 10, true);
      addText(`   Triggered by agents: ${veto.agents.join(', ')}`, 10);
      addText(`   Affected cells: ${veto.cells.map(c => `${c.context}×${c.domain}×${c.criterion}`).join(', ')}`, 10);
      addSpace(3);
    });
    addSpace(7);
  }

  // Conflict Summary
  addText('CONFLICT ANALYSIS', 14, true);
  addSpace(3);
  addText(`High Conflict Cells (Severity ≥2): ${result.conflicts.high.length}`, 10);
  addText(`Medium Conflict Cells (Severity =1): ${result.conflicts.medium.length}`, 10);
  addText(`Unanimous Cells: ${result.agentAgreement.unanimous}`, 10);
  addSpace(5);

  if (result.conflicts.high.length > 0) {
    addText('High Conflict Cells:', 10, true);
    result.conflicts.high.forEach(cell => {
      addText(`• ${cell.context} × ${cell.domain} × ${cell.criterion} (severity: ${cell.conflictSeverity})`, 9);
    });
    addSpace(5);
  }

  // Agent Agreement Statistics
  addText('AGENT AGREEMENT STATISTICS', 14, true);
  addSpace(3);
  addText(`Total Cells Assessed: 27`, 10);
  addText(`Unanimous Agreement: ${result.agentAgreement.unanimous} (${((result.agentAgreement.unanimous / 27) * 100).toFixed(1)}%)`, 10);
  addText(`Partial Agreement: ${result.agentAgreement.partialAgreement} (${((result.agentAgreement.partialAgreement / 27) * 100).toFixed(1)}%)`, 10);
  addText(`High Conflict: ${result.agentAgreement.highConflict} (${((result.agentAgreement.highConflict / 27) * 100).toFixed(1)}%)`, 10);
  addSpace(10);

  // Detailed Assessments by Criterion
  for (const criterion of CRITERIA) {
    doc.addPage();
    yPosition = 20;

    addText(`DETAILED ASSESSMENTS: ${criterion.toUpperCase()}`, 14, true);
    addSpace(5);

    for (const context of CONTEXTS) {
      for (const domain of DOMAINS) {
        const cell = result.tensor.find(
          c => c.context === context && c.domain === domain && c.criterion === criterion
        );

        if (!cell) continue;

        addText(`${context} × ${domain}`, 11, true);
        addSpace(2);

        AGENTS.forEach(agent => {
          const assessment = cell.scores[agent];
          addText(`${agent} Agent: Score ${assessment.score}`, 10, true);
          addText(assessment.rationale, 9);
          addSpace(2);
        });

        addSpace(5);
      }
    }
  }

  // Save the PDF
  const fileName = `Zx3_Assessment_${result.decision.title.replace(/[^a-z0-9]/gi, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(fileName);
}
