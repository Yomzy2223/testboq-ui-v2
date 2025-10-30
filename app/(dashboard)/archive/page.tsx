import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, RotateCcw, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";

const archivedAssessments = [
  {
    id: "arch-1",
    name: "Q4 2024 Employee Evaluation",
    archivedAt: "2024-09-30T00:00:00Z",
    completions: 287,
    category: "HR & Compliance",
  },
  {
    id: "arch-2",
    name: "Summer Intern Assessment",
    archivedAt: "2024-08-15T00:00:00Z",
    completions: 45,
    category: "HR & Compliance",
  },
  {
    id: "arch-3",
    name: "React Fundamentals - June 2024",
    archivedAt: "2024-07-01T00:00:00Z",
    completions: 156,
    category: "Programming",
  },
];

export default function ArchivePage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Archive</h1>
        <p className="text-muted-foreground">
          View and manage archived assessments
        </p>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search archived assessments..." className="pl-10" />
        </div>
      </div>

      {/* Archived List */}
      <div className="space-y-3">
        {archivedAssessments.map((assessment) => (
          <Card key={assessment.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-lg">{assessment.name}</h3>
                  <Badge variant="outline">Archived</Badge>
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div>{assessment.category}</div>
                  <div>{assessment.completions} completions</div>
                  <div>
                    Archived {formatDate(new Date(assessment.archivedAt))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <RotateCcw className="h-4 w-4" />
                  Restore
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 text-red-500" />
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {archivedAssessments.length === 0 && (
        <Card className="p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-zinc-100 mx-auto mb-4 flex items-center justify-center">
              <Search className="h-8 w-8 text-zinc-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No archived assessments</h3>
            <p className="text-muted-foreground">
              Archived assessments will appear here
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
