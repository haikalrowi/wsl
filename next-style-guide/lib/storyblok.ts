// import { Page } from "@/components/storyblok/page";
// import { env } from "@/utils/env";
// import {
//   BlockType,
//   ComponentType,
//   GetStories,
//   GetStory,
//   StoryblokMultilink,
//   StoryblokRichtext,
// } from "@/utils/storyblok";
// import {
//   apiPlugin,
//   setComponents,
//   StoryblokClient,
//   storyblokInit,
// } from "@storyblok/react";
// import Link from "next/link";
// import { cache } from "react";

// export const CONFIG_SLUG = "config";
// export const HOME_SLUG = "home";

// const API_OPTIONS = {
//   accessToken: env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
//   region: "eu",
// };

// const COMPONENTS = {
//   page: Page,
// } satisfies {
//   [P in ComponentType]?: React.ComponentType<{ blok?: BlockType<P> }>;
// };

// export function getStoryblokApi() {
//   storyblokInit({
//     use: [apiPlugin],
//     apiOptions: API_OPTIONS,
//     components: COMPONENTS,
//   });
//   // `storyblokInit()` returns early after its first call, so set the map again after a reload.
//   setComponents(COMPONENTS);

//   const { storyblokApi } = apiPlugin({
//     apiOptions: API_OPTIONS,
//   }) as {
//     storyblokApi: StoryblokClient;
//   };

//   return storyblokApi;
// }

// export const cachedGetStory = cache(
//   async <T extends ComponentType = ComponentType>(
//     slug: string,
//     locale: string,
//   ) => {
//     const storyblokApi = getStoryblokApi();

//     // Without a flush, the cache version in memory gives old content until a restart.
//     await storyblokApi.flushCache();

//     return storyblokApi.getStory(slug, {
//       version: "published",
//       language: locale,
//       resolve_relations: ["page.items"],
//     }) as Promise<GetStory<T>>;
//   },
// );

// export async function getStories<T extends ComponentType = ComponentType>(
//   componentType: T,
//   locale: string,
//   filterQuery?: unknown,
//   page?: number,
//   perPage?: number,
//   sortBy?: string,
// ) {
//   const storyblokApi = getStoryblokApi();

//   // Same reason as in `cachedGetStory`.
//   await storyblokApi.flushCache();

//   return storyblokApi.getStories({
//     version: "published",
//     content_type: componentType,
//     language: locale,
//     filter_query: filterQuery,
//     page: page,
//     per_page: perPage,
//     sort_by: sortBy,
//   }) as Promise<GetStories<T>>;
// }

// // Published page slugs, shared by the sitemap and `generateStaticParams`.
// export async function getSlugs() {
//   const storyblokApi = getStoryblokApi();

//   // Same reason as in `cachedGetStory`.
//   await storyblokApi.flushCache();

//   const links = await storyblokApi.get("cdn/links", {
//     version: "published",
//     // Storyblok returns 25 links by default. 1000 is the maximum.
//     per_page: 1000,
//   });

//   return Object.values(links.data.links || {})
//     .filter((link) => link.published && !link.is_folder)
//     .map((link) => link.slug || "")
//     .filter((slug) => !!slug && slug !== CONFIG_SLUG);
// }

// export function getLinkProps(
//   multilink?: StoryblokMultilink,
// ): React.ComponentProps<typeof Link> {
//   if (multilink?.linktype === "email" && multilink?.email) {
//     return { href: `mailto:${multilink?.email}` };
//   }

//   const link = multilink?.url || multilink?.cached_url || "#";
//   if (link === "#") {
//     return { href: link };
//   } else if (multilink?.linktype === "story") {
//     return { href: getLocalizedSlug(getSlugLocale(link), link) };
//   } else if (multilink?.linktype === "url") {
//     return { href: link, target: "_blank" };
//   }

//   return { href: link };
// }

// // Reads the locale Storyblok adds to `cached_url`: `/ja/blog/` → `ja`, `blog/` → default.
// export function getSlugLocale(slug: string) {
//   const first = slug.split("/").find((item) => !!item);

//   return env.LOCALES.find((item) => item === first) || env.DEFAULT_LOCALE;
// }

// // Removes slashes and the locale Storyblok adds to `cached_url`: `/ja/blog/` → `blog`.
// export function getTrimmedSlug(slug: string) {
//   const segments = slug.split("/").filter((item) => !!item);
//   const hasLocale = env.LOCALES.some((item) => item === segments[0]);

//   return segments.slice(hasLocale ? 1 : 0).join("/");
// }

// export function getLocalizedSlug(locale: string, slug: string) {
//   const path = getTrimmedSlug(slug);
//   // Match the proxy's `urlMappingStrategy`, so links need no redirect.
//   const prefix = {
//     redirect: `/${locale}`,
//     rewrite: "",
//     rewriteDefault: locale === env.DEFAULT_LOCALE ? "" : `/${locale}`,
//   }[env.URL_MAPPING_STRATEGY];
//   const suffix = env.TRAILING_SLASH ? "/" : "";

//   if (!path || path === HOME_SLUG) {
//     return `${prefix}${suffix}` || "/";
//   }

//   return `${prefix}/${path}${suffix}`;
// }

// export function getHeadings(richtext?: StoryblokRichtext) {
//   const headings = [];
//   if (richtext?.type === "heading") {
//     headings.push({
//       level: +richtext.attrs?.level,
//       text: richtext.content?.map((item) => item.text).join("") || "",
//     });
//   }
//   richtext?.content?.forEach((item) => {
//     getHeadings(item).forEach((item) => {
//       headings.push(item);
//     });
//   });

//   return headings;
// }
