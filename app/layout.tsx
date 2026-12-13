import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.balloonsandblisssg.com'),
  title: 'Balloons & Bliss SG',
  description: 'Custom balloon decoration and event styling for birthdays, baby showers and celebrations across Singapore. Setup and delivery included.',
  icons: {
    icon: '/favicon.ico',
    apple: '/logo.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG">
      <body>{children}</body>
    </html>
  );
}
