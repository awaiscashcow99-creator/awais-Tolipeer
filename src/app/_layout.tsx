import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../theme';

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.accent,
          headerTitleStyle: { color: colors.text, fontWeight: '700' },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="work/[category]" options={{ title: 'Work' }} />
        <Stack.Screen name="experience/[id]" options={{ title: 'Experience' }} />
        <Stack.Screen name="about" options={{ title: 'About me' }} />
        <Stack.Screen name="skills" options={{ title: 'Skills & tools' }} />
        <Stack.Screen name="services" options={{ title: 'Services' }} />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}
