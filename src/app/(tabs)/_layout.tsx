import { Tabs } from 'expo-router';
import { PixelRatio } from 'react-native';
import { useSettings } from '../../hooks/useSettings';
export default function TabLayout() {
  const { colors } = useSettings();
  return <Tabs screenOptions={{ tabBarActiveTintColor: colors.accent,
    tabBarInactiveTintColor: colors.muted, tabBarStyle: { backgroundColor: colors.surface,
      borderTopColor: colors.border, minHeight: Math.max(65, 50 * PixelRatio.getFontScale()) }, tabBarLabelStyle: { fontSize: 16, fontWeight: '700' },
    headerStyle: { backgroundColor: colors.background }, headerTintColor: colors.text }}>
    <Tabs.Screen name="index" options={{ title: 'Search', tabBarAccessibilityLabel: 'Search artworks' }} />
    <Tabs.Screen name="saved" options={{ title: 'Saved', tabBarAccessibilityLabel: 'Saved artworks' }} />
    <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarAccessibilityLabel: 'Settings' }} />
  </Tabs>;
}
