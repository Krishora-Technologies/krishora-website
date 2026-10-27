import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getAllLocationPages } from "@/lib/locations";
import { getCanonicalUrl, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const locationPages = getAllLocationPages();

  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: getCanonicalUrl(`/blog/${post.slug}`),
    lastModified: post.date ? new Date(post.date) : new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const locationUrls: MetadataRoute.Sitemap = locationPages.map((loc) => ({
    url: getCanonicalUrl(`/${loc.slug}`),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: getCanonicalUrl("/blog"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...locationUrls,
    ...blogUrls,
  ];
}
