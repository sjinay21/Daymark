"use client";

import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/constants/tasks";
import { taskSchema } from "@/components/schema/validation";
import { toDateInputValue } from "@/lib/date";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

export default function TaskModal({
  isOpen,
  initialTask = null,
  loading = false,
  message = "",
  onClose,
  onSubmit,
}) {
  const [title, setTitle] = useState(initialTask?.title || "");
  const [description, setDescription] = useState(
    initialTask?.description || ""
  );
  // const [priority, setPriority] = useState(initialTask?.priority || "Medium");
  // const [status, setStatus] = useState(initialTask?.status || "Pending");
  const [priority, setPriority] = useState(initialTask?.priority || "");
  const [status, setStatus] = useState(initialTask?.status || "");
  // const [dueDate, setDueDate] = useState(initialTask?.dueDate || "");
  const [dueDate, setDueDate] = useState(
    toDateInputValue(initialTask?.dueDate)
  );
  const [errors, setErrors] = useState({});

  if (!isOpen) {
    return null;
  }

  const isEditMode = Boolean(initialTask);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = { title, description, priority, status, dueDate };

    try {
      const validData = await taskSchema.validate(formData, {
        abortEarly: false,
      });
      setErrors({});
      await onSubmit(validData);
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        for (let i = 0; i < error.inner.length; i++) {
          const err = error.inner[i];
          if (!newErrors[err.path]) {
            newErrors[err.path] = err.message;
          }
        }
        setErrors(newErrors);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#03045E]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-md">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-6">
          <h2
            id="task-modal-title"
            className="text-lg font-semibold text-[#03045E]"
          >
            {isEditMode ? "Edit Task" : "Create New Task"}
          </h2>
          <Button
            variant="icon"
            onClick={onClose}
            disabled={loading}
            ariaLabel="Close modal"
          >
            <CloseIcon fontSize="small" />
          </Button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 px-5 py-5 sm:px-6"
          noValidate
        >
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
              Task Title <span className="text-red-600">*</span>
            </label>
            <Input
              type="text"
              variant="primary"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g., Prepare sprint review slides"
              disabled={loading}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-600">{errors.title}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
              Description <span className="text-red-600">*</span>
            </label>
            <Textarea
              rows={3}
              variant="primary"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Enter notes or details for this task..."
              disabled={loading}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-600">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                Priority <span className="text-red-600">*</span>
              </label>
              <Select
                variant="primary"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                disabled={loading}
              >
                <option value="">Select priority</option>
                {TASK_PRIORITIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
              {errors.priority && (
                <p className="mt-1 text-xs text-red-600">{errors.priority}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                Status <span className="text-red-600">*</span>
              </label>
              <Select
                variant="primary"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                disabled={loading}
              >
                <option value="">Select status</option>
                {TASK_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
              {errors.status && (
                <p className="mt-1 text-xs text-red-600">{errors.status}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                Due Date <span className="text-red-600">*</span>
              </label>
              <Input
                type="date"
                variant="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                disabled={loading}
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs text-red-600">{errors.dueDate}</p>
              )}
            </div>
          </div>

          {message && (
            <p className="text-center text-sm text-red-600">{message}</p>
          )}

          {/*
          <div className="flex flex-col-reverse gap-2 border-t border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="solid"
              disabled={loading}
              className="w-full sm:w-auto"
            >
              {loading
                ? "Saving..."
                : isEditMode
                  ? "Save Changes"
                  : "Create Task"}
            </Button>
          </div>
          */}
          <div className="flex flex-col-reverse gap-2 border-t border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
            <Button
              variant="cancel"
              onClick={onClose}
              disabled={loading}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="add"
              disabled={loading}
              className="w-full sm:w-auto"
            >
              {loading
                ? "Saving..."
                : isEditMode
                  ? "Save Changes"
                  : "Add"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
