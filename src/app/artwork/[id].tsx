import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { ActionButton, Feedback } from '../../components/Controls';
import { useArtwork } from '../../hooks/useArtwork';
import { useSettings } from '../../hooks/useSettings';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const artworkId = Number(id);
  const { art, saved, loading, busy, message, error, toggle, retry } = useArtwork(artworkId);
  const { colors } = useSettings();
  const [imageFailed, setImageFailed] = useState(false);
  return <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={{ padding: 18, paddingBottom: 42 }}>
    {loading && <Feedback text="Opening artwork…" />}
    {error && <><Feedback text={error} error />
      <ActionButton label="Try again" onPress={retry} /></>}
    {art && <>
      {(saved?.localImage || art.imageUrl) && !imageFailed ? <Image source={{ uri: saved?.localImage || art.imageUrl || '' }}
        accessibilityLabel={`Picture of ${art.title}${art.creator ? ', by ' + art.creator : ''}`}
        onError={() => setImageFailed(true)}
        resizeMode="contain" style={{ width: '100%', aspectRatio: art.aspectRatio || 1.2,
          maxHeight: 460, backgroundColor: colors.surface }} /> : <Feedback text="Picture unavailable. The artwork facts are still here." />}
      <Text style={{ color: colors.text, fontSize: 28, fontWeight: '700', marginTop: 16 }}>{art.title}</Text>
      {art.creator && <Text style={{ color: colors.text, fontSize: 20, marginTop: 8 }}>{art.creator}</Text>}
      {art.date && <Text style={{ color: colors.muted, fontSize: 18, marginTop: 8 }}>{art.date}</Text>}
      {(saved?.localImage || art.imageUrl) && <ActionButton label="View picture full screen" onPress={() =>
        router.push({ pathname: '/artwork/photo', params: { id: String(artworkId) } })} />}
      <ActionButton label={busy ? (saved ? 'Removing…' : 'Saving picture…') :
        saved ? 'Remove from saved artworks' : 'Save artwork for offline viewing'} disabled={busy} onPress={toggle} />
      {message && <Feedback text={message} />}
      {art.location && <View style={{ marginTop: 20 }}><Text style={{ color: colors.text, fontSize: 18 }}>Location: {art.location}</Text></View>}
      {art.tombstone && <Text style={{ color: colors.muted, fontSize: 17, marginTop: 14 }}>{art.tombstone}</Text>}
      <Text style={{ color: colors.muted, fontSize: 15, marginTop: 24 }}>Cleveland Museum of Art Open Access (CC0)</Text>
    </>}
  </ScrollView>;
}
