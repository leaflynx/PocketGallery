import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { SettingsProvider, useSettings } from '../hooks/useSettings';
import { ActionButton, Feedback } from '../components/Controls';

function Content() {
  const { ready, problem, retry, colors, highContrast } = useSettings();
  if (!ready) return <View style={{ flex: 1, backgroundColor: colors.background,
    justifyContent: 'center', padding: 24 }}>
    {problem ? <><Feedback text={problem} error /><ActionButton label="Try again" onPress={retry} /></> :
      <><ActivityIndicator color={colors.accent} /><Feedback text="Opening your gallery…" /></>}
  </View>;
  return <><StatusBar style={highContrast ? 'light' : 'dark'} />
    <Stack screenOptions={{ headerStyle: { backgroundColor: colors.background },
      headerTintColor: colors.text, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="artwork/[id]" options={{ title: 'Artwork' }} />
      <Stack.Screen name="artwork/photo" options={{ title: 'Picture', presentation: 'modal' }} />
    </Stack></>;
}
export default function RootLayout() {
  return <SettingsProvider><Content /></SettingsProvider>;
}
