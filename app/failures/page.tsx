'use client';

import { useState } from 'react';
import { historicalCases } from '@/utils/historicalCasesSimple';
import { HistoricalCase } from '@/types/historicalCases';
import CaseLibrary from '@/components/failures/CaseLibrary';
import CaseDetail from '@/components/failures/CaseDetail';
import AggregateStats from '@/components/failures/AggregateStats';
import { AlertTriangle } from 'lucide-react';

export default function HistoricalFailuresPage() {
  const [selectedCase, setSelectedCase] = useState<HistoricalCase | null>(null);
  const [view, setView] = useState<'overview' | 'detail'>('overview');

  const handleCaseSelect = (caseData: HistoricalCase) => {
    setSelectedCase(caseData);
    setView('detail');
  };

  const handleBackToOverview = () => {
    setView('overview');
    setSelectedCase(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Zx3 Validation on Historical Tech Failures
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Retroactive assessment of 5 major tech failures using only information available at the time of decision—no hindsight bias
          </p>
        </div>

        {/* Critical Fairness Disclaimer */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-lg shadow-md">
          <div className="flex items-start">
            <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                Fairness & Rigor Notice
              </h3>
              <p className="text-yellow-800 mb-2">
                <strong>All Zx3 assessments use ONLY information that was available at the time of the original decision.</strong>
              </p>
              <p className="text-yellow-700 text-sm">
                No hindsight. No information revealed after deployment. This prevents accusations of cherry-picking or ad-hoc reasoning. Each assessment demonstrates what the Zx3 framework would have flagged BEFORE the failure occurred, ensuring academic rigor and fairness.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        {view === 'overview' ? (
          <>
            {/* Aggregate Statistics */}
            <AggregateStats cases={historicalCases} />

            {/* Case Library */}
            <CaseLibrary cases={historicalCases} onSelectCase={handleCaseSelect} />
          </>
        ) : (
          selectedCase && (
            <CaseDetail case={selectedCase} onBack={handleBackToOverview} />
          )
        )}
      </div>
    </div>
  );
}
