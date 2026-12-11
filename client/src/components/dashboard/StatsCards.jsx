"use client";

import ListAltIcon from "@mui/icons-material/ListAlt";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import Skeleton from "@mui/material/Skeleton";

export default function StatsCards({ stats, loading = false }) {
  const safeStats = stats || { total: 0, pending: 0, inProgress: 0, completed: 0 };

  const cards = [
    {
      label: "Total Tasks",
      value: safeStats.total,
      icon: ListAltIcon,
      iconBox: "bg-[#023E8A] text-white",
    },
    {
      label: "Pending Tasks",
      value: safeStats.pending,
      icon: PendingActionsIcon,
      iconBox: "bg-orange-600 text-white",
    },
    {
      label: "In Progress Tasks",
      value: safeStats.inProgress,
      icon: AutorenewIcon,
      iconBox: "bg-[#0077B6] text-white",
    },
    {
      label: "Completed Tasks",
      value: safeStats.completed,
      icon: CheckCircleOutlinedIcon,
      iconBox: "bg-green-600 text-white",
    },
  ];

  return (
    <section aria-label="Task statistics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-lg border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-500">{card.label}</p>
                  {loading ? (
                    <Skeleton variant="text" width={42} height={38} />
                  ) : (
                    <p className="mt-2 text-3xl font-bold text-[#03045E]">{card.value}</p>
                  )}
                </div>
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md ${card.iconBox}`}>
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
