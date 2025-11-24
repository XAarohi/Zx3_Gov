'use client';

import { ROICalculation } from '@/types/roi';
import {
  formatCurrency,
  formatPercentage,
  formatNumber,
  generateTimelineData,
} from '@/utils/roiCalculations';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  Users,
  Shield,
  Clock,
  DollarSign,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

interface ROIResultsProps {
  calculation: ROICalculation;
  onExportPDF: () => void;
}

export default function ROIResults({ calculation, onExportPDF }: ROIResultsProps) {
  const { currentState, withZx3, savings, jobsCreated } = calculation;
  const timelineData = generateTimelineData(savings, withZx3);

  // Cost comparison data
  const costComparisonData = [
    {
      name: 'Current',
      Automation: 0,
      'Human Review': currentState.cost,
      total: currentState.cost,
    },
    {
      name: 'With Zx3',
      Automation: withZx3.zx3Cost,
      'Human Review': withZx3.humanCost,
      total: withZx3.totalCost,
    },
  ];

  // Coverage pie chart data
  const currentCoverageData = [
    { name: 'Reviewed', value: currentState.reviewPercentage * 100 },
    { name: 'Not Reviewed', value: (1 - currentState.reviewPercentage) * 100 },
  ];

  const zx3CoverageData = [
    { name: 'Reviewed', value: 100 },
    { name: 'Not Reviewed', value: 0 },
  ];

  const COLORS = {
    reviewed: '#10b981',
    notReviewed: '#ef4444',
    automation: '#3b82f6',
    humanReview: '#8b5cf6',
  };

  const breakEvenMonth = timelineData.find((d) => d.cumulative >= 0)?.month || 24;

  return (
    <div className="space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon={<DollarSign className="w-6 h-6" />}
          title="Annual Savings"
          value={formatCurrency(savings.annualCostSavings)}
          subtitle={`${savings.roi > 0 ? formatNumber(savings.roi * 100) : '0'}% ROI`}
          color="green"
        />
        <MetricCard
          icon={<CheckCircle className="w-6 h-6" />}
          title="Coverage Increase"
          value={formatPercentage(savings.coverageIncrease)}
          subtitle={`${formatNumber(currentState.coverageGap)} more decisions reviewed`}
          color="blue"
        />
        <MetricCard
          icon={<Shield className="w-6 h-6" />}
          title="Risk Reduction"
          value={formatCurrency(savings.riskReductionValue)}
          subtitle={`${formatPercentage(withZx3.riskReduction)} detection rate`}
          color="purple"
        />
        <MetricCard
          icon={<Clock className="w-6 h-6" />}
          title="Payback Period"
          value={`${Math.ceil(savings.paybackMonths)} months`}
          subtitle={`Break-even in ${breakEvenMonth} months`}
          color="orange"
        />
      </div>

      {/* Cost Comparison Chart */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Comparison</h3>
        <p className="text-sm text-gray-600 mb-4">
          Annual costs: Current process vs. Zx3 implementation
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={costComparisonData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis tickFormatter={(value) => formatCurrency(value)} />
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
            />
            <Legend />
            <Bar dataKey="Automation" stackId="a" fill={COLORS.automation} />
            <Bar dataKey="Human Review" stackId="a" fill={COLORS.humanReview} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm font-semibold text-green-900">
            💰 Savings: {formatCurrency(savings.annualCostSavings)} per year
          </p>
          <p className="text-xs text-green-700 mt-1">
            Zx3 reduces review costs by{' '}
            {formatPercentage(
              savings.annualCostSavings / (currentState.cost > 0 ? currentState.cost : 1)
            )}
            while providing 100% coverage
          </p>
        </div>
      </div>

      {/* Coverage Comparison */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Coverage Comparison</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3 text-center">
              Current Process
            </h4>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={currentCoverageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill={COLORS.reviewed} />
                  <Cell fill={COLORS.notReviewed} />
                </Pie>
                <Tooltip formatter={(value: number) => `${value.toFixed(1)}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {formatPercentage(currentState.reviewPercentage)}
              </p>
              <p className="text-sm text-gray-600">
                {formatNumber(currentState.decisionsReviewed)} of{' '}
                {formatNumber(currentState.totalDecisions)} reviewed
              </p>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3 text-center">With Zx3</h4>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={zx3CoverageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill={COLORS.reviewed} />
                </Pie>
                <Tooltip formatter={(value: number) => `${value.toFixed(1)}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">100%</p>
              <p className="text-sm text-gray-600">
                All {formatNumber(currentState.totalDecisions)} decisions screened
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-semibold text-blue-900">
            📊 Coverage Gap Closed: {formatNumber(currentState.coverageGap)} additional decisions
            reviewed
          </p>
        </div>
      </div>

      {/* Jobs Created */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-6 h-6 text-purple-600" />
          <h3 className="text-xl font-bold text-gray-900">Jobs Created</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <JobMetric
            title="Certified Reviewers"
            value={jobsCreated.reviewers}
            description="Full-time positions reviewing flagged decisions"
          />
          <JobMetric
            title="Trainers"
            value={jobsCreated.trainers}
            description="Training and certifying new reviewers"
          />
          <JobMetric
            title="Support Staff"
            value={jobsCreated.support}
            description="Technical and administrative support"
          />
          <JobMetric
            title="Total Jobs"
            value={jobsCreated.total}
            description={`${formatCurrency(jobsCreated.salaryImpact)} annual salary impact`}
            highlight
          />
        </div>
        <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <p className="text-sm font-semibold text-purple-900">
            👥 Career Pathway: Zx3 creates meaningful jobs while reducing costs
          </p>
          <p className="text-xs text-purple-700 mt-1">
            Average salary: {formatCurrency(60000)} • Certification-based career progression •
            Geographic distribution possible
          </p>
        </div>
      </div>

      {/* Timeline to ROI */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-bold text-gray-900">Timeline to ROI</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" label={{ value: 'Months', position: 'insideBottom', offset: -5 }} />
            <YAxis tickFormatter={(value) => formatCurrency(value)} />
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="cumulative"
              stroke="#10b981"
              strokeWidth={2}
              name="Cumulative Savings"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm font-semibold text-green-900">
            🎯 Break-even point: Month {breakEvenMonth}
          </p>
          <p className="text-xs text-green-700 mt-1">
            After break-even, you'll save {formatCurrency(savings.annualCostSavings / 12)} per
            month
          </p>
        </div>
      </div>

      {/* Risk Reduction Details */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-6 h-6 text-red-600" />
          <h3 className="text-xl font-bold text-gray-900">Risk Reduction Analysis</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RiskMetric
            title="Current Risk Exposure"
            value={formatCurrency(currentState.riskExposure)}
            description={`${formatNumber(currentState.coverageGap)} unreviewed decisions`}
            color="red"
          />
          <RiskMetric
            title="Zx3 Risk Exposure"
            value={formatCurrency(currentState.riskExposure * (1 - withZx3.riskReduction))}
            description="With 85% detection rate"
            color="yellow"
          />
          <RiskMetric
            title="Risk Reduction"
            value={formatPercentage(withZx3.riskReduction)}
            description={formatCurrency(savings.riskReductionValue) + ' value protected'}
            color="green"
          />
        </div>
        <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-xs text-gray-600">
            <strong>Source:</strong> Risk calculations based on historical AI incidents (Cambridge
            Analytica: $5B fine, algorithmic bias lawsuits: $1M-10M average settlements). Assumes
            0.1% chance of major incident per unreviewed decision, reduced by 85% with Zx3
            screening.
          </p>
        </div>
      </div>

      {/* Export Button */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Ready to share these numbers?</h3>
            <p className="text-sm text-gray-600 mt-1">
              Download a PDF report or save your calculation for later
            </p>
          </div>
          <button
            onClick={onExportPDF}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Download PDF Report
          </button>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon,
  title,
  value,
  subtitle,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
  color: 'green' | 'blue' | 'purple' | 'orange';
}) {
  const colorClasses = {
    green: 'bg-green-50 border-green-200 text-green-600',
    blue: 'bg-blue-50 border-blue-200 text-blue-600',
    purple: 'bg-purple-50 border-purple-200 text-purple-600',
    orange: 'bg-orange-50 border-orange-200 text-orange-600',
  };

  return (
    <div className={`rounded-lg border-2 p-4 ${colorClasses[color]}`}>
      <div className="flex items-center gap-2 mb-2">{icon}</div>
      <div className="text-sm font-medium opacity-90">{title}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      <div className="text-xs opacity-75 mt-1">{subtitle}</div>
    </div>
  );
}

function JobMetric({
  title,
  value,
  description,
  highlight,
}: {
  title: string;
  value: number;
  description: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-4 rounded-lg border-2 ${
        highlight ? 'bg-purple-50 border-purple-300' : 'bg-gray-50 border-gray-200'
      }`}
    >
      <div className="text-sm font-medium text-gray-700">{title}</div>
      <div className={`text-3xl font-bold mt-2 ${highlight ? 'text-purple-600' : 'text-gray-900'}`}>
        {value}
      </div>
      <div className="text-xs text-gray-600 mt-1">{description}</div>
    </div>
  );
}

function RiskMetric({
  title,
  value,
  description,
  color,
}: {
  title: string;
  value: string;
  description: string;
  color: 'red' | 'yellow' | 'green';
}) {
  const colorClasses = {
    red: 'bg-red-50 border-red-200',
    yellow: 'bg-yellow-50 border-yellow-200',
    green: 'bg-green-50 border-green-200',
  };

  const iconMap = {
    red: <AlertCircle className="w-5 h-5 text-red-600" />,
    yellow: <AlertCircle className="w-5 h-5 text-yellow-600" />,
    green: <CheckCircle className="w-5 h-5 text-green-600" />,
  };

  return (
    <div className={`p-4 rounded-lg border-2 ${colorClasses[color]}`}>
      <div className="flex items-center gap-2 mb-2">{iconMap[color]}</div>
      <div className="text-sm font-medium text-gray-700">{title}</div>
      <div className="text-2xl font-bold mt-2 text-gray-900">{value}</div>
      <div className="text-xs text-gray-600 mt-1">{description}</div>
    </div>
  );
}
