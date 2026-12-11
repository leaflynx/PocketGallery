import { useCallback, useState } from 'react';
import { useFocusEffect, router } from 'expo-router';
import { FlatList, Image, Pressable, Text, View } from 'react-native';
import { listSaved, SavedWork } from '../../db/store';
import { ActionButton, Feedback } from '../../components/Controls';
import { useSettings } from '../../hooks/useSettings';

export default function SavedScreen() {
  const { colors } = useSettings();
  const [works, setWorks] = useState<SavedWork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const refresh = useCallback(async () => {
    setLoading(true); setError(false);
    try { setWorks(await listSaved()); } catch { setError(true); }
    finally { setLoading(false); }
  }, []);
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  return <FlatList style={{ backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}
    data={works} keyExtractor={item => String(item.id)} renderItem={({ item }) =>
      <Pressable onPress={() => router.push({ pathname: '/artwork/[id]', params: { id: String(item.id) } })}
        accessibilityRole="button" accessibilityLabel={`Open saved artwork ${item.title}`}
        style={{ borderColor: colors.border, backgroundColor: colors.surface, borderWidth: 1,
          borderRadius: 10, padding: 14, marginBottom: 14, minHeight: 80 }}>
        {item.localImage && <Image source={{ uri: item.localImage }} accessibilityLabel={`Saved image: ${item.title}`}
          style={{ width: '100%', height: 190, marginBottom: 12 }} resizeMode="contain" />}
        <Text style={{ color: colors.text, fontSize: 21, fontWeight: '700' }}>{item.title}</Text>
        <Text style={{ color: colors.muted, fontSize: 17 }}>{item.creator || 'Artist unknown'}</Text>
      </Pressable>}
    ListHeaderComponent={<Text style={{ color: colors.text, fontSize: 24, fontWeight: '700', marginBottom: 16 }}>Saved artworks</Text>}
    ListEmptyComponent={loading ? <Feedback text="Opening saved artworks…" /> : error ?
      <><Feedback text="Could not open saved artworks." error /><ActionButton label="Try again" onPress={refresh} /></> :
      <Feedback text="Nothing saved yet. Search for art and tap Save artwork." />} />;
}
