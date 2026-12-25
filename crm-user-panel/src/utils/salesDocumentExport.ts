import { toCanvas } from "html-to-image";
import { jsPDF } from "jspdf";

export const DOCUMENT_EXPORT_DPI = 300;

export type DocumentPaperSize = "a4" | "a5";

export async function setJpegPrintDensity(blob: Blob, dpi: number) {
  let bytes = new Uint8Array(await blob.arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error("تصویر JPEG معتبر نیست.");
  if (!(bytes[2] === 0xff && bytes[3] === 0xe0 && bytes[6] === 0x4a && bytes[7] === 0x46 && bytes[8] === 0x49 && bytes[9] === 0x46 && bytes[10] === 0)) {
    const header = new Uint8Array([0xff,0xe0,0,16,0x4a,0x46,0x49,0x46,0,1,1,1,0,1,0,1,0,0]);
    const combined = new Uint8Array(bytes.length + header.length);
    combined.set(bytes.subarray(0,2)); combined.set(header,2); combined.set(bytes.subarray(2),20); bytes = combined;
  }
  bytes[13] = 1; // JFIF density unit: dots per inch.
  bytes[14] = bytes[16] = dpi >> 8; bytes[15] = bytes[17] = dpi & 0xff;
  return new Blob([bytes], {type:"image/jpeg"});
}


export async function waitForDocumentAssets(element: HTMLElement) {
  await document.fonts.ready;
  await Promise.all(Array.from(element.querySelectorAll("img"), async image => {
    if (!image.complete) await new Promise<void>(resolve => {
      image.addEventListener("load", () => resolve(), { once: true });
      image.addEventListener("error", () => resolve(), { once: true });
    });
    // A failed optional logo still prints its alt text; it must not block the document.
    if (image.naturalWidth) await image.decode();
  }));
}

export function documentPageEnd(top: number, pagePixels: number, height: number, blocks: readonly { top: number; bottom: number }[]) {
  let end = Math.min(top + pagePixels, height);
  for (const block of blocks) {
    if (block.top > top && block.top < end && block.bottom > end && block.bottom - block.top <= pagePixels) end = block.top;
  }
  return end;
}

export async function exportDocumentFiles(element: HTMLElement, options?: { formal?: boolean; paperSize?: DocumentPaperSize }) {
  await document.fonts.ready;
  const clone = element.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[data-document-control]").forEach(node => node.remove());
  clone.inert = true;
  clone.setAttribute("aria-hidden", "true");
  const formal = options?.formal === true;
  const paperSize = options?.paperSize || "a4";
  const margin = formal ? paperSize === "a5" ? 8 : 12 : 10;
  const paperWidth = paperSize === "a5" ? 148 : 210;
  const paperHeight = paperSize === "a5" ? 210 : 297;
  const width = paperWidth - 2 * margin;
  if (formal) clone.dataset.paperSize = paperSize;
  const captureWidth = formal ? width * 96 / 25.4 : 1100;
  Object.assign(clone.style, { position: "fixed", left: "-20000px", top: "0", width: `${captureWidth}px`, maxWidth: "none", height: "auto", margin: "0", padding: formal ? "0" : "24px", boxSizing: "border-box" });
  document.body.append(clone);
  let canvas: HTMLCanvasElement;
  let blocks: { top: number; bottom: number }[];
  let tableHeader: { top: number; bottom: number; tableBottom: number } | undefined;
  try {
    await waitForDocumentAssets(clone);
    const origin = clone.getBoundingClientRect().top;
    blocks = Array.from(clone.querySelectorAll(".print-letterhead, .print-block, .print-products tr, .print-totals-table, .print-amount-words, .print-terms, .print-description p, .print-signatures"), node => {
      const rect = node.getBoundingClientRect();
      return { top: rect.top - origin, bottom: rect.bottom - origin };
    });
    const header = clone.querySelector(".print-products thead");
    const table = clone.querySelector(".print-products");
    if (header && table) {
      const rect = header.getBoundingClientRect();
      tableHeader = { top: rect.top - origin, bottom: rect.bottom - origin, tableBottom: table.getBoundingClientRect().bottom - origin };
    }
    canvas = await toCanvas(clone, {
      width: captureWidth, height: clone.scrollHeight, pixelRatio: formal ? DOCUMENT_EXPORT_DPI / 96 : 2,
      skipAutoScale: true,
      backgroundColor: formal ? "#ffffff" : getComputedStyle(element).backgroundColor,
      style: { position: "static", left: "auto", top: "auto" },
    });
  } finally { clone.remove(); }
  const rawJpg = await new Promise<Blob>((resolve, reject) => canvas.toBlob(
    blob => blob ? resolve(blob) : reject(new Error("ساخت تصویر سند ناموفق بود.")), "image/jpeg", 0.98,
  ));
  const jpg = await setJpegPrintDensity(rawJpg, formal ? DOCUMENT_EXPORT_DPI : 192);
  const pdf = new jsPDF({ unit: "mm", format: paperSize, compress: true });
  const pagePixels = Math.floor(canvas.width * (paperHeight - 2 * margin) / width);
  const ratio = canvas.width / captureWidth;
  blocks = blocks.map(block => ({ top: Math.floor(block.top * ratio), bottom: Math.ceil(block.bottom * ratio) }));
  if (tableHeader) tableHeader = { top: Math.floor(tableHeader.top * ratio), bottom: Math.ceil(tableHeader.bottom * ratio), tableBottom: Math.floor(tableHeader.tableBottom * ratio) };
  for (let top = 0, page = 0; top < canvas.height; page++) {
    if (page) pdf.addPage();
    const slice = document.createElement("canvas");
    slice.width = canvas.width;
    const headerHeight = tableHeader && top >= tableHeader.bottom && top < tableHeader.tableBottom ? tableHeader.bottom - tableHeader.top : 0;
    const end = documentPageEnd(top, pagePixels - headerHeight, canvas.height, blocks);
    slice.height = end - top + headerHeight;
    const context = slice.getContext("2d");
    if (!context) throw new Error("ساخت PDF در این مرورگر پشتیبانی نمی‌شود.");
    if (headerHeight && tableHeader) context.drawImage(canvas, 0, tableHeader.top, canvas.width, headerHeight, 0, 0, slice.width, headerHeight);
    context.drawImage(canvas, 0, top, canvas.width, end - top, 0, headerHeight, slice.width, end - top);
    pdf.addImage(slice.toDataURL("image/png"), "PNG", margin, margin, width, slice.height * width / canvas.width);
    top = end;
  }
  return { jpg, pdf: pdf.output("blob") };
}

export function downloadDocumentFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  return url; // The page keeps a retry link and releases this URL when it is replaced or closed.
}

export async function copyDocumentText(text: string) {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); return; } catch { /* HTTP LAN may require the local fallback. */ }
  }
  const input = document.createElement("textarea");
  input.value = text;
  input.style.position = "fixed";
  input.style.left = "-10000px";
  document.body.append(input);
  input.select();
  const copied = document.execCommand("copy");
  input.remove();
  if (!copied) throw new Error("کپی در این مرورگر ممکن نشد؛ نشانی صفحه را دستی کپی کنید.");
}
