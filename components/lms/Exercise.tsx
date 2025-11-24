'use client';

import { useState } from 'react';
import { Exercise as ExerciseType } from '@/types/lms';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

interface ExerciseProps {
  exercise: ExerciseType;
}

export default function Exercise({ exercise }: ExerciseProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = () => {
    setShowResult(true);
  };

  const handleReset = () => {
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const isCorrect = selectedAnswer === exercise.correctAnswer;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-6 border-2 border-purple-200">
      <div className="flex items-start gap-3 mb-4">
        <HelpCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 mb-3">Practice Exercise</h4>
          <p className="text-gray-800 mb-4">{exercise.question}</p>

          {exercise.type === 'multiple-choice' && exercise.options && (
            <div className="space-y-2 mb-4">
              {exercise.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const showCorrect = showResult && index === exercise.correctAnswer;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => !showResult && setSelectedAnswer(index)}
                    disabled={showResult}
                    className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                      showCorrect
                        ? 'border-green-500 bg-green-50'
                        : showIncorrect
                        ? 'border-red-500 bg-red-50'
                        : isSelected
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 bg-white hover:border-purple-300'
                    } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        showCorrect
                          ? 'border-green-500'
                          : showIncorrect
                          ? 'border-red-500'
                          : isSelected
                          ? 'border-purple-500 bg-purple-500'
                          : 'border-gray-300'
                      }`}>
                        {showCorrect && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                        {showIncorrect && <XCircle className="w-4 h-4 text-red-500" />}
                        {isSelected && !showResult && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                      <span className="text-gray-900 text-sm">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {showResult && (
            <div className={`p-4 rounded-lg ${
              isCorrect ? 'bg-green-100 border border-green-300' : 'bg-blue-100 border border-blue-300'
            }`}>
              <div className="flex items-start gap-2">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <h5 className={`font-bold mb-1 ${isCorrect ? 'text-green-900' : 'text-blue-900'}`}>
                    {isCorrect ? 'Correct!' : 'Not quite'}
                  </h5>
                  <p className={`text-sm ${isCorrect ? 'text-green-800' : 'text-blue-800'}`}>
                    {exercise.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-4">
            {!showResult ? (
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition-colors"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
