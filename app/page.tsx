import Link from "next/link";
import type { Metadata } from "next";

import { StructuredData } from "./_components/structured-data";
import {
  createPageMetadata,
  photographerJsonLd,
  siteDescription,
  siteName,
  websiteJsonLd,
} from "./seo";

const navigation = ["Projects", "About", "Contact"];

export const metadata: Metadata = createPageMetadata({
  title: siteName,
  description: siteDescription,
  path: "/",
  image: "/hero.jpg",
  imageAlt: "André Leão photography portfolio",
});

export default function Home() {
  return (
    <main className="min-h-svh overflow-x-hidden bg-[#0A0A0A] text-white lg:h-screen lg:overflow-hidden">
      <StructuredData data={[photographerJsonLd, websiteJsonLd]} />
      <section className="relative flex min-h-svh overflow-hidden bg-[#0A0A0A] bg-[url('/hero.jpg')] bg-[length:auto_112%] bg-[position:100%_42%] bg-no-repeat px-6 py-8 sm:bg-[length:auto_122%] sm:px-10 md:bg-[length:auto_128%] lg:min-h-screen lg:bg-[length:auto_132%] lg:px-16">
        <div className="absolute inset-0 bg-[linear-gradient(35deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.46)_34%,rgba(0,0,0,0.16)_68%,rgba(0,0,0,0.04)_100%)]" />

        <header className="relative z-10 flex items-start justify-between gap-4 sm:items-center sm:gap-8">
          <a
            href="#"
            className="inline-flex min-h-11 items-center text-sm font-medium uppercase tracking-[0.28em] text-white/90 transition-opacity duration-300 hover:opacity-60"
            aria-label="Andre Leao home"
          >
            AL
          </a>

          <nav className="hidden sm:block" aria-label="Primary navigation">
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

        <div className="relative z-10 flex flex-1 items-end pb-10 pt-28 sm:pb-20 lg:pb-24">
          <div className="w-full max-w-6xl">
            <p className="mb-8 hidden text-sm uppercase tracking-[0.28em] text-white/70 sm:block sm:text-base">
              Portraits &bull; Live Events &bull; Photo Journal
            </p>

            <h1 className="max-w-6xl text-[clamp(3.9rem,19vw,5rem)] font-semibold uppercase leading-[0.9] tracking-normal text-white sm:text-[clamp(3.5rem,12vw,13rem)] sm:leading-[1]">
              <span className="relative sm:-left-16 lg:-left-24">
                ANDRÉ
              </span>{" "}
              LEÃO
            </h1>

            <p className="mt-6 text-center whitespace-nowrap text-[0.58rem] uppercase tracking-[0.14em] text-white/70 sm:hidden">
              Portraits &bull; Live Events &bull; Photo Journal
            </p>

            <div className="relative mt-7 flex flex-col gap-10 pt-7 before:absolute before:left-0 before:top-0 before:h-px before:w-full before:max-w-xl before:bg-white/20 sm:mt-12 sm:flex-row sm:items-start sm:justify-between sm:pt-10">
              <p className="max-w-xl text-center text-lg leading-relaxed text-white/85 sm:text-left sm:text-2xl">
                I photograph people, moments, and stories. Working across film
                and digital, I focus on capturing authentic emotion rather than
                staged perfection.
              </p>

              <nav className="sm:hidden" aria-label="Primary navigation">
                <ul className="flex flex-col items-center justify-center gap-0 text-xs font-medium uppercase tracking-[0.22em] text-white/75">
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
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
