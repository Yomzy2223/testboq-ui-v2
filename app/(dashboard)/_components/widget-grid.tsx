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
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Assessments</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {dashboardWidgets.assessments.total}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Total assessments</p>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Active</span>
              <Badge variant="success">
                {dashboardWidgets.assessments.active}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Draft</span>
              <Badge variant="secondary">
                {dashboardWidgets.assessments.draft}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Scheduled</span>
              <Badge variant="info">
                {dashboardWidgets.assessments.scheduled}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Participants Widget */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Participants</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {dashboardWidgets.participants.total.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Total participants</p>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">New today</span>
              <Badge variant="success">
                +{dashboardWidgets.participants.newToday}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Active now</span>
              <Badge variant="warning">
                {dashboardWidgets.participants.activeNow}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Pending approval</span>
              <Badge variant="destructive">
                {dashboardWidgets.participants.pendingApproval}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Revenue Widget */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Revenue</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatCurrency(dashboardWidgets.revenue.month)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">This month</p>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Today</span>
              <span className="font-medium">
                {formatCurrency(dashboardWidgets.revenue.today)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">This week</span>
              <span className="font-medium">
                {formatCurrency(dashboardWidgets.revenue.week)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Growth</span>
              <span className="text-green-600 font-medium">
                +{formatPercentage(dashboardWidgets.revenue.growth.monthly)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Widget */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Performance</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {dashboardWidgets.performance.averageScore}%
          </div>
          <p className="text-xs text-muted-foreground mt-1">Average score</p>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Pass rate</span>
              <span className="font-medium">
                {dashboardWidgets.performance.passRate}%
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Completion rate</span>
              <span className="font-medium">
                {dashboardWidgets.performance.completionRate}%
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Completion Widget */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completion Funnel</CardTitle>
          <PieChart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-3 mt-2">
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-muted-foreground">Registered</span>
                <span className="font-medium">3,456</span>
              </div>
              <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: "100%" }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-muted-foreground">Started</span>
                <span className="font-medium">2,987</span>
              </div>
              <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: "86%" }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-muted-foreground">Completed</span>
                <span className="font-medium">2,598</span>
              </div>
              <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: "75%" }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Now Widget */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Now</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {dashboardWidgets.participants.activeNow}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Participants taking assessments
          </p>
          <div className="mt-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-muted-foreground">
                Live monitoring available
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
