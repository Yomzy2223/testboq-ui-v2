import {
  FileText,
  Users,
  DollarSign,
  TrendingUp,
  PieChart,
  Activity,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { dashboardWidgets } from "@/lib/mock-data";
import { formatCurrency, formatPercentage } from "@/lib/utils";

export function WidgetGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Assessments Widget */}
      <Card className="overflow-hidden border-l-4 border-l-blue-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">Assessments</CardTitle>
          <div className="p-2 bg-blue-100 rounded-lg">
            <FileText className="h-5 w-5 text-blue-600" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold bg-gradient-to-br from-blue-600 to-blue-400 bg-clip-text text-transparent">
            {dashboardWidgets.assessments.total}
          </div>
          <p className="text-xs text-muted-foreground mt-1 font-medium">Total assessments</p>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Active</span>
              <Badge variant="success" className="font-semibold">
                {dashboardWidgets.assessments.active}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Draft</span>
              <Badge variant="secondary" className="font-semibold">
                {dashboardWidgets.assessments.draft}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Scheduled</span>
              <Badge variant="info" className="font-semibold">
                {dashboardWidgets.assessments.scheduled}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Participants Widget */}
      <Card className="overflow-hidden border-l-4 border-l-purple-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">Participants</CardTitle>
          <div className="p-2 bg-purple-100 rounded-lg">
            <Users className="h-5 w-5 text-purple-600" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold bg-gradient-to-br from-purple-600 to-purple-400 bg-clip-text text-transparent">
            {dashboardWidgets.participants.total.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground mt-1 font-medium">Total participants</p>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">New today</span>
              <Badge variant="success" className="font-semibold">
                +{dashboardWidgets.participants.newToday}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Active now</span>
              <Badge variant="warning" className="font-semibold">
                {dashboardWidgets.participants.activeNow}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Pending approval</span>
              <Badge variant="destructive" className="font-semibold">
                {dashboardWidgets.participants.pendingApproval}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Revenue Widget */}
      <Card className="overflow-hidden border-l-4 border-l-emerald-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">Revenue</CardTitle>
          <div className="p-2 bg-emerald-100 rounded-lg">
            <DollarSign className="h-5 w-5 text-emerald-600" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold bg-gradient-to-br from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
            {formatCurrency(dashboardWidgets.revenue.month)}
          </div>
          <p className="text-xs text-muted-foreground mt-1 font-medium">This month</p>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Today</span>
              <span className="font-semibold text-gray-900">
                {formatCurrency(dashboardWidgets.revenue.today)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">This week</span>
              <span className="font-semibold text-gray-900">
                {formatCurrency(dashboardWidgets.revenue.week)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Growth</span>
              <span className="text-emerald-600 font-semibold">
                +{formatPercentage(dashboardWidgets.revenue.growth.monthly)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Widget */}
      <Card className="overflow-hidden border-l-4 border-l-amber-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">Performance</CardTitle>
          <div className="p-2 bg-amber-100 rounded-lg">
            <TrendingUp className="h-5 w-5 text-amber-600" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold bg-gradient-to-br from-amber-600 to-amber-400 bg-clip-text text-transparent">
            {dashboardWidgets.performance.averageScore}%
          </div>
          <p className="text-xs text-muted-foreground mt-1 font-medium">Average score</p>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Pass rate</span>
              <span className="font-semibold text-gray-900">
                {dashboardWidgets.performance.passRate}%
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-medium">Completion rate</span>
              <span className="font-semibold text-gray-900">
                {dashboardWidgets.performance.completionRate}%
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Completion Widget */}
      <Card className="overflow-hidden border-l-4 border-l-indigo-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">Completion Funnel</CardTitle>
          <div className="p-2 bg-indigo-100 rounded-lg">
            <PieChart className="h-5 w-5 text-indigo-600" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 mt-2">
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-gray-600 font-medium">Registered</span>
                <span className="font-semibold text-gray-900">3,456</span>
              </div>
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400" style={{ width: "100%" }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-gray-600 font-medium">Started</span>
                <span className="font-semibold text-gray-900">2,987</span>
              </div>
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400" style={{ width: "86%" }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-gray-600 font-medium">Completed</span>
                <span className="font-semibold text-gray-900">2,598</span>
              </div>
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: "75%" }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Now Widget */}
      <Card className="overflow-hidden border-l-4 border-l-rose-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">Active Now</CardTitle>
          <div className="p-2 bg-rose-100 rounded-lg">
            <Activity className="h-5 w-5 text-rose-600" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold bg-gradient-to-br from-rose-600 to-rose-400 bg-clip-text text-transparent">
            {dashboardWidgets.participants.activeNow}
          </div>
          <p className="text-xs text-muted-foreground mt-1 font-medium">
            Participants taking assessments
          </p>
          <div className="mt-4">
            <div className="flex items-center gap-2 bg-emerald-50 rounded-lg p-2.5 border border-emerald-200">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm text-emerald-700 font-medium">
                Live monitoring available
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
