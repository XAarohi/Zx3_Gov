// LMS Type Definitions

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  estimatedMinutes: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  order: number;
  content: LessonContent;
  quiz?: Quiz;
  estimatedMinutes: number;
}

export interface LessonContent {
  sections: ContentSection[];
}

export interface ContentSection {
  type: 'text' | 'list' | 'example' | 'visual' | 'exercise' | 'callout';
  title?: string;
  content?: string | string[];
  visual?: VisualExample;
  exercise?: Exercise;
  calloutType?: 'info' | 'warning' | 'success' | 'tip';
}

export interface VisualExample {
  type: 'tensor-grid' | 'diagram' | 'table';
  data: any;
  caption?: string;
}

export interface Exercise {
  question: string;
  type: 'multiple-choice' | 'score-decision' | 'text';
  options?: string[];
  correctAnswer?: number | string;
  explanation: string;
}

export interface Quiz {
  questions: QuizQuestion[];
  passingScore: number; // percentage
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  points: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  decision: {
    title: string;
    details: string;
    stakeholders: string;
    timeline: string;
  };
  expertScores: CellScore[];
  learningPoints: string[];
}

export interface CellScore {
  context: 'Self' | 'Other' | 'System';
  domain: 'Governance' | 'Economy' | 'Culture';
  criterion: 'Help' | 'Consent' | 'Undo';
  score: -1 | 0 | 1;
  rationale: string;
}

export interface UserProgress {
  completedLessons: string[];
  quizScores: { [lessonId: string]: number };
  completedModules: string[];
  practiceExercises: { [caseId: string]: number };
  examAttempts: ExamAttempt[];
  certificationDate?: string;
  totalTimeMinutes: number;
}

export interface ExamAttempt {
  date: string;
  score: number;
  passed: boolean;
  answers: { [questionId: string]: number };
}

export interface Certificate {
  recipientName: string;
  certificationDate: string;
  score: number;
  certificateId: string;
}
