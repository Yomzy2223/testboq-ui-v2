import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MessageSquare } from "lucide-react";
import { getInitials } from "@/lib/utils";

const activeParticipants = [
  {
    id: "p1",
    name: "Bob Smith",
    assessment: "JavaScript Fundamentals",
    progress: 67,
    timeElapsed: "32m 15s",
    currentQuestion: "18/30",
    flags: ["tab-switch"],
  },
  {
    id: "p2",
    name: "Alice Johnson",
    assessment: "JavaScript Fundamentals",
    progress: 45,
    timeElapsed: "18m 42s",
    currentQuestion: "14/30",
    flags: [],
  },
  {
    id: "p3",
    name: "Frank Miller",
    assessment: "Weekly Python Skills",
    progress: 85,
    timeElapsed: "24m 08s",
    currentQuestion: "17/20",
    flags: [],
  },
];

export function ActiveParticipants() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Participants</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activeParticipants.map((participant) => (
            <div
              key={participant.id}
              className="p-4 rounded-lg border hover:border-primary transition-colors"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <Avatar>
                  <AvatarFallback>
                    {getInitials(participant.name)}
                  </AvatarFallback>
                </Avatar>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="font-semibold">{participant.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {participant.assessment}
                      </div>
                    </div>
                    {participant.flags.length > 0 && (
                      <Badge variant="destructive">
                        {participant.flags.length} Alert{participant.flags.length > 1 ? 's' : ''}
                      </Badge>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-2">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{participant.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 transition-all"
                        style={{ width: `${participant.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div>Question {participant.currentQuestion}</div>
                    <div>•</div>
                    <div>{participant.timeElapsed}</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
