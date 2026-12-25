import { productUnitText } from "./productQuantitySummary";
export type ShareQuoteItem = {
  name: string;
  quantity: number;
  price: number;
  unit?: string;
};

export type ShareQuote = {
  id: number;
  customerName?: string | null;
  quoteDate?: string | null;
  items: ShareQuoteItem[];
  total: number | string;
};

const fa = (value: number) => Number(value || 0).toLocaleString("fa-IR");
const money = (value: number | string | null | undefined) => `${Number(value || 0).toLocaleString("fa-IR")} ریال`;

const dateText = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(date);
};

export const buildQuoteShareText = (quote: ShareQuote, customerName: string) => {
  const items = Array.isArray(quote.items) ? quote.items : [];
  const lines = items.slice(0, 12).map((item, index) => {
    const unit = item.unit ? ` ${productUnitText(item.unit)}` : "";
    return `${fa(index + 1)}. ${item.name} — ${fa(Number(item.quantity || 0))}${unit} — ${money(Number(item.quantity || 0) * Number(item.price || 0))}`;
  });

  if (items.length > 12) lines.push(`و ${fa(items.length - 12)} ردیف دیگر…`);

  return [
    `پیش‌فاکتور شماره ${fa(quote.id)}`,
    `مشتری: ${customerName || quote.customerName || "—"}`,
    `تاریخ: ${dateText(quote.quoteDate)}`,
    "",
    ...lines,
    "",
    `مبلغ نهایی: ${money(quote.total)}`,
  ].join("\n");
};

const roundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) => {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
};

const canvasToJpeg = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("ساخت تصویر پیش‌فاکتور ناموفق بود."))),
      "image/jpeg",
      0.92,
    );
  });

const concatBytes = (parts: Uint8Array[]) => {
  const size = parts.reduce((sum, part) => sum + part.length, 0);
  const output = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) {
    output.set(part, offset);
    offset += part.length;
  }
  return output;
};

