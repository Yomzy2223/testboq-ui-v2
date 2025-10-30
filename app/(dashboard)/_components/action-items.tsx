import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { actionItems } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { AlertTriangle, Circle, CheckCircle2 } from "lucide-react";

const priorityColors = {
  high: "destructive",
  medium: "warning",
  low: "secondary",
} as const;

const priorityStyles = {
  high: "text-rose-600 bg-gradient-to-br from-rose-50 to-rose-100/50 ring-1 ring-rose-200/50",
  medium: "text-amber-600 bg-gradient-to-br from-amber-50 to-amber-100/50 ring-1 ring-amber-200/50",
  low: "text-gray-600 bg-gradient-to-br from-gray-50 to-gray-100/50 ring-1 ring-gray-200/50",
} as const;

export function ActionItems() {
  return (
    <Card className="bg-gradient-to-br from-amber-50/30 via-white to-white">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-amber-600" />
            <CardTitle className="text-lg font-bold">Action Items</CardTitle>
          </div>
          <Badge variant="destructive" className="font-semibold">
            {actionItems.slice(0, 5).length}
          </Badge>
        </div>
        <CardDescription className="text-sm">Tasks requiring your attention</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {actionItems.slice(0, 5).map((item) => {
            const isPriorityHigh = item.priority === "high";
            const isPriorityMedium = item.priority === "medium";

            return (
              <div
                key={item.id}
                className={`group flex items-start gap-3 p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isPriorityHigh
                    ? "bg-rose-50/50 border-rose-200 hover:border-rose-300 hover:bg-rose-50"
                    : isPriorityMedium
                    ? "bg-amber-50/50 border-amber-200 hover:border-amber-300 hover:bg-amber-50"
                    : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm"
                }`}
              >
                {/* Checkbox */}
                <div className="flex-shrink-0 mt-0.5">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    isPriorityHigh
                      ? "border-rose-400 bg-white"
                      : isPriorityMedium
                      ? "border-amber-400 bg-white"
                      : "border-gray-300 bg-white"
                  }`}>
                    {/* Empty checkbox - could be interactive */}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className={`text-sm font-semibold ${
                      isPriorityHigh
                        ? "text-rose-900"
                        : isPriorityMedium
                        ? "text-amber-900"
                        : "text-gray-900"
                    }`}>
                      {item.title}
                    </p>
                    {item.count && (
                      <Badge
                        variant={priorityColors[item.priority]}
                        className="font-bold text-xs px-2"
                      >
                        {item.count}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Priority indicator */}
                    {isPriorityHigh && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md">
                        <AlertTriangle className="h-3 w-3" />
                        High Priority
                      </span>
                    )}
                    {isPriorityMedium && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                        <AlertTriangle className="h-3 w-3" />
                        Medium
                      </span>
                    )}
                    <span className="text-xs text-gray-600">
                      Due {formatDate(new Date(item.dueDate))}
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs font-medium text-gray-700">
                      {item.assignee}
                    </span>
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
