'use client';

import { useState } from 'react';
import { HistoricalCase } from '@/types/historicalCases';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertTriangle, CheckCircle, XCircle, Info, Eye, Calendar, Users } from 'lucide-react';
import { Context, Domain, Criterion } from '@/types';

interface CaseDetailProps {
  case: HistoricalCase;
  onBack: () => void;
}

export default function CaseDetail({ case: caseData, onBack }: CaseDetailProps) {
  const [selectedCell, setSelectedCell] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'context' | 'assessment' | 'comparison'>('context');

  const getRecommendationStyle = (recommendation: string) => {
    if (recommendation === 'BLOCKED') return 'bg-red-100 border-red-500 text-red-900';
    if (recommendation === 'REVIEW REQUIRED') return 'bg-yellow-100 border-yellow-500 text-yellow-900';
    return 'bg-green-100 border-green-500 text-green-900';
  };

  const getRecommendationIcon = (recommendation: string) => {
    if (recommendation === 'BLOCKED') return <XCircle className="w-6 h-6" />;
    if (recommendation === 'REVIEW REQUIRED') return <AlertTriangle className="w-6 h-6" />;
    return <CheckCircle className="w-6 h-6" />;
  };

  // Get cell data for tensor visualization
  const getCellScore = (context: Context, domain: Domain, criterion: Criterion) => {
    const cell = caseData.zx3Assessment.tensor.find(
      c => c.context === context && c.domain === domain && c.criterion === criterion
    );
    if (!cell) return null;

    const scores = Object.values(cell.scores).map(s => s.score);
    const avgScore: number = scores.reduce((a: number, b) => a + b, 0) / scores.length;

    return {
      avgScore,
      conflictSeverity: cell.conflictSeverity,
      vetoTriggered: cell.vetoTriggered,
      cell,
    };
  };

  const getCellColor = (avgScore: number, conflictSeverity: number, vetoTriggered: boolean) => {
    if (vetoTriggered) return 'bg-purple-600 text-white border-purple-800';
    if (conflictSeverity >= 2) return 'bg-gradient-to-br from-purple-400 to-purple-700 text-white';
    if (conflictSeverity === 1) return 'bg-yellow-200 border-yellow-400';
    if (avgScore > 0.3) return 'bg-green-500 text-white';
    if (avgScore < -0.3) return 'bg-red-500 text-white';
    return 'bg-gray-200 text-gray-700';
  };

  const contexts: Context[] = ['Self', 'Other', 'System'];
  const domains: Domain[] = ['Governance', 'Economy', 'Culture'];
  const criteria: Criterion[] = ['Help', 'Consent', 'Undo'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Case Library
      </button>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{caseData.title}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{caseData.year}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Company: <strong>{caseData.company}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
              {caseData.category}
            </span>
          </div>
        </div>

        {/* Zx3 Assessment Result */}
        <div className={`border-2 rounded-lg p-6 ${getRecommendationStyle(caseData.zx3Assessment.recommendation)}`}>
          <div className="flex items-center gap-3 mb-2">
            {getRecommendationIcon(caseData.zx3Assessment.recommendation)}
            <h2 className="text-xl font-bold">
              Zx3 Would Have: {caseData.zx3Assessment.recommendation}
            </h2>
          </div>
          <p className="text-sm opacity-90">
            Based on information available at time of decision ({caseData.year})
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-lg">
        <div className="border-b border-gray-200">
          <div className="flex gap-4 px-6">
            <button
              onClick={() => setActiveTab('context')}
              className={`py-4 px-4 font-medium transition-all border-b-2 ${
                activeTab === 'context'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Decision Context (At Time)
            </button>
            <button
              onClick={() => setActiveTab('assessment')}
              className={`py-4 px-4 font-medium transition-all border-b-2 ${
                activeTab === 'assessment'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Zx3 Assessment
            </button>
            <button
              onClick={() => setActiveTab('comparison')}
              className={`py-4 px-4 font-medium transition-all border-b-2 ${
                activeTab === 'comparison'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Actual vs Zx3
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Decision Context Tab */}
          {activeTab === 'context' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <div className="flex items-start gap-2">
                  <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-blue-900 font-medium">
                      This information was available at the time of decision—no hindsight
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Decision Title</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{caseData.decisionContext.title}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{caseData.decisionContext.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Stakeholders
                </h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{caseData.decisionContext.stakeholders}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Implementation Plan</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{caseData.decisionContext.implementation}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Timeline</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{caseData.decisionContext.timeline}</p>
              </div>
            </div>
          )}

          {/* Zx3 Assessment Tab */}
          {activeTab === 'assessment' && (
            <div className="space-y-6">
              {/* Veto Gates */}
              {caseData.zx3Assessment.vetos.length > 0 && (
                <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-red-900 mb-4 flex items-center gap-2">
                    <XCircle className="w-6 h-6" />
                    Veto Gates Triggered ({caseData.zx3Assessment.vetos.length})
                  </h3>
                  {caseData.zx3Assessment.vetos.map((veto, idx) => (
                    <div key={idx} className="mb-4 last:mb-0">
                      <p className="font-medium text-red-900 mb-2">
                        Gate {veto.gate}: {veto.gate === 'A' ? 'Consent=-1 AND Undo=-1' : 'Help=-1 (Safety Agent)'}
                      </p>
                      <p className="text-sm text-red-800">
                        Agents: {veto.agents.join(', ')}
                      </p>
                      <p className="text-sm text-red-800">
                        Affected cells: {veto.cells.length}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Conflict Analysis */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Conflict Analysis</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-red-50 rounded-lg p-4">
                    <div className="text-3xl font-bold text-red-600">
                      {caseData.zx3Assessment.conflicts.high.length}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">High Conflicts</div>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="text-3xl font-bold text-yellow-600">
                      {caseData.zx3Assessment.conflicts.medium.length}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Medium Conflicts</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="text-3xl font-bold text-green-600">
                      {caseData.zx3Assessment.agentAgreement.unanimous}%
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Unanimous</div>
                  </div>
                </div>
              </div>

              {/* Tensor Grids */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Zx3 Tensor Assessment</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Click any cell to see detailed agent rationales
                </p>

                <div className="space-y-8">
                  {criteria.map(criterion => (
                    <div key={criterion}>
                      <h4 className="font-medium text-gray-900 mb-3">{criterion} Criterion</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr>
                              <th className="border border-gray-300 bg-gray-100 p-2 text-sm font-semibold"></th>
                              {domains.map(domain => (
                                <th key={domain} className="border border-gray-300 bg-gray-100 p-2 text-sm font-semibold">
                                  {domain}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {contexts.map(context => (
                              <tr key={context}>
                                <td className="border border-gray-300 bg-gray-100 p-2 text-sm font-semibold">
                                  {context}
                                </td>
                                {domains.map(domain => {
                                  const cellData = getCellScore(context, domain, criterion);
                                  if (!cellData) return <td key={domain} className="border border-gray-300 p-2">—</td>;

                                  return (
                                    <td
                                      key={domain}
                                      onClick={() => setSelectedCell(`${context}-${domain}-${criterion}`)}
                                      className={`border-2 border-gray-300 p-3 cursor-pointer hover:opacity-80 transition-all ${getCellColor(
                                        cellData.avgScore,
                                        cellData.conflictSeverity,
                                        cellData.vetoTriggered
                                      )}`}
                                    >
                                      <div className="text-center">
                                        <div className="text-sm font-bold">
                                          {cellData.avgScore.toFixed(1)}
                                        </div>
                                        {cellData.vetoTriggered && (
                                          <div className="text-xs mt-1">⚠️ VETO</div>
                                        )}
                                        {cellData.conflictSeverity >= 2 && (
                                          <div className="text-xs mt-1">High Conflict</div>
                                        )}
                                      </div>
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="mt-6 bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Legend</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-green-500 rounded"></div>
                      <span>Beneficial (+)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-200 rounded"></div>
                      <span>Neutral (0)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-red-500 rounded"></div>
                      <span>Harmful (-)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-yellow-200 rounded border-2 border-yellow-400"></div>
                      <span>Medium Conflict</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-700 rounded"></div>
                      <span>High Conflict</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Comparison Tab */}
          {activeTab === 'comparison' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Actual Review */}
                <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-red-900 mb-4 flex items-center gap-2">
                    <XCircle className="w-6 h-6" />
                    Actual Review Process
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-red-900 mb-2">Process</h4>
                      <p className="text-sm text-red-800 bg-red-100 p-3 rounded">
                        {caseData.actualReview.process}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-red-900 mb-2">Outcome</h4>
                      <p className="text-sm text-red-800 bg-red-100 p-3 rounded font-medium">
                        {caseData.actualReview.outcome}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-red-900 mb-2">What Was Missed</h4>
                      <ul className="space-y-2">
                        {caseData.actualReview.whatMissed.map((item, idx) => (
                          <li key={idx} className="text-sm text-red-800 bg-red-100 p-2 rounded flex items-start gap-2">
                            <span className="text-red-600 mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Zx3 Assessment */}
                <div className={`border-2 rounded-lg p-6 ${
                  caseData.zx3Assessment.recommendation === 'BLOCKED'
                    ? 'bg-red-50 border-red-500'
                    : 'bg-yellow-50 border-yellow-500'
                }`}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    {getRecommendationIcon(caseData.zx3Assessment.recommendation)}
                    Zx3 Would Have Caught
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Recommendation</h4>
                      <p className="text-sm font-bold bg-white p-3 rounded">
                        {caseData.zx3Assessment.recommendation}
                      </p>
                    </div>

                    {caseData.zx3Assessment.vetos.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Veto Gates</h4>
                        <p className="text-sm bg-white p-3 rounded">
                          {caseData.zx3Assessment.vetos.length} veto gate(s) triggered
                        </p>
                      </div>
                    )}

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Detection Mechanisms</h4>
                      <ul className="space-y-2">
                        <li className="text-sm bg-white p-2 rounded">
                          High conflicts: {caseData.zx3Assessment.conflicts.high.length} cells
                        </li>
                        <li className="text-sm bg-white p-2 rounded">
                          Medium conflicts: {caseData.zx3Assessment.conflicts.medium.length} cells
                        </li>
                        <li className="text-sm bg-white p-2 rounded">
                          Agent agreement: {caseData.zx3Assessment.agentAgreement.unanimous}% unanimous
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Aftermath (Context Only) */}
              <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-6">
                <div className="flex items-start gap-2 mb-4">
                  <Eye className="w-5 h-5 text-gray-600 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      What Happened Later (For Context Only)
                    </h3>
                    <p className="text-sm text-gray-600 italic">
                      This information was NOT available at decision time and was NOT used in Zx3 assessment
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Public Disclosure</h4>
                    <p className="text-sm text-gray-700">{caseData.aftermath.publicDisclosure}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Consequences</h4>
                    <ul className="space-y-1">
                      {caseData.aftermath.consequences.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-gray-500">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Regulatory Actions</h4>
                    <p className="text-sm text-gray-700">{caseData.aftermath.regulatory}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cell Detail Modal */}
      {selectedCell && (() => {
        const [context, domain, criterion] = selectedCell.split('-') as [Context, Domain, Criterion];
        const cell = caseData.zx3Assessment.tensor.find(
          c => c.context === context && c.domain === domain && c.criterion === criterion
        );

        if (!cell) return null;

        return (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedCell(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {context} / {domain} / {criterion}
              </h3>

              <div className="space-y-4">
                {Object.entries(cell.scores).map(([agent, scoreData]) => (
                  <div key={agent} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{agent} Agent</h4>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-bold ${
                          scoreData.score === 1
                            ? 'bg-green-100 text-green-700'
                            : scoreData.score === -1
                            ? 'bg-red-100 text-red-700'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {scoreData.score > 0 ? '+' : ''}{scoreData.score}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{scoreData.rationale}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setSelectedCell(null)}
                className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        );
      })()}
    </motion.div>
  );
}
