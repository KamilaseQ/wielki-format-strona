import type { MetadataRoute } from "next";
import { citySlugs } from "@/lib/cities";

const baseUrl = "https://wielkiformat.pl";

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastModified: string;
};

const contentPublishedAt = "2026-06-06";
const legalPublishedAt = "2026-05-14";

const entries: Entry[] = [
  { path: "", changeFrequency: "weekly", priority: 1, lastModified: contentPublishedAt },
  { path: "/o-nas", changeFrequency: "monthly", priority: 0.8, lastModified: contentPublishedAt },
  { path: "/nosniki", changeFrequency: "monthly", priority: 0.9, lastModified: contentPublishedAt },
  { path: "/wynajem", changeFrequency: "monthly", priority: 0.9, lastModified: contentPublishedAt },
  { path: "/obsluga-kampanii", changeFrequency: "monthly", priority: 0.8, lastModified: contentPublishedAt },
  { path: "/cennik", changeFrequency: "monthly", priority: 0.8, lastModified: contentPublishedAt },
  { path: "/druk-i-montaz-reklamy", changeFrequency: "monthly", priority: 0.7, lastModified: contentPublishedAt },
  { path: "/dla-grafikow", changeFrequency: "yearly", priority: 0.6, lastModified: contentPublishedAt },
  { path: "/galeria", changeFrequency: "monthly", priority: 0.7, lastModified: contentPublishedAt },
  { path: "/kontakt", changeFrequency: "monthly", priority: 0.8, lastModified: contentPublishedAt },
  { path: "/polityka-prywatnosci", changeFrequency: "yearly", priority: 0.3, lastModified: legalPublishedAt },
  { path: "/regulamin", changeFrequency: "yearly", priority: 0.3, lastModified: "2024-02-08" },
  ...citySlugs.map<Entry>((slug) => ({
    path: `/${slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
    lastModified: contentPublishedAt,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map(({ path, changeFrequency, priority, lastModified }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(`${lastModified}T00:00:00.000Z`),
    changeFrequency,
    priority,
  }));
}
