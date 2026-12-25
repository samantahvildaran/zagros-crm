/** رنگ‌های یادداشت، هم‌راستا با پالت انتخاب رنگ در برد وظایف. */
export const NOTE_COLORS = [
  { value: "#6366F1", label: "نیلی" },
  { value: "#EC4899", label: "صورتی" },
  { value: "#06B6D4", label: "فیروزه‌ای" },
  { value: "#F97316", label: "نارنجی" },
  { value: "#22C55E", label: "سبز" },
  { value: "#A855F7", label: "بنفش" },
] as const;

const LEGACY_NOTE_COLORS: Record<string, string> = {
  amber: "#F97316",
  emerald: "#22C55E",
  sky: "#06B6D4",
  rose: "#EC4899",
  violet: "#A855F7",
  slate: "#6366F1",
};

/** رنگ‌های قدیمی نام‌گذاری‌شده را هم برای نمایش درست یادداشت‌های قبلی پشتیبانی می‌کند. */
export function noteColor(id: string, savedColor?: string | null) {
  const normalized = savedColor?.toUpperCase();
  const selected = NOTE_COLORS.find((tone) => tone.value === normalized);
  if (selected) return selected;

  const legacy = savedColor ? LEGACY_NOTE_COLORS[savedColor.toLowerCase()] : undefined;
  if (legacy) return NOTE_COLORS.find((tone) => tone.value === legacy) ?? NOTE_COLORS[0];

  let hash = 0;
  for (const char of id) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) | 0;
  return NOTE_COLORS[(hash >>> 0) % NOTE_COLORS.length] ?? NOTE_COLORS[0];
}
