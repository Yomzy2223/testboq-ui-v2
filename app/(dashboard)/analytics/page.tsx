"use client";

import { AnalyticsOverview } from "./_components/analytics-overview";
import { PerformanceCharts } from "./_components/performance-charts";
import { QuestionAnalytics } from "./_components/question-analytics";
import { RevenueAnalytics } from "./_components/revenue-analytics";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Calendar, Filter, BarChart3, Search } from "lucide-react";
import { useState } from "react";

export default function AnalyticsPage() {
  const [selectedAssessment, setSelectedAssessment] = useState("all");
  const [dateRange, setDateRange] = useState("30");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 via-indigo-900 to-gray-900 bg-clip-text text-transparent">
          Analytics & Reports
        </h1>
        <p className="text-gray-600 text-lg">
          Comprehensive insights into your assessment performance
        </p>
      </div>

      {/* Filter Bar */}
      <Card className="bg-white border-gray-200/60">
        <div className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Assessment Selector */}
            <div className="flex-1 min-w-[280px]">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 block">
                Assessment
              </label>
              <div className="relative">
                <BarChart3 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={selectedAssessment}
                  onChange={(e) => setSelectedAssessment(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm font-medium border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all appearance-none cursor-pointer"
                >
                  <option value="all">All Assessments</option>
                  <option value="1">React Developer Assessment</option>
                  <option value="2">JavaScript Fundamentals Quiz</option>
                  <option value="3">Python Programming Test</option>
                  <option value="4">Data Structures & Algorithms</option>
                  <option value="5">System Design Interview</option>
                </select>
              </div>
            </div>

            {/* Date Range Selector */}
            <div className="min-w-[180px]">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 block">
                Date Range
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm font-medium border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all appearance-none cursor-pointer"
                >
                  <option value="7">Last 7 Days</option>
                  <option value="30">Last 30 Days</option>
                  <option value="90">Last 90 Days</option>
                  <option value="365">Last Year</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 ml-auto">
              <Button variant="outline" className="rounded-xl">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-xl shadow-lg shadow-indigo-500/30">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </Card>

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
