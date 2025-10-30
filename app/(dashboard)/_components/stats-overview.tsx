import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { overviewStats } from "@/lib/mock-data";
import { formatCurrency, formatPercentage } from "@/lib/utils";

export function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {overviewStats.map((stat) => {
        const Icon =
          stat.trend === "up"
            ? ArrowUp
            : stat.trend === "down"
            ? ArrowDown
            : Minus;

        const trendColor =
          stat.trend === "up"
            ? "text-emerald-600"
            : stat.trend === "down"
            ? "text-rose-600"
            : "text-gray-500";

        const bgColor =
          stat.trend === "up"
            ? "bg-emerald-50 border-emerald-200"
            : stat.trend === "down"
            ? "bg-rose-50 border-rose-200"
            : "bg-gray-50 border-gray-200";

        // Format value based on label
        const formattedValue = stat.label.includes("Revenue")
          ? formatCurrency(stat.value)
          : stat.value.toLocaleString();

        return (
          <Card key={stat.label} className="overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardContent className="p-6 relative z-10">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {stat.label}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold bg-gradient-to-br from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    {formattedValue}
                  </span>
                </div>
                <div
                  className={`flex items-center gap-1 text-xs font-semibold ${trendColor} ${bgColor} rounded-lg px-2.5 py-1.5 w-fit border`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {formatPercentage(Math.abs(stat.change))}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
