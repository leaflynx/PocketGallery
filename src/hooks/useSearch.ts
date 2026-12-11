import { useCallback, useEffect, useRef, useState } from 'react';
import { Artwork, PAGE_SIZE, searchArtworks } from '../api/museum';
import { getPreference, setPreference } from '../db/store';
import { useSettings } from './useSettings';

export function useSearch() {
  const { ready } = useSettings();
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Artwork[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const controller = useRef<AbortController | null>(null);
  const serial = useRef(0);
  const currentQuery = useRef('');
  const count = useRef(0);
  useEffect(() => () => { controller.current?.abort(); serial.current++; }, []);
  const run = useCallback(async (term: string, more = false) => {
    const clean = term.trim();
    if (!clean) { setError('Type a word to search for art.'); return; }
    if (more && loadingMore) return;
    controller.current?.abort();
    const signalController = new AbortController(); controller.current = signalController;
    const sequence = ++serial.current;
    setError(null); setNotice(null);
    if (more) setLoadingMore(true);
    else { currentQuery.current = clean; count.current = 0; setQuery(clean); setItems([]); setTotal(0); setLoading(true);
      // The search term is the continuation point even when the network is down.
      setPreference('lastSearch', clean).catch(() => setNotice('Search worked, but it may not be restored next time.'));
    }
    try {
      const page = await searchArtworks(clean, more ? count.current : 0, signalController.signal);
      if (sequence !== serial.current) return;
      setTotal(page.total);
      count.current += page.items.length;
      if (more && page.items.length === 0) setTotal(count.current);
      setItems(previous => more ? [...previous, ...page.items] : page.items);
    } catch (e) {
      if (sequence !== serial.current || signalController.signal.aborted) return;
      setError(more ? 'Could not load more. Check your connection and try again.' :
        'Could not search right now. Check your connection and try again.');
    } finally {
      if (sequence === serial.current) { setLoading(false); setLoadingMore(false); }
    }
  }, [loadingMore]);
  useEffect(() => {
    if (!ready) return;
    let active = true;
    getPreference('lastSearch').then(last => {
      if (active && last && !currentQuery.current) { setInput(last); run(last); }
    }).catch(() => { if (active) setNotice('Could not restore the last search. You can search again.'); });
    return () => { active = false; };
  }, [ready, run]);
  return { input, setInput, query, items, total, loading, loadingMore, error, notice,
    search: () => run(input), retry: () => run(currentQuery.current || input),
    loadMore: () => run(currentQuery.current, true), hasMore: items.length < total && items.length > 0 };
}
