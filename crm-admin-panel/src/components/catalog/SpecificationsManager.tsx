"use client";
import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown from "@/components/ui/CustomDropdown";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";
type Kind = "select" | "number" | "range";
type Spec = { id: number; name: string; inputType: Kind; values: string[] };
const typeOptions = [
  { value: "select", label: "انتخابی" },
  { value: "number", label: "عددی" },
  { value: "range", label: "بازه" },
];
export default function SpecificationsManager() {
  const [items, setItems] = useState<Spec[]>([]),
    [name, setName] = useState(""),
    [kind, setKind] = useState<Kind>("select"),
    [value, setValue] = useState(""),
    [numberValue, setNumberValue] = useState(""),
    [rangeFrom, setRangeFrom] = useState(""),
    [rangeTo, setRangeTo] = useState(""),
    [values, setValues] = useState<string[]>([]),
    [query, setQuery] = useState(""),
    [saving, setSaving] = useState(false),
    [editing, setEditing] = useState<Spec | null>(null),
    [removing, setRemoving] = useState<Spec | null>(null);
  const load = async () => {
    try {
      const r = await fetch("/api/admin-catalog?resource=specifications", {
          cache: "no-store",
        }),
        d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setItems(Array.isArray(d) ? d : d.data || []);
    } catch (e: any) {
      toast.error("خطا در دریافت", e.message);
    }
  };
  useEffect(() => {
    void load();
  }, []);
  const rows = useMemo(
    () =>
      items.filter((x) => `${x.name} ${x.values.join(" ")}`.includes(query)),
    [items, query],
  );
  const addValue = () => {
    const v = value.trim();
    if (!v || values.includes(v)) return;
    setValues([...values, v]);
    setValue("");
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.warning("نام مشخصه را وارد کنید");
    if (kind === "select" && !values.length)
      return toast.warning("حداقل یک مقدار اضافه کنید");
    if (kind === "number" && !numberValue)
      return toast.warning("مقدار عددی را وارد کنید");
    if (kind === "range" && (!rangeFrom || !rangeTo))
      return toast.warning("ابتدا و انتهای بازه را وارد کنید");
    setSaving(true);
    try {
      const r = await fetch("/api/admin-catalog?resource=specifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            inputType: kind,
            values: kind === "select" ? values : kind === "number" ? [numberValue] : kind === "range" ? [rangeFrom, rangeTo] : [],
          }),
        }),
        d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setName("");
      setValues([]);
      setNumberValue("");
      setRangeFrom("");
      setRangeTo("");
      toast.success("مشخصه ثبت شد");
      await load();
    } catch (e: any) {
      toast.error("خطا در ثبت", e.message);
    } finally {
      setSaving(false);
    }
  };
  const update = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      const r = await fetch(
          `/api/admin-catalog?resource=specifications&id=${editing.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(editing),
          },
        ),
        d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setEditing(null);
      toast.success("ویرایش شد");
      await load();
    } catch (e: any) {
      toast.error("خطا در ویرایش", e.message);
    } finally {
      setSaving(false);
    }
  };
  const remove = async () => {
    if (!removing) return;
    setSaving(true);
    try {
      const r = await fetch(
          `/api/admin-catalog?resource=specifications&id=${removing.id}`,
          { method: "DELETE" },
        ),
        d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setRemoving(null);
      toast.success("حذف شد");
      await load();
    } catch (e: any) {
      toast.error("خطا در حذف", e.message);
    } finally {
      setSaving(false);
    }
  };
  const darkButton =
    "!border-gray-300 !bg-white !text-gray-700 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";
  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-6xl">
        <section className="relative overflow-visible rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-bold dark:text-white">مشخصات کالا</h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                نوع مشخصه و مقادیر آن را تعریف کنید.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی مشخصات..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm dark:border-[#3a3a3a] dark:bg-[#0b0b0b] dark:text-white"
              />
            </div>
          </header>
          <form
            onSubmit={submit}
            className="space-y-5 border-b border-gray-200 p-5 dark:border-[#2b2b2b]"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="نام مشخصه"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={saving}
              />
              <CustomDropdown
                label="نوع مقدار"
                required
                value={kind}
                onChange={(v) => setKind(v as Kind)}
                options={typeOptions}
                searchable
              />
            </div>
            {kind === "select" && (
              <div>
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                  <InputField
                    label="مقدار جدید"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addValue();
                      }
                    }}
                    placeholder="مثلاً ۶۰×۶۰"
                  />
                  <Button
                    type="button"
                    size="md"
                    className="h-11 px-5"
                    icon={Plus}
                    onClick={addValue}
                  >
                    افزودن
                  </Button>
                </div>
                <div className="mt-3 flex min-h-8 flex-wrap gap-2">
                  {values.map((v) => (
                    <span
                      key={v}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-3 py-1.5 text-xs text-blue-600 dark:text-blue-400"
                    >
                      {v}
                      <button
                        type="button"
                        onClick={() => setValues(values.filter((x) => x !== v))}
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
            {kind === "number" && (
              <div>
                <InputField label="مقدار عددی" type="number" value={numberValue} onChange={(e) => setNumberValue(e.target.value)} placeholder="مثلاً 12" />
              </div>
            )}
            {kind === "range" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField label="شروع بازه" type="number" value={rangeFrom} onChange={(e) => setRangeFrom(e.target.value)} placeholder="مثلاً 10" />
                <InputField label="پایان بازه" type="number" value={rangeTo} onChange={(e) => setRangeTo(e.target.value)} placeholder="مثلاً 100" />
              </div>
            )}
            <Button
              type="submit"
              size="md"
              loading={saving}
              className="h-10 px-5"
            >
              ثبت مشخصه
            </Button>
          </form>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] table-fixed text-right text-sm">
              <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                <tr>
                  <th className="w-16 p-4">ردیف</th>
                  <th className="p-4">نام</th>
                  <th className="w-32 p-4">نوع</th>
                  <th className="p-4">مقادیر</th>
                  <th className="w-52 p-4">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((x, i) => (
                  <tr
                    key={x.id}
                    className="border-t border-gray-200 dark:border-[#2b2b2b]"
                  >
                    <td className="p-4 text-gray-500 dark:text-gray-400">
                      {i + 1}
                    </td>
                    <td className="p-4 font-medium">{x.name}</td>
                    <td className="p-4">
                      {typeOptions.find((t) => t.value === x.inputType)?.label}
                    </td>
                    <td className="p-4 text-gray-600 dark:text-gray-300">
                      {x.values?.join("، ") || "—"}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          className={darkButton}
                          customIcon={Pencil}
                          hideIcon
                          onClick={() => setEditing({ ...x })}
                        >
                          ویرایش
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          customIcon={Trash2}
                          hideIcon
                          onClick={() => setRemoving(x)}
                        >
                          حذف
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <Modal
        isOpen={!!editing}
        onClose={() => setEditing(null)}
        title="ویرایش مشخصه"
        confirmText="ذخیره"
        onConfirm={() => void update()}
        isLoading={saving}
      >
        {editing && (
          <div className="space-y-4" dir="rtl">
            <InputField
              label="نام"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
            />
            <CustomDropdown
              label="نوع"
              value={editing.inputType}
              onChange={(v) => setEditing({ ...editing, inputType: v as Kind })}
              options={typeOptions}
            />
          </div>
        )}
      </Modal>
      <Modal
        isOpen={!!removing}
        onClose={() => setRemoving(null)}
        title="حذف مشخصه"
        type="warning"
        confirmText="حذف"
        onConfirm={() => void remove()}
        isLoading={saving}
      >
        <p>از حذف «{removing?.name}» مطمئن هستید؟</p>
      </Modal>
    </main>
  );
}
