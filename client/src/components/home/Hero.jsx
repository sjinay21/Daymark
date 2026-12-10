"use client";

import Image from "next/image";
import Link from "next/link";

import ScrollReveal from "@/components/home/ScrollReveal";

import { ROUTES } from "@/hooks/useNavigation";

export default function Hero() {
  return (
    <section className="border-b border-[#ADE8F4] bg-[#CAF0F8]/30">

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

                Dashboard &rarr;
              </Link>
            </div>
          </div>
        </ScrollReveal>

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
