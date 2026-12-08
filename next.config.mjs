/** @type {import('next').NextConfig} */
const isPreview = process.env.PREVIEW_EXPORT === "1";

const nextConfig = {
  ...(isPreview ? { output: "export", basePath: "/pa-uc-preview" } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
