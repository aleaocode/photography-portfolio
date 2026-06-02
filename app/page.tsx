import Link from "next/link";

const navigation = ["Projects", "About", "Contact"];

export default function Home() {
  return (
    <main className="h-screen overflow-hidden bg-[#0A0A0A] text-white">
      <section className="relative flex min-h-screen overflow-hidden bg-[#0A0A0A] bg-[url('/hero.jpg')] bg-[length:auto_112%] bg-[position:100%_42%] bg-no-repeat px-6 py-8 sm:bg-[length:auto_122%] sm:px-10 md:bg-[length:auto_128%] lg:bg-[length:auto_132%] lg:px-16">
        <div className="absolute inset-0 bg-[linear-gradient(35deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.46)_34%,rgba(0,0,0,0.16)_68%,rgba(0,0,0,0.04)_100%)]" />

        <header className="relative z-10 flex items-center justify-between gap-8">
          <a
            href="#"
            className="text-sm font-medium uppercase tracking-[0.28em] text-white/90 transition-opacity duration-300 hover:opacity-60"
            aria-label="Andre Leao home"
          >
            AL
          </a>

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

        <div className="relative z-10 flex flex-1 items-end pb-14 pt-28 sm:pb-20 lg:pb-24">
          <div className="w-full max-w-6xl">
            <p className="mb-8 text-sm uppercase tracking-[0.28em] text-white/70 sm:text-base">
              Portraits &bull; Live Events &bull; Photo Journal
            </p>

            <h1 className="max-w-6xl text-[clamp(3.5rem,12vw,13rem)] font-semibold uppercase leading-[1] tracking-normal text-white">
              <span className="relative -left-8 sm:-left-16 lg:-left-24">
                ANDRÉ
              </span>{" "}
              LEÃO
            </h1>

            <div className="relative mt-10 flex flex-col gap-8 pt-8 before:absolute before:left-0 before:top-0 before:h-px before:w-full before:max-w-xl before:bg-white/20 sm:mt-12 sm:flex-row sm:items-start sm:justify-between sm:pt-10">
              <p className="max-w-xl text-xl leading-relaxed text-white/85 sm:text-2xl">
                I photograph people, moments, and stories. Working across film
                and digital, I focus on capturing authentic emotion rather than
                staged perfection.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
