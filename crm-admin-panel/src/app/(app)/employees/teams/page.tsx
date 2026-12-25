"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  UserCheck,
  UserX,
  UsersRound,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import CustomDropdown from "@/components/ui/CustomDropdown";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";

type TeamUser = {
  id: string;
  fullName: string;
  mobile: string;
  username?: string | null;
  jobTitle?: string | null;
  status: "active" | "inactive" | "banned";
  teamId?: number | null;
  teamName?: string | null;
  teamIds?: number[];
  teamNames?: string[];
  isTeamManager?: boolean;
};

type SalesTeam = {
  id: number;
  name: string;
  managerId: string | null;
  active: boolean;
  memberCount: number;
  manager: TeamUser | null;
  members: TeamUser[];
};

type TeamResponse = {
  data?: SalesTeam[];
  users?: TeamUser[];
};

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

export default function SalesTeamsPage() {
  const [teams, setTeams] = useState<SalesTeam[]>([]);
  const [users, setUsers] = useState<TeamUser[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<SalesTeam | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SalesTeam | null>(null);

  const [form, setForm] = useState({
    name: "",
    managerId: "",
    memberIds: [] as string[],
    active: true,
  });

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch("/api/admin-sales-teams", {
        cache: "no-store",
      });
      const data = (await response.json()) as TeamResponse & {
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data?.message || "دریافت تیم‌ها ناموفق بود");
      }

      setTeams(Array.isArray(data.data) ? data.data : []);
      setUsers(Array.isArray(data.users) ? data.users : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load().catch((error: any) =>
      toast.error(
        "خطا در دریافت تیم‌ها",
        error?.message || "اطلاعات دریافت نشد",
      ),
    );
  }, [load]);

  const filteredTeams = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("fa-IR");

    if (!q) return teams;

    return teams.filter((team) =>
      [
        team.name,
        team.manager?.fullName || "",
        ...team.members.map((member) => member.fullName),
      ].some((value) =>
        value.toLocaleLowerCase("fa-IR").includes(q),
      ),
    );
  }, [teams, query]);

  // در مدل چندتیمی همه کارمندان می‌توانند عضو چند تیم باشند.
  const availableUsers = useMemo(() => users, [users]);

  const managerOptions = availableUsers.map((user) => ({
    value: user.id,
    label: `${user.fullName} — ${user.mobile}`,
  }));

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: "",
      managerId: "",
      memberIds: [],
      active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (team: SalesTeam) => {
    setEditing(team);
    setForm({
      name: team.name,
      managerId: team.managerId || "",
      memberIds: team.members.map((member) => member.id),
      active: team.active,
    });
    setModalOpen(true);
  };

  const toggleMember = (userId: string) => {
    setForm((current) => ({
      ...current,
      memberIds: current.memberIds.includes(userId)
        ? current.memberIds.filter((id) => id !== userId)
        : [...current.memberIds, userId],
    }));
  };

  const save = async () => {
    const name = form.name.replace(/\s+/g, " ").trim();

    if (!name) {
      return toast.warning("نام تیم را وارد کنید");
    }

    if (name.length > 150) {
      return toast.warning("نام تیم حداکثر ۱۵۰ کاراکتر است");
    }

    if (!form.managerId) {
      return toast.warning("مدیر فروش تیم را انتخاب کنید");
    }

    const memberIds = Array.from(
      new Set([form.managerId, ...form.memberIds]),
    );

    setSaving(true);

    try {
      const response = await fetch(
        editing
          ? `/api/admin-sales-teams?id=${editing.id}`
          : "/api/admin-sales-teams",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            managerId: form.managerId,
            memberIds,
            active: form.active,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "ذخیره تیم انجام نشد");
      }

      setModalOpen(false);
      setEditing(null);
      toast.success(editing ? "تیم ویرایش شد" : "تیم ایجاد شد");
      await load();
    } catch (error: any) {
      toast.error("خطا", error?.message || "ذخیره تیم انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  const toggleTeam = async (team: SalesTeam) => {
    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-sales-teams?id=${team.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ active: !team.active }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "تغییر وضعیت تیم انجام نشد");
      }

      toast.success(team.active ? "تیم غیرفعال شد" : "تیم فعال شد");
      await load();
    } catch (error: any) {
      toast.error(
        "خطا",
        error?.message || "تغییر وضعیت تیم انجام نشد",
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleManager = async (team: SalesTeam) => {
    if (!team.manager) return;

    const nextActive = team.manager.status !== "active";

    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-sales-teams?id=${team.id}&action=manager-status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ active: nextActive }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message || "تغییر وضعیت مدیر فروش انجام نشد",
        );
      }

      toast.success(
        nextActive
          ? "دسترسی مدیر فروش فعال شد"
          : "دسترسی مدیر فروش غیرفعال شد",
      );
      await load();
    } catch (error: any) {
      toast.error(
        "خطا",
        error?.message || "تغییر وضعیت مدیر فروش انجام نشد",
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!deleteTarget) return;

    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-sales-teams?id=${deleteTarget.id}`,
        { method: "DELETE" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "حذف تیم انجام نشد");
      }

      setDeleteTarget(null);
      toast.success("تیم حذف شد");
      await load();
    } catch (error: any) {
      toast.error("خطا در حذف", error?.message || "حذف تیم انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <UsersRound size={20} />
              </span>

              <div>
                <h1 className="text-xl font-bold">تیم‌های فروش</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  تعریف تیم، مدیر فروش و اعضای هر تیم
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className={secondaryButtonClass}
                icon={RefreshCw}
                loading={loading}
                onClick={() => void load()}
              >
                بروزرسانی
              </Button>

              <Button type="button" icon={Plus} onClick={openCreate}>
                افزودن تیم
              </Button>
            </div>
          </header>

          <div className="border-b border-gray-200 p-5 dark:border-[#2b2b2b]">
            <div className="relative max-w-md">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی تیم، مدیر یا عضو..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
              />
            </div>
          </div>

          <div className="divide-y divide-gray-200 dark:divide-[#2b2b2b]">
            {loading ? (
              <div className="p-12 text-center text-gray-500">
                در حال دریافت تیم‌ها...
              </div>
            ) : filteredTeams.length ? (
              filteredTeams.map((team) => (
                <article
                  key={team.id}
                  className="grid gap-4 p-5 lg:grid-cols-[minmax(180px,1fr)_minmax(220px,1.2fr)_minmax(260px,1.7fr)_auto]"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <strong>{team.name}</strong>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[11px] ${team.active
                          ? "border-emerald-300/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400"
                          : "border-gray-300 bg-gray-100 text-gray-600 dark:border-[#444] dark:bg-[#222] dark:text-gray-400"
                          }`}
                      >
                        {team.active ? "فعال" : "غیرفعال"}
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                      {team.memberCount.toLocaleString("fa-IR")} عضو
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-gray-500">مدیر فروش</div>
                    <div className="mt-1 font-medium">
                      {team.manager?.fullName || "—"}
                    </div>
                    <div className="mt-1 text-xs text-gray-500" dir="ltr">
                      {team.manager?.mobile || ""}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs text-gray-500">اعضا</div>
                    <div className="flex flex-wrap gap-2">
                      {team.members.length ? (
                        team.members.map((member) => (
                          <span
                            key={member.id}
                            className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs dark:border-[#333] dark:bg-[#101010]"
                          >
                            {member.fullName}
                            {member.id === team.managerId ? " · مدیر" : ""}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-gray-400">بدون عضو</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                    <Button
                      size="sm"
                      variant="secondary"
                      className={secondaryButtonClass}
                      customIcon={Pencil}
                      disabled={saving}
                      onClick={() => openEdit(team)}
                    >
                      ویرایش
                    </Button>

                    <Button
                      size="sm"
                      variant="secondary"
                      className={secondaryButtonClass}
                      customIcon={team.active ? UserX : UserCheck}
                      disabled={saving}
                      onClick={() => void toggleTeam(team)}
                    >
                      {team.active ? "غیرفعال‌کردن تیم" : "فعال‌کردن تیم"}
                    </Button>

                    {team.manager ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        className={secondaryButtonClass}
                        customIcon={
                          team.manager.status === "active"
                            ? UserX
                            : UserCheck
                        }
                        disabled={saving}
                        onClick={() => void toggleManager(team)}
                      >
                        {team.manager.status === "active"
                          ? "غیرفعال‌کردن مدیر"
                          : "فعال‌کردن مدیر"}
                      </Button>
                    ) : null}

                    <Button
                      size="sm"
                      variant="danger"
                      customIcon={Trash2}
                      disabled={saving}
                      onClick={() => setDeleteTarget(team)}
                    >
                      حذف
                    </Button>
                  </div>
                </article>
              ))
            ) : (
              <div className="p-12 text-center text-gray-500">
                تیمی یافت نشد.
              </div>
            )}
          </div>
        </section>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          if (!saving) setModalOpen(false);
        }}
        title={editing ? "ویرایش تیم فروش" : "افزودن تیم فروش"}
        confirmText="ذخیره"
        onConfirm={() => void save()}
        isLoading={saving}
      >
        <div className="space-y-5" dir="rtl">
          <InputField
            label="نام تیم"
            required
            maxLength={150}
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                name: event.target.value,
              }))
            }
            disabled={saving}
          />

          <CustomDropdown
            label="مدیر فروش"
            required
            value={form.managerId}
            onChange={(value) =>
              setForm((current) => ({
                ...current,
                managerId: value,
                memberIds: current.memberIds.includes(value)
                  ? current.memberIds
                  : [...current.memberIds, value],
              }))
            }
            options={managerOptions}
            placeholder="انتخاب مدیر فروش"
            searchable
            disabled={saving}
          />

          <div>
            <div className="mb-2 text-sm font-semibold">اعضای تیم</div>

            <div className="max-h-72 space-y-1 overflow-y-auto rounded-xl border border-gray-200 p-2 dark:border-[#333]">
              {availableUsers.length ? (
                availableUsers.map((user) => (
                  <Checkbox
                    key={user.id}
                    checked={
                      user.id === form.managerId ||
                      form.memberIds.includes(user.id)
                    }
                    onChange={() => {
                      if (user.id === form.managerId) return;
                      toggleMember(user.id);
                    }}
                    label={user.fullName}
                    description={`${user.mobile}${user.teamNames?.length
                        ? ` · عضو: ${user.teamNames.join("، ")}`
                        : ""
                      }`}
                    disabled={saving || user.id === form.managerId}
                  />
                ))
              ) : (
                <div className="p-5 text-center text-sm text-gray-500">
                  هنوز کارمند فروشی ثبت نشده است.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-6 text-blue-700 dark:border-blue-900/30 dark:bg-blue-950/20 dark:text-blue-300">
            هر کارمند می‌تواند هم‌زمان عضو چند تیم فروش باشد. انتخاب او در این تیم،
            عضویت او در تیم‌های دیگر را حذف نمی‌کند.
          </div>

          <Checkbox
            checked={form.active}
            onChange={() =>
              setForm((current) => ({
                ...current,
                active: !current.active,
              }))
            }
            label="تیم فعال باشد"
            description="مدیر تیم غیرفعال همچنان فقط مشتری‌های خودش را می‌بیند."
            disabled={saving}
          />
        </div>
      </Modal>

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="حذف تیم فروش"
        type="warning"
        confirmText="حذف"
        onConfirm={() => void remove()}
        isLoading={saving}
      >
        <p>
          تیم «{deleteTarget?.name}» حذف شود؟ برای حذف، تیم نباید عضو داشته
          باشد.
        </p>
      </Modal>
    </main>
  );
}
