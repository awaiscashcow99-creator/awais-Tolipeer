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
          headerTitleStyle: { color: colors.text },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="skills" options={{ title: 'Skills' }} />
        <Stack.Screen name="services" options={{ title: 'Services' }} />
        <Stack.Screen name="projects/index" options={{ title: 'Projects' }} />
        <Stack.Screen name="projects/[id]" options={{ title: 'Project' }} />
        <Stack.Screen name="experience/index" options={{ title: 'Experience' }} />
        <Stack.Screen name="experience/[id]" options={{ title: 'Role' }} />
        <Stack.Screen name="education" options={{ title: 'Education & Certifications' }} />
        <Stack.Screen name="achievements" options={{ title: 'Achievements' }} />
        <Stack.Screen name="contact" options={{ title: 'Contact' }} />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}
