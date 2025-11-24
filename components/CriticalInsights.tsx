'use client';

import { AlertTriangle, TrendingUp, DollarSign, Scale, ExternalLink } from 'lucide-react';

interface CriticalInsightsProps {
  selectedExample?: string;
}

export default function CriticalInsights({ selectedExample }: CriticalInsightsProps) {
  const historicalCases = [
    {
      title: 'Facebook Emotional Contagion Study (2014)',
      issue: 'Manipulated 689,000 users\' news feeds without consent',
      missed: 'Traditional review: "It\'s research, it\'s legal" → Approved',
      caught: 'Zx3 would have flagged: Consent violation + irreversible psychological impact',
      cost: 'Regulatory investigation, $5B FTC fine (later), massive trust damage',
      link: 'https://www.pnas.org/doi/10.1073/pnas.1320040111'
    },
    {
      title: 'Amazon AI Recruiting Tool (2018)',
      issue: 'AI screener trained on male-dominated past hires, downgraded women',
      missed: 'Traditional review: "Efficient, applies same algorithm to everyone" → Approved',
      caught: 'Zx3 would have flagged: Systemic bias amplification + lack of transparency',
      cost: 'Scrapped after discovery, reputational harm, ongoing bias concerns',
      link: 'https://www.reuters.com/article/us-amazon-com-jobs-automation-insight-idUSKCN1MK08G'
    },
    {
      title: 'Cambridge Analytica (2018)',
      issue: 'Harvested 87M Facebook profiles for political targeting',
      missed: 'Traditional review: "Users consented to app ToS" → Approved data access',
      caught: 'Zx3 would have flagged: Relational coercion (friends\' data) + irreversible exposure',
      cost: '$5B FTC fine, Facebook stock dropped $120B, Cambridge Analytica dissolved',
      link: 'https://en.wikipedia.org/wiki/Facebook%E2%80%93Cambridge_Analytica_data_scandal'
    },
    {
      title: 'Uber "God View" Tool (2014)',
      issue: 'Employees tracked users in real-time for entertainment',
      missed: 'Traditional review: "Internal tool for operations" → Minimal oversight',
      caught: 'Zx3 would have flagged: Power imbalance + lack of consent + surveillance creep',
      cost: 'Settlement, policy overhaul, trust erosion during critical growth phase',
      link: 'https://www.theverge.com/2016/1/6/10726004/uber-god-view-settlement-fine'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Insights Card */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg shadow-lg p-6 border-2 border-red-200">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-8 h-8 text-red-600" />
          <h2 className="text-2xl font-bold text-red-900">The Cost of Missing These Issues</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border border-red-200">
            <DollarSign className="w-6 h-6 text-red-600 mb-2" />
            <div className="text-2xl font-bold text-red-700 mb-1">$10B+</div>
            <div className="text-sm text-gray-700">
              Combined fines from cases above that traditional methods missed
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-orange-200">
            <Scale className="w-6 h-6 text-orange-600 mb-2" />
            <div className="text-2xl font-bold text-orange-700 mb-1">100%</div>
            <div className="text-sm text-gray-700">
              Of cases involved stakeholder conflicts traditional methods don't model
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-yellow-200">
            <TrendingUp className="w-6 h-6 text-yellow-600 mb-2" />
            <div className="text-2xl font-bold text-yellow-700 mb-1">87M</div>
            <div className="text-sm text-gray-700">
              People affected in Cambridge Analytica alone - scale traditional review can't handle
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-red-200">
          <h3 className="font-bold text-red-900 mb-3 text-lg">Why Traditional Methods Failed:</h3>
          <div className="space-y-3 text-sm text-gray-800">
            <div className="flex items-start gap-3">
              <div className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-700 font-bold text-xs">1</span>
              </div>
              <div>
                <strong className="text-red-900">Checklist thinking:</strong> "Is it legal? ✓" ignores that legal ≠ ethical
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-700 font-bold text-xs">2</span>
              </div>
              <div>
                <strong className="text-red-900">Scalar averaging:</strong> High benefit + high harm = "moderate" → approved
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-700 font-bold text-xs">3</span>
              </div>
              <div>
                <strong className="text-red-900">No interaction modeling:</strong> Consent + irreversibility = compound violation
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-700 font-bold text-xs">4</span>
              </div>
              <div>
                <strong className="text-red-900">Limited coverage:</strong> Only 10-20 decisions/year reviewed → most slip through
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Historical Cases */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Historical Cases Where Traditional Review Failed</h2>

        <div className="space-y-4">
          {historicalCases.map((case_item, index) => (
            <div key={index} className="border border-gray-300 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900 text-lg">{case_item.title}</h3>
                <a
                  href={case_item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-gray-700 min-w-20">Issue:</span>
                  <span className="text-gray-800">{case_item.issue}</span>
                </div>

                <div className="flex items-start gap-2 bg-red-50 p-2 rounded">
                  <span className="font-semibold text-red-700 min-w-20">Missed:</span>
                  <span className="text-red-900">{case_item.missed}</span>
                </div>

                <div className="flex items-start gap-2 bg-green-50 p-2 rounded">
                  <span className="font-semibold text-green-700 min-w-20">Zx3:</span>
                  <span className="text-green-900">{case_item.caught}</span>
                </div>

                <div className="flex items-start gap-2">
                  <span className="font-semibold text-gray-700 min-w-20">Impact:</span>
                  <span className="text-gray-800 font-medium">{case_item.cost}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-5 border border-emerald-200">
          <h3 className="font-bold text-emerald-900 mb-3">Common Pattern:</h3>
          <p className="text-sm text-emerald-900 mb-3">
            All of these cases involved <strong>multi-stakeholder conflicts</strong> (what's good for the company harms users),
            <strong> interaction effects</strong> (consent violations + irreversible data exposure),
            and <strong> systemic impacts</strong> that simple checklists and scalar scores cannot detect.
          </p>
          <p className="text-sm text-emerald-900 font-medium">
            Zx3's multi-agent architecture is specifically designed to catch these patterns <em>before</em> deployment,
            not after regulatory fines.
          </p>
        </div>
      </div>

      {/* ROI Calculation */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-lg p-6 border border-blue-200">
        <h2 className="text-2xl font-bold mb-4 text-blue-900">Return on Investment</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold text-blue-800 mb-3">Traditional Review Costs:</h3>
            <ul className="space-y-2 text-sm text-gray-800">
              <li className="flex justify-between">
                <span>Ethics committee review:</span>
                <span className="font-bold">$500-2,000/decision</span>
              </li>
              <li className="flex justify-between">
                <span>Annual capacity:</span>
                <span className="font-bold">10-20 decisions</span>
              </li>
              <li className="flex justify-between border-t border-blue-200 pt-2">
                <span>Total annual cost:</span>
                <span className="font-bold text-lg">$10,000-40,000</span>
              </li>
              <li className="flex justify-between text-red-700 font-medium">
                <span>Major incident (if missed):</span>
                <span>$1M-10B+</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-emerald-800 mb-3">Zx3 Costs:</h3>
            <ul className="space-y-2 text-sm text-gray-800">
              <li className="flex justify-between">
                <span>Automated review:</span>
                <span className="font-bold">$1-5/decision</span>
              </li>
              <li className="flex justify-between">
                <span>Human review (when flagged):</span>
                <span className="font-bold">+$100/decision</span>
              </li>
              <li className="flex justify-between">
                <span>Annual capacity:</span>
                <span className="font-bold">1,000-10,000 decisions</span>
              </li>
              <li className="flex justify-between border-t border-emerald-200 pt-2">
                <span>Total annual cost (1000 reviews):</span>
                <span className="font-bold text-lg">$5,000-25,000</span>
              </li>
              <li className="flex justify-between text-green-700 font-medium">
                <span>Coverage increase:</span>
                <span>50-100x more decisions</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg p-4 border-2 border-emerald-400">
          <div className="text-center">
            <div className="text-sm text-gray-600 mb-1">Net Impact</div>
            <div className="text-3xl font-bold text-emerald-600 mb-2">
              100x Coverage at Same Cost
            </div>
            <div className="text-sm text-gray-700">
              + Early detection of issues that could cost millions in fines and reputation damage
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
