"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreVertical, Edit, Copy, Trash2 } from "lucide-react";
import { sampleQuestions } from "@/lib/mock-data";

const questionTypeLabels = {
  mcq: "Multiple Choice",
  "multiple-select": "Multiple Select",
  "true-false": "True/False",
  "short-answer": "Short Answer",
  essay: "Essay",
  matching: "Matching",
  "file-upload": "File Upload",
};

const difficultyColors = {
  easy: "success",
  medium: "warning",
  hard: "destructive",
} as const;

export function QuestionBankList() {
  // Create more sample questions for demonstration
  const allQuestions = [...sampleQuestions, ...sampleQuestions, ...sampleQuestions];

  return (
    <div className="space-y-3">
      {allQuestions.map((question, index) => (
        <Card
          key={`${question.id}-${index}`}
          className="p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start gap-4">
            {/* Question Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1">
                  <div className="font-medium mb-1 line-clamp-2">
                    {question.questionText}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">
                      {questionTypeLabels[question.type]}
                    </Badge>
                    <Badge variant={difficultyColors[question.difficulty]}>
                      {question.difficulty}
                    </Badge>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground whitespace-nowrap">
                  {question.points} points
                </div>
              </div>

              {/* Tags */}
              {question.tags && question.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {question.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {question.tags.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{question.tags.length - 3} more
                    </Badge>
                  )}
                </div>
              )}

              {/* Answer Preview (for MCQ) */}
              {"options" in question && (
                <div className="mt-3 text-sm text-muted-foreground">
                  <span className="font-medium">Options:</span>{" "}
                  {question.options.slice(0, 2).join(", ")}
                  {question.options.length > 2 && (
                    <span> +{question.options.length - 2} more</span>
                  )}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Copy className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
