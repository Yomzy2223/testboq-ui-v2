"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MoreVertical, Mail, Ban, CheckCircle } from "lucide-react";
import { mockParticipants } from "@/lib/mock-data";
import { formatDate, getInitials } from "@/lib/utils";

const statusColors = {
  registered: "secondary",
  approved: "success",
  pending: "warning",
  rejected: "destructive",
  blocked: "destructive",
} as const;

const progressColors = {
  "not-started": "secondary",
  "in-progress": "info",
  completed: "success",
  abandoned: "destructive",
} as const;

export function ParticipantList() {
  return (
    <div className="space-y-3">
      {mockParticipants.slice(0, 10).map((participant) => (
        <Card key={participant.id} className="p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <Avatar className="h-12 w-12">
              <AvatarFallback>
                {getInitials(participant.fullName)}
              </AvatarFallback>
            </Avatar>

            {/* Main Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold">{participant.fullName}</div>
                  <div className="text-sm text-muted-foreground">
                    {participant.email}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant={statusColors[participant.status]}>
                    {participant.status}
                  </Badge>
                  <Badge variant={progressColors[participant.progressStatus]}>
                    {participant.progressStatus}
                  </Badge>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 mt-3 text-sm text-muted-foreground">
                <div>
                  Attempt: <span className="font-medium">{participant.currentAttempt}/{participant.maxAttempts}</span>
                </div>
                {participant.bestScore !== undefined && (
                  <div>
                    Best Score: <span className="font-medium">{participant.bestScore}%</span>
                  </div>
                )}
                <div>
                  Registered: {formatDate(new Date(participant.registeredAt))}
                </div>
                {participant.lastActivityAt && (
                  <div>
                    Last Active: {formatDate(new Date(participant.lastActivityAt))}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {participant.status === "pending" && (
                <>
                  <Button variant="outline" size="sm">
                    <CheckCircle className="h-4 w-4" />
                    Approve
                  </Button>
                  <Button variant="outline" size="sm">
                    <Ban className="h-4 w-4" />
                    Reject
                  </Button>
                </>
              )}
              <Button variant="ghost" size="icon">
                <Mail className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
