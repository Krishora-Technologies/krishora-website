import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Krishora Technologies",
    short_name: "Krishora",
    description: "Premier AI Automation & LLM Development Studio",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#6c2bd9",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
