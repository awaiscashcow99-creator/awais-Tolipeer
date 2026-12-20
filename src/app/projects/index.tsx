import { router } from 'expo-router';
import { Text } from 'react-native';
import { Card, Screen, text } from '../../components/ui';
import { projects } from '../../data/portfolio';

export default function Projects() {
  return (
    <Screen>
      {projects.map((p) => (
        <Card
          key={p.id}
          onPress={() => router.push({ pathname: '/projects/[id]', params: { id: p.id } })}
          accessibilityLabel={`Open ${p.title}`}
        >
          <Text style={text.h3}>{p.title}</Text>
          <Text style={text.muted}>{p.summary}</Text>
        </Card>
      ))}
    </Screen>
  );
}
