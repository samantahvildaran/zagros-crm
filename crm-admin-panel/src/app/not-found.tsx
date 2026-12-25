import Link from "next/link";

// app/not-found.tsx
export default function NotFound() {
  return (
    <main className="flex h-dvh items-center justify-center bg-gray-50 p-4 text-center dark:bg-[#0a0a0a]">
      <div className="flex flex-col gap-4">
        <div className="mb-2 flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            صفحه پیدا نشد
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            لینک ممکن است جابه‌جا شده باشد.
          </p>
        </div>
        <Link
          href="/"
          className="relative overflow-hidden rounded-2xl border border-[#3b82f6]/30 bg-gradient-to-br from-[#3b82f6] to-[#2563eb] px-6 py-3 font-medium text-white shadow-lg shadow-blue-500/20 transition-all hover:scale-105 hover:border-[#3b82f6] hover:shadow-xl hover:shadow-blue-500/30"
        >
          <span className="relative z-10">بازگشت به داشبورد</span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </Link>
      </div>
    </main>
  );
}
