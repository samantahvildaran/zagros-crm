import { useState } from "react";
import ImageWithBasePath from "../image-with-base-path";
import { apiPost } from "../../core/api/apiClient";
import { copyDocumentText } from "../../utils/salesDocumentExport";
import { detailMoney, detailNumber, detailQuantity, documentDetailFields, documentTitles, type SalesDocumentKind, type SalesDocumentRecord } from "../../utils/salesDocumentDetails";

type Channel = "sms" | "whatsapp" | "telegram" | "eitaa" | "rubika" | "bale";
type Files = { jpg: Blob; pdf: Blob };
const channels: Array<{ key: Channel; label: string; icon?: string }> = [
  { key: "sms", label: "پیامک" }, { key: "whatsapp", label: "WhatsApp", icon: "icon/whatsapp.svg" },
  { key: "telegram", label: "Telegram", icon: "icon/telegram.svg" }, { key: "eitaa", label: "ایتا", icon: "icon/eitaa.svg" },
  { key: "rubika", label: "روبیکا", icon: "icon/rubika.png" }, { key: "bale", label: "بله", icon: "icon/bale.png" },
];

export default function DocumentShare({ kind, record, getFiles }: { kind: SalesDocumentKind; record: SalesDocumentRecord; getFiles: () => Promise<Files> }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const title = `${documentTitles[kind]} شماره ${detailNumber(Number(record.id)) === "—" ? record.id : detailNumber(Number(record.id))}`;
  const text = [title, ...documentDetailFields(kind, record).map(f => `${f.label}: ${f.value}`),
    ...(record.items || []).map((item, i) => `${detailNumber(i + 1)}. ${item.name || item.product || "—"} · ${detailQuantity(item.quantity, item.unit)}${item.price != null ? ` · قیمت ${detailMoney(item.price)}` : ""}`),
    ...(record.total != null || record.amount != null ? [`مبلغ نهایی: ${detailMoney(record.total ?? record.amount)}`] : []),
  ].join("\n");
  const run = async (key: string, action: () => Promise<void>) => {
    if (busy) return;
    setBusy(key); setNotice(""); setError("");
    try { await action(); } catch (e) { setError(e instanceof Error ? e.message : "اشتراک‌گذاری ناموفق بود."); }
    finally { setBusy(null); }
  };
  const send = (channel: Channel) => run(channel, async () => {
    if (channel === "sms") {
      if (!record.customerPhone) throw new Error("شماره موبایل برای مشتری ثبت نشده است.");
      const separator = /iphone|ipad|ipod/i.test(navigator.userAgent) ? "&" : "?";
      window.location.href = `sms:${record.customerPhone}${separator}body=${encodeURIComponent(text)}`;
      return;
    }
    // Existing server integrations deliver quote files to the customer's connected account.
    if (kind === "quote") {
      if (["whatsapp", "eitaa"].includes(channel) && !record.customerId) throw new Error("مشتری به این سند متصل نیست.");
      const files = await getFiles();
      const form = new FormData();
      if (channel === "whatsapp" || channel === "eitaa") {
        form.append("customerId", String(record.customerId)); form.append("text", text);
        form.append("image", files.jpg, `quote-${record.id}.jpg`);
        await apiPost(channel === "whatsapp" ? "/messaging/whatsapp/price-list" : `/eitaa-connect/customers/${record.customerId}/price-list`, form);
        setNotice(`پیش‌فاکتور برای ${channel === "whatsapp" ? "واتساپ" : "ایتای متصل"} مشتری ارسال شد.`);
      } else {
        form.append("quoteId", String(record.id)); form.append("platform", channel);
        form.append("jpg", files.jpg, `quote-${record.id}.jpg`); form.append("pdf", files.pdf, `quote-${record.id}.pdf`);
        const share = await apiPost<{ deepLink: string; manualStartCommand?: string }>("/invoice-shares", form);
        if (channel === "telegram") {
          const url = `https://t.me/share/url?url=${encodeURIComponent(share.deepLink)}&text=${encodeURIComponent(title)}`;
          await copyDocumentText(url);
          window.open(url, "_blank", "noopener,noreferrer");
          setNotice("لینک آماده و کپی شد؛ مخاطب را در تلگرام انتخاب کنید.");
        } else {
          await copyDocumentText(share.deepLink);
          window.open(channel === "bale" ? "https://ble.ir" : "https://web.rubika.ir", "_blank", "noopener,noreferrer");
          setNotice(`لینک فایل‌ها کپی شد؛ در ${channel === "bale" ? "بله" : "روبیکا"} برای مشتری ارسال کنید.`);
        }
      }
      return;
    }
    await copyDocumentText(text);
    const url = { whatsapp: `https://wa.me/?text=${encodeURIComponent(text)}`, telegram: `https://t.me/share/url?url=&text=${encodeURIComponent(text)}`, eitaa: "https://web.eitaa.com", rubika: "https://web.rubika.ir", bale: "https://ble.ir" }[channel];
    window.open(url, "_blank", "noopener,noreferrer");
    setNotice("متن سند کپی شد؛ مخاطب را در پیام‌رسان انتخاب کنید.");
  });

  return <section data-document-control className="surface-card p-5 space-y-4">
    <h2 className="font-display font-bold text-[15px] text-center">ارسال {documentTitles[kind]}</h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
      {channels.map(channel => <button key={channel.key} type="button" disabled={Boolean(busy)} onClick={() => void send(channel.key)} className="surface-card !rounded-xl p-4 flex flex-col items-center gap-3 hover:!bg-[var(--surface-sunken)] disabled:opacity-50">
        <span className="size-11 rounded-xl grid place-items-center u-background-surface-sunken">{channel.icon ? <ImageWithBasePath src={channel.icon} alt="" className="size-7 object-contain" /> : <i className="icon-message-square text-[23px] u-color-color-primary-600" />}</span>
        <span className="text-[12px] font-semibold">{busy === channel.key ? "در حال آماده‌سازی…" : channel.label}</span>
      </button>)}
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" disabled={Boolean(busy)} className="btn btn-outline !text-[12px]" onClick={() => void run("copy", async () => { await copyDocumentText(window.location.href); setNotice("لینک صفحه کپی شد؛ مشاهده آن نیاز به ورود و دسترسی به سند دارد."); })}><i aria-hidden="true" className="icon-copy text-[13px] shrink-0" />کپی لینک</button>
      <button type="button" disabled={Boolean(busy)} className="btn btn-primary !text-[12px]" onClick={() => void run("share", async () => {
        const files = await getFiles();
        const payload = { title, files: [new File([files.pdf], `document-${record.id}.pdf`, { type: "application/pdf" }), new File([files.jpg], `document-${record.id}.jpg`, { type: "image/jpeg" })] };
        if (navigator.canShare?.(payload)) { await navigator.share(payload); setNotice("فایل‌های سند برای اشتراک‌گذاری آماده شدند."); }
        else { await copyDocumentText(text); setNotice("اشتراک‌گذاری فایل در این مرورگر پشتیبانی نمی‌شود؛ متن سند کپی شد. فایل‌ها را از بالای صفحه دانلود کنید."); }
      })}><i aria-hidden="true" className="icon-share-2 text-[13px] shrink-0" />اشتراک‌گذاری</button>
    </div>
    {notice ? <p role="status" className="text-[12px] u-color-color-primary-600">{notice}</p> : null}
    {error ? <p role="alert" className="text-[12px] u-color-color-danger-600">{error}</p> : null}
  </section>;
}
