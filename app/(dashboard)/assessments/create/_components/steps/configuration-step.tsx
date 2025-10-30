"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Clock, Lock, Award, Shield, Calendar } from "lucide-react";

interface ConfigurationStepProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function ConfigurationStep({
  formData,
  setFormData,
}: ConfigurationStepProps) {
  return (
    <div className="space-y-6">
      {/* Scheduling */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            <CardTitle>Scheduling</CardTitle>
          </div>
          <CardDescription>Set start and end dates for the assessment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Start Date & Time</label>
              <Input type="datetime-local" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">End Date & Time</label>
              <Input type="datetime-local" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Timezone</label>
            <Select>
              <option>America/Los_Angeles (PST)</option>
              <option>America/New_York (EST)</option>
              <option>Europe/London (GMT)</option>
              <option>Asia/Tokyo (JST)</option>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Timing */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <CardTitle>Timing</CardTitle>
          </div>
          <CardDescription>Configure time limits and warnings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Overall Time Limit</label>
              <div className="flex gap-2">
                <Input type="number" placeholder="60" className="flex-1" />
                <span className="flex items-center text-sm text-muted-foreground">
                  minutes
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Grace Period</label>
              <div className="flex gap-2">
                <Input type="number" placeholder="5" className="flex-1" />
                <span className="flex items-center text-sm text-muted-foreground">
                  minutes
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="auto-submit" defaultChecked />
            <label htmlFor="auto-submit" className="text-sm">
              Auto-submit when time expires
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Access Control */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            <CardTitle>Access Control</CardTitle>
          </div>
          <CardDescription>Define who can access this assessment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Access Type</label>
            <Select>
              <option value="public">Public - Anyone with the link</option>
              <option value="private">Private - Specific participants only</option>
              <option value="invite-only">Invite Only - Send invitations</option>
              <option value="approval-required">Approval Required</option>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Maximum Attempts</label>
            <Select>
              <option value="1">1 attempt</option>
              <option value="2">2 attempts</option>
              <option value="3">3 attempts</option>
              <option value="unlimited">Unlimited</option>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Grading */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            <CardTitle>Grading</CardTitle>
          </div>
          <CardDescription>Configure grading and passing criteria</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Grading Method</label>
              <Select>
                <option value="percentage">Percentage</option>
                <option value="points">Points</option>
                <option value="letter-grade">Letter Grade</option>
                <option value="pass-fail">Pass/Fail</option>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Passing Score</label>
              <div className="flex gap-2">
                <Input type="number" placeholder="70" className="flex-1" />
                <span className="flex items-center text-sm text-muted-foreground">
                  %
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="partial-credit" />
            <label htmlFor="partial-credit" className="text-sm">
              Allow partial credit
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="certificate" />
            <label htmlFor="certificate" className="text-sm">
              Generate certificate for passed participants
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Anti-Cheating */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <CardTitle>Anti-Cheating Measures</CardTitle>
          </div>
          <CardDescription>Security features to prevent cheating</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <label htmlFor="tab-detection" className="text-sm">
              Tab switching detection
            </label>
            <input type="checkbox" id="tab-detection" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="fullscreen" className="text-sm">
              Require full screen mode
            </label>
            <input type="checkbox" id="fullscreen" />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="randomize-questions" className="text-sm">
              Randomize question order
            </label>
            <input type="checkbox" id="randomize-questions" />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="randomize-answers" className="text-sm">
              Randomize answer options
            </label>
            <input type="checkbox" id="randomize-answers" />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="copy-paste" className="text-sm">
              Disable copy/paste
            </label>
            <input type="checkbox" id="copy-paste" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
