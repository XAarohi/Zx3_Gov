'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { modules } from '@/lib/lms/courseData';
import { getProgress, markModuleComplete } from '@/lib/lms/progressTracking';
import { CheckCircle2, Circle, Clock, ArrowLeft, Award } from 'lucide-react';

export default function ModuleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [progress, setProgress] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

  const moduleId = params.moduleId as string;
  const module = modules.find(m => m.id === moduleId);

  useEffect(() => {
    setMounted(true);
    setProgress(getProgress());
  }, []);

  useEffect(() => {
    if (!mounted || !module || !progress) return;

    // Auto-mark module as complete if all lessons are done
    const allLessonsComplete = module.lessons.every(lesson =>
      progress.completedLessons.includes(lesson.id)
    );

    if (allLessonsComplete && !progress.completedModules.includes(module.id)) {
      const updated = markModuleComplete(module.id);
      setProgress(updated);
    }
  }, [mounted, module, progress]);

  if (!mounted) {
    return null;
  }

  if (!module) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Module Not Found</h1>
          <Link href="/lms" className="text-blue-600 hover:underline">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const completedCount = module.lessons.filter(lesson =>
    progress?.completedLessons.includes(lesson.id)
  ).length;
  const completionPercentage = module.lessons.length > 0
    ? Math.round((completedCount / module.lessons.length) * 100)
    : 0;
  const isModuleComplete = progress?.completedModules.includes(module.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link
            href="/lms"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  Module {module.order}
                </span>
                {isModuleComplete && (
                  <span className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{module.title}</h1>
              <p className="text-gray-600">{module.description}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Module Progress</h2>

          <div className="mb-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Completion</span>
              <span className="font-bold text-blue-600">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {completedCount} of {module.lessons.length} lessons completed
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center gap-2 text-blue-600 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-medium">Estimated Time</span>
              </div>
              <div className="text-lg font-bold text-blue-600">{module.estimatedMinutes} min</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="flex items-center gap-2 text-purple-600 mb-1">
                <Award className="w-4 h-4" />
                <span className="text-xs font-medium">Lessons</span>
              </div>
              <div className="text-lg font-bold text-purple-600">{module.lessons.length}</div>
            </div>
          </div>
        </div>

        {/* Lessons List */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Lessons</h2>

          {module.lessons.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">Lessons for this module are coming soon!</p>
              <p className="text-sm text-gray-500">
                Check back later or explore other modules in the meantime.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {module.lessons.map((lesson) => {
                const isComplete = progress?.completedLessons.includes(lesson.id);
                const quizScore = progress?.quizScores[lesson.id];

                return (
                  <Link
                    key={lesson.id}
                    href={`/lms/modules/${module.id}/lessons/${lesson.id}`}
                    className="block bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-400 rounded-lg p-4 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {isComplete ? (
                          <CheckCircle2 className="w-6 h-6 text-green-600" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900 mb-1">
                              {lesson.order}. {lesson.title}
                            </h3>
                            {quizScore !== undefined && (
                              <span className={`text-xs font-medium px-2 py-1 rounded ${
                                quizScore >= 70
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}>
                                Quiz: {quizScore}%
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-gray-500 text-sm flex-shrink-0">
                            <Clock className="w-4 h-4" />
                            <span>{lesson.estimatedMinutes} min</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <div>
            {module.order > 1 && (
              <Link
                href={`/lms/modules/module-${module.order - 1}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous Module
              </Link>
            )}
          </div>
          <div>
            {module.order < modules.length && (
              <Link
                href={`/lms/modules/module-${module.order + 1}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Next Module
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
