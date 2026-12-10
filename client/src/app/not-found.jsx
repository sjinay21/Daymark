"use client";

import { useEffect, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
import DashboardIcon from "@mui/icons-material/Dashboard";
import HomeIcon from "@mui/icons-material/Home";
// import BrandLogo from "@/components/layout/BrandLogo";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
// import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Loader from "@/components/ui/Loader";
import { ROUTES, useAppNavigation } from "@/hooks/useNavigation";
import { getCurrentUser } from "@/services/authService";

export default function NotFoundPage() {
  const { goToDashboard, goToHome } = useAppNavigation();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    async function checkLoginStatus() {
      try {
        const response = await getCurrentUser({ skipAuthRedirect: true });
        const result = await response.json().catch(() => ({}));

        if (response.ok && result.user) {
          setIsLoggedIn(true);
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        setIsLoggedIn(false);
      } finally {
        setCheckingAuth(false);
      }
    }

    checkLoginStatus();
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#CAF0F8]/30 px-4 py-10">
      <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-6 text-center sm:p-8">
        <div className="flex justify-center">
          {/* <BrandLogo href={isLoggedIn ? ROUTES.DASHBOARD : ROUTES.HOME} /> */}
          {/*
          <Link
            href={isLoggedIn ? ROUTES.DASHBOARD : ROUTES.HOME}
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
          <Logo href={isLoggedIn ? ROUTES.DASHBOARD : ROUTES.HOME} />
        </div>

        <p className="mt-6 text-4xl font-bold text-[#0077B6]">404</p>
        <h1 className="mt-2 text-xl font-bold text-[#03045E] sm:text-2xl">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          The page you are looking for does not exist or the URL was mistyped.
        </p>

        <div className="mt-6">
          {checkingAuth ? (
            /* <LoadingSpinner message="Checking your session..." /> */
            /* <Loader message="Checking your session..." /> */
            <Loader message="Loading..." />
          ) : isLoggedIn ? (
            <Button
              variant="solid"
              onClick={goToDashboard}
              className="w-full sm:w-auto"
            >
              <DashboardIcon fontSize="small" />
              <span>Go to Dashboard</span>
            </Button>
          ) : (
            <Button
              variant="solid"
              onClick={goToHome}
              className="w-full sm:w-auto"
            >
              <HomeIcon fontSize="small" />
              <span>Go to Home Page</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
