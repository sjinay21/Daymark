import mongoose from "mongoose";
import Task from "../models/Task.js";

async function getStats(userId) {
  const userObjectId = new mongoose.Types.ObjectId(userId);

  const [result] = await Task.aggregate([
    { $match: { user: userObjectId } },
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        pending: { $sum: { $cond: [{ $eq: ["$status", "Pending"] }, 1, 0] } },
        inProgress: { $sum: { $cond: [{ $eq: ["$status", "In Progress"] }, 1, 0] } },
        completed: { $sum: { $cond: [{ $eq: ["$status", "Completed"] }, 1, 0] } },
        high: { $sum: { $cond: [{ $eq: ["$priority", "High"] }, 1, 0] } },
        medium: { $sum: { $cond: [{ $eq: ["$priority", "Medium"] }, 1, 0] } },
        low: { $sum: { $cond: [{ $eq: ["$priority", "Low"] }, 1, 0] } },
      },
    },
  ]);

  if (!result) {
    return { total: 0, pending: 0, inProgress: 0, completed: 0, high: 0, medium: 0, low: 0 };
  }

  return {
    total: result.total,
    pending: result.pending,
    inProgress: result.inProgress,
    completed: result.completed,
    high: result.high,
    medium: result.medium,
    low: result.low,
  };
}

export { getStats };
