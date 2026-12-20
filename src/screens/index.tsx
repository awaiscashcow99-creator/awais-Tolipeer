import { Alert, Linking, StyleSheet, Text, View } from 'react-native';
import { Card, Chip, Screen, text } from '../components/ui';
import { contacts, education, experience, profile, projects, skills } from '../data/portfolio';
import { colors, space } from '../theme';
import type { Route } from '../navigation';

type Nav = { go: (r: Route) => void; back: () => void };

async function openUrl(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Could not open link', url);
  }
}

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const SECTIONS: { route: Route; title: string; hint: string }[] = [
  { route: { name: 'about' }, title: 'About', hint: 'Who I am' },
  { route: { name: 'skills' }, title: 'Skills', hint: count(skills.length, 'group', 'groups') },
  { route: { name: 'projects' }, title: 'Projects', hint: count(projects.length, 'project', 'projects') },
  { route: { name: 'experience' }, title: 'Experience', hint: count(experience.length, 'role', 'roles') },
  { route: { name: 'education' }, title: 'Education', hint: count(education.length, 'entry', 'entries') },
  { route: { name: 'contact' }, title: 'Contact', hint: 'Get in touch' },
];

export function HomeScreen({ go }: Nav) {
  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <Screen>
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={text.h1}>{profile.name}</Text>
        <Text style={text.accent}>{profile.title}</Text>
        <Text style={[text.muted, { textAlign: 'center' }]}>{profile.tagline}</Text>
      </View>
      {SECTIONS.map((s) => (
        <Card key={s.title} onPress={() => go(s.route)} accessibilityLabel={`Open ${s.title}`}>
          <Text style={text.h3}>{s.title}</Text>
          <Text style={text.muted}>{s.hint}</Text>
        </Card>
      ))}
    </Screen>
  );
}

export function AboutScreen({ back }: Nav) {
  return (
    <Screen title="About" onBack={back}>
      <Text style={text.h2}>{profile.name}</Text>
      {profile.about.map((p, i) => (
        <Text key={i} style={text.body}>
          {p}
        </Text>
      ))}
    </Screen>
  );
}

export function SkillsScreen({ back }: Nav) {
  return (
    <Screen title="Skills" onBack={back}>
      {skills.map((g) => (
        <Card key={g.group}>
          <Text style={text.h3}>{g.group}</Text>
          <View style={styles.chips}>
            {g.items.map((s) => (
              <Chip key={s} label={s} />
            ))}
          </View>
        </Card>
      ))}
    </Screen>
  );
}

export function ProjectsScreen({ go, back }: Nav) {
  return (
    <Screen title="Projects" onBack={back}>
      {projects.map((p) => (
        <Card key={p.id} onPress={() => go({ name: 'project', id: p.id })} accessibilityLabel={`Open ${p.title}`}>
          <Text style={text.h3}>{p.title}</Text>
          <Text style={text.muted}>{p.summary}</Text>
        </Card>
      ))}
    </Screen>
  );
}

export function ProjectDetailScreen({ id, back }: Nav & { id: string }) {
  const p = projects.find((x) => x.id === id);
  if (!p) return <Screen title="Project" onBack={back}><Text style={text.body}>Not found.</Text></Screen>;
  return (
    <Screen title="Project" onBack={back}>
      <Text style={text.h2}>{p.title}</Text>
      <Text style={text.body}>{p.description}</Text>
      <View style={styles.chips}>
        {p.tech.map((t) => (
          <Chip key={t} label={t} />
        ))}
      </View>
      {p.link && (
        <Card onPress={() => openUrl(p.link!)} accessibilityLabel="Open project link">
          <Text style={text.accent}>View project</Text>
          <Text style={text.muted}>{p.link}</Text>
        </Card>
      )}
    </Screen>
  );
}

export function ExperienceScreen({ go, back }: Nav) {
  return (
    <Screen title="Experience" onBack={back}>
      {experience.map((j) => (
        <Card key={j.id} onPress={() => go({ name: 'job', id: j.id })} accessibilityLabel={`Open ${j.role}`}>
          <Text style={text.h3}>{j.role}</Text>
          <Text style={text.accent}>{j.company}</Text>
          <Text style={text.muted}>{j.period}</Text>
        </Card>
      ))}
    </Screen>
  );
}

export function JobDetailScreen({ id, back }: Nav & { id: string }) {
  const j = experience.find((x) => x.id === id);
  if (!j) return <Screen title="Experience" onBack={back}><Text style={text.body}>Not found.</Text></Screen>;
  return (
    <Screen title="Experience" onBack={back}>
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

export function EducationScreen({ back }: Nav) {
  return (
    <Screen title="Education" onBack={back}>
      {education.map((e) => (
        <Card key={e.id}>
          <Text style={text.h3}>{e.degree}</Text>
          <Text style={text.accent}>{e.school}</Text>
          <Text style={text.muted}>{e.period}</Text>
          {e.details && <Text style={text.body}>{e.details}</Text>}
        </Card>
      ))}
    </Screen>
  );
}

export function ContactScreen({ back }: Nav) {
  return (
    <Screen title="Contact" onBack={back}>
      <Text style={text.muted}>Tap any item to open it.</Text>
      {contacts.map((c) => (
        <Card key={c.id} onPress={() => openUrl(c.url)} accessibilityLabel={`Open ${c.label}`}>
          <Text style={text.h3}>{c.label}</Text>
          <Text style={text.muted}>{c.value}</Text>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: space.sm, paddingVertical: space.lg },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.sm,
  },
  avatarText: { color: colors.accent, fontSize: 34, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.xs },
});
