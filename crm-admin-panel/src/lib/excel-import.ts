import ExcelJS from "exceljs";

export type ExcelRow = Record<string, string>;

const text = (value: ExcelJS.CellValue): string => {
  if (value == null) return "";
  if (typeof value === "object") {
    if ("text" in value) return String(value.text || "").trim();
    if ("result" in value) return String(value.result || "").trim();
    if ("richText" in value) return value.richText.map((part) => part.text).join("").trim();
  }
  return String(value).trim();
};

export async function readExcel(file: File): Promise<ExcelRow[]> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(await file.arrayBuffer());
  const sheet = workbook.worksheets[0];
  if (!sheet) throw new Error("فایل اکسل فاقد شیت است");
  const headers: string[] = [];
  sheet.getRow(1).eachCell({ includeEmpty: true }, (cell, column) => { headers[column] = text(cell.value); });
  const rows: ExcelRow[] = [];
  sheet.eachRow((row, index) => {
    if (index === 1) return;
    const item: ExcelRow = {};
    headers.forEach((header, column) => { if (header) item[header] = text(row.getCell(column).value); });
    if (Object.values(item).some(Boolean)) rows.push(item);
  });
  return rows;
}

export async function downloadExcelTemplate(filename: string, headers: string[], example: string[]) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("اطلاعات");
  sheet.addRow(headers);
  sheet.addRow(example);
  sheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  sheet.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF3B82F6" } };
  sheet.columns.forEach((column) => { column.width = 22; });
  sheet.views = [{ rightToLeft: true }];
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export const valueOf = (row: ExcelRow, ...keys: string[]) => keys.map((key) => row[key]).find(Boolean)?.trim() || "";
