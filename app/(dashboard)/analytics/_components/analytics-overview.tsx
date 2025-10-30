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
    color: "indigo",
  },
  {
    label: "Average Score",
    value: "78.5%",
    change: "+3.2%",
    trend: "up" as const,
    icon: TrendingUp,
    color: "purple",
  },
  {
    label: "Completion Rate",
    value: "75.2%",
    change: "-2.1%",
    trend: "down" as const,
    icon: Users,
    color: "blue",
  },
  {
    label: "Avg. Time",
    value: "42.5 min",
    change: "+0.5%",
    trend: "up" as const,
    icon: Clock,
    color: "cyan",
  },
];

const colorClasses = {
  indigo: "from-indigo-500 to-indigo-600",
  purple: "from-purple-500 to-purple-600",
  blue: "from-blue-500 to-blue-600",
  cyan: "from-cyan-500 to-cyan-600",
};

export function AnalyticsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === "up" ? ArrowUp : ArrowDown;
        const trendColor =
          stat.trend === "up" ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50";

        return (
          <Card key={stat.label} className="relative overflow-hidden group hover:shadow-lg transition-shadow">
            {/* Gradient accent line */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colorClasses[stat.color as keyof typeof colorClasses]}`} />

            <CardContent className="p-6 pt-7">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg ${trendColor}`}>
                  <TrendIcon className="h-3.5 w-3.5" />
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
