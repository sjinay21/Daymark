"use client";

import Link from "next/link";
import ScrollReveal from "@/components/home/ScrollReveal";
import { ROUTES } from "@/hooks/useNavigation";

export default function Hero() {
  return (
    <section className="border-b border-[#ADE8F4] bg-[#CAF0F8]/30">
      <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:py-24">
        <ScrollReveal variant="fade">
          <div>
            <h1 className="text-3xl font-bold text-[#03045E] sm:text-5xl lg:text-6xl">
              Organize daily tasks with clarity and focus.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm text-gray-700 sm:text-base lg:text-lg">
              Daymark helps you plan daily work, set clear priorities and due
              dates, and track progress from Pending to Completed inside one
              focused dashboard.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={ROUTES.REGISTER}
                className="w-full rounded-md border border-[#0077B6] bg-[#0077B6] px-6 py-2.5 text-center text-sm font-medium text-white hover:bg-[#023E8A] sm:w-auto"
              >
                Get Started Free
              </Link>
              <Link
                href={ROUTES.LOGIN}
                className="w-full rounded-md border border-gray-300 bg-white px-6 py-2.5 text-center text-sm font-medium text-[#03045E] hover:bg-[#CAF0F8] sm:w-auto"
              >
                Sign In
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
