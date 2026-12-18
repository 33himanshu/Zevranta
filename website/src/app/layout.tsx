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
  title: 'Zevranta Technologies — Human Evaluation & AI Data Operations',
  description:
    'Zevranta Technologies recruits, screens, and prepares contributors for AI model evaluation, RLHF datasets, multimodal annotation, speech transcription, and technical QA.',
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
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
