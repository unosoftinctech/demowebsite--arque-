import type { MetadataRoute } from "next";
import { JOURNAL_POSTS, PROJECTS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

  const staticRoutes = [
    "",
    "/studio",
    "/project",
    "/pricing",
    "/journal",
    "/privacy-policy",
    "/term-of-service",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${baseUrl}/project/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const journalRoutes = JOURNAL_POSTS.map((j) => ({
    url: `${baseUrl}/journal/${j.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}
