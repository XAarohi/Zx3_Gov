'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { certificationExam } from '@/lib/lms/courseData';
import { getProgress, saveExamAttempt, isCertified } from '@/lib/lms/progressTracking';
import { QuizQuestion } from '@/types/lms';
import { ArrowLeft, Award, CheckCircle2, XCircle, AlertCircle, Trophy } from 'lucide-react';

export default function ExamPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: string]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [examScore, setExamScore] = useState(0);
  const [progress, setProgress] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    setProgress(getProgress());
  }, []);

  if (!mounted) {
    return null;
  }

  const certified = isCertified();
  const totalQuestions = certificationExam.length;
  const question = certificationExam[currentQuestion];
  const isAnswered = selectedAnswers[question?.id] !== undefined;

  const handleStart = () => {
    setStarted(true);
    setSelectedAnswers({});
    setShowResults(false);
    setCurrentQuestion(0);
  };

  const handleSelectAnswer = (answerIndex: number) => {
    if (!question) return;

    setSelectedAnswers({
      ...selectedAnswers,
      [question.id]: answerIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    let earnedPoints = 0;
    let totalPoints = 0;

    certificationExam.forEach(q => {
      totalPoints += q.points;
      if (selectedAnswers[q.id] === q.correctAnswer) {
        earnedPoints += q.points;
      }
    });

    const percentageScore = Math.round((earnedPoints / totalPoints) * 100);
    const passed = percentageScore >= 80;

    setExamScore(percentageScore);
    setShowResults(true);

    // Save exam attempt
    const attempt = {
      date: new Date().toISOString(),
      score: percentageScore,
      passed,
      answers: selectedAnswers
    };

    const updated = saveExamAttempt(attempt);
    setProgress(updated);

    // Redirect to certificate if passed
    if (passed) {
      setTimeout(() => {
        router.push('/lms/certificate');
      }, 3000);
    }
  };

  // Pre-start screen
  if (!started && !showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50">
        <header className="bg-white shadow-md border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <Link
              href="/lms"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
            <div className="flex items-center gap-3">
              <Award className="w-10 h-10 text-yellow-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Certification Exam</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Test your mastery of the Zx3 framework
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          {certified && (
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 mb-8">
              <div className="flex items-start gap-3">
                <Trophy className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="font-bold text-green-900 mb-1">You're Already Certified!</h2>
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

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Exam Information</h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-gray-900">Questions:</strong>
                  <span className="text-gray-700 ml-2">{totalQuestions} multiple-choice questions</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-gray-900">Passing Score:</strong>
                  <span className="text-gray-700 ml-2">80% or higher (16+ correct answers)</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-gray-900">Time:</strong>
                  <span className="text-gray-700 ml-2">No time limit - take as long as you need</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-gray-900">Attempts:</strong>
                  <span className="text-gray-700 ml-2">Unlimited - you can retake if needed</span>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded mb-8">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-yellow-900 mb-1">Before You Begin</h3>
                  <p className="text-sm text-yellow-800">
                    Make sure you've completed all modules and practice exercises. The exam covers all aspects
                    of the Zx3 framework, including contexts, domains, criteria, veto gates, and multi-agent verification.
                  </p>
                </div>
              </div>
            </div>

            {progress?.examAttempts && progress.examAttempts.length > 0 && (
              <div className="bg-blue-50 rounded-lg p-4 mb-8">
                <h3 className="font-bold text-blue-900 mb-2">Previous Attempts</h3>
                <div className="space-y-2">
                  {progress.examAttempts.slice(-3).reverse().map((attempt: any, index: number) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-blue-800">
                        {new Date(attempt.date).toLocaleDateString()}
                      </span>
                      <span className={`font-medium ${
                        attempt.passed ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {attempt.score}% {attempt.passed ? '✓ Passed' : '✗ Failed'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleStart}
              className="w-full px-6 py-4 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-bold text-lg transition-colors"
            >
              {certified ? 'Retake Exam' : 'Start Certification Exam'}
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Results screen
  if (showResults) {
    const passed = examScore >= 80;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50">
        <header className="bg-white shadow-md border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold text-gray-900">Exam Results</h1>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className={`rounded-lg p-8 mb-8 ${
            passed
              ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300'
              : 'bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300'
          }`}>
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 ${
                passed ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {passed ? (
                  <Trophy className="w-16 h-16 text-green-600" />
                ) : (
                  <XCircle className="w-16 h-16 text-red-600" />
                )}
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                {passed ? 'Congratulations!' : 'Not Quite There'}
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                {passed
                  ? 'You are now a Zx3 Certified Reviewer!'
                  : 'You need 80% to pass. Review the material and try again.'}
              </p>
              <div className="text-5xl font-bold text-gray-900">{examScore}%</div>
              <p className="text-gray-600 mt-2">
                {Math.round((examScore / 100) * totalQuestions)} of {totalQuestions} questions correct
              </p>
            </div>

            {passed && (
              <div className="text-center">
                <p className="text-green-800 mb-4">
                  Redirecting to your certificate in 3 seconds...
                </p>
                <Link
                  href="/lms/certificate"
                  className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
                >
                  View Certificate Now
                </Link>
              </div>
            )}

            {!passed && (
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleStart}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                >
                  Retake Exam
                </button>
                <Link
                  href="/lms"
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition-colors"
                >
                  Back to Dashboard
                </Link>
              </div>
            )}
          </div>

          {/* Answer Review */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Review Your Answers</h3>
            <div className="space-y-4">
              {certificationExam.map((q, index) => {
                const userAnswer = selectedAnswers[q.id];
                const isCorrect = userAnswer === q.correctAnswer;

                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-lg border-2 ${
                      isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 mb-2">
                          {index + 1}. {q.question}
                        </p>
                        <p className="text-sm text-gray-700 mb-1">
                          Your answer:{' '}
                          <span className={isCorrect ? 'text-green-700 font-medium' : 'text-red-700 font-medium'}>
                            {q.options[userAnswer]}
                          </span>
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-gray-700 mb-2">
                            Correct answer:{' '}
                            <span className="text-green-700 font-medium">
                              {q.options[q.correctAnswer]}
                            </span>
                          </p>
                        )}
                        <p className="text-sm text-gray-600 italic mt-2">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Exam in progress
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50">
      <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">Certification Exam</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Question {currentQuestion + 1} of {totalQuestions}
              </span>
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <span className="inline-block text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
              Question {currentQuestion + 1} • {question.points} {question.points === 1 ? 'point' : 'points'}
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h2>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswers[question.id] === index;

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <span className="text-gray-900">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
            >
              {currentQuestion < totalQuestions - 1 ? 'Next Question' : 'Submit Exam'}
            </button>
          </div>
        </div>

        {/* Question Navigator */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h3 className="font-bold text-gray-900 mb-3">Question Navigator</h3>
          <div className="grid grid-cols-10 gap-2">
            {certificationExam.map((q, index) => {
              const answered = selectedAnswers[q.id] !== undefined;
              const isCurrent = index === currentQuestion;

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-10 h-10 rounded-lg font-bold transition-all ${
                    isCurrent
                      ? 'bg-blue-600 text-white'
                      : answered
                      ? 'bg-green-100 text-green-700 border-2 border-green-300'
                      : 'bg-gray-100 text-gray-600 border-2 border-gray-300'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
