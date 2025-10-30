// Participant Types
export type ParticipantStatus =
  | "registered"
  | "approved"
  | "pending"
  | "rejected"
  | "blocked";

export type ProgressStatus = "not-started" | "in-progress" | "completed" | "abandoned";

export type PaymentStatus = "paid" | "unpaid" | "partially-paid" | "refunded";

// Participant Interface
export interface Participant {
  id: string;
  assessmentId: string;

  // Personal Information
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string;
  organization?: string;

  // Status
  status: ParticipantStatus;
  progressStatus: ProgressStatus;
  paymentStatus?: PaymentStatus;

  // Registration
  registeredAt: string;
  approvedAt?: string;
  invitedBy?: string;
  accessCode?: string;

  // Assessment Progress
  currentAttempt: number;
  maxAttempts: number;
  attempts: ParticipantAttempt[];

  // Results
  bestScore?: number;
  latestScore?: number;
  averageScore?: number;
  passed?: boolean;
  certificateIssued?: boolean;

  // Activity
  lastActivityAt?: string;
  timeSpent: number; // in seconds

  // Additional Data
  metadata?: Record<string, any>;
}

// Participant Attempt
export interface ParticipantAttempt {
  attemptNumber: number;
  startedAt: string;
  completedAt?: string;
  submittedAt?: string;
  duration: number; // in seconds
  score?: number;
  percentage?: number;
  passed?: boolean;
  answers: ParticipantAnswer[];
  flags: string[]; // security flags (tab switch, etc.)
}

// Participant Answer
export interface ParticipantAnswer {
  questionId: string;
  questionType: string;
  answer: any; // varies by question type
  isCorrect?: boolean;
  pointsEarned?: number;
  pointsPossible: number;
  timeSpent: number; // in seconds
  flagged?: boolean;
  reviewerNotes?: string;
}

// Participant Invitation
export interface ParticipantInvitation {
  id: string;
  assessmentId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  sentAt: string;
  expiresAt?: string;
  acceptedAt?: string;
  status: "pending" | "accepted" | "expired" | "revoked";
  accessCode: string;
  message?: string;
}

// Participant Summary (for lists)
export interface ParticipantSummary {
  id: string;
  fullName: string;
  email: string;
  status: ParticipantStatus;
  progressStatus: ProgressStatus;
  currentAttempt: number;
  bestScore?: number;
  registeredAt: string;
  lastActivityAt?: string;
}

// Participant Communication
export interface ParticipantMessage {
  id: string;
  assessmentId: string;
  participantIds: string[];
  type: "email" | "sms" | "in-app";
  subject?: string;
  message: string;
  sentAt: string;
  sentBy: string;
  delivered: number;
  opened?: number;
  clicked?: number;
}

// Bulk Import Result
export interface BulkImportResult {
  total: number;
  successful: number;
  failed: number;
  duplicates: number;
  errors: Array<{
    row: number;
    email: string;
    error: string;
  }>;
}
