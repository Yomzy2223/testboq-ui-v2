import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { upcomingEvents } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import { Calendar, AlertCircle } from "lucide-react";

export function UpcomingEvents() {
  return (
    <Card className="bg-gradient-to-br from-blue-50/30 via-white to-white">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-600" />
          <CardTitle className="text-lg font-bold">Upcoming Events</CardTitle>
        </div>
        <CardDescription className="text-sm">Scheduled activities and deadlines</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingEvents.map((event) => {
            const eventDate = new Date(event.date);
            const day = eventDate.getDate();
            const month = eventDate.toLocaleString('default', { month: 'short' });

            return (
              <div
                key={event.id}
                className="group flex gap-3 p-3 bg-white rounded-xl border border-gray-200/60 hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                {/* Calendar Date Block */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex flex-col items-center justify-center text-white shadow-md">
                    <span className="text-xs font-semibold uppercase">{month}</span>
                    <span className="text-xl font-bold leading-none">{day}</span>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {event.title}
                    </h4>
                    {event.actionRequired && (
                      <Badge variant="warning" className="flex items-center gap-1 shadow-sm">
                        <AlertCircle className="h-3 w-3" />
                        <span className="text-xs">Action</span>
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                  <p className="text-xs text-blue-600 font-medium mt-1">
                    {formatDateTime(eventDate)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
