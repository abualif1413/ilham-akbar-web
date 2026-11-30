import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-outline-variant bg-surface">
      <div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between px-margin">
        <Link className="flex items-center gap-space-sm" href="/">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-on-surface font-label-md text-label-md font-bold text-surface">
            IA
          </span>
          <span className="font-title-md text-title-md text-on-surface">
            Ilham Akbar
          </span>
        </Link>

        <div className="flex items-center gap-space-lg">
          <nav
            className="hidden items-center gap-space-lg md:flex"
            aria-label="Main navigation"
          >
            <Link
              className="font-label-lg text-label-lg text-on-surface-variant transition-colors hover:text-on-surface"
              href="/case-study"
            >
              Case Studies
            </Link>
            <Link
              className="font-label-lg text-label-lg text-on-surface-variant transition-colors hover:text-on-surface"
              href="/experience"
            >
              Professional Experiences
            </Link>
            <Link
              className="font-label-lg text-label-lg text-on-surface-variant transition-colors hover:text-on-surface"
              href="/expertise"
            >
              Field of Expertise
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
