import { LiveMetrics } from "./_components/live-metrics";
import { ActiveParticipants } from "./_components/active-participants";
import { AlertsPanel } from "./_components/alerts-panel";
import { Button } from "@/components/ui/button";
import { RefreshCw, Pause } from "lucide-react";

export default function LiveMonitoringPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">
              Live Monitoring
            </h1>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium">Live</span>
            </div>
          </div>
          <p className="text-muted-foreground mt-1">
            Real-time monitoring of active assessments
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Pause className="h-4 w-4" />
            Pause Updates
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Live Metrics */}
      <LiveMetrics />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActiveParticipants />
        </div>
        <div>
          <AlertsPanel />
        </div>
      </div>
    </div>
  );
}
