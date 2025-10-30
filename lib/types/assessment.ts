// Assessment Types
export type AssessmentType = "one-time" | "recurring";

export type AssessmentStatus = "draft" | "scheduled" | "active" | "completed" | "archived";

export type RecurrencePattern = "daily" | "weekly" | "monthly" | "custom";

export type AccessControlType = "public" | "private" | "invite-only" | "approval-required";

export type GradingMethod = "points" | "percentage" | "letter-grade" | "pass-fail";

export type DifficultyLevel = "easy" | "medium" | "hard";

export type QuestionType =
  | "mcq"
  | "multiple-select"
  | "true-false"
  | "short-answer"
  | "essay"
  | "matching"
  | "file-upload";

// Question Interfaces
export interface BaseQuestion {
  id: string;
  type: QuestionType;
  questionText: string;
  points: number;
  difficulty: DifficultyLevel;
  tags: string[];
  explanation?: string;
  media?: {
    type: "image" | "video" | "audio";
    url: string;
  };
}

export interface MCQQuestion extends BaseQuestion {
  type: "mcq";
  options: string[];
  correctAnswer: number;
}

export interface MultipleSelectQuestion extends BaseQuestion {
  type: "multiple-select";
  options: string[];
  correctAnswers: number[];
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: "true-false";
  correctAnswer: boolean;
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: "short-answer";
  keywords: string[];
  characterLimit?: number;
}

export interface EssayQuestion extends BaseQuestion {
  type: "essay";
  wordLimit?: number;
  gradingRubric?: string;
  guidelines?: string;
}

export interface MatchingQuestion extends BaseQuestion {
  type: "matching";
  pairs: Array<{ left: string; right: string }>;
}

export interface FileUploadQuestion extends BaseQuestion {
  type: "file-upload";
  allowedFileTypes: string[];
  maxFileSize: number; // in MB
  guidelines?: string;
}

export type Question =
  | MCQQuestion
  | MultipleSelectQuestion
  | TrueFalseQuestion
  | ShortAnswerQuestion
  | EssayQuestion
  | MatchingQuestion
  | FileUploadQuestion;

// Section Interface
export interface AssessmentSection {
  id: string;
  name: string;
  description?: string;
  timeLimit?: number; // in minutes
  questions: Question[];
  randomizeQuestions?: boolean;
}

// Recurrence Configuration
export interface RecurrenceConfig {
  pattern: RecurrencePattern;
  interval: number; // e.g., every 2 days, every 1 week
  daysOfWeek?: number[]; // 0-6 for Sunday-Saturday
  datesOfMonth?: number[]; // 1-31
  time: string; // HH:mm format
  endType: "never" | "after-occurrences" | "on-date";
  endValue?: number | string; // number of occurrences or end date
}

// Timing Configuration
export interface TimingConfig {
  overallTimeLimit?: number; // in minutes
  sectionTimeLimits?: Record<string, number>;
  timeWarnings: number[]; // percentages: 75, 50, 25, etc.
  autoSubmit: boolean;
}

// Anti-Cheating Configuration
export interface AntiCheatingConfig {
  tabSwitchingDetection: boolean;
  fullScreenMode: boolean;
  randomizeQuestions: boolean;
  randomizeAnswers: boolean;
  webcamProctoring: boolean;
  copyPasteDisabled: boolean;
  rightClickDisabled: boolean;
}

// Grading Configuration
export interface GradingConfig {
  method: GradingMethod;
  passingScore: number;
  partialCredit: boolean;
  sectionWeighting?: Record<string, number>;
}

// Certificate Configuration
export interface CertificateConfig {
  enabled: boolean;
  template?: string;
  customText?: string;
}

// Access Control Configuration
export interface AccessControlConfig {
  type: AccessControlType;
  ipRestrictions?: string[];
  locationRestrictions?: string[];
  deviceRestrictions?: string[];
  requiresPayment?: boolean;
}

// Main Assessment Interface
export interface Assessment {
  id: string;
  name: string;
  description: string;
  category: string;
  instructions: string;
  type: AssessmentType;
  status: AssessmentStatus;

  // Scheduling
  startDate?: string;
  endDate?: string;
  timezone: string;
  gracePeriod?: number; // in minutes
  recurrence?: RecurrenceConfig;

  // Content
  sections: AssessmentSection[];
  totalQuestions: number;
  totalPoints: number;

  // Configuration
  timing: TimingConfig;
  accessControl: AccessControlConfig;
  grading: GradingConfig;
  antiCheating: AntiCheatingConfig;
  certificate: CertificateConfig;

  // Attempt Settings
  maxAttempts: number;
  cooldownPeriod?: number; // in hours

  // Results Display
  showResults: boolean;
  showCorrectAnswers: boolean;
  showFeedback: boolean;

  // Metadata
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;

  // Statistics
  views: number;
  registrations: number;
  completions: number;
  averageScore?: number;
}

// Question Bank Item
export interface QuestionBankItem extends Question {
  assessmentId?: string;
  usageCount: number;
  lastUsed?: string;
  createdAt: string;
  updatedAt: string;
}

// Assessment Summary (for lists)
export interface AssessmentSummary {
  id: string;
  name: string;
  category: string;
  type: AssessmentType;
  status: AssessmentStatus;
  totalQuestions: number;
  registrations: number;
  completions: number;
  averageScore?: number;
  startDate?: string;
  createdAt: string;
}
