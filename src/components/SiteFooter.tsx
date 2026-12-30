import Link from "next/link";
import Image from "next/image";
import { sectionHref } from "@/lib/sections";

const links = [
  { href: sectionHref("services"), label: "Services" },
  { href: sectionHref("work"), label: "Work" },
  { href: sectionHref("projects"), label: "Projects" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-primary-foreground">
      <div className="mx-auto w-full max-w-300 px-6 pt-16 pb-24 md:px-12 md:pt-24">
        <div className="flex items-start justify-between gap-8">
          <Link href="/" aria-label="Neil, back to top" className="shrink-0">
            <Image
              src="/neil-notion.png"
              alt=""
              width={100}
              height={100}
              className="object-contain"
            />
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-col items-end">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm font-[450] text-white transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/30 pt-6 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Brand Neil Studio. Based in Hong Kong.</p>
          <div className="flex gap-4">
            <a
              href="https://github.com/MrKwanZ"
              aria-label="GitHub"
              className="inline-flex size-11 items-center justify-center rounded-full transition-opacity duration-300 hover:opacity-70"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/github.svg"
                alt="GitHub"
                width={20}
                height={20}
                className="brightness-0 invert"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/neil-cheng/"
              aria-label="LinkedIn"
              className="inline-flex size-11 items-center justify-center rounded-full transition-opacity duration-300 hover:opacity-70"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/linkedin-in.svg"
                alt="LinkedIn"
                width={20}
                height={20}
                className="brightness-0 invert"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
