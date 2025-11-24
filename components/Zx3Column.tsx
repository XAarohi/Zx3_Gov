'use client';

import { CheckCircle, XCircle, AlertCircle, ShieldAlert, Users, Target } from 'lucide-react';
import { ComparisonExample } from '@/utils/comparisonExamples';
import { AssessmentResult } from '@/types';
import { useState } from 'react';

interface Zx3ColumnProps {
  example: ComparisonExample | null;
  assessmentResult: AssessmentResult | null;
  isLoading: boolean;
  onRunAssessment: () => void;
}

export default function Zx3Column({ example, assessmentResult, isLoading, onRunAssessment }: Zx3ColumnProps) {
  const [showDetails, setShowDetails] = useState(false);

  if (!example) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 h-full">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Zx3 Multi-Agent Assessment</h3>
        <div className="text-gray-500 text-center py-12">
          <p className="mb-4">Select an example to run Zx3 assessment</p>
          <div className="text-sm text-gray-400">
            6-agent ethical analysis with conflict detection
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 h-full">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Zx3 Multi-Agent Assessment</h3>
        <div className="flex flex-col items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mb-4"></div>
          <p className="text-sm text-gray-600">Running 6-agent assessment...</p>
          <p className="text-xs text-gray-500 mt-2">This may take 30-60 seconds</p>
        </div>
      </div>
    );
  }

  if (!assessmentResult) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Zx3 Multi-Agent Assessment</h3>

        <div className="flex-grow flex flex-col justify-center">
          <div className="bg-emerald-50 rounded-lg p-6 mb-6">
            <h4 className="font-bold text-emerald-900 mb-3">Expected Outcome:</h4>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-bold mb-3 ${
              example.expectedZx3.outcome === 'BLOCKED'
                ? 'bg-red-100 text-red-800'
                : example.expectedZx3.outcome === 'REVIEW REQUIRED'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-green-100 text-green-800'
            }`}>
              {example.expectedZx3.outcome}
            </div>
            <p className="text-sm text-gray-700 mb-4">{example.expectedZx3.reason}</p>

            <div className="border-t border-emerald-200 pt-3 mt-3">
              <h5 className="text-sm font-bold text-emerald-900 mb-2">What Zx3 Will Catch:</h5>
              <ul className="space-y-1.5 text-xs text-emerald-900">
                {example.expectedZx3.catches.map((catch_item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-emerald-600 flex-shrink-0 mt-0.5">✓</span>
                    <span>{catch_item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={onRunAssessment}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Target className="w-5 h-5" />
            Run Full Zx3 Assessment
          </button>
          <p className="text-xs text-gray-500 text-center mt-2">
            6 AI agents will analyze this decision across 27 ethical dimensions
          </p>
        </div>
      </div>
    );
  }

  // Show actual assessment results
  const { recommendation, vetos, conflicts, agentAgreement } = assessmentResult;

  const getRecommendationReasoning = () => {
    switch (recommendation) {
      case 'APPROVED':
        return 'All agents reached sufficient agreement and no veto gates were triggered. This decision can proceed with standard oversight.';
      case 'REVIEW REQUIRED':
        return 'Significant conflicts detected between agents or moderate concerns identified. Human review recommended before proceeding.';
      case 'BLOCKED':
        return 'Critical veto gates triggered. This decision requires immediate human review and cannot proceed without addressing fundamental issues.';
      default:
        return '';
    }
  };

  const getRecommendationColor = () => {
    switch (recommendation) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'REVIEW REQUIRED':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'BLOCKED':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getRecommendationIcon = () => {
    switch (recommendation) {
      case 'APPROVED':
        return <CheckCircle className="w-6 h-6" />;
      case 'REVIEW REQUIRED':
        return <AlertCircle className="w-6 h-6" />;
      case 'BLOCKED':
        return <XCircle className="w-6 h-6" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Zx3 Multi-Agent Assessment</h3>
        <p className="text-sm text-gray-600">6-agent ethical analysis</p>
      </div>

      {/* Overall Recommendation */}
      <div className={`border-2 rounded-lg p-4 mb-4 ${getRecommendationColor()}`}>
        <div className="flex items-center gap-3 mb-2">
          {getRecommendationIcon()}
          <span className="text-xl font-bold">{recommendation}</span>
        </div>
        <p className="text-sm">{getRecommendationReasoning()}</p>
      </div>

      {/* Veto Gates */}
      {vetos && vetos.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            <h4 className="font-bold text-red-900">Veto Gates Triggered:</h4>
          </div>
          {vetos.map((veto, index) => (
            <div key={index} className="mb-3 last:mb-0">
              <div className="font-semibold text-sm text-red-900 mb-1">
                Gate {veto.gate}:{' '}
                {veto.gate === 'A'
                  ? 'Consent=-1 AND Undo=-1 (irreversible coercion)'
                  : 'Help=-1 (harmful outcome)'}
              </div>
              <div className="text-xs text-red-700">
                Triggered by: {veto.agents.join(', ')}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Conflict Analysis */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-5 h-5 text-gray-600" />
          <h4 className="font-bold text-gray-900">Agent Conflict Analysis:</h4>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-2xl font-bold text-red-600">{conflicts.high.length}</div>
            <div className="text-xs text-gray-600">High Conflict</div>
            <div className="text-xs text-gray-500">(Agents disagree)</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-600">{conflicts.medium.length}</div>
            <div className="text-xs text-gray-600">Medium Conflict</div>
            <div className="text-xs text-gray-500">(Some variance)</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{agentAgreement.unanimous}</div>
            <div className="text-xs text-gray-600">Unanimous</div>
            <div className="text-xs text-gray-500">(All agree)</div>
          </div>
        </div>
      </div>

      {/* What Zx3 Caught */}
      <div className="bg-emerald-50 rounded-lg p-4 flex-grow">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <h4 className="font-bold text-emerald-900">What Zx3 CAUGHT:</h4>
        </div>
        <ul className="space-y-2 text-xs text-emerald-900">
          {example.expectedZx3.catches.map((catch_item, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-emerald-600 flex-shrink-0">✓</span>
              <span>{catch_item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* View Full Report Button */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="mt-4 text-sm text-emerald-600 hover:text-emerald-700 font-medium text-center"
      >
        {showDetails ? '← Hide' : 'View full tensor analysis →'}
      </button>
    </div>
  );
}
