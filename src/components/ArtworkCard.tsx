import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { Artwork } from '../api/museum';
import { useSettings } from '../hooks/useSettings';

export function ArtworkCard({ artwork, onPress }: { artwork: Artwork; onPress: () => void }) {
  const { colors, dataSaver } = useSettings();
  const [showImage, setShowImage] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  return <View style={{ backgroundColor: colors.surface, borderColor: colors.border,
    borderWidth: 1, borderRadius: 12, marginBottom: 14, overflow: 'hidden' }}>
    {artwork.imageUrl && (!dataSaver || showImage) && !imageFailed ?
      <Image source={{ uri: artwork.imageUrl }} resizeMode="cover" onError={() => setImageFailed(true)} accessibilityLabel={`Artwork image: ${artwork.title}${artwork.creator ? ', by ' + artwork.creator : ''}`}
        style={{ width: '100%', height: 190 }} /> : imageFailed ?
      <Text style={{ color: colors.muted, fontSize: 17, padding: 16 }}>Picture could not load. The artwork details are still available.</Text> : dataSaver && artwork.imageUrl ?
      <Pressable onPress={() => setShowImage(true)} accessibilityRole="button"
        accessibilityLabel={`Load picture of ${artwork.title}`} style={{ minHeight: 70, justifyContent: 'center', padding: 16 }}>
        <Text style={{ color: colors.accent, fontSize: 18, fontWeight: '700' }}>Load this picture</Text>
      </Pressable> : null}
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${artwork.title}${artwork.creator ? ', by ' + artwork.creator : ''}`}
      onPress={onPress} style={{ padding: 16, minHeight: 72 }}>
      <Text style={{ color: colors.text, fontSize: 21, fontWeight: '700' }}>{artwork.title}</Text>
      <Text style={{ color: colors.muted, fontSize: 17, marginTop: 5 }}>{artwork.creator || 'Artist unknown'}</Text>
    </Pressable>
  </View>;
}
