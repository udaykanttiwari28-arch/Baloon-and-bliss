import { createClient } from '@supabase/supabase-js';

// Past-event photos (not package images) live in the public bucket under portfolio/.
const bucket = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET ?? 'product-images';
const FOLDER = 'portfolio';
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;

export type PortfolioImage = { name: string; url: string; label: string };

// "frozen-3.jpg" -> "Frozen"; generic "celebration-12.jpg" -> ''
export function labelFor(name: string) {
  const base = name.replace(IMAGE_EXT, '').replace(/-\d+$/, '');
  if (/^celebration$/i.test(base)) return '';
  return base.split('-').map((w) => (/^\d/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}

export async function listPortfolio(): Promise<PortfolioImage[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  const supabase = createClient(url, key);
  const { data: files, error } = await supabase.storage.from(bucket).list(FOLDER, { limit: 1000, sortBy: { column: 'name', order: 'asc' } });
  if (error) throw error;
  return (files ?? [])
    .filter((f) => f.id && IMAGE_EXT.test(f.name))
    .map((f) => ({ name: f.name, url: supabase.storage.from(bucket).getPublicUrl(`${FOLDER}/${f.name}`).data.publicUrl, label: labelFor(f.name) }));
}
