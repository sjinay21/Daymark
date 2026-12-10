/*
"use client";

import Link from "next/link";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { ROUTES } from "@/hooks/useNavigation";

export default function BrandLogo({ href = ROUTES.HOME, light = false }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 font-semibold"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0077B6] text-white">
        <TaskAltIcon fontSize="small" />
      </span>
      <span
        className={`text-lg font-bold ${
          light ? "text-white" : "text-[#03045E]"
        }`}
      >
        Daymark
      </span>
    </Link>
  );
}
*/
