'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, List, X } from '@phosphor-icons/react';
import { FORM_URL, NAV_LINKS } from '@/data/zevranta';
import { BrandMark } from './BrandMark';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-white/[0.08] bg-black/75 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          aria-label="Zevranta Technologies Home"
        >
          <BrandMark size={28} variant="dark" />
          <span className="text-[1.02rem] font-semibold tracking-[-0.02em] text-white">
            zevranta
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 text-[0.86rem] font-medium text-zinc-400 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="scale-btn-primary hidden items-center justify-center gap-1.5 rounded-md px-3.5 py-1.5 text-[0.82rem] font-medium text-white whitespace-nowrap transition-all active:scale-[0.98] sm:inline-flex"
          >
            <span>Join Network</span>
            <ArrowRight size={13} weight="bold" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/[0.04] text-zinc-200 md:hidden"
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
        <div className="grid gap-3 border-t border-white/10 bg-[#07060b]/95 px-4 pt-4 pb-5 backdrop-blur-xl md:hidden">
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
            className="scale-btn-primary mt-1 inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-[0.9rem] font-medium text-white"
          >
            <span>Join Network</span>
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </header>
  );
}
