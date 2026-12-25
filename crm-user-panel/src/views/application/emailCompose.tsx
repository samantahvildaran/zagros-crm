import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import SuccessModal, { type SuccessNotice } from "../../components/modal/SuccessModal";
import AsyncEntitySelect from "../../components/select/AsyncEntitySelect";
import { apiPost } from "../../core/api/apiClient";
import { getSession } from "../../core/auth/authService";
import { all_routes } from "../../routes/all_routes";
import EmailSidebar from "./components/EmailSidebar";

const LABEL = "text-[12.5px] font-semibold mb-1 inline-block";
const INVALID = " !border-danger-500";
type Field = "from" | "to" | "subject";

const EmailCompose = () => {
  const navigate = useNavigate();
  const session = getSession();
  const [to, setTo] = useState<string | null>(null);
  const [bcc, setBcc] = useState<string | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState<(SuccessNotice & { leave: boolean }) | null>(null);

  const userName = [session?.user.firstName, session?.user.lastName].filter(Boolean).join(" ") || session?.user.email || "کاربر فعلی";
  const from = session?.user.id || null;

  const missing: Record<Field, boolean> = { from: !from, to: !to, subject: !subject.trim() };
  const invalid = (field: Field) => showErrors && missing[field];

  const save = async (status: "draft" | "sent") => {
    if (status === "sent" && Object.values(missing).some(Boolean)) {
      setShowErrors(true);
      return;
    }
    if (status === "draft" && !subject.trim()) {
      setShowErrors(true);
      return;
    }

    try {
      setSaving(true);
      setError("");
      const form = new FormData();
      form.append("subject", subject.trim());
      form.append("body", message);
      const recipients = [to, bcc].filter((value): value is string => Boolean(value));
      form.append("recipientIds", JSON.stringify(recipients));
      form.append("status", status);
      files.forEach((file) => form.append("attachments", file));
      await apiPost("/letters", form);
      setNotice(
        status === "sent"
          ? { title: "پیام ارسال شد", message: "پیام با موفقیت در سامانه مکاتبات ثبت و ارسال شد.", leave: true }
          : { title: "پیش‌نویس ذخیره شد", message: "پیام در پیش‌نویس‌ها ذخیره شد.", leave: true },
      );
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ثبت پیام ناموفق بود.");
    } finally {
      setSaving(false);
    }
  };

  const closeNotice = () => {
    const leave = notice?.leave;
    setNotice(null);
    if (leave) navigate(all_routes.email);
  };

  return (
    <>
      <Breadcrumb title="نوشتن پیام" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">نوشتن پیام</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">پیام جدیدی بنویسید و ارسال کنید</p>
          </div>
        </div>
        {error ? <div className="surface-card p-3 text-[12px] u-color-color-danger-600">{error}</div> : null}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 w-full items-start">
          <div className="xl:col-span-3"><EmailSidebar active="پیش‌نویس‌ها" showCompose /></div>
          <div className="xl:col-span-9">
            <div className="surface-card !p-0 flex flex-col">
              <div className="px-4 py-3 border-b u-border-color-border-subtle"><p className="text-[13px] font-semibold">پیام جدید</p></div>
              <form className="p-4 space-y-4 flex-1" onSubmit={(event) => event.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="composeFrom" className={LABEL}>از<span className="u-color-color-danger-600">*</span></label>{" "}
                    <input id="composeFrom" type="text" className={`w-full field-control${invalid("from") ? INVALID : ""}`} value={userName} readOnly aria-invalid={invalid("from") || undefined} />
                  </div>
                  <div>
                    <label htmlFor="composeTo" className={LABEL}>به<span className="u-color-color-danger-600">*</span></label>{" "}
                    <AsyncEntitySelect inputId="composeTo" entity="user" value={to} onChange={(value) => setTo(value)} placeholder="انتخاب کاربر" hasError={invalid("to")} />
                  </div>
                  <div>
                    <label htmlFor="composeBcc" className={LABEL}>رونوشت</label>{" "}
                    <AsyncEntitySelect inputId="composeBcc" entity="user" value={bcc} onChange={(value) => setBcc(value)} placeholder="انتخاب کاربر" isClearable />
                  </div>
                </div>
                <div>
                  <label htmlFor="composeSubject" className={LABEL}>موضوع<span className="u-color-color-danger-600">*</span></label>{" "}
                  <input id="composeSubject" type="text" className={`w-full field-control${invalid("subject") ? INVALID : ""}`} aria-invalid={invalid("subject") || undefined} value={subject} onChange={(event) => setSubject(event.target.value)} />
                </div>
                <div>
                  <label htmlFor="composeMessage" className={LABEL}>پیام</label>{" "}
                  <textarea id="composeMessage" rows={8} placeholder="متن پیام را بنویسید…" className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle" value={message} onChange={(event) => setMessage(event.target.value)} />
                </div>
                <div>
                  <input type="file" id="file-attachment-input" className="hidden" multiple onChange={(event) => setFiles([...(event.target.files ?? [])])} />{" "}
                  <label htmlFor="file-attachment-input" className="btn btn-outline !text-[12.5px] cursor-pointer"><i className="icon-paperclip text-[13px]" />پیوست</label>
                  {files.length > 0 && <p className="text-[12px] mt-2 mb-0 u-color-text-secondary">{files.map((file) => file.name).join(", ")}</p>}
                  <p className="text-[11px] mt-2 mb-0 u-color-text-tertiary">حداکثر اندازه هر فایل مطابق تنظیمات بک‌اند است.</p>
                </div>
              </form>
              <div className="flex flex-wrap items-center justify-end gap-2 px-4 py-3 border-t u-border-color-border-subtle">
                <button type="button" className="btn btn-primary !text-[12.5px]" disabled={saving} onClick={() => void save("sent")}><i className="icon-send text-[13px]" />{saving ? "در حال ثبت…" : "ارسال پیام"}</button>{" "}
                <button type="button" className="btn btn-outline !text-[12.5px] u-color-color-danger-600 order-last ms-auto" disabled={saving} onClick={() => navigate(all_routes.email)}><i className="icon-x text-[13px]" />انصراف</button>{" "}
                <button type="button" className="btn btn-outline !text-[12.5px]" disabled={saving} onClick={() => void save("draft")}><i className="icon-edit-3 text-[13px]" />ذخیره به‌عنوان پیش‌نویس</button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SuccessModal notice={notice} onClose={closeNotice} />
    </>
  );
};

export default EmailCompose;
