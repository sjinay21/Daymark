import Task from "../models/Task.js";

async function getStats(userId) {
  const [total, pending, inProgress, completed] = await Promise.all([
    Task.countDocuments({ user: userId }),
    Task.countDocuments({ user: userId, status: "Pending" }),
    Task.countDocuments({ user: userId, status: "In Progress" }),
    Task.countDocuments({ user: userId, status: "Completed" }),
  ]);

  return {
    total,
    pending,
    inProgress,
    completed,
  };
}

export { getStats };
