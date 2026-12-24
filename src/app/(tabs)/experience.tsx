import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Glass, GlassPressable, Screen, SectionHeader, text } from '../../components/ui';
import { education, experience } from '../../data/portfolio';
import { colors, fonts, radius, space } from '../../theme';

const arrow = (period: string) => period.replace(' – ', ' → ').replace('Present', 'Now');

// Styled after the Canva "Edit Decision List" experience page, on glass.
export default function Experience() {
  const insets = useSafeAreaInsets();
  return (
    <Screen backdrop="mustard" style={{ paddingTop: insets.top + space.lg }}>
      <Glass tone="dark" radius={radius.sm} style={{ alignSelf: 'flex-start' }}>
        <Text style={styles.title}>Experience</Text>
      </Glass>
      <Text style={styles.edl}>EDIT DECISION LIST · 2021 TO NOW</Text>

      {experience.map((j, i) => (
        <GlassPressable
          key={j.id}
          tone="warm"
          onPress={() => router.push({ pathname: '/experience/[id]', params: { id: j.id } })}
          accessibilityLabel={`Open ${j.role} at ${j.company}`}
        >
          <View style={styles.row}>
            <Text style={styles.num}>{String(i + 1).padStart(3, '0')}</Text>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.role}>{j.role}</Text>
              <Text style={styles.company}>{j.company}</Text>
              <Text style={styles.period}>{arrow(j.period)}</Text>
            </View>
            <Ionicons name="arrow-forward" size={18} color={colors.ink} />
          </View>
        </GlassPressable>
      ))}

      <SectionHeader title="Education" />
      {education.map((e) => (
        <Glass key={e.degree} tone="warm">
          <View style={styles.edu}>
            <Ionicons name="school-outline" size={20} color={colors.ink} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={text.h3}>{e.degree}</Text>
              <Text style={styles.company}>
                {e.school} · {e.period}
              </Text>
            </View>
          </View>
        </Glass>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: '#FBF6EC', fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 34, paddingHorizontal: space.md, paddingVertical: 6 },
  edl: { fontFamily: fonts.mono, fontSize: 11, fontWeight: '700', letterSpacing: 1.4, color: colors.ink },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md },
  num: { fontFamily: fonts.mono, fontSize: 12, fontWeight: '700', color: colors.ink, width: 30 },
  role: { fontFamily: fonts.serif, fontSize: 19, color: colors.ink },
  company: { fontSize: 14, color: '#4A4038' },
  period: { fontFamily: fonts.mono, fontSize: 11, fontWeight: '700', color: colors.ink, letterSpacing: 1, marginTop: 2 },
  edu: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md },
});
