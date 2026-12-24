import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { Platform, type ColorValue } from 'react-native';
import { colors } from '../../theme';
import type { IconName } from '../../components/ui';

const tab = (name: IconName, active: IconName) =>
  function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    return <Ionicons name={focused ? active : name} size={24} color={color as string} />;
  };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerTitleStyle: { color: colors.text, fontWeight: '800', fontSize: 20 },
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          ...(Platform.OS === 'web' ? { height: 64, paddingTop: 6, paddingBottom: 8 } : null),
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', headerShown: false, tabBarIcon: tab('home-outline', 'home') }} />
      <Tabs.Screen name="work" options={{ title: 'Work', tabBarIcon: tab('film-outline', 'film') }} />
      <Tabs.Screen name="experience" options={{ title: 'Experience', tabBarIcon: tab('briefcase-outline', 'briefcase') }} />
      <Tabs.Screen name="contact" options={{ title: 'Contact', tabBarIcon: tab('chatbubble-ellipses-outline', 'chatbubble-ellipses') }} />
    </Tabs>
  );
}
