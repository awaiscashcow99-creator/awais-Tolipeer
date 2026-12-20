import { Text } from 'react-native';
import { Card, Screen, openUrl, text } from '../components/ui';
import { contacts, profile } from '../data/portfolio';

export default function Contact() {
  return (
    <Screen>
      <Text style={text.body}>{profile.availability}. Tap any item to open it.</Text>
      {contacts.map((c) => (
        <Card key={c.id} onPress={() => openUrl(c.url)} accessibilityLabel={`Open ${c.label}`}>
          <Text style={text.h3}>{c.label}</Text>
          <Text style={text.muted}>{c.value}</Text>
        </Card>
      ))}
    </Screen>
  );
}
