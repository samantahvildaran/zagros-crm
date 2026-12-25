/** Displays only fields needing human validation; does not modify the existing form layout. */
export default function AiPrefillNotice({ fields }: { fields?: string[] }) {
  if (!fields?.length) return null;
  return (
    <div role="status" className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-sunken)] px-3 py-2 text-[11.5px] leading-7 text-[var(--text-secondary)]">
      <strong className="block text-[var(--text-primary)]">فرم با اطلاعات واقعی تکمیل شد؛ پیش از ذخیره این موارد را بررسی کنید:</strong>
      <span>{fields.join('، ')}</span>
    </div>
  );
}
