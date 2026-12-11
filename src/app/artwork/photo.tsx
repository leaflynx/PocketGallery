import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, View } from 'react-native';
import { ActionButton, Feedback } from '../../components/Controls';
import { useArtwork } from '../../hooks/useArtwork';
import { useSettings } from '../../hooks/useSettings';

export default function PhotoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { art, saved, loading, error, retry } = useArtwork(Number(id));
  const { colors } = useSettings();
  const [imageFailed, setImageFailed] = useState(false);
  const uri = saved?.localImage || art?.imageUrl;
  return <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: 12 }}>
    {loading && <Feedback text="Opening picture…" />}
    {error && <><Feedback text={error} error /><ActionButton label="Try again" onPress={retry} /></>}
    {uri && !imageFailed ? <Image source={{ uri }} resizeMode="contain" onError={() => setImageFailed(true)} accessibilityLabel={`Full-screen picture of ${art?.title || 'artwork'}`}
      style={{ width: '100%', height: '90%' }} /> : !loading && !error && <Feedback text="Picture unavailable. Go back to read the artwork facts." />}
  </View>;
}
