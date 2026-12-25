import { useEffect, useMemo, useRef, useState } from "react";
import AsyncEntitySelect, { type AsyncEntityRecord } from "../../../components/select/AsyncEntitySelect";
import { apiGet, apiPost } from "../../../core/api/apiClient";

export type SharedProduct = {
  id: number;
  name: string;
  sku: string;
  factory: string;
  stock: number;
  price: number;
};

type Customer = { id: string; fullName: string; mobile?: string | null; phone?: string | null };
type Platform = "sms" | "whatsapp" | "rubika" | "eitaa" | "bale" | "telegram";
type Settings = { platform: string; enabled: boolean; tokenConfigured: boolean };
type ShareLink = { deepLink: string; expiresAt: string; manualStartCommand?: string | null; delivered: boolean };

const CHANNELS: { id: Platform; label: string; icon: string; background: string }[] = [
  { id: "sms", label: "ارسال پیامک", icon: "", background: "linear-gradient(110deg,#a7afbb,#bec4cc)" },
];

const numeric = (value: number) => Number(value || 0).toLocaleString("fa-IR");
const renderText = (products: SharedProduct[], customerName: string) => [
  `فهرست کالاهای انتخابی${customerName ? ` برای ${customerName}` : ""}`,
  "",
  ...products.map((product, index) => [
    `${numeric(index + 1)}. ${product.name}${product.factory ? ` - ${product.factory}` : ""}`,
    ...(product.price > 0 ? [`قیمت: ${numeric(product.price)} ریال`] : []),
    `موجودی: ${numeric(product.stock)}`,
  ].join("\n")),
  "", "قیمت و موجودی در زمان سفارش نیازمند تأیید نهایی است.",
].join("\n");

// WhatsApp's existing backend requires an actual JPG/PNG. Produce the selected-list
// image locally rather than attempting to fetch cross-origin catalogue images.
const productListImage = (products: SharedProduct[]): Promise<Blob> => new Promise((resolve, reject) => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 160 + products.length * 86;
  const ctx = canvas.getContext("2d");
  if (!ctx) return reject(new Error("ساخت تصویر فهرست کالا در این مرورگر امکان‌پذیر نیست."));
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#12223a";
  ctx.textAlign = "right";
  ctx.direction = "rtl";
  ctx.font = "bold 32px sans-serif";
  ctx.fillText("فهرست کالاهای انتخابی", 966, 65);
  ctx.font = "18px sans-serif";
  ctx.fillStyle = "#637087";
  ctx.fillText("قیمت و موجودی هنگام ثبت سفارش بررسی می‌شود", 966, 103);
  products.forEach((product, index) => {
    const y = 142 + index * 86;
    ctx.fillStyle = index % 2 ? "#ffffff" : "#f4f7fa";
    ctx.fillRect(32, y - 25, 960, 80);
    ctx.fillStyle = "#17243a";
    ctx.font = "bold 19px sans-serif";
    const name = `${index + 1}. ${product.name}`;
    let shortened = name;
    while (ctx.measureText(shortened).width > 900 && shortened.length > 3) shortened = `${shortened.slice(0, -2)}…`;
    ctx.fillText(shortened, 960, y + 4);
    ctx.font = "16px sans-serif";
    ctx.fillStyle = "#556579";
    ctx.fillText(`موجودی: ${numeric(product.stock)}    ${product.price ? `قیمت: ${numeric(product.price)} ریال` : ""}`, 960, y + 33);
  });
  canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("تولید تصویر فهرست ناموفق بود.")), "image/jpeg", 0.9);
});

