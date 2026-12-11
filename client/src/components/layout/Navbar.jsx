"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/hooks/useNavigation";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "About", href: ROUTES.ABOUT },
    { label: "Guide", href: ROUTES.GUIDE },
    { label: "Dashboard", href: ROUTES.DASHBOARD },
  ];

  return (
    <header className="border-b border-[#ADE8F4] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Logo href={ROUTES.HOME} />

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium ${
                pathname === item.href
                  ? "text-[#0077B6]"
                  : "text-gray-700 hover:text-[#0077B6]"
              }`}
            >
              {item.label}
            </Link>
          ))}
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
          {mobileMenuOpen ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium ${
                  pathname === item.href
                    ? "text-[#0077B6]"
                    : "text-gray-700 hover:text-[#0077B6]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-3 border-t border-gray-200 pt-3">
              <Link
                href={ROUTES.LOGIN}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-center text-sm font-medium text-[#03045E] hover:bg-[#CAF0F8]"
              >
                Login
              </Link>
              <Link
                href={ROUTES.REGISTER}
                onClick={() => setMobileMenuOpen(false)}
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
