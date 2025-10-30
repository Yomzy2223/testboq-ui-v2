"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MoreVertical,
  Eye,
  Edit,
  Copy,
  Archive,
  Trash2,
  Users,
  BarChart3,
} from "lucide-react";
import { assessmentSummaries } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

const statusColors = {
  draft: "secondary",
  active: "success",
  scheduled: "info",
  completed: "default",
  archived: "outline",
} as const;

const typeLabels = {
  "one-time": "One-Time",
  recurring: "Recurring",
};

export function AssessmentList() {
  return (
    <div className="space-y-4">
      {assessmentSummaries.map((assessment) => (
        <Card key={assessment.id} className="p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between gap-4">
            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-3 mb-2">
                <div className="flex-1">
                  <Link
                    href={`/assessments/${assessment.id}`}
                    className="text-lg font-semibold hover:text-primary transition-colors"
                  >
                    {assessment.name}
                  </Link>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={statusColors[assessment.status]}>
                      {assessment.status}
                    </Badge>
                    <Badge variant="outline">{typeLabels[assessment.type]}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {assessment.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>
                    {assessment.registrations} registered
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  <span>
                    {assessment.completions} completed
                  </span>
                </div>
                {assessment.averageScore !== undefined && (
                  <div>
                    Avg Score: <span className="font-medium">{assessment.averageScore}%</span>
                  </div>
                )}
                <div>
                  {assessment.totalQuestions} questions
                </div>
                <div className="ml-auto">
                  Created {formatDate(new Date(assessment.createdAt))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Link href={`/assessments/${assessment.id}`}>
                <Button variant="ghost" size="icon">
                  <Eye className="h-4 w-4" />
                </Button>
              </Link>
              <Link href={`/assessments/${assessment.id}/edit`}>
                <Button variant="ghost" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}

      {/* Empty State */}
      {assessmentSummaries.length === 0 && (
        <Card className="p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-zinc-100 mx-auto mb-4 flex items-center justify-center">
              <BarChart3 className="h-8 w-8 text-zinc-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No assessments found</h3>
            <p className="text-muted-foreground mb-4">
              Get started by creating your first assessment
            </p>
            <Link href="/assessments/create">
              <Button>Create Assessment</Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}
