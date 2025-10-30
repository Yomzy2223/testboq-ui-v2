"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Search,
  BookMarked,
  Upload,
  CheckSquare,
  Circle,
  FileText,
  Edit,
  GripVertical,
} from "lucide-react";

interface QuestionBankStepProps {
  formData: any;
  setFormData: (data: any) => void;
}

const questionTypes = [
  { value: "mcq", label: "Multiple Choice (MCQ)", icon: Circle },
  { value: "multiple-select", label: "Multiple Select", icon: CheckSquare },
  { value: "true-false", label: "True/False", icon: CheckSquare },
  { value: "short-answer", label: "Short Answer", icon: Edit },
  { value: "essay", label: "Essay", icon: FileText },
  { value: "matching", label: "Matching", icon: BookMarked },
  { value: "file-upload", label: "File Upload", icon: Upload },
];

export function QuestionBankStep({
  formData,
  setFormData,
}: QuestionBankStepProps) {
  const [selectedQuestions, setSelectedQuestions] = useState<any[]>([]);

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button>
          <Plus className="h-4 w-4" />
          Create New Question
        </Button>
        <Button variant="outline">
          <BookMarked className="h-4 w-4" />
          Use from Question Bank
        </Button>
        <Button variant="outline">
          <Upload className="h-4 w-4" />
          Import Questions
        </Button>
      </div>

      {/* Question Types Grid */}
      <div>
        <h3 className="text-sm font-medium mb-3">Question Types</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {questionTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.value}
                className="p-3 border rounded-lg text-left hover:bg-zinc-50 hover:border-primary transition-colors group"
              >
                <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary mb-2" />
                <div className="text-sm font-medium">{type.label}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Questions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium">
            Questions ({selectedQuestions.length})
          </h3>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search questions..." className="pl-10" />
          </div>
        </div>

        {selectedQuestions.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-zinc-100 mx-auto mb-4 flex items-center justify-center">
                <FileText className="h-8 w-8 text-zinc-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No questions yet</h3>
              <p className="text-muted-foreground mb-4">
                Start by creating a new question or importing from your question
                bank
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-3">
            {selectedQuestions.map((question, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-start gap-3">
                  <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-medium mb-1">
                          Question {index + 1}
                        </div>
                        <Badge variant="outline">{question.type}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {question.points} points
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-2xl font-bold">{selectedQuestions.length}</div>
          <div className="text-sm text-muted-foreground">Total Questions</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold">
            {selectedQuestions.reduce((acc, q) => acc + (q.points || 0), 0)}
          </div>
          <div className="text-sm text-muted-foreground">Total Points</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold">-</div>
          <div className="text-sm text-muted-foreground">Est. Duration</div>
        </Card>
      </div>
    </div>
  );
}
