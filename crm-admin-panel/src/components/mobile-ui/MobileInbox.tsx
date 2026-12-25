"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  CircleX,
  Clock3,
  Plus,
  Search,
  UserRound,
} from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import TaskDetailSheet from "./MobileTaskDetails";
import { dateTime, personName, taskStatus, type Task } from "./mobile-task";
import { TaskOutcomeBarChart } from "./MobileReportCharts";
import MobileSkeleton from "./MobileSkeleton";

type Scope = "all" | "assigned" | "created";
type Completion = "open" | "done";

type TaskSummary = {
  total: number;
  open: number;
  done: number;
  failed: number;
  overdue: number;
  people: Array<{
    userId: string;
    name: string;
    avatar?: string | null;
    open: number;
    done: number;
    failed: number;
  }>;
};

const fa = (value: number) => new Intl.NumberFormat("fa-IR").format(Number(value || 0));

export default function MobileInbox({ onNewTask }: { onNewTask: () => void }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [summary, setSummary] = useState<TaskSummary>({
    total: 0,
    open: 0,
    done: 0,
    failed: 0,
    overdue: 0,
    people: [],
  });
  const [completion, setCompletion] = useState<Completion>("open");
  const [scope, setScope] = useState<Scope>("all");
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [linked, setLinked] = useState(true);
  const [message, setMessage] = useState("");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [peopleQuery, setPeopleQuery] = useState("");
  const [peoplePage, setPeoplePage] = useState(1);
  const mainTabsRef = useRef<HTMLDivElement>(null);
  const scopeTabsRef = useRef<HTMLDivElement>(null);
  const [mainIndicator, setMainIndicator] = useState({ left: 0, width: 0, ready: false });
  const [scopeIndicator, setScopeIndicator] = useState({ left: 0, width: 0, ready: false });

  const scopeParam = useMemo(() => {
    if (scope === "assigned") return "assigned-to-me";
    if (scope === "created") return "created-by-me";
    return "";
  }, [scope]);

  const filteredPeople = useMemo(() => {
    const query = peopleQuery.trim().toLocaleLowerCase();
    if (!query) return summary.people;
    return summary.people.filter((person) => person.name.toLocaleLowerCase().includes(query));
  }, [peopleQuery, summary.people]);
  const peoplePageSize = 4;
  const peoplePageCount = Math.max(1, Math.ceil(filteredPeople.length / peoplePageSize));
  const visiblePeople = filteredPeople.slice(
    (Math.min(peoplePage, peoplePageCount) - 1) * peoplePageSize,
    Math.min(peoplePage, peoplePageCount) * peoplePageSize,
  );

  const load = async () => {
    setLoading(true);
    setMessage("");

    try {
      const params = new URLSearchParams({ completion, limit: "100" });
      if (scopeParam) params.set("scope", scopeParam);

      const summaryParams = new URLSearchParams({ summary: "1" });
      if (scopeParam) summaryParams.set("scope", scopeParam);

      const [listResponse, summaryResponse] = await Promise.all([
        fetch(`/mobile/api/tasks?${params.toString()}`, { cache: "no-store" }),
        fetch(`/mobile/api/tasks?${summaryParams.toString()}`, { cache: "no-store" }),
      ]);

      const listData = await listResponse.json().catch(() => ({}));
      const summaryData = await summaryResponse.json().catch(() => ({}));

      setLinked(listData?.linked !== false);

      if (!listResponse.ok) {
        throw new Error(listData?.message || "دریافت کارتابل انجام نشد");
      }

      setTasks(Array.isArray(listData?.items) ? listData.items : []);

      if (summaryResponse.ok) {
        setSummary({
          total: Number(summaryData?.total || 0),
          open: Number(summaryData?.open || 0),
          done: Number(summaryData?.done || 0),
          failed: Number(summaryData?.failed || 0),
          overdue: Number(summaryData?.overdue || 0),
          people: Array.isArray(summaryData?.people) ? summaryData.people : [],
        });
      }
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "دریافت کارتابل انجام نشد");
      setTasks([]);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  };

  useEffect(() => {
    void load();
  }, [scope, completion]);

  useLayoutEffect(() => {
    const container = mainTabsRef.current;
    if (!container) return;
    const update = () => {
      const active = container.querySelector<HTMLButtonElement>("button.active");
      if (!active) return;
      const cr = container.getBoundingClientRect();
      const ar = active.getBoundingClientRect();
      setMainIndicator({ left: ar.left - cr.left, width: ar.width, ready: true });
    };
    const frame = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(frame);
  }, [completion]);

  useLayoutEffect(() => {
    const container = scopeTabsRef.current;
    if (!container) return;
    const update = () => {
      const active = container.querySelector<HTMLButtonElement>("button.active");
      if (!active) return;
      const cr = container.getBoundingClientRect();
      const ar = active.getBoundingClientRect();
      setScopeIndicator({ left: ar.left - cr.left, width: ar.width, ready: true });
    };
    const frame = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(frame);
  }, [scope]);

  return (
    <section className="mobile-inbox reference-page reference-task-manager-page">
      {loading && !hasLoaded ? <MobileSkeleton variant="inbox" /> : null}
      {!(loading && !hasLoaded) ? <>
      <div className="reference-page-head">
        <h1>کارتابل</h1>
        <button className="reference-blue-action ios-press" onClick={onNewTask}>
          <Plus size={16} /> کار جدید
        </button>
      </div>

      {!linked ? (
        <div className="reference-warning">
          حساب ادمین فعلی به کاربر فروش متناظر متصل نشده است.
        </div>
      ) : null}

      <div className="mobile-task-summary-grid">
        <article className="reference-card summary-open">
          <span>فعال</span>
          <strong>{fa(summary.open)}</strong>
        </article>
        <article className="reference-card summary-done done">
          <span>انجام‌شده</span>
          <strong>{fa(summary.done)}</strong>
        </article>
        <article className="reference-card summary-failed failed">
          <span>انجام‌نشده</span>
          <strong>{fa(summary.failed)}</strong>
        </article>
        <article className="reference-card summary-overdue overdue">
          <span>عقب‌افتاده</span>
          <strong>{fa(summary.overdue)}</strong>
        </article>
      </div>

      <article className="mobile-report-card reference-card mobile-task-chart-card">
        <div className="mobile-report-card-head">
          <h2>وضعیت تسک‌ها</h2>
        </div>
        <TaskOutcomeBarChart open={summary.open} done={summary.done} failed={summary.failed} />
      </article>

      {summary.people.length ? (
        <article className="mobile-report-card reference-card mobile-team-task-card">
          <div className="mobile-report-card-head mobile-team-task-head">
            <h2>عملکرد اعضا</h2>
            <label className="mobile-team-task-search">
              <Search size={14} aria-hidden="true" />
              <input
                type="search"
                value={peopleQuery}
                onChange={(event) => {
                  setPeopleQuery(event.target.value);
                  setPeoplePage(1);
                }}
                placeholder="جستجوی عضو"
                aria-label="جستجوی عملکرد اعضا"
              />
            </label>
          </div>
          <div className="mobile-team-task-list">
            {visiblePeople.length ? visiblePeople.map((person) => (
              <div key={person.userId}>
                <span className="mobile-team-avatar">
                  {person.avatar ? <img src={person.avatar} alt="" /> : <UserRound size={16} />}
                </span>
                <strong>{person.name}</strong>
                <span className="done">{fa(person.done)} انجام</span>
                <span className="failed">{fa(person.failed)} ناموفق</span>
                <span>{fa(person.open)} باز</span>
              </div>
            )) : <div className="mobile-team-task-no-results">عضوی با این نام پیدا نشد.</div>}
          </div>
          {peoplePageCount > 1 ? (
            <div className="mobile-team-task-pagination">
              <button type="button" onClick={() => setPeoplePage((page) => Math.max(1, page - 1))} disabled={peoplePage <= 1} aria-label="صفحه قبلی">
                <ChevronRight size={15} />
              </button>
              <span>صفحه {fa(Math.min(peoplePage, peoplePageCount))} از {fa(peoplePageCount)}</span>
              <button type="button" onClick={() => setPeoplePage((page) => Math.min(peoplePageCount, page + 1))} disabled={peoplePage >= peoplePageCount} aria-label="صفحه بعدی">
                <ChevronLeft size={15} />
              </button>
            </div>
          ) : null}
        </article>
      ) : null}

      <div className="reference-segmented inbox-main-tabs" ref={mainTabsRef}>
        <span
          className={`inbox-tab-indicator ${mainIndicator.ready ? "is-ready" : ""}`}
          aria-hidden="true"
          style={{ left: mainIndicator.left, width: mainIndicator.width }}
        />
        <button
          type="button"
          className={completion === "open" ? "active" : ""}
          onClick={() => setCompletion("open")}
        >
          فعال
        </button>
        <button
          type="button"
          className={completion === "done" ? "active" : ""}
          onClick={() => setCompletion("done")}
        >
          نتیجه‌دار
        </button>
      </div>

      <div className="reference-filter-chips inbox-scope-tabs" ref={scopeTabsRef}>
        <span
          className={`inbox-tab-indicator ${scopeIndicator.ready ? "is-ready" : ""}`}
          aria-hidden="true"
          style={{ left: scopeIndicator.left, width: scopeIndicator.width }}
        />
        <button type="button" className={scope === "all" ? "active" : ""} onClick={() => setScope("all")}>
          همه
        </button>
        <button type="button" className={scope === "assigned" ? "active" : ""} onClick={() => setScope("assigned")}>
          به من
        </button>
        <button type="button" className={scope === "created" ? "active" : ""} onClick={() => setScope("created")}>
          ساخته من
        </button>
      </div>

      {message ? <div className="reference-feedback error">{message}</div> : null}

      <div className="reference-inbox-list mobile-stagger-list">
        {loading && !hasLoaded ? (
          <div className="reference-empty">
            <span className="mobile-inline-loader" /> در حال دریافت...
          </div>
        ) : tasks.length ? (
          tasks.map((task) => {
            const status = taskStatus(task);
            const performer = task.completedByUser;

            return (
              <button
                type="button"
                className="mobile-manager-task-row reference-card ios-press"
                key={task.id}
                onClick={() => setSelectedTask(task)}
              >
                <span className={`reference-inbox-icon ${status.tone}`}>
                  {status.tone === "failed" ? (
                    <CircleX size={16} />
                  ) : status.tone === "done" ? (
                    <Check size={16} />
                  ) : (
                    <Clock3 size={16} />
                  )}
                </span>

                <div>
                  <strong>{task.title}</strong>
                  <span>
                    ارجاع‌شده به: {personName(task.assignedUser)}
                    {task.completedAt ? ` · ثبت‌کننده نتیجه: ${performer ? personName(performer) : "مشخص نشده"}` : ""}
                  </span>
                  <small className="mobile-task-created">ایجاد: {dateTime(task.createdAt)} · {personName(task.createdByUser)}</small>
                  {task.completionStatus === "failed" && task.completionNote ? (
                    <em>{task.completionNote}</em>
                  ) : null}
                </div>

                <span className={`mobile-task-status tone-${status.tone}`}>{status.label}</span>
                <ChevronLeft size={15} />
              </button>
            );
          })
        ) : (
          <div className="reference-empty">موردی برای نمایش وجود ندارد.</div>
        )}
      </div>

      {selectedTask ? (
        <TaskDetailSheet task={selectedTask} onClose={() => setSelectedTask(null)} />
      ) : null}
      </> : null}
    </section>
  );
}
