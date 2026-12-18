import type { Metadata } from 'next';
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SITE_URL } from '@/data/zevranta';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Zevranta Technologies — Human Intelligence & AI Data Operations',
  description:
    'Zevranta Technologies delivers AI model evaluation, RLHF & SFT training data, multimodal annotation, AI quality assurance, and research workflows.',
  icons: {
    icon: '/assets/zevranta-mark.svg',
    apple: '/assets/zevranta-icon.png',
  },
  openGraph: {
    title: 'Zevranta Technologies — Human Intelligence & AI Data Operations',
    description:
      'Powering AI model evaluation, RLHF & SFT training data, multimodal annotation, and quality assurance at scale.',
    url: SITE_URL,
    siteName: 'Zevranta Technologies',
    images: [{ url: '/assets/zevranta-logo-horizontal.png' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zevranta Technologies — Human Intelligence & AI Data Operations',
    description:
      'AI model evaluation, RLHF & SFT training data, multimodal labelling, and research operations.',
    images: ['/assets/zevranta-logo-horizontal.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
