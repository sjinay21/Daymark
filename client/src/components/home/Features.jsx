"use client";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import AssignmentIcon from "@mui/icons-material/Assignment";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SearchIcon from "@mui/icons-material/Search";
import ScrollReveal from "@/components/home/ScrollReveal";

const FEATURES = [
  {
    title: "Protected Personal Workspace",
    description:
      "Register and sign in securely with JWT authentication so your tasks stay private to your own account.",
    icon: LockOutlinedIcon,
  },
  {
    title: "Structured Task Tracking",
    description:
      "Create, edit, and organize tasks with titles, descriptions, Low/Medium/High priority levels, and due dates.",
    icon: AssignmentIcon,
  },
  {
    title: "Live Progress Dashboard",
    description:
      "Monitor Total, Pending, In Progress, and Completed task counts at a glance from one clean workspace.",
    icon: DashboardIcon,
  },
  {
    title: "Fast Search & Filtering",
    description:
      "Locate any task immediately by searching titles or filtering by current status and priority.",
    icon: SearchIcon,
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <ScrollReveal variant="fade">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0077B6]">
            Core Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#03045E] sm:text-3xl">
            Everything you need for daily task tracking
          </h2>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Built around straightforward task workflows without clutter,
            unnecessary roles, or complicated setup.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <ScrollReveal
              key={feature.title}
              variant="grow"
              delay={index * 80}
              className="h-full"
            >
              <div className="h-full rounded-lg border border-gray-200 bg-white p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#CAF0F8] text-[#0077B6]">
                  <Icon fontSize="small" />
                </div>
                <h3 className="text-base font-semibold text-[#03045E]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
