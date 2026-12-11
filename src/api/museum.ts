const BASE = 'https://openaccess-api.clevelandart.org/api/artworks/';
export const PAGE_SIZE = 12;

type RawArtwork = {
  id: number; title?: string | null; creators?: { description?: string }[] | null;
  images?: { web?: { url?: string; width?: string; height?: string } } | null;
  creation_date?: string | null; current_location?: string | null;
  tombstone?: string | null; url?: string | null;
};
export type Artwork = {
  id: number; title: string; creator: string | null; imageUrl: string | null;
  aspectRatio: number | null; date: string | null; location: string | null;
  tombstone: string | null; museumUrl: string | null;
};
function mapArtwork(a: RawArtwork): Artwork {
  const web = a.images?.web;
  const ratio = Number(web?.width) / Number(web?.height);
  return {
    id: a.id, title: a.title || 'Untitled', creator: a.creators?.[0]?.description || null,
    imageUrl: web?.url || null, aspectRatio: Number.isFinite(ratio) && ratio > 0 ? ratio : null,
    date: a.creation_date || null, location: a.current_location || null,
    tombstone: a.tombstone || null, museumUrl: a.url || null,
  };
}
async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Museum unavailable');
  return response.json() as Promise<T>;
}
export async function searchArtworks(query: string, skip: number, signal?: AbortSignal) {
  const params = new URLSearchParams({ q: query, has_image: '1', cc0: '1',
    limit: String(PAGE_SIZE), skip: String(skip),
    fields: 'id,title,creators,images,creation_date,current_location,tombstone,url' });
  const json = await request<{ info: { total: number }; data: RawArtwork[] }>(BASE + '?' + params, signal);
  return { total: json.info.total, items: json.data.map(mapArtwork) };
}
export async function getArtwork(id: number, signal?: AbortSignal) {
  const json = await request<{ data: RawArtwork }>(BASE + id, signal);
  return mapArtwork(json.data);
}
