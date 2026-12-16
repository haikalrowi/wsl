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
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*": {
        condition: {
          query: "?bytes",
        },
        type: "bytes",
      },
    },
  },
};

export default nextConfig;
