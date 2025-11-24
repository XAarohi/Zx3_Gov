'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { modules } from '@/lib/lms/courseData';
import LessonContent from '@/components/lms/LessonContent';
import Exercise from '@/components/lms/Exercise';
import Quiz from '@/components/lms/Quiz';
import {
  getProgress,
  saveQuizScore,
  markLessonComplete
} from '@/lib/lms/progressTracking';
import { ArrowLeft, CheckCircle2, Clock, BookOpen } from 'lucide-react';

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const [progress, setProgress] = useState<any>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);

  const moduleId = params.moduleId as string;
  const lessonId = params.lessonId as string;

  const module = modules.find(m => m.id === moduleId);
  const lesson = module?.lessons.find(l => l.id === lessonId);

  useEffect(() => {
    setMounted(true);
    const currentProgress = getProgress();
    setProgress(currentProgress);

    // Check if quiz was already completed
    if (lesson && currentProgress.quizScores[lesson.id] !== undefined) {
      setQuizCompleted(true);
      setShowQuiz(true);
    }
  }, [lesson]);

  if (!mounted) {
    return null;
  }

  if (!module || !lesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Lesson Not Found</h1>
          <Link href="/lms" className="text-blue-600 hover:underline">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const isComplete = progress?.completedLessons.includes(lesson.id);
  const currentLessonIndex = module.lessons.findIndex(l => l.id === lessonId);
  const nextLesson = module.lessons[currentLessonIndex + 1];
  const prevLesson = module.lessons[currentLessonIndex - 1];

  const handleQuizComplete = (score: number) => {
    const updated = saveQuizScore(lesson.id, score);
    setProgress(updated);
    setQuizCompleted(true);
  };

  const handleMarkComplete = () => {
    const updated = markLessonComplete(lesson.id);
    setProgress(updated);
  };

  const handleStartQuiz = () => {
    setShowQuiz(true);
    window.scrollTo({ top: document.getElementById('quiz-section')?.offsetTop, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href={`/lms/modules/${module.id}`}
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Module
            </Link>
            <div className="flex items-center gap-4">
              {isComplete && (
                <span className="flex items-center gap-1 text-sm font-medium text-green-600">
                  <CheckCircle2 className="w-4 h-4" />
                  Completed
                </span>
              )}
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <Clock className="w-4 h-4" />
                <span>{lesson.estimatedMinutes} min</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Lesson Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Module {module.order} • Lesson {lesson.order}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
          <div className="flex items-center gap-2 text-gray-600">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm">{module.title}</span>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <LessonContent sections={lesson.content.sections} />

          {/* Inline Exercises */}
          {lesson.content.sections.map((section, index) =>
            section.type === 'exercise' && section.exercise ? (
              <div key={`exercise-${index}`} className="mt-6">
                <Exercise exercise={section.exercise} />
              </div>
            ) : null
          )}
        </div>

        {/* Quiz Section */}
        {lesson.quiz && (
          <div id="quiz-section" className="mb-8">
            {!showQuiz ? (
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border-2 border-purple-300 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Knowledge Check</h2>
                <p className="text-gray-700 mb-4">
                  Test your understanding with {lesson.quiz.questions.length} questions.
                  You need {lesson.quiz.passingScore}% to pass.
                </p>
                <button
                  onClick={handleStartQuiz}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors"
                >
                  Start Quiz
                </button>
              </div>
            ) : (
              <Quiz quiz={lesson.quiz} onComplete={handleQuizComplete} />
            )}
          </div>
        )}

        {/* Mark as Complete */}
        {!isComplete && (!lesson.quiz || quizCompleted) && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-2">Ready to Continue?</h3>
                <p className="text-gray-600 mb-4">
                  Mark this lesson as complete to track your progress.
                </p>
                <button
                  onClick={handleMarkComplete}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
                >
                  Mark as Complete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <div>
            {prevLesson && (
              <Link
                href={`/lms/modules/${module.id}/lessons/${prevLesson.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous Lesson
              </Link>
            )}
          </div>
          <div>
            {nextLesson ? (
              <Link
                href={`/lms/modules/${module.id}/lessons/${nextLesson.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Next Lesson
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </Link>
            ) : (
              <Link
                href={`/lms/modules/${module.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Complete Module
                <CheckCircle2 className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
