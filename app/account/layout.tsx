import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Booking | Balloons & Bliss SG',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
