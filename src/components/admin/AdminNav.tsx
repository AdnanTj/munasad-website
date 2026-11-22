"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, FolderKanban, Inbox, LayoutDashboard, LogOut } from "lucide-react";
import { logout } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
];

/**
 * Mobile: a single horizontally scrollable row under the top bar.
 * Desktop (lg+): a vertical sidebar with the account block at the bottom.
 */
export function AdminNav({ email, newCount }: { email: string; newCount: number }) {
  const pathname = usePathname();
  const active = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
  const link =
    "flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 text-[15px] font-medium transition-colors lg:gap-3";

  return (
    <div className="flex lg:h-[calc(100%-3.5rem)] lg:flex-col">
      <nav
        aria-label="Admin"
        className="no-scrollbar -mx-1 flex flex-1 gap-1 overflow-x-auto px-1 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0"
      >
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            aria-current={active(i.href) ? "page" : undefined}
            className={cn(
              link,
              active(i.href)
                ? "bg-white/10 text-white"
                : "text-white/70 hover:bg-white/5 hover:text-white",
            )}
          >
            <i.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            {i.label}
            {i.href === "/admin/enquiries" && newCount > 0 && (
              <span className="bg-gold text-navy rounded-full px-2 text-xs font-bold lg:ml-auto">
                {newCount}
              </span>
            )}
          </Link>
        ))}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(link, "text-white/70 hover:bg-white/5 hover:text-white")}
        >
          <ExternalLink className="h-5 w-5" strokeWidth={1.75} aria-hidden /> View website
        </a>
      </nav>
      <div className="ml-1 shrink-0 lg:mt-4 lg:ml-0 lg:border-t lg:border-white/10 lg:pt-4">
        <p className="hidden truncate px-3 text-xs text-white/50 lg:block" title={email}>
          {email}
        </p>
        <form action={logout}>
          <button
            type="submit"
            aria-label="Sign out"
            className={cn(link, "w-full text-white/70 hover:bg-white/5 hover:text-white")}
          >
            <LogOut className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            <span className="hidden lg:inline">Sign out</span>
          </button>
        </form>
      </div>
    </div>
  );
}
