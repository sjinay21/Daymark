"use client";

import { useEffect, useState } from "react";

export function useTaskFilters() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  useEffect(() => {
    const trimmedSearch = searchQuery.trim();

    if (!trimmedSearch) {
      setDebouncedSearch("");
      return;
    }

    const timer = setTimeout(() => { setDebouncedSearch(trimmedSearch); }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "All" ||
    priorityFilter !== "All";

  function resetFilters() {
    setSearchQuery("");
    setDebouncedSearch("");
    setStatusFilter("All");
    setPriorityFilter("All");
  }

  return {
    searchQuery,
    setSearchQuery,
    debouncedSearch,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    hasActiveFilters,
    resetFilters,
  };
}
