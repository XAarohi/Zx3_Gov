'use client';

import { ContentSection } from '@/types/lms';
import { Info, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

interface LessonContentProps {
  sections: ContentSection[];
}

export default function LessonContent({ sections }: LessonContentProps) {
  return (
    <div className="space-y-6">
      {sections.map((section, index) => (
        <div key={index}>
          {section.type === 'text' && (
            <div className="prose max-w-none">
              {section.title && (
                <h3 className="text-lg font-bold text-gray-900 mb-2">{section.title}</h3>
              )}
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </div>
          )}

          {section.type === 'list' && (
            <div>
              {section.title && (
                <h3 className="text-lg font-bold text-gray-900 mb-3">{section.title}</h3>
              )}
              <ul className="space-y-2">
                {(Array.isArray(section.content) ? section.content : [section.content]).map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700 flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {section.type === 'callout' && (
            <div
              className={`rounded-lg p-4 border-l-4 ${
                section.calloutType === 'info'
                  ? 'bg-blue-50 border-blue-500'
                  : section.calloutType === 'warning'
                  ? 'bg-yellow-50 border-yellow-500'
                  : section.calloutType === 'success'
                  ? 'bg-green-50 border-green-500'
                  : 'bg-purple-50 border-purple-500'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {section.calloutType === 'info' && <Info className="w-5 h-5 text-blue-600" />}
                  {section.calloutType === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-600" />}
                  {section.calloutType === 'success' && <CheckCircle className="w-5 h-5 text-green-600" />}
                  {section.calloutType === 'tip' && <Lightbulb className="w-5 h-5 text-purple-600" />}
                </div>
                <div className="flex-1">
                  {section.title && (
                    <h4 className="font-bold text-gray-900 mb-1">{section.title}</h4>
                  )}
                  <p className="text-gray-700 text-sm whitespace-pre-line">{section.content}</p>
                </div>
              </div>
            </div>
          )}

          {section.type === 'example' && (
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-5 border border-blue-200">
              {section.title && (
                <h3 className="text-lg font-bold text-gray-900 mb-3">{section.title}</h3>
              )}
              <p className="text-gray-700 mb-4 whitespace-pre-line">{section.content}</p>

              {section.visual && section.visual.type === 'table' && (
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white rounded-lg overflow-hidden">
                    <tbody>
                      {section.visual.data.map((row: string[], rowIndex: number) => (
                        <tr
                          key={rowIndex}
                          className={rowIndex === 0 ? 'bg-blue-600 text-white' : 'border-t border-gray-200'}
                        >
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className={`px-4 py-2 text-sm ${
                                rowIndex === 0 ? 'font-bold' : 'text-gray-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {section.visual.caption && (
                    <p className="text-xs text-gray-600 mt-2 italic">{section.visual.caption}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {section.type === 'visual' && section.visual && (
            <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
              {section.visual.type === 'tensor-grid' && section.visual.data && (
                <div className="text-center">
                  <div className="inline-block">
                    <div className="grid grid-cols-3 gap-2 mb-2">
                      <div></div>
                      {section.visual.data.domains?.map((domain: string) => (
                        <div key={domain} className="font-bold text-sm text-blue-600 px-2">
                          {domain}
                        </div>
                      ))}
                    </div>
                    {section.visual.data.contexts?.map((context: string) => (
                      <div key={context} className="grid grid-cols-4 gap-2 mb-2">
                        <div className="font-bold text-sm text-blue-600 flex items-center">
                          {context}
                        </div>
                        {section.visual?.data?.domains?.map((domain: string) => (
                          <div
                            key={`${context}-${domain}`}
                            className="bg-white border-2 border-gray-300 rounded p-3 text-xs text-gray-600"
                          >
                            {context} × {domain}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                  {section.visual?.caption && (
                    <p className="text-sm text-gray-600 mt-4 italic">{section.visual.caption}</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
