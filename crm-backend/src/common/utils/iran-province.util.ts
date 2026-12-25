// نگاشت کد استان ووکامرس (WC billing_state برای IR) به کلید camelCase
// مورد استفاده‌ی react-iran-map در فرانت (همان کلیدها در provinces.js پکیج).
const WC_STATE_TO_PROVINCE_KEY: Record<string, string> = {
  KHZ: 'khuzestan',
  THR: 'tehran',
  ILM: 'ilam',
  BHR: 'bushehr',
  ADL: 'ardabil',
  ESF: 'isfahan',
  YZD: 'yazd',
  KRH: 'kermanshah',
  KRN: 'kerman',
  HDN: 'hamadan',
  GZN: 'qazvin',
  ZJN: 'zanjan',
  LRS: 'lorestan',
  ABZ: 'alborz',
  EAZ: 'eastAzerbaijan',
  WAZ: 'westAzerbaijan',
  CHB: 'chaharmahalandBakhtiari',
  SKH: 'southKhorasan',
  RKH: 'razaviKhorasan',
  NKH: 'northKhorasan',
  SMN: 'semnan',
  FRS: 'fars',
  QHM: 'qom',
  KRD: 'kurdistan',
  KBD: 'kohgiluyehAndBoyerAhmad',
  GLS: 'golestan',
  GIL: 'gilan',
  MZN: 'mazandaran',
  MKZ: 'markazi',
  HRZ: 'hormozgan',
  SBN: 'sistanAndBaluchestan',
};

export function normalizeIranProvince(
  rawState: string | null | undefined,
): string | null {
  if (!rawState) return null;

  const trimmed = rawState.trim();
  if (!trimmed) return null;

  const upper = trimmed.toUpperCase();
  if (WC_STATE_TO_PROVINCE_KEY[upper]) {
    return WC_STATE_TO_PROVINCE_KEY[upper];
  }

  // اگر از قبل یکی از کلیدهای camelCase باشد (مثلاً همگام‌سازی مجدد)، همان را نگه می‌داریم
  if (Object.values(WC_STATE_TO_PROVINCE_KEY).includes(trimmed)) {
    return trimmed;
  }

  return null;
}
