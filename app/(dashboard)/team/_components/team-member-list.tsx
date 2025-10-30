import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MoreVertical, Mail, Settings } from "lucide-react";
import { teamMembers } from "@/lib/mock-data";
import { getInitials, formatDate } from "@/lib/utils";

const roleColors = {
  owner: "default",
  admin: "success",
  manager: "info",
  creator: "secondary",
  reviewer: "outline",
  viewer: "outline",
} as const;

export function TeamMemberList() {
  return (
    <div className="space-y-3">
      {teamMembers.map((member) => (
        <Card key={member.id} className="p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <Avatar className="h-12 w-12">
              <AvatarImage src={member.avatar} alt={member.fullName} />
              <AvatarFallback>{getInitials(member.fullName)}</AvatarFallback>
            </Avatar>

            {/* Main Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold">{member.fullName}</div>
                  <div className="text-sm text-muted-foreground">
                    {member.email}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant={roleColors[member.role]}>{member.role}</Badge>
                  <Badge variant={member.status === "active" ? "success" : "secondary"}>
                    {member.status}
                  </Badge>
                </div>
              </div>

              {/* Additional Info */}
              <div className="flex items-center gap-6 mt-3 text-sm text-muted-foreground">
                {member.jobTitle && <div>{member.jobTitle}</div>}
                {member.department && <div>{member.department}</div>}
                <div>Joined {formatDate(new Date(member.joinedAt))}</div>
                {member.lastActiveAt && (
                  <div>
                    Last active {formatDate(new Date(member.lastActiveAt))}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Mail className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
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
