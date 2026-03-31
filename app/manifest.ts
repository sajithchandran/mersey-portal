import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mersey Clean Services",
    short_name: "Mersey",
    description: "Premium cleaning services website for Mersey Clean Services",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f2eb",
    theme_color: "#20456f",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "128x128",
        type: "image/svg+xml",
      },
    ],
  };
}
