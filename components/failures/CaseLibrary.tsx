'use client';

import { useState } from 'react';
import { HistoricalCase } from '@/types/historicalCases';
import { motion } from 'framer-motion';
import { Building2, Calendar, Tag, ChevronRight, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface CaseLibraryProps {
  cases: HistoricalCase[];
  onSelectCase: (caseData: HistoricalCase) => void;
}

export default function CaseLibrary({ cases, onSelectCase }: CaseLibraryProps) {
  const [filter, setFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'year' | 'company'>('year');

  // Get unique categories
  const categories = ['all', ...Array.from(new Set(cases.map(c => c.category)))];

  // Filter and sort cases
  const filteredCases = cases
    .filter(c => filter === 'all' || c.category === filter)
    .sort((a, b) => {
      if (sortBy === 'year') return a.year.localeCompare(b.year);
      return a.company.localeCompare(b.company);
    });

  const getRecommendationIcon = (recommendation: string) => {
    if (recommendation === 'BLOCKED') return <XCircle className="w-5 h-5 text-red-600" />;
    if (recommendation === 'REVIEW REQUIRED') return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
    return <CheckCircle className="w-5 h-5 text-green-600" />;
  };

  const getRecommendationColor = (recommendation: string) => {
    if (recommendation === 'BLOCKED') return 'border-red-500 bg-red-50';
    if (recommendation === 'REVIEW REQUIRED') return 'border-yellow-500 bg-yellow-50';
    return 'border-green-500 bg-green-50';
  };

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Case Library</h2>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === cat
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All Cases' : cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'year' | 'company')}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="year">Year</option>
              <option value="company">Company</option>
            </select>
          </div>
        </div>
      </div>

      {/* Case Cards */}
      <div className="grid grid-cols-1 gap-6">
        {filteredCases.map((caseData, index) => (
          <motion.div
            key={caseData.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelectCase(caseData)}
            className={`bg-white rounded-lg shadow-lg p-6 border-l-4 cursor-pointer hover:shadow-xl transition-all ${getRecommendationColor(
              caseData.zx3Assessment.recommendation
            )}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {caseData.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Building2 className="w-4 h-4" />
                        <span>{caseData.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{caseData.year}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Tag className="w-4 h-4" />
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {caseData.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decision Context Summary */}
                <div className="mb-4">
                  <p className="text-sm text-gray-700 line-clamp-2">
                    <strong>Decision:</strong> {caseData.decisionContext.description}
                  </p>
                </div>

                {/* Comparison: Actual vs Zx3 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Actual Review */}
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-500" />
                      Actual Review
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">
                      <strong>Outcome:</strong> {caseData.actualReview.outcome}
                    </p>
                    <p className="text-xs text-gray-700">
                      <strong>What Missed:</strong> {caseData.actualReview.whatMissed[0]}
                      {caseData.actualReview.whatMissed.length > 1 && ` (+${caseData.actualReview.whatMissed.length - 1} more)`}
                    </p>
                  </div>

                  {/* Zx3 Assessment */}
                  <div className={`rounded-lg p-4 border-2 ${
                    caseData.zx3Assessment.recommendation === 'BLOCKED'
                      ? 'bg-red-50 border-red-300'
                      : caseData.zx3Assessment.recommendation === 'REVIEW REQUIRED'
                      ? 'bg-yellow-50 border-yellow-300'
                      : 'bg-green-50 border-green-300'
                  }`}>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      {getRecommendationIcon(caseData.zx3Assessment.recommendation)}
                      Zx3 Would Have: {caseData.zx3Assessment.recommendation}
                    </h4>
                    <p className="text-xs text-gray-700">
                      <strong>Veto Gates:</strong> {caseData.zx3Assessment.vetos.length > 0 ? `${caseData.zx3Assessment.vetos.length} triggered` : 'None'}
                    </p>
                    <p className="text-xs text-gray-700">
                      <strong>High Conflicts:</strong> {caseData.zx3Assessment.conflicts.high.length} cells
                    </p>
                  </div>
                </div>
              </div>

              {/* View Details Arrow */}
              <div className="flex-shrink-0">
                <ChevronRight className="w-6 h-6 text-gray-400" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 text-center text-sm text-gray-600">
        Showing {filteredCases.length} of {cases.length} cases
      </div>
    </div>
  );
}
