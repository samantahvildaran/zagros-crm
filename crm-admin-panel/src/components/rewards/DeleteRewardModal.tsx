// components/rewards/DeleteRewardModal.tsx
"use client";

import Button from "@/components/ui/Button";
import { X, Trash2 } from "lucide-react";
import { Reward } from "@/data/rewards";

interface DeleteRewardModalProps {
  reward: Reward;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteRewardModal({
  reward,
  onClose,
  onConfirm,
}: DeleteRewardModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl animate-in zoom-in-95 duration-200 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 px-6 py-4" dir="rtl">
          <Button onClick={onClose} variant="primary" size="icon" hideIcon className="p-1">
            <X size={20} />
          </Button>
          <h2 className="text-lg font-bold text-white">حذف پاداش</h2>
        </div>

        <div className="p-6" dir="rtl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
              <Trash2 size={24} className="text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                آیا از حذف این پاداش اطمینان دارید؟
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {reward.title}
              </p>
            </div>
          </div>

          <div className="mb-6 rounded-xl border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900/50 dark:bg-yellow-900/20">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              این عملیات قابل بازگشت نیست و تمام اطلاعات مربوط به این پاداش حذف
              خواهد شد.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button onClick={onConfirm} variant="danger" size="lg" hideIcon className="px-6 py-3">
              حذف پاداش
            </Button>
            <Button onClick={onClose} variant="primary" size="lg" hideIcon className="border px-6 py-3 dark:border-[#1e1e1e]/50 dark:text-gray-300 dark:hover:bg-[#1e1e1e]">
              انصراف
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
