import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://eternalbloom.love'),
  title: { default: 'EternalBloom — flowers that keep on blooming', template: '%s | EternalBloom' },
  description: 'Make an illustrated digital flower arrangement, add a note, and share it with someone anywhere.',
  applicationName: 'EternalBloom',
  openGraph: { type: 'website', siteName: 'EternalBloom', title: 'EternalBloom — flowers that keep on blooming', description: 'Make an illustrated digital flower arrangement, add a note, and share it with someone anywhere.' },
  twitter: { card: 'summary_large_image', title: 'EternalBloom — flowers that keep on blooming', description: 'Make and share a digital flower arrangement.' },
};

export const viewport: Viewport = { themeColor: '#eaf5fa', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
