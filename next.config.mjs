// Vazio por padrão (site na raiz). O deploy do GitHub Pages define
// PAGES_BASE_PATH=/<repo>. Normaliza para "" ou "/segmento".
const segment = (process.env.PAGES_BASE_PATH ?? "")
  .trim()
  .replace(/^\/+|\/+$/g, "");
const basePath = segment ? `/${segment}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: { root: process.cwd() },
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "::1",
    ...(process.env.LOCAL_DEV_ORIGINS?.split(",")
      .map((origin) => origin.trim())
      .filter(Boolean) ?? []),
  ],
};

export default nextConfig;
