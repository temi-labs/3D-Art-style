import type {Metadata} from 'next';
import {Anton, Inter} from 'next/font/google';
import './globals.css'; // Global styles

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const inter = Inter({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TOONHUB — 3D Character Figurines',
  description: 'Full-viewport interactive 3D character-figurine hero carousel showcase.',
  openGraph: {
    title: 'TOONHUB — 3D Character Figurines',
    description: 'Full-viewport interactive 3D character-figurine hero carousel showcase.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOONHUB — 3D Character Figurines',
    description: 'Full-viewport interactive 3D character-figurine hero carousel showcase.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
