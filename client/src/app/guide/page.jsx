"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import AddTaskIcon from "@mui/icons-material/AddTask";
import FilterListIcon from "@mui/icons-material/FilterList";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DashboardNavbar from "@/components/layout/DashboardNavbar";
import DashboardFooter from "@/components/layout/DashboardFooter";
import Badge from "@/components/ui/Badge";
import Loader from "@/components/ui/Loader";
import ScrollReveal from "@/components/home/ScrollReveal";
import { showSuccessToast, TOAST_MESSAGES } from "@/components/ui/Toast";
import { ROUTES, useAppNavigation } from "@/hooks/useNavigation";
import { getCurrentUser, logoutUser } from "@/lib/api";

const GUIDE_STEPS = [
  {
    step: "Step 1",
    title: "Create Your Account & Sign In",
    description:
      "Register with your full name, email, and password (at least 6 characters). Once signed in, your session stays protected with an HTTP-only cookie.",
    icon: PersonAddOutlinedIcon,
  },
  {
    step: "Step 2",
    title: "Add Tasks with Priority, Status & Due Date",
    description:
      "Click New Task on the dashboard. Fill in a clear title, description, priority level, current status, and due date to save it to your personal workspace.",
    icon: AddTaskIcon,
  },
  {
    step: "Step 3",
    title: "Search, Filter & Monitor Progress",
    description:
      "Use title search alongside status and priority dropdowns to find tasks quickly. Edit tasks as work moves forward, and watch your Status and Priority cards update automatically.",
    icon: FilterListIcon,
  },
  {
    step: "Step 4",
    title: "Update Profile & Security Settings",
    description:
      "Open the Settings icon in the dashboard navbar anytime to update your display name, email address, or password.",
    icon: ManageAccountsOutlinedIcon,
  },
];

export default function GuidePage() {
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
          <DashboardNavbar user={user} activeRoute={ROUTES.GUIDE} onLogout={handleLogout} />
        ) : (
          <Navbar />
        )}

        <main>
          <section className="border-b border-[#ADE8F4] bg-[#CAF0F8]/30">
            <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-16">
              <ScrollReveal variant="fade">
                <div>
                  <h1 className="mt-2 text-3xl font-bold text-[#03045E] sm:text-4xl">
                    How to organize your daily work in Daymark
                  </h1>
                  <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-700 sm:text-base">
                    Follow these simple steps to set up your account, prioritize tasks,
                    and track progress from Pending to Completed.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </section>

          <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {GUIDE_STEPS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.step} variant="grow" delay={index * 70} className="h-full">
                    <div className="h-full rounded-lg border border-gray-200 bg-white p-6">
                      <div className="flex items-center justify-between">
                        <span className="rounded bg-[#03045E] px-2.5 py-1 text-xs font-semibold text-white">
                          {item.step}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#CAF0F8] text-[#0077B6]">
                          <Icon fontSize="small" />
                        </div>
                      </div>
                      <h2 className="mt-4 text-lg font-semibold text-[#03045E]">{item.title}</h2>
                      <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <ScrollReveal variant="fade" className="h-full">
                <div className="h-full rounded-lg border border-[#ADE8F4] bg-[#CAF0F8]/20 p-6">
                  <h2 className="text-lg font-semibold text-[#03045E]">Priority Levels Explained</h2>
                  <p className="mt-2 text-sm text-gray-600">
                    Assign a priority to every task so urgent work stands out on your dashboard:
                  </p>
                  <div className="mt-4 space-y-3 text-sm text-gray-600">
                    <div className="flex items-start gap-3">
                      <Badge variant="guideHigh" className="w-28">High</Badge>
                      <span>Urgent work or deadlines that need immediate attention.</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge variant="guideMedium" className="w-28">Medium</Badge>
                      <span>Important daily tasks planned for your regular schedule.</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge variant="guideLow" className="w-28">Low</Badge>
                      <span>Flexible tasks or minor cleanups when time allows.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade" className="h-full">
                <div className="h-full rounded-lg border border-[#ADE8F4] bg-[#CAF0F8]/20 p-6">
                  <h2 className="text-lg font-semibold text-[#03045E]">Task Statuses Explained</h2>
                  <p className="mt-2 text-sm text-gray-600">
                    Update each task&apos;s status as you work so your dashboard counts stay accurate:
                  </p>
                  <div className="mt-4 space-y-3 text-sm text-gray-600">
                    <div className="flex items-start gap-3">
                      <Badge variant="guidePending" className="w-28">Pending</Badge>
                      <span>Tasks you have added and plan to start soon.</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge variant="guideInProgress" className="w-28">In Progress</Badge>
                      <span>Tasks you are actively working on right now.</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge variant="guideCompleted" className="w-28">Completed</Badge>
                      <span>Finished work ready to review in your totals.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              {!user && (
                <Link
                  href={ROUTES.REGISTER}
                  className="w-full rounded-md border border-[#0077B6] bg-[#0077B6] px-6 py-2.5 text-center text-sm font-medium text-white hover:bg-[#023E8A] sm:w-auto"
                >
                  Create Free Account
                </Link>
              )}
              <Link
                href={ROUTES.DASHBOARD}
                className={`w-full rounded-md px-6 py-2.5 text-center text-sm font-medium sm:w-auto ${
                  user
                    ? "border border-[#0077B6] bg-[#0077B6] text-white hover:bg-[#023E8A]"
                    : "border border-gray-300 bg-white text-[#03045E] hover:bg-[#CAF0F8]"
                }`}
              >
                Open Dashboard
              </Link>
            </div>
          </section>
        </main>
      </div>

      {user ? <DashboardFooter /> : <Footer />}
    </div>
  );
}
