import { WidgetData, DailyStats, RevenueAnalytics } from "../types";

export const dashboardWidgets = {
  assessments: {
    total: 47,
    active: 12,
    draft: 8,
    scheduled: 3,
    archived: 24,
  },
  participants: {
    total: 3456,
    newToday: 23,
    newThisWeek: 187,
    newThisMonth: 645,
    activeNow: 34,
    pendingApproval: 12,
  },
  revenue: {
    today: 2450.0,
    week: 18750.0,
    month: 72340.0,
    year: 645890.0,
    growth: {
      daily: 12.5,
      weekly: 8.3,
      monthly: 15.7,
      yearly: 42.3,
    },
  },
  performance: {
    averageScore: 78.5,
    passRate: 84.3,
    completionRate: 75.2,
  },
};

export const overviewStats: WidgetData[] = [
  {
    value: 12547,
    change: 12.5,
    trend: "up",
    label: "Total Views",
  },
  {
    value: 3456,
    change: 8.3,
    trend: "up",
    label: "Total Registrations",
  },
  {
    value: 2598,
    change: -2.1,
    trend: "down",
    label: "Total Completions",
  },
  {
    value: 72340,
    change: 15.7,
    trend: "up",
    label: "Total Revenue",
  },
  {
    value: 42.5,
    change: 0.5,
    trend: "stable",
    label: "Avg. Completion Time (min)",
  },
  {
    value: 78.5,
    change: 3.2,
    trend: "up",
    label: "Average Score",
  },
];

export const dailyStats: DailyStats[] = [
  {
    date: "2024-10-22",
    views: 245,
    registrations: 67,
    completions: 52,
    averageScore: 76.8,
    revenue: 1850.0,
  },
  {
    date: "2024-10-23",
    views: 298,
    registrations: 82,
    completions: 61,
    averageScore: 79.2,
    revenue: 2340.0,
  },
  {
    date: "2024-10-24",
    views: 276,
    registrations: 74,
    completions: 58,
    averageScore: 77.5,
    revenue: 2180.0,
  },
  {
    date: "2024-10-25",
    views: 312,
    registrations: 89,
    completions: 71,
    averageScore: 80.1,
    revenue: 2650.0,
  },
  {
    date: "2024-10-26",
    views: 267,
    registrations: 71,
    completions: 54,
    averageScore: 75.9,
    revenue: 1920.0,
  },
  {
    date: "2024-10-27",
    views: 289,
    registrations: 78,
    completions: 63,
    averageScore: 78.6,
    revenue: 2290.0,
  },
  {
    date: "2024-10-28",
    views: 334,
    registrations: 95,
    completions: 76,
    averageScore: 81.3,
    revenue: 2890.0,
  },
];

export const revenueAnalytics: RevenueAnalytics = {
  totalRevenue: 645890.0,
  todayRevenue: 2450.0,
  weekRevenue: 18750.0,
  monthRevenue: 72340.0,
  yearRevenue: 645890.0,

  revenueGrowth: {
    daily: 12.5,
    weekly: 8.3,
    monthly: 15.7,
    yearly: 42.3,
  },

  totalTransactions: 3456,
  successfulTransactions: 3398,
  failedTransactions: 42,
  refundedTransactions: 16,

  averageTransactionValue: 186.95,
  averageRevenuePerParticipant: 186.95,

  paymentMethodDistribution: {
    "Credit Card": 2134,
    PayPal: 892,
    "Bank Transfer": 267,
    Stripe: 105,
  },

  revenueByAssessment: [
    {
      assessmentId: "assessment-1",
      assessmentName: "JavaScript Fundamentals Certification",
      revenue: 85260.0,
      transactions: 456,
    },
    {
      assessmentId: "assessment-5",
      assessmentName: "Marketing Fundamentals Exam",
      revenue: 8415.0,
      transactions: 45,
    },
  ],

  dailyRevenue: dailyStats.map((stat) => ({
    date: stat.date,
    revenue: stat.revenue!,
    transactions: Math.floor(stat.completions * 0.9),
  })),
};

