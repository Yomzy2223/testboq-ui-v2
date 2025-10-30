// Analytics Types

// Dashboard Widget Data
export interface WidgetData {
  value: number;
  change: number; // percentage change from previous period
  trend: "up" | "down" | "stable";
  label: string;
}

// Assessment Analytics
export interface AssessmentAnalytics {
  assessmentId: string;
  assessmentName: string;

  // Overview Metrics
  totalViews: number;
  totalRegistrations: number;
  totalStarts: number;
  totalCompletions: number;
  totalAbandoned: number;

  // Conversion Rates
  viewToRegistration: number; // percentage
  registrationToStart: number;
  startToCompletion: number;

  // Score Metrics
  averageScore: number;
  medianScore: number;
  highestScore: number;
  lowestScore: number;
  passRate: number;

  // Time Metrics
  averageCompletionTime: number; // in minutes
  medianCompletionTime: number;
  fastestCompletionTime: number;
  slowestCompletionTime: number;

  // Question Performance
  questionAnalytics: QuestionAnalytics[];

  // Trends
  dailyStats: DailyStats[];
}

// Question Analytics
export interface QuestionAnalytics {
  questionId: string;
  questionText: string;
  questionType: string;
  difficulty: string;

  // Performance Metrics
  totalAttempts: number;
  correctAnswers: number;
  incorrectAnswers: number;
  skipped: number;
  successRate: number;

  // Time Metrics
  averageTimeSpent: number; // in seconds
  medianTimeSpent: number;

  // Discrimination Index (-1 to 1, higher is better)
  discriminationIndex: number;

  // Difficulty Index (0 to 1, closer to 0.5 is ideal)
  difficultyIndex: number;

  // Answer Distribution (for MCQ)
  answerDistribution?: Record<string, number>;

  // Common Mistakes
  commonErrors?: string[];
}

// Daily Statistics
export interface DailyStats {
  date: string;
  views: number;
  registrations: number;
  completions: number;
  averageScore: number;
  revenue?: number;
}

// Participant Analytics
export interface ParticipantAnalytics {
  // Demographics
  totalParticipants: number;
  newParticipantsToday: number;
  newParticipantsThisWeek: number;
  newParticipantsThisMonth: number;

  // Status Distribution
  statusDistribution: Record<string, number>;

  // Progress Distribution
  progressDistribution: {
    notStarted: number;
    inProgress: number;
    completed: number;
    abandoned: number;
  };

  // Engagement Metrics
  averageAttempts: number;
  averageTimeSpent: number; // in minutes
  dropoffPoints: DropoffPoint[];

  // Top Performers
  topPerformers: ParticipantPerformance[];

  // Bottom Performers (need help)
  strugglingParticipants: ParticipantPerformance[];
}

// Participant Performance
export interface ParticipantPerformance {
  participantId: string;
  participantName: string;
  email: string;
  score: number;
  completionTime: number;
  rank: number;
  completedAt: string;
}

// Dropoff Point
export interface DropoffPoint {
  questionIndex: number;
  questionText: string;
  dropoffRate: number; // percentage
  dropoffCount: number;
}

// Revenue Analytics
export interface RevenueAnalytics {
  // Overview
  totalRevenue: number;
  todayRevenue: number;
  weekRevenue: number;
  monthRevenue: number;
  yearRevenue: number;

  // Growth
  revenueGrowth: {
    daily: number; // percentage
    weekly: number;
    monthly: number;
    yearly: number;
  };

  // Transactions
  totalTransactions: number;
  successfulTransactions: number;
  failedTransactions: number;
  refundedTransactions: number;

  // Average Values
  averageTransactionValue: number;
  averageRevenuePerParticipant: number;

  // Payment Methods
  paymentMethodDistribution: Record<string, number>;

  // Revenue by Assessment
  revenueByAssessment: Array<{
    assessmentId: string;
    assessmentName: string;
    revenue: number;
    transactions: number;
  }>;

  // Daily Revenue
  dailyRevenue: Array<{
    date: string;
    revenue: number;
    transactions: number;
  }>;
}

// Chart Data Types
export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface TimeSeriesDataPoint {
  date: string;
  value: number;
  label?: string;
}

export interface ComparisonData {
  current: number;
  previous: number;
  change: number; // percentage
  trend: "up" | "down" | "stable";
}

// Report Types
export type ReportType =
  | "performance"
  | "participants"
  | "questions"
  | "revenue"
  | "custom";

export type ExportFormat = "pdf" | "excel" | "csv" | "json" | "xml";

export interface Report {
  id: string;
  name: string;
  type: ReportType;
  assessmentId?: string;
  dateRange: {
    start: string;
    end: string;
  };
  filters?: Record<string, any>;
  createdBy: string;
  createdAt: string;
  scheduledRun?: {
    frequency: "daily" | "weekly" | "monthly";
    dayOfWeek?: number;
    dayOfMonth?: number;
    time: string;
    recipients: string[];
  };
}
