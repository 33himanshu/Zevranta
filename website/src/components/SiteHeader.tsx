'use client';

import { useState } from 'react';
import { FORM_URL, NAV_LINKS } from '@/data/zevranta';
import { BrandMark } from './BrandMark';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[72px] w-[min(1160px,calc(100%-2.5rem))] items-center justify-between gap-6">
        <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Zevranta Technologies Home">
          <BrandMark size={32} variant="light" />
          <div className="flex flex-col leading-[1.05]">
            <span className="text-[1.05rem] font-extrabold tracking-[-0.02em] text-[#0b1120]">
              Zevranta
            </span>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-slate-500">
              Technologies
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-[0.92rem] font-medium text-slate-600 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#0b1120]"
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
            className="hidden items-center justify-center gap-1.5 rounded-lg bg-[#0b1120] px-4 py-2.5 text-[0.9rem] font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-700 sm:inline-flex"
          >
            Join Network
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex h-[38px] w-[38px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-lg border border-slate-200 bg-white lg:hidden"
          >
            <span className="block h-0.5 w-[18px] bg-[#0b1120]" />
            <span className="block h-0.5 w-[18px] bg-[#0b1120]" />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="grid gap-3 border-t border-slate-200 bg-white px-5 pt-4 pb-5 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[0.95rem] font-medium text-slate-700 hover:text-[#0b1120]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0b1120] px-4 py-2.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Join Network →
          </a>
        </div>
      ) : null}
    </header>
  );
}
