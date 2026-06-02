import Link from "next/link";

const categories = [
  {
    number: "01",
    title: "Portraits",
    description: "People, expression and moments.",
    href: "/projects/portraits",
  },
  {
    number: "02",
    title: "Live Events",
    description: "Atmosphere, movement and shared experiences.",
    href: "/projects/live-events",
  },
  {
    number: "03",
    title: "Journal",
    description: "A collection of personal work, atmosphere, and moments.",
    href: "/projects/journal",
  },
];

export default function ProjectsPage() {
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
              Portfolio
            </p>

            <h1 className="max-w-6xl text-[clamp(4rem,15vw,13rem)] font-semibold uppercase leading-[0.9] tracking-normal text-white">
              Projects
            </h1>

            <p className="mt-10 max-w-3xl text-xl leading-relaxed text-white/70 sm:mt-12 sm:text-2xl">
              A selection of portrait, event and film photography.
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group flex min-h-80 flex-col justify-between border border-white/12 bg-white/[0.025] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.055] sm:min-h-96 sm:p-8"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-white/35">
                  {category.number}
                </span>

                <span className="space-y-5 transition-transform duration-500 group-hover:translate-x-2">
                  <span className="block max-w-xs text-3xl font-medium leading-tight text-white/90 sm:text-4xl">
                    {category.title}
                  </span>
                  <span className="block max-w-xs text-base leading-7 text-white/50">
                    {category.description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
