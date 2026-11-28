/** @type {import("next").NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  // /download-cv serves the same PDF but forces a real download on every browser (iOS Safari, in-app browsers ignore <a download>).
  async rewrites() {
    return [{ source: "/download-cv", destination: "/Abida_Afrin_CV.pdf" }];
  },
  async headers() {
    return [
      {
        source: "/download-cv",
        headers: [
          { key: "Content-Disposition", value: 'attachment; filename="Abida_Afrin_CV.pdf"' },
          { key: "Content-Type", value: "application/pdf" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default nextConfig;
