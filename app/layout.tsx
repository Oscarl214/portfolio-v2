import type { Metadata, Viewport } from 'next';
import './globals.css';
import Providers from './providers';
import {
  Plus_Jakarta_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from 'next/font/google';
import Navigation from './componenets/navbar';
import Footer from './componenets/footer';
import { Toaster } from 'react-hot-toast';
import QueryProvider from './queryprovider';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  adjustFontFallback: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.osworld.dev'),
  title: 'Oscar Leal | Front-End & Growth Engineer',
  description:
    'Portfolio of Oscar Leal, a Front-End & Growth-Focused Developer in Dallas, TX spanning B2B financial services at Capital One, B2C retail at Abercrombie & Fitch, Oracle partner marketing, and conversion-focused Next.js web builds.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.osworld.dev',
    siteName: 'Oscar Leal',
    title: 'Oscar Leal | Front-End & Growth Engineer',
    description:
      'Building scalable B2B & B2C digital campaigns, lifecycle systems, and conversion-focused Next.js web experiences across Capital One, Abercrombie & Fitch, and Oracle.',
    images: [
      {
        url: '/oscar-mountains.jpg',
        width: 1200,
        height: 800,
        alt: 'Oscar Leal in the mountains',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oscar Leal | Front-End & Growth Engineer',
    description:
      'Front-End & Growth Engineer across B2B financial services, B2C retail lifecycle systems, and Next.js web platforms.',
    images: ['/oscar-mountains.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans bg-alpine-obsidian text-alpine-cream antialiased selection:bg-alpine-gold/30 selection:text-alpine-cream">
        <Toaster position="top-center" toastOptions={{ duration: 5000 }} />
        <QueryProvider>
          <Providers>
            <Navigation />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </Providers>
        </QueryProvider>
      </body>
    </html>
  );
}
