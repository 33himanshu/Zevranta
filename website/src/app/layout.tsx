import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SITE_URL } from '@/data/zevranta';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Zevranta Technologies — AI Data & Evaluation Operations',
  description:
    'Zevranta Technologies recruits, trains, and coordinates human contributors for AI model evaluation, RLHF datasets, multimodal annotation, speech transcription, and technical QA.',
  icons: {
    icon: '/assets/zevranta-mark.svg',
    apple: '/assets/zevranta-icon.png',
  },
  openGraph: {
    title: 'Zevranta Technologies — AI Data & Evaluation Operations',
    description:
      'Human contributors and structured QA operations for AI evaluation, RLHF data, speech transcription, and software research.',
    url: SITE_URL,
    siteName: 'Zevranta Technologies',
    images: [{ url: '/assets/zevranta-logo-horizontal.png' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zevranta Technologies — AI Data & Evaluation Operations',
    description:
      'Human contributors and structured QA operations for AI evaluation, RLHF, multimodal labelling, and technical review.',
    images: ['/assets/zevranta-logo-horizontal.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