export default function ProductMessengerPanel({ products, removeProduct, clearProducts }: {
  products: SharedProduct[];
  removeProduct: (id: number) => void;
  clearProducts: () => void;
}) {
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [settings, setSettings] = useState<Settings[]>([]);
  const [eitaaReady, setEitaaReady] = useState(false);
  const [sending, setSending] = useState<Platform | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [link, setLink] = useState<{ platform: Platform; detail: ShareLink } | null>(null);
  const selectionRevision = useRef(0);
  const text = useMemo(() => renderText(products, customer?.fullName || ""), [products, customer?.fullName]);

  // A link represents a frozen selection. Never show an old link after products change.
  useEffect(() => { selectionRevision.current += 1; setLink(null); }, [products, customerId]);

  useEffect(() => {
    let current = true;
    apiGet<{ data: Settings[] }>("/messenger-settings")
      .then((r) => { if (current) setSettings(Array.isArray(r.data) ? r.data : []); })
      .catch(() => { /* Backend reports errors when a channel is actually used. */ });
    return () => { current = false; };
  }, []);

  useEffect(() => {
    let current = true;
    setEitaaReady(false);
    if (customerId) {
      apiGet<{ data?: { connected: boolean; allowsWriteToPm: boolean } }>(`/eitaa-connect/customers/${encodeURIComponent(customerId)}/status`)
        .then((response) => { if (current) setEitaaReady(Boolean(response?.data?.connected && response.data.allowsWriteToPm)); })
        .catch(() => { if (current) setEitaaReady(false); });
    }
    return () => { current = false; };
  }, [customerId]);

  const copyLink = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setNotice("لینک در کلیپ‌بورد کپی شد؛ آن را برای مشتری ارسال کنید.");
    } catch { setError("کپی خودکار ممکن نیست؛ لینک را انتخاب و کپی کنید."); }
  };

  const send = async (platform: Platform) => {
    if (sending) return;
    setError("");
    setNotice("");
    setLink(null);
    if (!customerId || !customer) return setError("ابتدا مشتری را انتخاب کنید.");
    if (!products.length) return setError("حداقل یک محصول به فهرست اضافه کنید.");
    const phone = String(customer.mobile || customer.phone || "").trim();
    if ((platform === "sms" || platform === "whatsapp") && !phone) return setError("شماره تلفن مشتری ثبت نشده است.");
    if (platform === "eitaa" && !eitaaReady) return setError("مشتری هنوز اتصال ایتا و مجوز ارسال پیام را تأیید نکرده است.");
    const configured = settings.find((item) => item.platform === platform);
    if (["telegram", "bale", "rubika", "eitaa"].includes(platform) && configured && (!configured.enabled || !configured.tokenConfigured)) {
      return setError("ابتدا پیام‌رسان را در تنظیمات فعال و پیکربندی کنید.");
    }
    if (platform === "sms") {
      const separator = /iphone|ipad|ipod/i.test(navigator.userAgent) ? "&" : "?";
      window.location.href = `sms:${phone}${separator}body=${encodeURIComponent(text)}`;
      setNotice("برنامه پیامک باز شد. ارسال نهایی باید در همان برنامه انجام شود.");
      return;
    }
    const revision = selectionRevision.current;
    setSending(platform);
    try {
      if (platform === "whatsapp" || platform === "eitaa") {
        const form = new FormData();
        form.append("text", text);
        // Eitaa accepts text alone; WhatsApp Cloud requires an image.
        if (platform === "whatsapp") {
          const image = await productListImage(products);
          form.append("customerId", customerId);
          form.append("image", image, "products.jpg");
        }
        const endpoint = platform === "whatsapp" ? "/messaging/whatsapp/price-list" : `/eitaa-connect/customers/${encodeURIComponent(customerId)}/price-list`;
        const outcome = await apiPost<{ success?: boolean }>(endpoint, form);
        if (outcome?.success !== true) throw new Error("پاسخ ارسال از سرور تأیید نشد.");
        if (revision === selectionRevision.current) setNotice(platform === "whatsapp"
          ? `درخواست ارسال ${numeric(products.length)} محصول توسط واتساپ پذیرفته شد؛ تحویل نهایی به وضعیت پیام‌رسان وابسته است.`
          : `فهرست ${numeric(products.length)} محصول به ایتای مشتری ارسال شد.`);
      } else {
        const result = await apiPost<ShareLink>("/product-shares", { customerId, productIds: products.map((product) => product.id), platform });
        if (!result?.deepLink || result.delivered !== false) throw new Error("دریافت لینک اختصاصی ناموفق بود.");
        if (revision === selectionRevision.current) setLink({ platform, detail: result });
        if (revision === selectionRevision.current) setNotice("لینک اختصاصی آماده است؛ آن را برای مشتری بفرستید. ارسال کالاها پس از باز کردن ربات توسط گیرنده انجام می‌شود.");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "ارسال به پیام‌رسان ناموفق بود.");
    } finally {
      setSending(null);
    }
  };

  return <aside className="surface-card p-4 sm:p-5 lg:sticky lg:top-6 min-w-0" aria-label="ارسال فهرست محصولات به مشتری">
    <h2 className="font-display text-[15px] font-bold">اطلاعات مشتری</h2>
    <div className="mt-4">
      <label htmlFor="product-messenger-customer" className="field-label">انتخاب مشتری</label>
      <AsyncEntitySelect inputId="product-messenger-customer" entity="customer" value={customerId}
        isDisabled={Boolean(sending)} onChange={(value, row: AsyncEntityRecord | null) => {
          setCustomerId(value);
          setCustomer(row as Customer | null);
          setLink(null);
          setError("");
          setNotice("");
        }} placeholder="مشتری را انتخاب کنید" isClearable />
    </div>
    <div className="my-4 border-t u-border-color-border-subtle" />
    <div className="flex items-center justify-between gap-2 mb-3">
      <h3 className="font-display font-bold text-[13px]">محصولات انتخاب‌شده ({numeric(products.length)})</h3>
      <button type="button" className="text-[11.5px] u-color-color-danger-600 disabled:opacity-40" disabled={!products.length || Boolean(sending)} onClick={() => { clearProducts(); setLink(null); }}>خالی کردن</button>
    </div>
    <div className="space-y-2 max-h-[310px] overflow-y-auto scroll-thin" aria-live="polite">
      {products.length ? products.map((product) => <div key={product.id} className="flex items-center justify-between gap-2 rounded-lg p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
        <span className="text-[11.5px] font-medium min-w-0 break-words">{product.name}</span>
        <button type="button" onClick={() => { removeProduct(product.id); setLink(null); }} disabled={Boolean(sending)} className="header-icon-btn !size-7 shrink-0" aria-label={`حذف ${product.name}`} title="حذف از فهرست"><i className="icon-x text-[13px]" /></button>
      </div>) : <div className="rounded-lg p-4 u-background-surface-sunken text-center text-[11.5px] u-color-text-tertiary">با دکمه «افزودن» در جدول، محصولات اینجا نمایش داده می‌شوند.</div>}
    </div>
    {error ? <p role="alert" className="text-[11.5px] mt-3 u-color-color-danger-600">{error}</p> : null}
    {notice ? <p role="status" className="text-[11.5px] mt-3 u-color-text-secondary">{notice}</p> : null}
    {link ? <div className="mt-3 p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle space-y-2">
      <p className="font-semibold text-[11.5px]">لینک اختصاصی دریافت فهرست</p>
      <input className="field-control w-full text-[11px]" dir="ltr" readOnly value={link.detail.deepLink} aria-label="لینک اختصاصی ارسال کالاها" onFocus={(e) => e.currentTarget.select()} />
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-outline btn-sm" type="button" onClick={() => void copyLink(link.detail.deepLink)}><i className="icon-copy text-[12px]" /> کپی لینک</button>
        <a className="btn btn-outline btn-sm" href={link.detail.deepLink} target="_blank" rel="noopener noreferrer"><i className="icon-external-link text-[12px]" /> باز کردن ربات</a>
      </div>
      {link.detail.manualStartCommand ? <div className="text-[11px] u-color-text-secondary"><p>اگر ربات روبیکا بعد از باز شدن فهرست را ارسال نکرد، گیرنده این دستور را به ربات بفرستد:</p><code dir="ltr" className="block text-left mt-1 p-2 rounded u-background-surface-base break-all">{link.detail.manualStartCommand}</code><button className="btn btn-outline btn-sm mt-2" type="button" onClick={() => void copyLink(link.detail.manualStartCommand!)}>کپی دستور</button></div> : null}
      <p className="text-[10.5px] u-color-text-tertiary">لینک یک‌بارمصرف است و تا یک ساعت اعتبار دارد. ایجاد لینک به معنی ارسال به مشتری نیست.</p>
    </div> : null}
    <div className="mt-5 grid grid-cols-1 gap-2">
      {CHANNELS.map((channel) => <button type="button" key={channel.id} disabled={Boolean(sending) || !products.length || !customerId} onClick={() => void send(channel.id)}
        style={{ background: channel.background, color: "#ffffff" }}
        className="min-w-0 rounded-xl flex items-center justify-center gap-1.5 py-3 px-1.5 text-[11px] sm:text-[11.5px] font-bold shadow-sm transition-opacity hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed">
        {sending === channel.id ? <i className="icon-loader-circle text-[16px] animate-spin" /> : channel.icon ? <img src={`${import.meta.env.BASE_URL}${channel.icon}`} alt="" className="w-[22px] h-[22px] rounded-md object-contain" /> : <i className="icon-message-square text-[17px]" />}
        <span>{sending === channel.id ? "در حال آماده‌سازی..." : channel.label}</span>
      </button>)}
    </div>
  </aside>;
}
