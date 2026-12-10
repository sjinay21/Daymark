import express from "express";
import * as taskController from "../controllers/taskController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  validateCreateTask,
  validateUpdateTask,
  validateTaskId,
} from "../middleware/validateTask.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", taskController.getTasks);
router.post("/", validateCreateTask, taskController.createTask);
router.put("/:id", validateUpdateTask, taskController.updateTask);
router.delete("/:id", validateTaskId, taskController.deleteTask);

export default router;
