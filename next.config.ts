import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/j3zhi4du/image/upload/f_jpg,q_auto,w_1200/*.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/j3zhi4du/image/upload/f_webp/v*/*.webp",
        search: "",
      },
    ],
  },
  // Emits .next/standalone with server.js and only the traced dependencies,
  // which is what the production image runs. See apps/website/Dockerfile for
  // the static/ and public/ copies the trace deliberately leaves out.
  output: "standalone",
};

export default nextConfig;
