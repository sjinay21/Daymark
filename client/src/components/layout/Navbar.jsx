"use client";

import { useState } from "react";
// import Image from "next/image";
import Link from "next/link";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
// import BrandLogo from "@/components/layout/BrandLogo";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/hooks/useNavigation";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#ADE8F4] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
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

        <nav className="hidden items-center gap-7 md:flex">
          <a
            href="#features"
            className="text-sm font-medium text-gray-700 hover:text-[#0077B6]"
          >
            Features
          </a>
          <a
            href="#task-guide"
            className="text-sm font-medium text-gray-700 hover:text-[#0077B6]"
          >
            Task Guide
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-gray-700 hover:text-[#0077B6]"
          >
            How It Works
          </a>
          <Link
            href={ROUTES.DASHBOARD}
            className="text-sm font-medium text-gray-700 hover:text-[#0077B6]"
          >
          
            Dashboard
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={ROUTES.LOGIN}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-[#03045E] hover:bg-[#CAF0F8]"
          >
            Login
          </Link>
          <Link
            href={ROUTES.REGISTER}
            className="rounded-md border border-[#0077B6] bg-[#0077B6] px-4 py-2 text-sm font-medium text-white hover:bg-[#023E8A]"
          >
            Register
          </Link>
        </div>

        <Button
          variant="mobileMenu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          ariaLabel={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden"
        >
          {mobileMenuOpen ? (
            <CloseIcon fontSize="small" />
          ) : (
            <MenuIcon fontSize="small" />
          )}
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-[#0077B6]"
            >
              Features
            </a>
            <a
              href="#task-guide"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-[#0077B6]"
            >
              Task Guide
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-[#0077B6]"
            >
              How It Works
            </a>
            <Link
              href={ROUTES.DASHBOARD}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-[#0077B6]"
            >
              {/* Dashboard Preview */}
              Dashboard
            </Link>
            <div className="mt-2 grid grid-cols-2 gap-3 border-t border-gray-200 pt-3">
              <Link
                href={ROUTES.LOGIN}
                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-center text-sm font-medium text-[#03045E] hover:bg-[#CAF0F8]"
              >
                Login
              </Link>
              <Link
                href={ROUTES.REGISTER}
                className="rounded-md border border-[#0077B6] bg-[#0077B6] px-4 py-2 text-center text-sm font-medium text-white hover:bg-[#023E8A]"
              >
                Register
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
