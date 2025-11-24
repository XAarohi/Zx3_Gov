'use client';

import { useState } from 'react';
import { Quiz as QuizType, QuizQuestion } from '@/types/lms';
import { CheckCircle2, XCircle, Info } from 'lucide-react';

interface QuizProps {
  quiz: QuizType;
  onComplete: (score: number) => void;
}

export default function Quiz({ quiz, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: string]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [showExplanation, setShowExplanation] = useState<string | null>(null);

  const question = quiz.questions[currentQuestion];
  const isAnswered = selectedAnswers[question.id] !== undefined;
  const totalQuestions = quiz.questions.length;

  const handleSelectAnswer = (answerIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [question.id]: answerIndex
    });
    setShowExplanation(null);
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowExplanation(null);
    } else {
      calculateResults();
    }
  };

  const handleShowExplanation = () => {
    setShowExplanation(question.id);
  };

  const calculateResults = () => {
    let correctCount = 0;
    let totalPoints = 0;
    let earnedPoints = 0;

    quiz.questions.forEach(q => {
      totalPoints += q.points;
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
        earnedPoints += q.points;
      }
    });

    const percentageScore = Math.round((earnedPoints / totalPoints) * 100);
    setShowResults(true);
    onComplete(percentageScore);
  };

  const getScore = () => {
    let correctCount = 0;
    let totalPoints = 0;
    let earnedPoints = 0;

    quiz.questions.forEach(q => {
      totalPoints += q.points;
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
        earnedPoints += q.points;
      }
    });

    return {
      correctCount,
      totalQuestions,
      earnedPoints,
      totalPoints,
      percentage: Math.round((earnedPoints / totalPoints) * 100)
    };
  };

  if (showResults) {
    const score = getScore();
    const passed = score.percentage >= quiz.passingScore;

    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-6">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
            passed ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {passed ? (
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            ) : (
              <XCircle className="w-12 h-12 text-red-600" />
            )}
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {passed ? 'Congratulations!' : 'Keep Learning'}
          </h2>
          <p className="text-gray-600">
            {passed
              ? 'You passed the quiz!'
              : `You need ${quiz.passingScore}% to pass. Review the material and try again.`}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">{score.percentage}%</div>
            <div className="text-sm text-gray-600">Your Score</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {score.correctCount}/{score.totalQuestions}
            </div>
            <div className="text-sm text-gray-600">Correct Answers</div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-gray-900">Review Your Answers:</h3>
          {quiz.questions.map((q, index) => {
            const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
            return (
              <div
                key={q.id}
                className={`p-4 rounded-lg border-2 ${
                  isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
                }`}
              >
                <div className="flex items-start gap-2">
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
                      Your answer: <span className={isCorrect ? 'text-green-700 font-medium' : 'text-red-700 font-medium'}>
                        {q.options[selectedAnswers[q.id]]}
                      </span>
                    </p>
                    {!isCorrect && (
                      <p className="text-sm text-gray-700 mb-1">
                        Correct answer: <span className="text-green-700 font-medium">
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
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          <span>Question {currentQuestion + 1} of {totalQuestions}</span>
          <span>{Math.round(((currentQuestion) / totalQuestions) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">{question.question}</h3>

        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswers[question.id] === index;
            const showCorrect = showExplanation && index === question.correctAnswer;
            const showIncorrect = showExplanation && isSelected && index !== question.correctAnswer;

            return (
              <button
                key={index}
                onClick={() => !showExplanation && handleSelectAnswer(index)}
                disabled={!!showExplanation}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  showCorrect
                    ? 'border-green-500 bg-green-50'
                    : showIncorrect
                    ? 'border-red-500 bg-red-50'
                    : isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50'
                } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    showCorrect
                      ? 'border-green-500 bg-green-500'
                      : showIncorrect
                      ? 'border-red-500 bg-red-500'
                      : isSelected
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {(isSelected || showCorrect) && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <span className="text-gray-900">{option}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <div className="flex items-start gap-2">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-blue-900 mb-1">Explanation</h4>
              <p className="text-blue-800 text-sm">{question.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handleShowExplanation}
          disabled={!isAnswered || !!showExplanation}
          className="px-4 py-2 text-blue-600 hover:text-blue-700 disabled:text-gray-400 disabled:cursor-not-allowed font-medium"
        >
          Show Explanation
        </button>

        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
        >
          {currentQuestion < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}
        </button>
      </div>
    </div>
  );
}
