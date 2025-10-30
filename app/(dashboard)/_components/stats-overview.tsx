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
            ? "text-green-600"
            : stat.trend === "down"
            ? "text-red-600"
            : "text-zinc-500";

        const bgColor =
          stat.trend === "up"
            ? "bg-green-50"
            : stat.trend === "down"
            ? "bg-red-50"
            : "bg-zinc-50";

        // Format value based on label
        const formattedValue = stat.label.includes("Revenue")
          ? formatCurrency(stat.value)
          : stat.value.toLocaleString();

        return (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold">{formattedValue}</span>
                  <div
                    className={`flex items-center gap-1 text-xs font-medium ${trendColor} ${bgColor} rounded-full px-2 py-1`}
                  >
                    <Icon className="h-3 w-3" />
                    {formatPercentage(Math.abs(stat.change))}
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
