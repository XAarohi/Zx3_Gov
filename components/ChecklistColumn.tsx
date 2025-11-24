'use client';

import { CheckCircle2, XCircle, MinusCircle, HelpCircle, AlertTriangle } from 'lucide-react';
import { ComparisonExample } from '@/utils/comparisonExamples';

interface ChecklistColumnProps {
  example: ComparisonExample | null;
  isLoading?: boolean;
}

export default function ChecklistColumn({ example, isLoading }: ChecklistColumnProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 h-full">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Traditional Ethics Checklist</h3>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!example) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 h-full">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Traditional Ethics Checklist</h3>
        <div className="text-gray-500 text-center py-12">
          <p className="mb-4">Select an example to see traditional checklist assessment</p>
          <div className="text-sm text-gray-400">
            Simple yes/no/partial evaluation
          </div>
        </div>
      </div>
    );
  }

  const { checklistResults } = example;

  const getIcon = (result: string) => {
    switch (result) {
      case 'yes':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'no':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'partial':
        return <MinusCircle className="w-5 h-5 text-yellow-600" />;
      case 'unclear':
        return <HelpCircle className="w-5 h-5 text-gray-500" />;
      default:
        return null;
    }
  };

  const getResultColor = (result: string) => {
    switch (result) {
      case 'yes':
        return 'text-green-600 font-medium';
      case 'no':
        return 'text-red-600 font-medium';
      case 'partial':
        return 'text-yellow-600 font-medium';
      case 'unclear':
        return 'text-gray-600 font-medium';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Traditional Ethics Checklist</h3>
        <p className="text-sm text-gray-600">Simple yes/no evaluation</p>
      </div>

      {/* Checklist Items */}
      <div className="space-y-3 mb-6 flex-grow">
        {checklistResults.items.map((item, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">{getIcon(item.result)}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-700 mb-1">{item.question}</div>
                <div className={`text-xs ${getResultColor(item.result)} capitalize mb-1`}>
                  {item.result}
                </div>
                {item.note && (
                  <div className="text-xs text-gray-500 italic">{item.note}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Overall Score */}
      <div className="border-t pt-4 space-y-3">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Overall Score</div>
          <div className="text-3xl font-bold text-blue-600 mb-2">{checklistResults.score}</div>
          <div className="text-sm font-medium text-gray-700">{checklistResults.decision}</div>
        </div>

        {/* What it Misses */}
        <div className="bg-red-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h4 className="font-bold text-red-900">What This Approach MISSES:</h4>
          </div>
          <ul className="space-y-2 text-xs text-red-900">
            {checklistResults.misses.map((miss, index) => (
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
