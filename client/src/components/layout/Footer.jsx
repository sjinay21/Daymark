"use client";

// import Image from "next/image";
import Link from "next/link";
// import BrandLogo from "@/components/layout/BrandLogo";
import Logo from "@/components/ui/Logo";
// import { ROUTES } from "@/constants/routes";
import { ROUTES } from "@/hooks/useNavigation";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            {/* <BrandLogo href={ROUTES.HOME} /> */}
            {/*
            <Link
              href={ROUTES.HOME}
              className="inline-flex items-center gap-2.5 font-semibold"
            >
              <Image
                src="/logo.png"
                alt="Daymark"
                width={44}
                height={44}
                className="h-11 w-11 rounded-md object-contain"
              />
              <span className="text-xl font-bold text-[#03045E]">Daymark</span>
            </Link>
            */}
            <Logo href={ROUTES.HOME} />
            <p className="mt-3 text-sm text-gray-600">
              Task &amp; Daily Work Tracker for organizing personal tasks,
              priorities, due dates, and daily progress.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#03045E]">Product</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <a href="#features" className="hover:text-[#0077B6]">
                  Features
                </a>
              </li>
              <li>
                <a href="#task-guide" className="hover:text-[#0077B6]">
                  Task Guide
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#0077B6]">
                  How It Works
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#03045E]">Workspace</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <Link href={ROUTES.DASHBOARD} className="hover:text-[#0077B6]">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href={ROUTES.SETTINGS} className="hover:text-[#0077B6]">
                  Settings
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#03045E]">Account</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <Link href={ROUTES.LOGIN} className="hover:text-[#0077B6]">
                  Login
                </Link>
              </li>
              <li>
                <Link href={ROUTES.REGISTER} className="hover:text-[#0077B6]">
                  Register
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Daymark. Task &amp; Daily Work
          Tracker.
        </div>
      </div>
    </footer>
  );
}
