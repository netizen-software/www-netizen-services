import type { Metadata } from "next";
import { ArrowUpRight, Boxes, ExternalLink, Wrench } from "lucide-react";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Netizen Software",
  description:
    "A subsidiary of Netizen Services that provides professional and actively maintained software for businesses in any industry.",
};

const projects = [
  { name: "netizen-web", description: "A simple web browser for Linux", category: "Desktop" },
  { name: "netizen-code", description: "A simple code editor for Linux", category: "Developer tools" },
  { name: "netizen-terminal", description: "A simple terminal emulator for Linux", category: "Developer tools" },
  { name: "netizen-monitor", description: "A suite of tools for monitoring system resources on Linux", category: "System" },
  { name: "netizen-video", description: "A simple video player for Linux", category: "Media" },
  { name: "netizen-music", description: "A simple music player for Linux", category: "Media" },
  { name: "netizen-kanban", description: "A simple Kanban board for Linux", category: "Productivity" },
  { name: "netizen-image", description: "A simple image viewer for Linux", category: "Media" },
  { name: "netizen-text", description: "A simple text editor for Linux", category: "Productivity" },
];

export default function SoftwarePage() {
  return (
    <div className="material-shell">
      <Header />
      <main>
        <section className="mx-auto max-w-6xl px-6 pb-14 pt-20 sm:px-10 sm:pt-24">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--lime-soft)]">
              <Boxes className="size-4" />
              Netizen Software
            </div>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#f4f7ef] sm:text-6xl lg:text-[72px]">
              Professional software.
              <span className="block text-[var(--lime)]">Actively maintained.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              A subsidiary of Netizen Services that provides professional and actively maintained software for businesses in any industry.
            </p>
          </div>
        </section>

        <section className="border-y border-[var(--line)] bg-[rgba(18,21,18,0.48)]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[var(--line)] px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-10">
            {[
              ["01", "Purpose-built", "Software shaped around clear, practical needs."],
              ["02", "Long-term care", "Maintenance and improvement beyond launch."],
              ["03", "Built to adapt", "Flexible foundations for changing industries."],
            ].map(([number, title, text]) => (
              <article key={number} className="py-7 sm:px-7 sm:first:pl-0 sm:last:pr-0">
                <span className="font-mono text-xs text-[var(--lime-soft)]">{number}</span>
                <h2 className="mt-3 text-sm font-semibold text-[#edf1ea]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20" id="portfolio">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[var(--lime-soft)]">
                <Wrench className="size-4" />
                Open portfolio
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#edf1ea]">Selected projects</h2>
            </div>
            <a
              href="https://github.com/orgs/netizen-software/repositories"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--lime)] sm:flex"
            >
              <ExternalLink className="size-4" />
              All repositories
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.name}
                href={`https://github.com/netizen-software/${project.name}`}
                target="_blank"
                rel="noreferrer"
                className="card card-hover group flex min-h-44 flex-col justify-between rounded-xl p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-md border border-[#343a30] bg-[#1d211b] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--lime-soft)]">
                    {project.category}
                  </span>
                  <ArrowUpRight className="size-4 text-[#697064] transition group-hover:text-[var(--lime)]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#edf1ea]">{project.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{project.description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-10">
          <div className="card lime-glow flex flex-col items-start justify-between gap-6 rounded-xl p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[#edf1ea]">Building for your industry?</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Start a conversation about your next software project.</p>
            </div>
            <a
              href="mailto:contact@netizen.services"
              className="inline-flex h-11 shrink-0 items-center rounded-lg bg-[var(--lime)] px-5 text-sm font-semibold text-[#151811] transition hover:bg-[#e1ffa9]"
            >
              Get in touch
            </a>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl items-center justify-between border-t border-[var(--line)] px-6 py-6 text-xs text-[#747c6e] sm:px-10">
        <span>Netizen Software</span>
        <span>© 2026</span>
      </footer>
    </div>
  );
}
