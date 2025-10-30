"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, Eye, Send } from "lucide-react";

interface ReviewStepProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function ReviewStep({ formData, setFormData }: ReviewStepProps) {
  const validationItems = [
    {
      label: "Assessment name and description",
      status: "complete",
      value: "JavaScript Fundamentals Certification",
    },
    {
      label: "At least one question added",
      status: "incomplete",
      value: "0 questions",
    },
    { label: "Grading configuration", status: "complete", value: "70% passing" },
    { label: "Access control settings", status: "complete", value: "Invite only" },
  ];

  const allComplete = validationItems.every((item) => item.status === "complete");

  return (
    <div className="space-y-6">
      {/* Validation Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>Pre-Publishing Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {validationItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg border"
              >
                <div className="flex items-center gap-3">
                  {item.status === "complete" ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-orange-500" />
                  )}
                  <div>
                    <div className="font-medium">{item.label}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.value}
                    </div>
                  </div>
                </div>
                <Badge
                  variant={item.status === "complete" ? "success" : "warning"}
                >
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Assessment Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Assessment Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-muted-foreground">Type</div>
              <div className="font-medium">One-Time Assessment</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Category</div>
              <div className="font-medium">Programming</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total Questions</div>
              <div className="font-medium">0</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total Points</div>
              <div className="font-medium">0</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Time Limit</div>
              <div className="font-medium">60 minutes</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Passing Score</div>
              <div className="font-medium">70%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Publishing Options */}
      <Card>
        <CardHeader>
          <CardTitle>Publishing Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <button className="w-full p-4 border-2 border-primary bg-primary/5 rounded-lg text-left hover:bg-primary/10 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Send className="h-5 w-5 text-primary" />
                <span className="font-semibold">Publish Now</span>
                <Badge variant="default">Recommended</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Make the assessment immediately available to participants
              </p>
            </button>

            <button className="w-full p-4 border-2 border-zinc-200 rounded-lg text-left hover:bg-zinc-50 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Eye className="h-5 w-5 text-muted-foreground" />
                <span className="font-semibold">Preview First</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Test the assessment before making it live
              </p>
            </button>
          </div>

          {!allComplete && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex gap-2">
                <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                <div className="text-sm text-orange-900">
                  <div className="font-medium mb-1">Action Required</div>
                  <div>
                    Please complete all required items before publishing this
                    assessment.
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
