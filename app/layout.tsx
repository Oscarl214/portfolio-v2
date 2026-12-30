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
  title: 'Oscar Leal | Marketing Technology Developer',
  description:
    'I connect email, customer data and web tools so marketing teams can launch faster and reach the right customers. Experience at Capital One, Abercrombie & Fitch and Oracle.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.osworld.dev',
    siteName: 'Oscar Leal',
    title: 'Oscar Leal | Marketing Technology Developer',
    description:
      'I connect email, customer data and web tools so marketing teams can launch faster and reach the right customers. Experience at Capital One, Abercrombie & Fitch and Oracle.',
    images: [
      {
        url: '/oscar-mountains.jpg',
        width: 1200,
        height: 800,
        alt: 'Oscar Leal standing in front of sunlit mountain peaks',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oscar Leal | Marketing Technology Developer',
    description:
      'I connect email, customer data and web tools so marketing teams can launch faster and reach the right customers.',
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-alpine-gold focus:text-alpine-obsidian focus:font-semibold focus:text-sm focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Toaster position="top-center" toastOptions={{ duration: 5000 }} />
        <QueryProvider>
          <Providers>
            <Navigation />
            <main id="main-content" className="min-h-screen">
              {children}
            </main>
            <Footer />
          </Providers>
        </QueryProvider>
      </body>
    </html>
  );
}
