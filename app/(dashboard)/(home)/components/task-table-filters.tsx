"use client";

import { TaskFilters } from "@/app/(dashboard)/tasks/types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { FilterX } from "lucide-react";
import { useState } from "react";

type TaskTableFiltersProps = {
  filters: TaskFilters;
  setFilters: React.Dispatch<React.SetStateAction<TaskFilters>>;
};

// Extend TaskFilters to include task_type
interface ExtendedTaskFilters extends TaskFilters {
  task_type?: string;
}

export function TaskTableFilters({
  filters,
  setFilters,
}: TaskTableFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const extendedFilters = filters as ExtendedTaskFilters;

  // Priority options
  const priorityOptions = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
    { value: "critical", label: "Critical" },
  ];

  // Status options
  const statusOptions = [
    { value: "toDo", label: "To Do" },
    { value: "inProgress", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "inReview", label: "In Review" },
    { value: "clientPending", label: "Client Pending" },
    { value: "pending", label: "Pending" },
    { value: "cancelled", label: "Cancelled" },
  ];

  // Type options
  const typeOptions = [
    { value: "feature", label: "Feature" },
    { value: "issue", label: "Issue" },
    { value: "optimization", label: "Optimization" },
    { value: "setup", label: "Setup" },
  ];

  // Handle checkbox change
  const handleFilterChange = (
    filterKey: string,
    value: string,
    checked: boolean
  ) => {
    if (checked) {
      setFilters((prev) => ({
        ...prev,
        [filterKey]: value,
        page: 1, // Reset to first page when filter changes
      }));
    } else {
      setFilters((prev) => {
        const newFilters = { ...prev } as any;
        delete newFilters[filterKey];
        return { ...newFilters, page: 1 };
      });
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setFilters({
      project__uuid: filters.project__uuid,
      page: 1,
      limit: filters.limit,
    });
  };

  // Check if any filter is active
  const hasActiveFilters =
    filters.priority !== undefined ||
    filters.task_status !== undefined ||
    extendedFilters.task_type !== undefined;

  return (
    <div className="bg-gray-50 p-4 rounded-md">
      <div className="flex justify-between items-center mb-4">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm"
        >
          {isExpanded ? "Hide Filters" : "Show Filters"}
        </Button>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            onClick={resetFilters}
            className="text-sm flex items-center gap-1"
          >
            <FilterX className="h-4 w-4" />
            Clear Filters
          </Button>
        )}
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Priority Filter */}
          <div>
            <h3 className="font-medium mb-2">Priority</h3>
            <div className="space-y-2">
              {priorityOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`priority-${option.value}`}
                    checked={filters.priority === option.value}
                    onChange={(e) =>
                      handleFilterChange(
                        "priority",
                        option.value,
                        e.target.checked
                      )
                    }
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <Label htmlFor={`priority-${option.value}`}>
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <h3 className="font-medium mb-2">Status</h3>
            <div className="space-y-2">
              {statusOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`status-${option.value}`}
                    checked={filters.task_status === option.value}
                    onChange={(e) =>
                      handleFilterChange(
                        "task_status",
                        option.value,
                        e.target.checked
                      )
                    }
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <Label htmlFor={`status-${option.value}`}>
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Type Filter */}
          <div>
            <h3 className="font-medium mb-2">Type</h3>
            <div className="space-y-2">
              {typeOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`type-${option.value}`}
                    checked={extendedFilters.task_type === option.value}
                    onChange={(e) =>
                      handleFilterChange(
                        "task_type",
                        option.value,
                        e.target.checked
                      )
                    }
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <Label htmlFor={`type-${option.value}`}>{option.label}</Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
