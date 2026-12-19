import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#051635",
    icons: [
      { src: "/brand/karislab-mark-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
