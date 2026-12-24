import Ionicons from '@expo/vector-icons/Ionicons';
import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Glass, GlassPressable, Screen, openUrl } from '../../components/ui';
import { contacts, profile } from '../../data/portfolio';
import { fonts, radius, space } from '../../theme';

const CREAM = '#FBF6EC';

// Styled after the Canva burnt-orange contact page, on glass.
export default function Contact() {
  const insets = useSafeAreaInsets();
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (id: string, value: string) => {
    await Clipboard.setStringAsync(value);
    setCopied(id);
    setTimeout(() => setCopied((c) => (c === id ? null : c)), 1800);
  };

  const details = contacts.filter((c) => c.copy);
  const links = contacts.filter((c) => !c.copy);

  return (
    <Screen backdrop="orange" style={{ paddingTop: insets.top + space.lg }}>
      <Text style={styles.headline}>
        Let’s shoot{'\n'}
        <Text style={{ fontStyle: 'italic' }}>something</Text>
        {'\n'}worth watching.
      </Text>

      {/* Copyable details */}
      <Glass tone="dark">
        {details.map((c, i) => (
          <View key={c.id} style={[styles.detail, i > 0 && styles.divider]}>
            <Text style={styles.label}>{c.label.toUpperCase()}</Text>
            <Pressable
              onPress={() => openUrl(c.url)}
              accessibilityRole="link"
              accessibilityLabel={`${c.label}: ${c.value}`}
              style={{ flex: 1 }}
            >
              <Text style={styles.value} numberOfLines={1}>
                {c.value}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => copy(c.id, c.copy!)}
              accessibilityRole="button"
              accessibilityLabel={`Copy ${c.label}`}
              style={({ pressed }) => pressed && { opacity: 0.7 }}
            >
              <Glass radius={radius.pill} interactive>
                <Text style={styles.copyText}>{copied === c.id ? 'COPIED ✓' : 'COPY'}</Text>
              </Glass>
            </Pressable>
          </View>
        ))}
        <View style={[styles.detail, styles.divider]}>
          <Text style={styles.label}>BASED IN</Text>
          <Text style={[styles.value, { flex: 1 }]}>{profile.location}</Text>
        </View>
      </Glass>

      {/* Tap-to-open links */}
      {links.map((c) => (
        <GlassPressable
          key={c.id}
          tone="dark"
          radius={radius.pill}
          onPress={() => openUrl(c.url)}
          accessibilityLabel={`${c.label}: ${c.value}`}
        >
          <View style={styles.link}>
            <Glass radius={20} style={{ width: 40, height: 40 }} tone={c.id === 'whatsapp' ? 'warm' : 'light'}>
              <View style={styles.iconCenter}>
                <Ionicons name={c.icon} size={20} color={c.id === 'whatsapp' ? '#1F7A45' : '#2B2622'} />
              </View>
            </Glass>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.linkLabel}>{c.label.toUpperCase()}</Text>
              <Text style={styles.linkValue} numberOfLines={1}>
                {c.value}
              </Text>
            </View>
            <Text style={styles.linkArrow}>↗</Text>
          </View>
        </GlassPressable>
      ))}

      <Text style={styles.footer}>
        {profile.name.toUpperCase()} · VIDEO EDITOR, VIDEOGRAPHER, CONTENT CREATOR · © 2026
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headline: { color: CREAM, fontFamily: fonts.serif, fontSize: 40, lineHeight: 46, marginTop: space.sm },
  detail: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(251,246,236,0.3)' },
  label: { color: CREAM, fontFamily: fonts.mono, fontSize: 10, fontWeight: '700', letterSpacing: 1.4, width: 72 },
  value: { color: CREAM, fontSize: 15 },
  copyText: { color: '#2B2622', fontFamily: fonts.mono, fontSize: 10, fontWeight: '700', letterSpacing: 1, paddingHorizontal: 12, paddingVertical: 7 },
  link: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: 10, paddingHorizontal: space.md },
  iconCenter: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  linkLabel: { color: CREAM, fontFamily: fonts.mono, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  linkValue: { color: 'rgba(251,246,236,0.75)', fontSize: 13 },
  linkArrow: { color: CREAM, fontSize: 18, paddingRight: 4 },
  footer: { color: 'rgba(251,246,236,0.85)', fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, textAlign: 'center', marginTop: space.lg },
});
