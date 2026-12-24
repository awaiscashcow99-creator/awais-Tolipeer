import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { CategoryTile, Screen, VideoRow, openUrl, text } from '../../components/ui';
import { DRIVE_PORTFOLIO, categories, videos } from '../../data/portfolio';
import { colors, radius, space } from '../../theme';

const titleOf = (id: string) => categories.find((c) => c.id === id)?.title ?? '';

export default function Work() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const results = useMemo(
    () => (q ? videos.filter((v) => `${v.title} ${v.client} ${titleOf(v.category)}`.toLowerCase().includes(q)) : []),
    [q],
  );

  return (
    <Screen>
      <Text style={text.muted}>
        {videos.length} videos across {categories.length} categories. Tap a category, or search by brand or topic.
      </Text>

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search: Regal, coffee, 3D, clinic…"
          placeholderTextColor={colors.faint}
          style={styles.input}
          returnKeyType="search"
          accessibilityLabel="Search videos"
          autoCorrect={false}
        />
        {query ? (
          <Pressable onPress={() => setQuery('')} hitSlop={10} accessibilityRole="button" accessibilityLabel="Clear search">
            <Ionicons name="close-circle" size={18} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>

      {q ? (
        <>
          <Text style={text.small}>
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </Text>
          {results.map((v) => (
            <VideoRow key={v.id} video={v} showCategory={titleOf(v.category)} />
          ))}
          {results.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="film-outline" size={36} color={colors.faint} />
              <Text style={text.muted}>No videos match “{query}”.</Text>
            </View>
          ) : null}
        </>
      ) : (
        <>
          <View style={styles.grid}>
            {categories.map((c) => (
              <CategoryTile
                key={c.id}
                category={c}
                count={videos.filter((v) => v.category === c.id).length}
                onPress={() => router.push({ pathname: '/work/[category]', params: { category: c.id } })}
                style={styles.cell}
              />
            ))}
          </View>
          <Pressable
            onPress={() => openUrl(DRIVE_PORTFOLIO)}
            accessibilityRole="button"
            accessibilityLabel="Open full portfolio on Google Drive"
            style={({ pressed }) => [styles.drive, pressed && { backgroundColor: colors.surfaceHigh }]}
          >
            <Ionicons name="logo-google" size={18} color={colors.text} />
            <Text style={text.h3}>Open full portfolio on Google Drive</Text>
          </Pressable>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: space.md,
    minHeight: 48,
  },
  input: { flex: 1, color: colors.text, fontSize: 15, paddingVertical: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  cell: { width: '48.5%', flexGrow: 1 },
  drive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    padding: space.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  empty: { alignItems: 'center', gap: space.sm, paddingVertical: space.xl },
});
