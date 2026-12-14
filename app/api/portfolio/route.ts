import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Homepage "Celebrations We've Crafted": past-event photos only (not package images).
// Files live in the public bucket under portfolio/.
export const revalidate = 300;

const bucket = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET ?? 'product-images';
const FOLDER = 'portfolio';
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;
const CACHE = { 'Cache-Control': 's-maxage=300, stale-while-revalidate=86400' };

export async function GET() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return NextResponse.json({ images: [] });

    const supabase = createClient(url, key);
    const { data: files, error } = await supabase.storage
      .from(bucket)
      .list(FOLDER, { limit: 1000, sortBy: { column: 'name', order: 'asc' } });
    if (error) throw error;

    const images = (files ?? [])
      .filter(f => f.id && IMAGE_EXT.test(f.name))
      .map(f => supabase.storage.from(bucket).getPublicUrl(`${FOLDER}/${f.name}`).data.publicUrl);

    return NextResponse.json({ images }, { headers: CACHE });
  } catch (err) {
    console.error('[api/portfolio]', err);
    return NextResponse.json({ images: [] });
  }
}
