export const env = {
  LOCALES: ["en", "ja"] as const,
  DEFAULT_LOCALE: "en" as const,
  // next-international `urlMappingStrategy`.
  // "redirect": every URL has a language prefix (`/en/blog`).
  // "rewrite": no URL has one. The language comes from a cookie.
  // "rewriteDefault": the default language has none (`/blog`).
  URL_MAPPING_STRATEGY: "redirect" as const,
  // Next.js `trailingSlash`. Use it in `next.config.ts`: `trailingSlash: env.TRAILING_SLASH`.
  TRAILING_SLASH: false,
};
