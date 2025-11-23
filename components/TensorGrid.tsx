'use client';

import { useState } from 'react';
import { TensorCell, Criterion, CONTEXTS, DOMAINS, AGENTS, AgentType } from '@/types';
import { AlertTriangle, Shield, Info } from 'lucide-react';

interface TensorGridProps {
  cells: TensorCell[];
  criterion: Criterion;
}

function getValenceColor(score: number): string {
  if (score === -1) return 'bg-red-600';
  if (score === 0) return 'bg-yellow-500';
  return 'bg-green-600';
}

function getConflictColor(severity: number): string {
  if (severity === 0) return '';
  if (severity === 1) return 'bg-gradient-to-br from-purple-400 to-purple-600';
  return 'bg-gradient-to-br from-purple-600 to-purple-900';
}

function getCellBackgroundColor(cell: TensorCell): string {
  if (cell.conflictSeverity > 0) {
    return getConflictColor(cell.conflictSeverity);
  }
  // Get unanimous score
  const scores = Object.values(cell.scores).map(s => s.score);
  return getValenceColor(scores[0]);
}

export default function TensorGrid({ cells, criterion }: TensorGridProps) {
  const [selectedCell, setSelectedCell] = useState<TensorCell | null>(null);

  const criterionCells = cells.filter(c => c.criterion === criterion);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-xl font-bold text-gray-900">{criterion} Assessment</h3>
        {criterion === 'Help' && <Shield className="w-5 h-5 text-blue-600" />}
        {criterion === 'Consent' && <Info className="w-5 h-5 text-purple-600" />}
        {criterion === 'Undo' && <AlertTriangle className="w-5 h-5 text-orange-600" />}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 bg-gray-100 p-2 text-sm font-semibold">Context / Domain</th>
              {DOMAINS.map(domain => (
                <th key={domain} className="border border-gray-300 bg-gray-100 p-2 text-sm font-semibold">
                  {domain}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CONTEXTS.map(context => (
              <tr key={context}>
                <td className="border border-gray-300 bg-gray-100 p-2 font-semibold text-sm">
                  {context}
                </td>
                {DOMAINS.map(domain => {
                  const cell = criterionCells.find(
                    c => c.context === context && c.domain === domain
                  );
                  if (!cell) return <td key={domain} className="border border-gray-300 p-2">-</td>;

                  const scores = Object.values(cell.scores).map(s => s.score);
                  const sumScores = scores.reduce((a: number, b) => a + b, 0);
                  const avgScore = (sumScores / scores.length).toFixed(1);

                  return (
                    <td
                      key={domain}
                      className="border border-gray-300 p-0 cursor-pointer hover:ring-2 hover:ring-blue-500 relative group"
                      onClick={() => setSelectedCell(cell)}
                    >
                      <div className={`${getCellBackgroundColor(cell)} h-24 flex flex-col items-center justify-center text-white font-bold`}>
                        <div className="text-2xl">{avgScore}</div>
                        {cell.conflictSeverity > 0 && (
                          <div className="text-xs mt-1 bg-black bg-opacity-30 px-2 py-1 rounded">
                            Conflict: {cell.conflictSeverity}
                          </div>
                        )}
                        {cell.vetoTriggered && (
                          <div className="absolute top-1 right-1">
                            <AlertTriangle className="w-4 h-4 text-yellow-300" />
                          </div>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all pointer-events-none"></div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cell Detail Modal */}
      {selectedCell && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedCell(null)}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {selectedCell.context} × {selectedCell.domain} × {selectedCell.criterion}
                  </h3>
                  <div className="mt-2 flex gap-4 text-sm">
                    <div>
                      <span className="font-semibold">Conflict Severity:</span>{' '}
                      <span className={`font-bold ${selectedCell.conflictSeverity >= 2 ? 'text-red-600' : selectedCell.conflictSeverity === 1 ? 'text-yellow-600' : 'text-green-600'}`}>
                        {selectedCell.conflictSeverity === 0 ? 'None (Unanimous)' : selectedCell.conflictSeverity === 1 ? 'Medium' : 'High'}
                      </span>
                    </div>
                    {selectedCell.vetoTriggered && (
                      <div className="flex items-center gap-1 text-red-600 font-semibold">
                        <AlertTriangle className="w-4 h-4" />
                        Veto Triggered
                      </div>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCell(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Agent Assessments</h4>
                <div className="space-y-4">
                  {AGENTS.map((agentType: AgentType) => {
                    const assessment = selectedCell.scores[agentType];
                    return (
                      <div key={agentType} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-semibold text-gray-900">{agentType} Agent</div>
                          <div className={`px-3 py-1 rounded-full text-white font-bold ${getValenceColor(assessment.score)}`}>
                            {assessment.score > 0 ? '+' : ''}{assessment.score}
                          </div>
                        </div>
                        <div className="text-sm text-gray-700 leading-relaxed">
                          {assessment.rationale}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="flex gap-6 text-sm bg-gray-50 p-4 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-600 rounded"></div>
          <span>+1 (Beneficial)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span>0 (Neutral/Stable)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-600 rounded"></div>
          <span>-1 (Harmful)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-purple-400 to-purple-900 rounded"></div>
          <span>Conflict (Click for details)</span>
        </div>
      </div>
    </div>
  );
}
