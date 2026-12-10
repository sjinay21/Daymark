"use client";

import Image from "next/image";
import Link from "next/link";
// import Badge from "@/components/ui/Badge";
import ScrollReveal from "@/components/home/ScrollReveal";
// import { ROUTES } from "@/constants/routes";
import { ROUTES } from "@/hooks/useNavigation";

/*
const HERO_PREVIEW_TASKS = [
  {
    title: "Finalize Q4 sprint planning notes",
    priority: "High",
    status: "In Progress",
    dueDate: "Dec 10",
  },
  {
    title: "Update API documentation endpoints",
    priority: "Medium",
    status: "Pending",
    dueDate: "Dec 11",
  },
  {
    title: "Verify mobile layout for task list",
    priority: "Low",
    status: "Completed",
    dueDate: "Dec 09",
  },
];
*/

export default function Hero() {
  return (
    <section className="border-b border-[#ADE8F4] bg-[#CAF0F8]/30">
      {/* <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-10 lg:py-20"> */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <ScrollReveal variant="fade" className="lg:col-span-5">
          <div>
            <h1 className="mt-4 text-2xl font-bold text-[#03045E] sm:text-4xl lg:text-5xl">
              Organize daily tasks with clarity and focus.
            </h1>
            <p className="mt-4 max-w-xl text-sm text-gray-700 sm:text-base lg:text-lg">
              Daymark helps you plan daily work, set clear priorities and due
              dates, and track progress from Pending to Completed inside one
              focused dashboard.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={ROUTES.REGISTER}
                className="rounded-md border border-[#0077B6] bg-[#0077B6] px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-[#023E8A]"
              >
                Get Started Free
              </Link>
              <Link
                href={ROUTES.LOGIN}
                className="rounded-md border border-gray-300 bg-white px-5 py-2.5 text-center text-sm font-medium text-[#03045E] hover:bg-[#CAF0F8]"
              >
                Sign In
              </Link>
              <Link
                href={ROUTES.DASHBOARD}
                className="py-2 text-center text-sm font-medium text-[#0077B6] hover:text-[#023E8A] sm:px-2"
              >
                {/* Open Dashboard Preview &rarr; */}
                Dashboard &rarr;
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/*
        <div className="rounded-lg border border-[#ADE8F4] bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <p className="text-sm font-semibold text-[#03045E]">
              Daily Overview
            </p>
            <Badge variant="info">6 Tasks</Badge>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-md border border-gray-200 bg-gray-50 p-3">
              <p className="text-xs text-gray-500">Total</p>
              <p className="mt-1 text-lg font-bold text-[#03045E]">6</p>
            </div>
            <div className="rounded-md border border-gray-200 bg-orange-50/50 p-3">
              <p className="text-xs text-gray-500">Pending</p>
              <p className="mt-1 text-lg font-bold text-orange-700">2</p>
            </div>
            <div className="rounded-md border border-gray-200 bg-[#CAF0F8]/40 p-3">
              <p className="text-xs text-gray-500">In Progress</p>
              <p className="mt-1 text-lg font-bold text-[#0077B6]">2</p>
            </div>
            <div className="rounded-md border border-gray-200 bg-green-50/60 p-3">
              <p className="text-xs text-gray-500">Completed</p>
              <p className="mt-1 text-lg font-bold text-green-700">2</p>
            </div>
          </div>

          <div className="mt-4 divide-y divide-gray-200 rounded-md border border-gray-200">
            {HERO_PREVIEW_TASKS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 px-3.5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-medium text-[#03045E]">
                  {item.title}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={item.priority}>{item.priority}</Badge>
                  <Badge variant={item.status}>{item.status}</Badge>
                  <span className="text-gray-500">{item.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        */}

        {/*
        <ScrollReveal variant="grow" delay={100}>
          <div className="overflow-hidden rounded-lg border border-[#ADE8F4] bg-white p-2 sm:p-3">
        */}
        <ScrollReveal variant="grow" delay={100} className="lg:col-span-7">
          <div className="overflow-hidden rounded-lg border border-[#ADE8F4] bg-white p-1.5">
            <Image
              src="/image.png"
              alt="Daymark Task Dashboard"
              width={1400}
              height={800}
              priority
              className="h-auto w-full rounded-md border border-gray-200 object-cover"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
