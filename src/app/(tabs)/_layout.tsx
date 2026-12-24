import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { Platform, type ColorValue } from 'react-native';
import { colors, fonts } from '../../theme';
import { Glass, type IconName } from '../../components/ui';
import { StyleSheet } from 'react-native';

const tab = (name: IconName, active: IconName) =>
  function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    return <Ionicons name={focused ? active : name} size={24} color={color as string} />;
  };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerTitleStyle: { color: colors.text, fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 24 },
        headerShadowVisible: false,
        tabBarBackground: () => <Glass radius={0} intensity={70} style={StyleSheet.absoluteFill} />,
        tabBarStyle: {
          backgroundColor: 'transparent',
          borderTopColor: 'rgba(255,255,255,0.8)',
          ...(Platform.OS === 'web' ? { height: 64, paddingTop: 6, paddingBottom: 8 } : null),
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 11, fontFamily: fonts.mono, fontWeight: '700' },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', headerShown: false, tabBarIcon: tab('home-outline', 'home') }} />
      <Tabs.Screen name="work" options={{ title: 'Work', tabBarIcon: tab('film-outline', 'film') }} />
      <Tabs.Screen name="experience" options={{ title: 'Experience', headerShown: false, tabBarIcon: tab('briefcase-outline', 'briefcase') }} />
      <Tabs.Screen name="contact" options={{ title: 'Contact', headerShown: false, tabBarIcon: tab('chatbubble-ellipses-outline', 'chatbubble-ellipses') }} />
    </Tabs>
  );
}
