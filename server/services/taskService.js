import Task from "../models/Task.js";

async function getTasks(userId, filters = {}) {
  const query = { user: userId };

  if (filters.search && filters.search.trim() !== "") {
    const escapedSearch = filters.search
      .trim()
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    query.title = { $regex: escapedSearch, $options: "i" };
  }

  if (filters.status && filters.status !== "All") {
    query.status = filters.status;
  }

  if (filters.priority && filters.priority !== "All") {
    query.priority = filters.priority;
  }

  const tasks = await Task.find(query).sort({ createdAt: -1 });
  return tasks;
}

/*
// OLD IMPLEMENTATION - Trimmed description on create
async function createTask(userId, data) {
  const task = await Task.create({
    title: data.title.trim(),
    description: data.description ? data.description.trim() : "",
    priority: data.priority || "Medium",
    dueDate: data.dueDate ? new Date(data.dueDate) : null,
    status: data.status || "Pending",
    user: userId,
  });

  return task;
}
*/
// Replaced: store description directly without trimming to preserve formatting
async function createTask(userId, data) {
  const task = await Task.create({
    title: data.title.trim(),
    description: data.description,
    priority: data.priority || "Medium",
    dueDate: data.dueDate ? new Date(data.dueDate) : null,
    status: data.status || "Pending",
    user: userId,
  });

  return task;
}

async function updateTask(taskId, userId, data) {
  const task = await Task.findOne({ _id: taskId, user: userId });

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  if (data.title !== undefined) {
    task.title = data.title.trim();
  }
  /*
  // OLD IMPLEMENTATION - Trimmed description on update
  if (data.description !== undefined) {
    task.description = data.description ? data.description.trim() : "";
  }
  */
  // Replaced: preserve original description formatting when updating
  if (data.description !== undefined) {
    task.description = data.description;
  }
  if (data.priority !== undefined) {
    task.priority = data.priority;
  }
  if (data.status !== undefined) {
    task.status = data.status;
  }
  if (data.dueDate !== undefined) {
    task.dueDate = data.dueDate ? new Date(data.dueDate) : null;
  }

  await task.save();
  return task;
}

async function deleteTask(taskId, userId) {
  const task = await Task.findOneAndDelete({ _id: taskId, user: userId });

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return task;
}

export { getTasks, createTask, updateTask, deleteTask };
