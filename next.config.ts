import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next treats @libsql/client as an external package by default, which makes the Netlify packager
  // symlink it (refused on Windows without Developer Mode). We only use its pure-JS web client,
  // so bundle it like any other code instead.
  transpilePackages: ["@libsql/client"],
  // Unlisted owner page: keseratech.com/desk opens the private trading desk (it has its own login).
  async redirects() {
    return [
      { source: "/desk", destination: "https://desk.keseratech.com", permanent: false },
      { source: "/desk/:path*", destination: "https://desk.keseratech.com/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
