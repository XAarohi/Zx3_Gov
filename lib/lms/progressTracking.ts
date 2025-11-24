import { UserProgress, ExamAttempt } from '@/types/lms';

const STORAGE_KEY = 'zx3_lms_progress';

// Get user progress from localStorage
export function getProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return getDefaultProgress();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading progress:', error);
  }

  return getDefaultProgress();
}

// Save user progress to localStorage
export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
}

// Reset all progress
export function resetProgress(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error resetting progress:', error);
  }
}

// Mark a lesson as completed
export function markLessonComplete(lessonId: string): UserProgress {
  const progress = getProgress();

  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }

  saveProgress(progress);
  return progress;
}

// Save quiz score
export function saveQuizScore(lessonId: string, score: number): UserProgress {
  const progress = getProgress();

  progress.quizScores[lessonId] = score;

  // Also mark lesson as completed if quiz passed
  if (score >= 70 && !progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }

  saveProgress(progress);
  return progress;
}

// Mark a module as completed
export function markModuleComplete(moduleId: string): UserProgress {
  const progress = getProgress();

  if (!progress.completedModules.includes(moduleId)) {
    progress.completedModules.push(moduleId);
  }

  saveProgress(progress);
  return progress;
}

// Save practice exercise score
export function savePracticeScore(caseId: string, score: number): UserProgress {
  const progress = getProgress();

  // Keep track of best score for each case
  if (!progress.practiceExercises[caseId] || progress.practiceExercises[caseId] < score) {
    progress.practiceExercises[caseId] = score;
  }

  saveProgress(progress);
  return progress;
}

// Save exam attempt
export function saveExamAttempt(attempt: ExamAttempt): UserProgress {
  const progress = getProgress();

  progress.examAttempts.push(attempt);

  // If passed, save certification date
  if (attempt.passed && !progress.certificationDate) {
    progress.certificationDate = attempt.date;
  }

  saveProgress(progress);
  return progress;
}

// Add time to total
export function addTimeSpent(minutes: number): UserProgress {
  const progress = getProgress();

  progress.totalTimeMinutes += minutes;

  saveProgress(progress);
  return progress;
}

// Check if user is certified
export function isCertified(): boolean {
  const progress = getProgress();
  return !!progress.certificationDate;
}

// Get best exam score
export function getBestExamScore(): number | null {
  const progress = getProgress();

  if (progress.examAttempts.length === 0) return null;

  return Math.max(...progress.examAttempts.map(a => a.score));
}

// Get module completion percentage
export function getModuleProgress(moduleId: string, totalLessons: number): number {
  const progress = getProgress();

  const completedInModule = progress.completedLessons.filter(
    lessonId => lessonId.startsWith(moduleId)
  ).length;

  return totalLessons > 0 ? Math.round((completedInModule / totalLessons) * 100) : 0;
}

// Get overall course completion percentage
export function getOverallProgress(totalLessons: number): number {
  const progress = getProgress();

  return totalLessons > 0
    ? Math.round((progress.completedLessons.length / totalLessons) * 100)
    : 0;
}

// Helper to get default empty progress
function getDefaultProgress(): UserProgress {
  return {
    completedLessons: [],
    quizScores: {},
    completedModules: [],
    practiceExercises: {},
    examAttempts: [],
    totalTimeMinutes: 0
  };
}

// Calculate average quiz score
export function getAverageQuizScore(): number | null {
  const progress = getProgress();
  const scores = Object.values(progress.quizScores);

  if (scores.length === 0) return null;

  const sum = scores.reduce((acc, score) => acc + score, 0);
  return Math.round(sum / scores.length);
}
