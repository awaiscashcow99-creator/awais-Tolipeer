import { StyleSheet, Text, View } from 'react-native';
import { Card, Glass, IconBadge, Screen, SectionHeader, text } from '../components/ui';
import { education, profile } from '../data/portfolio';
import { colors, fonts, space } from '../theme';

export default function About() {
  return (
    <Screen>
      <View style={{ gap: space.xs }}>
        <Text style={text.display}>About</Text>
        <Text style={text.eyebrow}>{profile.fullName}</Text>
      </View>
      {profile.about.map((p, i) => (
        <Text key={i} style={text.body}>
          {p}
        </Text>
      ))}

      <View style={styles.facts}>
        {[
          ['6+ years', 'Experience'],
          ['Rawalpindi', 'Based in'],
          ['English, Urdu', 'Languages'],
        ].map(([v, l]) => (
          <Glass key={l} style={{ flex: 1 }}>
            <View style={styles.fact}>
              <Text style={styles.factValue}>{v}</Text>
              <Text style={text.eyebrow}>{l}</Text>
            </View>
          </Glass>
        ))}
      </View>
      <Text style={text.small}>{profile.focus}</Text>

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
  facts: { flexDirection: 'row', gap: space.sm },
  fact: { gap: 4, padding: space.md },
  factValue: { fontFamily: fonts.serif, fontSize: 17, color: colors.text },
  row: { flexDirection: 'row', gap: space.sm },
  edu: { flexDirection: 'row', alignItems: 'center', gap: space.md },
});
