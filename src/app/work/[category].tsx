import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Chip, Screen, VideoRow, openUrl, text } from '../../components/ui';
import { categories, videos } from '../../data/portfolio';
import { radius, space } from '../../theme';

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const cat = categories.find((c) => c.id === category);
  const list = useMemo(() => videos.filter((v) => v.category === category), [category]);
  const clientsHere = useMemo(() => [...new Set(list.map((v) => v.client))], [list]);
  const [client, setClient] = useState<string | null>(null);
  const shown = client ? list.filter((v) => v.client === client) : list;

  if (!cat) {
    return (
      <Screen>
        <Text style={text.body}>Category not found.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: cat.title }} />
      <LinearGradient colors={cat.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <Ionicons name={cat.icon} size={30} color="#fff" />
        <Text style={[text.h1, { color: '#fff' }]}>{cat.title}</Text>
        <Text style={styles.headerText}>{cat.blurb}</Text>
        <Text style={styles.headerCount}>{list.length} videos · tap any to play</Text>
      </LinearGradient>

      {clientsHere.length > 2 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          <Chip label="All" active={client === null} onPress={() => setClient(null)} />
          {clientsHere.map((c) => (
            <Chip key={c} label={c} active={client === c} onPress={() => setClient(client === c ? null : c)} />
          ))}
        </ScrollView>
      ) : null}

      {shown.map((v) => (
        <VideoRow key={v.id} video={v} />
      ))}

      <View style={{ flexDirection: 'row', marginTop: space.sm }}>
        <Button label="Open folder in Drive" icon="folder-open" variant="secondary" onPress={() => openUrl(cat.folder)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { borderRadius: radius.lg, padding: space.lg, gap: space.sm },
  headerText: { color: 'rgba(255,255,255,0.92)', fontSize: 15, lineHeight: 22 },
  headerCount: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '600', marginTop: space.xs },
  filters: { gap: space.sm },
});
