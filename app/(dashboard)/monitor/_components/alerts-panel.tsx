import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, Zap } from "lucide-react";

const alerts = [
  {
    id: "a1",
    type: "security",
    severity: "high",
    participant: "Bob Smith",
    message: "Multiple tab switches detected",
    time: "2 min ago",
  },
  {
    id: "a2",
    type: "behavior",
    severity: "medium",
    participant: "Carol Williams",
    message: "Unusual time spent on question",
    time: "5 min ago",
  },
  {
    id: "a3",
    type: "technical",
    severity: "low",
    participant: "David Brown",
    message: "Connection interrupted",
    time: "8 min ago",
  },
];

const severityColors = {
  high: "destructive",
  medium: "warning",
  low: "secondary",
} as const;

const typeIcons = {
  security: Shield,
  behavior: AlertTriangle,
  technical: Zap,
};

export function AlertsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => {
            const Icon = typeIcons[alert.type as keyof typeof typeIcons];
            return (
              <div
                key={alert.id}
                className="p-3 rounded-lg border hover:border-primary transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      alert.severity === "high"
                        ? "bg-red-100"
                        : alert.severity === "medium"
                        ? "bg-orange-100"
                        : "bg-zinc-100"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        alert.severity === "high"
                          ? "text-red-600"
                          : alert.severity === "medium"
                          ? "text-orange-600"
                          : "text-zinc-600"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={severityColors[alert.severity]}>
                        {alert.severity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {alert.time}
                      </span>
                    </div>
                    <div className="text-sm font-medium mb-1">
                      {alert.participant}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {alert.message}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
