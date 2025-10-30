import { Card, CardContent } from "@/components/ui/card";
import { FileText, Circle, CheckSquare, Edit } from "lucide-react";
import { sampleQuestions } from "@/lib/mock-data";

const questionTypeCount = {
  mcq: 45,
  "multiple-select": 23,
  "true-false": 18,
  "short-answer": 12,
  essay: 8,
  matching: 5,
  "file-upload": 3,
};

const total = Object.values(questionTypeCount).reduce((a, b) => a + b, 0);

export function QuestionBankStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{total}</div>
              <div className="text-sm text-muted-foreground">
                Total Questions
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <Circle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{questionTypeCount.mcq}</div>
              <div className="text-sm text-muted-foreground">
                Multiple Choice
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <CheckSquare className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {questionTypeCount["multiple-select"]}
              </div>
              <div className="text-sm text-muted-foreground">
                Multiple Select
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <Edit className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {questionTypeCount["short-answer"] + questionTypeCount.essay}
              </div>
              <div className="text-sm text-muted-foreground">
                Text Response
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
