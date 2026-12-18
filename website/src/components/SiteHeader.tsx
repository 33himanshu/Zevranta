'use client';

import { useState } from 'react';
import { FORM_URL, NAV_LINKS } from '@/data/zevranta';
import { BrandMark } from './BrandMark';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-[#FAF9F6]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-[68px] w-[min(1140px,calc(100%-2.5rem))] items-center justify-between gap-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5"
          aria-label="Zevranta Technologies Home"
        >
          <BrandMark size={30} variant="light" />
          <span className="text-[1.02rem] font-bold tracking-[-0.02em] text-[#141518]">
            Zevranta Technologies
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 text-[0.9rem] font-medium text-[#575B62] md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#141518]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center justify-center rounded-md bg-[#141518] px-4 py-2 text-[0.875rem] font-semibold text-[#FAF9F6] whitespace-nowrap transition-colors hover:bg-[#1D4ED8] sm:inline-flex"
          >
            Apply to Join
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-[#DCD8CF] bg-white md:hidden"
          >
            <span className="block h-0.5 w-4 bg-[#141518]" />
            <span className="block h-0.5 w-4 bg-[#141518]" />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="grid gap-3 border-t border-[#E5E2DC] bg-white px-5 pt-4 pb-5 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[0.95rem] font-medium text-[#3F434A] hover:text-[#141518]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex items-center justify-center rounded-md bg-[#141518] px-4 py-2.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Apply to Join
          </a>
        </div>
      ) : null}
    </header>
  );
}
