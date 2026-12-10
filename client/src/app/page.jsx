"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import TaskGuide from "@/components/home/TaskGuide";
import HowItWorks from "@/components/home/HowItWorks";
import CallToAction from "@/components/home/CallToAction";
import Footer from "@/components/layout/Footer";
import Loader from "@/components/ui/Loader";
import { useAppNavigation } from "@/hooks/useNavigation";
import { getCurrentUser } from "@/services/authService";

export default function HomePage() {
  const { goToDashboard } = useAppNavigation();
  const [checkingAuth, setCheckingAuth] = useState(true);

  // If already logged in, send user straight back to dashboard until they log out
  useEffect(() => {
    async function checkAuthSession() {
      try {
        const response = await getCurrentUser({ skipAuthRedirect: true });
        const result = await response.json().catch(() => ({}));

        if (response.ok && result.user) {
          goToDashboard();
          return;
        }
      } catch (error) {
        // Not logged in or server unreachable; show landing page normally
      }

      setCheckingAuth(false);
    }

    checkAuthSession();
  }, []);

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-4">
        <Loader message="Loading..." />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <TaskGuide />
        <HowItWorks />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
