graph TD
    Start([Creator Login]) --> Dashboard[Dashboard/Home]
    
    Dashboard --> CreateNew[Create New Assessment]
    Dashboard --> ManageExisting[Manage Existing Assessments]
    Dashboard --> Analytics[Analytics & Reports]
    Dashboard --> Settings[Account Settings]
    
    %% CREATE NEW ASSESSMENT FLOW
    CreateNew --> AssessmentDetails[Enter Assessment Details]
    AssessmentDetails --> DetailsFill[Name, Description, Category]
    DetailsFill --> AssessmentType{Assessment Type?}
    
    AssessmentType -->|One-Time| OneTime[Configure as One-Time]
    AssessmentType -->|Recurring| Recurring[Configure as Recurring]
    
    Recurring --> RecurringSchedule[Set Recurrence Pattern<br/>Daily/Weekly/Monthly]
    RecurringSchedule --> PaymentCheck
    OneTime --> PaymentCheck{Paid Assessment?}
    
    PaymentCheck -->|Yes| PaymentSetup[Payment Configuration]
    PaymentCheck -->|No| QuestionBank
    
    PaymentSetup --> PricingTiers[Set Pricing Tiers]
    PricingTiers --> PaymentGateway[Select Payment Gateway<br/>Stripe/PayPal/Paystack]
    PaymentGateway --> DiscountCodes[Create Discount Codes<br/>Optional]
    DiscountCodes --> QuestionBank
    
    %% QUESTION MANAGEMENT
    QuestionBank[Question Bank] --> QuestionChoice{Use Existing or<br/>Create New?}
    
    QuestionChoice -->|Create New| CreateQuestions[Create Questions]
    QuestionChoice -->|Use Existing| SelectQuestions[Select from Question Bank]
    QuestionChoice -->|Import| ImportQuestions[Import from CSV/Excel]
    
    CreateQuestions --> QuestionTypes[Select Question Type]
    QuestionTypes --> TypeOptions[MCQ, Multiple Select,<br/>True/False, Short Answer,<br/>Essay, Matching, File Upload]
    TypeOptions --> QuestionDetails[Add Question Text,<br/>Options, Correct Answer]
    QuestionDetails --> DifficultyTag[Tag Difficulty<br/>Easy/Medium/Hard]
    DifficultyTag --> AddMore{Add More Questions?}
    
    AddMore -->|Yes| CreateQuestions
    AddMore -->|No| OrganizeQuestions
    
    SelectQuestions --> OrganizeQuestions[Organize into Sections]
    ImportQuestions --> OrganizeQuestions
    
    OrganizeQuestions --> QuestionSettings[Question Settings]
    QuestionSettings --> Randomization[Enable Randomization?<br/>Questions/Options]
    
    %% ASSESSMENT CONFIGURATION
    Randomization --> AssessmentConfig[Assessment Configuration]
    AssessmentConfig --> Scheduling[Set Schedule<br/>Start/End Dates/Times]
    Scheduling --> TimeLimit[Set Time Limits<br/>Overall & Per-Section]
    TimeLimit --> AccessControl[Access Control<br/>Public/Private/Invite-Only]
    AccessControl --> AttemptSettings[Attempt Settings<br/>Retries, Time Between Attempts]
    AttemptSettings --> PassingCriteria[Set Passing Criteria<br/>Pass Marks, Grading Scale]
    PassingCriteria --> ResultsDisplay[Results Display Options<br/>Score/Answers/Feedback]
    ResultsDisplay --> Certificate{Auto-Generate<br/>Certificates?}
    
    Certificate -->|Yes| CertificateSetup[Configure Certificate<br/>Template & Design]
    Certificate -->|No| AntiCheating
    CertificateSetup --> AntiCheating
    
    AntiCheating[Anti-Cheating Measures<br/>Tab Detection, Randomization]
    AntiCheating --> SaveDraft[Save as Draft]
    
    %% PREVIEW AND PUBLISH
    SaveDraft --> PreviewMode{Preview Assessment?}
    PreviewMode -->|Yes| TestAssessment[Test Assessment<br/>as Participant]
    PreviewMode -->|No| PublishDecision
    TestAssessment --> MakeChanges{Need Changes?}
    
    MakeChanges -->|Yes| AssessmentConfig
    MakeChanges -->|No| PublishDecision{Ready to Publish?}
    
    PublishDecision -->|No| SaveDraft
    PublishDecision -->|Yes| Publish[Publish Assessment]
    
    Publish --> ShareOptions[Generate Share Options]
    ShareOptions --> ShareLinks[Shareable Links]
    ShareOptions --> QRCodes[QR Codes]
    ShareOptions --> InviteSystem[Send Email Invites]
    
    ShareLinks --> Published[Assessment Published]
    QRCodes --> Published
    InviteSystem --> Published
    
    %% MANAGE EXISTING ASSESSMENTS
    ManageExisting --> AssessmentList[View All Assessments]
    AssessmentList --> FilterSort[Filter & Sort<br/>By Status/Date/Category]
    FilterSort --> SelectAssessment[Select Assessment]
    
    SelectAssessment --> ManageOptions{Choose Action}
    ManageOptions -->|Edit| EditAssessment[Edit Assessment<br/>Questions/Settings]
    ManageOptions -->|Clone| CloneAssessment[Clone Assessment]
    ManageOptions -->|Archive| ArchiveAssessment[Archive Assessment]
    ManageOptions -->|Delete| DeleteAssessment[Delete Assessment]
    ManageOptions -->|View Participants| ParticipantManagement
    ManageOptions -->|Monitor Live| LiveMonitoring
    ManageOptions -->|View Reports| ReportingDashboard
    
    EditAssessment --> AssessmentConfig
    CloneAssessment --> AssessmentDetails
    
    %% PARTICIPANT MANAGEMENT
    ParticipantManagement[Participant Management]
    ParticipantManagement --> ParticipantList[View Participant List]
    ParticipantList --> ParticipantActions{Choose Action}
    
    ParticipantActions -->|Invite New| SendInvites[Send Email Invites<br/>with Unique Codes]
    ParticipantActions -->|Bulk Import| BulkImport[Upload Participant List<br/>CSV/Excel]
    ParticipantActions -->|Approve/Reject| ApprovalQueue[Review Registration<br/>Requests]
    ParticipantActions -->|Revoke Access| RevokeAccess[Block/Unblock Participants]
    ParticipantActions -->|Track Progress| ProgressTracking[View Progress<br/>Started/Completed/Abandoned]
    
    SendInvites --> NotificationSettings[Configure Notifications<br/>Email/SMS Reminders]
    BulkImport --> NotificationSettings
    
    %% LIVE MONITORING
    LiveMonitoring[Live Monitoring Dashboard]
    LiveMonitoring --> RealTimeView[Real-Time View]
    RealTimeView --> ActiveParticipants[Active Participants Count]
    ActiveParticipants --> CompletionStatus[Completion Status]
    CompletionStatus --> OngoingAttempts[Ongoing Attempts]
    OngoingAttempts --> AlertsFlags[Alerts & Flags<br/>Tab Switching, Time Issues]
    
    %% ANALYTICS AND REPORTS
    Analytics --> ReportingDashboard[Reporting Dashboard]
    ReportingDashboard --> PerformanceMetrics[Performance Metrics]
    
    PerformanceMetrics --> AverageScores[Average Scores]
    PerformanceMetrics --> PassRates[Pass Rates]
    PerformanceMetrics --> TimeAnalysis[Time Taken Analysis]
    PerformanceMetrics --> QuestionAnalytics[Question Analytics<br/>Difficulty, Success Rate]
    
    ReportingDashboard --> ParticipantReports[Participant Reports]
    ParticipantReports --> IndividualReports[Individual Performance]
    ParticipantReports --> GroupReports[Group Performance]
    
    ReportingDashboard --> RevenueDashboard{Paid Assessment?}
    RevenueDashboard -->|Yes| RevenueTracking[Revenue Tracking<br/>Earnings per Assessment]
    RevenueDashboard -->|No| ExportOptions
    RevenueTracking --> RefundManagement[Refund Management]
    RefundManagement --> ExportOptions
    
    ExportOptions[Export Options<br/>PDF/Excel/CSV]
    ExportOptions --> AuditLogs[Audit Logs<br/>Track All Actions]
    
    %% TEMPLATES
    Published --> SaveTemplate{Save as Template?}
    SaveTemplate -->|Yes| TemplateLibrary[Add to Template Library]
    SaveTemplate -->|No| Dashboard
    TemplateLibrary --> Dashboard
    
    %% COLLABORATION
    Settings --> CollaborationSettings[Collaboration Settings]
    CollaborationSettings --> AddCollaborators[Add/Remove Collaborators<br/>Assign Roles]
    
    style Start fill:#e1f5ff
    style Published fill:#d4edda
    style Dashboard fill:#fff3cd
    style LiveMonitoring fill:#f8d7da
    style ReportingDashboard fill:#d1ecf1