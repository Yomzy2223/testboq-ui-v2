import { Assessment, AssessmentSummary, Question } from "../types";

// Sample Questions for Question Bank
export const sampleQuestions: Question[] = [
  {
    id: "q1",
    type: "mcq",
    questionText: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
    points: 10,
    difficulty: "easy",
    tags: ["geography", "europe", "capitals"],
    explanation: "Paris is the capital and most populous city of France.",
  },
  {
    id: "q2",
    type: "multiple-select",
    questionText: "Which of the following are programming languages?",
    options: ["Python", "HTML", "JavaScript", "CSS", "Java"],
    correctAnswers: [0, 2, 4],
    points: 15,
    difficulty: "medium",
    tags: ["programming", "technology"],
    explanation:
      "Python, JavaScript, and Java are programming languages. HTML and CSS are markup/styling languages.",
  },
  {
    id: "q3",
    type: "true-false",
    questionText: "The Earth revolves around the Sun.",
    correctAnswer: true,
    points: 5,
    difficulty: "easy",
    tags: ["science", "astronomy"],
    explanation: "The Earth takes approximately 365.25 days to revolve around the Sun.",
  },
  {
    id: "q4",
    type: "short-answer",
    questionText: "What is the chemical symbol for water?",
    keywords: ["H2O", "h2o"],
    characterLimit: 10,
    points: 10,
    difficulty: "easy",
    tags: ["chemistry", "science"],
    explanation: "Water is composed of two hydrogen atoms and one oxygen atom (H₂O).",
  },
  {
    id: "q5",
    type: "essay",
    questionText:
      "Discuss the impact of artificial intelligence on modern society. Include both benefits and challenges.",
    wordLimit: 500,
    points: 30,
    difficulty: "hard",
    tags: ["technology", "ai", "essay"],
    guidelines:
      "Your essay should cover: 1) Current applications of AI, 2) Benefits to society, 3) Challenges and ethical concerns, 4) Future implications",
    gradingRubric:
      "Content (40%), Critical thinking (30%), Organization (20%), Grammar (10%)",
  },
];

