import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, Chip, IconBadge, Screen, SectionHeader, openUrl, text } from '../components/ui';
import { contacts, expertise, profile, services } from '../data/portfolio';
import { space } from '../theme';

const whatsapp = contacts.find((c) => c.id === 'whatsapp')!;

export default function Services() {
  return (
    <Screen>
      <Text style={text.eyebrow}>Let your brand’s vision become a reality.</Text>
      {services.map((s) => (
        <Card key={s.title}>
          <View style={styles.row}>
            <IconBadge name={s.icon} size={20} />
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={text.h3}>{s.title}</Text>
              <Text style={text.muted}>{s.description}</Text>
            </View>
          </View>
        </Card>
      ))}
      <SectionHeader title="Expertise" />
      <Text style={text.eyebrow}>Sequence 01 · Expertise</Text>
      <View style={styles.chips}>
        {expertise.map((e) => (
          <Chip key={e} label={e} />
        ))}
      </View>
      <SectionHeader title="Industries served" />
      <View style={styles.chips}>
        {profile.industries.map((e) => (
          <Chip key={e.label} label={e.label} emoji={e.emoji} />
        ))}
      </View>
      <View style={styles.ctas}>
        <Button label="See examples" icon="play" variant="secondary" onPress={() => router.push('/work')} />
        <Button label="Get a quote" icon="logo-whatsapp" onPress={() => openUrl(whatsapp.url)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  ctas: { flexDirection: 'row', gap: space.sm, marginTop: space.sm },
});
