"use client";
import { Clock3, CircleDot, UserRound, ContactRound, FileText } from "lucide-react";
import type { Task } from "@/lib/tasks-api";
export default function TaskCard({
  task,
  onClick,
}: {
  task: Task;
  onClick: () => void;
}) {
  const time = new Date(task.startAt).toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tehran",
  });
  const owner =
    `${task.assignedUser?.firstName || ""} ${task.assignedUser?.familyName || ""}`.trim();
  const endTime = task.endAt ? new Date(task.endAt).toLocaleTimeString("fa-IR", {hour:"2-digit",minute:"2-digit",timeZone:"Asia/Tehran"}) : "";
  const related = task.customer ? `${task.customer.firstName||""} ${task.customer.lastName||""}`.trim() : task.lead?.title;
  return (
    <span
      className="group relative mt-1 block"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onClick}
        className="block w-full truncate rounded-lg border-r-2 border-blue-500 bg-blue-500/10 px-2 py-1 text-right text-[10px] text-blue-500 transition hover:bg-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/30 sm:text-xs"
      >
        {task.title}
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full right-0 z-[80] mb-2 hidden w-72 rounded-xl border border-gray-200 bg-white p-4 text-right shadow-2xl group-hover:block group-focus-within:block dark:border-[#363636] dark:bg-[#191919]"
      >
        <b className="block whitespace-normal break-words text-sm leading-6 text-gray-900 dark:text-white">
          {task.title}
        </b>
        <span className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
          <Clock3 size={13} />
          {time}{endTime&&` تا ${endTime}`}
        </span>
        {task.activityType?.name && (
          <span className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500">
            <CircleDot size={13} />
            {task.activityType.name}
          </span>
        )}
        {owner && (
          <span className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500">
            <UserRound size={13} />
            {owner}
          </span>
        )}
        {related&&<span className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500"><ContactRound size={13}/>{related}</span>}
        {task.description&&<span className="mt-3 flex gap-1.5 border-t border-gray-200 pt-3 text-xs leading-5 text-gray-500 dark:border-[#363636]"><FileText size={13} className="mt-0.5 shrink-0"/><span className="line-clamp-2">{task.description}</span></span>}
        {task.activityStatus?.name && (
          <span className="mt-2 inline-flex rounded-full bg-blue-500/10 px-2 py-1 text-[10px] font-medium text-blue-500">
            {task.activityStatus.name}
          </span>
        )}
        <span className="absolute -bottom-1.5 right-4 h-3 w-3 rotate-45 border-b border-r border-gray-200 bg-white dark:border-[#363636] dark:bg-[#191919]" />
      </span>
    </span>
  );
}
