import { AnalyticsOverview } from "./_components/analytics-overview";
import { PerformanceCharts } from "./_components/performance-charts";
import { QuestionAnalytics } from "./_components/question-analytics";
import { RevenueAnalytics } from "./_components/revenue-analytics";
import { Button } from "@/components/ui/button";
import { Download, Calendar } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Analytics & Reports
          </h1>
          <p className="text-muted-foreground">
            Comprehensive insights into your assessments
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4" />
            Last 30 Days
          </Button>
          <Button>
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <AnalyticsOverview />

      {/* Performance Charts */}
      <PerformanceCharts />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <QuestionAnalytics />
        <RevenueAnalytics />
      </div>
    </div>
  );
}
