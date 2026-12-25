/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // All images are self-hosted in /public (project shots are pre-compressed WebP, max 1600px).
    formats: ["image/avif", "image/webp"],
    // Cache optimised images for 31 days so Vercel doesn't re-process them on every visit/deploy.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
