"use client";

import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface BasicInfoStepProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function BasicInfoStep({ formData, setFormData }: BasicInfoStepProps) {
  return (
    <div className="space-y-6">
      {/* Assessment Name */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Assessment Name *</label>
        <Input
          placeholder="e.g., JavaScript Fundamentals Certification"
          defaultValue={formData.name}
        />
        <p className="text-xs text-muted-foreground">
          Choose a clear, descriptive name for your assessment
        </p>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Description *</label>
        <textarea
          className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Describe what this assessment covers..."
          defaultValue={formData.description}
        />
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Category *</label>
        <Select defaultValue={formData.category || ""}>
          <option value="">Select a category</option>
          <option value="Programming">Programming</option>
          <option value="Computer Science">Computer Science</option>
          <option value="HR & Compliance">HR & Compliance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
          <option value="Finance">Finance</option>
          <option value="Design">Design</option>
          <option value="Other">Other</option>
        </Select>
      </div>

      {/* Assessment Type */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Assessment Type *</label>
        <div className="grid grid-cols-2 gap-4">
          <button className="p-4 border-2 border-primary bg-primary/5 rounded-lg text-left hover:bg-primary/10 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">One-Time</span>
              <Badge variant="default">Most Common</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Single assessment with a fixed start and end date
            </p>
          </button>

          <button className="p-4 border-2 border-zinc-200 rounded-lg text-left hover:bg-zinc-50 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">Recurring</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Repeating assessment (daily, weekly, monthly)
            </p>
          </button>
        </div>
      </div>

      {/* Instructions */}
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Instructions for Participants
        </label>
        <textarea
          className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Provide clear instructions for participants..."
          defaultValue={formData.instructions}
        />
        <p className="text-xs text-muted-foreground">
          These instructions will be shown to participants before they start
        </p>
      </div>
    </div>
  );
}
