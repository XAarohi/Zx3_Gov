'use client';

import { ROIInputs, OrgSize, CurrentProcess, Industry } from '@/types/roi';
import {
  PRESET_SCENARIOS,
  ORG_SIZE_DEFAULTS,
  ORG_SIZE_LABELS,
  CURRENT_PROCESS_LABELS,
  INDUSTRY_LABELS,
} from '@/utils/presetScenarios';
import { Lightbulb } from 'lucide-react';

interface ROIInputFormProps {
  inputs: ROIInputs;
  onChange: (inputs: ROIInputs) => void;
}

export default function ROIInputForm({ inputs, onChange }: ROIInputFormProps) {
  const handleOrgSizeChange = (orgSize: OrgSize) => {
    onChange({
      ...inputs,
      orgSize,
      decisionsPerYear: ORG_SIZE_DEFAULTS[orgSize],
    });
  };

  const handlePresetLoad = (presetInputs: ROIInputs) => {
    onChange(presetInputs);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">ROI Calculator Inputs</h2>
        <p className="text-sm text-gray-600">
          Adjust the parameters below to calculate ROI for your organization
        </p>
      </div>

      {/* Preset Scenarios */}
      <div className="border-t border-gray-200 pt-6">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-5 h-5 text-yellow-600" />
          <h3 className="text-sm font-semibold text-gray-900">Quick Start: Load a Scenario</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PRESET_SCENARIOS.map((scenario) => (
            <button
              key={scenario.name}
              onClick={() => handlePresetLoad(scenario.inputs)}
              className="text-left p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors"
            >
              <div className="font-semibold text-gray-900 text-sm mb-1">{scenario.name}</div>
              <div className="text-xs text-gray-600">{scenario.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Organization Size */}
      <div className="border-t border-gray-200 pt-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          1. Organization Size
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {(Object.keys(ORG_SIZE_LABELS) as OrgSize[]).map((size) => (
            <button
              key={size}
              onClick={() => handleOrgSizeChange(size)}
              className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                inputs.orgSize === size
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {ORG_SIZE_LABELS[size]}
            </button>
          ))}
        </div>
      </div>

      {/* Decisions Per Year */}
      <div className="border-t border-gray-200 pt-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          2. Decisions Requiring Review Per Year
        </label>
        <div className="space-y-2">
          <input
            type="range"
            min="10"
            max="10000"
            step="10"
            value={inputs.decisionsPerYear}
            onChange={(e) =>
              onChange({ ...inputs, decisionsPerYear: parseInt(e.target.value) })
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-blue-600">
              {inputs.decisionsPerYear.toLocaleString()}
            </span>
            <span className="text-xs text-gray-500">decisions/year</span>
          </div>
          <p className="text-xs text-gray-600 mt-1">
            Examples: Model updates, feature launches, policy changes, procurement decisions,
            research protocols
          </p>
        </div>
      </div>

      {/* Current Review Process */}
      <div className="border-t border-gray-200 pt-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          3. Current Review Process
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(Object.keys(CURRENT_PROCESS_LABELS) as CurrentProcess[]).map((process) => (
            <button
              key={process}
              onClick={() => onChange({ ...inputs, currentProcess: process })}
              className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                inputs.currentProcess === process
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {CURRENT_PROCESS_LABELS[process]}
            </button>
          ))}
        </div>
      </div>

      {/* Cost Per Review */}
      <div className="border-t border-gray-200 pt-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          4. Average Cost Per Human Review
        </label>
        <select
          value={inputs.costPerReview}
          onChange={(e) => onChange({ ...inputs, costPerReview: parseInt(e.target.value) })}
          className="w-full p-3 border-2 border-gray-300 rounded-lg text-sm font-medium focus:border-blue-500 focus:outline-none"
        >
          <option value={200}>$200 - Quick review</option>
          <option value={500}>$500 - Standard review</option>
          <option value={1000}>$1,000 - Detailed review</option>
          <option value={2000}>$2,000 - Comprehensive review</option>
        </select>
        <p className="text-xs text-gray-600 mt-1">
          Includes expert time, meeting costs, opportunity costs, and delays
        </p>
      </div>

      {/* Industry */}
      <div className="border-t border-gray-200 pt-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          5. Industry
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(Object.keys(INDUSTRY_LABELS) as Industry[]).map((industry) => (
            <button
              key={industry}
              onClick={() => onChange({ ...inputs, industry })}
              className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                inputs.industry === industry
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {INDUSTRY_LABELS[industry]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
