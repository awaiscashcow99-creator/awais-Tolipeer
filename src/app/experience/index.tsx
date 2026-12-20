import { router } from 'expo-router';
import { Text } from 'react-native';
import { Card, Screen, text } from '../../components/ui';
import { experience } from '../../data/portfolio';

export default function Experience() {
  return (
    <Screen>
      {experience.map((j) => (
        <Card
          key={j.id}
          onPress={() => router.push({ pathname: '/experience/[id]', params: { id: j.id } })}
          accessibilityLabel={`Open ${j.role}`}
        >
          <Text style={text.h3}>{j.role}</Text>
          <Text style={text.accent}>{j.company}</Text>
          <Text style={text.muted}>{j.period}</Text>
        </Card>
      ))}
    </Screen>
  );
}
