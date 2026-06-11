import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Bineric',
    template: '%s | Bineric',
  },

  description:
    'Access Bineric Lynx and other AI models through a single API. Build powerful applications with European AI infrastructure.',

  icons: {
    icon: [{ url: '/logo.png', type: 'image/webp' }, { url: '/favicon.ico' }],
    shortcut: '/logo.png',
    apple: '/logo.png',
  },

  openGraph: {
    title: 'Bineric',
    description:
      'Access Bineric Lynx and other AI models through a single API.',
    url: 'https://bineric.com',
    siteName: 'Bineric',
    images: [
      {
        url: '/logo.webp',
        width: 1200,
        height: 630,
        alt: 'Bineric',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Bineric',
    description:
      'Access Bineric Lynx and other AI models through a single API.',
    images: ['/logo.webp'],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
