/**
 * Kept for backwards compatibility — re-exports from the central config.
 * Prefer importing from @/config/site directly.
 */
export { SITE as default } from "@/config/site";
export const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL ?? "https://anugrahaawasthi.com";

