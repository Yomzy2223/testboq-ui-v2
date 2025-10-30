import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Target, Clock } from "lucide-react";
import { ArrowUp, ArrowDown } from "lucide-react";

const stats = [
  {
    label: "Total Completions",
    value: "2,598",
    change: "+12.5%",
    trend: "up" as const,
    icon: Target,
  },
  {
    label: "Average Score",
    value: "78.5%",
    change: "+3.2%",
    trend: "up" as const,
    icon: TrendingUp,
  },
  {
    label: "Completion Rate",
    value: "75.2%",
    change: "-2.1%",
    trend: "down" as const,
    icon: Users,
  },
  {
    label: "Avg. Time",
    value: "42.5 min",
    change: "+0.5%",
    trend: "up" as const,
    icon: Clock,
  },
];

export function AnalyticsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === "up" ? ArrowUp : ArrowDown;
        const trendColor =
          stat.trend === "up" ? "text-green-600" : "text-red-600";

        return (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-10 h-10 rounded-lg ${
                    stat.trend === "up" ? "bg-green-100" : "bg-red-100"
                  } flex items-center justify-center`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      stat.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  />
                </div>
                <div className={`flex items-center gap-1 text-sm ${trendColor}`}>
                  <TrendIcon className="h-4 w-4" />
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
