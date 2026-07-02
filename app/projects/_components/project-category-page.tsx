import Link from "next/link";

type ProjectCategoryPageProps = {
  title: string;
  description: string;
};

export function ProjectCategoryPage({
  title,
  description,
}: ProjectCategoryPageProps) {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">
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

        <div className="flex flex-1 flex-col justify-end pb-14 pt-28 sm:pb-20 lg:pb-24">
          <div className="border-t border-white/15 pt-10">
            <p className="mb-8 text-sm font-medium uppercase tracking-[0.28em] text-white/45">
              Projects
            </p>

            <h1 className="max-w-6xl text-[clamp(4rem,15vw,13rem)] font-semibold uppercase leading-[0.9] tracking-normal text-white">
              {title}
            </h1>

            <p className="mt-10 max-w-3xl text-xl leading-relaxed text-white/70 sm:mt-12 sm:text-2xl">
              {description}
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex min-h-80 items-end border border-white/12 bg-white/[0.025] p-6 sm:p-8">
              <p className="max-w-sm text-base leading-7 text-white/50">
                Images for this category will appear here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
