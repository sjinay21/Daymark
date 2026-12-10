"use client";

import ListAltIcon from "@mui/icons-material/ListAlt";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import Skeleton from "@mui/material/Skeleton";

export default function StatsCards({ stats, loading = false }) {
  const safeStats = stats || { total: 0, pending: 0, inProgress: 0, completed: 0};

  const cards = [
    {
      label: "Total Tasks",
      value: safeStats.total,
      icon: ListAltIcon,
      iconBox: "bg-[#CAF0F8] text-[#023E8A]",
      borderAccent: "border-t-[#0077B6]",
    },
    {
      label: "Pending Tasks",
      value: safeStats.pending,
      icon: PendingActionsIcon,
      iconBox: "bg-orange-50 text-orange-700",
      borderAccent: "border-t-orange-500",
    },
    {
      label: "In Progress Tasks",
      value: safeStats.inProgress,
      icon: AutorenewIcon,
      iconBox: "bg-[#ADE8F4] text-[#0077B6]",
      borderAccent: "border-t-[#00B4D8]",
    },
    {
      label: "Completed Tasks",
      value: safeStats.completed,
      icon: CheckCircleOutlinedIcon,
      iconBox: "bg-green-50 text-green-700",
      borderAccent: "border-t-green-600",
    },
  ];

  return (
    <section aria-label="Task statistics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
