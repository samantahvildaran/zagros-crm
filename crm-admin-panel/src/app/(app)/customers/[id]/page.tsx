// app/(app)/customers/[id]/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Modal from "@/components/ui/Modal";
import { customersApi } from "@/lib/api-client";
import { gregorianToJalali } from "@/lib/jalali";
import { formatToman } from "@/lib/utils";
import {
  ArrowRight,
  Edit,
  Trash2,
  Loader2,
  AlertCircle,
  Package,
  Calendar,
  Server,
  Building,
  UserCircle,
  MapPin,
  Ticket,
  CreditCard,
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
  ShieldX,
  Clock,
  Gauge,
} from "lucide-react";

interface BankCardData {
  id: string;
  bank: string;
  bankKey: string;
  cardNumber: string;
  accountNumber?: string;
  sheba?: string;
  mobile: string;
  nationalId: string;
  status: "pending" | "verified" | "rejected";
}

const DEFAULT_AVATAR = "/avatars/profile-circle-svgrepo-com.svg";

type CustomerCreditValue = {
  id: string;
  parameterId: string;
  parameterName: string;
  unit?: string | null;
  value: number;
  grade: "A" | "B" | "C" | "D" | "E";
  parameterActive?: boolean;
};

interface CustomerData {
  id: string | number;
  name: string;
  slug: string;
  email: string;
  mobile: string;
  personType: string;
  companyName: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  websiteUrl: string;
  gender: string;
  birthDate: string;
  package: string;
  packagePrice: number;
  purchaseDate: string;
  activationDate: string;
  paymentStatus: string;
  systemStatus: string;
  link: string;
  createdAt?: string;
  updatedAt?: string;
  creditParameterValues: CustomerCreditValue[];
}

interface TicketData {
  id: number;
  title: string;
  status: string;
  priority: string;
  channel: string;
  opened_at: string;
  short_date: string;
  snippet: string;
}

interface PaymentData {
  id: number;
  amount: number;
  date: string;
  status: string;
  description: string;
  reference: string;
}

const fmtDate = (iso?: string) => {
  if (!iso) return "—";
  const d = iso.split("T")[0] || iso;
  const j = gregorianToJalali(d);
  if (!j)
    return new Date(iso).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  const [y, m, day] = j.split("-").map(Number);
  const months = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];
  return `${day} ${months[m - 1]} ${y}`;
};

