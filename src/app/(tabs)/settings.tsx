import { ScrollView, Switch, Text, View } from 'react-native';
import { Feedback } from '../../components/Controls';
import { useSettings } from '../../hooks/useSettings';

export default function SettingsScreen() {
  const { highContrast, dataSaver, change, colors, problem } = useSettings();
  return <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={{ padding: 20 }}>
    <Text style={{ color: colors.text, fontSize: 24, fontWeight: '700', marginBottom: 20 }}>Settings</Text>
    {([
      { key: 'highContrast' as const, label: 'High contrast', description: 'Stronger colours for text and buttons.', value: highContrast },
      { key: 'dataSaver' as const, label: 'Data saver', description: 'Result pictures load only when you tap one. Opening a detail still loads its picture.', value: dataSaver },
    ]).map(item => <View key={item.key} style={{ backgroundColor: colors.surface, borderColor: colors.border,
      borderWidth: 1, padding: 16, borderRadius: 10, marginBottom: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 52 }}>
        <Text style={{ color: colors.text, fontSize: 21, fontWeight: '700', flex: 1 }}>{item.label}</Text>
        <Switch value={item.value} onValueChange={value => change(item.key, value)}
          accessibilityLabel={item.label} accessibilityHint={item.description}
          trackColor={{ true: colors.accent }} thumbColor={item.value ? colors.buttonText : colors.muted} />
      </View>
      <Text style={{ color: colors.muted, fontSize: 17 }}>{item.description}</Text>
    </View>)}
    {problem && <Feedback text={problem} error />}
    <Text style={{ color: colors.muted, fontSize: 16 }}>Art: Cleveland Museum of Art Open Access (CC0).</Text>
  </ScrollView>;
}
