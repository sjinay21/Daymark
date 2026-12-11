"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SecurityIcon from "@mui/icons-material/Security";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import SpeedIcon from "@mui/icons-material/Speed";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DashboardNavbar from "@/components/layout/DashboardNavbar";
import DashboardFooter from "@/components/layout/DashboardFooter";
import Loader from "@/components/ui/Loader";
import ScrollReveal from "@/components/home/ScrollReveal";
import { showSuccessToast, TOAST_MESSAGES } from "@/components/ui/Toast";
import { ROUTES, useAppNavigation } from "@/hooks/useNavigation";
import { getCurrentUser, logoutUser } from "@/lib/api";

const PRINCIPLES = [
  {
    title: "Built for Focus",
    description:
      "Daymark focuses on essential daily work tracking—clear task descriptions, priorities, due dates, and statuses—without complex team hierarchies or clutter.",
    icon: TrackChangesIcon,
  },
  {
    title: "Private by Default",
    description:
      "Every account uses hashed passwords, HTTP-only JWT cookie sessions, and user-scoped database queries so your tasks stay strictly yours.",
    icon: SecurityIcon,
  },
  {
    title: "Live Progress Visibility",
    description:
      "Real-time status counts and priority breakdowns help you quickly spot urgent work and see what has been completed each day.",
    icon: SpeedIcon,
  },
];

export default function AboutPage() {
  const { goToLogin } = useAppNavigation();
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    async function checkAuthSession() {
      try {
        const response = await getCurrentUser({ skipAuthRedirect: true });
        const result = await response.json().catch(() => ({}));
        if (response.ok && result.user) {
          setUser(result.user);
        }
      } catch (error) {
        setUser(null);
      } finally {
        setCheckingAuth(false);
      }
    }

    checkAuthSession();
  }, []);

  async function handleLogout() {
    try {
      await logoutUser();
      showSuccessToast(TOAST_MESSAGES.LOGOUT_SUCCESS);
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      goToLogin();
    }
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-4">
        <Loader message="Loading..." />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-white">
      <div>
        {user ? (
          <DashboardNavbar user={user} activeRoute={ROUTES.ABOUT} onLogout={handleLogout} />
        ) : (
          <Navbar />
        )}

        <main>
          <section className="border-b border-[#ADE8F4] bg-[#CAF0F8]/30">
            <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-16">
              <ScrollReveal variant="fade">
                <div>
                  <h1 className="mt-2 text-3xl font-bold text-[#03045E] sm:text-4xl">
                    A focused daily task tracker built for clarity
                  </h1>
                  <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-700 sm:text-base">
                    Daymark is a full-stack Task &amp; Daily Work Tracker designed to help
                    individuals capture daily work, prioritize what matters, and monitor
                    completion in one reliable workspace.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PRINCIPLES.map((item, index) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} variant="grow" delay={index * 80} className="h-full">
                    <div className="h-full rounded-lg border border-gray-200 bg-white p-6">
                      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#CAF0F8] text-[#0077B6]">
                        <Icon fontSize="small" />
                      </div>
                      <h2 className="text-lg font-semibold text-[#03045E]">{item.title}</h2>
                      <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal variant="fade">
              <div className="mt-12 rounded-lg border border-[#ADE8F4] bg-[#CAF0F8]/20 p-6 sm:p-8">
                <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-[#03045E]">
                      Want to see how everything works?
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      Read our step-by-step usage guide or jump into your Daymark workspace.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={ROUTES.GUIDE}
                      className="rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-[#03045E] hover:bg-[#CAF0F8]"
                    >
                      Read User Guide
                    </Link>
                    <Link
                      href={user ? ROUTES.DASHBOARD : ROUTES.REGISTER}
                      className="rounded-md border border-[#0077B6] bg-[#0077B6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#023E8A]"
                    >
                      {user ? "Open Dashboard" : "Get Started Free"}
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </section>
        </main>
      </div>

      {user ? <DashboardFooter /> : <Footer />}
    </div>
  );
}
