import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Button,
  CategoryTile,
  Chip,
  Glass,
  GlassBackground,
  GlassPressable,
  SectionHeader,
  openUrl,
  text,
} from '../../components/ui';
import { profilePhoto } from '../../data/photo';
import {
  DRIVE_PORTFOLIO,
  categories,
  clients,
  contacts,
  experience,
  expertise,
  profile,
  services,
  tools,
  videos,
} from '../../data/portfolio';
import { colors, fonts, radius, space } from '../../theme';

const whatsapp = contacts.find((c) => c.id === 'whatsapp')!;
const TABS = ['Profile', 'Work', 'Services', 'Brands'] as const;
type Tab = (typeof TABS)[number];

const STAT_ROWS = [
  { label: 'Years of experience', value: '6+' },
  { label: 'Videos in portfolio', value: String(videos.length) },
  { label: 'Brands worked with', value: `${clients.length}+` },
  { label: 'Roles since 2021', value: String(experience.length) },
];

export default function Home() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('Profile');
  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .join('');

  const share = () =>
    Share.share({
      title: `${profile.name} — Portfolio`,
      message: `${profile.name} · ${profile.title}\nWatch my work: ${DRIVE_PORTFOLIO}`,
    }).catch(() => {});

  return (
    <View style={styles.root}>
      <GlassBackground />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + space.sm }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <Glass radius={radius.pill}>
            <View style={styles.rec}>
              <View style={styles.recDot} />
              <Text style={styles.recText}>REC · AVAILABLE</Text>
            </View>
          </Glass>
          <GlassPressable onPress={share} radius={24} accessibilityLabel="Share portfolio" innerStyle={styles.iconBtn}>
            <View style={styles.iconCenter}>
              <Ionicons name="share-outline" size={20} color={colors.text} />
            </View>
          </GlassPressable>
        </View>

        {/* Profile header */}
        <View style={styles.header}>
          <Glass radius={110} style={styles.avatarRing}>
            <View style={styles.avatar}>
              {profilePhoto ? (
                <Image source={profilePhoto} style={styles.avatarImg} accessibilityLabel={profile.name} />
              ) : (
                <Text style={styles.initials}>{initials}</Text>
              )}
            </View>
          </Glass>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>Video Editor · Videographer</Text>
          <View style={styles.metaRow}>
            <Ionicons name="star" size={16} color={colors.mustard} />
            <Text style={styles.metaStrong}>6+ years</Text>
            <Text style={text.small}>({videos.length} videos)</Text>
          </View>
          <Text style={text.muted}>{profile.location}</Text>
        </View>

        {/* Pill tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
          style={{ marginHorizontal: -space.md, marginVertical: -space.sm }}
        >
          {TABS.map((t) => {
            const active = t === tab;
            const badge = t === 'Work' ? videos.length : t === 'Brands' ? clients.length : null;
            return (
              <Pressable
                key={t}
                onPress={() => setTab(t)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`${t} tab`}
              >
                <Glass radius={radius.pill} tone={active ? 'dark' : 'light'} interactive>
                  <View style={styles.tab}>
                    <Text style={[styles.tabText, active && { color: '#FBF6EC' }]}>{t}</Text>
                    {badge !== null ? (
                      <View style={[styles.badge, active && { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                        <Text style={[styles.badgeText, active && { color: '#FBF6EC' }]}>{badge}</Text>
                      </View>
                    ) : null}
                  </View>
                </Glass>
              </Pressable>
            );
          })}
        </ScrollView>

        {tab === 'Profile' ? (
          <View style={styles.section}>
            <Glass>
              <View style={styles.statList}>
                {STAT_ROWS.map((r) => (
                  <View key={r.label} style={styles.statRow}>
                    <Text style={styles.statLabel}>{r.label}</Text>
                    <Text style={styles.statValue}>{r.value}</Text>
                  </View>
                ))}
              </View>
            </Glass>

            <SectionHeader title="Industries" />
            <View style={styles.chips}>
              {profile.industries.map((i) => (
                <Chip key={i.label} label={i.label} emoji={i.emoji} />
              ))}
            </View>

            <SectionHeader title="About" action="Read more →" onAction={() => router.push('/about')} />
            <GlassPressable onPress={() => router.push('/about')} accessibilityLabel="Open About me">
              <View style={styles.aboutInner}>
                <Text style={styles.aboutName}>{profile.fullName}</Text>
                <Text style={text.muted} numberOfLines={4}>
                  {profile.about[0]}
                </Text>
                <View style={styles.toolRow}>
                  {tools.map((t) => (
                    <Glass key={t.name} tone="dark" radius={8}>
                      <Text style={styles.toolTag}>{t.name}</Text>
                    </Glass>
                  ))}
                </View>
              </View>
            </GlassPressable>

            <View style={styles.twoCol}>
              <GlassPressable
                onPress={() => router.push('/skills')}
                accessibilityLabel="Open Skills and tools"
                style={{ flex: 1 }}
                innerStyle={styles.mini}
              >
                <View style={styles.miniInner}>
                  <Ionicons name="construct-outline" size={20} color={colors.text} />
                  <Text style={styles.miniTitle}>Skills & tools</Text>
                </View>
              </GlassPressable>
              <GlassPressable
                onPress={() => router.push('/experience')}
                accessibilityLabel="Open Experience"
                style={{ flex: 1 }}
                tone="warm"
                innerStyle={styles.mini}
              >
                <View style={styles.miniInner}>
                  <Ionicons name="briefcase-outline" size={20} color={colors.text} />
                  <Text style={styles.miniTitle}>Experience</Text>
                </View>
              </GlassPressable>
            </View>
          </View>
        ) : null}

        {tab === 'Work' ? (
          <View style={styles.section}>
            <Text style={text.eyebrow}>Tap any sequence to watch with sound</Text>
            <View style={styles.grid}>
              {categories.map((c) => (
                <CategoryTile
                  key={c.id}
                  category={c}
                  count={videos.filter((v) => v.category === c.id).length}
                  onPress={() => router.push({ pathname: '/work/[category]', params: { category: c.id } })}
                  style={styles.cell}
                />
              ))}
            </View>
            <Button label="Search all videos" icon="search" variant="secondary" onPress={() => router.push('/work')} />
          </View>
        ) : null}

        {tab === 'Services' ? (
          <View style={styles.section}>
            <Glass>
              {services.map((s, i) => (
                <Pressable
                  key={s.title}
                  onPress={() => router.push('/services')}
                  accessibilityRole="button"
                  accessibilityLabel={`Service: ${s.title}`}
                  style={({ pressed }) => [styles.serviceRow, i > 0 && styles.divider, pressed && { opacity: 0.6 }]}
                >
                  <Ionicons name={s.icon} size={18} color={colors.accent} />
                  <Text style={styles.serviceText}>{s.title}</Text>
                  <Ionicons name="chevron-forward" size={16} color={colors.muted} />
                </Pressable>
              ))}
            </Glass>
            <SectionHeader title="Expertise" />
            <View style={styles.chips}>
              {expertise.map((e) => (
                <Chip key={e} label={e} />
              ))}
            </View>
          </View>
        ) : null}

        {tab === 'Brands' ? (
          <View style={styles.section}>
            <Text style={text.eyebrow}>Independently and through agencies</Text>
            <View style={styles.chips}>
              {clients.map((c) => (
                <Chip key={c} label={c} />
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>

      {/* Sticky call to action */}
      <Glass radius={0} tone="light" intensity={60} style={styles.sticky}>
        <View style={styles.stickyInner}>
          <Button label="Hire me" icon="logo-whatsapp" onPress={() => openUrl(whatsapp.url)} />
        </View>
      </Glass>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: space.md, gap: space.md, paddingBottom: 120 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rec: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 10 },
  recDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent },
  recText: { fontFamily: fonts.mono, fontSize: 11, fontWeight: '700', color: colors.text, letterSpacing: 1 },
  iconBtn: { width: 48, height: 48 },
  iconCenter: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { alignItems: 'center', gap: 6, marginTop: space.sm },
  avatarRing: { width: 212, height: 212, padding: 10, marginBottom: space.sm },
  avatar: {
    flex: 1,
    borderRadius: 100,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImg: { width: '100%', height: '100%' },
  initials: { color: '#FBF6EC', fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 64 },
  name: { fontFamily: fonts.serif, fontSize: 36, color: colors.text, textAlign: 'center' },
  role: { fontSize: 18, color: colors.text },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaStrong: { fontSize: 16, fontWeight: '700', color: colors.text },
  tabs: { gap: space.sm, paddingVertical: space.md, paddingHorizontal: space.md },
  tab: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 12 },
  tabText: { fontSize: 16, color: colors.text, fontWeight: '500' },
  badge: { backgroundColor: 'rgba(43,38,34,0.08)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontSize: 13, fontWeight: '700', color: colors.muted },
  section: { gap: space.md },
  statList: { paddingHorizontal: space.md, paddingVertical: space.sm },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 },
  statLabel: { fontSize: 17, color: colors.text },
  statValue: { fontSize: 17, color: colors.muted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  aboutInner: { padding: space.md, gap: space.sm },
  aboutName: { fontFamily: fonts.serif, fontSize: 18, color: colors.text },
  toolRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  toolTag: { color: '#FBF6EC', fontFamily: fonts.mono, fontSize: 10, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 5 },
  twoCol: { flexDirection: 'row', gap: space.sm },
  mini: { minHeight: 100 },
  miniInner: { flex: 1, padding: space.md, justifyContent: 'space-between', gap: space.md },
  miniTitle: { fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 20, color: colors.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  cell: { width: '48.5%', flexGrow: 1 },
  serviceRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: 16, paddingHorizontal: space.md },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(43,38,34,0.15)' },
  serviceText: { flex: 1, fontFamily: fonts.serif, fontSize: 17, color: colors.text },
  sticky: { position: 'absolute', left: 0, right: 0, bottom: 0, borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(255,255,255,0.8)' },
  stickyInner: { flexDirection: 'row', padding: space.md },
});
