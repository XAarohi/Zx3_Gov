'use client';

import React, { useState } from 'react';
import { Download, ChevronDown, ChevronUp, FileText, DollarSign, Calendar, Target, AlertTriangle, TrendingUp, Users } from 'lucide-react';
import { GrantProposal } from '@/types/grants';
import { generateGrantPDF } from '@/utils/grantPdfGenerator';

interface GrantPreviewProps {
  proposal: GrantProposal;
}

export default function GrantPreview({ proposal }: GrantPreviewProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['executive']));

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const handleExportPDF = () => {
    generateGrantPDF(proposal);
  };

  const funderName = proposal.customFunder || proposal.funder;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Grant Proposal Generated</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span>{funderName}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            <span>${proposal.amount.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{proposal.timelineMonths} months</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            <span>{proposal.focus}</span>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <button
        onClick={handleExportPDF}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-md font-medium transition-all flex items-center justify-center gap-2"
      >
        <Download className="w-5 h-5" />
        Export to PDF
      </button>

      {/* Executive Summary */}
      <Section
        title="Executive Summary"
        icon={<FileText className="w-5 h-5" />}
        isExpanded={expandedSections.has('executive')}
        onToggle={() => toggleSection('executive')}
      >
        <div className="space-y-4">
          <Subsection title="Overview">
            <p className="text-gray-700">{proposal.executiveSummary.overview}</p>
          </Subsection>
          <Subsection title="Problem Statement">
            <p className="text-gray-700">{proposal.executiveSummary.problem}</p>
          </Subsection>
          <Subsection title="Proposed Solution">
            <p className="text-gray-700">{proposal.executiveSummary.solution}</p>
          </Subsection>
          <Subsection title="Expected Impact">
            <p className="text-gray-700">{proposal.executiveSummary.impact}</p>
          </Subsection>
          <Subsection title="Funding Request">
            <p className="text-gray-700">{proposal.executiveSummary.funding}</p>
          </Subsection>
        </div>
      </Section>

      {/* Project Narrative */}
      <Section
        title="Project Narrative"
        icon={<Target className="w-5 h-5" />}
        isExpanded={expandedSections.has('narrative')}
        onToggle={() => toggleSection('narrative')}
      >
        <div className="space-y-4">
          <Subsection title="Background">
            <p className="text-gray-700">{proposal.projectNarrative.background}</p>
          </Subsection>
          <Subsection title="Objectives">
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {proposal.projectNarrative.objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </Subsection>
          <Subsection title="Methodology">
            <p className="text-gray-700">{proposal.projectNarrative.methodology}</p>
          </Subsection>
          <Subsection title="Innovation">
            <p className="text-gray-700">{proposal.projectNarrative.innovation}</p>
          </Subsection>
          <Subsection title="Scalability">
            <p className="text-gray-700">{proposal.projectNarrative.scalability}</p>
          </Subsection>
        </div>
      </Section>

      {/* Budget */}
      <Section
        title="Budget"
        icon={<DollarSign className="w-5 h-5" />}
        isExpanded={expandedSections.has('budget')}
        onToggle={() => toggleSection('budget')}
      >
        <div className="space-y-4">
          <div className="bg-indigo-50 border border-indigo-200 rounded-md p-4">
            <p className="text-xl font-bold text-indigo-900">
              Total: ${proposal.budget.total.toLocaleString()}
            </p>
          </div>

          <div className="space-y-3">
            {proposal.budget.items.map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-md p-4 border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{item.category}</h4>
                  <span className="text-lg font-bold text-indigo-600">
                    ${item.amount.toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-gray-600 italic mb-2">{item.description}</p>
                <p className="text-sm text-gray-700">{item.justification}</p>
              </div>
            ))}
          </div>

          {proposal.budget.notes && (
            <p className="text-sm text-gray-600 italic">{proposal.budget.notes}</p>
          )}
        </div>
      </Section>

      {/* Timeline */}
      <Section
        title="Timeline & Milestones"
        icon={<Calendar className="w-5 h-5" />}
        isExpanded={expandedSections.has('timeline')}
        onToggle={() => toggleSection('timeline')}
      >
        <div className="space-y-4">
          <p className="font-medium text-gray-900">
            Project Duration: {proposal.timeline.duration} months
          </p>

          <div className="space-y-4">
            {proposal.timeline.milestones.map((milestone, idx) => (
              <div key={idx} className="bg-gray-50 rounded-md p-4 border-l-4 border-indigo-500">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Month {milestone.month}: {milestone.title}
                </h4>

                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-1">Deliverables:</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    {milestone.deliverables.map((deliverable, dIdx) => (
                      <li key={dIdx}>{deliverable}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Success Criteria:</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    {milestone.successCriteria.map((criteria, cIdx) => (
                      <li key={cIdx}>{criteria}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Success Metrics */}
      <Section
        title="Success Metrics"
        icon={<TrendingUp className="w-5 h-5" />}
        isExpanded={expandedSections.has('metrics')}
        onToggle={() => toggleSection('metrics')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {proposal.successMetrics.map((metric, idx) => (
            <div key={idx} className="bg-gray-50 rounded-md p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">{metric.category}</h4>
              <p className="text-sm font-medium text-gray-700 mb-2">{metric.metric}</p>
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">Baseline:</span> {metric.baseline}</p>
                <p><span className="font-medium">Target:</span> {metric.target}</p>
                <p><span className="font-medium">Measurement:</span> {metric.measurement}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Risks */}
      <Section
        title="Risk Mitigation"
        icon={<AlertTriangle className="w-5 h-5" />}
        isExpanded={expandedSections.has('risks')}
        onToggle={() => toggleSection('risks')}
      >
        <div className="space-y-3">
          {proposal.risks.map((risk, idx) => (
            <div key={idx} className="bg-gray-50 rounded-md p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">{risk.category}</h4>
              <p className="text-sm text-gray-700 mb-2">{risk.description}</p>
              <div className="flex gap-4 text-sm mb-2">
                <span className={`px-2 py-1 rounded ${
                  risk.likelihood === 'High' ? 'bg-red-100 text-red-800' :
                  risk.likelihood === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  Likelihood: {risk.likelihood}
                </span>
                <span className={`px-2 py-1 rounded ${
                  risk.impact === 'High' ? 'bg-red-100 text-red-800' :
                  risk.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  Impact: {risk.impact}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Mitigation:</span> {risk.mitigation}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Team & Capacity */}
      <Section
        title="Team & Capacity"
        icon={<Users className="w-5 h-5" />}
        isExpanded={expandedSections.has('team')}
        onToggle={() => toggleSection('team')}
      >
        <div className="space-y-4">
          <Subsection title="Overview">
            <p className="text-gray-700">{proposal.teamAndCapacity.overview}</p>
          </Subsection>
          <Subsection title="Key Capabilities">
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {proposal.teamAndCapacity.keyPersonnel.map((capability, idx) => (
                <li key={idx}>{capability}</li>
              ))}
            </ul>
          </Subsection>
          <Subsection title="Track Record">
            <p className="text-gray-700">{proposal.teamAndCapacity.trackRecord}</p>
          </Subsection>
        </div>
      </Section>

      {/* Theory of Change */}
      <Section
        title="Theory of Change"
        icon={<TrendingUp className="w-5 h-5" />}
        isExpanded={expandedSections.has('toc')}
        onToggle={() => toggleSection('toc')}
      >
        <div className="space-y-4">
          {[
            { title: 'Inputs', items: proposal.theoryOfChange.inputs },
            { title: 'Activities', items: proposal.theoryOfChange.activities },
            { title: 'Outputs', items: proposal.theoryOfChange.outputs },
            { title: 'Outcomes', items: proposal.theoryOfChange.outcomes },
            { title: 'Long-term Impact', items: proposal.theoryOfChange.impact },
          ].map((section) => (
            <Subsection key={section.title} title={section.title}>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {section.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </Subsection>
          ))}
        </div>
      </Section>
    </div>
  );
}

// Helper components

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function Section({ title, icon, isExpanded, onToggle, children }: SectionProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-indigo-600">{icon}</span>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      {isExpanded && <div className="p-6">{children}</div>}
    </div>
  );
}

interface SubsectionProps {
  title: string;
  children: React.ReactNode;
}

function Subsection({ title, children }: SubsectionProps) {
  return (
    <div>
      <h4 className="font-medium text-gray-900 mb-2">{title}</h4>
      {children}
    </div>
  );
}
