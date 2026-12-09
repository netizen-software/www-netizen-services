import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function Header() {
  return (
    <header className="nav-blur sticky top-0 z-50 border-b border-[var(--line)]">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Netizen Services home">
          <span className="lime-glow flex size-9 items-center justify-center rounded-lg border border-[#4b543e] bg-[#20251d]">
            <span className="size-3 rotate-45 rounded-[3px] bg-[var(--lime)]" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#eef2e9]">
            Netizen <span className="text-[var(--lime)]">Services</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/software"
            className="hidden rounded-lg px-3 py-2 text-sm text-[var(--muted)] transition hover:text-[var(--foreground)] sm:block"
          >
            Software
          </Link>
          <a
            href="https://github.com/netizen-software"
            target="_blank"
            rel="noreferrer"
            className="flex size-9 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--muted)] transition hover:border-[#3b4136] hover:text-[var(--foreground)]"
            aria-label="Netizen Software on GitHub"
          >
            <ExternalLink className="size-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
