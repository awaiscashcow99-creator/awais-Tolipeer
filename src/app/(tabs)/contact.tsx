import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IconBadge, Screen, SectionHeader, openUrl, text } from '../../components/ui';
import { contacts, profile } from '../../data/portfolio';
import { colors, radius, space } from '../../theme';

export default function Contact() {
  return (
    <Screen>
      <View style={{ gap: space.sm }}>
        <Text style={text.h1}>Let’s create something together</Text>
        <Text style={text.muted}>
          Reels, ads, brand films or a full shoot — message me and I’ll get back to you quickly. Tap any option below.
        </Text>
      </View>

      {contacts.map((c) => (
        <Pressable
          key={c.id}
          onPress={() => openUrl(c.url)}
          accessibilityRole="button"
          accessibilityLabel={`${c.label}: ${c.value}`}
          style={({ pressed }) => [styles.row, c.id === 'whatsapp' && styles.primary, pressed && { opacity: 0.85 }]}
        >
          <IconBadge
            name={c.icon}
            size={18}
            color={c.id === 'whatsapp' ? '#fff' : colors.accent}
            background={c.id === 'whatsapp' ? 'rgba(255,255,255,0.2)' : undefined}
          />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[text.h3, c.id === 'whatsapp' && { color: '#fff' }]}>{c.label}</Text>
            <Text style={[text.small, c.id === 'whatsapp' && { color: 'rgba(255,255,255,0.85)' }]} numberOfLines={1}>
              {c.value}
            </Text>
          </View>
          <Ionicons name="arrow-forward" size={18} color={c.id === 'whatsapp' ? '#fff' : colors.faint} />
        </Pressable>
      ))}

      <SectionHeader title="Details" />
      <View style={styles.facts}>
        <View style={styles.fact}>
          <Ionicons name="location" size={18} color={colors.accent} />
          <Text style={text.small}>Based in</Text>
          <Text style={text.h3}>{profile.location}</Text>
        </View>
        <View style={styles.fact}>
          <Ionicons name="language" size={18} color={colors.accent} />
          <Text style={text.small}>Languages</Text>
          <Text style={text.h3}>{profile.languages.map((l) => l.name).join(' · ')}</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  primary: { backgroundColor: '#128C4A', borderColor: '#128C4A' },
  facts: { flexDirection: 'row', gap: space.sm },
  fact: {
    flex: 1,
    gap: 4,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
});
