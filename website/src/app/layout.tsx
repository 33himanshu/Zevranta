import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { SITE_URL } from '@/data/zevranta';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Zevranta Technologies — Human Evaluation & AI Data Operations',
  description:
    'Zevranta Technologies recruits, screens, and coordinates contributors for AI model evaluation, RLHF datasets, multimodal annotation, speech transcription, and technical QA.',
  icons: {
    icon: '/assets/zevranta-mark.svg',
    apple: '/assets/zevranta-icon.png',
  },
  openGraph: {
    title: 'Zevranta Technologies — Human Evaluation & AI Data Operations',
    description:
      'Contributor teams and quality operations for AI model grading, RLHF data, speech transcription, and software review.',
    url: SITE_URL,
    siteName: 'Zevranta Technologies',
    images: [{ url: '/images/hero-studio.jpg' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zevranta Technologies — Human Evaluation & AI Data Operations',
    description:
      'Human contributors and QA operations for AI evaluation, RLHF, speech, vision, and software tasks.',
    images: ['/images/hero-studio.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="relative min-h-[100dvh] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#34A87A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
        >
          Skip to main content
        </a>
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.025]"
        />
        {children}
      </body>
    </html>
  );
}
