const baseUrl = String(import.meta.env.BASE_URL || "/").replace(/\/+$/, "/");

export const DEFAULT_PROFILE_AVATAR = `${baseUrl}vector/default-avatar.webp`;

const MISSING_PROFILE_VALUES = new Set([
  "",
  "notfound",
  "not-found",
  "not_found",
  "not found",
  "null",
  "undefined",
  "none",
  "n/a",
  "na",
  "-",
]);

const normalizeValue = (value?: string | null) => String(value ?? "").trim();

export const isMissingProfileAvatar = (value?: string | null) => {
  const avatar = normalizeValue(value);
  if (!avatar) return true;

  const normalized = avatar.toLowerCase();
  if (MISSING_PROFILE_VALUES.has(normalized)) return true;

  // These are legacy template placeholders that were previously injected when
  // the real account had no avatar. Treat them as missing so old sessions also
  // migrate to the project's canonical fallback.
  if (/^(?:\/?)(?:assets\/img\/avatar\/)?avatar-\d+\.(?:png|jpe?g|webp)$/i.test(avatar)) {
    return true;
  }
  if (/assets\/img\/avatar\/avatar-\d+\.(?:png|jpe?g|webp)(?:[?#].*)?$/i.test(avatar)) {
    return true;
  }

  return false;
};

export const resolveProfileAvatar = (value?: string | null) =>
  isMissingProfileAvatar(value) ? DEFAULT_PROFILE_AVATAR : normalizeValue(value);

export const applyProfileImageFallback = (image: HTMLImageElement) => {
  const currentSrc = image.getAttribute("src") || "";
  if (currentSrc.includes("/vector/default-avatar.webp")) return false;

  image.onerror = null;
  image.src = DEFAULT_PROFILE_AVATAR;
  return true;
};
