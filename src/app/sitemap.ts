import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { posts, blogCategories } from "@/content/posts";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ["", "/services", "/work", "/about", "/blog", "/contact", "/privacy", "/terms"];

  const allPosts = posts;

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${siteUrl}/${locale}${p}`,
        changeFrequency: p === "" || p === "/blog" ? "weekly" : "monthly",
        priority: p === "" ? 1 : 0.7,
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${p}`])),
            "x-default": `${siteUrl}/vi${p}`,
          },
        },
      });
    }
    for (const path of ["/how-we-work", "/glossary", "/editorial-policy"]) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
            "x-default": `${siteUrl}/vi${path}`,
          },
        },
      });
    }
    for (const s of services) {
      const path = `/services/${s.slug}`;
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
            "x-default": `${siteUrl}/vi${path}`,
          },
        },
      });
    }
    {
      const path = "/work/creative";
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
            "x-default": `${siteUrl}/vi${path}`,
          },
        },
      });
    }
    for (const pr of projects) {
      const path = `/work/${pr.slug}`;
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
            "x-default": `${siteUrl}/vi${path}`,
          },
        },
      });
    }
    for (const po of allPosts) {
      const slugByLocale: Record<string, string> = {
        vi: po.slug,
        en: po.slug_en || po.slug,
      };
      const path = `/blog/${slugByLocale[locale] || po.slug}`;
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: new Date(po.updated && !isNaN(new Date(po.updated).getTime()) ? po.updated : po.date),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}/blog/${slugByLocale[l] || po.slug}`])),
            "x-default": `${siteUrl}/vi/blog/${po.slug}`,
          },
        },
      });
    }
    for (const category of blogCategories) {
      const path = `/blog/category/${category.slug}`;
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        changeFrequency: "weekly",
        priority: 0.7,
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
            "x-default": `${siteUrl}/vi${path}`,
          },
        },
      });
    }
  }

  return entries;
}
