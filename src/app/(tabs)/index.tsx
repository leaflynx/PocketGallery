import { router } from 'expo-router';
import { FlatList, Text, TextInput, View } from 'react-native';
import { ArtworkCard } from '../../components/ArtworkCard';
import { ActionButton, Feedback } from '../../components/Controls';
import { useSettings } from '../../hooks/useSettings';
import { useSearch } from '../../hooks/useSearch';

export default function SearchScreen() {
  const { colors } = useSettings();
  const state = useSearch();
  return <View style={{ flex: 1, backgroundColor: colors.background, paddingHorizontal: 16 }}>
    <FlatList keyboardShouldPersistTaps="handled" data={state.items} keyExtractor={item => String(item.id)}
      renderItem={({ item }) => <ArtworkCard artwork={item} onPress={() => router.push({
        pathname: '/artwork/[id]', params: { id: String(item.id) } })} />}
      ListHeaderComponent={<View>
        <Text style={{ color: colors.text, fontSize: 26, fontWeight: '700', marginVertical: 14 }}>Pocket Gallery</Text>
        <TextInput value={state.input} onChangeText={state.setInput} onSubmitEditing={state.search}
          accessibilityLabel="Search artworks" placeholder="Try cat, flowers, landscape…"
          placeholderTextColor={colors.muted} returnKeyType="search"
          style={{ color: colors.text, backgroundColor: colors.surface, borderColor: colors.border,
            borderWidth: 2, borderRadius: 10, padding: 14, fontSize: 19, minHeight: 56 }} />
        <ActionButton label="Search artworks" onPress={state.search} />
        <Text style={{ color: colors.muted, fontSize: 15, marginVertical: 8 }}>
          Art and images: Cleveland Museum of Art Open Access (CC0).
        </Text>
        {state.query && !state.loading && !state.error && <Feedback text={`${state.total} results for “${state.query}”`} />}
        {state.notice && <Feedback text={state.notice} />}
        {state.loading && <Feedback text="Searching the museum…" />}
        {state.error && state.items.length === 0 && <><Feedback text={state.error} error />
          <ActionButton label="Try search again" onPress={state.retry} /></>}
        {!state.loading && !state.error && state.query && state.total === 0 &&
          <Feedback text="No artworks found. Try another word." />}
      </View>}
      ListFooterComponent={<View style={{ paddingBottom: 18 }}>
        {state.loadingMore && <Feedback text="Loading more artworks…" />}
        {state.error && state.items.length > 0 && <><Feedback text={state.error} error />
          <ActionButton label="Try loading more" onPress={state.loadMore} /></>}
        {state.hasMore && !state.loadingMore && !state.error &&
          <ActionButton label="Load more artworks" onPress={state.loadMore} />}
      </View>} />
  </View>;
}
