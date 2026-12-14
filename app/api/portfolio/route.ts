import { NextResponse } from 'next/server';
import { listPortfolio } from '../../../src/portfolio/list';

// Homepage "Celebrations We've Crafted" and /portfolio: past-event photos only.
export const revalidate = 300;

const CACHE = { 'Cache-Control': 's-maxage=300, stale-while-revalidate=86400' };

export async function GET() {
  try {
    const images = (await listPortfolio()).map((image) => image.url);
    return NextResponse.json({ images }, { headers: CACHE });
  } catch (err) {
    console.error('[api/portfolio]', err);
    return NextResponse.json({ images: [] });
  }
}
