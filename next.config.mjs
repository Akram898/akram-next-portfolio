/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: "/astra", destination: "/astra-arcade.html" }];
  },
  poweredByHeader: false,
  // The comment-to-DM webhook reads guide keywords from disk at request time.
  outputFileTracingIncludes: {
    "/api/meta-webhook": ["./content/guides/**/*.md"],
  },
  images: {
    formats: ["image/webp"],
  },
  async redirects() {
    // Moataz's page was first shared with this spelling; keep the old link working.
    return [{ source: "/moataz-portflio", destination: "/moataz-portfolio", permanent: true }];
  },
  async headers() {
    // Keep static rendering and CDN caching. Next's hydration scripts and Motion's
    // styles need inline support; this is a baseline CSP, not a strict XSS policy.
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
      "script-src-attr 'none'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self'",
      `connect-src 'self' https://api.web3forms.com${process.env.NODE_ENV === "development" ? " ws: wss:" : ""}`,
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      ...(process.env.NODE_ENV === "production" ? ["upgrade-insecure-requests"] : []),
    ].join("; ");
    return [{
      // CVs tailored to one application: reachable by direct link only, never listed in search.
      source: "/moataz/apply/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }, {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};

export default nextConfig;
