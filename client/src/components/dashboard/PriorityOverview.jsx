"use client";

import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import DragHandleIcon from "@mui/icons-material/DragHandle";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import Skeleton from "@mui/material/Skeleton";

export default function PriorityOverview({ stats, loading = false }) {
  const safeStats = stats || { high: 0, medium: 0, low: 0 };

  const items = [
    {
      label: "High Priority",
      value: safeStats.high ?? 0,
      icon: PriorityHighIcon,
      iconBox: "bg-red-600 text-white",
    },
    {
      label: "Medium Priority",
      value: safeStats.medium ?? 0,
      icon: DragHandleIcon,
      iconBox: "bg-yellow-600 text-white",
    },
    {
      label: "Low Priority",
      value: safeStats.low ?? 0,
      icon: ArrowDownwardIcon,
      iconBox: "bg-gray-600 text-white",
    },
  ];

  return (
    <section aria-label="Priority overview" className="rounded-lg border border-gray-200 bg-white px-4 py-3.5 sm:px-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-base font-semibold text-[#03045E]">Priority Overview</h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-between gap-5 rounded-md border border-gray-200 bg-gray-50 px-4 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${item.iconBox}`}>
                    <Icon fontSize="small" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                </div>
                {loading ? (
                  <Skeleton variant="text" width={28} height={28} />
                ) : (
                  <span className="text-xl font-bold text-[#03045E]">{item.value}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
