"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, SITE_NAME } from "@/lib/constants";
import { EXTRA_SERVICES } from "@/lib/extraServices";

const MAIN_SERVICE_LINKS = SERVICES.map((s) => ({ href: `/${s.slug}`, label: s.title }));
const EXTRA_SERVICE_LINKS = EXTRA_SERVICES.map((s) => ({ href: `/${s.slug}`, label: s.label }));

const NAV_BEFORE = [{ href: "/", label: "Početna" }];
const NAV_AFTER = [
  { href: "/o-nama", label: "O nama" },
  { href: "/cene", label: "Cene" },
  { href: "/kontakt", label: "Kontakt" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
      fill="currentColor"
    >
      <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" />
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Zatvori sve menije pri promeni stranice
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Zatvori padajuci meni klikom van njega ili na Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const navLinkClass =
    "text-sm font-medium text-primary/80 transition hover:text-accent-dark";

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4  sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt={`${SITE_NAME} logo`}
            width={200}
            height={200}
            priority
            className="h-20 w-20"
          />
          <span className="font-heading text-base font-bold leading-tight text-primary sm:text-lg">
            HausMajstor
            <span className="block text-xs font-medium text-accent-dark sm:text-sm">
              Beograd · 0-24
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Glavni meni">
          {NAV_BEFORE.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}

          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
              className={`inline-flex items-center gap-1 ${navLinkClass}`}
            >
              Usluge
              <Chevron open={servicesOpen} />
            </button>

            {/* Panel je uvek u DOM-u (linkovi vidljivi pretrazivacima), samo je sakriven */}
            <div
              hidden={!servicesOpen}
              className="absolute left-1/2 top-full z-50 w-[34rem] -translate-x-1/2 pt-3"
            >
              <div className="grid grid-cols-2 gap-6 rounded-2xl border border-black/5 bg-white p-5 shadow-xl">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-accent-dark">
                    Hitne intervencije
                  </p>
                  <ul className="mt-3 space-y-1">
                    {MAIN_SERVICE_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="block rounded-md px-2 py-1.5 text-sm font-medium text-primary hover:bg-primary/5 hover:text-accent-dark"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-accent-dark">
                    Ostale usluge
                  </p>
                  <ul className="mt-3 space-y-1">
                    {EXTRA_SERVICE_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="block rounded-md px-2 py-1.5 text-sm font-medium text-primary hover:bg-primary/5 hover:text-accent-dark"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {NAV_AFTER.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_HREF}
            className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-primary-dark shadow-sm transition hover:bg-accent-dark hover:text-white sm:inline-flex"
          >
            📞 {PHONE_DISPLAY}
          </a>
          <button
            type="button"
            aria-label="Otvori meni"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-primary/15 text-primary lg:hidden"
          >
            <span className="sr-only">Meni</span>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-black/5 bg-white px-4 py-3 lg:hidden"
          aria-label="Mobilni meni"
        >
          <ul className="flex flex-col gap-1">
            {NAV_BEFORE.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary/5"
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary/5"
              >
                Usluge
                <Chevron open={mobileServicesOpen} />
              </button>
              {mobileServicesOpen && (
                <div className="mb-2 ml-3 border-l-2 border-accent/40 pl-3">
                  <p className="mt-1 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-dark">
                    Hitne intervencije
                  </p>
                  <ul>
                    {MAIN_SERVICE_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm text-primary hover:bg-primary/5"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-dark">
                    Ostale usluge
                  </p>
                  <ul>
                    {EXTRA_SERVICE_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm text-primary hover:bg-primary/5"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>

            {NAV_AFTER.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary/5"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={PHONE_HREF}
                className="mt-2 block rounded-md bg-accent px-3 py-2.5 text-center text-sm font-bold text-primary-dark"
              >
                📞 Pozovite: {PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
