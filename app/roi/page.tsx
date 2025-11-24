'use client';

import { useState, useEffect } from 'react';
import { ROIInputs } from '@/types/roi';
import { calculateROI } from '@/utils/roiCalculations';
import { exportROIToPDF } from '@/utils/pdfExport';
import {
  saveInputsToLocalStorage,
  loadInputsFromLocalStorage,
} from '@/utils/localStorage';
import ROIInputForm from '@/components/ROIInputForm';
import ROIResults from '@/components/ROIResults';
import { Calculator, ArrowLeft, Info } from 'lucide-react';
import Link from 'next/link';

const DEFAULT_INPUTS: ROIInputs = {
  orgSize: 'medium',
  decisionsPerYear: 800,
  currentProcess: 'adhoc',
  costPerReview: 500,
  industry: 'tech_ai',
};

export default function ROICalculatorPage() {
  const [inputs, setInputs] = useState<ROIInputs>(DEFAULT_INPUTS);
  const [showResults, setShowResults] = useState(false);

  // Load saved inputs from localStorage on mount
  useEffect(() => {
    const savedInputs = loadInputsFromLocalStorage();
    if (savedInputs) {
      setInputs(savedInputs);
      setShowResults(true);
    }
  }, []);

  // Save inputs to localStorage whenever they change
  useEffect(() => {
    if (showResults) {
      saveInputsToLocalStorage(inputs);
    }
  }, [inputs, showResults]);

  const calculation = calculateROI(inputs);

  const handleInputChange = (newInputs: ROIInputs) => {
    setInputs(newInputs);
    setShowResults(true);
  };

  const handleExportPDF = () => {
    exportROIToPDF(calculation);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calculator className="w-10 h-10 text-green-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Zx3 ROI Calculator</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Calculate the return on investment for implementing Zx3 in your organization
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Assessment</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">About This Calculator</h2>
              <div className="text-gray-700 space-y-2 text-sm">
                <p>
                  This calculator helps you understand the financial and operational impact of
                  implementing Zx3 for ethical decision review in your organization.
                </p>
                <p>
                  <strong>How it works:</strong> Zx3 automatically screens 100% of decisions using
                  AI-powered multi-agent assessment, then flags ~20% for human review by certified
                  reviewers. This creates a more thorough, efficient, and cost-effective review
                  process compared to traditional ethics boards.
                </p>
                <p className="text-xs text-gray-600 mt-3">
                  <strong>Note:</strong> All calculations are transparent and based on conservative
                  estimates from real-world implementations. Hover over any metric to see the
                  formula. Risk calculations reference major AI incidents like Cambridge Analytica
                  ($5B fine) and algorithmic bias settlements ($1M-10M average).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <ROIInputForm inputs={inputs} onChange={handleInputChange} />

        {/* Results */}
        {showResults && (
          <div className="mt-8">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your ROI Analysis</h2>
              <p className="text-sm text-gray-600">
                Based on your inputs, here's what Zx3 can deliver for your organization
              </p>
            </div>
            <ROIResults calculation={calculation} onExportPDF={handleExportPDF} />
          </div>
        )}

        {/* Comparison to Hiring More Staff */}
        {showResults && (
          <div className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Comparison: Hiring More Ethics Staff
            </h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p>
                To achieve 100% coverage with traditional human review at{' '}
                <strong>${inputs.costPerReview}</strong> per decision:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>
                  Would cost: <strong>${(inputs.decisionsPerYear * inputs.costPerReview).toLocaleString()}</strong> per
                  year
                </li>
                <li>
                  Would need:{' '}
                  <strong>{Math.ceil(inputs.decisionsPerYear / 500)} full-time ethicists</strong> at
                  ~$120k each
                </li>
                <li>
                  Total staff cost:{' '}
                  <strong>${(Math.ceil(inputs.decisionsPerYear / 500) * 120000).toLocaleString()}</strong>
                </li>
              </ul>
              <p className="mt-3 font-semibold text-purple-900">
                Conclusion: Zx3 + certified reviewers = better coverage, lower cost, and creates{' '}
                {calculation.jobsCreated.total} accessible jobs instead of requiring {Math.ceil(inputs.decisionsPerYear / 500)} highly specialized ethicists
              </p>
            </div>
          </div>
        )}

        {/* How Zx3 Works */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">How Zx3 Creates Value</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl mb-2">🤖</div>
              <h4 className="font-semibold text-gray-900 mb-2">Automated Screening</h4>
              <p className="text-sm text-gray-600">
                AI agents evaluate 100% of decisions across 27 criteria using the Zx3 tensor
                framework. Cost: $2 per decision (API + infrastructure).
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">👥</div>
              <h4 className="font-semibold text-gray-900 mb-2">Human Expertise</h4>
              <p className="text-sm text-gray-600">
                Certified reviewers handle ~20% of cases flagged for conflicts or complexity.
                Structured reviews are faster and more consistent than ad-hoc processes.
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">📊</div>
              <h4 className="font-semibold text-gray-900 mb-2">Complete Audit Trail</h4>
              <p className="text-sm text-gray-600">
                Every decision gets documented with multi-agent analysis, conflict detection, and
                rationales. Perfect for compliance, accountability, and learning.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>Zx3 ROI Calculator • Part of the Zx3 Decision Assessment Platform</p>
          <p className="mt-2">
            All calculations use conservative estimates • Sources cited in methodology section
          </p>
        </div>
      </footer>
    </div>
  );
}
