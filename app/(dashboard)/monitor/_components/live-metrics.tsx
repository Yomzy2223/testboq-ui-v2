import { Card, CardContent } from "@/components/ui/card";
import { Activity, Users, Clock, AlertTriangle } from "lucide-react";

const metrics = [
  {
    label: "Active Participants",
    value: "34",
    icon: Activity,
    color: "bg-green-100 text-green-600",
  },
  {
    label: "In Progress",
    value: "27",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    label: "Avg. Time Spent",
    value: "18m 32s",
    icon: Clock,
    color: "bg-purple-100 text-purple-600",
  },
  {
    label: "Security Alerts",
    value: "3",
    icon: AlertTriangle,
    color: "bg-red-100 text-red-600",
  },
];

export function LiveMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg ${metric.color} flex items-center justify-center`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="text-sm text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
