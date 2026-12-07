/**
 * Static export for GitHub Pages.
 * For a <username>.github.io repo the site is served from the root, so no basePath.
 * For a project repo (e.g. github.com/you/portfolio) set NEXT_PUBLIC_BASE_PATH=/portfolio.
 */
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
