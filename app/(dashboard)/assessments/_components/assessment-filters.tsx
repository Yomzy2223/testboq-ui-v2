"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function AssessmentFilters() {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Search */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search assessments..."
          className="pl-10"
        />
      </div>

      {/* Status Filter */}
      <Select className="w-full sm:w-40">
        <option value="all">All Status</option>
        <option value="draft">Draft</option>
        <option value="active">Active</option>
        <option value="scheduled">Scheduled</option>
        <option value="completed">Completed</option>
        <option value="archived">Archived</option>
      </Select>

      {/* Type Filter */}
      <Select className="w-full sm:w-40">
        <option value="all">All Types</option>
        <option value="one-time">One-Time</option>
        <option value="recurring">Recurring</option>
      </Select>

      {/* Sort */}
      <Select className="w-full sm:w-48">
        <option value="created-desc">Newest First</option>
        <option value="created-asc">Oldest First</option>
        <option value="name-asc">Name (A-Z)</option>
        <option value="name-desc">Name (Z-A)</option>
        <option value="registrations-desc">Most Registrations</option>
        <option value="completions-desc">Most Completions</option>
      </Select>

      {/* Advanced Filters Button */}
      <Button variant="outline" size="icon">
        <SlidersHorizontal className="h-4 w-4" />
      </Button>
    </div>
  );
}
