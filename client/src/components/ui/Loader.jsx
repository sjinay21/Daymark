"use client";

import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";

export default function Loader({
  message = "Loading...",
  variant = "spinner",
}) {
  if (variant === "skeleton") {
    return (
      <div
        className="space-y-3 rounded-lg border border-gray-200 bg-white p-4"
        role="status"
        aria-live="polite"
        aria-label={message}
      >
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex flex-col gap-3 rounded-md border border-gray-100 p-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="w-full space-y-2 sm:w-1/2">
              <Skeleton variant="text" width="60%" height={24} />
              <Skeleton variant="text" width="90%" height={18} />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton variant="rounded" width={72} height={26} />
              <Skeleton variant="rounded" width={88} height={26} />
              <Skeleton variant="rounded" width={96} height={26} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-12 text-center"
      role="status"
      aria-live="polite"
    >
      <CircularProgress size={32} sx={{ color: "#0077B6" }} />
      <p className="text-sm font-medium text-gray-600">{message}</p>
    </div>
  );
}
