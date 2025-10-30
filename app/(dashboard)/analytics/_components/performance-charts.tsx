"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dailyStats } from "@/lib/mock-data";

export function PerformanceCharts() {
  const maxValue = Math.max(...dailyStats.map((s) => s.completions));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Completions Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Completions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Simple Bar Chart */}
            <div className="flex items-end justify-between gap-2 h-48">
              {dailyStats.map((stat, index) => {
                const height = (stat.completions / maxValue) * 100;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors cursor-pointer relative group"
                      style={{ height: `${height}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {stat.completions} completions
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(stat.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Score Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Score Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { range: "90-100%", count: 234, percentage: 34 },
              { range: "80-89%", count: 312, percentage: 45 },
              { range: "70-79%", count: 156, percentage: 23 },
              { range: "60-69%", count: 89, percentage: 13 },
              { range: "Below 60%", count: 45, percentage: 7 },
            ].map((item) => (
              <div key={item.range}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium">{item.range}</span>
                  <span className="text-muted-foreground">{item.count}</span>
                </div>
                <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
