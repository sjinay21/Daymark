/*
// Temporary mock data used only to preview Phase 2 frontend UI.
// Replaced with real API calls from src/services/ in Phase 5 integration.

export const MOCK_USER = {
  name: "Aarav Sharma",
  email: "aarav.sharma@daymark.app",
};

export const INITIAL_MOCK_TASKS = [
  {
    id: "task-1",
    title: "Finalize Q4 sprint planning notes",
    description:
      "Review backlog priorities and summarize action items before afternoon standup.",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-12-10",
  },
  {
    id: "task-2",
    title: "Update API documentation endpoints",
    description:
      "Document request payloads and response status codes for auth and task routes.",
    priority: "Medium",
    status: "Pending",
    dueDate: "2026-12-11",
  },
  {
    id: "task-3",
    title: "Verify mobile layout for task list",
    description:
      "Check spacing, filter controls, and card readability at 375px viewport width.",
    priority: "Medium",
    status: "Completed",
    dueDate: "2026-12-09",
  },
  {
    id: "task-4",
    title: "Prepare MongoDB Atlas cluster",
    description:
      "Create database user and verify connection string environment variables.",
    priority: "High",
    status: "Pending",
    dueDate: "2026-12-10",
  },
  {
    id: "task-5",
    title: "Clean up unused template styles",
    description: "Remove starter placeholder rules and unify button spacing.",
    priority: "Low",
    status: "Completed",
    dueDate: "2026-12-08",
  },
  {
    id: "task-6",
    title: "Draft weekly progress summary",
    description:
      "List completed milestones and blockers to share during Friday review.",
    priority: "Low",
    status: "In Progress",
    dueDate: "2026-12-12",
  },
];

export function computeTaskStats(tasks) {
  const list = Array.isArray(tasks) ? tasks : [];

  return {
    total: list.length,
    pending: list.filter((task) => task.status === "Pending").length,
    inProgress: list.filter((task) => task.status === "In Progress").length,
    completed: list.filter((task) => task.status === "Completed").length,
  };
}
*/
