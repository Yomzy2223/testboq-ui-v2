import { StatsOverview } from "./(dashboard)/_components/stats-overview";
import { WidgetGrid } from "./(dashboard)/_components/widget-grid";
import { RecentActivity } from "./(dashboard)/_components/recent-activity";
import { UpcomingEvents } from "./(dashboard)/_components/upcoming-events";
import { ActionItems } from "./(dashboard)/_components/action-items";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-gray-600 text-lg">
          Welcome back! Here's what's happening with your assessments.
        </p>
      </div>

      {/* Stats Overview */}
      <StatsOverview />

      {/* Main Widget Grid */}
      <WidgetGrid />

      {/* Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <div className="space-y-6">
          <UpcomingEvents />
          <ActionItems />
        </div>
      </div>
    </div>
  );
}
