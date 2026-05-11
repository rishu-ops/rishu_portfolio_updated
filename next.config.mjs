/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Auto-generated screenshots for project case cards.
      // Replace with self-hosted assets in /public for production.
      { protocol: "https", hostname: "image.thum.io" },
    ],
  },
};

export default nextConfig;
