"use client";

import Link from "next/link";
import { useState } from "react";
import { contato } from "@/data/contato";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/pastores", label: "Pastores" },
  { href: "/departamentos", label: "Departamentos" },
  { href: "/agenda", label: "Agenda" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <div className="container-app flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-gradient text-white font-display text-lg font-bold">
            N
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Igreja do Nazareno
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-black/70 transition hover:text-black hover:bg-brand-purple-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 pl-3 border-l border-black/10">
            <a
              href={contato.redes.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da igreja"
              className="grid h-9 w-9 place-items-center rounded-full text-black/60 transition hover:bg-brand-purple-50 hover:text-brand-purple-700"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={contato.redes.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Canal da igreja no YouTube"
              className="grid h-9 w-9 place-items-center rounded-full text-black/60 transition hover:bg-brand-purple-50 hover:text-brand-purple-700"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.4-4.8ZM10 15.02V8.98L15.2 12 10 15.02Z" />
              </svg>
            </a>
          </div>
        </div>

        <button
          type="button"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-5 bg-black transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-black transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-black transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-black/5 bg-white">
          <div className="container-app flex flex-col py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-black/80 hover:bg-brand-purple-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 px-3 py-3 border-t border-black/5 mt-1">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50">
                Siga-nos
              </span>
              <a
                href={contato.redes.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da igreja"
                className="ml-auto grid h-9 w-9 place-items-center rounded-full text-black/70 hover:bg-brand-purple-50 hover:text-brand-purple-700"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={contato.redes.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Canal da igreja no YouTube"
                className="grid h-9 w-9 place-items-center rounded-full text-black/70 hover:bg-brand-purple-50 hover:text-brand-purple-700"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.4-4.8ZM10 15.02V8.98L15.2 12 10 15.02Z" />
                </svg>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
