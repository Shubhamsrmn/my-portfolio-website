import type { MetadataRoute } from "next";
import { PERSON, SITE_DESCRIPTION } from "@/lib/site";

// Required by `output: "export"` (static hosting on S3).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSON.name} — Portfolio`,
    short_name: PERSON.name,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#E9E2D0",
    theme_color: "#E9E2D0",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
  };
}
