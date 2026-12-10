import mongoose from "mongoose";
import { createTaskSchema, updateTaskSchema } from "../schema/taskSchema.js";

function validateCreateTask(req, res, next) {
  const body = req.body || {};

  if (
    typeof body.description !== "string" ||
    body.description.trim().length === 0
  ) {
    return res.status(400).json({ message: "Description is required and cannot be empty", });
  }

  const { error } = createTaskSchema.validate(body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
}

function validateUpdateTask(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid task ID" });
  }

  const body = req.body || {};

  if (body.description !== undefined) {
    if (
      typeof body.description !== "string" ||
      body.description.trim().length === 0
    ) {
      return res.status(400).json({ message: "Description cannot be empty or whitespace only", });
    }
  }

  const { error } = updateTaskSchema.validate(body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
}

function validateTaskId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid task ID" });
  }
  next();
}

export { validateCreateTask, validateUpdateTask, validateTaskId };
