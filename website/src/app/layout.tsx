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
  title: 'Zevranta Technologies — AI Data Evaluation & Contributor Network',
  description:
    'Zevranta Technologies recruits, screens, and trains contributor teams across India for AI model evaluation, RLHF datasets, multilingual speech ASR, visual annotation, and software QA.',
  icons: {
    icon: '/assets/zevranta-mark.svg',
    apple: '/assets/zevranta-icon.png',
  },
  openGraph: {
    title: 'Zevranta Technologies — AI Data Evaluation & Contributor Network',
    description:
      'Human evaluation, RLHF datasets, speech transcription, and technical QA built in India.',
    url: SITE_URL,
    siteName: 'Zevranta Technologies',
    images: [{ url: '/images/workflow-desk.jpg' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zevranta Technologies — AI Data Evaluation & Contributor Network',
    description:
      'Human evaluation, RLHF datasets, speech transcription, and technical QA built in India.',
    images: ['/images/workflow-desk.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="min-h-[100dvh] bg-black font-sans text-zinc-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
