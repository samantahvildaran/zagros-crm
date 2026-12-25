import SmsSettingsForm from "@/components/settings/SmsSettingsForm";

export default function AdminSmsSettingsPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            سامانه پیام کوتاه
          </h1>

          <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
            سرویس‌دهنده پیامک، اطلاعات اتصال و پیامک‌های خودکار CRM را از یک
            نقطه مدیریت کنید.
          </p>
        </div>

        <SmsSettingsForm />
      </div>
    </main>
  );
}
