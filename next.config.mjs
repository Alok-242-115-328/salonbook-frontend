/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://salonbook-backend-nuic.onrender.com/api/:path*', // Proxy to Backend
      },
    ];
  },

  // 👈 Turbopack এরর সমাধানের জন্য এই অংশটি যোগ করুন
  turbopack: {
    resolveAlias: {
      fs: { browser: './empty.js' }, // fs মডিউল ইগনোর করতে
      module: { browser: './empty.js' }, // module মডিউল ইগনোর করতে
      v8: { browser: './empty.js' }, // v8 মডিউল ইগনোর করতে
      perf_hooks: { browser: './empty.js' }, // perf_hooks মডিউল ইগনোর করতে
    },
  },
};

export default nextConfig;