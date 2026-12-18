"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BadgeDollarSign,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  ClipboardList,
  FileSignature,
  FileText,
  LayoutGrid,
  Library,
  LogIn,
  Menu,
  MessageCircle,
  Newspaper,
  Percent,
  ReceiptText,
  Tags,
  Truck,
  Type,
  UserPlus,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { CLIENT_LOGIN_URL, CLIENT_SIGNUP_URL } from "@/lib/urls";
import { DropdownIcon } from "./dropdown-icon";
import { freeToolGroups } from "./free-tools";

/**
 * Ported from the customer application's PublicSiteLayout header.
 *
 * Interactive, so this is the one client component in the public chrome: it
 * holds the mobile menu state and reads the pathname for the active link.
 * react-router's NavLink became an explicit pathname comparison, and the
 * login/signup buttons now cross the origin to the client application.
 */

/**
 * Home is the logo, so it is deliberately not a menu item - an "/" entry would
 * also match every route under the prefix test below.
 */
const publicNavigation = [
  { label: "Nos clients", href: "/nos-clients", icon: Building2 },
  { label: "Tarifs", href: "/pricing", icon: BadgeDollarSign },
  { label: "Blog", href: "/blog", icon: Newspaper },
  { label: "Fonctionnalités", href: "/features", icon: LayoutGrid },
  { label: "Outils gratuits", href: null, icon: Calculator },
  { label: "Ressources utiles", href: "/resources", icon: Library },
  { label: "Contactez-nous", href: "/contact", icon: MessageCircle },
];

/** A section stays active on its nested routes, e.g. /blog/some-article. */
function isSectionActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const toolIcons = {
  invoice: FileText, quote: FileSignature, delivery: Truck, order: ClipboardList,
  tax: Percent, withholding: ReceiptText, margin: ChartNoAxesCombined, price: Tags, words: Type,
};

