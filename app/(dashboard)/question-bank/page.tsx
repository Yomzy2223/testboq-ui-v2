import { QuestionBankStats } from "./_components/question-bank-stats";
import { QuestionBankFilters } from "./_components/question-bank-filters";
import { QuestionBankList } from "./_components/question-bank-list";
import { Button } from "@/components/ui/button";
import { Plus, Upload } from "lucide-react";

export default function QuestionBankPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Question Bank</h1>
          <p className="text-muted-foreground">
            Manage and organize your question library
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="h-4 w-4" />
            Import Questions
          </Button>
          <Button>
            <Plus className="h-4 w-4" />
            Create Question
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <QuestionBankStats />

      {/* Filters */}
      <QuestionBankFilters />

      {/* Question List */}
      <QuestionBankList />
    </div>
  );
}
