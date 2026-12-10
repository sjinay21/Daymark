"use client";

import AssignmentIcon from "@mui/icons-material/Assignment";
import Button from "@/components/ui/Button";

export default function EmptyState({
  title = "No tasks found",
  description = "Create a new task to start organizing your daily work.",
  actionLabel = "",
  onAction = null,
}) {
  return (
    <div className="rounded-lg border border-dashed border-[#90E0EF] bg-[#CAF0F8]/25 px-6 py-12 text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#CAF0F8] text-[#0077B6]">
        <AssignmentIcon />
      </div>
      <h3 className="text-base font-semibold text-[#03045E]">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-gray-600">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant="solid" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
