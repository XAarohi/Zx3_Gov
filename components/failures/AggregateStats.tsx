'use client';

import { HistoricalCase } from '@/types/historicalCases';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { AgentType } from '@/types';

interface AggregateStatsProps {
  cases: HistoricalCase[];
}

export default function AggregateStats({ cases }: AggregateStatsProps) {
  // Calculate aggregate statistics
  const totalCases = cases.length;
  const blockedCases = cases.filter(c => c.zx3Assessment.recommendation === 'BLOCKED').length;
  const reviewCases = cases.filter(c => c.zx3Assessment.recommendation === 'REVIEW REQUIRED').length;
  const approvedCases = cases.filter(c => c.zx3Assessment.recommendation === 'APPROVED').length;

  const zx3CaughtRate = ((blockedCases + reviewCases) / totalCases) * 100;
  const actualReviewFailureRate = 100; // All 5 cases were actual failures

  // Detection mechanism stats
  const vetoGateACount = cases.filter(c => c.zx3Assessment.vetos.some(v => v.gate === 'A')).length;
  const vetoGateBCount = cases.filter(c => c.zx3Assessment.vetos.some(v => v.gate === 'B')).length;
  const highConflictCount = cases.filter(c => c.zx3Assessment.conflicts.high.length > 0).length;
  const mediumConflictCount = cases.filter(c => c.zx3Assessment.conflicts.medium.length > 3).length;

  // Agent detection rates
  const agentDetection: Record<AgentType, number> = {
    Safety: 0,
    Consent: 0,
    Undo: 0,
    Self: 0,
    Other: 0,
    System: 0,
  };

  cases.forEach(c => {
    c.zx3Assessment.tensor.forEach(cell => {
      Object.entries(cell.scores).forEach(([agent, score]) => {
        if (score.score === -1) {
          agentDetection[agent as AgentType]++;
        }
      });
    });
  });

  // Normalize to percentage (out of total cells across all cases)
  const totalCells = cases.length * 27; // 27 cells per case
  Object.keys(agentDetection).forEach(agent => {
    agentDetection[agent as AgentType] = Math.round((agentDetection[agent as AgentType] / totalCells) * 100);
  });

  // Data for charts
  const detectionMechanismData = [
    { name: 'Veto Gate A', count: vetoGateACount, fill: '#dc2626' },
    { name: 'Veto Gate B', count: vetoGateBCount, fill: '#ea580c' },
    { name: 'High Conflict', count: highConflictCount, fill: '#9333ea' },
    { name: '3+ Med Conflict', count: mediumConflictCount, fill: '#eab308' },
  ];

  const comparisonData = [
    {
      name: 'Zx3 Detection',
      value: zx3CaughtRate,
      fill: '#16a34a',
    },
    {
      name: 'Actual Review Failure',
      value: actualReviewFailureRate,
      fill: '#dc2626',
    },
  ];

  const agentRadarData = Object.entries(agentDetection).map(([agent, rate]) => ({
    agent,
    rate,
    fullMark: 100,
  }));

  const COLORS = ['#16a34a', '#dc2626'];

  return (
    <div className="space-y-6 mb-12">
      <h2 className="text-2xl font-bold text-gray-900">Aggregate Analysis</h2>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-600 uppercase">Total Cases</h3>
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalCases}</p>
          <p className="text-xs text-gray-500 mt-1">Historical failures analyzed</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-600 uppercase">Zx3 Would Block</h3>
            <XCircle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{blockedCases}</p>
          <p className="text-xs text-gray-500 mt-1">{Math.round((blockedCases / totalCases) * 100)}% of cases</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-600 uppercase">Require Review</h3>
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{reviewCases}</p>
          <p className="text-xs text-gray-500 mt-1">{Math.round((reviewCases / totalCases) * 100)}% of cases</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-600 uppercase">Zx3 Detection Rate</h3>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{Math.round(zx3CaughtRate)}%</p>
          <p className="text-xs text-gray-500 mt-1">{blockedCases + reviewCases} out of {totalCases} caught</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Detection Mechanisms */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Detection Mechanisms</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={detectionMechanismData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-gray-500 mt-3">
            Number of cases triggering each detection mechanism
          </p>
        </div>

        {/* Zx3 vs Actual Review */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Zx3 vs Actual Review</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={comparisonData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {comparisonData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-4 h-4 bg-green-600 rounded"></div>
              <span>Zx3 would have caught {Math.round(zx3CaughtRate)}% before deployment</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-4 h-4 bg-red-600 rounded"></div>
              <span>Actual review: {actualReviewFailureRate}% proceeded to failure</span>
            </div>
          </div>
        </div>

        {/* Agent Detection Radar */}
        <div className="bg-white rounded-lg shadow-lg p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Agent Detection Rates</h3>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={agentRadarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="agent" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name="Harmful Scores (-1)" dataKey="rate" stroke="#dc2626" fill="#dc2626" fillOpacity={0.6} />
              <Tooltip />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
          <p className="text-xs text-gray-500 mt-3">
            Percentage of cells where each agent identified harmful impacts (score = -1)
          </p>
        </div>
      </div>

      {/* Summary Insight */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-500 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-green-600" />
          Key Finding
        </h3>
        <p className="text-gray-800 mb-2">
          <strong>Zx3 would have flagged {blockedCases + reviewCases} out of {totalCases} cases ({Math.round(zx3CaughtRate)}%) for blocking or mandatory review</strong> using only information available at the time of decision.
        </p>
        <p className="text-gray-700 text-sm">
          All {totalCases} cases proceeded through actual review processes and resulted in significant failures with regulatory, financial, and reputational consequences. The Zx3 framework demonstrates systematic detection of ethical risks that existing review processes missed—without any hindsight advantage.
        </p>
      </div>

      {/* Detection Breakdown by Case */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Detection Breakdown by Case</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 font-semibold">Case</th>
                <th className="text-center py-3 px-4 font-semibold">Zx3 Result</th>
                <th className="text-center py-3 px-4 font-semibold">Veto Gates</th>
                <th className="text-center py-3 px-4 font-semibold">High Conflicts</th>
                <th className="text-center py-3 px-4 font-semibold">Med Conflicts</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c, idx) => (
                <tr key={c.id} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                  <td className="py-3 px-4">
                    <div className="font-medium text-gray-900">{c.title}</div>
                    <div className="text-xs text-gray-500">{c.company}, {c.year}</div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        c.zx3Assessment.recommendation === 'BLOCKED'
                          ? 'bg-red-100 text-red-700'
                          : c.zx3Assessment.recommendation === 'REVIEW REQUIRED'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {c.zx3Assessment.recommendation}
                    </span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className="font-medium">{c.zx3Assessment.vetos.length}</span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className="font-medium">{c.zx3Assessment.conflicts.high.length}</span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className="font-medium">{c.zx3Assessment.conflicts.medium.length}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
