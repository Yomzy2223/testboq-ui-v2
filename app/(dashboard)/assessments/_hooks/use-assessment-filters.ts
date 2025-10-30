"use client";

import { useState, useMemo } from "react";
import { AssessmentSummary, AssessmentStatus, AssessmentType } from "@/lib/types";

export interface AssessmentFilters {
  search: string;
  status: AssessmentStatus | "all";
  type: AssessmentType | "all";
  category: string;
  sortBy: "name" | "created" | "registrations" | "completions";
  sortOrder: "asc" | "desc";
}

export function useAssessmentFilters(assessments: AssessmentSummary[]) {
  const [filters, setFilters] = useState<AssessmentFilters>({
    search: "",
    status: "all",
    type: "all",
    category: "all",
    sortBy: "created",
    sortOrder: "desc",
  });

  const filteredAndSorted = useMemo(() => {
    let result = [...assessments];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(searchLower) ||
          a.category.toLowerCase().includes(searchLower)
      );
    }

    // Status filter
    if (filters.status !== "all") {
      result = result.filter((a) => a.status === filters.status);
    }

    // Type filter
    if (filters.type !== "all") {
      result = result.filter((a) => a.type === filters.type);
    }

    // Category filter
    if (filters.category !== "all") {
      result = result.filter((a) => a.category === filters.category);
    }

    // Sort
    result.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (filters.sortBy) {
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case "created":
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
          break;
        case "registrations":
          aValue = a.registrations;
          bValue = b.registrations;
          break;
        case "completions":
          aValue = a.completions;
          bValue = b.completions;
          break;
        default:
          return 0;
      }

      if (filters.sortOrder === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return result;
  }, [assessments, filters]);

  return {
    filters,
    setFilters,
    filteredAssessments: filteredAndSorted,
  };
}
