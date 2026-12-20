import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Card, Chip, Screen, openUrl, text } from '../../components/ui';
import { projects } from '../../data/portfolio';

export default function ProjectDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = projects.find((x) => x.id === id);
  if (!p) {
    return (
      <Screen>
        <Text style={text.body}>Project not found.</Text>
      </Screen>
    );
  }
  return (
    <Screen>
      <Stack.Screen options={{ title: p.title }} />
      <Text style={text.h2}>{p.title}</Text>
      <Text style={text.body}>{p.description}</Text>
      <View style={styles.chips}>
        {p.tech.map((t) => (
          <Chip key={t} label={t} />
        ))}
      </View>
      {p.link ? (
        <Card onPress={() => openUrl(p.link!)} accessibilityLabel="Open project link">
          <Text style={text.accent}>View project</Text>
          <Text style={text.muted}>{p.link}</Text>
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
