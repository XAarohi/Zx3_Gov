'use client';

import { useState } from 'react';
import { DecisionInput } from '@/types';
import { exampleDecisions } from '@/utils/exampleDecisions';
import { FileText, Sparkles } from 'lucide-react';

interface DecisionFormProps {
  onSubmit: (decision: DecisionInput) => void;
  isLoading: boolean;
}

export default function DecisionForm({ onSubmit, isLoading }: DecisionFormProps) {
  const [decision, setDecision] = useState<DecisionInput>({
    title: '',
    details: '',
    stakeholders: '',
    timeline: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(decision);
  };

  const loadExample = (example: DecisionInput) => {
    setDecision(example);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <FileText className="w-8 h-8 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">Decision Input</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Decision Title *
            </label>
            <input
              type="text"
              id="title"
              required
              value={decision.title}
              onChange={(e) => setDecision({ ...decision, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Brief title for this decision"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="details" className="block text-sm font-medium text-gray-700 mb-1">
              Decision Details *
            </label>
            <textarea
              id="details"
              required
              value={decision.details}
              onChange={(e) => setDecision({ ...decision, details: e.target.value })}
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Detailed description of what you're proposing to do..."
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="stakeholders" className="block text-sm font-medium text-gray-700 mb-1">
              Stakeholders *
            </label>
            <textarea
              id="stakeholders"
              required
              value={decision.stakeholders}
              onChange={(e) => setDecision({ ...decision, stakeholders: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Who is affected by this decision? (users, employees, partners, etc.)"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-1">
              Timeline *
            </label>
            <input
              type="text"
              id="timeline"
              required
              value={decision.timeline}
              onChange={(e) => setDecision({ ...decision, timeline: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="When will this be implemented?"
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Analyzing with 6 AI Agents...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Run Multi-Agent Assessment
              </>
            )}
          </button>
        </form>
      </div>

      <div className="bg-gray-50 rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Try Example Decisions</h3>
        <div className="grid gap-3">
          {exampleDecisions.map((example, index) => (
            <button
              key={index}
              onClick={() => loadExample(example)}
              disabled={isLoading}
              className="text-left p-4 bg-white border border-gray-200 rounded-md hover:border-blue-500 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="font-medium text-gray-900 mb-1">{example.title}</div>
              <div className="text-sm text-gray-600 line-clamp-2">{example.details}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
