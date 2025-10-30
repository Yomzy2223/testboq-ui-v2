import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { currentUser } from "@/lib/mock-data";

export function NotificationSettings() {
  const { preferences } = currentUser;

  return (
    <div className="space-y-6">
      {/* Email Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Email Notifications</CardTitle>
          <CardDescription>Manage what emails you receive</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Assessment Published</div>
              <div className="text-sm text-muted-foreground">
                When an assessment is published
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.email.assessmentPublished}
              className="h-4 w-4"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Participant Registered</div>
              <div className="text-sm text-muted-foreground">
                When a new participant registers
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.email.participantRegistered}
              className="h-4 w-4"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Assessment Completed</div>
              <div className="text-sm text-muted-foreground">
                When a participant completes an assessment
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.email.assessmentCompleted}
              className="h-4 w-4"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Payment Received</div>
              <div className="text-sm text-muted-foreground">
                When a payment is received
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.email.paymentReceived}
              className="h-4 w-4"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Security Alerts</div>
              <div className="text-sm text-muted-foreground">
                Important security notifications
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.email.securityAlerts}
              className="h-4 w-4"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Weekly Digest</div>
              <div className="text-sm text-muted-foreground">
                Weekly summary of your assessments
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.email.weeklyDigest}
              className="h-4 w-4"
            />
          </div>
        </CardContent>
      </Card>

      {/* In-App Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>In-App Notifications</CardTitle>
          <CardDescription>Manage notification preferences within the app</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Assessment Activity</div>
              <div className="text-sm text-muted-foreground">
                Updates about your assessments
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.inApp.assessmentPublished}
              className="h-4 w-4"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Participant Activity</div>
              <div className="text-sm text-muted-foreground">
                Updates about participants
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.inApp.participantRegistered}
              className="h-4 w-4"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Security Alerts</div>
              <div className="text-sm text-muted-foreground">
                Important security notifications
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked={preferences.notifications.inApp.securityAlerts}
              className="h-4 w-4"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
