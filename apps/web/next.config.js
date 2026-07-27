/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Proxy /blog/* to the Astro blog app (transparent, no URL change).
  // Dev: local Astro server. Prod: the blog's Vercel deployment (override via BLOG_URL).
  async rewrites() {
    const blog =
      process.env.NODE_ENV === "development"
        ? "http://localhost:7073"
        : process.env.BLOG_URL || "https://superspeech-blog.vercel.app";

    return {
      beforeFiles: [
        { source: "/blog", destination: `${blog}/blog` },
        { source: "/blog/:path*", destination: `${blog}/blog/:path*` },
      ],
    };
  },
};

module.exports = nextConfig;
