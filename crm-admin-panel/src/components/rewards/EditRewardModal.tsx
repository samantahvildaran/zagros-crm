// components/rewards/EditRewardModal.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState } from "react";
import { X } from "lucide-react";
import { Reward } from "@/data/rewards";

interface EditRewardModalProps {
  reward: Reward;
  onClose: () => void;
  onSave: (id: number, updatedReward: Omit<Reward, "id" | "isActive">) => void;
}

export default function EditRewardModal({
  reward,
  onClose,
  onSave,
}: EditRewardModalProps) {
  const [form, setForm] = useState({
    title: reward.title,
    fromScore: reward.fromScore.toString(),
    toScore: reward.toScore.toString(),
    rewardType: reward.rewardType,
    rewardValue: reward.rewardValue.toString(),
  });

  const formatNumber = (value: string) => {
    const num = value.replace(/\D/g, "");
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleValueChange = (value: string) => {
    const num = value.replace(/,/g, "");
    setForm((prev) => ({ ...prev, rewardValue: num }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title.trim()) return alert("عنوان پاداش الزامی است.");
    if (!form.fromScore || !form.toScore) return alert("محدوده امتیاز الزامی است.");
    if (Number(form.fromScore) >= Number(form.toScore))
      return alert("امتیاز پایانی باید بیشتر از امتیاز شروع باشد.");
    if (!form.rewardValue) return alert("مقدار پاداش الزامی است.");
    if (form.rewardType === "percent" && Number(form.rewardValue) > 100)
      return alert("درصد نمی‌تواند بیشتر از 100 باشد.");

    onSave(reward.id, {
      title: form.title.trim(),
      fromScore: Number(form.fromScore),
      toScore: Number(form.toScore),
      rewardType: form.rewardType,
      rewardValue: Number(form.rewardValue),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl animate-in zoom-in-95 duration-200 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="flex items-center gap-2 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] px-6 py-4" dir="rtl">
          <Button onClick={onClose} variant="primary" size="icon" hideIcon className="p-1">
            <X size={20} />
          </Button>
          <h2 className="text-lg font-bold text-white">ویرایش پاداش</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6" dir="rtl">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              عنوان پاداش
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                از امتیاز
              </label>
              <input
                type="number"
                value={form.fromScore}
                onChange={(e) => setForm({ ...form, fromScore: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                تا امتیاز
              </label>
              <input
                type="number"
                value={form.toScore}
                onChange={(e) => setForm({ ...form, toScore: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
              />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              نوع پاداش
            </label>
            <div className="grid grid-cols-2 gap-3">
              <Button type="button" onClick={() => setForm({ ...form, rewardType: "percent" })} className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${ form.rewardType === "percent" ? "bg-[#3b82f6] text-white shadow-md shadow-[#3b82f6]/25" : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-300 dark:hover:bg-[#1e1e1e]" }`} variant="secondary" hideIcon>
                درصد
              </Button>
              <Button type="button" onClick={() => setForm({ ...form, rewardType: "amount" })} className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${ form.rewardType === "amount" ? "bg-[#3b82f6] text-white shadow-md shadow-[#3b82f6]/25" : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-300 dark:hover:bg-[#1e1e1e]" }`} variant="secondary" hideIcon>
                ریالی
              </Button>
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              {form.rewardType === "percent" ? "درصد پاداش" : "مبلغ پاداش"}
            </label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={
                  form.rewardType === "amount"
                    ? formatNumber(form.rewardValue)
                    : form.rewardValue
                }
                onChange={(e) =>
                  form.rewardType === "amount"
                    ? handleValueChange(e.target.value)
                    : setForm({ ...form, rewardValue: e.target.value.replace(/\D/g, "") })
                }
                className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
              />
              <span className="min-w-[60px] text-sm font-medium text-gray-700 dark:text-gray-300">
                {form.rewardType === "percent" ? "درصد" : "ریال"}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 pt-4">
            <Button type="submit" variant="primary" size="lg" hideIcon className="px-6 py-3">
              ثبت ویرایش
            </Button>
            <Button type="button" onClick={onClose} variant="primary" size="lg" hideIcon className="border px-6 py-3 dark:border-[#1e1e1e]/50 dark:text-gray-300 dark:hover:bg-[#1e1e1e]">
              انصراف
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
