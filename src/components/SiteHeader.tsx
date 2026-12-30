"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import {
  contactSection,
  observedSectionIds,
  pageSections,
  resolveActiveSection,
  sectionHref,
} from "@/lib/sections";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pendingSectionId = useRef<string | null>(null);
  const menuId = useId();
  const menuButtonId = useId();
  const menuOpen = open && menuPath === pathname;
  const onProjectsRoute = pathname === "/projects" || pathname.startsWith("/projects/");
  const currentId = pathname === "/" ? activeId : onProjectsRoute ? "projects" : null;

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 8);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const updateActiveSection = () => {
      const nextId = resolveActiveSection(observedSectionIds, (id) => {
        const node = document.getElementById(id);
        return node ? node.getBoundingClientRect().top : null;
      });

      if (pendingSectionId.current) {
        if (nextId === pendingSectionId.current) {
          pendingSectionId.current = null;
        } else {
          setActiveId(pendingSectionId.current);
          return;
        }
      }

      setActiveId(nextId);
    };

    const onScrollEnd = () => {
      pendingSectionId.current = null;
      updateActiveSection();
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById(menuButtonId)?.focus();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const menu = document.getElementById(menuId);
      if (!menu) {
        return;
      }

      const focusable = [...menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    const media = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (media.matches) {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onChange);
    };
  }, [menuButtonId, menuId, menuOpen]);

  const onSectionClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    closeMenu();

    if (pathname !== "/") {
      return;
    }

    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    event.preventDefault();
    pendingSectionId.current = id;
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    window.history.pushState(null, "", sectionHref(id));
    setActiveId(id);
  };

  const onHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();

    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    window.history.pushState(null, "", "/");
    pendingSectionId.current = null;
    setActiveId(null);
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 md:top-6">
      <div className="relative mx-auto flex max-w-300 items-center justify-between px-4 md:justify-center md:px-0">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-1/2 h-14 -translate-y-1/2 rounded-full bg-white/50 shadow-nav backdrop-blur-md transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden ${
            scrolled || menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <Link
          href="/"
          onClick={onHomeClick}
          aria-label="Neil, back to top"
          className="relative z-50 shrink-0 md:hidden"
        >
          <Image
            src="/neil-notion.png"
            alt=""
            width={40}
            height={40}
            className="size-11 rounded-full object-cover"
          />
        </Link>

        <div className="shadow-nav relative z-50 hidden items-center gap-8 rounded-full border border-white/80 bg-surface/80 px-5 py-2.5 backdrop-blur-md md:flex">
          <Link href="/" onClick={onHomeClick} aria-label="Neil, back to top" className="shrink-0">
            <Image
              src="/neil-notion.png"
              alt=""
              width={40}
              height={40}
              className="size-11 rounded-full object-cover"
            />
          </Link>

          <nav className="flex items-center gap-8" aria-label="Primary">
            {pageSections.map((section) => (
              <Link
                key={section.id}
                href={sectionHref(section.id)}
                onClick={(event) => onSectionClick(event, section.id)}
                className={
                  currentId === section.id
                    ? "text-base font-medium tracking-tight text-foreground"
                    : "text-base font-medium tracking-tight text-muted-foreground transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
                }
                aria-current={currentId === section.id ? "location" : undefined}
              >
                {section.label}
              </Link>
            ))}
            <Link
              href={sectionHref(contactSection.id)}
              onClick={(event) => onSectionClick(event, contactSection.id)}
              className="btn-primary px-4 py-2 text-sm"
              aria-current={currentId === contactSection.id ? "location" : undefined}
            >
              {contactSection.label}
            </Link>
          </nav>
        </div>

        <button
          id={menuButtonId}
          type="button"
          className="relative z-50 inline-flex size-12 items-center justify-center rounded-full transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-sand md:hidden"
          onClick={() => {
            setMenuPath(pathname);
            setOpen((value) => !value);
          }}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls={menuId}
        >
          <span
            className={`inline-flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "rotate-90" : ""}`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </span>
        </button>
      </div>

      {menuOpen ? (
        <nav
          id={menuId}
          className="fixed inset-0 z-40 overflow-y-auto bg-background/95 px-6 pt-28 pb-10 backdrop-blur-xl md:hidden"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-300 flex-col items-end gap-2 text-right">
            {pageSections.map((section, index) => (
              <div
                key={section.id}
                className="rise-in"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <Link
                  href={sectionHref(section.id)}
                  onClick={(event) => onSectionClick(event, section.id)}
                  className={
                    currentId === section.id
                      ? "block py-3 text-lg font-medium text-foreground"
                      : "block py-3 text-lg font-medium text-muted-foreground"
                  }
                  aria-current={currentId === section.id ? "location" : undefined}
                >
                  {section.label}
                </Link>
              </div>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
