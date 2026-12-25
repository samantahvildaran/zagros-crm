// components/rewards/RewardList.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState } from "react";
import {
  Edit2,
  Eye,
  EyeOff,
  Trash2,
  Percent,
  DollarSign,
} from "lucide-react";
import { Reward } from "@/data/rewards";
import EditRewardModal from "./EditRewardModal";
import DeleteRewardModal from "./DeleteRewardModal";

const toFa = (n: number) => n.toLocaleString("fa-IR");

interface RewardListProps {
  rewards: Reward[];
  onToggleActive: (id: number) => void;
  onEdit: (id: number, updatedReward: Omit<Reward, "id" | "isActive">) => void;
  onDelete: (id: number) => void;
}

export default function RewardList({
  rewards,
  onToggleActive,
  onEdit,
  onDelete,
}: RewardListProps) {
  const [editingReward, setEditingReward] = useState<Reward | null>(null);
  const [deletingReward, setDeletingReward] = useState<Reward | null>(null);

  const confirmDelete = () => {
    if (deletingReward) {
      onDelete(deletingReward.id);
      setDeletingReward(null);
    }
  };

  const handleSaveEdit = (
    id: number,
    updatedReward: Omit<Reward, "id" | "isActive">
  ) => {
    onEdit(id, updatedReward);
    setEditingReward(null);
  };

  return (
    <>
      <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            لیست پاداش‌ها
          </h2>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="min-w-full w-full table-auto">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">
                  عنوان پاداش
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                  وضعیت
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                  بازه امتیاز
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                  تخفیف
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-[#1e1e1e]/50">
              {rewards.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                  >
                    هیچ پاداشی ثبت نشده است
                  </td>
                </tr>
              ) : (
                rewards.map((reward) => (
                  <tr
                    key={reward.id}
                    className="transition-colors hover:bg-gray-50 dark:hover:bg-[#1e1e1e]/30"
                  >
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-white shadow-lg">
                            {reward.rewardType === "percent" ? (
                              <Percent size={24} strokeWidth={2.5} />
                            ) : (
                              <DollarSign size={24} strokeWidth={2.5} />
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="text-base font-bold text-gray-900 dark:text-white">
                            {reward.title}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            ID {toFa(reward.id)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <Button onClick={() => onToggleActive(reward.id)} className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium shadow-md transition-all ${ reward.isActive ? "bg-[#10b981] text-white hover:bg-[#059669]" : "bg-red-500 text-white hover:bg-red-600" }`} variant="secondary" hideIcon>
                        {reward.isActive ? (
                          <>
                            <Eye size={14} /> فعال
                          </>
                        ) : (
                          <>
                            <EyeOff size={14} /> غیرفعال
                          </>
                        )}
                      </Button>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <div className="text-base font-semibold text-gray-900 dark:text-white">
                        {toFa(reward.fromScore)} - {toFa(reward.toScore)}
                      </div>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <div className="text-base font-bold text-gray-900 dark:text-white">
                        {reward.rewardType === "percent"
                          ? `${toFa(reward.rewardValue)}%`
                          : `${toFa(reward.rewardValue)} ریال`}
                      </div>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Button onClick={() => setEditingReward(reward)} title="ویرایش" variant="primary" hideIcon className="p-2">
                          <Edit2 size={18} />
                        </Button>
                        <Button onClick={() => setDeletingReward(reward)} title="حذف" variant="danger" hideIcon className="p-2">
                          <Trash2 size={18} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {editingReward && (
        <EditRewardModal
          reward={editingReward}
          onClose={() => setEditingReward(null)}
          onSave={handleSaveEdit}
        />
      )}

      {deletingReward && (
        <DeleteRewardModal
          reward={deletingReward}
          onClose={() => setDeletingReward(null)}
          onConfirm={confirmDelete}
        />
      )}
    </>
  );
}
