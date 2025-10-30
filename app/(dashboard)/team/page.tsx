import { TeamStats } from "./_components/team-stats";
import { TeamMemberList } from "./_components/team-member-list";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";

export default function TeamPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground">
            Manage your team members and their roles
          </p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4" />
          Invite Team Member
        </Button>
      </div>

      {/* Team Stats */}
      <TeamStats />

      {/* Team Members List */}
      <TeamMemberList />
    </div>
  );
}
