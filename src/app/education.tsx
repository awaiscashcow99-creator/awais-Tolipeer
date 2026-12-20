import { Text } from 'react-native';
import { Card, Screen, SectionTitle, openUrl, text } from '../components/ui';
import { certifications, education } from '../data/portfolio';

export default function Education() {
  return (
    <Screen>
      <SectionTitle>Education</SectionTitle>
      {education.map((e) => (
        <Card key={e.id}>
          <Text style={text.h3}>{e.degree}</Text>
          <Text style={text.accent}>{e.school}</Text>
          <Text style={text.muted}>{e.period}</Text>
          {e.details ? <Text style={text.body}>{e.details}</Text> : null}
        </Card>
      ))}
      <SectionTitle>Certifications</SectionTitle>
      {certifications.map((c) => (
        <Card
          key={c.id}
          onPress={c.url ? () => openUrl(c.url!) : undefined}
          accessibilityLabel={`Open ${c.name}`}
        >
          <Text style={text.h3}>{c.name}</Text>
          <Text style={text.muted}>
            {c.issuer} · {c.year}
          </Text>
        </Card>
      ))}
    </Screen>
  );
}
