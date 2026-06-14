import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/layout/PageTransition';

export const metadata: Metadata = {
  metadataBase: new URL('https://namratathakur.design'),
  title: {
    default: 'Namrata Thakur — UI/UX & Landing Page Designer',
    template: '%s | Namrata Thakur',
  },
  description:
    'Namrata Thakur is a thoughtful UI/UX and Landing Page Designer creating visually refined, user-focused digital experiences for modern brands.',
  keywords: [
    'UI UX Designer',
    'Landing Page Designer',
    'Freelance Designer',
    'Web Design',
    'Digital Experience Design',
    'Namrata Thakur',
  ],
  authors: [{ name: 'Namrata Thakur' }],
  creator: 'Namrata Thakur',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://namratathakur.design',
    siteName: 'Namrata Thakur — Designer',
    title: 'Namrata Thakur — UI/UX & Landing Page Designer',
    description:
      'Thoughtful UI/UX and Landing Page Designer creating visually refined, user-focused digital experiences for modern brands.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Namrata Thakur — UI/UX & Landing Page Designer',
    description:
      'Thoughtful UI/UX and Landing Page Designer creating visually refined, user-focused digital experiences for modern brands.',
    creator: '@namratathakur',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
      </head>
      <body className={`${inter.variable} bg-[#FAF8F5] text-[#111111] antialiased`}>
        <Navigation />
        <PageTransition>
          <main className="page-wrapper">
            {children}
          </main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
