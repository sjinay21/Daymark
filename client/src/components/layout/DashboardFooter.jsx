"use client";

import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { ROUTES } from "@/hooks/useNavigation";

export default function DashboardFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <Logo href={ROUTES.DASHBOARD} />
            <p className="mt-3 text-sm text-gray-600">
              Task &amp; Daily Work Tracker for organizing personal tasks,
              priorities, due dates, and daily progress.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#03045E]">Workspace</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <Link href={ROUTES.DASHBOARD} className="hover:text-[#0077B6]">Dashboard</Link>
              </li>
              <li>
                <Link href={ROUTES.SETTINGS} className="hover:text-[#0077B6]">Settings</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#03045E]">Resources</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <Link href={ROUTES.ABOUT} className="hover:text-[#0077B6]">About</Link>
              </li>
              <li>
                <Link href={ROUTES.GUIDE} className="hover:text-[#0077B6]">Guide</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Daymark. Task &amp; Daily Work Tracker.
        </div>
      </div>
    </footer>
  );
}
