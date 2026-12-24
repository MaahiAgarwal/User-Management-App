"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/users", label: "Users" },
  { href: "/faqs", label: "FAQs" },
  { href: "/dashboard", label: "Dashboard" },
] as const;

function NavigationLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="flex flex-wrap items-center gap-1 text-sm font-medium text-slate-600"
    >
      {LINKS.map(({ href, label }) => {
        const isCurrent = pathname
          ? href === "/"
            ? pathname === href
            : pathname.startsWith(href)
          : false;

        return (
          <Link
            key={href}
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            className={`rounded-lg px-3 py-2 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
              isCurrent
                ? "bg-very-light-red text-slate-900 shadow-xs"
                : "hover:bg-very-light-green hover:text-slate-900"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function ActiveNavigationLinks() {
  return <NavigationLinks pathname={usePathname()} />;
}

export default function PrimaryNavigation() {
  return (
    <Suspense fallback={<NavigationLinks pathname={null} />}>
      <ActiveNavigationLinks />
    </Suspense>
  );
}
