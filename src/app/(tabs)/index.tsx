import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  CategoryTile,
  Chip,
  IconBadge,
  Screen,
  SectionHeader,
  openUrl,
  text,
} from '../../components/ui';
import { categories, clients, contacts, profile, services, stats, videos } from '../../data/portfolio';
import { colors, radius, space } from '../../theme';

const whatsapp = contacts.find((c) => c.id === 'whatsapp')!;

export default function Home() {
  const insets = useSafeAreaInsets();
  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join('');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Screen style={{ paddingTop: 0, paddingHorizontal: 0 }}>
        {/* Hero */}
        <LinearGradient
          colors={['#3A0D18', colors.bg]}
          style={[styles.hero, { paddingTop: insets.top + space.lg }]}
        >
          <View style={styles.recPill}>
            <View style={styles.recDot} />
            <Text style={styles.recText}>Available for projects</Text>
          </View>

          <View style={styles.avatarRing}>
            <LinearGradient colors={[colors.accent, '#7C3AED']} style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </LinearGradient>
          </View>

          <Text style={[text.display, styles.center]}>{profile.name}</Text>
          <Text style={[text.eyebrow, styles.center]}>{profile.title}</Text>
          <Text style={[text.muted, styles.center, { maxWidth: 340 }]}>{profile.tagline}</Text>
          <View style={styles.location}>
            <Ionicons name="location" size={14} color={colors.muted} />
            <Text style={text.small}>{profile.location}</Text>
          </View>

          <View style={styles.ctaRow}>
            <Button label="View my work" icon="play" onPress={() => router.push('/work')} />
            <Button label="Hire me" icon="logo-whatsapp" variant="secondary" onPress={() => openUrl(whatsapp.url)} />
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Stats */}
          <View style={styles.stats}>
            {stats.map((s) => (
              <View key={s.label} style={styles.stat}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={[text.small, styles.center]}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Work categories */}
          <SectionHeader title="Featured work" action="See all" onAction={() => router.push('/work')} />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carousel}
        >
          {categories.map((c) => (
            <CategoryTile
              key={c.id}
              category={c}
              count={videos.filter((v) => v.category === c.id).length}
              onPress={() => router.push({ pathname: '/work/[category]', params: { category: c.id } })}
              style={{ width: 170 }}
            />
          ))}
        </ScrollView>

        <View style={styles.body}>
          {/* Services */}
          <SectionHeader title="What I do" action="Details" onAction={() => router.push('/services')} />
          <View style={styles.grid}>
            {services.map((s) => (
              <Pressable
                key={s.title}
                onPress={() => router.push('/services')}
                accessibilityRole="button"
                accessibilityLabel={`Service: ${s.title}`}
                style={({ pressed }) => [styles.service, pressed && { backgroundColor: colors.surfaceHigh }]}
              >
                <IconBadge name={s.icon} size={18} />
                <Text style={text.h3}>{s.title}</Text>
              </Pressable>
            ))}
          </View>

          {/* Clients */}
          <SectionHeader title="Trusted by" />
          <View style={styles.chips}>
            {clients.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </View>

          {/* More */}
          <SectionHeader title="Get to know me" />
          <Card onPress={() => router.push('/about')} accessibilityLabel="Open About me">
            <View style={styles.cardRow}>
              <IconBadge name="person" size={18} />
              <View style={{ flex: 1 }}>
                <Text style={text.h3}>About me</Text>
                <Text style={text.small}>Story, languages and education</Text>
              </View>
            </View>
          </Card>
          <Card onPress={() => router.push('/skills')} accessibilityLabel="Open Skills and tools">
            <View style={styles.cardRow}>
              <IconBadge name="construct" size={18} />
              <View style={{ flex: 1 }}>
                <Text style={text.h3}>Skills & tools</Text>
                <Text style={text.small}>Premiere Pro, After Effects and more</Text>
              </View>
            </View>
          </Card>
          <Card onPress={() => router.push('/experience')} accessibilityLabel="Open Experience">
            <View style={styles.cardRow}>
              <IconBadge name="briefcase" size={18} />
              <View style={{ flex: 1 }}>
                <Text style={text.h3}>Experience</Text>
                <Text style={text.small}>8 roles since 2019</Text>
              </View>
            </View>
          </Card>

          {/* Closing CTA */}
          <LinearGradient colors={[colors.accent, '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cta}>
            <Text style={[text.h1, { color: '#fff' }]}>Have a project in mind?</Text>
            <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15 }}>
              Let’s turn your footage into content people stop scrolling for.
            </Text>
            <Pressable
              onPress={() => router.push('/contact')}
              accessibilityRole="button"
              accessibilityLabel="Let's talk"
              style={({ pressed }) => [styles.ctaButton, pressed && { opacity: 0.85 }]}
            >
              <Text style={styles.ctaButtonText}>Let’s talk</Text>
              <Ionicons name="arrow-forward" size={18} color={colors.bg} />
            </Pressable>
          </LinearGradient>
        </View>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  hero: {
    alignItems: 'center',
    gap: space.sm,
    paddingHorizontal: space.md,
    paddingBottom: space.lg,
  },
  recPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(52,211,153,0.12)',
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: space.md,
  },
  recDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
  recText: { color: colors.success, fontSize: 13, fontWeight: '600' },
  avatarRing: {
    padding: 4,
    borderRadius: 64,
    borderWidth: 2,
    borderColor: 'rgba(255,61,90,0.4)',
    marginBottom: space.sm,
  },
  avatar: { width: 112, height: 112, borderRadius: 56, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 40, fontWeight: '800' },
  location: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ctaRow: { flexDirection: 'row', gap: space.sm, alignSelf: 'stretch', marginTop: space.md },
  body: { paddingHorizontal: space.md, gap: space.md },
  stats: { flexDirection: 'row', gap: space.sm },
  stat: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: space.md,
    gap: 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  statValue: { color: colors.text, fontSize: 26, fontWeight: '800' },
  carousel: { paddingHorizontal: space.md, gap: space.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  service: {
    width: '48.5%',
    flexGrow: 1,
    gap: space.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  cta: { borderRadius: radius.lg, padding: space.lg, gap: space.sm, marginTop: space.md },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: space.sm,
    backgroundColor: '#fff',
    borderRadius: radius.pill,
    paddingHorizontal: space.lg,
    paddingVertical: 12,
    marginTop: space.sm,
  },
  ctaButtonText: { color: colors.bg, fontWeight: '800', fontSize: 15 },
});
