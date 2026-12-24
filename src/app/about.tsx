import { StyleSheet, Text, View } from 'react-native';
import { Card, IconBadge, Screen, SectionHeader, text } from '../components/ui';
import { education, profile } from '../data/portfolio';
import { space } from '../theme';

export default function About() {
  return (
    <Screen>
      <View style={{ gap: space.xs }}>
        <Text style={text.eyebrow}>{profile.title}</Text>
        <Text style={text.h1}>Hi, I’m {profile.firstName}.</Text>
      </View>
      {profile.about.map((p, i) => (
        <Text key={i} style={text.body}>
          {p}
        </Text>
      ))}

      <SectionHeader title="Languages" />
      <View style={styles.row}>
        {profile.languages.map((l) => (
          <Card key={l.name} style={{ flex: 1 }}>
            <Text style={text.h3}>{l.name}</Text>
            <Text style={text.small}>{l.level}</Text>
          </Card>
        ))}
      </View>

      <SectionHeader title="Education" />
      {education.map((e) => (
        <Card key={e.degree}>
          <View style={styles.edu}>
            <IconBadge name="school" size={18} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={text.h3}>{e.degree}</Text>
              <Text style={text.small}>
                {e.school} · {e.period}
              </Text>
            </View>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.sm },
  edu: { flexDirection: 'row', alignItems: 'center', gap: space.md },
});