export const recentActivity = [
  {
    id: "activity-1",
    type: "assessment-published" as const,
    title: "New Assessment Published",
    description: "Marketing Fundamentals Exam was published",
    timestamp: "2024-10-28T14:30:00Z",
    user: "Sarah Mitchell",
    targetId: "assessment-5",
  },
  {
    id: "activity-2",
    type: "participant-registered" as const,
    title: "New Participant Registered",
    description: "Emma Davis registered for JavaScript Fundamentals",
    timestamp: "2024-10-28T11:20:00Z",
    user: "System",
    targetId: "participant-5",
  },
  {
    id: "activity-3",
    type: "payment-received" as const,
    title: "Payment Received",
    description: "$199.00 payment received from Alice Johnson",
    timestamp: "2024-10-28T10:15:00Z",
    user: "System",
    targetId: "payment-1",
  },
  {
    id: "activity-4",
    type: "assessment-completed" as const,
    title: "Assessment Completed",
    description: "Frank Miller completed Weekly Python Skills Assessment",
    timestamp: "2024-10-28T09:28:00Z",
    user: "System",
    targetId: "participant-6",
  },
  {
    id: "activity-5",
    type: "team-member-added" as const,
    title: "Team Member Added",
    description: "David Park joined the team as Analytics Manager",
    timestamp: "2024-10-27T16:40:00Z",
    user: "John Anderson",
    targetId: "member-5",
  },
  {
    id: "activity-6",
    type: "report-generated" as const,
    title: "Report Generated",
    description: "Monthly Performance Report generated successfully",
    timestamp: "2024-10-27T09:00:00Z",
    user: "David Park",
    targetId: "report-1",
  },
  {
    id: "activity-7",
    type: "assessment-created" as const,
    title: "Assessment Created",
    description: "Advanced Data Structures assessment created",
    timestamp: "2024-10-26T14:00:00Z",
    user: "Michael Chen",
    targetId: "assessment-4",
  },
];

export const upcomingEvents = [
  {
    id: "event-1",
    type: "scheduled-publish" as const,
    title: "Marketing Fundamentals Exam",
    description: "Scheduled to go live",
    date: "2024-11-15T09:00:00Z",
    actionRequired: false,
  },
  {
    id: "event-2",
    type: "assessment-deadline" as const,
    title: "JavaScript Fundamentals Certification",
    description: "Registration closes",
    date: "2024-12-31T23:59:59Z",
    actionRequired: false,
  },
  {
    id: "event-3",
    type: "recurring-assessment" as const,
    title: "Weekly Python Skills Assessment",
    description: "Next occurrence",
    date: "2024-11-04T09:00:00Z",
    actionRequired: false,
  },
  {
    id: "event-4",
    type: "payment-due" as const,
    title: "Subscription Renewal",
    description: "Enterprise plan renewal",
    date: "2024-12-01T00:00:00Z",
    actionRequired: true,
  },
];

export const actionItems = [
  {
    id: "task-1",
    title: "Review pending participant approvals",
    priority: "high" as const,
    dueDate: "2024-10-29T17:00:00Z",
    status: "pending" as const,
    assignee: "John Anderson",
    count: 12,
  },
  {
    id: "task-2",
    title: "Complete Advanced Data Structures assessment",
    priority: "medium" as const,
    dueDate: "2024-11-01T17:00:00Z",
    status: "in-progress" as const,
    assignee: "Michael Chen",
  },
  {
    id: "task-3",
    title: "Review question analytics for failed questions",
    priority: "medium" as const,
    dueDate: "2024-11-05T17:00:00Z",
    status: "pending" as const,
    assignee: "Emily Rodriguez",
  },
  {
    id: "task-4",
    title: "Process refund requests",
    priority: "high" as const,
    dueDate: "2024-10-30T12:00:00Z",
    status: "pending" as const,
    assignee: "John Anderson",
    count: 3,
  },
  {
    id: "task-5",
    title: "Update certification templates",
    priority: "low" as const,
    dueDate: "2024-11-10T17:00:00Z",
    status: "pending" as const,
    assignee: "Sarah Mitchell",
  },
];
