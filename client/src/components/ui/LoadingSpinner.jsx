"use client";

import AutorenewIcon from "@mui/icons-material/Autorenew";

export default function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-12 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#CAF0F8] text-[#0077B6]">
        <AutorenewIcon fontSize="small" />
      </div>
      <p className="text-sm font-medium text-gray-600">{message}</p>
    </div>
  );
}
