import type { MetadataRoute } from "next";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { resumeData } from "@/data/resume";

const BASE_URL = "https://elango-portfolio.vercel.app";
const PAGE_FILE_REGEX = /^page\.(tsx|ts|jsx|js)$/;
const DYNAMIC_SEGMENT_REGEX = /^\[.+\]$/;
const ROUTE_GROUP_REGEX = /^\(.+\)$/;

interface DiscoveredRoutes {
  staticRoutes: Array<{ path: string; lastModified: Date }>;
  hasDynamicProjectRoute: boolean;
  dynamicProjectTemplateMtime?: Date;
}

function discoverAppRoutes(
  dir: string,
  segments: string[] = []
): DiscoveredRoutes {
  const result: DiscoveredRoutes = {
    staticRoutes: [],
    hasDynamicProjectRoute: false,
  };

  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return result;
  }

  for (const entry of entries) {
    if (entry.isFile() && PAGE_FILE_REGEX.test(entry.name)) {
      const fileStat = statSync(join(dir, entry.name));
      const isDynamicRoute = segments.some((seg) =>
        DYNAMIC_SEGMENT_REGEX.test(seg)
      );

      if (
        isDynamicRoute &&
        segments.length >= 2 &&
        segments[0] === "projects"
      ) {
        result.hasDynamicProjectRoute = true;
        result.dynamicProjectTemplateMtime = fileStat.mtime;
      } else if (!isDynamicRoute) {
        const cleanSegments = segments.filter(
          (seg) => !ROUTE_GROUP_REGEX.test(seg)
        );
        const routePath =
          cleanSegments.length === 0 ? "" : `/${cleanSegments.join("/")}`;
        result.staticRoutes.push({
          path: routePath,
          lastModified: fileStat.mtime,
        });
      }
      continue;
    }

    if (
      entry.isDirectory() &&
      !entry.name.startsWith("_") &&
      !entry.name.startsWith(".") &&
      entry.name !== "api" &&
      entry.name !== "fonts"
    ) {
      const nested = discoverAppRoutes(join(dir, entry.name), [
        ...segments,
        entry.name,
      ]);
      result.staticRoutes.push(...nested.staticRoutes);
      if (nested.hasDynamicProjectRoute) {
        result.hasDynamicProjectRoute = true;
        result.dynamicProjectTemplateMtime =
          nested.dynamicProjectTemplateMtime;
      }
    }
  }

  return result;
}

function buildSitemapEntries(): MetadataRoute.Sitemap {
  const appDir = join(process.cwd(), "src", "app");
  const {
    staticRoutes,
    hasDynamicProjectRoute,
    dynamicProjectTemplateMtime,
  } = discoverAppRoutes(appDir);

  if (!staticRoutes.some((route) => route.path === "")) {
    staticRoutes.unshift({
      path: "",
      lastModified: new Date("2026-12-05T00:00:00.000Z"),
    });
  }

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => {
    const isHome = route.path === "";
    const isProject = route.path.startsWith("/projects/");
    return {
      url: isHome ? BASE_URL : `${BASE_URL}${route.path}`,
      lastModified: route.lastModified,
      changeFrequency: "monthly",
      priority: isHome ? 1.0 : isProject ? 0.8 : 0.7,
    };
  });

  // Automatically include /projects/* pages backed by resumeData when /projects/[slug] exists
  if (hasDynamicProjectRoute) {
    let resumeMtime =
      dynamicProjectTemplateMtime ?? new Date("2026-12-05T00:00:00.000Z");
    try {
      const resumeStat = statSync(
        join(process.cwd(), "src", "data", "resume.ts")
      );
      if (resumeStat.mtime > resumeMtime) {
        resumeMtime = resumeStat.mtime;
      }
    } catch {
      // Ignore if resume.ts stat fails
    }

    const seenUrls = new Set(entries.map((item) => item.url));
    for (const project of resumeData.projects) {
      const slug =
        project.slug ||
        project.repoName.split("/").pop()?.toLowerCase() ||
        project.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      const projectUrl = `${BASE_URL}/projects/${slug}`;
      if (!seenUrls.has(projectUrl)) {
        seenUrls.add(projectUrl);
        entries.push({
          url: projectUrl,
          lastModified: resumeMtime,
          changeFrequency: "monthly",
          priority: 0.8,
        });
      }
    }
  }

  return entries;
}

const sitemapEntries = buildSitemapEntries();

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries;
}
