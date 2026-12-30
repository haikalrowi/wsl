import { env } from "@/utils/env";
import { NextConfig } from "next";

const nextConfig: NextConfig = {
  // rewrites: () => [
  //   {
  //     source: "/:locale/home",
  //     destination: "/:locale",
  //   },
  // ],
  trailingSlash: env.TRAILING_SLASH,
  // images: {
  //   unoptimized: true,
  // },
  reactCompiler: true,
  // output: "standalone",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
      "*": {
        condition: {
          query: "?bytes",
        },
        type: "bytes",
      },
    },
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
