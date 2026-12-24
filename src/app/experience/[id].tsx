import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, Screen, text } from '../../components/ui';
import { experience } from '../../data/portfolio';
import { colors, space } from '../../theme';

export default function JobDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const j = experience.find((x) => x.id === id);
  if (!j) {
    return (
      <Screen>
        <Text style={text.body}>Role not found.</Text>
      </Screen>
    );
  }
  return (
    <Screen>
      <Stack.Screen options={{ title: j.company }} />
      <View style={{ gap: space.xs }}>
        <Text style={text.eyebrow}>{j.period}</Text>
        <Text style={text.h1}>{j.role}</Text>
        <Text style={text.muted}>{j.company}</Text>
      </View>
      <Card>
        <View style={{ gap: space.md }}>
          {j.points.map((pt, i) => (
            <View key={i} style={styles.point}>
              <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
              <Text style={[text.body, { flex: 1 }]}>{pt}</Text>
            </View>
          ))}
        </View>
      </Card>
      {j.keyProjects ? (
        <Card>
          <Text style={[text.eyebrow, { marginBottom: space.sm }]}>Key projects</Text>
          <View style={{ gap: space.sm }}>
            {j.keyProjects.map((k) => (
              <View key={k} style={styles.point}>
                <Ionicons name="star" size={16} color={colors.mustard} />
                <Text style={[text.body, { flex: 1 }]}>{k}</Text>
              </View>
            ))}
          </View>
        </Card>
      ) : null}
      <View style={{ flexDirection: 'row' }}>
        <Button label="See my work" icon="play" onPress={() => router.push('/work')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  point: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start' },
});
