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
import { AlertTriangle, Circle } from "lucide-react";

const priorityColors = {
  high: "destructive",
  medium: "warning",
  low: "secondary",
} as const;

export function ActionItems() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Action Items</CardTitle>
        <CardDescription>Tasks requiring your attention</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {actionItems.slice(0, 5).map((item) => (
            <div key={item.id} className="flex gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {item.priority === "high" ? (
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                ) : (
                  <Circle className="h-4 w-4 text-zinc-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium">{item.title}</p>
                  {item.count && (
                    <Badge variant={priorityColors[item.priority]}>
                      {item.count}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted-foreground">
                    Due: {formatDate(new Date(item.dueDate))}
                  </span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">
                    {item.assignee}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
