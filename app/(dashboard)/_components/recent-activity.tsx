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
  "assessment-published": "text-blue-600 bg-gradient-to-br from-blue-50 to-blue-100/50 ring-1 ring-blue-200/50",
  "participant-registered": "text-emerald-600 bg-gradient-to-br from-emerald-50 to-emerald-100/50 ring-1 ring-emerald-200/50",
  "payment-received": "text-green-600 bg-gradient-to-br from-green-50 to-green-100/50 ring-1 ring-green-200/50",
  "assessment-completed": "text-purple-600 bg-gradient-to-br from-purple-50 to-purple-100/50 ring-1 ring-purple-200/50",
  "team-member-added": "text-orange-600 bg-gradient-to-br from-orange-50 to-orange-100/50 ring-1 ring-orange-200/50",
  "report-generated": "text-indigo-600 bg-gradient-to-br from-indigo-50 to-indigo-100/50 ring-1 ring-indigo-200/50",
  "assessment-created": "text-cyan-600 bg-gradient-to-br from-cyan-50 to-cyan-100/50 ring-1 ring-cyan-200/50",
};

export function RecentActivity() {
  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-gray-50 to-transparent pb-4">
        <div className="flex items-start gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl font-bold">Recent Activity</CardTitle>
            <CardDescription className="text-sm mt-0.5">Latest updates from your assessments</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-1">
          {recentActivity.map((activity, index) => {
            const Icon = activityIcons[activity.type];
            const colorClass = activityColors[activity.type];

            return (
              <div key={activity.id} className="group relative">
                {/* Timeline connector */}
                {index < recentActivity.length - 1 && (
                  <div className="absolute left-[22px] top-[44px] w-0.5 h-[calc(100%+4px)] bg-gradient-to-b from-gray-200 to-transparent" />
                )}

                <div className="flex gap-3.5 py-2 px-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="relative z-10">
                    <div
                      className={`w-11 h-11 rounded-full ${colorClass} flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 pt-1">
                    <p className="text-sm font-semibold text-gray-900">
                      {activity.title}
                    </p>
                    <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">
                      {activity.description}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-500">
                      <span>{formatDateTime(new Date(activity.timestamp))}</span>
                      {activity.user !== "System" && (
                        <>
                          <span>•</span>
                          <span className="font-medium">{activity.user}</span>
                        </>
                      )}
                    </div>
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
