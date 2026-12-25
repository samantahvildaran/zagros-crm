import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { useKanban, type KanbanColumn } from "../../../hooks/useKanban";
import { all_routes } from "../../../routes/all_routes";
import { ScheduleModal, StaffAssignmentModal } from "./houseKeepingModal";

type Task = {
  id: string; room: string; detail: string; priority: "danger" | "warning" | "neutral" | "info" | "success";
  label: string; meta: string; avatar: string; accent?: string; complete?: boolean;
};

const initialColumns: KanbanColumn<Task>[] = [
  { stage: "To Do", cards: [
    { id: "118-discharge", room: "Room 118 — Discharge Clean", detail: "Guest checked out 11:00 AM", priority: "danger", label: "High", meta: "30 min", avatar: "avatar-04.jpg" },
    { id: "306-turndown", room: "Room 306 — Turndown Service", detail: "Requested 6:00 PM", priority: "neutral", label: "Standard", meta: "15 min", avatar: "avatar-09.jpg" },
    { id: "214-standard", room: "Room 214 — Standard Clean", detail: "Occupied · do-not-disturb until 1 PM", priority: "warning", label: "Medium", meta: "25 min", avatar: "avatar-19.jpg" },
    { id: "402-discharge", room: "Room 402 — Discharge Clean", detail: "Next check-in 3:00 PM", priority: "danger", label: "High", meta: "40 min", avatar: "avatar-21.jpg" },
    { id: "108-minibar", room: "Room 108 — Restock Minibar", detail: "Guest request", priority: "neutral", label: "Standard", meta: "10 min", avatar: "avatar-06.jpg" },
  ] },
  { stage: "In Progress", cards: [
    { id: "204-standard", room: "Room 204 — Standard Clean", detail: "Started 1:50 PM", priority: "warning", label: "Medium", meta: "Assigned: Maria G.", avatar: "avatar-03.jpg", accent: "border-[var(--color-warning-400)]" },
    { id: "512-deep", room: "Room 512 — Deep Clean", detail: "VIP suite turnover", priority: "danger", label: "High", meta: "Assigned: Elena V.", avatar: "avatar-12.jpg" },
    { id: "328-linen", room: "Room 328 — Linen Change", detail: "Started 2:10 PM", priority: "neutral", label: "Standard", meta: "Assigned: James O.", avatar: "avatar-15.jpg" },
  ] },
  { stage: "Inspection", cards: [
    { id: "220-discharge", room: "Room 220 — Discharge Clean", detail: "Awaiting supervisor sign-off", priority: "info", label: "Standard", meta: "Cleaned by: Maria G.", avatar: "avatar-08.jpg", accent: "u-border-color-color-info-400" },
    { id: "415-standard", room: "Room 415 — Standard Clean", detail: "Awaiting supervisor sign-off", priority: "info", label: "Standard", meta: "Cleaned by: Elena V.", avatar: "avatar-21.jpg" },
  ] },
  { stage: "Done", cards: [
    { id: "512-complete", room: "Room 512 — Deep Clean", detail: "Completed 9:40 AM", priority: "success", label: "Completed", meta: "Passed inspection", avatar: "avatar-12.jpg", complete: true },
    { id: "305-complete", room: "Room 305 — Standard Clean", detail: "Completed 10:15 AM", priority: "success", label: "Completed", meta: "Passed inspection", avatar: "avatar-19.jpg", complete: true },
    { id: "118-complete", room: "Room 118 — Restock Minibar", detail: "Completed 11:30 AM", priority: "success", label: "Completed", meta: "Passed inspection", avatar: "avatar-06.jpg", complete: true },
    { id: "221-complete", room: "Room 221 — Discharge Clean", detail: "Completed 12:05 PM", priority: "success", label: "Completed", meta: "Passed inspection", avatar: "avatar-06.jpg", complete: true },
  ] },
];

const HousekeepingTaskBoard = () => {
  const board = useKanban(initialColumns);
  const [overlay, setOverlay] = useState<"schedule" | "staff" | null>(null);

  return (
    <>
      <Breadcrumb title="خانه‌داری" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h1 className="font-display font-bold text-[19px]">Housekeeping Task Board</h1><p className="text-[12px] mt-0.5 u-color-text-tertiary">Today's cleaning tasks · drag cards between columns</p></div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setOverlay("schedule")}><i className="icon-calendar-days text-[13px]" />زمان‌بندی</button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setOverlay("staff")}><i className="icon-user-check text-[13px]" />Staff Assignment</button>
            <Link to={all_routes.housekeepingTaskAdd} className="btn btn-primary !text-[12.5px]"><i className="icon-plus text-[13px]" />New Task</Link>
          </div>
        </div>
        <div className="overflow-x-auto scroll-thin pb-2"><div className="flex items-start gap-4 min-w-[900px]" id="kanbanBoard">
          {board.columns.map((column) => (
            <section key={column.stage} className="flex-1 min-w-[260px] kanban-col" data-stage={column.stage}>
              <div className="flex items-center justify-between mb-2.5 px-1"><span className="text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">{column.stage} · <span className="kanban-count">{column.cards.length}</span></span></div>
              <div className={`space-y-2.5 kanban-list${board.isDropTarget(column.stage) ? " is-drop-target" : ""}`} data-stage={column.stage} {...board.getListProps(column.stage)}>
                {column.cards.map((task) => (
                  <article key={task.id} className={`surface-card p-3.5 cursor-move${task.complete ? " u-opacity-8" : ""}${task.accent ? ` ${task.accent}` : ""}${board.isDragging(task.id) ? " is-dragging" : ""}`} {...board.getCardProps(task)}>
                    <div className="flex items-center gap-1.5 mb-2"><span className={`badge-soft badge-${task.priority} !text-[10px]`}>{task.label}</span></div>
                    <p className="font-semibold text-[12.5px]">{task.room}</p><p className="text-[11px] mt-1 u-color-text-tertiary">{task.detail}</p>
                    <div className="flex items-center justify-between mt-2.5"><span className="text-[10.5px] u-color-text-tertiary">{task.complete && <i className="icon-check text-[11px]" />} {task.meta}</span><img src={`assets/img/avatar/${task.avatar}`} className="size-6 rounded-full" alt="Assigned housekeeping staff profile" /></div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div></div>
      </main>
      <ScheduleModal
        open={overlay === "schedule"}
        onClose={() => setOverlay(null)}
      />
      <StaffAssignmentModal
        open={overlay === "staff"}
        onClose={() => setOverlay(null)}
      />
    </>
  );
};

export default HousekeepingTaskBoard;
