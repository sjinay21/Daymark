"use client";

import { useRouter } from "next/navigation";

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  GUIDE: "/guide",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  SETTINGS: "/settings",
};

export const useAppNavigation = () => {
  const router = useRouter();

  return {
    goToHome: () => router.push(ROUTES.HOME),
    goToAbout: () => router.push(ROUTES.ABOUT),
    goToGuide: () => router.push(ROUTES.GUIDE),
    goToLogin: () => router.push(ROUTES.LOGIN),
    goToRegister: () => router.push(ROUTES.REGISTER),
    goToDashboard: () => router.push(ROUTES.DASHBOARD),
    goToSettings: () => router.push(ROUTES.SETTINGS),
  };
};
