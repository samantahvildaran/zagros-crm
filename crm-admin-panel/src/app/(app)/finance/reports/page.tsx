// app/(app)/finance/history/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useEffect, useMemo, useState } from "react";
import {
  FileSpreadsheet,
  FileText,
  Filter,
  ArrowDownCircle,
  ArrowUpCircle,
  Search,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Loader2,
} from "lucide-react";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";
import JalaliDatePicker from "@/components/ui/JalaliDatePicker";
import { customersApi } from "@/lib/api-client";
import { toast } from "@/components/ui/Toast";

type FilterTransactionType = "all" | "income" | "expense";

const txTypeOptions: DropdownOption[] = [
  { value: "all", label: "همه تراکنش‌ها" },
  { value: "income", label: "دریافتی" },
  { value: "expense", label: "پرداختی" },
];

interface Transaction {
  id: number;
  date: string;
  description: string;
  category: string;
  reference: string;
  amount: number;
  type: "income" | "expense";
  status: "completed" | "pending" | "failed";
  customerName?: string;
  customerSite?: string;
}

export default function FinanceHistoryPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [transactionType, setTransactionType] =
    useState<FilterTransactionType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        setLoading(true);
        const result = await customersApi.getAll({ sortDir: "desc" });
        if (result.success && result.data) {
          const txns: Transaction[] = (result.data as any[]).map((c: any) => {
            const price = Number(c.packagePrice || c.package_price || 0);
            const paymentStatus = (
              c.paymentStatus ||
              c.payment_status ||
              ""
            ).trim();

            let status: "completed" | "pending" | "failed" = "pending";
            if (paymentStatus === "پرداخت شده") status = "completed";
            else if (paymentStatus === "ناموفق") status = "failed";
            else if (paymentStatus === "استرداد") status = "failed";

            const type: "income" | "expense" = price > 0 ? "income" : "expense";

            return {
              id: c.id,
              date:
                c.purchase_date ||
                c.purchaseDate ||
                c.activation_date ||
                c.created_at ||
                "",
              description: `خرید پکیج ${c.package || c.package_name || "بدون پکیج"}`,
              category: c.package || c.package_name || "سایر",
              reference: `INV-${String(c.id).padStart(4, "0")}`,
              amount: price,
              type,
              status,
              customerName: c.name || "",
              customerSite: c.websiteUrl || c.website_url || "",
            };
          });
          setTransactions(txns);
        }
      } catch {
        /* ignore */
      } finally {
        setLoading(false);
      }
    }
    fetchTransactions();
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (transactionType !== "all" && t.type !== transactionType) return false;
      if (startDate || endDate) {
        const txDate = t.date ? new Date(t.date).getTime() : 0;
        if (startDate && txDate < new Date(startDate).getTime()) return false;
        if (endDate && txDate > new Date(endDate).getTime() + 86400000)
          return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const haystack =
          `${t.customerName} ${t.customerSite} ${t.reference} ${t.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [transactions, transactionType, startDate, endDate, searchQuery]);

  const pageSize = 10;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize),
  );
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedTransactions = filteredTransactions.slice(
    startIndex,
    endIndex,
  );

  useEffect(() => {
    setCurrentPage((p) => Math.min(Math.max(1, p), totalPages));
  }, [totalPages]);

  const totalIncome = useMemo(
    () =>
      filteredTransactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0),
    [filteredTransactions],
  );
  const totalExpense = useMemo(
    () =>
      filteredTransactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0),
    [filteredTransactions],
  );
  const balance = totalIncome - totalExpense;
  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#10b981]/10 px-2 py-0.5 text-[11px] font-medium text-[#10b981]">
            موفق
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f59e0b]/10 px-2 py-0.5 text-[11px] font-medium text-[#f59e0b]">
            در انتظار
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2 py-0.5 text-[11px] font-medium text-red-600 dark:text-red-400">
            ناموفق
          </span>
        );
      default:
        return null;
    }
  };

  // 🔥 خروجی Excel
  const exportExcel = () => {
    setIsExporting(true);
    try {
      const headers = [
        "ردیف",
        "تاریخ",
        "مشتری",
        "سایت",
        "پکیج",
        "پیگیری",
        "مبلغ",
        "نوع",
        "وضعیت",
      ];
      const rows = filteredTransactions.map((t, i) => [
        String(i + 1),
        t.date ? new Date(t.date).toLocaleDateString("fa-IR") : "—",
        t.customerName || "",
        t.customerSite || "",
        t.category,
        t.reference,
        t.amount.toLocaleString("fa-IR"),
        t.type === "income" ? "دریافتی" : "پرداختی",
        t.status === "completed"
          ? "موفق"
          : t.status === "pending"
            ? "در انتظار"
            : "ناموفق",
      ]);
      const csv = [headers, ...rows]
        .map((r) =>
          r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","),
        )
        .join("\n");
      const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "finance-history.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast.success("خروجی Excel آماده شد");
    } catch {
      toast.error("خطا در خروجی");
    } finally {
      setIsExporting(false);
    }
  };
  // 🔥 خروجی PDF با هدر تکراری در همه صفحات
  const exportPDF = async () => {
    setIsExporting(true);
    try {
      const jsPDF = (await import("jspdf")).default;
      const autoTable = (await import("jspdf-autotable")).default;

      const fontResponse = await fetch("/font/Yekan.ttf");
      const fontBuffer = await fontResponse.arrayBuffer();
      const fontBase64 = btoa(
        String.fromCharCode.apply(null, Array.from(new Uint8Array(fontBuffer))),
      );

      const doc = new jsPDF({
        orientation: "landscape",
        unit: "pt",
        format: "a4",
      });

      doc.addFileToVFS("Yekan.ttf", fontBase64);
      doc.addFont("Yekan.ttf", "Yekan", "normal");

      const pageWidth = doc.internal.pageSize.getWidth();
      const marginLeft = 15;
      const marginRight = 15;
      const tableWidth = pageWidth - marginLeft - marginRight;

      const headers = [
        "وضعیت",
        "نوع",
        "مبلغ",
        "پیگیری",
        "پکیج",
        "وبسایت",
        "مشتری",
        "تاریخ",
        "ردیف",
      ];

      const body = filteredTransactions.map((t, i) => [
        t.status === "completed"
          ? "موفق"
          : t.status === "pending"
            ? "در انتظار"
            : "ناموفق",
        t.type === "income" ? "دریافتی" : "پرداختی",
        t.amount.toLocaleString("fa-IR"),
        t.reference,
        t.category,
        t.customerSite || "",
        t.customerName || "",
        t.date ? new Date(t.date).toLocaleDateString("fa-IR") : "—",
        String(i + 1),
      ]);

      autoTable(doc, {
        head: [headers],
        body,
        styles: { font: "Yekan", fontSize: 8, halign: "right", cellPadding: 3 },
        headStyles: {
          font: "Yekan",
          fillColor: [59, 130, 246],
          halign: "right",
          textColor: [255, 255, 255],
        },
        bodyStyles: { font: "Yekan", halign: "right" },
        margin: { top: 45, left: marginLeft, right: marginRight, bottom: 20 },
        tableWidth,
        theme: "grid",
        didDrawPage: (data: any) => {
          // 🔥 هدر در هر صفحه
          doc.setFont("Yekan", "normal");
          doc.setFontSize(14);
          doc.text("گزارش مالی", pageWidth - marginRight, 30, {
            align: "right",
          });
          doc.setFontSize(9);
        },
      });

      doc.save("finance-report.pdf");
      toast.success("خروجی PDF آماده شد");
    } catch (error) {
      console.error("PDF export error:", error);
      toast.error("خطا در تولید PDF");
    } finally {
      setIsExporting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#3b82f6]" />
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen p-4 sm:p-6 text-[13px] sm:text-[14px]"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
              گزارشات مالی
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              مشاهده تمامی تراکنش‌های مالی مشتریان
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={exportPDF} disabled={isExporting} variant="danger" hideIcon className="flex items-center gap-2 border px-4 py-2.5">
              <FileText size={18} />
              <span className="hidden sm:inline">خروجی PDF</span>
            </Button>
            <Button onClick={exportExcel} disabled={isExporting} variant="success" hideIcon className="flex items-center gap-2 border px-4 py-2.5">
              <FileSpreadsheet size={18} />
              <span className="hidden sm:inline">خروجی Excel</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                کل دریافتی
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10b981]/10">
                <ArrowDownCircle size={20} className="text-[#10b981]" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-[#10b981]">
              {totalIncome.toLocaleString("fa-IR")}{" "}
              <span className="text-sm font-normal text-gray-500">ریال</span>
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                کل پرداختی
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ef4444]/10">
                <ArrowUpCircle size={20} className="text-[#ef4444]" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-[#ef4444]">
              {totalExpense.toLocaleString("fa-IR")}{" "}
              <span className="text-sm font-normal text-gray-500">ریال</span>
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                تراز مالی
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3b82f6]/10">
                <RefreshCw size={20} className="text-[#3b82f6]" />
              </div>
            </div>
            <p
              className={`mt-3 text-2xl font-bold ${balance >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}`}
            >
              {balance.toLocaleString("fa-IR")}{" "}
              <span className="text-sm font-normal text-gray-500">ریال</span>
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                تعداد تراکنش‌ها
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8b5cf6]/10">
                <FileSpreadsheet size={20} className="text-[#8b5cf6]" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
              {filteredTransactions.length.toLocaleString("fa-IR")}{" "}
              <span className="text-sm font-normal text-gray-500">تراکنش</span>
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex items-center gap-2 mb-4">
            <Filter size={18} className="text-[#3b82f6]" />
            <h2 className="text-sm font-bold text-gray-900 dark:text-white">
              فیلترها
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <JalaliDatePicker
              label="از تاریخ"
              value={startDate}
              onChange={setStartDate}
              placeholder="انتخاب تاریخ شروع"
            />
            <JalaliDatePicker
              label="تا تاریخ"
              value={endDate}
              onChange={setEndDate}
              placeholder="انتخاب تاریخ پایان"
            />
            <CustomDropdown
              label="نوع تراکنش"
              options={txTypeOptions}
              value={transactionType}
              onChange={(v) => setTransactionType(v as FilterTransactionType)}
            />
            <div>
              <label className="mb-2 block text-xs font-medium text-gray-500 dark:text-gray-400">
                جستجو
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="نام مشتری، وب‌سایت یا پیگیری..."
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 pr-10 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                />
                <Search
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                  {[
                    "ردیف",
                    "تاریخ",
                    "مشتری",
                    "وب‌سایت",
                    "پکیج",
                    "پیگیری",
                    "مبلغ",
                    "نوع",
                    "وضعیت",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-right text-xs font-bold text-gray-600 dark:text-gray-400"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map((t, index) => (
                  <tr
                    key={t.id}
                    className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                  >
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {(startIndex + index + 1).toLocaleString("fa-IR")}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                      {t.date
                        ? new Date(t.date).toLocaleDateString("fa-IR")
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                      {t.customerName}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {t.customerSite || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-lg bg-[#3b82f6]/10 px-2 py-1 text-xs font-medium text-[#3b82f6]">
                        {t.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {t.reference}
                    </td>
                    <td
                      className={`px-4 py-3 text-sm font-bold ${t.type === "income" ? "text-[#10b981]" : "text-[#ef4444]"}`}
                    >
                      {t.type === "income" ? "+" : "-"}
                      {t.amount.toLocaleString("fa-IR")}
                    </td>
                    <td className="px-4 py-3">
                      {t.type === "income" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10b981]">
                          <ArrowDownCircle size={14} />
                          دریافتی
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#ef4444]">
                          <ArrowUpCircle size={14} />
                          پرداختی
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(t.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 bg-gray-50 px-4 py-3 sm:flex-row dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              نمایش{" "}
              {paginatedTransactions.length
                ? `${(startIndex + 1).toLocaleString("fa-IR")} تا ${Math.min(endIndex, filteredTransactions.length).toLocaleString("fa-IR")}`
                : "0"}{" "}
              از {filteredTransactions.length.toLocaleString("fa-IR")} تراکنش
            </span>
            <div className="flex items-center gap-2">
              <Button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={!canPrev} className={`flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] ${canPrev ? "hover:bg-gray-100 dark:hover:bg-[#1e1e1e]" : "opacity-50 cursor-not-allowed"}`} variant="secondary" hideIcon>
                <ChevronRight size={16} />
              </Button>
              <span className="flex h-8 min-w-[32px] items-center justify-center rounded-lg bg-[#3b82f6] px-3 text-xs font-bold text-white">
                {currentPage.toLocaleString("fa-IR")}
              </span>
              <Button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1)) } disabled={!canNext} className={`flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] ${canNext ? "hover:bg-gray-100 dark:hover:bg-[#1e1e1e]" : "opacity-50 cursor-not-allowed"}`} variant="secondary" hideIcon>
                <ChevronLeft size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