function ToolsMenu({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const menu = React.useRef<HTMLDetailsElement>(null);
  const active = freeToolGroups.some(({ tools }) => tools.some(({ href }) => pathname === href));

  React.useEffect(() => {
    function closeOutside(event: PointerEvent) {
      const node = menu.current;
      if (node?.open && !node.contains(event.target as Node)) node.open = false;
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <details ref={menu} className="group relative xl:static"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className={cn(
        "flex cursor-pointer list-none items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring group-open:bg-blue-50 group-open:text-primary xl:gap-1 xl:px-2 xl:py-2 [&::-webkit-details-marker]:hidden",
        active && "bg-blue-50 text-primary",
      )}>
        <Calculator className="size-4 xl:hidden" aria-hidden="true" />
        Outils gratuits
        <DropdownIcon className="ml-auto size-4 shrink-0 group-open:rotate-180" />
      </summary>
      <div data-scroll-local className="mt-2 rounded-2xl bg-gradient-to-br from-[#103e72] via-[#0b2d55] to-[#081f3a] p-4 whitespace-normal text-white sm:p-6 xl:absolute xl:inset-x-6 xl:top-full xl:mx-auto xl:mt-0 xl:max-h-[calc(100dvh-6rem)] xl:max-w-[82rem] xl:overflow-y-auto xl:overscroll-contain xl:rounded-t-none xl:p-8 xl:shadow-2xl xl:shadow-blue-950/25">
        <div className="grid gap-6 xl:grid-cols-2 xl:gap-0">
          {freeToolGroups.map(({ label, tools }, index) => (
            <div key={label} className="first:xl:pr-7 last:border-t last:border-white/15 last:pt-6 xl:last:border-t-0 xl:last:border-l xl:last:pt-0 xl:last:pl-7">
              <p className="mb-3 flex items-center gap-3 px-2 text-xs font-bold uppercase tracking-[0.12em] text-blue-100">
                {label}
                <span className="h-px flex-1 bg-white/15" />
              </p>
              <div className="grid gap-1 sm:grid-cols-2">
                {tools.map(({ href, title, kind, description }) => {
                  const Icon = toolIcons[kind];
                  return (
                    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
                      className="group/tool flex items-start gap-3 rounded-xl p-2 text-white transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:ring-2 focus-visible:ring-sky-300 aria-[current=page]:bg-white/15 sm:p-3 sm:last:odd:col-span-2"
                      onClick={() => {
                        if (menu.current) menu.current.open = false;
                        onNavigate?.();
                      }}
                    >
                      <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", index === 0 ? "bg-sky-400/15 text-sky-200" : "bg-teal-400/15 text-teal-200")}>
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="text-sm font-semibold">{title}</span>
                        <span className="mt-1 block text-xs leading-5 text-blue-100/90">{description}</span>
                      </span>
                      <ArrowUpRight aria-hidden="true" className="mt-1 ml-auto size-4 shrink-0 text-sky-200 opacity-0 group-hover/tool:opacity-100 group-focus-visible/tool:opacity-100" />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}

export function PublicSiteHeader() {
  const pathname = usePathname();
  const [mobileNavigationOpen, setMobileNavigationOpen] = React.useState(false);

  // Closing on navigation, as the router-based effect did before. Adjusted
  // during render rather than in an effect: the menu must already be closed in
  // the same commit that paints the new route, and an effect would both render
  // it open for a frame and trip react-hooks/set-state-in-effect.
  const [renderedPathname, setRenderedPathname] = React.useState(pathname);
  if (pathname !== renderedPathname) {
    setRenderedPathname(pathname);
    setMobileNavigationOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 shadow-sm shadow-slate-900/[0.03] backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[86rem] items-center justify-between gap-3 px-5 sm:px-8 lg:h-18">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Facturance Plus — Accueil"
        >
          <Image
            src="/facturance-plus-logo.svg"
            alt="Facturance Plus"
            width={220}
            height={40}
            priority
            className="h-10 w-auto max-w-[220px] shrink-0 object-contain xl:max-w-[180px] 2xl:max-w-[220px]"
          />
        </Link>

        <nav
          className="hidden items-center gap-1 whitespace-nowrap xl:flex"
          aria-label="Navigation publique"
        >
          {publicNavigation.map(({ label, href }) => {
            if (!href) return <ToolsMenu key={label} />;
            const isActive = isSectionActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "rounded-md px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive && "bg-blue-50 text-primary",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <Button asChild variant="outline">
            <a href={CLIENT_LOGIN_URL}>
              <LogIn />
              Se connecter
            </a>
          </Button>
          <Button asChild>
            <a href={CLIENT_SIGNUP_URL}>
              <UserPlus />
              Essai gratuit
            </a>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="xl:hidden"
          aria-expanded={mobileNavigationOpen}
          aria-controls="public-mobile-navigation"
          aria-label={
            mobileNavigationOpen
              ? "Fermer le menu de navigation"
              : "Ouvrir le menu de navigation"
          }
          onClick={() => setMobileNavigationOpen((current) => !current)}
        >
          {mobileNavigationOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {mobileNavigationOpen && (
        <div
          id="public-mobile-navigation"
          data-scroll-local
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t bg-white px-5 py-4 xl:hidden"
        >
          <nav
            className="mx-auto grid max-w-7xl gap-1"
            aria-label="Navigation publique mobile"
          >
            {publicNavigation.map(({ label, href, icon: Icon }) => {
              if (!href) return <ToolsMenu key={label} onNavigate={() => setMobileNavigationOpen(false)} />;
              const isActive = isSectionActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-primary",
                    isActive && "bg-blue-50 text-primary",
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </Link>
              );
            })}
            <div className="mt-3 grid gap-2 border-t pt-4 sm:grid-cols-2">
              <Button asChild variant="outline">
                <a href={CLIENT_LOGIN_URL}>
                  <LogIn />
                  Se connecter
                </a>
              </Button>
              <Button asChild>
                <a href={CLIENT_SIGNUP_URL}>
                  <UserPlus />
                  Essai gratuit
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
