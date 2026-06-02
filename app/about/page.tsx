import Link from "next/link";

const navigation = ["Projects", "About", "Contact"];

export default function AboutPage() {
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

        <div className="flex flex-1 items-center pb-14 pt-24 sm:pb-20 sm:pt-28 lg:pb-24">
          <div className="grid w-full gap-14 border-t border-white/15 pt-10 lg:grid-cols-[0.82fr_1fr] lg:items-center lg:gap-24">
            <div className="aspect-[4/5] max-w-xl overflow-hidden bg-white/[0.025] lg:max-w-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/about/about.JPG"
                alt="Portrait of Andre Leao"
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
