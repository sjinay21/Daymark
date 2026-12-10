"use client";

import { Toaster, toast } from "react-hot-toast";

// Centralized message dictionary
export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: "Welcome back!",
  LOGIN_ERROR: "Invalid email or password",

  REGISTER_SUCCESS: "Registration successful. Please log in.",
  REGISTER_ERROR: "Registration failed",

  LOGOUT_SUCCESS: "Logged out successfully",

  TASK_CREATED: "Task created successfully",
  TASK_CREATE_ERROR: "Unable to create task",

  TASK_UPDATED: "Task updated successfully",
  TASK_UPDATE_ERROR: "Unable to update task",

  TASK_DELETED: "Task deleted successfully",
  TASK_DELETE_ERROR: "Unable to delete task",

  NAME_UPDATED: "Name updated successfully",
  EMAIL_UPDATED: "Email updated successfully",
  PASSWORD_UPDATED: "Password updated successfully",
  PROFILE_UPDATE_ERROR: "Failed to update profile",

  NETWORK_ERROR: "Something went wrong",
};

// Custom Toaster component with centralized styling
export function CustomToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          fontSize: "14px",
          borderRadius: "10px",
          padding: "14px 20px",
          zIndex: 999999,
          color: "#ffffff",
        },
        success: {
          style: {
            background: "#16a34a",
          },
          iconTheme: {
            primary: "#ffffff",
            secondary: "#16a34a",
          },
        },
        error: {
          style: {
            background: "#ef4444",
          },
          iconTheme: {
            primary: "#ffffff",
            secondary: "#ef4444",
          },
        },
      }}
    />
  );
}

export const showSuccessToast = (message) => {
  toast.success(message);
};

export const showErrorToast = (message) => {
  toast.error(message);
};

export const showDeleteToast = (message) => {
  toast.success(message, {
    style: {
      background: "#ef4444",
      color: "#ffffff",
    },
    iconTheme: {
      primary: "#ffffff",
      secondary: "#ef4444",
    },
  });
};
