// components/rewards/RewardForm.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState } from "react";
import { Reward } from "@/data/rewards";

type RewardType = "percent" | "amount";

interface RewardFormProps {
  onAddReward: (reward: Omit<Reward, "id">) => void;
}

export default function RewardForm({ onAddReward }: RewardFormProps) {
  const [title, setTitle] = useState("");
  const [fromScore, setFromScore] = useState("");
  const [toScore, setToScore] = useState("");
  const [rewardType, setRewardType] = useState<RewardType>("percent");
  const [rewardValue, setRewardValue] = useState("");
  const [hasMinPurchase, setHasMinPurchase] = useState(false);
  const [minPurchaseAmount, setMinPurchaseAmount] = useState("");
  const [error, setError] = useState("");

  const formatNumber = (value: string) => {
    const num = value.replace(/\D/g, "");
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleValueChange =
    (setter: (value: string) => void) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const num = e.target.value.replace(/,/g, "");
      setter(num);
      setError("");
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("عنوان پاداش الزامی است.");
      return;
    }
    if (!fromScore || !toScore) {
      setError("محدوده امتیاز الزامی است.");
      return;
    }
    if (Number(fromScore) >= Number(toScore)) {
      setError("امتیاز پایانی باید بیشتر از امتیاز شروع باشد.");
      return;
    }
    if (!rewardValue) {
      setError("مقدار پاداش الزامی است.");
      return;
    }
    if (rewardType === "percent" && Number(rewardValue) > 100) {
      setError("درصد نمی‌تواند بیشتر از 100 باشد.");
      return;
    }
    if (hasMinPurchase && !minPurchaseAmount) {
      setError("حداقل مبلغ خرید باید وارد شود.");
      return;
    }

    const newReward: Omit<Reward, "id"> = {
      title: title.trim(),
      fromScore: Number(fromScore),
      toScore: Number(toScore),
      rewardType,
      rewardValue: Number(rewardValue),
      minPurchaseAmount: hasMinPurchase
        ? Number(minPurchaseAmount)
        : undefined,
      isActive: true,
    };

    onAddReward(newReward);
    setTitle("");
    setFromScore("");
    setToScore("");
    setRewardValue("");
    setHasMinPurchase(false);
    setMinPurchaseAmount("");
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="bg-gradient-to-r from-[#3b82f6] to-[#2563eb] px-6 py-4">
        <h2 className="text-lg font-bold text-white">ثبت امتیاز و پاداش</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 p-6" dir="rtl">
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
            عنوان پاداش
          </label>
          <input
            type="text"
            placeholder="مثال: پاداش ویژه"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              از امتیاز
            </label>
            <input
              type="number"
              inputMode="numeric"
              placeholder="0"
              value={fromScore}
              onChange={(e) => {
                setFromScore(e.target.value);
                setError("");
              }}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              تا امتیاز
            </label>
            <input
              type="number"
              inputMode="numeric"
              placeholder="100"
              value={toScore}
              onChange={(e) => {
                setToScore(e.target.value);
                setError("");
              }}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
            نوع پاداش
          </label>
          <div className="grid grid-cols-2 gap-3">
            <Button type="button" onClick={() => { setRewardType("percent"); setError(""); }} className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${ rewardType === "percent" ? "bg-[#3b82f6] text-white shadow-md shadow-[#3b82f6]/25" : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-300 dark:hover:bg-[#1e1e1e]" }`} variant="secondary" hideIcon>
              درصد
            </Button>
            <Button type="button" onClick={() => { setRewardType("amount"); setError(""); }} className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${ rewardType === "amount" ? "bg-[#3b82f6] text-white shadow-md shadow-[#3b82f6]/25" : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-300 dark:hover:bg-[#1e1e1e]" }`} variant="secondary" hideIcon>
              ریالی
            </Button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
            {rewardType === "percent" ? "درصد پاداش" : "مبلغ پاداش"}
          </label>
          <div className="flex items-center gap-3">
            <input
              type="text"
              inputMode="numeric"
              placeholder={rewardType === "percent" ? "10" : "50,000"}
              value={
                rewardType === "amount"
                  ? formatNumber(rewardValue)
                  : rewardValue
              }
              onChange={handleValueChange(setRewardValue)}
              className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
            />
            <span className="min-w-[60px] text-sm font-medium text-gray-700 dark:text-gray-300">
              {rewardType === "percent" ? "درصد" : "ریال"}
            </span>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
            حداقل مبلغ خرید
          </label>
          <div className="grid grid-cols-2 gap-3">
            <Button type="button" onClick={() => { setHasMinPurchase(false); setMinPurchaseAmount(""); setError(""); }} className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${ !hasMinPurchase ? "bg-[#3b82f6] text-white shadow-md shadow-[#3b82f6]/25" : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-300 dark:hover:bg-[#1e1e1e]" }`} variant="secondary" hideIcon>
              ندارد
            </Button>
            <Button type="button" onClick={() => { setHasMinPurchase(true); setError(""); }} className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${ hasMinPurchase ? "bg-[#3b82f6] text-white shadow-md shadow-[#3b82f6]/25" : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-300 dark:hover:bg-[#1e1e1e]" }`} variant="secondary" hideIcon>
              فعال
            </Button>
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              hasMinPurchase
                ? "max-h-24 opacity-100 translate-y-0 mt-3"
                : "max-h-0 opacity-0 -translate-y-2 mt-0"
            }`}
          >
            <label className="mb-2 block text-xs font-medium text-gray-600 dark:text-gray-400">
              مبلغ مورد نظر
            </label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                inputMode="numeric"
                placeholder="100,000"
                value={formatNumber(minPurchaseAmount)}
                onChange={handleValueChange(setMinPurchaseAmount)}
                className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
              />
              <span className="min-w-[60px] text-sm font-medium text-gray-700 dark:text-gray-300">
                ریال
              </span>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/60 dark:bg-red-900/20 dark:text-red-300">
            {error}
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" hideIcon className="w-full px-4 py-3">
          ثبت امتیاز
        </Button>
      </form>
    </div>
  );
}
