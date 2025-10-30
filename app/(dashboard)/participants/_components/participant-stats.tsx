import { Card, CardContent } from "@/components/ui/card";
import { dashboardWidgets } from "@/lib/mock-data";
import { Users, UserCheck, UserX, Clock } from "lucide-react";

export function ParticipantStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {dashboardWidgets.participants.total.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">
                Total Participants
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <UserCheck className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                +{dashboardWidgets.participants.newToday}
              </div>
              <div className="text-sm text-muted-foreground">New Today</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {dashboardWidgets.participants.activeNow}
              </div>
              <div className="text-sm text-muted-foreground">Active Now</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
              <UserX className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {dashboardWidgets.participants.pendingApproval}
              </div>
              <div className="text-sm text-muted-foreground">
                Pending Approval
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
