'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, List, X } from '@phosphor-icons/react';
import { FORM_URL, NAV_LINKS } from '@/data/zevranta';
import { BrandMark } from './BrandMark';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          aria-label="Zevranta Technologies Home"
        >
          <BrandMark size={30} />
          <div className="flex flex-col leading-none">
            <span className="text-[1rem] font-bold tracking-tight text-slate-950">Zevranta</span>
            <span className="font-mono text-[0.62rem] font-medium tracking-wider text-slate-500 uppercase">
              Technologies
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-8 text-[0.9rem] font-medium text-slate-600 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-slate-950"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-slate-950"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center justify-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 text-[0.86rem] font-semibold text-white whitespace-nowrap transition-all hover:bg-blue-600 active:scale-[0.98] sm:inline-flex"
          >
            <span>Join Network</span>
            <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 md:hidden"
          >
            {menuOpen ? (
              <X size={18} weight="regular" aria-hidden="true" />
            ) : (
              <List size={18} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="grid gap-3 border-t border-slate-200 bg-white px-4 pt-4 pb-5 md:hidden">
          {NAV_LINKS.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-[0.95rem] font-medium text-slate-700 hover:text-slate-950"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-[0.95rem] font-medium text-slate-700 hover:text-slate-950"
              >
                {link.label}
              </a>
            )
          )}
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-[0.9rem] font-semibold text-white"
          >
            <span>Join Network</span>
            <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </header>
  );
}
