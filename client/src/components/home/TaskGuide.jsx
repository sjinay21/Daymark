"use client";

import LabelOutlinedIcon from "@mui/icons-material/LabelOutlined";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import FilterListIcon from "@mui/icons-material/FilterList";
import Badge from "@/components/ui/Badge";
import ScrollReveal from "@/components/home/ScrollReveal";

export default function TaskGuide() {
  return (
    <section
      id="task-guide"
      className="border-t border-gray-200 bg-[#CAF0F8]/20 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal variant="fade">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0077B6]">
              Task Management Functionality
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#03045E] sm:text-3xl">
              Stay organized with clear status and priority structure
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Every task in Daymark keeps the exact details needed to plan your
              day without clutter.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <ScrollReveal variant="grow" delay={0} className="h-full">
            <div className="h-full rounded-lg border border-[#ADE8F4] bg-white p-6">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#CAF0F8] text-[#0077B6]">
                <LabelOutlinedIcon fontSize="small" />
              </div>
              <h3 className="text-base font-semibold text-[#03045E]">
                Priority Levels
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Mark every task as Low, Medium, or High priority so urgent work
                always stands out first.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="Low">Low</Badge>
                <Badge variant="Medium">Medium</Badge>
                <Badge variant="High">High</Badge>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="grow" delay={80} className="h-full">
            <div className="h-full rounded-lg border border-[#ADE8F4] bg-white p-6">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#CAF0F8] text-[#0077B6]">
                <CalendarTodayIcon fontSize="small" />
              </div>
              <h3 className="text-base font-semibold text-[#03045E]">
                Progress Stages &amp; Due Dates
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Set target due dates and move tasks smoothly from Pending to In
                Progress and Completed.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="Pending">Pending</Badge>
                <Badge variant="In Progress">In Progress</Badge>
                <Badge variant="Completed">Completed</Badge>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="grow" delay={160} className="h-full">
            <div className="h-full rounded-lg border border-[#ADE8F4] bg-white p-6">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#CAF0F8] text-[#0077B6]">
                <FilterListIcon fontSize="small" />
              </div>
              <h3 className="text-base font-semibold text-[#03045E]">
                Instant Title Search &amp; Filters
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Search tasks by title or narrow down your list by status and
                priority whenever your workload grows.
              </p>
              <p className="mt-4 text-xs font-medium text-[#0077B6]">
                Create &bull; Edit &bull; Delete with confirmation
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
