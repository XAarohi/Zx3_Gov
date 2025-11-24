'use client';

import { useState } from 'react';
import DecisionForm from '@/components/DecisionForm';
import TensorGrid from '@/components/TensorGrid';
import AuditReport from '@/components/AuditReport';
import { DecisionInput, AssessmentResult, CRITERIA } from '@/types';
import { Sparkles, ChevronDown, ChevronUp, Calculator } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showTensors, setShowTensors] = useState(true);

  const handleSubmit = async (decision: DecisionInput) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/assess', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(decision),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || 'Assessment failed');
      }

      const data: AssessmentResult = await response.json();
      setResult(data);

      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      console.error('Assessment error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-10 h-10 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Zx3 Decision Assessment</h1>
              <p className="text-sm text-gray-600 mt-1">
                Multi-agent AI system for ethical decision analysis using the Zx3 tensor cube framework
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">How It Works</h2>
          <div className="text-gray-700 space-y-2 text-sm">
            <p>
              This tool uses <strong>6 specialized AI agents</strong> to independently assess your decision across a
              3-dimensional framework (3×3×3 = 27 evaluation points):
            </p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li><strong>Contexts:</strong> Self (individual), Other (interpersonal), System (institutional)</li>
              <li><strong>Domains:</strong> Governance, Economy, Culture</li>
              <li><strong>Criteria:</strong> Help (beneficial), Consent (autonomous), Undo (reversible)</li>
            </ul>
            <p className="mt-3">
              Each agent evaluates all 27 cells and provides scores (-1/0/+1) with detailed rationales.
              The system automatically detects conflicts and applies <strong>veto gates</strong> to block harmful decisions.
            </p>
          </div>
        </div>

        {/* ROI Calculator Link */}
        <Link href="/roi" className="block mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg shadow-lg p-6 border-2 border-green-200 hover:border-green-400 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-green-600 rounded-full p-3">
                  <Calculator className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Calculate ROI for Your Organization
                  </h3>
                  <p className="text-sm text-gray-600">
                    See how much Zx3 can save while improving coverage and creating jobs
                  </p>
                </div>
              </div>
              <div className="text-green-600 font-semibold">
                Open Calculator →
              </div>
            </div>
          </div>
        </Link>

        {/* Decision Form */}
        <DecisionForm onSubmit={handleSubmit} isLoading={isLoading} />

        {/* Error Display */}
        {error && (
          <div className="mt-8 bg-red-50 border-2 border-red-300 rounded-lg p-6">
            <h3 className="text-lg font-bold text-red-900 mb-2">Assessment Error</h3>
            <p className="text-red-700">{error}</p>
            <p className="text-sm text-red-600 mt-2">
              Please check your API key in the .env file and try again.
            </p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="mt-8 bg-blue-50 border-2 border-blue-300 rounded-lg p-8">
            <div className="flex flex-col items-center justify-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
              <h3 className="text-lg font-bold text-blue-900 mb-2">Running Multi-Agent Assessment...</h3>
              <p className="text-blue-700 text-center max-w-md">
                6 specialized AI agents are independently evaluating your decision across 27 cells.
                This typically takes 30-60 seconds.
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && (
          <div id="results" className="mt-8 space-y-8">
            {/* Audit Report */}
            <AuditReport result={result} />

            {/* Tensor Visualizations */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <button
                onClick={() => setShowTensors(!showTensors)}
                className="w-full flex items-center justify-between text-left mb-4"
              >
                <h2 className="text-2xl font-bold text-gray-900">Detailed Tensor Assessments</h2>
                {showTensors ? (
                  <ChevronUp className="w-6 h-6 text-gray-600" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-600" />
                )}
              </button>

              {showTensors && (
                <div className="space-y-8">
                  <p className="text-gray-600 text-sm mb-6">
                    Click any cell to see all 6 agent assessments and detailed rationales.
                    Purple cells indicate agent disagreement.
                  </p>

                  {CRITERIA.map((criterion) => (
                    <div key={criterion} className="border-t border-gray-200 pt-6 first:border-t-0 first:pt-0">
                      <TensorGrid cells={result.tensor} criterion={criterion} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Items */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Next Steps</h3>
              <div className="space-y-2 text-sm text-gray-700">
                {result.recommendation === 'BLOCKED' && (
                  <>
                    <p className="font-semibold text-red-700">⛔ This decision is BLOCKED:</p>
                    <ul className="list-disc list-inside ml-4">
                      <li>Review all veto gate violations above</li>
                      <li>Address fundamental issues identified by agents</li>
                      <li>Consult stakeholders about concerns raised</li>
                      <li>Redesign the decision to address critical harms</li>
                    </ul>
                  </>
                )}
                {result.recommendation === 'REVIEW REQUIRED' && (
                  <>
                    <p className="font-semibold text-yellow-700">⚠️ This decision requires human review:</p>
                    <ul className="list-disc list-inside ml-4">
                      <li>Examine high-conflict cells in detail</li>
                      <li>Consult with domain experts on disputed areas</li>
                      <li>Consider modifications to address concerns</li>
                      <li>Document rationale for proceeding despite conflicts</li>
                    </ul>
                  </>
                )}
                {result.recommendation === 'APPROVED' && (
                  <>
                    <p className="font-semibold text-green-700">✅ This decision can proceed:</p>
                    <ul className="list-disc list-inside ml-4">
                      <li>Export PDF for documentation and audit trail</li>
                      <li>Share report with relevant stakeholders</li>
                      <li>Implement with standard oversight procedures</li>
                      <li>Monitor outcomes and gather feedback</li>
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>
            Zx3 Decision Assessment Tool • Powered by Claude Sonnet 4.5 via Anthropic API
          </p>
          <p className="mt-2">
            Multi-agent framework for ethical decision analysis • Veto-first approach to governance
          </p>
        </div>
      </footer>
    </div>
  );
}
