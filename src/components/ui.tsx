import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, space } from '../theme';

export function Screen({
  title,
  onBack,
  children,
}: {
  title?: string;
  onBack?: () => void;
  children: ReactNode;
}) {
  return (
    <View style={styles.screen}>
      {onBack && (
        <View style={styles.header}>
          <Pressable
            onPress={onBack}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={({ pressed }) => [styles.back, pressed && { opacity: 0.6 }]}
          >
            <Text style={styles.backText}>‹ Back</Text>
          </Pressable>
          {title && <Text style={styles.headerTitle}>{title}</Text>}
        </View>
      )}
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </View>
  );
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  back: { paddingVertical: space.xs, paddingRight: space.md },
  backText: { color: colors.accent, fontSize: 17 },
  headerTitle: { color: colors.text, fontSize: 17, fontWeight: '600' },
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
