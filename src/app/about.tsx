import { Text } from 'react-native';
import { Screen, text } from '../components/ui';
import { profile } from '../data/portfolio';

export default function About() {
  return (
    <Screen>
      <Text style={text.h2}>{profile.name}</Text>
      <Text style={text.accent}>{profile.title}</Text>
      <Text style={text.muted}>📍 {profile.location}</Text>
      {profile.about.map((p, i) => (
        <Text key={i} style={text.body}>
          {p}
        </Text>
      ))}
    </Screen>
  );
}
