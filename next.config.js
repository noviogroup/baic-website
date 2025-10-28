// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {

  allowedDevOrigins: ["*.preview.same-app.com"],
  images: {
    unoptimized: true,
    domains: [
      "source.unsplash.com",
      "images.unsplash.com",
      "ext.same-assets.com",
      "ugc.same-assets.com",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "source.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ext.same-assets.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ugc.same-assets.com",
        pathname: "/**",
      },
    ],
  },
  output: 'export',
  distDir: 'out',
  eslint: {
    // Warning: This allows production builds to successfully complete even with
    // ESLint errors. This is not recommended for normal projects.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Warning: This allows production builds to successfully complete even with
    // TypeScript errors. This is not recommended for normal projects.
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