// Sample Assessments
export const mockAssessments: Assessment[] = [
  {
    id: "assessment-1",
    name: "JavaScript Fundamentals Certification",
    description:
      "Comprehensive assessment covering core JavaScript concepts including variables, functions, objects, and ES6+ features.",
    category: "Programming",
    instructions:
      "This assessment consists of 30 questions and must be completed within 60 minutes. You have 2 attempts. Passing score is 70%.",
    type: "one-time",
    status: "active",

    startDate: "2024-10-20T09:00:00Z",
    endDate: "2024-12-31T23:59:59Z",
    timezone: "America/Los_Angeles",
    gracePeriod: 10,

    sections: [
      {
        id: "section-1",
        name: "Variables and Data Types",
        description: "Understanding JavaScript variables and data types",
        timeLimit: 15,
        questions: [sampleQuestions[0], sampleQuestions[1]],
        randomizeQuestions: true,
      },
      {
        id: "section-2",
        name: "Functions and Scope",
        description: "Working with functions in JavaScript",
        timeLimit: 20,
        questions: [sampleQuestions[2], sampleQuestions[3]],
      },
    ],
    totalQuestions: 30,
    totalPoints: 300,

    timing: {
      overallTimeLimit: 60,
      timeWarnings: [75, 50, 25, 10],
      autoSubmit: true,
    },

    accessControl: {
      type: "invite-only",
      requiresPayment: true,
    },

    grading: {
      method: "percentage",
      passingScore: 70,
      partialCredit: true,
    },

    antiCheating: {
      tabSwitchingDetection: true,
      fullScreenMode: true,
      randomizeQuestions: true,
      randomizeAnswers: true,
      webcamProctoring: false,
      copyPasteDisabled: true,
      rightClickDisabled: true,
    },

    certificate: {
      enabled: true,
      customText: "This certifies that {name} has successfully completed the JavaScript Fundamentals Certification with a score of {score}%.",
    },

    maxAttempts: 2,
    cooldownPeriod: 24,

    showResults: true,
    showCorrectAnswers: true,
    showFeedback: true,

    createdBy: "user-1",
    createdAt: "2024-10-15T10:00:00Z",
    updatedAt: "2024-10-28T14:30:00Z",
    publishedAt: "2024-10-20T09:00:00Z",

    views: 1847,
    registrations: 456,
    completions: 342,
    averageScore: 78.5,
  },
  {
    id: "assessment-2",
    name: "Weekly Python Skills Assessment",
    description:
      "Recurring weekly assessment to track Python programming skills progress.",
    category: "Programming",
    instructions:
      "Weekly assessment to measure your Python proficiency. Complete all questions to track your progress over time.",
    type: "recurring",
    status: "active",

    timezone: "America/Los_Angeles",
    recurrence: {
      pattern: "weekly",
      interval: 1,
      daysOfWeek: [1], // Monday
      time: "09:00",
      endType: "never",
    },

    sections: [
      {
        id: "section-1",
        name: "Python Basics",
        questions: [sampleQuestions[0], sampleQuestions[1], sampleQuestions[2]],
      },
    ],
    totalQuestions: 20,
    totalPoints: 200,

    timing: {
      overallTimeLimit: 30,
      timeWarnings: [50, 25, 10],
      autoSubmit: true,
    },

    accessControl: {
      type: "private",
    },

    grading: {
      method: "points",
      passingScore: 140,
      partialCredit: false,
    },

    antiCheating: {
      tabSwitchingDetection: true,
      fullScreenMode: false,
      randomizeQuestions: true,
      randomizeAnswers: true,
      webcamProctoring: false,
      copyPasteDisabled: false,
      rightClickDisabled: false,
    },

    certificate: {
      enabled: false,
    },

    maxAttempts: 1,

    showResults: true,
    showCorrectAnswers: false,
    showFeedback: true,

    createdBy: "user-2",
    createdAt: "2024-09-01T10:00:00Z",
    updatedAt: "2024-10-25T11:20:00Z",
    publishedAt: "2024-09-05T09:00:00Z",

    views: 892,
    registrations: 234,
    completions: 189,
    averageScore: 165.3,
  },
  {
    id: "assessment-3",
    name: "Employee Onboarding Assessment",
    description:
      "Comprehensive assessment for new employees covering company policies, culture, and procedures.",
    category: "HR & Compliance",
    instructions:
      "Welcome to our company! This assessment ensures you understand our key policies and procedures.",
    type: "one-time",
    status: "active",

    startDate: "2024-01-01T00:00:00Z",
    timezone: "America/Los_Angeles",

    sections: [
      {
        id: "section-1",
        name: "Company Culture",
        questions: [sampleQuestions[0], sampleQuestions[1]],
      },
      {
        id: "section-2",
        name: "Policies & Procedures",
        questions: [sampleQuestions[2], sampleQuestions[3]],
      },
    ],
    totalQuestions: 25,
    totalPoints: 250,

    timing: {
      overallTimeLimit: 45,
      timeWarnings: [75, 50, 25],
      autoSubmit: false,
    },

    accessControl: {
      type: "invite-only",
    },

    grading: {
      method: "pass-fail",
      passingScore: 80,
      partialCredit: false,
    },

    antiCheating: {
      tabSwitchingDetection: false,
      fullScreenMode: false,
      randomizeQuestions: false,
      randomizeAnswers: false,
      webcamProctoring: false,
      copyPasteDisabled: false,
      rightClickDisabled: false,
    },

    certificate: {
      enabled: true,
      customText: "This certifies that {name} has successfully completed the Employee Onboarding Assessment.",
    },

    maxAttempts: 3,
    cooldownPeriod: 1,

    showResults: true,
    showCorrectAnswers: true,
    showFeedback: true,

    createdBy: "user-1",
    createdAt: "2023-12-15T10:00:00Z",
    updatedAt: "2024-10-20T09:15:00Z",
    publishedAt: "2024-01-01T00:00:00Z",

    views: 3421,
    registrations: 287,
    completions: 279,
    averageScore: 92.4,
  },
  {
    id: "assessment-4",
    name: "Advanced Data Structures",
    description: "In-depth assessment on advanced data structures and algorithms.",
    category: "Computer Science",
    instructions: "This is an advanced assessment covering trees, graphs, heaps, and advanced algorithms.",
    type: "one-time",
    status: "draft",

    timezone: "America/Los_Angeles",

    sections: [
      {
        id: "section-1",
        name: "Trees and Graphs",
        questions: [sampleQuestions[0]],
      },
    ],
    totalQuestions: 15,
    totalPoints: 150,

    timing: {
      overallTimeLimit: 90,
      timeWarnings: [75, 50, 25],
      autoSubmit: true,
    },

    accessControl: {
      type: "public",
    },

    grading: {
      method: "percentage",
      passingScore: 75,
      partialCredit: true,
    },

    antiCheating: {
      tabSwitchingDetection: true,
      fullScreenMode: true,
      randomizeQuestions: true,
      randomizeAnswers: true,
      webcamProctoring: true,
      copyPasteDisabled: true,
      rightClickDisabled: true,
    },

    certificate: {
      enabled: true,
    },

    maxAttempts: 2,
    cooldownPeriod: 48,

    showResults: false,
    showCorrectAnswers: false,
    showFeedback: false,

    createdBy: "user-3",
    createdAt: "2024-10-28T14:00:00Z",
    updatedAt: "2024-10-28T14:00:00Z",

    views: 0,
    registrations: 0,
    completions: 0,
  },
  {
    id: "assessment-5",
    name: "Marketing Fundamentals Exam",
    description: "Assessment covering digital marketing, SEO, and social media strategies.",
    category: "Marketing",
    instructions: "Demonstrate your understanding of modern marketing principles and practices.",
    type: "one-time",
    status: "scheduled",

    startDate: "2024-11-15T09:00:00Z",
    endDate: "2024-12-15T23:59:59Z",
    timezone: "America/New_York",

    sections: [
      {
        id: "section-1",
        name: "Digital Marketing Basics",
        questions: [sampleQuestions[0], sampleQuestions[1]],
      },
    ],
    totalQuestions: 40,
    totalPoints: 400,

    timing: {
      overallTimeLimit: 75,
      timeWarnings: [50, 25, 10],
      autoSubmit: true,
    },

    accessControl: {
      type: "invite-only",
      requiresPayment: true,
    },

    grading: {
      method: "letter-grade",
      passingScore: 60,
      partialCredit: true,
    },

    antiCheating: {
      tabSwitchingDetection: true,
      fullScreenMode: false,
      randomizeQuestions: true,
      randomizeAnswers: false,
      webcamProctoring: false,
      copyPasteDisabled: false,
      rightClickDisabled: false,
    },

    certificate: {
      enabled: true,
    },

    maxAttempts: 1,

    showResults: true,
    showCorrectAnswers: true,
    showFeedback: true,

    createdBy: "user-2",
    createdAt: "2024-10-25T11:00:00Z",
    updatedAt: "2024-10-25T11:00:00Z",
    publishedAt: "2024-10-25T11:00:00Z",

    views: 156,
    registrations: 45,
    completions: 0,
  },
];

// Assessment Summaries for List Views
export const assessmentSummaries: AssessmentSummary[] = mockAssessments.map(
  (assessment) => ({
    id: assessment.id,
    name: assessment.name,
    category: assessment.category,
    type: assessment.type,
    status: assessment.status,
    totalQuestions: assessment.totalQuestions,
    registrations: assessment.registrations,
    completions: assessment.completions,
    averageScore: assessment.averageScore,
    startDate: assessment.startDate,
    createdAt: assessment.createdAt,
  })
);
