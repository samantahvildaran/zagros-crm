"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Upload, X } from "lucide-react";
import { toast } from "@/components/ui/Toast";

const MAX_SIZE = 3 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

type ProductImageUploadProps = {
  value: File | null;
  existingUrl?: string | null;
  disabled?: boolean;
  onChange: (file: File | null) => void;
  onRemoveExisting?: () => void;
};

export default function ProductImageUpload({
  value,
  existingUrl,
  disabled = false,
  onChange,
  onRemoveExisting,
}: ProductImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!value) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(value);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [value]);

  const setFile = (file?: File | null) => {
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error(
        "فرمت تصویر نامعتبر است",
        "فقط تصاویر JPG، PNG و WebP قابل آپلود هستند.",
      );
      return;
    }

    if (file.size > MAX_SIZE) {
      toast.error(
        "حجم تصویر زیاد است",
        "حداکثر حجم تصویر محصول ۳ مگابایت است.",
      );
      return;
    }

    onChange(file);
  };

  const displayedUrl = previewUrl || existingUrl || null;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
          تصویر محصول
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          JPG، PNG یا WebP · حداکثر ۳ مگابایت
        </span>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        disabled={disabled}
        onChange={(event) => {
          setFile(event.target.files?.[0]);
          event.currentTarget.value = "";
        }}
      />

      {displayedUrl ? (
        <div className="flex min-h-24 items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-900/60 dark:bg-blue-950/20">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={displayedUrl}
              alt="پیش‌نمایش تصویر محصول"
              className="h-16 w-16 shrink-0 rounded-xl border border-blue-200 bg-white object-contain"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-blue-950 dark:text-blue-100">
                {value ? value.name : "تصویر فعلی محصول"}
              </p>
              <p className="mt-1 text-xs text-blue-700 dark:text-blue-300">
                {value
                  ? `${Math.ceil(value.size / 1024)} کیلوبایت`
                  : "برای جایگزینی، تصویر جدید انتخاب کنید."}
              </p>
              <button
                type="button"
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
                className="mt-2 text-xs font-semibold text-blue-700 hover:text-blue-900 disabled:opacity-50 dark:text-blue-300 dark:hover:text-blue-200"
              >
                انتخاب تصویر دیگر
              </button>
            </div>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              if (value) {
                onChange(null);
              } else {
                onRemoveExisting?.();
              }
            }}
            className="rounded-lg p-2 text-gray-500 hover:bg-white hover:text-red-600 disabled:opacity-50 dark:hover:bg-[#222]"
            aria-label="حذف تصویر محصول"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            setFile(event.dataTransfer.files[0]);
          }}
          className={`flex min-h-24 w-full flex-col items-center justify-center rounded-xl border border-dashed px-4 py-4 text-center transition disabled:cursor-not-allowed disabled:opacity-50 ${
            dragging
              ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
              : "border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/60 dark:border-[#3a3a3a] dark:bg-[#111] dark:hover:bg-blue-950/20"
          }`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm dark:bg-[#222]">
            {dragging ? <ImagePlus size={18} /> : <Upload size={18} />}
          </span>
          <span className="mt-2 text-sm font-medium text-gray-700 dark:text-gray-200">
            فایل را رها کنید یا برای انتخاب کلیک کنید
          </span>
          <span className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            تصویر محصول به‌صورت فایل روی سرور ذخیره می‌شود.
          </span>
        </button>
      )}
    </div>
  );
}
