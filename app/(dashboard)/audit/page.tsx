import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, FileText, Users, Settings as SettingsIcon, DollarSign } from "lucide-react";
import { formatDateTime, getInitials } from "@/lib/utils";

const auditLogs = [
  {
    id: "log-1",
    action: "Assessment Published",
    user: "Sarah Mitchell",
    targetType: "assessment",
    targetName: "Marketing Fundamentals Exam",
    timestamp: "2024-10-28T14:30:00Z",
    ipAddress: "192.168.1.105",
  },
  {
    id: "log-2",
    action: "Participant Approved",
    user: "John Anderson",
    targetType: "participant",
    targetName: "Emma Davis",
    timestamp: "2024-10-28T11:20:00Z",
    ipAddress: "192.168.1.100",
  },
  {
    id: "log-3",
    action: "Payment Received",
    user: "System",
    targetType: "payment",
    targetName: "$199.00 from Alice Johnson",
    timestamp: "2024-10-28T10:15:00Z",
    ipAddress: "192.168.1.100",
  },
  {
    id: "log-4",
    action: "Team Member Added",
    user: "John Anderson",
    targetType: "team",
    targetName: "David Park as Analytics Manager",
    timestamp: "2024-10-27T16:40:00Z",
    ipAddress: "192.168.1.100",
  },
  {
    id: "log-5",
    action: "Settings Updated",
    user: "John Anderson",
    targetType: "settings",
    targetName: "Notification preferences",
    timestamp: "2024-10-27T09:15:00Z",
    ipAddress: "192.168.1.100",
  },
];

const actionIcons = {
  assessment: FileText,
  participant: Users,
  payment: DollarSign,
  team: Users,
  settings: SettingsIcon,
};

const actionColors = {
  assessment: "text-blue-600 bg-blue-50",
  participant: "text-green-600 bg-green-50",
  payment: "text-emerald-600 bg-emerald-50",
  team: "text-orange-600 bg-orange-50",
  settings: "text-purple-600 bg-purple-50",
};

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
        <p className="text-muted-foreground">
          Track all activities and changes in your account
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search logs..." className="pl-10" />
        </div>

        <Select className="w-full sm:w-48">
          <option value="all">All Actions</option>
          <option value="assessment">Assessment</option>
          <option value="participant">Participant</option>
          <option value="payment">Payment</option>
          <option value="team">Team</option>
          <option value="settings">Settings</option>
        </Select>

        <Select className="w-full sm:w-48">
          <option value="all">All Users</option>
          <option value="john">John Anderson</option>
          <option value="sarah">Sarah Mitchell</option>
          <option value="system">System</option>
        </Select>
      </div>

      {/* Audit Log List */}
      <div className="space-y-3">
        {auditLogs.map((log) => {
          const Icon = actionIcons[log.targetType as keyof typeof actionIcons];
          const colorClass = actionColors[log.targetType as keyof typeof actionColors];

          return (
            <Card key={log.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="h-5 w-5" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold mb-1">{log.action}</div>
                      <div className="text-sm text-muted-foreground">
                        {log.targetName}
                      </div>
                    </div>
                    <Badge variant="outline">{log.targetType}</Badge>
                  </div>

                  <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className="text-xs">
                          {getInitials(log.user)}
                        </AvatarFallback>
                      </Avatar>
                      <span>{log.user}</span>
                    </div>
                    <div>•</div>
                    <div>{formatDateTime(new Date(log.timestamp))}</div>
                    <div>•</div>
                    <div>{log.ipAddress}</div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
