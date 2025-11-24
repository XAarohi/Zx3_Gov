'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FileText, Info, ArrowLeft } from 'lucide-react';
import GrantForm from '@/components/GrantForm';
import GrantPreview from '@/components/GrantPreview';
import { GrantInput, GrantProposal } from '@/types/grants';
import { generateGrantProposal } from '@/utils/grantFormatter';

export default function GrantsPage() {
  const [proposal, setProposal] = useState<GrantProposal | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateProposal = (input: GrantInput) => {
    setIsGenerating(true);

    // Simulate slight delay for better UX (actual generation is instant)
    setTimeout(() => {
      const generated = generateGrantProposal(input);
      setProposal(generated);
      setIsGenerating(false);

      // Scroll to preview
      setTimeout(() => {
        document.getElementById('proposal-preview')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 500);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-6 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Decision Assessment
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FileText className="w-12 h-12 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-900">Zx3 Grant Formatter</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Generate professional grant proposals tailored to different funders' priorities.
            Pulls from Zx3's white paper, demos, and validation results to create compelling applications.
          </p>
        </div>

        {/* Info Box */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-indigo-500">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">How It Works</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                <li>Select your target funder (LTFF, SFF, EAIF, Open Phil, or custom)</li>
                <li>Specify funding amount ($10K - $1M) and timeline (3-24 months)</li>
                <li>Choose your focus area (Validation, Pilot, Scaling, or Research)</li>
                <li>Generate a complete proposal with executive summary, budget, timeline, metrics, and more</li>
                <li>Export to PDF matching funder's application format</li>
              </ol>
              <p className="mt-3 text-sm text-gray-600 italic">
                The formatter automatically adjusts emphasis based on funder priorities:
                <span className="block mt-1">
                  • <strong>LTFF:</strong> AI safety, x-risk reduction, catastrophic risk prevention
                </span>
                <span className="block">
                  • <strong>SFF:</strong> Systemic change, infrastructure, leverage points
                </span>
                <span className="block">
                  • <strong>EAIF:</strong> Community building, meta-level impact, EA capacity
                </span>
                <span className="block">
                  • <strong>Open Phil:</strong> Scale, evidence, measurable outcomes, theory of change
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="mb-12">
          <GrantForm onSubmit={handleGenerateProposal} isGenerating={isGenerating} />
        </div>

        {/* Preview */}
        {proposal && (
          <div id="proposal-preview" className="scroll-mt-8">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Generated Proposal</h2>
              <p className="text-gray-600">Review your proposal below and export to PDF when ready</p>
            </div>
            <GrantPreview proposal={proposal} />
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-gray-500">
          <p>
            Part of the <a href="/" className="text-indigo-600 hover:text-indigo-800 font-medium">Zx3 Multi-Agent Decision Assessment</a> tool
          </p>
          <p className="mt-2">
            This tool generates draft proposals based on Zx3 framework documentation.
            Always review and customize before submission.
          </p>
        </div>
      </div>
    </main>
  );
}
