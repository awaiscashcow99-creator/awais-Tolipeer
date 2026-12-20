import { router, type Href } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Screen, openUrl, text } from '../components/ui';
import {
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  services,
  skills,
  stats,
} from '../data/portfolio';
import { colors, space } from '../theme';

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const SECTIONS: { href: Href; title: string; hint: string }[] = [
  { href: '/about', title: 'About', hint: 'Who I am' },
  { href: '/skills', title: 'Skills', hint: count(skills.length, 'group', 'groups') },
  { href: '/services', title: 'Services', hint: count(services.length, 'service', 'services') },
  { href: '/projects', title: 'Projects', hint: count(projects.length, 'project', 'projects') },
  { href: '/experience', title: 'Experience', hint: count(experience.length, 'role', 'roles') },
  {
    href: '/education',
    title: 'Education & Certifications',
    hint: `${count(education.length, 'degree', 'degrees')} · ${count(certifications.length, 'certificate', 'certificates')}`,
  },
  { href: '/achievements', title: 'Achievements', hint: count(achievements.length, 'highlight', 'highlights') },
  { href: '/contact', title: 'Contact', hint: 'Get in touch' },
];

export default function Home() {
  const insets = useSafeAreaInsets();
  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: colors.bg }}>
      <Screen>
        <View style={styles.hero}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={text.h1}>{profile.name}</Text>
          <Text style={text.accent}>{profile.title}</Text>
          <Text style={[text.muted, styles.center]}>{profile.tagline}</Text>
          <Text style={text.muted}>📍 {profile.location}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>● {profile.availability}</Text>
          </View>
        </View>

        <View style={styles.stats}>
          {stats.map((s) => (
            <View key={s.label} style={styles.stat}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={[text.muted, styles.center]}>{s.label}</Text>
            </View>
          ))}
        </View>

        {SECTIONS.map((s) => (
          <Card key={s.title} onPress={() => router.push(s.href)} accessibilityLabel={`Open ${s.title}`}>
            <Text style={text.h3}>{s.title}</Text>
            <Text style={text.muted}>{s.hint}</Text>
          </Card>
        ))}

        {profile.resumeUrl ? (
          <Card onPress={() => openUrl(profile.resumeUrl)} accessibilityLabel="Open resume">
            <Text style={text.accent}>Download résumé</Text>
          </Card>
        ) : null}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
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
  badge: {
    marginTop: space.xs,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#064E3B',
  },
  badgeText: { color: '#6EE7B7', fontSize: 13, fontWeight: '600' },
  stats: { flexDirection: 'row', gap: space.sm },
  stat: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingVertical: space.md,
    paddingHorizontal: space.xs,
    gap: space.xs,
  },
  statValue: { color: colors.accent, fontSize: 22, fontWeight: '700' },
});
