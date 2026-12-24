import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/portal/",
          "/cobrador/",
          "/profesor/",
          "/api/",
          "/login",
          "/olvide-contrasena",
          "/restablecer-contrasena",
        ],
      },
    ],
    sitemap: "https://cooperativariojana.ar/sitemap.xml",
    host: "https://cooperativariojana.ar",
  };
}
