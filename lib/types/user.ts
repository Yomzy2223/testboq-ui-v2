// User Types
export type UserRole =
  | "owner"
  | "admin"
  | "manager"
  | "creator"
  | "reviewer"
  | "viewer";

export type SubscriptionTier = "free" | "starter" | "professional" | "enterprise";

export type SubscriptionStatus = "active" | "cancelled" | "expired" | "trial";

// Permission Types
export interface Permissions {
  assessments: {
    create: boolean;
    edit: boolean;
    delete: boolean;
    publish: boolean;
    view: boolean;
  };
  participants: {
    add: boolean;
    edit: boolean;
    remove: boolean;
    view: boolean;
    message: boolean;
  };
  reports: {
    view: boolean;
    export: boolean;
    create: boolean;
    schedule: boolean;
  };
  payments: {
    viewRevenue: boolean;
    configure: boolean;
    processRefunds: boolean;
    viewTransactions: boolean;
  };
  team: {
    invite: boolean;
    edit: boolean;
    remove: boolean;
    manageRoles: boolean;
  };
  settings: {
    edit: boolean;
    view: boolean;
    manageBilling: boolean;
    manageIntegrations: boolean;
  };
}

// User Interface
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  avatar?: string;

  // Profile
  jobTitle?: string;
  organization?: string;
  phone?: string;
  website?: string;
  bio?: string;
  location?: string;

  // Authentication
  emailVerified: boolean;
  phoneVerified: boolean;
  twoFactorEnabled: boolean;

  // Role & Permissions
  role: UserRole;
  permissions: Permissions;
  department?: string;

  // Subscription
  subscription: {
    tier: SubscriptionTier;
    status: SubscriptionStatus;
    startDate: string;
    endDate?: string;
    autoRenew: boolean;
  };

  // Activity
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;

  // Preferences
  preferences: UserPreferences;
}

// User Preferences
export interface UserPreferences {
  language: string;
  timezone: string;
  dateFormat: string;
  timeFormat: "12h" | "24h";
  currency: string;

  notifications: {
    email: {
      assessmentPublished: boolean;
      participantRegistered: boolean;
      assessmentCompleted: boolean;
      paymentReceived: boolean;
      securityAlerts: boolean;
      weeklyDigest: boolean;
    };
    inApp: {
      assessmentPublished: boolean;
      participantRegistered: boolean;
      assessmentCompleted: boolean;
      paymentReceived: boolean;
      securityAlerts: boolean;
    };
    sms: {
      securityAlerts: boolean;
      urgentNotifications: boolean;
    };
  };

  dashboard: {
    layout: "default" | "compact" | "expanded" | "custom";
    widgets: string[];
  };
}

// Team Member Interface
export interface TeamMember {
  id: string;
  userId: string;
  email: string;
  fullName: string;
  avatar?: string;
  jobTitle?: string;
  role: UserRole;
  permissions: Permissions;
  department?: string;
  status: "active" | "suspended" | "invited";
  joinedAt: string;
  lastActiveAt?: string;
}

// Activity Log Entry
export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  targetType: "assessment" | "participant" | "team" | "settings" | "payment";
  targetId?: string;
  targetName?: string;
  description: string;
  metadata?: Record<string, any>;
  timestamp: string;
  ipAddress?: string;
}

// Notification Interface
export interface Notification {
  id: string;
  userId: string;
  type:
    | "system"
    | "assessment"
    | "participant"
    | "payment"
    | "team"
    | "security";
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  actionLabel?: string;
  createdAt: string;
  readAt?: string;
}
