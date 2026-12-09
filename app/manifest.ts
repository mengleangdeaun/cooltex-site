import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cooltex Cambodia",
    short_name: "Cooltex",
    description: "Nano-ceramic window film for cars, homes and offices in Cambodia.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#081c28",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
