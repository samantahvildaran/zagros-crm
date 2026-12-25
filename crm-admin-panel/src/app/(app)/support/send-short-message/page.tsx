"use client";
import Button from "@/components/ui/Button";

import { FormEvent, useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MessageSquare,
  Phone,
  Search,
  Send,
  Loader2,
  Eye,
  Trash2,
  Clock,
  Calendar,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";
import { mockCustomers } from "@/data/mock-customers";

interface SmsMessage {
  id: string;
  customerName: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: "sent" | "pending" | "failed";
}

const mockMessages: SmsMessage[] = [
  {
    id: "1",
    customerName: "علی احمدی",
    phone: "09123456789",
    subject: "یادآوری تمدید",
    message: "سلام، پکیج شما تا 3 روز دیگر منقضی می‌شود. لطفاً تمدید کنید.",
    date: "1404/09/29",
    status: "sent",
  },
  {
    id: "2",
    customerName: "مریم رضایی",
    phone: "09987654321",
    subject: "پشتیبانی فنی",
    message: "درخواست شما بررسی شد و مشکل برطرف گردید.",
    date: "1404/09/28",
    status: "sent",
  },
];

export default function SendSmsPage() {
  const [form, setForm] = useState({
    message: "",
    recipient: "",
  });
  const [searchRecipient, setSearchRecipient] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [detailModal, setDetailModal] = useState<SmsMessage | null>(null);
  const [filteredCustomers] = useState(mockCustomers.slice(0, 20)); // محدود به 20 مشتری

  const filteredRecipients = filteredCustomers.filter((customer) =>
    `${customer.name} ${customer.mobile}`.includes(searchRecipient)
  );

  const recipientOptions: DropdownOption[] = filteredRecipients.map(
    (customer) => ({
      value: customer.mobile,
      label: `${customer.name} - ${customer.mobile}`,
      icon: Phone,
    })
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccessModal(true);
      setForm({ message: "", recipient: "" });
    } catch (error) {
      alert("خطا در ارسال پیام");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRecipientSelect = (phone: string) => {
    setForm((prev) => ({ ...prev, recipient: phone }));
    setSearchRecipient("");
  };

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1080px]">
        <div className="overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              <Link
                href="/support/send-short-message"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                ارسال پیام کوتاه
              </h1>
            </div>
          </div>

          {/* فرم ارسال */}
          <form onSubmit={handleSubmit} className="space-y-6 p-6" dir="rtl">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* گیرنده */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  گیرنده <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <CustomDropdown
                    options={recipientOptions}
                    value={form.recipient}
                    onChange={handleRecipientSelect}
                    placeholder="جستجو و انتخاب مشتری..."
                    searchable
                    searchValue={searchRecipient}
                    onSearchChange={setSearchRecipient}
                  />
                </div>
                {form.recipient && (
                  <p className="mt-1 text-xs text-green-600 dark:text-green-400">
                    انتخاب شده:{" "}
                    {
                      filteredCustomers.find((c) => c.mobile === form.recipient)
                        ?.name
                    }
                  </p>
                )}
              </div>

              {/* متن پیام */}
              <div className="lg:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  متن پیام <span className="text-red-500">*</span> (حداکثر 70
                  کاراکتر)
                </label>
                <div className="relative">
                  <MessageSquare className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <textarea
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    rows={4}
                    maxLength={70}
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600 resize-none"
                    placeholder="سلام، پکیج شما فعال شد. از امکانات لذت ببرید! 🎉"
                    required
                  />
                  <div className="absolute bottom-3 left-3 text-xs text-gray-500">
                    {form.message.length}/70
                  </div>
                </div>
              </div>
            </div>

            {/* دکمه ارسال */}
            <div className="flex justify-end">
              <Button type="submit" disabled={ isSubmitting || !form.recipient || !form.message.trim() } variant="success" size="lg" hideIcon className="flex items-center gap-2 px-8 py-3">
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    در حال ارسال...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    ارسال پیام
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* لیست پیام‌های ارسالی */}
          <div className="border-t border-gray-200 px-6 py-6 dark:border-[#1e1e1e]/50">
            <h2 className="mb-6 text-lg font-bold text-gray-900 dark:text-white">
              پیام‌های ارسالی اخیر
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 text-sm dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      نام مشتری
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      شماره همراه
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      موضوع
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      تاریخ ارسال
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {mockMessages.map((msg) => (
                    <tr
                      key={msg.id}
                      className="border-b border-gray-100 hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                    >
                      <td className="px-4 py-4 font-medium text-gray-900 dark:text-white">
                        {msg.customerName}
                      </td>
                      <td className="px-4 py-4 text-gray-600 dark:text-gray-400">
                        {msg.phone}
                      </td>
                      <td className="px-4 py-4">
                        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                          {msg.subject}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-gray-600 dark:text-gray-400">
                        {msg.date}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <Button onClick={() => setDetailModal(msg)} variant="primary" size="icon" hideIcon className="flex h-9 w-9 items-center justify-center border dark:border-[#1e1e1e]/50 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:bg-[#1e1e1e] dark:hover:text-gray-200">
                            <Eye size={16} />
                          </Button>
                          <Button variant="danger" size="icon" hideIcon className="flex h-9 w-9 items-center justify-center border dark:border-red-500/50 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900">
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Modal موفقیت */}
      <Modal
        isOpen={successModal}
        onClose={() => setSuccessModal(false)}
        title="پیام با موفقیت ارسال شد!"
        type="success"
        showButtons={false}
      >
        <p className="text-sm text-gray-700 dark:text-gray-300">
          پیام کوتاه به شماره {form.recipient} ارسال گردید.
        </p>
      </Modal>

      {/* Modal جزئیات */}
      {detailModal && (
        <Modal
          isOpen={true}
          onClose={() => setDetailModal(null)}
          title={`جزئیات پیام - ${detailModal.customerName}`}
          type="info"
          size="lg"
        >
          <div className="space-y-4 text-sm">
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                نام مشتری:
              </span>
              <span className="ml-2 text-gray-900 dark:text-white">
                {detailModal.customerName}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                شماره:
              </span>
              <span className="ml-2 text-gray-900 dark:text-white">
                {detailModal.phone}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                موضوع:
              </span>
              <span className="ml-2 text-gray-900 dark:text-white">
                {detailModal.subject}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                تاریخ:
              </span>
              <span className="ml-2 text-gray-900 dark:text-white">
                {detailModal.date}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                متن کامل:
              </span>
              <div className="mt-2 rounded-lg bg-gray-50 p-4 text-gray-900 dark:bg-[#1e1e1e]/50 dark:text-white">
                {detailModal.message}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </main>
  );
}
