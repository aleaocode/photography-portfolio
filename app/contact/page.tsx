import Link from "next/link";

import { ContactForm } from "./contact-form";

const navigation = ["Projects", "About", "Contact"];
const email = "andrefialholeao@gmail.com";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white lg:h-screen lg:overflow-hidden">
      <section className="flex min-h-screen flex-col px-6 py-8 sm:px-10 lg:h-screen lg:px-16">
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
              {navigation.map((item) => (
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
