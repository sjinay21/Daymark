"use client";

import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import FilterListIcon from "@mui/icons-material/FilterList";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/constants/tasks";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

export default function TaskFilters({
  searchQuery,
  statusFilter,
  priorityFilter,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onReset,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "All" ||
    priorityFilter !== "All";

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-gray-500">
        <FilterListIcon fontSize="small" />
        <span>Search &amp; Filter Tasks</span>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative w-full md:w-1/2">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
            <SearchIcon fontSize="small" />
          </span>
          <Input
            type="text"
            variant="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tasks by title..."
            ariaLabel="Search tasks by title"
          />
          {searchQuery && (
            <Button
              variant="inputClear"
              onClick={() => onSearchChange("")}
              ariaLabel="Clear search"
            >
              <ClearIcon fontSize="small" />
            </Button>
          )}
        </div>

        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:w-1/2">
          <Select
            variant="filter"
            value={statusFilter}
            onChange={(event) => onStatusChange(event.target.value)}
            ariaLabel="Filter by status"
          >
            <option value="All">All Statuses</option>
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </Select>

          <Select
            variant="filter"
            value={priorityFilter}
            onChange={(event) => onPriorityChange(event.target.value)}
            ariaLabel="Filter by priority"
          >
            <option value="All">All Priorities</option>
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority} Priority
              </option>
            ))}
          </Select>
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            onClick={onReset}
            className="w-full md:w-auto shrink-0"
          >
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}
