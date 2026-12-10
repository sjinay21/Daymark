"use client";

// import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
// import { useState } from "react";
// import MenuIcon from "@mui/icons-material/Menu";
// import CloseIcon from "@mui/icons-material/Close";
// import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
// import BrandLogo from "@/components/layout/BrandLogo";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { ROUTES } from "@/hooks/useNavigation";

export default function DashboardNavbar({
  user,
  activeRoute = ROUTES.DASHBOARD,
  onLogout,
}) {
  // const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleConfirmLogout() {
    setLoggingOut(true);
    try {
      if (onLogout) {
        await onLogout();
      }
    } finally {
      setLoggingOut(false);
      setShowLogoutConfirm(false);
    }
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#ADE8F4] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-6">
          {/* <BrandLogo href={ROUTES.DASHBOARD} /> */}
          {/*
          <Link
            href={ROUTES.DASHBOARD}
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
          <Logo href={ROUTES.DASHBOARD} />

          {/*
          <nav className="hidden items-center gap-4 md:flex">
            <Link
              href={ROUTES.DASHBOARD}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                activeRoute === ROUTES.DASHBOARD
                  ? "bg-[#CAF0F8] text-[#023E8A]"
                  : "text-gray-700 hover:text-[#0077B6]"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href={ROUTES.SETTINGS}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                activeRoute === ROUTES.SETTINGS
                  ? "bg-[#CAF0F8] text-[#023E8A]"
                  : "text-gray-700 hover:text-[#0077B6]"
              }`}
            >
              Settings
            </Link>
          </nav>
          */}
        </div>

        <div className="flex items-center gap-3">
          {/*
          <div className="flex items-center gap-2 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5">
            <PersonOutlinedIcon
              fontSize="small"
              className="text-[#0077B6]"
            />
            <span className="text-sm font-medium text-[#03045E]">
              {user?.name || "Aarav Sharma"}
            </span>
          </div>
          */}

          <Link
            href={ROUTES.SETTINGS}
            aria-label="Account Settings"
            title="Settings"
            className={`inline-flex items-center justify-center rounded-md border p-2 ${
              activeRoute === ROUTES.SETTINGS
                ? "border-[#0077B6] bg-[#CAF0F8] text-[#023E8A]"
                : "border-gray-300 bg-white text-[#03045E] hover:bg-[#CAF0F8]"
            }`}
          >
            <SettingsOutlinedIcon fontSize="small" />
          </Link>

          {/* <Button variant="navLogout" onClick={onLogout}> */}
          <Button
            variant="navLogout"
            onClick={() => setShowLogoutConfirm(true)}
          >
            <LogoutIcon fontSize="small" />
            <span>Logout</span>
          </Button>
        </div>

        {/*
        <Button
          variant="mobileMenu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          ariaLabel={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden"
        >
          {mobileMenuOpen ? (
            <CloseIcon fontSize="small" />
          ) : (
            <MenuIcon fontSize="small" />
          )}
        </Button>
        */}
      </div>

      {/*
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          ...
        </div>
      )}
      */}
      </header>

      <ConfirmDialog
        isOpen={showLogoutConfirm}
        title="Confirm Logout"
        message="Are you sure you want to log out of your account?"
        confirmLabel="Logout"
        loadingLabel="Logging out..."
        loading={loggingOut}
        onConfirm={handleConfirmLogout}
        onCancel={() => {
          if (!loggingOut) setShowLogoutConfirm(false);
        }}
      />
    </>
  );
}
