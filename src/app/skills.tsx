import { StyleSheet, Text, View } from 'react-native';
import { Card, Chip, IconBadge, Screen, SectionHeader, text } from '../components/ui';
import { skills, tools } from '../data/portfolio';
import { colors, radius, space } from '../theme';

export default function Skills() {
  return (
    <Screen>
      <SectionHeader title="Software" />
      <View style={styles.tools}>
        {tools.map((t) => (
          <View key={t.name} style={styles.tool}>
            <Text style={styles.toolAbbr}>{t.abbr}</Text>
            <Text style={[text.small, { textAlign: 'center' }]} numberOfLines={1}>
              {t.name}
            </Text>
          </View>
        ))}
      </View>

      <SectionHeader title="Skills" />
      {skills.map((g) => (
        <Card key={g.group}>
          <View style={styles.head}>
            <IconBadge name={g.icon} size={16} />
            <Text style={text.h3}>{g.group}</Text>
          </View>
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
  tools: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  tool: {
    width: '31.5%',
    flexGrow: 1,
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: space.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  toolAbbr: { color: colors.accent, fontSize: 22, fontWeight: '800' },
  head: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginBottom: space.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
});
