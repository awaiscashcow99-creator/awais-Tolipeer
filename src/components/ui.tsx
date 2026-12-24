import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import * as WebBrowser from 'expo-web-browser';
import { ComponentProps, ReactNode } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Category, Video, driveVideo } from '../data/portfolio';
import { colors, radius, space } from '../theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

/** Web links open in an in-app browser; tel:, mailto: and app links go to the system. */
export async function openUrl(url: string) {
  try {
    if (url.startsWith('https://drive.google.com') || url.startsWith('https://www.linkedin.com')) {
      await WebBrowser.openBrowserAsync(url);
    } else {
      await Linking.openURL(url);
    }
  } catch {
    Alert.alert('Could not open link', url);
  }
}

export function Screen({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, style]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

export function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={text.h2}>{title}</Text>
      {action && onAction ? (
        <Pressable onPress={onAction} hitSlop={10} accessibilityRole="button" accessibilityLabel={`${title}: ${action}`}>
          <Text style={text.link}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Card({
  onPress,
  children,
  accessibilityLabel,
  style,
  chevron = true,
}: {
  onPress?: () => void;
  children: ReactNode;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  chevron?: boolean;
}) {
  if (!onPress) return <View style={[styles.card, style]}>{children}</View>;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.card, style, pressed && styles.pressed]}
    >
      <View style={styles.row}>
        <View style={{ flex: 1, gap: space.xs }}>{children}</View>
        {chevron ? <Ionicons name="chevron-forward" size={20} color={colors.faint} /> : null}
      </View>
    </Pressable>
  );
}

export function Button({
  label,
  icon,
  onPress,
  variant = 'primary',
}: {
  label: string;
  icon?: IconName;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}) {
  const primary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.buttonPrimary : styles.buttonSecondary,
        pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
      ]}
    >
      {icon ? <Ionicons name={icon} size={18} color={primary ? '#fff' : colors.text} /> : null}
      <Text style={[styles.buttonText, !primary && { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}

export function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  const body = (
    <Text style={[styles.chipText, active && { color: '#fff' }]} numberOfLines={1}>
      {label}
    </Text>
  );
  if (!onPress) return <View style={styles.chip}>{body}</View>;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      accessibilityLabel={`Filter ${label}`}
      style={({ pressed }) => [styles.chip, active && styles.chipActive, pressed && styles.pressed]}
    >
      {body}
    </Pressable>
  );
}

export function IconBadge({
  name,
  size = 22,
  color = colors.accent,
  background,
}: {
  name: IconName;
  size?: number;
  color?: string;
  background?: string;
}) {
  return (
    <View
      style={[
        styles.iconBadge,
        { width: size * 2, height: size * 2, borderRadius: size },
        background ? { backgroundColor: background } : null,
      ]}
    >
      <Ionicons name={name} size={size} color={color} />
    </View>
  );
}

export function CategoryTile({
  category,
  count,
  onPress,
  style,
}: {
  category: Category;
  count: number;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.title}`}
      style={({ pressed }) => [styles.tileWrap, style, pressed && { transform: [{ scale: 0.97 }] }]}
    >
      <LinearGradient colors={category.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.tile}>
        <View style={styles.tileIcon}>
          <Ionicons name={category.icon} size={22} color="#fff" />
        </View>
        <View style={{ gap: 2 }}>
          <Text style={styles.tileTitle} numberOfLines={2}>
            {category.title}
          </Text>
          <Text style={styles.tileCount}>{count} videos</Text>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

export function VideoRow({ video, showCategory }: { video: Video; showCategory?: string }) {
  return (
    <Pressable
      onPress={() => openUrl(driveVideo(video.id))}
      accessibilityRole="button"
      accessibilityLabel={`Play ${video.title}`}
      style={({ pressed }) => [styles.videoRow, pressed && styles.pressed]}
    >
      <View style={styles.play}>
        <Ionicons name="play" size={18} color="#fff" />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={text.h3} numberOfLines={2}>
          {video.title}
        </Text>
        <Text style={text.small} numberOfLines={1}>
          {video.client}
          {showCategory ? ` · ${showCategory}` : ''}
        </Text>
      </View>
      <Ionicons name="open-outline" size={18} color={colors.faint} />
    </Pressable>
  );
}

export const text = StyleSheet.create({
  display: { color: colors.text, fontSize: 34, fontWeight: '800', letterSpacing: -0.8 },
  h1: { color: colors.text, fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  h2: { color: colors.text, fontSize: 20, fontWeight: '700', letterSpacing: -0.3 },
  h3: { color: colors.text, fontSize: 16, fontWeight: '600' },
  body: { color: colors.text, fontSize: 15, lineHeight: 23 },
  muted: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  small: { color: colors.muted, fontSize: 13 },
  link: { color: colors.accent, fontSize: 14, fontWeight: '600' },
  eyebrow: { color: colors.accent, fontSize: 12, fontWeight: '700', letterSpacing: 1.4, textTransform: 'uppercase' },
});

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.md, gap: space.md, paddingBottom: space.xxl },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: space.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  pressed: { backgroundColor: colors.surfaceHigh },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    minHeight: 50,
    borderRadius: radius.pill,
    paddingHorizontal: space.md,
  },
  buttonPrimary: { backgroundColor: colors.accent },
  buttonSecondary: { backgroundColor: colors.surfaceHigh, borderWidth: 1, borderColor: colors.border },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  chip: {
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  chipText: { color: colors.text, fontSize: 13, fontWeight: '500' },
  iconBadge: { backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' },
  tileWrap: { borderRadius: radius.md, overflow: 'hidden' },
  tile: { padding: space.md, minHeight: 140, justifyContent: 'space-between' },
  tileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  tileCount: { color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: '600' },
  videoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  play: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2,
  },
});
