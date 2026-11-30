/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";
const repoName = "/grupo_de_estudos";

const nextConfig = {
  output: "export",
  basePath: isProd ? repoName : "",
  assetPrefix: isProd ? repoName : "",
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isProd ? repoName : "",
  },
  turbopack: { root: process.cwd() },
  allowedDevOrigins: ["localhost", "127.0.0.1", "::1"],

};

export default nextConfig;
