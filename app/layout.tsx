import type { Metadata } from 'next';
import './globals.css';

// TODO: replace with the real deployed URL once the site is live.
const siteUrl = 'https://yuvrajsingh.vercel.app';
const title = 'Yuvraj Singh - Full Stack Developer';
const description =
  'Portfolio of Yuvraj Singh - Full Stack Developer specializing in React, Next.js, and modern web technologies';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ['Yuvraj Singh', 'Full Stack Developer', 'React', 'Next.js', 'TypeScript', 'Portfolio'],
  authors: [{ name: 'Yuvraj Singh' }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Yuvraj Singh',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}