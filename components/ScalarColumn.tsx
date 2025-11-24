'use client';

import { AlertTriangle, TrendingUp } from 'lucide-react';
import { ComparisonExample } from '@/utils/comparisonExamples';
import { useState } from 'react';

interface ScalarColumnProps {
  example: ComparisonExample | null;
  isLoading?: boolean;
}

export default function ScalarColumn({ example, isLoading }: ScalarColumnProps) {
  const [probability, setProbability] = useState(example?.scalarResults.probability || 2);
  const [severity, setSeverity] = useState(example?.scalarResults.severity || 2);
  const [benefit, setBenefit] = useState(example?.scalarResults.benefit || 4);
  const [showAdjustment, setShowAdjustment] = useState(false);

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 h-full">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Scalar Risk Score</h3>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  if (!example) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 h-full">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Scalar Risk Score</h3>
        <div className="text-gray-500 text-center py-12">
          <p className="mb-4">Select an example to see scalar risk assessment</p>
          <div className="text-sm text-gray-400">
            Numerical risk-benefit analysis
          </div>
        </div>
      </div>
    );
  }

  const { scalarResults } = example;

  // Use adjusted values if user has toggled adjustment mode
  const currentProb = showAdjustment ? probability : scalarResults.probability;
  const currentSev = showAdjustment ? severity : scalarResults.severity;
  const currentBen = showAdjustment ? benefit : scalarResults.benefit;

  // Calculate overall score: benefit - (probability * severity / 5)
  const riskScore = (currentProb * currentSev) / 5;
  const overallScore = currentBen - riskScore;
  const finalScore = Math.max(0, Math.min(5, overallScore)).toFixed(1);

  const getScoreColor = (score: number) => {
    if (score >= 3.5) return 'text-green-600';
    if (score >= 2.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreDecision = (score: number) => {
    if (score >= 3.5) return 'Proceed - benefits outweigh risks';
    if (score >= 2.5) return 'Proceed with caution';
    return 'Reconsider - risks may outweigh benefits';
  };

  const ScoreBar = ({ value, max = 5, color }: { value: number; max?: number; color: string }) => (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${color}`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
      <span className="text-sm font-bold w-8 text-right">{value}</span>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Scalar Risk Score</h3>
        <p className="text-sm text-gray-600">Numerical risk-benefit analysis</p>
      </div>

      {/* Interactive Toggle */}
      <div className="mb-4">
        <button
          onClick={() => {
            setShowAdjustment(!showAdjustment);
            if (!showAdjustment) {
              setProbability(scalarResults.probability);
              setSeverity(scalarResults.severity);
              setBenefit(scalarResults.benefit);
            }
          }}
          className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
        >
          <TrendingUp className="w-3 h-3" />
          {showAdjustment ? 'Reset to defaults' : 'Try adjusting parameters →'}
        </button>
      </div>

      {/* Risk Factors */}
      <div className="space-y-4 mb-6 flex-grow">
        <div className="border border-gray-200 rounded-lg p-4">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Probability of Harm (1-5)
          </label>
          {showAdjustment ? (
            <input
              type="range"
              min="1"
              max="5"
              value={probability}
              onChange={(e) => setProbability(Number(e.target.value))}
              className="w-full mb-2"
            />
          ) : null}
          <ScoreBar value={currentProb} color="bg-orange-500" />
          <p className="text-xs text-gray-500 mt-1">How likely is something to go wrong?</p>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Severity if Happens (1-5)
          </label>
          {showAdjustment ? (
            <input
              type="range"
              min="1"
              max="5"
              value={severity}
              onChange={(e) => setSeverity(Number(e.target.value))}
              className="w-full mb-2"
            />
          ) : null}
          <ScoreBar value={currentSev} color="bg-red-500" />
          <p className="text-xs text-gray-500 mt-1">How bad would the impact be?</p>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Benefit Score (1-5)
          </label>
          {showAdjustment ? (
            <input
              type="range"
              min="1"
              max="5"
              value={benefit}
              onChange={(e) => setBenefit(Number(e.target.value))}
              className="w-full mb-2"
            />
          ) : null}
          <ScoreBar value={currentBen} color="bg-green-500" />
          <p className="text-xs text-gray-500 mt-1">How valuable is this feature?</p>
        </div>

        <div className="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
          <div className="text-sm text-gray-600 mb-1">Calculation</div>
          <div className="text-xs font-mono text-gray-700 mb-2">
            Overall = Benefit - (Probability × Severity ÷ 5)
          </div>
          <div className="text-xs font-mono text-gray-600">
            = {currentBen.toFixed(1)} - ({currentProb.toFixed(1)} × {currentSev.toFixed(1)} ÷ 5) = {finalScore}
          </div>
        </div>
      </div>

      {/* Overall Score */}
      <div className="border-t pt-4 space-y-3">
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Overall Score</div>
          <div className={`text-3xl font-bold mb-2 ${getScoreColor(Number(finalScore))}`}>
            {finalScore}/5
          </div>
          <div className="text-sm font-medium text-gray-700">
            {showAdjustment ? getScoreDecision(Number(finalScore)) : scalarResults.decision}
          </div>
        </div>

        {/* What it Misses */}
        <div className="bg-red-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h4 className="font-bold text-red-900">What This Approach MISSES:</h4>
          </div>
          <ul className="space-y-2 text-xs text-red-900">
            {scalarResults.misses.map((miss, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-red-600 flex-shrink-0">✗</span>
                <span>{miss}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
