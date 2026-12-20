import { router } from 'expo-router';
import { Text } from 'react-native';
import { Card, Screen, text } from '../components/ui';
import { services } from '../data/portfolio';

export default function Services() {
  return (
    <Screen>
      {services.map((s) => (
        <Card key={s.id}>
          <Text style={text.h3}>{s.title}</Text>
          <Text style={text.body}>{s.description}</Text>
        </Card>
      ))}
      <Card onPress={() => router.push('/contact')} accessibilityLabel="Hire me">
        <Text style={text.accent}>Interested? Get in touch</Text>
      </Card>
    </Screen>
  );
}
