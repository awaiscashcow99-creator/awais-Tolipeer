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
import { colors, fonts, radius, space } from '../theme';
import { Backdrop, Glass, GlassBackground, GlassTone } from './glass';

export { Glass, GlassBackground } from './glass';
export type IconName = ComponentProps<typeof Ionicons>['name'];

/** Web links open in an in-app browser; tel:, mailto: and WhatsApp go to the system. */
export async function openUrl(url: string) {
  try {
    if (url.startsWith('https://') && !url.startsWith('https://wa.me/')) {
      await WebBrowser.openBrowserAsync(url);
    } else {
      await Linking.openURL(url);
    }
  } catch {
    Alert.alert('Could not open link', url);
  }
}

/** Scrollable page on a soft colour backdrop, so glass containers have depth. */
export function Screen({
  children,
  style,
  backdrop = 'cream',
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  backdrop?: Backdrop;
}) {
  return (
    <View style={styles.screen}>
      <GlassBackground variant={backdrop} />
      <ScrollView contentContainerStyle={[styles.content, style]} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </View>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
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

/** Pressable glass surface: scales slightly when pressed. */
export function GlassPressable({
  onPress,
  children,
  style,
  innerStyle,
  tone,
  radius: r,
  accessibilityLabel,
  accessibilityRole = 'button',
}: {
  onPress: () => void;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  innerStyle?: StyleProp<ViewStyle>;
  tone?: GlassTone;
  radius?: number;
  accessibilityLabel?: string;
  accessibilityRole?: 'button' | 'link';
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [style, pressed && { transform: [{ scale: 0.98 }], opacity: 0.9 }]}
    >
      <Glass tone={tone} radius={r} interactive style={innerStyle}>
        {children}
      </Glass>
    </Pressable>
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
  if (!onPress) {
    return (
      <Glass style={style}>
        <View style={styles.cardInner}>{children}</View>
      </Glass>
    );
  }
  return (
    <GlassPressable onPress={onPress} accessibilityLabel={accessibilityLabel} style={style}>
      <View style={[styles.cardInner, styles.row]}>
        <View style={{ flex: 1, gap: space.xs }}>{children}</View>
        {chevron ? <Ionicons name="chevron-forward" size={20} color={colors.muted} /> : null}
      </View>
    </GlassPressable>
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
    <GlassPressable
      onPress={onPress}
      accessibilityLabel={label}
      tone={primary ? 'dark' : 'light'}
      radius={radius.pill}
      style={{ flex: 1 }}
    >
      <View style={styles.button}>
        {icon ? <Ionicons name={icon} size={18} color={primary ? '#FBF6EC' : colors.text} /> : null}
        <Text style={[styles.buttonText, !primary && { color: colors.text }]}>{label}</Text>
      </View>
    </GlassPressable>
  );
}

export function Chip({ label, active, onPress, emoji }: { label: string; active?: boolean; onPress?: () => void; emoji?: string }) {
  const body = (
    <View style={styles.chip}>
      {emoji ? <Text style={{ fontSize: 15 }}>{emoji}</Text> : null}
      <Text style={[styles.chipText, active && { color: '#FBF6EC' }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
  if (!onPress) {
    return <Glass radius={radius.pill}>{body}</Glass>;
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      accessibilityLabel={`Filter ${label}`}
      style={({ pressed }) => pressed && { opacity: 0.8 }}
    >
      <Glass radius={radius.pill} tone={active ? 'dark' : 'light'} interactive>
        {body}
      </Glass>
    </Pressable>
  );
}

export function IconBadge({ name, size = 22, color = colors.accent }: { name: IconName; size?: number; color?: string }) {
  return (
    <Glass radius={size} tone="warm" style={{ width: size * 2, height: size * 2 }}>
      <View style={styles.center}>
        <Ionicons name={name} size={size} color={color} />
      </View>
    </Glass>
  );
}

/** Coloured glass tile: a tinted gradient under a frosted sheen. */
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
      <LinearGradient colors={category.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <Glass radius={radius.lg} intensity={20} style={StyleSheet.absoluteFill} />
      <View style={styles.tileContent}>
        <Glass radius={20} style={{ width: 40, height: 40 }}>
          <View style={styles.center}>
            <Ionicons name={category.icon} size={20} color={colors.text} />
          </View>
        </Glass>
        <View style={{ gap: 2 }}>
          <Text style={styles.tileTitle} numberOfLines={2}>
            {category.title}
          </Text>
          <Text style={styles.tileCount}>{count} CLIPS</Text>
        </View>
      </View>
    </Pressable>
  );
}

export function VideoRow({ video, showCategory, index }: { video: Video; showCategory?: string; index?: number }) {
  return (
    <GlassPressable onPress={() => openUrl(driveVideo(video.id))} accessibilityLabel={`Play ${video.title}`}>
      <View style={styles.videoRow}>
        {index !== undefined ? <Text style={styles.track}>V{index + 1}</Text> : null}
        <Glass radius={20} tone="dark" style={{ width: 40, height: 40 }}>
          <View style={[styles.center, { paddingLeft: 2 }]}>
            <Ionicons name="play" size={16} color="#FBF6EC" />
          </View>
        </Glass>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={text.h3} numberOfLines={2}>
            {video.title}
          </Text>
          <Text style={text.small} numberOfLines={1}>
            {video.client}
            {showCategory ? ` · ${showCategory}` : ''}
          </Text>
        </View>
        <Ionicons name="open-outline" size={18} color={colors.muted} />
      </View>
    </GlassPressable>
  );
}

export const text = StyleSheet.create({
  display: { color: colors.text, fontSize: 40, fontFamily: fonts.serif, fontStyle: 'italic', letterSpacing: -0.5 },
  h1: { color: colors.text, fontSize: 30, fontFamily: fonts.serif, fontStyle: 'italic', letterSpacing: -0.3 },
  h2: { color: colors.text, fontSize: 24, fontFamily: fonts.serif, fontStyle: 'italic' },
  h3: { color: colors.text, fontSize: 16, fontWeight: '600' },
  body: { color: colors.text, fontSize: 15, lineHeight: 23 },
  muted: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  small: { color: colors.muted, fontSize: 13 },
  link: { color: colors.accent, fontSize: 12, fontFamily: fonts.mono, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  eyebrow: { color: colors.muted, fontSize: 11, fontFamily: fonts.mono, fontWeight: '700', letterSpacing: 1.6, textTransform: 'uppercase' },
});

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.md, gap: space.md, paddingBottom: 120 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: space.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  cardInner: { padding: space.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    minHeight: 52,
    paddingHorizontal: space.md,
  },
  buttonText: { color: '#FBF6EC', fontSize: 15, fontWeight: '700' },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 9 },
  chipText: { color: colors.text, fontSize: 12, fontFamily: fonts.mono, fontWeight: '700' },
  tileWrap: { borderRadius: radius.lg, overflow: 'hidden', minHeight: 150 },
  tileContent: { flex: 1, padding: space.md, justifyContent: 'space-between', gap: space.lg },
  tileTitle: { color: colors.text, fontSize: 19, fontFamily: fonts.serif, fontStyle: 'italic' },
  tileCount: { color: colors.text, fontSize: 11, fontFamily: fonts.mono, fontWeight: '700', letterSpacing: 1, opacity: 0.75 },
  videoRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md },
  track: { color: colors.muted, fontSize: 11, fontFamily: fonts.mono, fontWeight: '700', width: 26 },
});
