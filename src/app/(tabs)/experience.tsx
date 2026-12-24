import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Card, IconBadge, Screen, SectionHeader, text } from '../../components/ui';
import { education, experience } from '../../data/portfolio';
import { colors, radius, space } from '../../theme';

export default function Experience() {
  return (
    <Screen>
      <Text style={text.muted}>Tap a role to see what I did there.</Text>

      <View>
        {experience.map((j, i) => (
          <View key={j.id} style={styles.item}>
            <View style={styles.rail}>
              <View style={[styles.dot, j.current && styles.dotCurrent]} />
              {i < experience.length - 1 ? <View style={styles.line} /> : null}
            </View>
            <Pressable
              onPress={() => router.push({ pathname: '/experience/[id]', params: { id: j.id } })}
              accessibilityRole="button"
              accessibilityLabel={`Open ${j.role} at ${j.company}`}
              style={({ pressed }) => [styles.card, pressed && { backgroundColor: colors.surfaceHigh }]}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <View style={styles.periodRow}>
                  <Text style={styles.period}>{j.period}</Text>
                  {j.current ? <Text style={styles.now}>NOW</Text> : null}
                </View>
                <Text style={text.h3}>{j.company}</Text>
                <Text style={text.small}>{j.role}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.faint} />
            </Pressable>
          </View>
        ))}
      </View>

      <SectionHeader title="Education" />
      {education.map((e) => (
        <Card key={e.degree}>
          <View style={styles.eduRow}>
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
  item: { flexDirection: 'row', gap: space.md },
  rail: { width: 14, alignItems: 'center' },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 22,
    backgroundColor: colors.border,
    borderWidth: 2,
    borderColor: colors.faint,
  },
  dotCurrent: { backgroundColor: colors.accent, borderColor: colors.accentSoft },
  line: { flex: 1, width: 2, backgroundColor: colors.border, marginTop: 4 },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  periodRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  period: { color: colors.accent, fontSize: 12, fontWeight: '700' },
  now: {
    color: colors.success,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    backgroundColor: 'rgba(52,211,153,0.12)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  eduRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
});
