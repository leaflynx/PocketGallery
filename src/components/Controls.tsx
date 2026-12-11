import { Pressable, Text, View } from 'react-native';
import { useSettings } from '../hooks/useSettings';

export function ActionButton({ label, onPress, disabled = false }: {
  label: string; onPress: () => void; disabled?: boolean;
}) {
  const { colors } = useSettings();
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }}
    disabled={disabled} onPress={onPress} style={{ backgroundColor: colors.accent,
      minHeight: 52, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 12,
      justifyContent: 'center', alignItems: 'center', opacity: disabled ? 0.6 : 1, marginVertical: 5 }}>
    <Text style={{ color: colors.buttonText, fontSize: 18, fontWeight: '700', textAlign: 'center' }}>{label}</Text>
  </Pressable>;
}
export function Feedback({ text, error = false }: { text: string; error?: boolean }) {
  const { colors } = useSettings();
  return <View accessibilityLiveRegion="polite" style={{ paddingVertical: 14 }}>
    <Text style={{ color: error ? colors.error : colors.muted, fontSize: 17 }}>{text}</Text>
  </View>;
}
