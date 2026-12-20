import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isPages && { output: "export" as const }),
  basePath: isPages ? "/plazma-customer-portal" : "",
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: isPages ? "/plazma-customer-portal" : "",
  },
};

export default nextConfig;
