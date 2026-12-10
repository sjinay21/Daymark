"use client";

import Link from "next/link";
import ScrollReveal from "@/components/home/ScrollReveal";
// import { ROUTES } from "@/constants/routes";
import { ROUTES } from "@/hooks/useNavigation";

export default function CallToAction() {
  return (
    <section className="bg-[#03045E] py-14 text-white">
      <ScrollReveal variant="fade">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Ready to organize your daily work?
            </h2>
            <p className="mt-1.5 text-sm text-[#CAF0F8]">
              Create your Daymark account or preview the task dashboard right
              away.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={ROUTES.REGISTER}
              className="rounded-md border border-[#00B4D8] bg-[#0077B6] px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-[#0096C7]"
            >
              Create Account
            </Link>
            <Link
              href={ROUTES.LOGIN}
              className="rounded-md border border-[#90E0EF] bg-transparent px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-[#023E8A]"
            >
              Sign In
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
