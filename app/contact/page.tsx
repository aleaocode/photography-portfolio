import Link from "next/link";
import type { Metadata } from "next";

import { ContactForm } from "./contact-form";
import { StructuredData } from "../_components/structured-data";
import { absoluteUrl, breadcrumbJsonLd, createPageMetadata } from "../seo";

const navigation = ["Projects", "About", "Contact"];
const email = "andrefialholeao@gmail.com";

const title = "Contact | André Leão";
const description =
  "Contact André Leão for portrait photography, live event coverage, collaborations and general photography enquiries.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/contact",
  image: "/hero.jpg",
  imageAlt: "Contact André Leão for photography work",
});

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact André Leão",
    description,
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@type": "Person",
      "@id": absoluteUrl("/#andre-leao"),
      name: "André Leão",
      email: `mailto:${email}`,
    },
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white lg:h-screen lg:overflow-hidden">
      <StructuredData
        data={[
          contactJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <section className="flex min-h-screen flex-col px-6 py-8 sm:px-10 lg:h-screen lg:px-16">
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

        <div className="flex flex-1 items-center justify-center py-12 sm:py-16 lg:py-8">
          <div className="w-full max-w-xl border-t border-white/15 pt-8 text-center">
            <div>
              <p className="mb-5 text-sm font-medium uppercase tracking-[0.28em] text-white/45">
                Contact
              </p>

              <h1 className="text-4xl font-semibold leading-tight tracking-normal text-white sm:text-5xl">
                Interested in working together?
              </h1>

              <p className="mt-6 text-base leading-7 text-white/70 sm:text-lg">
                For portraits, live events, collaborations or
                general enquiries, feel free to get in touch.
              </p>

              <a
                href={`mailto:${email}`}
                className="mt-7 inline-block text-xl font-medium text-white transition-opacity duration-300 hover:opacity-60 sm:text-2xl"
              >
                {email}
              </a>

              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
