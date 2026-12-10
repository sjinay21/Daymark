import * as taskService from "../services/taskService.js";

async function getTasks(req, res) {
  try {
    const tasks = await taskService.getTasks(req.user.id, req.query);
    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

async function createTask(req, res) {
  try {
    const task = await taskService.createTask(req.user.id, req.body);
    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

async function updateTask(req, res) {
  try {
    const task = await taskService.updateTask(
      req.params.id,
      req.user.id,
      req.body
    );
    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

async function deleteTask(req, res) {
  try {
    await taskService.deleteTask(req.params.id, req.user.id);
    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

export { getTasks, createTask, updateTask, deleteTask };
