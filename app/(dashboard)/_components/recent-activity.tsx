import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recentActivity } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import {
  FileText,
  UserPlus,
  DollarSign,
  CheckCircle,
  Users,
  FileBarChart,
  FilePlus,
} from "lucide-react";

const activityIcons = {
  "assessment-published": FileText,
  "participant-registered": UserPlus,
  "payment-received": DollarSign,
  "assessment-completed": CheckCircle,
  "team-member-added": Users,
  "report-generated": FileBarChart,
  "assessment-created": FilePlus,
};

const activityColors = {
  "assessment-published": "text-blue-600 bg-blue-50",
  "participant-registered": "text-green-600 bg-green-50",
  "payment-received": "text-emerald-600 bg-emerald-50",
  "assessment-completed": "text-purple-600 bg-purple-50",
  "team-member-added": "text-orange-600 bg-orange-50",
  "report-generated": "text-indigo-600 bg-indigo-50",
  "assessment-created": "text-cyan-600 bg-cyan-50",
};

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates from your assessments</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivity.map((activity) => {
            const Icon = activityIcons[activity.type];
            const colorClass = activityColors[activity.type];

            return (
              <div key={activity.id} className="flex gap-4">
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-full ${colorClass} flex items-center justify-center`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {formatDateTime(new Date(activity.timestamp))}
                    </span>
                    {activity.user !== "System" && (
                      <>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          by {activity.user}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
