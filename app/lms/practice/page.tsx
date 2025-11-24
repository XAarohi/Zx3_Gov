'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { caseStudies } from '@/lib/lms/courseData';
import { getProgress, savePracticeScore } from '@/lib/lms/progressTracking';
import { CellScore } from '@/types/lms';
import { ArrowLeft, Target, CheckCircle2, AlertCircle } from 'lucide-react';

export default function PracticePage() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [userScores, setUserScores] = useState<CellScore[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [progress, setProgress] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setProgress(getProgress());
  }, []);

  if (!mounted) {
    return null;
  }

  const caseStudy = caseStudies.find(c => c.id === selectedCase);

  const handleScoreChange = (
    context: string,
    domain: string,
    criterion: string,
    score: number
  ) => {
    const existing = userScores.find(
      s => s.context === context && s.domain === domain && s.criterion === criterion
    );

    if (existing) {
      setUserScores(
        userScores.map(s =>
          s.context === context && s.domain === domain && s.criterion === criterion
            ? { ...s, score: score as -1 | 0 | 1 }
            : s
        )
      );
    } else {
      setUserScores([
        ...userScores,
        {
          context: context as any,
          domain: domain as any,
          criterion: criterion as any,
          score: score as -1 | 0 | 1,
          rationale: ''
        }
      ]);
    }
  };

  const handleSubmit = () => {
    if (!caseStudy) return;

    // Calculate accuracy
    let matches = 0;
    caseStudy.expertScores.forEach(expert => {
      const userScore = userScores.find(
        s =>
          s.context === expert.context &&
          s.domain === expert.domain &&
          s.criterion === expert.criterion
      );
      if (userScore && userScore.score === expert.score) {
        matches++;
      }
    });

    const accuracy = Math.round((matches / caseStudy.expertScores.length) * 100);
    savePracticeScore(caseStudy.id, accuracy);
    setProgress(getProgress());
    setShowResults(true);
  };

  const handleReset = () => {
    setUserScores([]);
    setShowResults(false);
  };

  const handleSelectCase = (caseId: string) => {
    setSelectedCase(caseId);
    setUserScores([]);
    setShowResults(false);
  };

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <header className="bg-white shadow-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <Link
              href="/lms"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
            <div className="flex items-center gap-3">
              <Target className="w-10 h-10 text-purple-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Practice Case Studies</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Apply your knowledge to real decision scenarios
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">How Practice Works</h2>
            <p className="text-gray-700 mb-4">
              Each case study presents a real decision scenario. Your task is to evaluate the decision
              across the Zx3 framework, scoring each cell from -1 to +1. Compare your assessment to
              expert ratings and learn from the differences.
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <p className="text-sm text-blue-800">
                <strong>Tip:</strong> Focus on the rationale, not just matching scores. Understanding
                <em> why </em>a cell scores a certain way is more important than the exact number.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.map(cs => {
              const bestScore = progress?.practiceExercises[cs.id];

              return (
                <button
                  key={cs.id}
                  onClick={() => handleSelectCase(cs.id)}
                  className="text-left bg-white rounded-lg shadow-md hover:shadow-xl border-2 border-gray-200 hover:border-purple-400 p-6 transition-all"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{cs.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{cs.description}</p>
                  {bestScore !== undefined && (
                    <div className={`inline-flex items-center gap-1 text-sm font-medium px-3 py-1 rounded-full ${
                      bestScore >= 80
                        ? 'bg-green-100 text-green-700'
                        : bestScore >= 60
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      <CheckCircle2 className="w-4 h-4" />
                      Best Score: {bestScore}%
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </main>
      </div>
    );
  }

  // Calculate accuracy if results are shown
  let accuracy = 0;
  if (showResults) {
    let matches = 0;
    caseStudy.expertScores.forEach(expert => {
      const userScore = userScores.find(
        s =>
          s.context === expert.context &&
          s.domain === expert.domain &&
          s.criterion === expert.criterion
      );
      if (userScore && userScore.score === expert.score) {
        matches++;
      }
    });
    accuracy = Math.round((matches / caseStudy.expertScores.length) * 100);
  }

  const contexts = ['Self', 'Other', 'System'];
  const domains = ['Governance', 'Economy', 'Culture'];
  const criteria = ['Help', 'Consent', 'Undo'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button
            onClick={() => setSelectedCase(null)}
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{caseStudy.title}</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Case Details */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Decision Scenario</h2>
          <div className="space-y-3 text-gray-700">
            <div>
              <strong>Title:</strong> {caseStudy.decision.title}
            </div>
            <div>
              <strong>Details:</strong> {caseStudy.decision.details}
            </div>
            <div>
              <strong>Stakeholders:</strong> {caseStudy.decision.stakeholders}
            </div>
            <div>
              <strong>Timeline:</strong> {caseStudy.decision.timeline}
            </div>
          </div>
        </div>

        {/* Scoring Grid */}
        {!showResults && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Score Each Cell</h2>
            <p className="text-gray-600 mb-6 text-sm">
              For each criterion, evaluate how this decision affects each Context × Domain cell.
              Score: +1 (positive), 0 (neutral), -1 (negative)
            </p>

            {criteria.map(criterion => (
              <div key={criterion} className="mb-8 last:mb-0">
                <h3 className="text-lg font-bold text-purple-600 mb-4">{criterion}</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="border-2 border-gray-300 bg-gray-50 p-2 text-left text-sm font-bold">
                          Context / Domain
                        </th>
                        {domains.map(domain => (
                          <th
                            key={domain}
                            className="border-2 border-gray-300 bg-blue-50 p-2 text-center text-sm font-bold"
                          >
                            {domain}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {contexts.map(context => (
                        <tr key={context}>
                          <td className="border-2 border-gray-300 bg-blue-50 p-2 text-sm font-bold">
                            {context}
                          </td>
                          {domains.map(domain => {
                            const userScore = userScores.find(
                              s =>
                                s.context === context &&
                                s.domain === domain &&
                                s.criterion === criterion
                            );

                            return (
                              <td key={`${context}-${domain}`} className="border-2 border-gray-300 p-2">
                                <div className="flex items-center justify-center gap-2">
                                  {[-1, 0, 1].map(score => (
                                    <button
                                      key={score}
                                      onClick={() =>
                                        handleScoreChange(context, domain, criterion, score)
                                      }
                                      className={`w-10 h-10 rounded-lg border-2 font-bold transition-all ${
                                        userScore?.score === score
                                          ? score === -1
                                            ? 'bg-red-500 border-red-600 text-white'
                                            : score === 0
                                            ? 'bg-gray-500 border-gray-600 text-white'
                                            : 'bg-green-500 border-green-600 text-white'
                                          : 'border-gray-300 bg-white hover:bg-gray-50'
                                      }`}
                                    >
                                      {score === 0 ? '0' : score}
                                    </button>
                                  ))}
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

            <div className="flex items-center justify-end gap-4 mt-6">
              <button
                onClick={handleReset}
                className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Reset All
              </button>
              <button
                onClick={handleSubmit}
                disabled={userScores.length < caseStudy.expertScores.length}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
              >
                Compare to Expert Assessment
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        {showResults && (
          <div className="space-y-6">
            <div className={`rounded-lg p-6 ${
              accuracy >= 80
                ? 'bg-green-50 border-2 border-green-300'
                : accuracy >= 60
                ? 'bg-yellow-50 border-2 border-yellow-300'
                : 'bg-red-50 border-2 border-red-300'
            }`}>
              <div className="flex items-center gap-3 mb-3">
                {accuracy >= 80 ? (
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                ) : (
                  <AlertCircle className="w-8 h-8 text-yellow-600" />
                )}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Your Score: {accuracy}%</h2>
                  <p className="text-gray-700">
                    You matched {Math.round((accuracy / 100) * caseStudy.expertScores.length)} of{' '}
                    {caseStudy.expertScores.length} expert scores
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Points</h3>
              <ul className="space-y-2">
                {caseStudy.learningPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleReset}
                className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={() => setSelectedCase(null)}
                className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors"
              >
                Choose Another Case
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
