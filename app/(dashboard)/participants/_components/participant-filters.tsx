import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function ParticipantFilters() {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Search */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search participants..." className="pl-10" />
      </div>

      {/* Status Filter */}
      <Select className="w-full sm:w-48">
        <option value="all">All Status</option>
        <option value="registered">Registered</option>
        <option value="approved">Approved</option>
        <option value="pending">Pending</option>
        <option value="blocked">Blocked</option>
      </Select>

      {/* Progress Filter */}
      <Select className="w-full sm:w-48">
        <option value="all">All Progress</option>
        <option value="not-started">Not Started</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
        <option value="abandoned">Abandoned</option>
      </Select>

      {/* Assessment Filter */}
      <Select className="w-full sm:w-64">
        <option value="all">All Assessments</option>
        <option value="assessment-1">JavaScript Fundamentals</option>
        <option value="assessment-2">Weekly Python Skills</option>
        <option value="assessment-3">Employee Onboarding</option>
      </Select>
    </div>
  );
}
