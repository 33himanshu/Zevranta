import type { Metadata } from 'next';
import { Instrument_Sans } from 'next/font/google';
import { SITE_URL } from '@/data/zevranta';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Zevranta Technologies — Human Teams for AI Review',
  description:
    'Zevranta Technologies recruits, screens, and trains remote contributors across India for AI model evaluation, speech transcription, image review, and software QA.',
  icons: {
    icon: '/assets/zevranta-mark.svg',
    apple: '/assets/zevranta-icon.png',
  },
  openGraph: {
    title: 'Zevranta Technologies — Human Teams for AI Review',
    description:
      'Remote contributor teams across India for AI model grading, RLHF datasets, speech transcription, and software review.',
    url: SITE_URL,
    siteName: 'Zevranta Technologies',
    images: [{ url: '/images/workflow-desk.jpg' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zevranta Technologies — Human Teams for AI Review',
    description:
      'Contributor teams for model evaluation, RLHF datasets, audio transcription, image review, and software QA.',
    images: ['/images/workflow-desk.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#2E6F56] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
