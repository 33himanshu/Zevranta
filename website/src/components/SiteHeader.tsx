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
      className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          aria-label="Zevranta Technologies Home"
        >
          <BrandMark size={28} />
          <div className="flex flex-col leading-none">
            <span className="text-[0.98rem] font-semibold tracking-tight text-zinc-50">
              Zevranta
            </span>
            <span className="font-mono text-[0.64rem] tracking-wider text-zinc-400">
              Technologies
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-8 text-[0.88rem] font-medium text-zinc-400 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-zinc-50"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-zinc-50"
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
            className="hidden items-center justify-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-[0.85rem] font-semibold text-zinc-950 whitespace-nowrap transition-all hover:bg-zinc-200 active:scale-[0.98] sm:inline-flex"
          >
            <span>Join Network</span>
            <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-zinc-900 text-zinc-200 md:hidden"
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
        <div className="grid gap-3 border-t border-white/10 bg-[#0D0D11] px-4 pt-4 pb-5 md:hidden">
          {NAV_LINKS.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-[0.95rem] font-medium text-zinc-300 hover:text-white"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-[0.95rem] font-medium text-zinc-300 hover:text-white"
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
            className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2.5 text-[0.9rem] font-semibold text-zinc-950"
          >
            <span>Join Network</span>
            <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </header>
  );
}
