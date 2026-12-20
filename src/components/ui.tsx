import { ReactNode } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, space } from '../theme';

export function Screen({ children }: { children: ReactNode }) {
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>{children}</ScrollView>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

export async function openUrl(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Could not open link', url);
  }
}

export function Card({
  onPress,
  children,
  accessibilityLabel,
}: {
  onPress?: () => void;
  children: ReactNode;
  accessibilityLabel?: string;
}) {
  if (!onPress) return <View style={styles.card}>{children}</View>;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.row}>
        <View style={{ flex: 1 }}>{children}</View>
        <Text style={styles.chevron}>›</Text>
      </View>
    </Pressable>
  );
}

export function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

export const text = StyleSheet.create({
  h1: { color: colors.text, fontSize: 30, fontWeight: '700' },
  h2: { color: colors.text, fontSize: 20, fontWeight: '700' },
  h3: { color: colors.text, fontSize: 17, fontWeight: '600' },
  body: { color: colors.text, fontSize: 15, lineHeight: 22 },
  muted: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  accent: { color: colors.accent, fontSize: 14, fontWeight: '600' },
});

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  sectionTitle: { color: colors.muted, fontSize: 13, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginTop: space.sm },
  content: { padding: space.md, gap: space.md, paddingBottom: space.xl },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: space.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: space.xs,
  },
  cardPressed: { backgroundColor: colors.cardPressed },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  chevron: { color: colors.muted, fontSize: 26 },
  chip: {
    backgroundColor: colors.bg,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.accent,
  },
  chipText: { color: colors.accent, fontSize: 13 },
});
