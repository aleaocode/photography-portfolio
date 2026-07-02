import type { MetadataRoute } from "next";

import { absoluteUrl } from "./seo";

const lastModified = new Date("2026-07-02");

const routes: MetadataRoute.Sitemap = [
  {
    url: absoluteUrl("/"),
    lastModified,
    changeFrequency: "monthly",
    priority: 1,
    images: [absoluteUrl("/hero.jpg")],
  },
  {
    url: absoluteUrl("/projects"),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.9,
    images: [absoluteUrl("/hero.jpg")],
  },
  {
    url: absoluteUrl("/projects/portraits"),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [
      absoluteUrl("/portraits/000017.JPG"),
      absoluteUrl("/portraits/8034150145_70feaba231_b.jpg"),
      absoluteUrl("/portraits/R1-00807-003A.JPG"),
    ],
  },
  {
    url: absoluteUrl("/projects/live-events"),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [
      absoluteUrl("/live-events/IMG_5685-2.jpg"),
      absoluteUrl("/live-events/IMG_5719-2.jpg"),
      absoluteUrl("/live-events/IMG_5796-2.jpg"),
    ],
  },
  {
    url: absoluteUrl("/projects/journal"),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [
      absoluteUrl("/journal/003.jpg"),
      absoluteUrl("/journal/8034149399_1e3ee97ccc_b.jpg"),
    ],
  },
  {
    url: absoluteUrl("/about"),
    lastModified,
    changeFrequency: "yearly",
    priority: 0.7,
    images: [absoluteUrl("/about/about.JPG")],
  },
  {
    url: absoluteUrl("/contact"),
    lastModified,
    changeFrequency: "yearly",
    priority: 0.6,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes;
}