const jpegToPdf = async (jpeg: Blob, imageWidth: number, imageHeight: number) => {
  const jpg = new Uint8Array(await jpeg.arrayBuffer());
  const encoder = new TextEncoder();
  const parts: Uint8Array[] = [];
  const offsets: number[] = [0];
  let length = 0;

  const pushText = (value: string) => {
    const bytes = encoder.encode(value);
    parts.push(bytes);
    length += bytes.length;
  };
  const pushBytes = (value: Uint8Array) => {
    parts.push(value);
    length += value.length;
  };
  const startObject = (id: number) => {
    offsets[id] = length;
    pushText(`${id} 0 obj\n`);
  };

  const pageWidth = 595;
  const pageHeight = 842;
  const imageRatio = imageWidth / imageHeight;
  const pageRatio = pageWidth / pageHeight;
  const drawWidth = imageRatio > pageRatio ? pageWidth : pageHeight * imageRatio;
  const drawHeight = imageRatio > pageRatio ? pageWidth / imageRatio : pageHeight;
  const drawX = (pageWidth - drawWidth) / 2;
  const drawY = (pageHeight - drawHeight) / 2;
  const content = `q\n${drawWidth.toFixed(3)} 0 0 ${drawHeight.toFixed(3)} ${drawX.toFixed(3)} ${drawY.toFixed(3)} cm\n/Im0 Do\nQ\n`;
  const contentBytes = encoder.encode(content);

  pushText("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

  startObject(1);
  pushText("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  startObject(2);
  pushText("<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

  startObject(3);
  pushText(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`,
  );

  startObject(4);
  pushText(
    `<< /Type /XObject /Subtype /Image /Width ${imageWidth} /Height ${imageHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`,
  );
  pushBytes(jpg);
  pushText("\nendstream\nendobj\n");

  startObject(5);
  pushText(`<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushText("endstream\nendobj\n");

  const xrefOffset = length;
  pushText("xref\n0 6\n0000000000 65535 f \n");
  for (let id = 1; id <= 5; id += 1) {
    pushText(`${String(offsets[id] || 0).padStart(10, "0")} 00000 n \n`);
  }
  pushText(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  return new Blob([concatBytes(parts)], { type: "application/pdf" });
};

export const buildQuoteShareFiles = async (quote: ShareQuote, customerName: string) => {
  if (typeof document === "undefined") throw new Error("مرورگر برای ساخت فایل پیش‌فاکتور در دسترس نیست.");

  const width = 1240;
  const height = 1754;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("ساخت فایل پیش‌فاکتور در این مرورگر پشتیبانی نمی‌شود.");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.direction = "rtl";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#0f172a";
  ctx.font = '700 48px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText("پیش‌فاکتور", width - 90, 105);

  ctx.fillStyle = "#0f9f82";
  ctx.font = '700 31px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText(`شماره ${fa(quote.id)}`, width - 90, 168);

  ctx.fillStyle = "#64748b";
  ctx.font = '500 25px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText(`مشتری: ${customerName || quote.customerName || "—"}`, width - 90, 225);
  ctx.fillText(`تاریخ: ${dateText(quote.quoteDate)}`, width - 90, 270);

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(90, 320);
  ctx.lineTo(width - 90, 320);
  ctx.stroke();

  const tableX = 90;
  const tableWidth = width - 180;
  const rowHeight = 78;
  const headerY = 360;

  ctx.fillStyle = "#f1f5f9";
  roundedRect(ctx, tableX, headerY, tableWidth, 66, 16);
  ctx.fill();

  ctx.fillStyle = "#475569";
  ctx.font = '700 24px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText("کالا", width - 120, headerY + 33);
  ctx.fillText("تعداد", 650, headerY + 33);
  ctx.fillText("قیمت", 420, headerY + 33);
  ctx.fillText("جمع", 190, headerY + 33);

  const items = Array.isArray(quote.items) ? quote.items : [];
  const visibleItems = items.slice(0, 12);
  visibleItems.forEach((item, index) => {
    const y = headerY + 66 + index * rowHeight;
    if (index % 2 === 1) {
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(tableX, y, tableWidth, rowHeight);
    }

    ctx.fillStyle = "#0f172a";
    ctx.font = '600 23px Vazirmatn, Tahoma, sans-serif';
    const name = String(item.name || "—");
    ctx.fillText(name.length > 36 ? `${name.slice(0, 36)}…` : name, width - 120, y + rowHeight / 2);

    ctx.fillStyle = "#475569";
    ctx.font = '500 22px Vazirmatn, Tahoma, sans-serif';
    const unit = item.unit ? ` ${productUnitText(item.unit)}` : "";
    ctx.fillText(`${fa(Number(item.quantity || 0))}${unit}`, 650, y + rowHeight / 2);
    ctx.fillText(money(item.price), 420, y + rowHeight / 2);
    ctx.fillText(money(Number(item.quantity || 0) * Number(item.price || 0)), 190, y + rowHeight / 2);
  });

  let footerY = headerY + 66 + visibleItems.length * rowHeight + 45;
  if (items.length > visibleItems.length) {
    ctx.fillStyle = "#64748b";
    ctx.font = '500 21px Vazirmatn, Tahoma, sans-serif';
    ctx.fillText(`و ${fa(items.length - visibleItems.length)} ردیف دیگر`, width - 120, footerY);
    footerY += 55;
  }

  ctx.fillStyle = "#ecfdf5";
  roundedRect(ctx, tableX, footerY, tableWidth, 110, 20);
  ctx.fill();
  ctx.fillStyle = "#065f46";
  ctx.font = '700 29px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText("مبلغ نهایی", width - 125, footerY + 55);
  ctx.font = '800 34px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText(money(quote.total), 360, footerY + 55);

  ctx.fillStyle = "#94a3b8";
  ctx.font = '500 20px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText("این فایل از پنل فروش تولید شده است.", width - 90, height - 75);

  const jpg = await canvasToJpeg(canvas);
  const pdf = await jpegToPdf(jpg, width, height);
  return { jpg, pdf };
};
