"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, House, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "./Logo";
import type { NavGroup } from "./nav-data";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const fade = { duration: 0.2, ease: [0.22, 1, 0.36, 1] } as const;

/** Sticky white header: logo · Divisions dropdown · links · Get a Quote. Slide-in panel on mobile. */
export function HeaderBar({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [mobile, setMobile] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, mobile, () => setMobile(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI when the route changes
    setDropdown(false);
    setMobile(false);
  }, [pathname]);

  // Dropdown: close on outside click or Escape.
  useEffect(() => {
    if (!dropdown) return;
    const onDown = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDropdown(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropdown(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdown]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (active: boolean) =>
    cn(
      "inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-[15px] font-medium transition-colors hover:text-navy",
      active ? "bg-surface text-navy" : "text-ink/75",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-colors",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="max-w-site mx-auto flex h-[72px] items-center gap-4 px-5 sm:px-6 lg:px-8">
        <Logo className="mr-auto" />

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={linkClass(isActive("/"))}
            aria-current={isActive("/") ? "page" : undefined}
          >
            <House className="h-4 w-4" aria-hidden />
            Home
          </Link>
          <div ref={dropRef} className="relative">
            <button
              type="button"
              aria-expanded={dropdown}
              aria-controls="divisions-menu"
              onClick={() => setDropdown((o) => !o)}
              className={linkClass(pathname.startsWith("/divisions"))}
            >
              Divisions
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  dropdown && "rotate-180",
                )}
                aria-hidden
              />
            </button>
            <AnimatePresence>
              {dropdown && (
                <motion.div
                  id="divisions-menu"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={fade}
                  className="card absolute top-full left-1/2 mt-3 grid w-[600px] -translate-x-1/2 grid-cols-2 gap-6 p-6 shadow-[0_20px_48px_-16px_rgb(15_23_42/0.2)]"
                >
                  {groups.map((g) => (
                    <div key={g.key}>
                      <p className="eyebrow mb-2">{g.label}</p>
                      <ul>
                        {g.items.map((d) => (
                          <li key={d.slug}>
                            <Link
                              href={`/divisions/${d.slug}`}
                              className="hover:bg-surface block rounded-lg px-3 py-2 transition-colors"
                            >
                              <span className="text-navy block text-[15px] font-semibold">
                                {d.name}
                              </span>
                              <span className="text-muted block text-sm leading-snug">
                                {d.summary}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(isActive(l.href))}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.name}
            </Link>
          ))}
        </nav>

        <div className="hidden sm:block">
          <Link href="/contact#quote" className={buttonClasses("primary", "min-h-11")}>
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobile(true)}
          className="text-navy hover:bg-surface flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
          aria-label="Open menu"
          aria-expanded={mobile}
        >
          <Menu className="h-6 w-6" aria-hidden />
        </button>
      </div>

      {/* Mobile slide-in panel */}
      <AnimatePresence>
        {mobile && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              className="bg-ink/40 absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={fade}
              onClick={() => setMobile(false)}
            />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-white"
            >
              <div className="border-border flex h-[72px] shrink-0 items-center justify-between border-b px-5">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMobile(false)}
                  className="text-navy hover:bg-surface flex h-11 w-11 items-center justify-center rounded-full"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" aria-hidden />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 px-5 py-6">
                <ul className="space-y-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className={cn(
                          "flex min-h-12 items-center rounded-lg px-3 text-lg font-semibold",
                          (l.href === "/" ? pathname === "/" : isActive(l.href))
                            ? "bg-surface text-navy"
                            : "text-ink",
                        )}
                      >
                        {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                {groups.map((g) => (
                  <div key={g.key} className="mt-6">
                    <p className="eyebrow mb-1 px-3">{g.label}</p>
                    <ul>
                      {g.items.map((d) => (
                        <li key={d.slug}>
                          <Link
                            href={`/divisions/${d.slug}`}
                            className={cn(
                              "flex min-h-11 items-center rounded-lg px-3 font-medium",
                              pathname === `/divisions/${d.slug}`
                                ? "bg-surface text-navy"
                                : "text-ink/80",
                            )}
                          >
                            {d.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
              <div className="border-border border-t p-5">
                <Link href="/contact#quote" className={buttonClasses("primary", "w-full")}>
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
