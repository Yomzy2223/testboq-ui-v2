import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, TrendingDown } from "lucide-react";

const questionData = [
  {
    id: "q1",
    text: "What is the capital of France?",
    successRate: 95.2,
    attempts: 456,
    difficulty: "easy",
    status: "good",
  },
  {
    id: "q2",
    text: "Which of the following are programming languages?",
    successRate: 78.5,
    attempts: 456,
    difficulty: "medium",
    status: "good",
  },
  {
    id: "q3",
    text: "Explain the concept of closure in JavaScript",
    successRate: 45.3,
    attempts: 456,
    difficulty: "hard",
    status: "review",
  },
  {
    id: "q4",
    text: "What is the difference between let and var?",
    successRate: 62.8,
    attempts: 456,
    difficulty: "medium",
    status: "warning",
  },
];

export function QuestionAnalytics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Question Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {questionData.map((question) => (
            <div
              key={question.id}
              className="p-3 rounded-lg border hover:border-primary transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1">
                  <div className="font-medium text-sm line-clamp-1">
                    {question.text}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {question.difficulty}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {question.attempts} attempts
                    </span>
                  </div>
                </div>
                {question.status === "good" && (
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                )}
                {question.status === "warning" && (
                  <TrendingDown className="h-5 w-5 text-orange-500 flex-shrink-0" />
                )}
                {question.status === "review" && (
                  <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0" />
                )}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      question.successRate >= 70
                        ? "bg-green-500"
                        : question.successRate >= 50
                        ? "bg-orange-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${question.successRate}%` }}
                  />
                </div>
                <span className="text-sm font-medium w-12 text-right">
                  {question.successRate}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
