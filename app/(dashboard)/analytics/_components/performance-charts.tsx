"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dailyStats } from "@/lib/mock-data";

export function PerformanceCharts() {
  const maxValue = Math.max(...dailyStats.map((s) => s.completions));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Completions Trend */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold">Daily Completions Trend</CardTitle>
          <p className="text-sm text-gray-600 mt-1">Assessment completions over time</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Simple Bar Chart */}
            <div className="flex items-end justify-between gap-2 h-56 pt-4">
              {dailyStats.map((stat, index) => {
                const height = (stat.completions / maxValue) * 100;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-lg hover:from-indigo-600 hover:to-purple-600 transition-all cursor-pointer relative group shadow-md"
                      style={{ height: `${height}%`, minHeight: "8px" }}
                    >
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-10">
                        {stat.completions} completions
                      </div>
                    </div>
                    <div className="text-xs font-medium text-gray-600">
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
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold">Score Distribution</CardTitle>
          <p className="text-sm text-gray-600 mt-1">Performance breakdown by score range</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { range: "90-100%", count: 234, percentage: 34, color: "from-emerald-500 to-green-500", badge: "Excellent" },
              { range: "80-89%", count: 312, percentage: 45, color: "from-blue-500 to-cyan-500", badge: "Good" },
              { range: "70-79%", count: 156, percentage: 23, color: "from-amber-500 to-orange-500", badge: "Average" },
              { range: "60-69%", count: 89, percentage: 13, color: "from-orange-500 to-red-500", badge: "Below Avg" },
              { range: "Below 60%", count: 45, percentage: 7, color: "from-red-500 to-rose-500", badge: "Poor" },
            ].map((item) => (
              <div key={item.range} className="group">
                <div className="flex items-center justify-between text-sm mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{item.range}</span>
                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">
                      {item.badge}
                    </span>
                  </div>
                  <span className="font-bold text-gray-700">{item.count}</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${item.color} transition-all duration-500 ease-out group-hover:opacity-90`}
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
