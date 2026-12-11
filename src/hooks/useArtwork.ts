import { useCallback, useEffect, useState } from 'react';
import { Artwork, getArtwork } from '../api/museum';
import { findSaved, SavedWork, removeWork, saveWork } from '../db/store';

export function useArtwork(id: number) {
  const [art, setArt] = useState<Artwork | null>(null);
  const [saved, setSaved] = useState<SavedWork | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);
  useEffect(() => {
    if (!Number.isSafeInteger(id) || id <= 0) { setLoading(false); setError('This artwork could not be opened.'); return; }
    let active = true;
    const controller = new AbortController();
    setLoading(true); setError(null);
    async function load() {
      try {
        const local = await findSaved(id);
        if (!active) return;
        if (local) {
          setSaved(local);
          setArt({ id: local.id, title: local.title, creator: local.creator,
            imageUrl: local.imageUrl, aspectRatio: local.aspectRatio, date: local.date,
            location: local.location, tombstone: local.tombstone, museumUrl: local.museumUrl });
        } else {
          setSaved(null);
          setArt(await getArtwork(id, controller.signal));
        }
      } catch {
        if (active && !controller.signal.aborted) setError('Could not open this artwork. Check your connection and try again.');
      } finally { if (active) setLoading(false); }
    }
    load();
    return () => { active = false; controller.abort(); };
  }, [id, version]);
  const toggle = useCallback(async () => {
    if (!art || busy) return;
    setBusy(true); setError(null); setMessage(null);
    try {
      if (saved) { await removeWork(id); setSaved(null); setMessage('Removed from saved artworks.'); }
      else { await saveWork(art); setSaved(await findSaved(id)); setMessage('Saved for offline viewing.'); }
    } catch { setError(saved ? 'Could not remove this artwork. Try again.' :
      'Could not save this artwork and picture. Check your connection and try again.'); }
    finally { setBusy(false); }
  }, [art, busy, id, saved]);
  return { art, saved, loading, busy, message, error, toggle, retry: () => setVersion(v => v + 1) };
}
