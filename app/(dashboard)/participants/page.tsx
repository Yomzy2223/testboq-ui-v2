import { ParticipantList } from "./_components/participant-list";
import { ParticipantFilters } from "./_components/participant-filters";
import { ParticipantStats } from "./_components/participant-stats";
import { Button } from "@/components/ui/button";
import { UserPlus, Upload } from "lucide-react";

export default function ParticipantsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Participants</h1>
          <p className="text-muted-foreground">
            Manage participants across all assessments
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="h-4 w-4" />
            Import
          </Button>
          <Button>
            <UserPlus className="h-4 w-4" />
            Add Participant
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <ParticipantStats />

      {/* Filters */}
      <ParticipantFilters />

      {/* Participant List */}
      <ParticipantList />
    </div>
  );
}
