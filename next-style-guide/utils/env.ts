export const env = {
  BASE_URL: "http://localhost:3000/",
  LOCALES: ["en", "ja"] as const,
  DEFAULT_LOCALE: "en" as const,
  // next-international `urlMappingStrategy`.
  // "redirect": every URL has a language prefix (`/en/blog`).
  // "rewrite": no URL has one. The language comes from a cookie.
  // "rewriteDefault": the default language has none (`/blog`).
  URL_MAPPING_STRATEGY: "redirect" as const,
  // Next.js `trailingSlash`.
  TRAILING_SLASH: false,
  NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN:
    process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
};
