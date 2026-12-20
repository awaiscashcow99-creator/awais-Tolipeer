import { StyleSheet, Text, View } from 'react-native';
import { Card, Chip, Screen, text } from '../components/ui';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <Screen>
      {skills.map((g) => (
        <Card key={g.group}>
          <Text style={text.h3}>{g.group}</Text>
          <View style={styles.chips}>
            {g.items.map((s) => (
              <Chip key={s} label={s} />
            ))}
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
});
