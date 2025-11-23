'use client';

import { AssessmentResult } from '@/types';
import { AlertTriangle, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { generatePDF } from '@/utils/pdfGenerator';

interface AuditReportProps {
  result: AssessmentResult;
}

export default function AuditReport({ result }: AuditReportProps) {
  const getRecommendationStyle = () => {
    switch (result.recommendation) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'REVIEW REQUIRED':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'BLOCKED':
        return 'bg-red-100 text-red-800 border-red-300';
    }
  };

  const getRecommendationIcon = () => {
    switch (result.recommendation) {
      case 'APPROVED':
        return <CheckCircle className="w-6 h-6" />;
      case 'REVIEW REQUIRED':
        return <AlertCircle className="w-6 h-6" />;
      case 'BLOCKED':
        return <AlertTriangle className="w-6 h-6" />;
    }
  };

  const handleExportPDF = () => {
    generatePDF(result);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Overall Recommendation */}
      <div className={`rounded-lg border-2 p-6 ${getRecommendationStyle()}`}>
        <div className="flex items-center gap-3 mb-2">
          {getRecommendationIcon()}
          <h2 className="text-2xl font-bold">Overall Recommendation: {result.recommendation}</h2>
        </div>
        <p className="text-sm">
          {result.recommendation === 'APPROVED' &&
            'All agents reached sufficient agreement and no veto gates were triggered. This decision can proceed with standard oversight.'}
          {result.recommendation === 'REVIEW REQUIRED' &&
            'Significant conflicts detected between agents or moderate concerns identified. Human review recommended before proceeding.'}
          {result.recommendation === 'BLOCKED' &&
            'Critical veto gates triggered. This decision requires immediate human review and cannot proceed without addressing fundamental issues.'}
        </p>
      </div>

      {/* Export Button */}
      <button
        onClick={handleExportPDF}
        className="w-full bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 flex items-center justify-center gap-2"
      >
        <Download className="w-5 h-5" />
        Export Full Report as PDF
      </button>

      {/* Veto Status */}
      {result.vetos.length > 0 && (
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h3 className="text-xl font-bold text-red-900">Veto Gates Triggered</h3>
          </div>
          <div className="space-y-4">
            {result.vetos.map((veto, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-red-200">
                <div className="font-semibold text-red-900 mb-2">
                  Gate {veto.gate}:{' '}
                  {veto.gate === 'A'
                    ? 'Consent=-1 AND Undo=-1 (irreversible coercion)'
                    : 'Help=-1 (harmful outcome)'}
                </div>
                <div className="text-sm text-gray-700 mb-2">
                  <span className="font-medium">Triggered by agents:</span>{' '}
                  {veto.agents.join(', ')}
                </div>
                <div className="text-sm text-gray-700">
                  <span className="font-medium">Affected cells:</span>{' '}
                  {veto.cells.map(c => `${c.context}×${c.domain}×${c.criterion}`).join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Conflict Summary */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Conflict Analysis</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="text-3xl font-bold text-red-600 mb-1">
              {result.conflicts.high.length}
            </div>
            <div className="text-sm text-gray-700">High Conflict Cells</div>
            <div className="text-xs text-gray-500 mt-1">
              (Severity ≥ 2: Mandatory review)
            </div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <div className="text-3xl font-bold text-yellow-600 mb-1">
              {result.conflicts.medium.length}
            </div>
            <div className="text-sm text-gray-700">Medium Conflict Cells</div>
            <div className="text-xs text-gray-500 mt-1">
              (Severity = 1: Recommended review)
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {result.agentAgreement.unanimous}
            </div>
            <div className="text-sm text-gray-700">Unanimous Cells</div>
            <div className="text-xs text-gray-500 mt-1">
              (All agents agree)
            </div>
          </div>
        </div>

        {result.conflicts.high.length > 0 && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="font-semibold text-gray-900 mb-2">High Conflict Cells:</div>
            <div className="space-y-1 text-sm">
              {result.conflicts.high.map((cell, index) => (
                <div key={index} className="text-gray-700">
                  • {cell.context} × {cell.domain} × {cell.criterion} (severity: {cell.conflictSeverity})
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Agent Agreement Statistics */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Agent Agreement Statistics</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Total Cells Assessed:</span>
            <span className="font-bold text-gray-900">27</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Unanimous Agreement:</span>
            <span className="font-bold text-green-600">
              {result.agentAgreement.unanimous} ({((result.agentAgreement.unanimous / 27) * 100).toFixed(1)}%)
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Partial Agreement:</span>
            <span className="font-bold text-yellow-600">
              {result.agentAgreement.partialAgreement} ({((result.agentAgreement.partialAgreement / 27) * 100).toFixed(1)}%)
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">High Conflict:</span>
            <span className="font-bold text-red-600">
              {result.agentAgreement.highConflict} ({((result.agentAgreement.highConflict / 27) * 100).toFixed(1)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Decision Details */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Decision Details</h3>
        <div className="space-y-3 text-sm">
          <div>
            <span className="font-semibold text-gray-700">Title:</span>
            <div className="mt-1 text-gray-900">{result.decision.title}</div>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Details:</span>
            <div className="mt-1 text-gray-900">{result.decision.details}</div>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Stakeholders:</span>
            <div className="mt-1 text-gray-900">{result.decision.stakeholders}</div>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Timeline:</span>
            <div className="mt-1 text-gray-900">{result.decision.timeline}</div>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Assessment Timestamp:</span>
            <div className="mt-1 text-gray-900">{new Date(result.timestamp).toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Audit Trail Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="font-semibold text-blue-900 mb-2">About This Assessment</h4>
        <p className="text-sm text-blue-800">
          This assessment was generated by 6 specialized AI agents, each evaluating 27 cells across the Zx3 tensor cube
          (3 contexts × 3 domains × 3 criteria). Each agent provided independent scores and detailed rationales to create
          a comprehensive audit trail. This report is designed to accelerate human review by highlighting areas of
          agreement, conflict, and critical concerns that require attention.
        </p>
      </div>
    </div>
  );
}
