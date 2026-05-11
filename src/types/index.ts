export type QuestionType = 'select' | 'text' | 'yesno' | 'multiselect' | 'number';

export interface Question {
  id: string;
  question: string;
  subtitle?: string;
  tip: string;
  type: QuestionType;
  options?: string[];
  placeholder?: string;
  dependsOn?: { questionId: string; answer: string };
  skippable?: boolean;
  costFactor?: Record<string, number>;
  timelineFactor?: Record<string, number>;
}

export interface UseCaseDefinition {
  id: string;
  shortName: string;
  fullName: string;
  description: string;
  baseTimelineDays: number;
  baseCostPerMonth: number;
  icon: string;
  color: string;
  questions: Question[];
}

export interface Answer {
  questionId: string;
  question: string;
  answer: string;
  skipped?: boolean;
}

export interface UseCaseSession {
  useCaseId: string;
  useCaseName: string;
  answers: Answer[];
  calculatedTimeline: number;
  calculatedCost: number;
  completedAt?: string;
}

export type Theme = 'dark' | 'light';
