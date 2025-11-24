'use client';

import { useState } from 'react';
import { ArrowLeft, Zap, FileText } from 'lucide-react';
import Link from 'next/link';
import ChecklistColumn from '@/components/ChecklistColumn';
import ScalarColumn from '@/components/ScalarColumn';
import Zx3Column from '@/components/Zx3Column';
import ComparisonTable from '@/components/ComparisonTable';
import CriticalInsights from '@/components/CriticalInsights';
import { comparisonExamples, ComparisonExample } from '@/utils/comparisonExamples';
import { AssessmentResult } from '@/types';

export default function ComparisonPage() {
  const [selectedExample, setSelectedExample] = useState<ComparisonExample | null>(null);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [isAssessing, setIsAssessing] = useState(false);
  const [showInsights, setShowInsights] = useState(false);

  const handleExampleSelect = (exampleId: string) => {
    const example = comparisonExamples.find(ex => ex.id === exampleId);
    setSelectedExample(example || null);
    setAssessmentResult(null); // Reset assessment when changing examples
  };

  const runZx3Assessment = async () => {
    if (!selectedExample) return;

    setIsAssessing(true);
    try {
      const response = await fetch('/api/assess', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          decision: {
            title: selectedExample.title,
            details: selectedExample.description,
            stakeholders: selectedExample.stakeholders,
            timeline: selectedExample.timeline,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Assessment failed');
      }

      const result = await response.json();
      setAssessmentResult(result);
    } catch (error) {
      console.error('Assessment error:', error);
      alert('Assessment failed. Please try again.');
    } finally {
      setIsAssessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white hover:text-blue-100 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Main Assessment</span>
          </Link>
          <h1 className="text-4xl font-bold mb-3">
            Zx3 vs. Traditional Methods: Side-by-Side Comparison
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl">
            See how Zx3's multi-agent approach catches critical ethical issues that traditional
            checklists and risk scores routinely miss.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Example Selector */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-800">Select a Decision Scenario</h2>
          </div>
          <p className="text-gray-600 mb-4 text-sm">
            Choose one of these real-world-inspired scenarios to see how different assessment methods evaluate it:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {comparisonExamples.map((example) => (
              <button
                key={example.id}
                onClick={() => handleExampleSelect(example.id)}
                className={`text-left p-4 rounded-lg border-2 transition-all ${
                  selectedExample?.id === example.id
                    ? 'border-blue-600 bg-blue-50 shadow-md'
                    : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                }`}
              >
                <h3 className="font-bold text-gray-800 mb-2">{example.title}</h3>
                <p className="text-xs text-gray-600 line-clamp-3">{example.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    Expected: <strong className={
                      example.expectedZx3.outcome === 'BLOCKED' ? 'text-red-600' :
                      example.expectedZx3.outcome === 'REVIEW REQUIRED' ? 'text-yellow-600' :
                      'text-green-600'
                    }>{example.expectedZx3.outcome}</strong>
                  </span>
                  {selectedExample?.id === example.id && (
                    <Zap className="w-4 h-4 text-blue-600" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {selectedExample && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-2">Selected Decision:</h3>
              <p className="text-sm text-gray-700 mb-2">{selectedExample.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-600">
                <div>
                  <strong>Stakeholders:</strong> {selectedExample.stakeholders}
                </div>
                <div>
                  <strong>Timeline:</strong> {selectedExample.timeline}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Three-Column Comparison */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Assessment Methods Comparison</h2>
            {selectedExample && assessmentResult && (
              <button
                onClick={() => setShowInsights(!showInsights)}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                {showInsights ? 'Hide Insights ↑' : 'Show Critical Insights ↓'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <ChecklistColumn example={selectedExample} />
            <ScalarColumn example={selectedExample} />
            <Zx3Column
              example={selectedExample}
              assessmentResult={assessmentResult}
              isLoading={isAssessing}
              onRunAssessment={runZx3Assessment}
            />
          </div>

          {selectedExample && !assessmentResult && !isAssessing && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-lg p-6 text-center">
              <p className="text-yellow-900 font-medium mb-2">
                👆 Notice how the traditional methods already show their results?
              </p>
              <p className="text-yellow-800 text-sm">
                That's because they use simple rules and formulas. Zx3 requires actual AI analysis to detect
                the nuanced conflicts and interactions they miss. Click "Run Full Zx3 Assessment" to see the difference.
              </p>
            </div>
          )}
        </div>

        {/* Critical Insights (shown after assessment) */}
        {showInsights && selectedExample && assessmentResult && (
          <div className="mb-8 animate-fadeIn">
            <CriticalInsights selectedExample={selectedExample.id} />
          </div>
        )}

        {/* Feature Comparison Table */}
        <div className="mb-8">
          <ComparisonTable />
        </div>

        {/* Always show insights at bottom */}
        {!showInsights && (
          <div className="mb-8">
            <CriticalInsights />
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Try Zx3 on Your Own Decisions?</h2>
          <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
            Move beyond simple checklists and risk scores. Get comprehensive multi-agent analysis
            that catches the issues traditional methods miss.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-white text-emerald-600 font-bold py-3 px-8 rounded-lg hover:bg-emerald-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Try Full Zx3 Assessment
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-emerald-700 text-white font-bold py-3 px-8 rounded-lg hover:bg-emerald-800 transition-colors"
            >
              ↑ Back to Top
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
