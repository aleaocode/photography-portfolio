import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";

import { StructuredData } from "../_components/structured-data";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  createPageMetadata,
  photographerJsonLd,
} from "../seo";

const navigation = ["Projects", "About", "Contact"];

const title = "About | André Leão";
const description =
  "Learn about André Leão, a photographer drawn to people, atmosphere and honest moments across film and digital photography.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/about",
  image: "/about/about.JPG",
  imageAlt: "Portrait of André Leão",
});

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About André Leão",
    description,
    url: absoluteUrl("/about"),
    mainEntity: {
      "@id": absoluteUrl("/#andre-leao"),
    },
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">
      <StructuredData
        data={[
          photographerJsonLd,
          aboutJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <section className="flex min-h-screen flex-col px-6 py-8 sm:px-10 lg:px-16">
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
              {navigation.map((item) => (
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

        <div className="flex flex-1 items-center pb-14 pt-24 sm:pb-20 sm:pt-28 lg:pb-24">
          <div className="grid w-full gap-14 border-t border-white/15 pt-10 lg:grid-cols-[0.82fr_1fr] lg:items-center lg:gap-24">
            <div className="relative aspect-[4/5] max-w-xl overflow-hidden bg-white/[0.025] lg:max-w-2xl">
              <Image
                src="/about/about.JPG"
                alt="Portrait of Andre Leao"
                fill
                preload
                quality={95}
                sizes="(max-width: 1024px) calc(100vw - 48px), 42vw"
                className="h-full w-full scale-[1.12] object-cover object-[73%_50%]"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-8 text-sm font-medium uppercase tracking-[0.28em] text-white/45">
                About
              </p>

              <div className="space-y-9 text-lg leading-9 text-white/70 sm:text-xl sm:leading-10">
                <p>
                  Photography gives me a way to hold on to moments that would
                  otherwise pass by. A photograph can bring you back to a place,
                  a feeling or a person years later, allowing you to revisit
                  experiences, whether they have faded with time or you simply
                  want to return to a simpler moment.
                </p>

                <p>
                  I&apos;m drawn to people, atmosphere and the moments that
                  often pass unnoticed. Photography allows me to document
                  experiences in a way that feels honest and personal.
                </p>

                <p>
                  I photograph people, moments, and stories. Working across film
                  and digital, I focus on capturing authentic emotion rather
                  than staged perfection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
