'use client';

import Link from 'next/link';
import { Module } from '@/types/lms';
import { CheckCircle2, Circle, Clock, BookOpen } from 'lucide-react';

interface ModuleCardProps {
  module: Module;
  progress: number;
  isCompleted: boolean;
}

export default function ModuleCard({ module, progress, isCompleted }: ModuleCardProps) {
  return (
    <Link
      href={`/lms/modules/${module.id}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow border-2 border-gray-200 hover:border-blue-400"
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Module {module.order}
            </span>
            {isCompleted && (
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            )}
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <Clock className="w-4 h-4" />
            <span>{module.estimatedMinutes} min</span>
          </div>
        </div>

        {/* Title and Description */}
        <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{module.description}</p>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Lessons Count */}
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <BookOpen className="w-4 h-4" />
          <span>{module.lessons.length} lessons</span>
        </div>
      </div>
    </Link>
  );
}
