import { Tabs, usePathname, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';

import { fonts, useThemeContext } from '@/constants/theme';
import { profile } from '@/data/profile';

const navItems: { label: string; path: string }[] = [
  { label: 'Home', path: '/' },
  { label: 'Work', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

export default function TabLayout() {
  const { theme: t, isDark, toggleMode } = useThemeContext();
  const router = useRouter();
  const rawPath = usePathname();
  const pathname = rawPath.replace(/^\/\(tabs\)/, '') || '/';
  const { width } = useWindowDimensions();
  const isMobile = width < 900;


  const isItemActive = (targetPath: string) => {
    if (targetPath === '/') return pathname === '/';
    if (targetPath === '/projects') return pathname === '/projects' || pathname.startsWith('/project');
    return pathname === targetPath || pathname.startsWith(targetPath + '/');
  };

  const navLink = (item: { label: string; path: string }) => {
    const active = isItemActive(item.path);
    return (
      <Pressable
        key={item.label}
        onPress={() => router.push(item.path as never)}
        style={({ pressed }) => ({
          opacity: pressed ? 0.7 : 1,
          paddingVertical: 8,
          paddingHorizontal: isMobile ? 10 : 14,
          borderBottomWidth: 2,
          borderBottomColor: active ? t.accent : 'transparent',
        })}>
        <Text
          style={{
            color: active ? t.accent : t.navText,
            fontSize: 14,
            fontFamily: fonts.body,
            fontWeight: '500',
          }}>
          {item.label}
        </Text>
      </Pressable>
    );
  };

  const iconButton = (label: string, onPress: () => void, accessibilityLabel: string) => (
    <Pressable
      key={accessibilityLabel}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => ({
        minWidth: 34,
        height: 34,
        paddingHorizontal: 8,
        borderRadius: 4,
        backgroundColor: t.iconBg,
        borderWidth: 1,
        borderColor: t.iconBorder,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.7 : 1,
      })}>
      <Text style={{ color: t.iconText, fontSize: 12, fontFamily: fonts.mono, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );

  const header = (
    <View
      style={{
        backgroundColor: t.sidebar,
        borderBottomWidth: 1,
        borderBottomColor: t.sidebarBorder,
        paddingHorizontal: isMobile ? 16 : 40,
        paddingTop: isMobile ? 18 : 16,
        paddingBottom: isMobile ? 8 : 16,
        zIndex: 10,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <Pressable onPress={() => router.push('/' as never)} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={{ color: t.accent, fontSize: 16 }}>✦</Text>
          <Text style={{ color: t.text, fontSize: isMobile ? 16 : 18, fontWeight: '800', fontFamily: fonts.display }}>
            {profile.displayName}
          </Text>
        </Pressable>

        {!isMobile ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>{navItems.map(navLink)}</View>
        ) : null}

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {iconButton(isDark ? '☀' : '☾', toggleMode, 'Toggle light or dark theme')}
          {!isMobile ? (
            <Pressable
              onPress={() => router.push('/contact' as never)}
              style={({ pressed }) => ({
                paddingHorizontal: 14,
                height: 34,
                justifyContent: 'center',
                borderRadius: 4,
                borderWidth: 1,
                borderColor: t.text,
                opacity: pressed ? 0.7 : 1,
              })}>
              <Text style={{ color: t.text, fontSize: 13, fontWeight: '500', fontFamily: fonts.body }}>Let&apos;s talk</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      {isMobile ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 2, paddingTop: 10 }}>
          {navItems.map(navLink)}
        </ScrollView>
      ) : null}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      {header}

      <View style={{ flex: 1, backgroundColor: t.tabContentBg }}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: { display: 'none' },
            tabBarShowLabel: false,
            tabBarButton: () => null,
          }}>
          <Tabs.Screen name="index" options={{ title: 'Home' }} />
          <Tabs.Screen name="projects" options={{ title: 'Projects' }} />
          <Tabs.Screen name="about" options={{ title: 'About' }} />
          <Tabs.Screen name="skills" options={{ title: 'Skills' }} />
          <Tabs.Screen name="services" options={{ title: 'Services' }} />
          <Tabs.Screen name="contact" options={{ title: 'Contact' }} />
        </Tabs>
      </View>
    </View>
  );
}
