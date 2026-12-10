"use client";

import { useState } from "react";
import Link from "next/link";

import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutIcon from "@mui/icons-material/Logout";

import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { ROUTES } from "@/hooks/useNavigation";

export default function DashboardNavbar({ user, activeRoute = ROUTES.DASHBOARD, onLogout, }) {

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

          <Logo href={ROUTES.DASHBOARD} />

        </div>

        <div className="flex items-center gap-3">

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

          <Button variant="navLogout" onClick={() => setShowLogoutConfirm(true)}>
            <LogoutIcon fontSize="small" />
            <span>Logout</span>
          </Button>
        </div>

      </div>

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
