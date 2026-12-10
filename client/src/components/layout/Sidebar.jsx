"use client";

// import Image from "next/image";
import Link from "next/link";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";
// import BrandLogo from "@/components/layout/BrandLogo";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/hooks/useNavigation";

const NAV_ITEMS = [
  { label: "All Tasks", filterValue: "All", icon: DashboardIcon },
  { label: "Pending", filterValue: "Pending", icon: PendingActionsIcon },
  { label: "In Progress", filterValue: "In Progress", icon: AutorenewIcon },
  {
    label: "Completed",
    filterValue: "Completed",
    icon: CheckCircleOutlinedIcon,
  },
];

export default function Sidebar({
  user,
  activeStatus = "All",
  onSelectStatus,
  onLogout,
  isOpen = false,
  onClose,
}) {
  const handleSelect = (status) => {
    if (onSelectStatus) {
      onSelectStatus(status);
    }
    if (onClose) {
      onClose();
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#03045E] text-white">
      <div>
        <div className="flex items-center justify-between border-b border-[#023E8A] px-5 py-4">
          {/* <BrandLogo href={ROUTES.HOME} light /> */}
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
            <span className="text-xl font-bold text-white">Daymark</span>
          </Link>
          */}
          <Logo href={ROUTES.HOME} light />
          {onClose && (
            <Button
              variant="sidebarClose"
              onClick={onClose}
              ariaLabel="Close navigation"
            >
              <CloseIcon fontSize="small" />
            </Button>
          )}
        </div>

        <div className="px-3 py-5">
          <p className="mb-2 px-3 text-xs font-semibold text-[#90E0EF]">
            Workspace
          </p>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeStatus === item.filterValue;
              return (
                <Button
                  key={item.filterValue}
                  variant={isActive ? "sidebarActive" : "sidebarItem"}
                  onClick={() => handleSelect(item.filterValue)}
                >
                  <Icon fontSize="small" />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </nav>

          {/*<div className="mt-6 border-t border-[#023E8A] pt-5">
            <p className="mb-2 px-3 text-xs font-semibold text-[#90E0EF]">
              Quick Links
            </p>
            <Link
              href={ROUTES.HOME}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-[#CAF0F8] hover:bg-[#023E8A] hover:text-white"
            >
              <ListAltIcon fontSize="small" />
              <span>Landing Page</span>
            </Link>
          </div>*/}
        </div>
      </div>

      <div className="border-t border-[#023E8A] p-4">
        <div className="mb-3 flex items-center gap-3 rounded-md bg-[#023E8A] px-3 py-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0096C7] text-white">
            <PersonOutlinedIcon fontSize="small" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {user?.name || "Daymark User"}
            </p>
            <p className="truncate text-xs text-[#90E0EF]">
              {user?.email || "user@daymark.app"}
            </p>
          </div>
        </div>

        <Button variant="sidebarLogout" onClick={onLogout}>
          <LogoutIcon fontSize="small" />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:min-h-screen lg:w-64">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-[#03045E]/50"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-50 h-full w-64">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
