import { Text } from 'react-native';
import { Card, Screen, text } from '../components/ui';
import { achievements } from '../data/portfolio';

export default function Achievements() {
  return (
    <Screen>
      {achievements.map((a, i) => (
        <Card key={i}>
          <Text style={text.body}>🏆 {a}</Text>
        </Card>
      ))}
    </Screen>
  );
}
