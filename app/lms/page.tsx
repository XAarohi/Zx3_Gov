'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { modules } from '@/lib/lms/courseData';
import ModuleCard from '@/components/lms/ModuleCard';
import {
  getProgress,
  getOverallProgress,
  getModuleProgress,
  isCertified,
  getBestExamScore,
  getAverageQuizScore
} from '@/lib/lms/progressTracking';
import { GraduationCap, BookOpen, Trophy, Clock, Target, Award } from 'lucide-react';

export default function LMSHome() {
  const [progress, setProgress] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setProgress(getProgress());
  }, []);

  if (!mounted) {
    return null; // Avoid hydration mismatch
  }

  const totalLessons = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const overallProgress = getOverallProgress(totalLessons);
  const certified = isCertified();
  const bestExamScore = getBestExamScore();
  const averageQuizScore = getAverageQuizScore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-10 h-10 text-purple-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Zx3 Certified Reviewer Training</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Master the multi-criteria decision analysis framework
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Back to Assessment Tool
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Welcome to Zx3 Training</h2>
          <p className="text-gray-700 mb-4">
            This comprehensive training program will teach you to become a certified Zx3 decision reviewer.
            Master the 3×3×3 tensor framework, understand veto gates, and learn from historical case studies.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600">{modules.length}</div>
              <div className="text-sm text-gray-600">Modules</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">{totalLessons}</div>
              <div className="text-sm text-gray-600">Lessons</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Clock className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">
                {Math.round(modules.reduce((sum, m) => sum + m.estimatedMinutes, 0) / 60)}h
              </div>
              <div className="text-sm text-gray-600">Est. Time</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <Trophy className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-600">1</div>
              <div className="text-sm text-gray-600">Certificate</div>
            </div>
          </div>
        </div>

        {/* Progress Dashboard */}
        {progress && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Progress</h2>

            {/* Overall Progress */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span className="font-medium">Overall Completion</span>
                <span className="font-bold text-blue-600">{overallProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {progress.completedLessons.length} of {totalLessons} lessons completed
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {progress.completedModules.length}/{modules.length}
                    </div>
                    <div className="text-sm text-gray-700">Modules Complete</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Target className="w-8 h-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold text-purple-600">
                      {averageQuizScore !== null ? `${averageQuizScore}%` : 'N/A'}
                    </div>
                    <div className="text-sm text-gray-700">Avg Quiz Score</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {certified ? '✓ Certified' : 'Not Yet'}
                    </div>
                    <div className="text-sm text-gray-700">Certification Status</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Certification CTA */}
            {!certified && overallProgress >= 80 && (
              <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-bold text-yellow-900 mb-1">Ready for Certification!</h3>
                    <p className="text-sm text-yellow-800 mb-3">
                      You've completed {overallProgress}% of the course. Take the certification exam to earn your credential.
                    </p>
                    <Link
                      href="/lms/exam"
                      className="inline-block px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-medium transition-colors"
                    >
                      Take Certification Exam
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {certified && (
              <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Trophy className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-bold text-green-900 mb-1">Congratulations! You're Certified!</h3>
                    <p className="text-sm text-green-800 mb-3">
                      Certification Date: {progress.certificationDate}
                    </p>
                    <Link
                      href="/lms/certificate"
                      className="inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
                    >
                      View Certificate
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Course Modules */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Training Modules</h2>
            <Link
              href="/lms/practice"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors"
            >
              Practice Exercises
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((module) => {
              const moduleProgress = getModuleProgress(module.id, module.lessons.length);
              const isCompleted = progress?.completedModules.includes(module.id) || false;

              return (
                <ModuleCard
                  key={module.id}
                  module={module}
                  progress={moduleProgress}
                  isCompleted={isCompleted}
                />
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/lms/practice"
              className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-purple-400 transition-colors"
            >
              <Target className="w-6 h-6 text-purple-600 mb-2" />
              <h4 className="font-bold text-gray-900 mb-1">Practice Cases</h4>
              <p className="text-sm text-gray-600">Apply your knowledge to real scenarios</p>
            </Link>
            <Link
              href="/lms/exam"
              className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-yellow-400 transition-colors"
            >
              <Award className="w-6 h-6 text-yellow-600 mb-2" />
              <h4 className="font-bold text-gray-900 mb-1">Certification Exam</h4>
              <p className="text-sm text-gray-600">Test your mastery of the framework</p>
            </Link>
            <Link
              href="/"
              className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-blue-400 transition-colors"
            >
              <BookOpen className="w-6 h-6 text-blue-600 mb-2" />
              <h4 className="font-bold text-gray-900 mb-1">Assessment Tool</h4>
              <p className="text-sm text-gray-600">Use the live Zx3 decision analyzer</p>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>Zx3 Certified Reviewer Training Program</p>
          <p className="mt-2">
            Master multi-criteria decision analysis • Veto-first approach to governance
          </p>
        </div>
      </footer>
    </div>
  );
}
