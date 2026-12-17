/**
 * Placeholder content (Lorem ipsum copy, the template email, the coming-soon
 * prints page and the about page) shows in development and preview builds,
 * and is removed from Vercel production builds. The flag is fixed at build
 * time in next.config.ts from VERCEL_ENV, so server and client agree.
 */
export const SHOW_PLACEHOLDERS = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "1";
