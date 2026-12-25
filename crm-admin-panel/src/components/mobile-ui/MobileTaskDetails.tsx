"use client";

import { CalendarClock, CheckSquare, ChevronLeft, Flag, Link2, Paperclip, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { dateTime, personName, priorityLabel, relatedName, taskStatus, type Task } from "./mobile-task";

export default function TaskDetailSheet({
  task,
  onClose,
}: {
  task: Task;
  onClose: () => void;
}) {
  const [closing, setClosing] = useState(false);
  const status = taskStatus(task);
  const performer = task.completedByUser;
  const related = relatedName(task);

  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
  }, [onClose]);

  const close = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, 180);
  };

  return createPortal(
    <div
      className={`mobile-task-detail-backdrop ${closing ? "is-closing" : ""}`}
      onClick={close}
      dir="rtl"
    >
      <section
        className={`mobile-task-detail-sheet ${closing ? "is-closing" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-task-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mobile-task-detail-handle" />

        <div className="mobile-task-detail-head">
          <div>
            <span className={`mobile-task-status tone-${status.tone}`}>{status.label}</span>
            <h2 id="mobile-task-detail-title">{task.title}</h2>
          </div>
          <button type="button" className="reference-close-button ios-press" aria-label="بستن جزئیات وظیفه" onClick={close}>
            <X size={17} />
          </button>
        </div>

        <div className="mobile-task-detail-grid">
          <div>
            <span><CalendarClock size={14} /> تاریخ ایجاد</span>
            <strong>{dateTime(task.createdAt)}</strong>
          </div>
          <div>
            <span><UserRound size={14} /> ایجادکننده</span>
            <strong>{personName(task.createdByUser)}</strong>
          </div>
          <div>
            <span><UserRound size={14} /> ارجاع‌شده به</span>
            <strong>{personName(task.assignedUser)}</strong>
          </div>
          <div>
            <span><Flag size={14} /> اولویت</span>
            <strong>{priorityLabel(task.priority)}</strong>
          </div>
          <div>
            <span><CalendarClock size={14} /> شروع</span>
            <strong>{dateTime(task.startAt)}</strong>
          </div>
          <div>
            <span><CalendarClock size={14} /> مهلت</span>
            <strong>{dateTime(task.endAt)}</strong>
          </div>
          <div>
            <span><CheckSquare size={14} /> وضعیت</span>
            <strong>{status.label}</strong>
          </div>
          <div>
            <span><UserRound size={14} /> ثبت‌کننده نتیجه</span>
            <strong>{performer ? personName(performer) : task.completedAt ? "مشخص نشده" : "هنوز ثبت نشده"}</strong>
          </div>
        </div>

        {task.description ? (
          <div className="mobile-task-detail-section">
            <h3>جزئیات</h3>
            <p>{task.description}</p>
          </div>
        ) : null}

        {related ? (
          <div className="mobile-task-detail-related">
            <Link2 size={15} />
            <span>{related}</span>
          </div>
        ) : null}

        {task.completedAt ? (
          <div className={`mobile-task-result-box tone-${status.tone}`}>
            <strong>{status.label}</strong>
            <span>{dateTime(task.completedAt)}</span>
            {task.completionNote ? (
              <p>{task.completionNote}</p>
            ) : task.completionStatus === "failed" ? (
              <p>دلیلی ثبت نشده است.</p>
            ) : null}
          </div>
        ) : <div className="mobile-task-result-box tone-open"><strong>نتیجه</strong><p>هنوز ثبت نشده است.</p></div>}

        {task.attachments?.length ? (
          <div className="mobile-task-detail-section">
            <h3>پیوست‌ها</h3>
            <div className="mobile-task-attachments">
              {task.attachments.map((item) =>
                item.url ? (
                  <a key={item.id} href={item.url} target="_blank" rel="noreferrer">
                    <Paperclip size={14} />
                    <span>{item.name}</span>
                    <ChevronLeft size={14} />
                  </a>
                ) : (
                  <div key={item.id}>
                    <Paperclip size={14} />
                    <span>{item.name}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        ) : null}
      </section>
    </div>,
    document.body,
  );
}

