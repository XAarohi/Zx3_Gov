'use client';

import { CheckCircle, XCircle, MinusCircle } from 'lucide-react';

export default function ComparisonTable() {
  const features = [
    {
      feature: 'Criteria Independence',
      checklist: { status: 'bad', text: 'Assumes no interactions' },
      scalar: { status: 'bad', text: 'Assumes no interactions' },
      zx3: { status: 'good', text: 'Models interactions between criteria' }
    },
    {
      feature: 'Stakeholder Differentiation',
      checklist: { status: 'bad', text: 'No distinction' },
      scalar: { status: 'bad', text: 'No distinction' },
      zx3: { status: 'good', text: 'Self/Other/System perspectives' }
    },
    {
      feature: 'Veto Gates',
      checklist: { status: 'bad', text: 'No hard constraints' },
      scalar: { status: 'bad', text: 'No hard constraints' },
      zx3: { status: 'good', text: 'Irreversible coercion blocked' }
    },
    {
      feature: 'Conflict Detection',
      checklist: { status: 'bad', text: 'No mechanism' },
      scalar: { status: 'bad', text: 'No mechanism' },
      zx3: { status: 'good', text: 'Multi-agent disagreement flagged' }
    },
    {
      feature: 'Audit Trail',
      checklist: { status: 'partial', text: 'Minimal documentation' },
      scalar: { status: 'partial', text: 'Score only' },
      zx3: { status: 'good', text: 'Full rationales for all 27 cells' }
    },
    {
      feature: 'Human Judgment',
      checklist: { status: 'bad', text: 'Everything or nothing' },
      scalar: { status: 'bad', text: 'Arbitrary threshold' },
      zx3: { status: 'good', text: 'Flags genuine value conflicts only' }
    },
    {
      feature: 'Annual Coverage',
      checklist: { status: 'bad', text: '10-20 decisions/year' },
      scalar: { status: 'bad', text: '10-20 decisions/year' },
      zx3: { status: 'good', text: '1,000s of decisions/year' }
    },
    {
      feature: 'Cost Per Review',
      checklist: { status: 'bad', text: '$500-2,000 per decision' },
      scalar: { status: 'bad', text: '$500-2,000 per decision' },
      zx3: { status: 'good', text: '$1-5 (+$100 if human review)' }
    }
  ];

  const getIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'partial':
        return <MinusCircle className="w-5 h-5 text-yellow-600" />;
      case 'bad':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getCellClass = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-green-50';
      case 'partial':
        return 'bg-yellow-50';
      case 'bad':
        return 'bg-red-50';
      default:
        return 'bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Feature-by-Feature Comparison</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-left p-3 font-bold text-gray-800 bg-gray-50">Feature</th>
              <th className="text-left p-3 font-bold text-blue-800 bg-blue-50">Traditional Checklist</th>
              <th className="text-left p-3 font-bold text-purple-800 bg-purple-50">Scalar Risk Score</th>
              <th className="text-left p-3 font-bold text-emerald-800 bg-emerald-50">Zx3 Multi-Agent</th>
            </tr>
          </thead>
          <tbody>
            {features.map((row, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="p-3 font-medium text-gray-800 bg-gray-50">{row.feature}</td>
                <td className={`p-3 ${getCellClass(row.checklist.status)}`}>
                  <div className="flex items-start gap-2">
                    {getIcon(row.checklist.status)}
                    <span className="text-sm text-gray-700">{row.checklist.text}</span>
                  </div>
                </td>
                <td className={`p-3 ${getCellClass(row.scalar.status)}`}>
                  <div className="flex items-start gap-2">
                    {getIcon(row.scalar.status)}
                    <span className="text-sm text-gray-700">{row.scalar.text}</span>
                  </div>
                </td>
                <td className={`p-3 ${getCellClass(row.zx3.status)}`}>
                  <div className="flex items-start gap-2">
                    {getIcon(row.zx3.status)}
                    <span className="text-sm text-gray-700">{row.zx3.text}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
          <div className="text-3xl font-bold text-blue-600 mb-1">25%</div>
          <div className="text-sm text-gray-700">Features where checklist excels</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 text-center border border-purple-200">
          <div className="text-3xl font-bold text-purple-600 mb-1">25%</div>
          <div className="text-sm text-gray-700">Features where scalar excels</div>
        </div>
        <div className="bg-emerald-50 rounded-lg p-4 text-center border border-emerald-200">
          <div className="text-3xl font-bold text-emerald-600 mb-1">100%</div>
          <div className="text-sm text-gray-700">Features where Zx3 excels</div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-6 border border-emerald-200">
        <h3 className="font-bold text-emerald-900 mb-3 text-lg">Why Zx3 Catches More:</h3>
        <ul className="space-y-2 text-sm text-emerald-900">
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">1.</span>
            <span><strong>Multi-dimensional analysis:</strong> 27 cells (3×3×3) vs. 5 checklist items</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">2.</span>
            <span><strong>Interaction modeling:</strong> Catches conflicts between criteria (e.g., privacy + fairness)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">3.</span>
            <span><strong>Stakeholder differentiation:</strong> Different impacts for Self/Other/System</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">4.</span>
            <span><strong>Hard constraints:</strong> Veto gates prevent averaging away critical harms</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">5.</span>
            <span><strong>Scalability:</strong> AI-powered analysis enables 100x more coverage at 1/100th the cost</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
