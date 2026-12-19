import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.seo.siteUrl.replace(/\/$/, "");

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((project) => project.id !== "certidoes")
    .map((project) => ({
      url: `${baseUrl}/projetos/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
    }));

  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
