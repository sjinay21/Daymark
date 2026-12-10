import * as Yup from "yup";

export const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export const registerSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name cannot exceed 60 characters")
    .required("Name is required"),
  email: Yup.string()
    .trim()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
});

export const taskSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(2, "Task title must be at least 2 characters")
    .max(120, "Task title cannot exceed 120 characters")
    .required("Task title is required"),
  description: Yup.string()
    .trim()
    .min(2, "Description must be at least 2 characters")
    .max(500, "Description cannot exceed 500 characters")
    .required("Description is required"),
  priority: Yup.string()
    .required("Please select a priority")
    .oneOf(["Low", "Medium", "High"], "Select a valid priority"),
  status: Yup.string()
    .required("Please select a status")
    .oneOf(["Pending", "In Progress", "Completed"], "Select a valid status"),
  dueDate: Yup.string().required("Due date is required"),
});

export const updateNameSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name cannot exceed 60 characters")
    .required("Name is required"),
});

export const updateEmailSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Invalid email address")
    .required("Email is required"),
});

export const updatePasswordSchema = Yup.object({
  currentPassword: Yup.string()
    .min(6, "Current password must be at least 6 characters")
    .required("Current password is required"),
  newPassword: Yup.string()
    .min(6, "New password must be at least 6 characters")
    .notOneOf(
      [Yup.ref("currentPassword")],
      "New password cannot be the same as current password"
    )
    .required("New password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords do not match")
    .required("Please confirm your new password"),
});
