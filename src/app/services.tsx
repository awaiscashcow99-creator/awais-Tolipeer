import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, IconBadge, Screen, openUrl, text } from '../components/ui';
import { contacts, services } from '../data/portfolio';
import { space } from '../theme';

const whatsapp = contacts.find((c) => c.id === 'whatsapp')!;

export default function Services() {
  return (
    <Screen>
      <Text style={text.muted}>From the first shot to the final export — here’s how I can help.</Text>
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
      <View style={styles.ctas}>
        <Button label="See examples" icon="play" variant="secondary" onPress={() => router.push('/work')} />
        <Button label="Get a quote" icon="logo-whatsapp" onPress={() => openUrl(whatsapp.url)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  ctas: { flexDirection: 'row', gap: space.sm, marginTop: space.sm },
});
