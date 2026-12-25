const safeText = (value: unknown) =>
  typeof value === 'string' || typeof value === 'number' ? String(value) : '';

export function normalizeIranPhone(value: unknown) {
  const latin = safeText(value)
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/\D/g, '');
  if (latin.startsWith('0098')) return latin.slice(2);
  if (latin.startsWith('98')) return latin;
  if (latin.startsWith('0')) return `98${latin.slice(1)}`;
  return latin.startsWith('9') ? `98${latin}` : latin;
}

export function duplicateMatchReason(
  candidate: {
    phone?: unknown;
    email?: unknown;
    firstName?: unknown;
    lastName?: unknown;
  },
  existing: {
    phone?: unknown;
    email?: unknown;
    firstName?: unknown;
    lastName?: unknown;
  },
) {
  const email = safeText(candidate.email).trim().toLowerCase();
  if (email && email === safeText(existing.email).trim().toLowerCase())
    return 'email';
  const phone = normalizeIranPhone(candidate.phone);
  if (phone && phone === normalizeIranPhone(existing.phone)) return 'phone';
  const name = (value: unknown) => safeText(value).trim().toLowerCase();
  return name(candidate.firstName) &&
    name(candidate.lastName) &&
    name(candidate.firstName) === name(existing.firstName) &&
    name(candidate.lastName) === name(existing.lastName)
    ? 'name'
    : null;
}
