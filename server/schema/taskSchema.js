import Joi from "joi";

/*
// OLD IMPLEMENTATION - Description was optional, trimmed, and allowed empty/null
const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(120).required(),
  description: Joi.string().trim().max(500).allow("", null),
  priority: Joi.string().valid("Low", "Medium", "High"),
  dueDate: Joi.date().allow(null, ""),
  status: Joi.string().valid("Pending", "In Progress", "Completed"),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(120),
  description: Joi.string().trim().max(500).allow("", null),
  priority: Joi.string().valid("Low", "Medium", "High"),
  dueDate: Joi.date().allow(null, ""),
  status: Joi.string().valid("Pending", "In Progress", "Completed"),
}).or("title", "description", "priority", "dueDate", "status");
*/

// Replaced: description is required on create, untrimmed, and rejects empty/whitespace-only values
const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(120).required(),
  description: Joi.string()
    .max(500)
    .pattern(/\S/)
    .required()
    .messages({
      "string.empty": "Description is required",
      "string.pattern.base": "Description cannot be empty or whitespace only",
      "any.required": "Description is required",
    }),
  priority: Joi.string().valid("Low", "Medium", "High"),
  dueDate: Joi.date().allow(null, ""),
  status: Joi.string().valid("Pending", "In Progress", "Completed"),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(120),
  description: Joi.string()
    .max(500)
    .pattern(/\S/)
    .messages({
      "string.empty": "Description cannot be empty or whitespace only",
      "string.pattern.base": "Description cannot be empty or whitespace only",
    }),
  priority: Joi.string().valid("Low", "Medium", "High"),
  dueDate: Joi.date().allow(null, ""),
  status: Joi.string().valid("Pending", "In Progress", "Completed"),
}).or("title", "description", "priority", "dueDate", "status");

export { createTaskSchema, updateTaskSchema };
