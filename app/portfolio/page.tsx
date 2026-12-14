import type { Metadata } from 'next';
import Link from 'next/link';
import SiteNav from '../../src/components/site-nav';
import SiteFooter from '../../src/components/site-footer';
import { listPortfolio, type PortfolioImage } from '../../src/portfolio/list';
import PortfolioGrid from './portfolio-grid';
import './portfolio.css';

export const metadata: Metadata = {
  title: 'Our Work | Balloons & Bliss SG',
  description: 'Every celebration we have styled: baby showers, 100 days, first birthdays, themed parties and corporate events across Singapore.',
  alternates: { canonical: '/portfolio' },
};

export const revalidate = 300;

export default async function PortfolioPage() {
  let images: PortfolioImage[] = [];
  try { images = await listPortfolio(); } catch (error) { console.error('[portfolio]', error); }

  return (
    <main className="shell portfolio-shell">
      <SiteNav />
      <header className="page-header portfolio-header">
        <p className="eyebrow">Our portfolio</p>
        <h1>Celebrations we&apos;ve crafted</h1>
        <p className="lede">{images.length > 0 ? `All ${images.length} setups we've styled for families and companies across Singapore. Tap any photo to see it in full.` : 'Our latest setups are on their way.'}</p>
      </header>
      {images.length > 0 && <PortfolioGrid images={images} />}
      <section className="closing-note"><p className="eyebrow">Love what you see?</p><h2>Let&apos;s style your celebration next.</h2><Link className="button" href="/booking">Start a booking enquiry →</Link></section>
      <SiteFooter />
    </main>
  );
}