export default function CustomerDetailPage() {
  const router = useRouter();
  const params = useParams();
  const customerId = params?.id as string;

  const [customer, setCustomer] = useState<CustomerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // 🔥 Payments & Tickets state
  const [tickets, setTickets] = useState<TicketData[]>([]);
  const [payments, setPayments] = useState<PaymentData[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [loadingPayments, setLoadingPayments] = useState(false);

  // کارت‌های بانکی (بکند یوزر واقعی)
  const [bankCards, setBankCards] = useState<BankCardData[]>([]);
  const [loadingCards, setLoadingCards] = useState(false);
  const [cardActionId, setCardActionId] = useState<string | null>(null);

  const handleCardStatus = async (
    cardId: string,
    status: "verified" | "rejected",
  ) => {
    setCardActionId(cardId);
    try {
      const res = await fetch(`/api/admin-bank-cards/${cardId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (res.ok) {
        setBankCards((prev) =>
          prev.map((c) => (c.id === cardId ? { ...c, status: data.status } : c)),
        );
      }
    } finally {
      setCardActionId(null);
    }
  };

  const formatCardNumber = (v: string) =>
    (v || "").replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");

  const PAYMENT_LABELS: Record<string, string> = {
    paid: "پرداخت شده",
    pending: "در انتظار",
    failed: "ناموفق",
    expired: "منقضی شده",
  };

  const STATUS_LABELS: Record<string, string> = {
    active: "فعال",
    inactive: "غیرفعال",
    banned: "مسدود",
  };

  useEffect(() => {
    const loadCustomer = async () => {
      try {
        setLoading(true);
        setLoadingCards(true);
        setError("");
        const res = await fetch(`/api/admin-customers/${customerId}`, {
          cache: "no-store",
        });
        const data = await res.json();

        if (!res.ok) {
          setError(data?.message || "مشتری یافت نشد");
          return;
        }

        setCustomer({
          id: data.id,
          name: `${data.firstName || ""} ${data.familyName || ""}`.trim(),
          slug: data.id,
          email: data.email || "",
          mobile: data.mobile || "",
          personType: data.personType === "legal" ? "حقوقی" : "حقیقی",
          companyName: data.companyName || data.businessName || "",
          province: "",
          city: "",
          address: "",
          postalCode: "",
          websiteUrl: "",
          gender: "",
          birthDate: "",
          package: data.plan?.name || "",
          packagePrice: data.planPrice || 0,
          purchaseDate: data.planStartDate || data.createdAt || "",
          activationDate: data.planStartDate || "",
          paymentStatus: PAYMENT_LABELS[data.paymentStatus] || "در انتظار",
          systemStatus: STATUS_LABELS[data.status] || "غیرفعال",
          link: `/customers/${data.id}`,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
          creditParameterValues: Array.isArray(data.creditParameterValues)
            ? data.creditParameterValues
            : [],
        });
        setBankCards(data?.bankCards || []);
      } catch (err: any) {
        setError(err.message || "خطا");
      } finally {
        setLoading(false);
        setLoadingCards(false);
      }
    };
    if (customerId) loadCustomer();
  }, [customerId]);

  // 🔥 Load tickets for this customer
  useEffect(() => {
    if (!customerId) return;
    const loadTickets = async () => {
      setLoadingTickets(true);
      try {
        const token = localStorage.getItem("auth_token");
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"}/support-tickets?customer_id=${customerId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          },
        );
        const data = await res.json();
        if (data.success) {
          setTickets(data.data || []);
        }
      } catch {
      } finally {
        setLoadingTickets(false);
      }
    };
    loadTickets();
  }, [customerId]);

  // 🔥 Load payments (از همون customer data استفاده میکنیم)
  useEffect(() => {
    if (!customer) return;
    setLoadingPayments(true);
    // Payments از purchase info مشتری میسازیم
    const paymentList: PaymentData[] = [];
    if (customer.purchaseDate) {
      paymentList.push({
        id: 1,
        amount: customer.packagePrice,
        date: customer.purchaseDate,
        status: customer.paymentStatus,
        description: `پرداخت پکیج ${customer.package}`,
        reference: `INV-${String(customer.id).padStart(4, "0")}`,
      });
    }
    setPayments(paymentList);
    setLoadingPayments(false);
  }, [customer]);

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      const result = await customersApi.delete(customerId);
      if (result.success) {
        setShowDeleteModal(false);
        router.push("/customers/list");
      } else {
        alert(result.error || "خطا");
        setIsDeleting(false);
      }
    } catch (err: any) {
      alert(err.message || "مشکلی پیش آمد");
      setIsDeleting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6]";
      case "pending":
        return "border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]";
      case "closed":
        return "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]";
      default:
        return "border-gray-400/30 bg-gray-400/10 text-gray-600";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "text-[#ef4444]";
      case "high":
        return "text-[#f59e0b]";
      case "medium":
        return "text-[#3b82f6]";
      case "low":
        return "text-[#10b981]";
      default:
        return "text-gray-500";
    }
  };

  if (loading)
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-[#3b82f6]" />
        </div>
      </main>
    );

  if (error || !customer)
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 flex-col items-center justify-center gap-4">
          <AlertCircle size={64} className="text-gray-400" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {error || "مشتری یافت نشد"}
          </h2>
          <Link
            href="/customers/list"
            className="rounded-xl bg-[#3b82f6] px-6 py-3 text-sm font-medium text-white hover:bg-[#2563eb]"
          >
            بازگشت به لیست
          </Link>
        </div>
      </main>
    );

  const isLegal = customer.personType === "حقوقی";

  return (
    <>
      <main className="min-h-screen p-4 sm:p-6">
        <div className="mx-auto max-w-[1400px]">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link
                href="/customers/list"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                جزئیات مشتری
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/customers/${customer.id}/edit`}
                className="flex items-center gap-2 rounded-xl border border-[#3b82f6] bg-[#3b82f6]/10 px-4 py-2.5 text-sm font-medium text-[#3b82f6] transition-all hover:bg-[#3b82f6] hover:text-white"
              >
                <Edit size={16} /> ویرایش
              </Link>
              <Button onClick={() => setShowDeleteModal(true)} variant="danger" hideIcon className="flex items-center gap-2 border px-4 py-2.5">
                <Trash2 size={16} /> حذف
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {/* Profile Card */}
              <div
                className={`rounded-xl border-2 bg-white p-6 dark:bg-[#161616] ${isLegal ? "border-[#8b5cf6]/30 dark:border-[#8b5cf6]/50" : "border-[#3b82f6]/30 dark:border-[#3b82f6]/50"}`}
              >
                <div className="flex items-start gap-4">
                  <img
                    src={DEFAULT_AVATAR}
                    alt={customer.name}
                    className="h-20 w-20 rounded-full object-cover ring-4 ring-gray-100 dark:ring-[#1e1e1e]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        {customer.name}
                      </h2>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${isLegal ? "border-[#8b5cf6]/30 bg-[#8b5cf6]/10 text-[#8b5cf6]" : "border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6]"}`}
                      >
                        {isLegal ? (
                          <Building size={13} />
                        ) : (
                          <UserCircle size={13} />
                        )}
                        {isLegal ? "حقوقی" : "حقیقی"}
                      </span>
                    </div>
                    {customer.companyName && (
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {customer.companyName}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      شناسه: #{customer.id}
                    </p>
                  </div>
                </div>
              </div>

              {/* ارزیابی اعتبار مشتری */}
              <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <Gauge size={18} className="text-[#3b82f6]" />
                    ارزیابی اعتبار مشتری
                  </h3>
                </div>

                <div className="p-4">
                  {customer.creditParameterValues.length ? (
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {customer.creditParameterValues.map((item) => (
                        <div
                          key={item.id || item.parameterId}
                          className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-[#2b2b2b] dark:bg-[#101010]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="truncate text-xs font-bold text-gray-700 dark:text-gray-200">
                                {item.parameterName}
                              </div>
                              <div className="mt-2 text-lg font-black text-gray-900 dark:text-white">
                                {Number(item.value || 0).toLocaleString("fa-IR", {
                                  maximumFractionDigits: 3,
                                })}
                                {item.unit ? (
                                  <span className="mr-1 text-xs font-medium text-gray-500">
                                    {item.unit}
                                  </span>
                                ) : null}
                              </div>
                            </div>

                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#3b82f6]/30 bg-[#3b82f6]/10 text-base font-black text-[#3b82f6]">
                              {item.grade}
                            </span>
                          </div>

                          {item.parameterActive === false ? (
                            <div className="mt-3 text-[10px] text-gray-500">
                              پارامتر غیرفعال است؛ مقدار تاریخی حفظ شده.
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-sm text-gray-500">
                      هنوز پارامتر اعتباری برای این مشتری ثبت نشده است.
                    </div>
                  )}
                </div>
              </div>

              {/* 🔥 Payments List - جایگزین وبسایت */}
              <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <CreditCard size={18} className="text-[#3b82f6]" />
                    لیست پرداخت‌ها
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  {loadingPayments ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-[#3b82f6]" />
                    </div>
                  ) : payments.length === 0 ? (
                    <div className="py-8 text-center text-sm text-gray-500">
                      پرداختی یافت نشد
                    </div>
                  ) : (
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b border-gray-100 bg-gray-50 text-xs dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/20">
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            #
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            تاریخ
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            شرح
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            پیگیری
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            مبلغ
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            وضعیت
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-xs">
                        {payments.map((p, i) => (
                          <tr
                            key={p.id}
                            className="border-b border-gray-50 dark:border-[#1e1e1e]/30"
                          >
                            <td className="px-4 py-2.5 text-gray-500">
                              {i + 1}
                            </td>
                            <td className="px-4 py-2.5 text-gray-900 dark:text-white">
                              {fmtDate(p.date)}
                            </td>
                            <td className="px-4 py-2.5 text-gray-700 dark:text-gray-300">
                              {p.description}
                            </td>
                            <td className="px-4 py-2.5 text-gray-500" dir="ltr">
                              {p.reference}
                            </td>
                            <td className="px-4 py-2.5 font-bold text-gray-900 dark:text-white">
                              {formatToman(p.amount)}
                            </td>
                            <td className="px-4 py-2.5">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${p.status === "پرداخت شده"
                                    ? "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]"
                                    : p.status === "در انتظار"
                                      ? "border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]"
                                      : "border-[#ef4444]/30 bg-[#ef4444]/10 text-[#ef4444]"
                                  }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${p.status === "پرداخت شده"
                                      ? "bg-[#10b981]"
                                      : p.status === "در انتظار"
                                        ? "bg-[#f59e0b]"
                                        : "bg-[#ef4444]"
                                    }`}
                                />
                                {p.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* کارت‌های بانکی و احراز */}
              <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <CreditCard size={18} className="text-[#3b82f6]" />
                    کارت‌های بانکی
                  </h3>
                </div>
                <div className="p-4">
                  {loadingCards ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-[#3b82f6]" />
                    </div>
                  ) : bankCards.length === 0 ? (
                    <div className="py-8 text-center text-sm text-gray-500">
                      کارت بانکی ثبت نشده است
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {bankCards.map((card) => (
                        <div
                          key={card.id}
                          className="rounded-xl border border-gray-200 p-4 dark:border-[#1e1e1e]/50"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-gray-900 dark:text-white">
                                  بانک {card.bank}
                                </span>
                                {card.status === "verified" && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#10b981]/10 px-2 py-0.5 text-[10px] font-bold text-[#10b981]">
                                    <ShieldCheck size={10} /> تأیید شده
                                  </span>
                                )}
                                {card.status === "rejected" && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ef4444]/10 px-2 py-0.5 text-[10px] font-bold text-[#ef4444]">
                                    <ShieldX size={10} /> رد شده
                                  </span>
                                )}
                                {card.status === "pending" && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#f59e0b]/10 px-2 py-0.5 text-[10px] font-bold text-[#f59e0b]">
                                    <Clock size={10} /> در انتظار بررسی
                                  </span>
                                )}
                              </div>
                              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400" dir="ltr">
                                {formatCardNumber(card.cardNumber)}
                              </div>
                              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                کد ملی: <span dir="ltr">{card.nationalId}</span>
                                {" — "}موبایل: <span dir="ltr">{card.mobile}</span>
                              </div>
                            </div>

                            {card.status === "pending" && (
                              <div className="flex items-center gap-2">
                                <Button onClick={() => handleCardStatus(card.id, "verified")} disabled={cardActionId === card.id} variant="success" size="sm" hideIcon className="flex items-center gap-1.5 border px-3 py-2">
                                  {cardActionId === card.id ? (
                                    <Loader2 size={13} className="animate-spin" />
                                  ) : (
                                    <ShieldCheck size={13} />
                                  )}
                                  تأیید احراز
                                </Button>
                                <Button onClick={() => handleCardStatus(card.id, "rejected")} disabled={cardActionId === card.id} variant="danger" size="sm" hideIcon className="flex items-center gap-1.5 border px-3 py-2">
                                  <ShieldX size={13} />
                                  رد احراز
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 🔥 Tickets List */}
              <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <Ticket size={18} className="text-[#3b82f6]" />
                    تیکت‌های پشتیبانی
                  </h3>
                  <Link
                    href={`/support/tickets?customer_id=${customer.id}`}
                    className="flex items-center gap-1 text-xs text-[#3b82f6] hover:underline"
                  >
                    مشاهده همه <ArrowUpRight size={12} />
                  </Link>
                </div>
                <div className="overflow-x-auto">
                  {loadingTickets ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-[#3b82f6]" />
                    </div>
                  ) : tickets.length === 0 ? (
                    <div className="py-8 text-center text-sm text-gray-500">
                      تیکتی یافت نشد
                    </div>
                  ) : (
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b border-gray-100 bg-gray-50 text-xs dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/20">
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            #
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            عنوان
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            اولویت
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            تاریخ
                          </th>
                          <th className="px-4 py-2.5 text-right font-medium text-gray-600 dark:text-gray-400">
                            وضعیت
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-xs">
                        {tickets.slice(0, 5).map((t) => (
                          <tr
                            key={t.id}
                            className="border-b border-gray-50 dark:border-[#1e1e1e]/30"
                          >
                            <td className="px-4 py-2.5 text-gray-500">
                              {t.id}
                            </td>
                            <td className="px-4 py-2.5">
                              <Link
                                href={`/support/tickets?id=${t.id}`}
                                className="font-medium text-gray-900 hover:text-[#3b82f6] dark:text-white"
                              >
                                {t.title}
                              </Link>
                            </td>
                            <td className="px-4 py-2.5">
                              <span
                                className={`text-[11px] font-bold ${getPriorityColor(t.priority)}`}
                              >
                                {t.priority === "urgent"
                                  ? "فوری"
                                  : t.priority === "high"
                                    ? "بالا"
                                    : t.priority === "medium"
                                      ? "متوسط"
                                      : t.priority === "low"
                                        ? "کم"
                                        : t.priority}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-gray-500">
                              {fmtDate(t.opened_at)}
                            </td>
                            <td className="px-4 py-2.5">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${getStatusColor(t.status)}`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${t.status === "open"
                                      ? "bg-[#3b82f6]"
                                      : t.status === "pending"
                                        ? "bg-[#f59e0b]"
                                        : "bg-[#10b981]"
                                    }`}
                                />
                                {t.status === "open"
                                  ? "باز"
                                  : t.status === "pending"
                                    ? "در انتظار"
                                    : t.status === "closed"
                                      ? "بسته"
                                      : t.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* Address & Location */}
              <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <MapPin size={18} className="text-[#3b82f6]" /> آدرس و
                    موقعیت
                  </h3>
                </div>
                <div className="p-6 grid grid-cols-2 gap-4">
                  {customer.province && (
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        استان
                      </p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        {customer.province}
                      </p>
                    </div>
                  )}
                  {customer.city && (
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        شهر
                      </p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        {customer.city}
                      </p>
                    </div>
                  )}
                  {customer.address && (
                    <div className="col-span-2">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        نشانی
                      </p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        {customer.address}
                      </p>
                    </div>
                  )}
                  {customer.postalCode && (
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        کد پستی
                      </p>
                      <p
                        className="text-sm font-bold text-gray-900 dark:text-white"
                        dir="ltr"
                      >
                        {customer.postalCode}
                      </p>
                    </div>
                  )}
                  {customer.websiteUrl && (
                    <div className="col-span-2">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        وب‌سایت
                      </p>
                      <a
                        href={`https://${customer.websiteUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-bold text-[#3b82f6] hover:underline"
                        dir="ltr"
                      >
                        {customer.websiteUrl}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <Package size={18} className="text-[#3b82f6]" /> پکیج
                  </h3>
                </div>
                <div className="p-6">
                  <div
                    className={`flex items-center justify-between rounded-xl border p-4 ${customer.package.includes("حرفه")
                        ? "border-[#8b5cf6]/30 bg-[#8b5cf6]/5"
                        : customer.package.includes("استاندارد")
                          ? "border-[#3b82f6]/30 bg-[#3b82f6]/5"
                          : "border-[#10b981]/30 bg-[#10b981]/5"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Package
                        size={20}
                        className={
                          customer.package.includes("حرفه")
                            ? "text-[#8b5cf6]"
                            : customer.package.includes("استاندارد")
                              ? "text-[#3b82f6]"
                              : "text-[#10b981]"
                        }
                      />
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">
                          {customer.package}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                          {formatToman(customer.packagePrice)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <Calendar size={18} className="text-[#3b82f6]" /> تاریخ‌ها
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      تاریخ خرید:
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {fmtDate(customer.purchaseDate)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      تاریخ فعال‌سازی:
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {fmtDate(customer.activationDate)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <Server size={18} className="text-[#3b82f6]" /> وضعیت
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="mb-2 text-xs font-medium text-gray-600 dark:text-gray-400">
                      پرداخت:
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${customer.paymentStatus === "پرداخت شده"
                          ? "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]"
                          : customer.paymentStatus === "در انتظار"
                            ? "border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]"
                            : customer.paymentStatus === "استرداد"
                              ? "border-[#8b5cf6]/30 bg-[#8b5cf6]/10 text-[#8b5cf6]"
                              : "border-[#ef4444]/30 bg-[#ef4444]/10 text-[#ef4444]"
                        }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${customer.paymentStatus === "پرداخت شده"
                            ? "bg-[#10b981]"
                            : customer.paymentStatus === "در انتظار"
                              ? "bg-[#f59e0b]"
                              : customer.paymentStatus === "استرداد"
                                ? "bg-[#8b5cf6]"
                                : "bg-[#ef4444]"
                          }`}
                      />
                      {customer.paymentStatus}
                    </span>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-medium text-gray-600 dark:text-gray-400">
                      سامانه:
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${customer.systemStatus === "فعال"
                          ? "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]"
                          : customer.systemStatus === "در حال نصب"
                            ? "border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6]"
                            : "border-gray-400/30 bg-gray-400/10 text-gray-600"
                        }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${customer.systemStatus === "فعال"
                            ? "bg-[#10b981]"
                            : customer.systemStatus === "در حال نصب"
                              ? "bg-[#3b82f6] animate-pulse"
                              : "bg-gray-400"
                          }`}
                      />
                      {customer.systemStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => !isDeleting && setShowDeleteModal(false)}
        title="تایید حذف"
        type="warning"
        cancelText="انصراف"
        confirmText={isDeleting ? "در حال حذف..." : "حذف"}
        onConfirm={handleDelete}
        disabled={isDeleting}
      >
        <p className="text-sm text-gray-700 dark:text-gray-300">
          آیا از حذف <strong>{customer?.name}</strong> اطمینان دارید؟ این عمل
          قابل بازگشت نیست.
        </p>
      </Modal>
    </>
  );
}
