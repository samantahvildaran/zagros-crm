"use client";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import CustomDropdown from "@/components/ui/CustomDropdown";
import JalaliDatePicker from "@/components/ui/JalaliDatePicker";
import Modal from "@/components/ui/Modal";
import ConfirmModal from "@/components/ui/ConfirmModal";
import TaskCard from "./TaskCard";
import { adminTasksApi, Task, TaskOptions } from "@/lib/tasks-api";
import { days, fa, iso, months, todayJ } from "./calendar-utils";
const week = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];
const blank: TaskOptions = {
  definitions: [],
  customers: [],
  leads: [],
  users: [],
};
type Form = {
  title: string;
  date: string;
  time: string;
  endDate: string;
  endTime: string;
  assignedUserId: string;
  activityTypeDefinitionId: string;
  activityStatusDefinitionId: string;
  customerId: string;
  leadId: string;
  description: string;
};
const empty = (date: string): Form => ({
  title: "",
  date,
  time: "09:00",
  endDate: date,
  endTime: "10:00",
  assignedUserId: "",
  activityTypeDefinitionId: "",
  activityStatusDefinitionId: "",
  customerId: "",
  leadId: "",
  description: "",
});
const dateKey = (d: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(d);
export default function CalendarGrid() {
  const t = todayJ();
  const [y, setY] = useState(t.jy);
  const [m, setM] = useState(t.jm);
  const [rows, setRows] = useState<Task[]>([]);
  const [opts, setOpts] = useState(blank);
  const [form, setForm] = useState<Form>(empty(""));
  const [editing, setEditing] = useState<Task | null>(null);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const load = () => {
    const ds = days(y, m);
    return adminTasksApi
      .list(
        `from=${encodeURIComponent(iso(y, m, 1, "00:00"))}&to=${encodeURIComponent(iso(y, m, ds.filter(Boolean).at(-1) as number, "23:59"))}`,
      )
      .then(setRows);
  };
  useEffect(() => {
    void load();
  }, [y, m]);
  useEffect(() => {
    adminTasksApi
      .options()
      .then(setOpts)
      .catch(() => {});
  }, []);
  function move(n: number) {
    let nm = m + n,
      ny = y;
    if (nm < 1) {
      nm = 12;
      ny--;
    }
    if (nm > 12) {
      nm = 1;
      ny++;
    }
    setM(nm);
    setY(ny);
  }
  function add(d: number) {
    setEditing(null);
    setMore(false);
    setError("");
    setForm(
      empty(`${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`),
    );
    setOpen(true);
  }
  function edit(x: Task) {
    const s = parts(new Date(x.startAt)),
      e = parts(new Date(x.endAt || x.startAt));
    setEditing(x);
    setMore(true);
    setError("");
    setForm({
      title: x.title,
      date: s.date,
      time: s.time,
      endDate: e.date,
      endTime: e.time,
      assignedUserId: x.assignedUserId,
      activityTypeDefinitionId: x.activityTypeDefinitionId || "",
      activityStatusDefinitionId: x.activityStatusDefinitionId || "",
      customerId: x.customerId || "",
      leadId: x.leadId || "",
      description: x.description || "",
    });
    setOpen(true);
  }
  const definitions = (type: string) =>
    opts.definitions
      .filter((x) => x.type === type)
      .map((x) => ({ value: x.id, label: x.name || "" }));
  async function save() {
    if (!form.title.trim() || !form.assignedUserId)
      return setError("موضوع و کاربر مسئول الزامی است.");
    setBusy(true);
    setError("");
    try {
      const a = form.date.split("-").map(Number),
        b = form.endDate.split("-").map(Number);
      const body = {
        ...form,
        startAt: iso(a[0], a[1], a[2], form.time),
        endAt: iso(b[0], b[1], b[2], form.endTime),
      };
      editing
        ? await adminTasksApi.update(editing.id, body)
        : await adminTasksApi.create({
            ...body,
            createdByUserId: form.assignedUserId,
          });
      setOpen(false);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "ثبت انجام نشد");
    } finally {
      setBusy(false);
    }
  }
  async function remove() {
    if (!editing) return;
    setBusy(true);
    try {
      await adminTasksApi.remove(editing.id);
      setDeleteOpen(false);
      setOpen(false);
      await load();
    } finally {
      setBusy(false);
    }
  }
  return (
    <div dir="rtl" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-3 dark:border-[#292929] dark:bg-[#161616]">
        <Button variant="secondary" onClick={() => move(-1)}>
          ماه قبل
        </Button>
        <div className="text-center">
          <h1 className="text-xl font-bold">
            {months[m - 1]} {fa(y)}
          </h1>
          <p className="text-xs text-gray-500">
            برای ثبت تسک روی روز دلخواه بزنید
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              setY(t.jy);
              setM(t.jm);
            }}
          >
            امروز
          </Button>
          <Button variant="secondary" onClick={() => move(1)}>
            ماه بعد
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-7 overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#292929] dark:bg-[#161616]">
        {week.map((w) => (
          <div
            key={w}
            className="bg-gray-50 p-2 text-center text-xs font-semibold dark:bg-[#202020]"
          >
            {w}
          </div>
        ))}
        {days(y, m).map((d, i) => (
          <div
            key={i}
            onClick={() => d && add(d)}
            className={`relative min-h-20 border-l border-t border-gray-200 p-1.5 text-right transition dark:border-[#292929] sm:min-h-28 sm:p-2 ${d ? "cursor-pointer hover:z-20 hover:bg-blue-50 dark:hover:bg-blue-500/10" : ""}`}
          >
            <b>{d ? fa(d) : ""}</b>
            {d &&
              rows
                .filter(
                  (x) =>
                    dateKey(new Date(x.startAt)) ===
                    dateKey(new Date(iso(y, m, d))),
                )
                .map((x) => (
                  <TaskCard key={x.id} task={x} onClick={() => edit(x)} />
                ))}
          </div>
        ))}
      </div>
      <Modal
        isOpen={open}
        onClose={() => !busy && setOpen(false)}
        title={editing ? "ویرایش تسک" : "تسک جدید"}
        showButtons={false}
        size="lg"
      >
        <p className="mb-4 text-xs text-gray-500">
          اطلاعات اصلی را وارد کنید؛ بقیه موارد اختیاری‌اند.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField
            className="sm:col-span-2"
            label="موضوع"
            required
            value={form.title}
            maxLength={200}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <JalaliDatePicker
            label="تاریخ"
            required
            value={form.date}
            onChange={(v) => setForm({ ...form, date: v, endDate: v })}
          />
          <InputField
            label="ساعت"
            required
            value={form.time}
            dir="ltr"
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          />
          <CustomDropdown
            className="sm:col-span-2"
            label="ارجاع به"
            required
            value={form.assignedUserId}
            onChange={(v) => setForm({ ...form, assignedUserId: v })}
            options={opts.users.map((x) => ({
              value: x.id,
              label: `${x.firstName || ""} ${x.familyName || ""}`.trim(),
            }))}
          />
          <CustomDropdown
            label="نوع فعالیت"
            value={form.activityTypeDefinitionId}
            onChange={(v) => setForm({ ...form, activityTypeDefinitionId: v })}
            options={definitions("activity_type")}
          />
          <CustomDropdown
            label="وضعیت"
            value={form.activityStatusDefinitionId}
            onChange={(v) =>
              setForm({ ...form, activityStatusDefinitionId: v })
            }
            options={definitions("activity_status")}
          />
          <button
            type="button"
            onClick={() => setMore((v) => !v)}
            className="sm:col-span-2 flex justify-between rounded-xl bg-gray-100 px-4 py-3 text-sm dark:bg-[#202020]"
          >
            جزئیات بیشتر{" "}
            <ChevronDown size={17} className={more ? "rotate-180" : ""} />
          </button>
          {more && (
            <>
              <JalaliDatePicker
                label="تاریخ پایان"
                value={form.endDate}
                onChange={(v) => setForm({ ...form, endDate: v })}
              />
              <InputField
                label="ساعت پایان"
                value={form.endTime}
                dir="ltr"
                onChange={(e) => setForm({ ...form, endTime: e.target.value })}
              />
              <CustomDropdown
                label="مشتری"
                value={form.customerId}
                onChange={(v) => setForm({ ...form, customerId: v })}
                options={[
                  { value: "", label: "بدون مشتری" },
                  ...opts.customers.map((x) => ({
                    value: x.id,
                    label: `${x.firstName || ""} ${x.lastName || ""}`.trim(),
                  })),
                ]}
              />
              <CustomDropdown
                label="سرنخ فروش"
                value={form.leadId}
                onChange={(v) => setForm({ ...form, leadId: v })}
                options={[
                  { value: "", label: "بدون سرنخ" },
                  ...opts.leads.map((x) => ({
                    value: x.id,
                    label: x.title || "بدون عنوان",
                  })),
                ]}
              />
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  توضیحات
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-transparent p-3 outline-none focus:border-blue-500 dark:border-[#414141]"
                />
              </div>
            </>
          )}
          {error && (
            <p className="sm:col-span-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-500">
              {error}
            </p>
          )}
          <div className="sm:col-span-2 flex justify-between gap-2 pt-2">
            <div>
              {editing && (
                <Button variant="danger" onClick={() => setDeleteOpen(true)}>
                  حذف
                </Button>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setOpen(false)}>
                انصراف
              </Button>
              <Button disabled={busy} onClick={() => void save()}>
                {busy ? "در حال ثبت..." : editing ? "ذخیره" : "ثبت تسک"}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      <ConfirmModal
        open={deleteOpen}
        title="حذف تسک"
        description={`آیا از حذف «${editing?.title || "این تسک"}» مطمئن هستید؟`}
        confirmText="حذف تسک"
        loading={busy}
        onConfirm={() => void remove()}
        onClose={() => setDeleteOpen(false)}
      />
    </div>
  );
}
function parts(d: Date) {
  const p = new Intl.DateTimeFormat("en-US-u-ca-persian", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Tehran",
    }).formatToParts(d),
    n = (x: string) => p.find((v) => v.type === x)?.value || "";
  return {
    date: `${n("year")}-${n("month")}-${n("day")}`,
    time: `${n("hour")}:${n("minute")}`,
  };
}
