import type { Metadata } from "next";

export const siteName = "André Leão";
export const siteDescription =
  "Portraits, live events and journal photography by André Leão. Capturing people, moments and stories across film and digital.";

const fallbackSiteUrl = "https://andreleao.photography";
const siteUrlFromEnv =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

export const siteUrl = (siteUrlFromEnv ?? fallbackSiteUrl).replace(/\/$/, "");

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  image = "/hero.jpg",
  imageAlt = "Photography by André Leão",
}: PageMetadata): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{
    name: string;
    path: string;
  }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const photographerJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": absoluteUrl("/#andre-leao"),
  name: siteName,
  url: absoluteUrl("/"),
  image: absoluteUrl("/about/about.JPG"),
  email: "mailto:andrefialholeao@gmail.com",
  jobTitle: "Photographer",
  knowsAbout: [
    "Portrait photography",
    "Live event photography",
    "Journal photography",
    "Film photography",
    "Digital photography",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: siteName,
  url: absoluteUrl("/"),
  description: siteDescription,
  publisher: {
    "@id": absoluteUrl("/#andre-leao"),
  },
};
