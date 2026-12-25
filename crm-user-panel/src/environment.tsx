// Vite exposes `base` as BASE_URL: "/" in local dev and "/react/" in a production build
// (see vite.config.ts), so the router basename and asset paths never drift from it.
export const base_path = import.meta.env.BASE_URL;
export const image_path = import.meta.env.BASE_URL;
