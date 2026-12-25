import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export type RequestExportItem = {
  product?: string;
  unit?: string;
  quantity?: number | string;
  qty?: string;
};

export type RequestExport = {
  id: number;
  factory?: string;
  purchaseType?: string;
  province?: string;
  city?: string;
  vehicleType?: string;
  status?: string;
  items?: RequestExportItem[];
  createdAt?: string;
};

/* ابعاد استاندارد A4 در رزولوشن 96dpi */
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

/* حاشیه‌های چاپ در PDF (میلی‌متر) */
const PDF_MARGIN_MM = 10;

/* پدینگ داخلی برگه (بالا + پایین) */
const SHEET_PADDING_PX = 34;

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);

const UNIT_LABELS: Record<string, string> = {
  ton: "تن",
  kg: "کیلوگرم",
  meter: "متر",
  liter: "لیتر",
  pallet: "پالت",
  piece: "عدد",
  branch: "شاخه",
};

const unitLabel = (unit?: string) => (unit ? UNIT_LABELS[unit] || unit : "—");

const qtyLabel = (item: RequestExportItem) => {
  const raw = item.quantity ?? item.qty;
  if (raw === undefined || raw === null || raw === "") return "—";
  const num = Number(raw);
  return Number.isFinite(num) ? toFa(num) : String(raw);
};

const STATUS_MAP: Record<string, { label: string; color: string; bg: string }> =
  {
    pending: { label: "در انتظار بررسی", color: "#92400e", bg: "#fef3c7" },
    approved: { label: "تایید شده", color: "#166534", bg: "#dcfce7" },
    proforma: { label: "تبدیل به پیش‌فاکتور", color: "#1e40af", bg: "#dbeafe" },
    rejected: { label: "رد شده", color: "#991b1b", bg: "#fee2e2" },
  };

const infoCell = (label: string, value: string) => `
  <div>
    <span class="pr-label">${label}:</span>
    <span class="pr-value">${value}</span>
  </div>
`;

