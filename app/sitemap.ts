import type { MetadataRoute } from "next";

const origin = "https://www.dxbh.dev";

/** Every public page. Add new routes here when they ship. */
const routes = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: new URL(path, origin).toString(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
