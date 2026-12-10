"use client";

import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import DragHandleIcon from "@mui/icons-material/DragHandle";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import Skeleton from "@mui/material/Skeleton";

export default function PriorityOverview({ stats, loading = false }) {
  const safeStats = stats || { high: 0, medium: 0, low: 0 };

  const cards = [
    {
      label: "High Priority",
      value: safeStats.high ?? 0,
      icon: PriorityHighIcon,
      iconBox: "bg-red-50 text-red-700",
      borderAccent: "border-t-red-600",
    },
    {
      label: "Medium Priority",
      value: safeStats.medium ?? 0,
      icon: DragHandleIcon,
      iconBox: "bg-yellow-50 text-yellow-700",
      borderAccent: "border-t-yellow-500",
    },
    {
      label: "Low Priority",
      value: safeStats.low ?? 0,
      icon: ArrowDownwardIcon,
      iconBox: "bg-gray-100 text-gray-700",
      borderAccent: "border-t-gray-500",
    },
  ];

  return (
    <section aria-label="Priority overview" className="space-y-3">
      <h2 className="text-base font-semibold text-[#03045E] sm:text-lg">Priority Overview</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`rounded-lg border border-gray-200 border-t-4 ${card.borderAccent} bg-white p-5`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500">{card.label}</p>
                  {loading ? (
                    <Skeleton variant="text" width={40} height={36} />
                  ) : (
                    <p className="mt-2 text-3xl font-bold text-[#03045E]">{card.value}</p>
                  )}
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-md ${card.iconBox}`}>
                  <Icon />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
