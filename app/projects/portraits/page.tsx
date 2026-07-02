import { readdir } from "fs/promises";
import Link from "next/link";
import type { Metadata } from "next";
import path from "path";

import { getImageDimensions } from "../../_lib/image-dimensions";
import { StructuredData } from "../../_components/structured-data";
import { absoluteUrl, breadcrumbJsonLd, createPageMetadata } from "../../seo";
import { PhotoGallery, type GalleryPhoto } from "../_components/photo-gallery";

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const title = "Portraits | André Leão";
const description =
  "Portrait photography by André Leão focused on people, expression and honest moments across film and digital.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/projects/portraits",
  image: "/portraits/000017.JPG",
  imageAlt: "Portrait photography by André Leão",
});

async function getPortraitPhotos(): Promise<GalleryPhoto[]> {
  const directory = path.join(process.cwd(), "public", "portraits");

  try {
    const files = await readdir(directory);

    const photos = files
      .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b))
      .map(async (file, index) => {
        const dimensions = await getImageDimensions(path.join(directory, file));

        return {
          id: file,
          src: `/portraits/${file}`,
          alt: `Portrait photograph ${index + 1}`,
          ...dimensions,
        };
      });

    return Promise.all(photos);
  } catch {
    return [];
  }
}

export default async function PortraitsPage() {
  const photos = await getPortraitPhotos();
  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Portraits",
    description,
    url: absoluteUrl("/projects/portraits"),
    creator: {
      "@id": absoluteUrl("/#andre-leao"),
    },
    image: photos.map((photo) => absoluteUrl(photo.src)),
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">
      <StructuredData
        data={[
          galleryJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: "Portraits", path: "/projects/portraits" },
          ]),
        ]}
      />
      <section className="flex min-h-[52svh] flex-col px-6 py-8 sm:min-h-screen sm:px-10 lg:px-16">
        <header className="flex items-start justify-between gap-4 sm:items-center sm:gap-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-medium uppercase tracking-[0.28em] text-white/90 transition-opacity duration-300 hover:opacity-60"
            aria-label="Andre Leao home"
          >
            AL
          </Link>

          <nav aria-label="Primary navigation">
            <ul className="flex flex-wrap justify-end gap-x-4 gap-y-1 text-xs font-medium uppercase tracking-[0.22em] text-white/60 sm:gap-x-9 sm:gap-y-3">
              {["Projects", "About", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="inline-flex min-h-11 items-center transition-colors duration-300 hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <div className="flex flex-col pb-12 pt-16 sm:flex-1 sm:justify-end sm:pb-20 sm:pt-28 lg:pb-24">
          <div className="border-t border-white/15 pt-10">
            <p className="mb-8 text-sm font-medium uppercase tracking-[0.28em] text-white/45">
              Projects
            </p>

            <h1 className="max-w-6xl text-[clamp(3.1rem,15vw,13rem)] font-semibold uppercase leading-[0.9] tracking-normal text-white sm:text-[clamp(4rem,15vw,13rem)]">
              Portraits
            </h1>

            <p className="mt-10 max-w-3xl text-xl leading-relaxed text-white/70 sm:mt-12 sm:text-2xl">
              People, expression and moments.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <PhotoGallery
            photos={photos}
            emptyMessage="Add images to /public/portraits and they will appear here."
            variant="portrait"
          />
        </div>
      </section>
    </main>
  );
}