export async function exportProductRequest(
  row: RequestExport,
  kind: "pdf" | "jpg",
) {
  const host = document.createElement("div");
  host.dir = "rtl";
  host.style.cssText = `position:fixed;left:-10000px;top:0;width:${A4_WIDTH_PX}px;min-height:${A4_HEIGHT_PX}px;background:#ffffff;color:#0f172a;font-family:'Vazirmatn',Tahoma,Arial,sans-serif;box-sizing:border-box;overflow:hidden;`;

  const date = row.createdAt
    ? new Date(row.createdAt).toLocaleDateString("fa-IR")
    : new Date().toLocaleDateString("fa-IR");
  const status = STATUS_MAP[row.status || ""] || {
    label: row.status || "—",
    color: "#334155",
    bg: "#f1f5f9",
  };
  const items = row.items || [];

  host.innerHTML = `
    <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;800&display=swap" rel="stylesheet">
    <style>
      .pr-root * { box-sizing: border-box; margin: 0; padding: 0; }
      .pr-root {
        display: flex;
        flex-direction: column;
        min-height: ${A4_HEIGHT_PX - SHEET_PADDING_PX * 2}px;
        padding: ${SHEET_PADDING_PX}px 38px;
      }
      .pr-info { display: grid; grid-template-columns: 1fr 1fr; }
      .pr-info > div {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 13px 10px;
        border-top: 1px solid #e2e8f0;
        font-size: 12px;
        text-align: center;
      }
      .pr-info > div:nth-child(1),
      .pr-info > div:nth-child(2) { border-top: 0; }
      .pr-label { color: #64748b; font-size: 11px; }
      .pr-value { color: #0f172a; font-size: 12px; font-weight: 700; }
      .pr-table { width: 100%; border-collapse: collapse; margin-top: 18px; table-layout: fixed; }
      .pr-table th,
      .pr-table td {
        border: 1px solid #e2e8f0;
        padding: 10px 8px;
        font-size: 12px;
        text-align: center;
        vertical-align: middle;
        word-break: break-word;
      }
      .pr-table thead th {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
        font-weight: 700;
      }
      .pr-table tbody tr:nth-child(even) { background: #f8fafc; }
      .pr-chip {
        display: inline-block;
        background: ${status.bg};
        color: ${status.color};
        padding: 4px 14px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        line-height: 1.7;
        text-align: center;
        vertical-align: middle;
      }
      /* بلوک امضاها: همیشه چسبیده به پایین برگه */
      .pr-signatures {
        margin-top: auto;
        padding-top: 56px;
      }
    </style>
    <div class="pr-root">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;border-bottom:3px solid #1e3a8a;padding-bottom:18px;">
        <div>
          <div style="font-size:22px;font-weight:800;color:#1e3a8a;">برگ درخواست کالا</div>
          <div style="margin-top:6px;font-size:12px;color:#64748b;">سامانه مدیریت ارتباط با مشتریان</div>
        </div>
        <div style="text-align:left;font-size:12px;line-height:2.1;color:#334155;">
          <div>شماره درخواست: <b style="color:#0f172a;">${toFa(row.id)}</b></div>
          <div>تاریخ ثبت: <b style="color:#0f172a;">${date}</b></div>
          <div style="margin-top:6px;"><span class="pr-chip">${status.label}</span></div>
        </div>
      </div>

      <div style="margin-top:22px;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
        <div style="background:#f8fafc;padding:10px 16px;font-size:13px;font-weight:700;color:#1e293b;text-align:center;">
          مشخصات درخواست
        </div>
        <div class="pr-info">
          ${infoCell("کارخانه", row.factory || "—")}
          ${infoCell("نوع خرید", row.purchaseType || "—")}
          ${infoCell(
            "مقصد",
            [row.province, row.city].filter(Boolean).join(" - ") || "—",
          )}
          ${infoCell("نوع ماشین", row.vehicleType || "—")}
          ${infoCell("تعداد اقلام", `${toFa(items.length)} قلم`)}
        </div>
      </div>

      <table class="pr-table">
        <colgroup>
          <col style="width:52px;" />
          <col />
          <col style="width:120px;" />
          <col style="width:120px;" />
        </colgroup>
        <thead>
          <tr>
            <th>ردیف</th>
            <th>نام کالا</th>
            <th>واحد</th>
            <th>مقدار</th>
          </tr>
        </thead>
        <tbody>
          ${
            items.length
              ? items
                  .map(
                    (item, index) => `
                    <tr>
                      <td>${toFa(index + 1)}</td>
                      <td style="font-weight:500;color:#0f172a;">${item.product || "—"}</td>
                      <td>${unitLabel(item.unit)}</td>
                      <td style="font-weight:700;">${qtyLabel(item)}</td>
                    </tr>
                  `,
                  )
                  .join("")
              : `<tr><td colspan="4" style="padding:22px 8px;color:#94a3b8;">قلمی ثبت نشده است</td></tr>`
          }
        </tbody>
      </table>

      <div class="pr-signatures">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#334155;">
          <div style="text-align:center;width:180px;border-top:1px dashed #94a3b8;padding-top:8px;">امضاء مدیر فروش</div>
          <div style="text-align:center;width:180px;border-top:1px dashed #94a3b8;padding-top:8px;">امضاء مسئول حسابداری</div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(host);
  await document.fonts.ready;
  await new Promise((resolve) => setTimeout(resolve, 350));

  try {
    const canvas = await html2canvas(host, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      logging: false,
    });

    if (kind === "jpg") {
      /* تضمین نسبت A4 برای چاپ */
      const targetHeight = Math.max(
        canvas.height,
        Math.round((canvas.width / A4_WIDTH_PX) * A4_HEIGHT_PX),
      );
      const out = document.createElement("canvas");
      out.width = canvas.width;
      out.height = targetHeight;
      const ctx = out.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, out.width, out.height);
        ctx.drawImage(canvas, 0, 0);
      }
      const link = document.createElement("a");
      link.href = out.toDataURL("image/jpeg", 0.95);
      link.download = `درخواست-کالا-${row.id}.jpg`;
      link.click();
    } else {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      const pageWidthMm = pdf.internal.pageSize.getWidth();
      const pageHeightMm = pdf.internal.pageSize.getHeight();
      const contentWidthMm = pageWidthMm - PDF_MARGIN_MM * 2;
      const contentHeightMm = pageHeightMm - PDF_MARGIN_MM * 2;
      /* برش دقیق canvas در مرز صفحات A4 */
      const pxPerMm = canvas.width / contentWidthMm;
      const pageContentPx = Math.floor(contentHeightMm * pxPerMm);
      let yOffset = 0;
      let pageIndex = 0;
      while (yOffset < canvas.height) {
        const sliceHeight = Math.min(pageContentPx, canvas.height - yOffset);
        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = pageContentPx;
        const ctx = pageCanvas.getContext("2d");
        if (!ctx) break;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
        ctx.drawImage(
          canvas,
          0,
          yOffset,
          canvas.width,
          sliceHeight,
          0,
          0,
          canvas.width,
          sliceHeight,
        );
        const image = pageCanvas.toDataURL("image/jpeg", 0.95);
        if (pageIndex > 0) pdf.addPage();
        pdf.addImage(
          image,
          "JPEG",
          PDF_MARGIN_MM,
          PDF_MARGIN_MM,
          contentWidthMm,
          contentHeightMm,
        );
        yOffset += sliceHeight;
        pageIndex += 1;
      }
      pdf.save(`درخواست-کالا-${row.id}.pdf`);
    }
  } finally {
    host.remove();
  }
}
