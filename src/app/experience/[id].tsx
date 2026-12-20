import { Stack, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { Screen, text } from '../../components/ui';
import { experience } from '../../data/portfolio';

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
      <Text style={text.h2}>{j.role}</Text>
      <Text style={text.accent}>{j.company}</Text>
      <Text style={text.muted}>{j.period}</Text>
      {j.points.map((pt, i) => (
        <Text key={i} style={text.body}>
          • {pt}
        </Text>
      ))}
    </Screen>
  );
}
