'use client';

import { useState } from 'react';
import { FORM_URL, NAV_LINKS } from '@/data/zevranta';
import { BrandMark } from './BrandMark';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 w-[min(1140px,calc(100%-2.5rem))] items-center justify-between gap-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5"
          aria-label="Zevranta Technologies Home"
        >
          <BrandMark size={28} />
          <span className="text-[0.98rem] font-semibold tracking-[-0.02em] text-zinc-50">
            Zevranta
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 text-[0.88rem] font-medium text-zinc-400 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-zinc-50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center justify-center rounded-md bg-zinc-50 px-3.5 py-2 text-[0.85rem] font-semibold text-zinc-950 whitespace-nowrap transition-colors hover:bg-zinc-200 sm:inline-flex"
          >
            Join network
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-white/15 bg-zinc-900 md:hidden"
          >
            <span className="block h-0.5 w-4 bg-zinc-200" />
            <span className="block h-0.5 w-4 bg-zinc-200" />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="grid gap-3 border-t border-white/10 bg-[#0D0D10] px-5 pt-4 pb-5 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[0.95rem] font-medium text-zinc-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex items-center justify-center rounded-md bg-zinc-50 px-4 py-2.5 text-[0.9rem] font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            Join network
          </a>
        </div>
      ) : null}
    </header>
  );
}
