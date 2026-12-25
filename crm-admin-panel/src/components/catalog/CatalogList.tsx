"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ImagePlus, Pencil, Plus, Search, Trash2, Upload, X } from "lucide-react";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";
type Item = { id: string; name: string; logoUrl?: string | null };
const perPage = 10;

function LogoUploadField({ file, onChange, compact = false, disabled = false }: { file: File | null; onChange: (file: File | null) => void; compact?: boolean; disabled?: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!file) { setPreviewUrl(null); return; }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const setFile = (candidate?: File) => {
    if (!candidate || disabled) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(candidate.type) || candidate.size > 1024 * 1024) {
      toast.warning("لوگو باید JPG، PNG یا WebP و حداکثر ۱ مگابایت باشد");
      return;
    }
    onChange(candidate);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">{compact ? "جایگزینی لوگو" : "لوگو"}</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">JPG، PNG یا WebP · حداکثر ۱ مگابایت</span>
      </div>
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={disabled} onChange={(e) => setFile(e.target.files?.[0])} />
      {file ? (
        <div className="flex min-h-20 items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 dark:border-blue-900/60 dark:bg-blue-950/20">
          <div className="flex min-w-0 items-center gap-3">
            {previewUrl ? <img src={previewUrl} alt="پیش‌نمایش لوگو" className="h-10 w-10 shrink-0 rounded-lg border border-blue-200 bg-white object-contain" /> : <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white"><ImagePlus size={19} /></span>}
            <div className="min-w-0"><p className="truncate text-sm font-medium text-blue-950 dark:text-blue-100">{file.name}</p><p className="mt-0.5 text-xs text-blue-700 dark:text-blue-300">{Math.ceil(file.size / 1024)} کیلوبایت</p></div>
          </div>
          <button type="button" disabled={disabled} onClick={() => onChange(null)} className="rounded-lg p-2 text-gray-500 hover:bg-white hover:text-red-600 disabled:opacity-50 dark:hover:bg-[#222]" aria-label="حذف لوگو"><X size={18} /></button>
        </div>
      ) : (
        <button type="button" disabled={disabled} onClick={() => inputRef.current?.click()} onDragEnter={(e) => { e.preventDefault(); setDragging(true); }} onDragOver={(e) => e.preventDefault()} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); setFile(e.dataTransfer.files[0]); }} className={`flex min-h-20 w-full flex-col items-center justify-center rounded-xl border border-dashed px-4 py-3 text-center transition disabled:cursor-not-allowed disabled:opacity-50 ${dragging ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20" : "border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/60 dark:border-[#3a3a3a] dark:bg-[#111] dark:hover:bg-blue-950/20"}`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm dark:bg-[#222]"><Upload size={17} /></span>
          <span className="mt-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">فایل را رها کنید یا برای انتخاب کلیک کنید</span>
        </button>
      )}
    </div>
  );
}
export default function CatalogList({
  resource,
  title,
}: {
  resource: string;
  title: string;
}) {
  const [items, setItems] = useState<Item[]>([]),
    [name, setName] = useState(""),
    [logo, setLogo] = useState<File | null>(null),
    [query, setQuery] = useState(""),
    [page, setPage] = useState(1),
    [saving, setSaving] = useState(false),
    [addOpen, setAddOpen] = useState(false),
    [edit, setEdit] = useState<Item | null>(null),
    [editLogo, setEditLogo] = useState<File | null>(null),
    [del, setDel] = useState<Item | null>(null);
  const load = async () => {
    try {
      const r = await fetch(`/api/admin-catalog?resource=${resource}`, {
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
  const filtered = useMemo(
    () => items.filter((x) => x.name.includes(query)),
    [items, query],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / perPage)),
    rows = filtered.slice((page - 1) * perPage, page * perPage);
  const save = async (mode: "new" | "edit") => {
    const value = mode === "new" ? name : edit?.name;
    if (!value?.trim()) return toast.warning("نام را وارد کنید");
    setSaving(true);
    try {
      const url =
        mode === "new"
          ? `/api/admin-catalog?resource=${resource}`
          : `/api/admin-catalog?resource=${resource}&id=${edit!.id}`;
      const form = new FormData();
      form.set("name", value.trim());
      const logoFile = mode === "new" ? logo : editLogo;
      if (logoFile) form.set("logo", logoFile);
      const r = await fetch(url, {
          method: mode === "new" ? "POST" : "PATCH",
          body: form,
        }),
        d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setName("");
      setLogo(null);
      setEditLogo(null);
      setEdit(null);
      setAddOpen(false);
      toast.success(mode === "new" ? "ثبت شد" : "ویرایش شد");
      await load();
    } catch (e: any) {
      toast.error("خطا", e.message);
    } finally {
      setSaving(false);
    }
  };
  const logoSource = (logoUrl?: string | null) =>
    logoUrl ? `/api/admin-catalog/logo?path=${encodeURIComponent(logoUrl)}` : null;
  const remove = async () => {
    if (!del) return;
    setSaving(true);
    try {
      const r = await fetch(
          `/api/admin-catalog?resource=${resource}&id=${del.id}`,
          { method: "DELETE" },
        ),
        d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setDel(null);
      toast.success("حذف شد");
      await load();
    } catch (e: any) {
      toast.error("خطا در حذف", e.message);
    } finally {
      setSaving(false);
    }
  };
  const secondary =
    "!border-gray-300 !bg-white !text-gray-700 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";
  const entityTitle = resource === "factories" ? "کارخانه" : "برند";
  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-6xl">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                {title}
              </h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                مدیریت، جستجو و عملیات
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="جستجو..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b] dark:text-white"
              />
            </div>
          </header>
          <div className="flex justify-end border-b border-gray-200 p-5 dark:border-[#2b2b2b]">
            <Button size="md" icon={Plus} onClick={() => { setName(""); setLogo(null); setAddOpen(true); }} className="h-11 px-5">افزودن {entityTitle}</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] table-fixed text-right text-sm">
              <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                <tr>
                  <th className="w-20 p-4">ردیف</th>
                  <th className="w-24 p-4">لوگو</th>
                  <th className="p-4">نام</th>
                  <th className="w-52 p-4">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {rows.length ? (
                  rows.map((x, i) => (
                    <tr
                      key={x.id}
                      className="border-t border-gray-200 bg-white text-gray-800 dark:border-[#2b2b2b] dark:bg-[#151515] dark:text-gray-100"
                    >
                      <td className="p-4 text-gray-500 dark:text-gray-400">
                        {(page - 1) * perPage + i + 1}
                      </td>
                      <td className="p-4">
                        {logoSource(x.logoUrl) ? <img src={logoSource(x.logoUrl)!} alt={`لوگوی ${x.name}`} className="h-10 w-10 rounded-lg border border-gray-200 object-contain dark:border-[#3a3a3a]" /> : <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-400 dark:bg-[#222]"><ImagePlus size={17} /></span>}
                      </td>
                      <td className="p-4 font-medium">{x.name}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            className={secondary}
                            customIcon={Pencil}
                            hideIcon
                            onClick={() => { setEdit({ ...x }); setEditLogo(null); }}
                          >
                            ویرایش
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            customIcon={Trash2}
                            hideIcon
                            onClick={() => setDel(x)}
                          >
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="p-12 text-center text-gray-500 dark:text-gray-400"
                    >
                      موردی یافت نشد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <footer className="flex items-center justify-between border-t border-gray-200 p-4 dark:border-[#2b2b2b]">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {filtered.length} مورد
            </span>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                className={secondary}
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                قبلی
              </Button>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {page} از {pages}
              </span>
              <Button
                size="sm"
                variant="secondary"
                className={secondary}
                disabled={page === pages}
                onClick={() => setPage((p) => p + 1)}
              >
                بعدی
              </Button>
            </div>
          </footer>
        </section>
      </div>
      <Modal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title={`افزودن ${entityTitle}`}
        onConfirm={() => void save("new")}
        confirmText="ثبت"
        isLoading={saving}
      >
        <div className="space-y-5">
          <InputField label={`نام ${entityTitle}`} value={name} onChange={(e) => setName(e.target.value)} disabled={saving} />
          <LogoUploadField file={logo} onChange={setLogo} disabled={saving} />
        </div>
      </Modal>
      <Modal
        isOpen={!!edit}
        onClose={() => setEdit(null)}
        title="ویرایش"
        onConfirm={() => void save("edit")}
        confirmText="ذخیره"
        isLoading={saving}
      >
        {edit && (
          <>
            <InputField
              label="نام"
              value={edit.name}
              onChange={(e) => setEdit({ ...edit, name: e.target.value })}
            />
            <div className="mt-4"><LogoUploadField file={editLogo} onChange={setEditLogo} compact disabled={saving} /></div>
          </>
        )}
      </Modal>
      <Modal
        isOpen={!!del}
        onClose={() => setDel(null)}
        title="حذف"
        type="warning"
        onConfirm={() => void remove()}
        confirmText="حذف"
        isLoading={saving}
      >
        <p>از حذف «{del?.name}» مطمئن هستید؟</p>
      </Modal>
    </main>
  );
}
