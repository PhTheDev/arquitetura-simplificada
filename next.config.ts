import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático: o build gera a pasta out/, hospedável de graça.
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
