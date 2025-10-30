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
          stat.trend === "up" ? "text-emerald-700 bg-emerald-50/80" : "text-rose-700 bg-rose-50/80";

        return (
          <Card key={stat.label} className="group hover:shadow-md transition-shadow bg-white">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <Icon className="h-5 w-5 text-gray-700" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-md ${trendColor}`}>
                  <TrendIcon className="h-3 w-3" />
                  {stat.change}
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-gray-600">{stat.label}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
