import { readdir } from "fs/promises";
import Link from "next/link";
import path from "path";

import { LiveEventsGallery, type GalleryPhoto } from "./live-events-gallery";

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

async function getLiveEventPhotos(): Promise<GalleryPhoto[]> {
  const directory = path.join(process.cwd(), "public", "live-events");

  try {
    const files = await readdir(directory);

    return files
      .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b))
      .map((file, index) => ({
        id: file,
        src: `/live-events/${file}`,
        alt: `Live Events photograph ${index + 1}`,
      }));
  } catch {
    return [];
  }
}

export default async function LiveEventsPage() {
  const photos = await getLiveEventPhotos();

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">
      <section className="flex min-h-screen flex-col px-6 py-8 sm:px-10 lg:px-16">
        <header className="flex items-center justify-between gap-8">
          <Link
            href="/"
            className="text-sm font-medium uppercase tracking-[0.28em] text-white/90 transition-opacity duration-300 hover:opacity-60"
            aria-label="Andre Leao home"
          >
            AL
          </Link>

          <nav aria-label="Primary navigation">
            <ul className="flex flex-wrap justify-end gap-x-6 gap-y-3 text-xs font-medium uppercase tracking-[0.22em] text-white/60 sm:gap-x-9">
              {["Projects", "About", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="transition-colors duration-300 hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <div className="flex flex-1 flex-col justify-end pb-14 pt-28 sm:pb-20 lg:pb-24">
          <div className="border-t border-white/15 pt-10">
            <p className="mb-8 text-sm font-medium uppercase tracking-[0.28em] text-white/45">
              Projects
            </p>

            <h1 className="max-w-6xl text-[clamp(4rem,15vw,13rem)] font-semibold uppercase leading-[0.9] tracking-normal text-white">
              Live Events
            </h1>

            <p className="mt-10 max-w-3xl text-xl leading-relaxed text-white/70 sm:mt-12 sm:text-2xl">
              Atmosphere, movement and shared experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <LiveEventsGallery photos={photos} />
        </div>
      </section>
    </main>
  );
}
