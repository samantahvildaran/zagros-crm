import AdminVoipSettingsForm from "@/components/settings/VoipSettingsForm";

export default function AdminVoipSettingsPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
    >
      <div className="mx-auto max-w-[1080px]">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            تنظیمات VOIP
          </h1>

          <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
            اتصال تلفنی سازمان و دسترسی تماس خروجی کاربران را مدیریت کنید.
          </p>
        </div>

        <AdminVoipSettingsForm />
      </div>
    </main>
  );
}
