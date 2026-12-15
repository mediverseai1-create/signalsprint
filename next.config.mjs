/** Plain Node server output: runs with `next start` on Hostinger Node.js hosting. */
const nextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: import.meta.dirname,
  async redirects() {
    return [
      ...["/get-started", "/contact"].map((source) => ({ source, destination: "/signup", permanent: false })),
      ...["/careers", "/partners", "/partner-program", "/events"].map((source) => ({ source, destination: "/about", permanent: false })),
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
};
export default nextConfig;
