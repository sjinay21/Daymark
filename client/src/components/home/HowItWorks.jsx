"use client";

import ScrollReveal from "@/components/home/ScrollReveal";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Create Your Account",
    description:
      "Sign up with your name, email, and password to unlock your personal Daymark task dashboard.",
  },
  {
    step: "02",
    title: "Capture & Prioritize Work",
    description:
      "Add daily tasks with descriptions, due dates, and Low, Medium, or High priority labels.",
  },
  {
    step: "03",
    title: "Track & Complete Tasks",
    description:
      "Search by title, filter by status or priority, update task progress, and watch your stats update.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-gray-200 bg-gray-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal variant="fade">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0077B6]">
              How It Works
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#03045E] sm:text-3xl">
              Simple three-step daily workflow
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item, index) => (
            <ScrollReveal
              key={item.step}
              variant="grow"
              delay={index * 80}
              className="h-full"
            >
              <div className="h-full rounded-lg border border-gray-200 bg-white p-6">
                <span className="inline-block rounded bg-[#03045E] px-2.5 py-1 text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#03045E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
