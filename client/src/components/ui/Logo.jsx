"use client";

import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/hooks/useNavigation";

export default function Logo({ href = ROUTES.HOME, light = false }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 font-semibold"
    >
      <Image
        src="/logo.png"
        alt="Daymark"
        width={44}
        height={44}
        className="h-11 w-11 rounded-md object-contain"
      />
      <span
        className={`text-xl font-bold ${
          light ? "text-white" : "text-[#03045E]"
        }`}
      >
        Daymark
      </span>
    </Link>
  );
}
