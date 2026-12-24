import { BlurView } from 'expo-blur';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { radius as radii } from '../theme';

// Native Liquid Glass on iOS 26+; frosted blur + light edges everywhere else.
const nativeGlass = Platform.OS === 'ios' && isLiquidGlassAvailable();

export type GlassTone = 'light' | 'dark' | 'warm';

const TONES: Record<GlassTone, { fill: string; border: string; highlight: string; blurTint: 'light' | 'dark'; glassTint?: string }> = {
  light: {
    fill: 'rgba(255,255,255,0.34)',
    border: 'rgba(255,255,255,0.75)',
    highlight: 'rgba(255,255,255,0.6)',
    blurTint: 'light',
  },
  warm: {
    fill: 'rgba(255,244,226,0.42)',
    border: 'rgba(255,255,255,0.7)',
    highlight: 'rgba(255,255,255,0.55)',
    blurTint: 'light',
    glassTint: 'rgba(255,236,205,0.35)',
  },
  dark: {
    fill: 'rgba(43,38,34,0.62)',
    border: 'rgba(255,255,255,0.22)',
    highlight: 'rgba(255,255,255,0.18)',
    blurTint: 'dark',
    glassTint: 'rgba(43,38,34,0.55)',
  },
};

/** A frosted "liquid glass" container. Children render on top of the glass. */
export function Glass({
  children,
  style,
  tone = 'light',
  radius = radii.md,
  intensity = 45,
  interactive,
}: {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  tone?: GlassTone;
  radius?: number;
  intensity?: number;
  interactive?: boolean;
}) {
  const t = TONES[tone];
  const shape = { borderRadius: radius };

  if (nativeGlass) {
    return (
      <GlassView
        glassEffectStyle="regular"
        tintColor={t.glassTint}
        isInteractive={interactive}
        colorScheme={tone === 'dark' ? 'dark' : 'light'}
        style={[shape, { overflow: 'hidden' }, style]}
      >
        {children}
      </GlassView>
    );
  }

  return (
    <View style={[styles.wrap, shape, styles.shadow, style]}>
      <BlurView intensity={intensity} tint={t.blurTint} style={[StyleSheet.absoluteFill, shape]} />
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, shape, { backgroundColor: t.fill }]} />
      {/* Specular highlight across the top edge */}
      <LinearGradient
        pointerEvents="none"
        colors={[t.highlight, 'rgba(255,255,255,0)']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.45 }}
        style={[StyleSheet.absoluteFill, shape]}
      />
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, shape, styles.edge, { borderColor: t.border }]} />
      {children}
    </View>
  );
}

const BACKDROPS = {
  cream: { base: ['#F7EEDF', '#EED9BC'], blobs: ['#E2A84A', '#C4502E', '#9DAA62', '#F3C98B'] },
  mustard: { base: ['#E6A94A', '#D08A26'], blobs: ['#F2C46E', '#C4502E', '#F7DFA8', '#A8661A'] },
  orange: { base: ['#C4502E', '#A63E1C'], blobs: ['#D9792F', '#7E2A15', '#E0663A', '#5A2414'] },
} as const;

export type Backdrop = keyof typeof BACKDROPS;

/** Soft colour blobs behind everything, so the glass has something to refract. */
export function GlassBackground({ variant = 'cream' }: { variant?: Backdrop }) {
  const b = BACKDROPS[variant];
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient colors={b.base} style={StyleSheet.absoluteFill} />
      <View style={[styles.blob, { backgroundColor: b.blobs[0], top: -80, left: -90, width: 320, height: 320 }]} />
      <View style={[styles.blob, { backgroundColor: b.blobs[1], top: 260, right: -120, width: 300, height: 300, opacity: 0.45 }]} />
      <View style={[styles.blob, { backgroundColor: b.blobs[2], top: 640, left: -100, width: 280, height: 280, opacity: 0.5 }]} />
      <View style={[styles.blob, { backgroundColor: b.blobs[3], bottom: -60, right: -60, width: 260, height: 260 }]} />
      <BlurView intensity={90} tint={variant === 'cream' ? 'light' : 'default'} style={StyleSheet.absoluteFill} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: 'hidden' },
  edge: { borderWidth: 1 },
  shadow: Platform.select({
    web: { boxShadow: '0 8px 24px rgba(91,58,30,0.12)' },
    default: {
      shadowColor: '#5B3A1E',
      shadowOpacity: 0.12,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 0,
    },
  }) as ViewStyle,
  blob: { position: 'absolute', borderRadius: 999, opacity: 0.6 },
});
