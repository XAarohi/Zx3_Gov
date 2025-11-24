'use client';

import React, { useState } from 'react';
import { FileText, DollarSign, Calendar, Target } from 'lucide-react';
import { GrantInput, FunderType, FocusArea } from '@/types/grants';

interface GrantFormProps {
  onSubmit: (input: GrantInput) => void;
  isGenerating: boolean;
}

export default function GrantForm({ onSubmit, isGenerating }: GrantFormProps) {
  const [funder, setFunder] = useState<FunderType>('LTFF');
  const [customFunder, setCustomFunder] = useState('');
  const [amount, setAmount] = useState(50000);
  const [timeline, setTimeline] = useState(12);
  const [focus, setFocus] = useState<FocusArea>('Validation');
  const [specificAims, setSpecificAims] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const input: GrantInput = {
      funder,
      customFunder: funder === 'Other' ? customFunder : undefined,
      amount,
      timeline,
      focus,
      specificAims: specificAims.trim() || undefined,
    };

    onSubmit(input);
  };

  const funderDescriptions: Record<FunderType, string> = {
    'LTFF': 'Long-Term Future Fund - Emphasizes AI safety and x-risk reduction',
    'SFF': 'Survival and Flourishing Fund - Focuses on systemic change and infrastructure',
    'EAIF': 'EA Infrastructure Fund - Supports community building and meta-level impact',
    'Open Phil': 'Open Philanthropy - Values scale, evidence, and theory of change',
    'Other': 'Custom funder - General AI ethics and governance focus',
  };

  const focusDescriptions: Record<FocusArea, string> = {
    'Validation': 'Rigorously test and validate the framework with empirical studies',
    'Pilot': 'Deploy in 3-5 partner organizations to demonstrate real-world impact',
    'Scaling': 'Expand infrastructure and user base for widespread adoption',
    'Research': 'Conduct academic research and publish findings',
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <FileText className="w-4 h-4" />
          Funder
        </label>
        <select
          value={funder}
          onChange={(e) => setFunder(e.target.value as FunderType)}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          disabled={isGenerating}
        >
          <option value="LTFF">LTFF (Long-Term Future Fund)</option>
          <option value="SFF">SFF (Survival and Flourishing Fund)</option>
          <option value="EAIF">EAIF (EA Infrastructure Fund)</option>
          <option value="Open Phil">Open Phil (Open Philanthropy)</option>
          <option value="Other">Other</option>
        </select>
        <p className="text-xs text-gray-500 italic">{funderDescriptions[funder]}</p>
      </div>

      {funder === 'Other' && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Custom Funder Name
          </label>
          <input
            type="text"
            value={customFunder}
            onChange={(e) => setCustomFunder(e.target.value)}
            placeholder="Enter funder name..."
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={isGenerating}
            required={funder === 'Other'}
          />
        </div>
      )}

      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <DollarSign className="w-4 h-4" />
          Amount Requested (USD)
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="10000"
            max="1000000"
            step="10000"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="flex-1"
            disabled={isGenerating}
          />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-32 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={isGenerating}
            min="10000"
            max="1000000"
            step="1000"
          />
        </div>
        <p className="text-xs text-gray-500">${amount.toLocaleString()} (Range: $10K - $1M)</p>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Calendar className="w-4 h-4" />
          Timeline (months)
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="3"
            max="24"
            step="1"
            value={timeline}
            onChange={(e) => setTimeline(Number(e.target.value))}
            className="flex-1"
            disabled={isGenerating}
          />
          <input
            type="number"
            value={timeline}
            onChange={(e) => setTimeline(Number(e.target.value))}
            className="w-24 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={isGenerating}
            min="3"
            max="24"
          />
        </div>
        <p className="text-xs text-gray-500">{timeline} months (Range: 3-24 months)</p>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Target className="w-4 h-4" />
          Focus Area
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(['Validation', 'Pilot', 'Scaling', 'Research'] as FocusArea[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFocus(f)}
              disabled={isGenerating}
              className={`p-3 rounded-md border-2 transition-all ${
                focus === f
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-indigo-300'
              } ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="font-medium">{f}</div>
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 italic">{focusDescriptions[focus]}</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Specific Aims (Optional)
        </label>
        <textarea
          value={specificAims}
          onChange={(e) => setSpecificAims(e.target.value)}
          placeholder="Any specific goals, constraints, or context for this proposal..."
          rows={3}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          disabled={isGenerating}
        />
        <p className="text-xs text-gray-500">Optional: Add custom context to tailor the proposal</p>
      </div>

      <button
        type="submit"
        disabled={isGenerating || (funder === 'Other' && !customFunder.trim())}
        className={`w-full py-3 px-6 rounded-md font-medium transition-all ${
          isGenerating || (funder === 'Other' && !customFunder.trim())
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700 text-white'
        }`}
      >
        {isGenerating ? 'Generating Proposal...' : 'Generate Grant Proposal'}
      </button>

      <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mt-4">
        <h4 className="font-medium text-blue-900 mb-2">What You'll Get:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>✓ 2-page executive summary tailored to {funder === 'Other' ? 'your' : funder} priorities</li>
          <li>✓ Detailed project narrative with methodology and innovation</li>
          <li>✓ Complete budget breakdown with justifications</li>
          <li>✓ Timeline with milestones and success criteria</li>
          <li>✓ Success metrics aligned with funder expectations</li>
          <li>✓ Risk mitigation strategies</li>
          <li>✓ One-click PDF export in professional format</li>
        </ul>
      </div>
    </form>
  );
}
