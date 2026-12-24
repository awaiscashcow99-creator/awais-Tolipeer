import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { Glass } from '../components/glass';
import { colors, fonts } from '../theme';

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerBackground: () => <Glass radius={0} intensity={70} style={StyleSheet.absoluteFill} />,
          headerTintColor: colors.accent,
          headerTitleStyle: { color: colors.text, fontFamily: fonts.serif },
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
      <StatusBar style="dark" />
    </>
  );
}
