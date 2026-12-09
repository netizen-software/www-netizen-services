import Link from "next/link";
import { ArrowRight, Code2, Layers3, ShieldCheck } from "lucide-react";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <div className="material-shell lg:h-[100dvh] lg:overflow-hidden">
      <Header />
      <main className="mx-auto flex min-h-[calc(100vh-131px)] max-w-6xl items-center px-6 py-8 sm:px-10 lg:min-h-0 lg:h-[calc(100dvh-130px)] lg:py-6">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <section>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#2e332b] bg-[#171a16] px-3 py-1.5 text-xs font-medium text-[var(--lime-soft)]">
              <span className="size-1.5 rounded-full bg-[var(--lime)]" />
              Technology with intention
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#f4f7ef] sm:text-6xl lg:text-[76px]">
              Technology for
              <span className="block text-[var(--lime)]">people &amp; builders.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">
              A technology company that provides a myriad of services for both developers and netizens.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/software"
                className="group inline-flex h-12 items-center gap-2 rounded-lg bg-[var(--lime)] px-5 text-sm font-semibold text-[#151811] transition hover:bg-[#e1ffa9]"
              >
                Explore Netizen Software
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="https://github.com/netizen-software"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-lg border border-[var(--line)] bg-[rgba(24,27,23,0.72)] px-5 text-sm font-medium text-[var(--foreground)] transition hover:border-[#3b4136]"
              >
                View organization
              </a>
            </div>
          </section>

          <section className="grid gap-3">
            {[
              {
                icon: Code2,
                title: "Built for developers",
                text: "Useful tools, thoughtful APIs, and software that stays out of the way.",
              },
              {
                icon: Layers3,
                title: "Designed for industries",
                text: "Flexible solutions that adapt to real teams and real workflows.",
              },
              {
                icon: ShieldCheck,
                title: "Maintained with care",
                text: "Reliable foundations and continued support beyond the first release.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="card flex gap-4 rounded-xl p-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#343a30] bg-[#1d211b] text-[var(--lime)]">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#edf1ea]">{title}</h2>
                  <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{text}</p>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
      <footer className="mx-auto flex max-w-6xl items-center justify-between border-t border-[var(--line)] px-6 py-6 text-xs text-[#747c6e] sm:px-10">
        <span>Netizen Services</span>
        <span>© 2026</span>
      </footer>
    </div>
  );
}
