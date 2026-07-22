import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,

    start_url: "/",
    scope: "/",
    display: "standalone",

    background_color: "#f7f5ef",
    theme_color: "#123f46",

    lang: "pt-BR",

    categories: [
      "business",
      "utilities",
    ],

    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}