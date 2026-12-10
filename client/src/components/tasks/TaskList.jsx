"use client";

import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { formatDueDate } from "@/lib/date";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function TaskList({ tasks, onEdit, onDelete }) {
  return (
    <div>
      {/* Tablet Landscape & Desktop Table */}
      <div className="hidden overflow-x-auto rounded-lg border border-gray-200 bg-white md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            {/* <tr className="border-b border-gray-200 bg-[#CAF0F8]/35 text-xs font-semibold text-[#03045E]"> */}
            <tr className="border-b border-gray-200 bg-[#CAF0F8]/35 text-sm font-semibold text-[#03045E] sm:text-base">
              <th className="px-4 py-3.5">Task</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Due Date</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-[#CAF0F8]/20">
                <td className="max-w-md px-4 py-3.5 align-top">
                  <p className="font-semibold text-[#03045E]">{task.title}</p>
                  {task.description && (
                    <p className="mt-1 text-xs text-gray-600">
                      {task.description}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3.5 align-top whitespace-nowrap">
                  <Badge variant={task.priority}>{task.priority}</Badge>
                </td>
                <td className="px-4 py-3.5 align-top whitespace-nowrap">
                  <Badge variant={task.status}>{task.status}</Badge>
                </td>
                <td className="px-4 py-3.5 align-top whitespace-nowrap text-xs text-gray-700">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarTodayIcon sx={{ fontSize: 14 }} />
                    {formatDueDate(task.dueDate)}
                  </span>
                </td>
                <td className="px-4 py-3.5 align-top whitespace-nowrap text-right">
                  <div className="inline-flex items-center gap-2">
                    <Button
                      variant="tableEdit"
                      onClick={() => onEdit(task)}
                      ariaLabel={`Edit ${task.title}`}
                    >
                      <EditIcon sx={{ fontSize: 15 }} />
                      Edit
                    </Button>
                    <Button
                      variant="tableDelete"
                      onClick={() => onDelete(task)}
                      ariaLabel={`Delete ${task.title}`}
                    >
                      <DeleteOutlinedIcon sx={{ fontSize: 15 }} />
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile & Small Tablet Cards */}
      {/* <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden"> */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {tasks.map((task) => (
          <article
            key={task.id}
            className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#03045E]">
                  {task.title}
                </h3>
                <Badge variant={task.status}>{task.status}</Badge>
              </div>

              {task.description && (
                <p className="mt-1.5 text-xs text-gray-600">
                  {task.description}
                </p>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={task.priority}>{task.priority}</Badge>
                <span className="inline-flex items-center gap-1 text-xs text-gray-600">
                  <CalendarTodayIcon sx={{ fontSize: 14 }} />
                  {formatDueDate(task.dueDate)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="tableEdit" onClick={() => onEdit(task)}>
                  <EditIcon sx={{ fontSize: 14 }} />
                  Edit
                </Button>
                <Button variant="tableDelete" onClick={() => onDelete(task)}>
                  <DeleteOutlinedIcon sx={{ fontSize: 14 }} />
                  Delete
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
