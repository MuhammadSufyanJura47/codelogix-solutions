import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CODELOGIX Solutions",
    short_name: "CODELOGIX",
    description:
      "Affordable online tech courses with practical projects and free internship opportunities.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#073b8e",
    icons: [
      {
        src: "/codelogix-logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/codelogix-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}