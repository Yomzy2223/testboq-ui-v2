import { Participant, ParticipantSummary } from "../types";

export const mockParticipants: Participant[] = [
  {
    id: "participant-1",
    assessmentId: "assessment-1",
    firstName: "Alice",
    lastName: "Johnson",
    fullName: "Alice Johnson",
    email: "alice.johnson@email.com",
    phone: "+1 (555) 234-5678",
    organization: "TechStart Inc",

    status: "approved",
    progressStatus: "completed",
    paymentStatus: "paid",

    registeredAt: "2024-10-21T10:30:00Z",
    approvedAt: "2024-10-21T10:31:00Z",
    accessCode: "AC-2024-1001",

    currentAttempt: 1,
    maxAttempts: 2,
    attempts: [
      {
        attemptNumber: 1,
        startedAt: "2024-10-22T14:00:00Z",
        completedAt: "2024-10-22T14:52:00Z",
        submittedAt: "2024-10-22T14:52:00Z",
        duration: 3120, // 52 minutes
        score: 285,
        percentage: 95,
        passed: true,
        answers: [],
        flags: [],
      },
    ],

    bestScore: 95,
    latestScore: 95,
    averageScore: 95,
    passed: true,
    certificateIssued: true,

    lastActivityAt: "2024-10-22T14:52:00Z",
    timeSpent: 3120,
  },
  {
    id: "participant-2",
    assessmentId: "assessment-1",
    firstName: "Bob",
    lastName: "Smith",
    fullName: "Bob Smith",
    email: "bob.smith@email.com",
    phone: "+1 (555) 345-6789",

    status: "approved",
    progressStatus: "in-progress",
    paymentStatus: "paid",

    registeredAt: "2024-10-22T09:15:00Z",
    approvedAt: "2024-10-22T09:16:00Z",
    accessCode: "AC-2024-1002",

    currentAttempt: 1,
    maxAttempts: 2,
    attempts: [
      {
        attemptNumber: 1,
        startedAt: "2024-10-23T10:30:00Z",
        duration: 1800, // 30 minutes so far
        answers: [],
        flags: ["tab-switch"],
      },
    ],

    lastActivityAt: "2024-10-23T11:00:00Z",
    timeSpent: 1800,
  },
  {
    id: "participant-3",
    assessmentId: "assessment-1",
    firstName: "Carol",
    lastName: "Williams",
    fullName: "Carol Williams",
    email: "carol.williams@email.com",
    organization: "DataCorp",

    status: "approved",
    progressStatus: "completed",
    paymentStatus: "paid",

    registeredAt: "2024-10-20T14:20:00Z",
    approvedAt: "2024-10-20T14:21:00Z",
    accessCode: "AC-2024-1003",

    currentAttempt: 2,
    maxAttempts: 2,
    attempts: [
      {
        attemptNumber: 1,
        startedAt: "2024-10-21T11:00:00Z",
        completedAt: "2024-10-21T11:55:00Z",
        submittedAt: "2024-10-21T11:55:00Z",
        duration: 3300,
        score: 195,
        percentage: 65,
        passed: false,
        answers: [],
        flags: [],
      },
      {
        attemptNumber: 2,
        startedAt: "2024-10-23T09:00:00Z",
        completedAt: "2024-10-23T09:58:00Z",
        submittedAt: "2024-10-23T09:58:00Z",
        duration: 3480,
        score: 255,
        percentage: 85,
        passed: true,
        answers: [],
        flags: [],
      },
    ],

    bestScore: 85,
    latestScore: 85,
    averageScore: 75,
    passed: true,
    certificateIssued: true,

    lastActivityAt: "2024-10-23T09:58:00Z",
    timeSpent: 6780,
  },
  {
    id: "participant-4",
    assessmentId: "assessment-1",
    firstName: "David",
    lastName: "Brown",
    fullName: "David Brown",
    email: "david.brown@email.com",

    status: "approved",
    progressStatus: "not-started",
    paymentStatus: "paid",

    registeredAt: "2024-10-25T16:45:00Z",
    approvedAt: "2024-10-25T16:46:00Z",
    accessCode: "AC-2024-1004",

    currentAttempt: 0,
    maxAttempts: 2,
    attempts: [],

    lastActivityAt: "2024-10-25T16:46:00Z",
    timeSpent: 0,
  },
  {
    id: "participant-5",
    assessmentId: "assessment-1",
    firstName: "Emma",
    lastName: "Davis",
    fullName: "Emma Davis",
    email: "emma.davis@email.com",
    organization: "InnovateLabs",

    status: "pending",
    progressStatus: "not-started",
    paymentStatus: "unpaid",

    registeredAt: "2024-10-28T11:20:00Z",
    accessCode: "AC-2024-1005",

    currentAttempt: 0,
    maxAttempts: 2,
    attempts: [],

    timeSpent: 0,
  },
  {
    id: "participant-6",
    assessmentId: "assessment-2",
    firstName: "Frank",
    lastName: "Miller",
    fullName: "Frank Miller",
    email: "frank.miller@email.com",

    status: "approved",
    progressStatus: "completed",

    registeredAt: "2024-09-10T08:00:00Z",
    approvedAt: "2024-09-10T08:01:00Z",
    accessCode: "AC-2024-2001",

    currentAttempt: 12,
    maxAttempts: 1,
    attempts: [
      {
        attemptNumber: 12,
        startedAt: "2024-10-28T09:00:00Z",
        completedAt: "2024-10-28T09:28:00Z",
        submittedAt: "2024-10-28T09:28:00Z",
        duration: 1680,
        score: 175,
        percentage: 87.5,
        passed: true,
        answers: [],
        flags: [],
      },
    ],

    bestScore: 90,
    latestScore: 87.5,
    averageScore: 82.5,
    passed: true,

    lastActivityAt: "2024-10-28T09:28:00Z",
    timeSpent: 20160, // Total across all attempts
  },
  {
    id: "participant-7",
    assessmentId: "assessment-3",
    firstName: "Grace",
    lastName: "Lee",
    fullName: "Grace Lee",
    email: "grace.lee@company.com",

    status: "approved",
    progressStatus: "completed",

    registeredAt: "2024-10-01T09:00:00Z",
    approvedAt: "2024-10-01T09:01:00Z",
    invitedBy: "user-1",
    accessCode: "AC-2024-3001",

    currentAttempt: 1,
    maxAttempts: 3,
    attempts: [
      {
        attemptNumber: 1,
        startedAt: "2024-10-01T10:00:00Z",
        completedAt: "2024-10-01T10:38:00Z",
        submittedAt: "2024-10-01T10:38:00Z",
        duration: 2280,
        score: 242,
        percentage: 96.8,
        passed: true,
        answers: [],
        flags: [],
      },
    ],

    bestScore: 96.8,
    latestScore: 96.8,
    averageScore: 96.8,
    passed: true,
    certificateIssued: true,

    lastActivityAt: "2024-10-01T10:38:00Z",
    timeSpent: 2280,
  },
  {
    id: "participant-8",
    assessmentId: "assessment-1",
    firstName: "Henry",
    lastName: "Taylor",
    fullName: "Henry Taylor",
    email: "henry.taylor@email.com",

    status: "approved",
    progressStatus: "abandoned",
    paymentStatus: "refunded",

    registeredAt: "2024-10-24T13:00:00Z",
    approvedAt: "2024-10-24T13:01:00Z",
    accessCode: "AC-2024-1006",

    currentAttempt: 1,
    maxAttempts: 2,
    attempts: [
      {
        attemptNumber: 1,
        startedAt: "2024-10-25T15:00:00Z",
        duration: 900, // 15 minutes before abandoning
        answers: [],
        flags: ["tab-switch", "tab-switch"],
      },
    ],

    lastActivityAt: "2024-10-25T15:15:00Z",
    timeSpent: 900,
  },
];

export const participantSummaries: ParticipantSummary[] = mockParticipants.map(
  (p) => ({
    id: p.id,
    fullName: p.fullName,
    email: p.email,
    status: p.status,
    progressStatus: p.progressStatus,
    currentAttempt: p.currentAttempt,
    bestScore: p.bestScore,
    registeredAt: p.registeredAt,
    lastActivityAt: p.lastActivityAt,
  })
);
