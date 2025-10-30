import { AssessmentList } from "./_components/assessment-list";
import { AssessmentFilters } from "./_components/assessment-filters";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function AssessmentsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Assessments</h1>
          <p className="text-muted-foreground">
            Create and manage your assessments
          </p>
        </div>
        <Link href="/assessments/create">
          <Button>
            <Plus className="h-4 w-4" />
            Create Assessment
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <AssessmentFilters />

      {/* Assessment List */}
      <AssessmentList />
    </div>
  );
}
