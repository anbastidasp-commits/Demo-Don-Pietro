import type { NextConfig } from "next";

/**
 * Build estático para abrir el sitio en el navegador SIN servidor (file://).
 * Se activa solo cuando STATIC_EXPORT=true (lo usa `npm run static`),
 * así el modo `next dev` normal no se ve afectado.
 */
const isStatic = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = isStatic
  ? {
      output: "export",
      assetPrefix: ".",
      trailingSlash: false,
      images: { unoptimized: true },
      // Carpeta de build separada para no chocar con la caché de `next dev` (.next)
      distDir: ".next-export",
    }
  : {};

export default nextConfig;
