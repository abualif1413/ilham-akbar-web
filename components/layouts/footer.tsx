import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant bg-surface py-space-lg mt-[112px]">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-space-lg px-margin md:flex-row md:items-center">
        <div className="flex flex-col gap-space-sm">
          <div className="flex items-center gap-space-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-on-surface font-label-md text-label-md font-bold text-surface">
              IA
            </span>
            <span className="font-title-md text-title-md text-on-surface">
              Ilham Akbar
            </span>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant">
            © 2026 Ilham Akbar · Based in Indonesia, Working Globally.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter">
          {[
            { label: "GitHub", href: "https://github.com/abualif1413" },
            { label: "LinkedIn", href: "https://www.linkedin.com/feed/" },
            { label: "Email", href: "mailto:ilhamakbar_90@hotmail.com" },
          ].map(({ label, href }) => (
            <Link
              className="font-label-lg text-label-lg text-on-surface-variant transition-colors hover:text-on-surface"
              href={href}
              key={label}
              target="_blank"
              rel="nofollow noreferrer"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
