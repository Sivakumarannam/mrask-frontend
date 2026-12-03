import type { ReactNode } from 'react';
import { Platform, Pressable, Text, View, useWindowDimensions } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { Screen } from '@/components/ui';
import { fonts, useThemeContext } from '@/constants/theme';

const web = (o: object) => (Platform.OS === 'web' ? o : {});

/** Frosted-glass surface: translucent fill, blurred backdrop, hairline border and a soft top highlight. */
export function GlassCard({
  children,
  style,
  padding = 24,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
}) {
  const { isDark } = useThemeContext();
  return (
    <View
      style={[
        {
          borderRadius: 18,
          padding,
          borderWidth: 1,
          borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
          backgroundColor: isDark ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.6)',
          overflow: 'hidden',
        },
        web({
          backdropFilter: 'blur(22px) saturate(150%)',
          WebkitBackdropFilter: 'blur(22px) saturate(150%)',
          boxShadow: isDark
            ? 'inset 0 1px 0 rgba(255,255,255,0.10), 0 10px 40px rgba(0,0,0,0.35)'
            : 'inset 0 1px 0 rgba(255,255,255,0.8), 0 10px 30px rgba(0,0,0,0.06)',
        }),
        style,
      ]}>
      {children}
    </View>
  );
}

export function GlassChip({ label, strong = false }: { label: string; strong?: boolean }) {
  const { theme: t, isDark } = useThemeContext();
  return (
    <View
      style={{
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: strong ? t.accent : isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.1)',
        backgroundColor: strong ? t.navActive : isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.7)',
      }}>
      <Text style={{ color: strong ? t.accent : t.chipText, fontSize: 12.5, fontWeight: '500', fontFamily: fonts.body }}>
        {label}
      </Text>
    </View>
  );
}

export function GlassButton({ label, onPress, primary = false }: { label: string; onPress: () => void; primary?: boolean }) {
  const { theme: t, isDark } = useThemeContext();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        paddingHorizontal: 18,
        paddingVertical: 12,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: primary ? t.accent : isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.12)',
        backgroundColor: primary ? t.accent : isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.7)',
        opacity: pressed ? 0.8 : 1,
      })}>
      <Text style={{ color: primary ? '#0A0A0A' : t.text, fontSize: 14, fontWeight: '600', fontFamily: fonts.body }}>{label}</Text>
    </Pressable>
  );
}

/** Page wrapper: normal Screen plus soft colour blobs behind the content so the glass has something to blur. */
export function GlassPage({ children }: { children: ReactNode }) {
  const { isDark } = useThemeContext();
  const lime = isDark ? 'rgba(198,244,50,0.20)' : 'rgba(132,204,22,0.28)';
  const teal = isDark ? 'rgba(45,212,191,0.14)' : 'rgba(45,212,191,0.22)';
  const blob = (color: string, size: number, style: ViewStyle) => (
    <View
      pointerEvents="none"
      style={[
        { position: 'absolute', width: size, height: size },
        web({ backgroundImage: `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 65%)` }),
        style,
      ]}
    />
  );
  return (
    <Screen>
      <View style={{ position: 'relative' }}>
        <View pointerEvents="none" style={{ position: 'absolute', top: 0, bottom: 0, left: -18, right: -18, overflow: 'hidden' }}>
          {blob(lime, 560, { top: -120, right: -60 })}
          {blob(teal, 520, { top: '32%', left: -140 })}
          {blob(lime, 520, { top: '62%', right: -120 })}
          {blob(teal, 480, { bottom: -80, left: '10%' })}
        </View>
        {children}
      </View>
    </Screen>
  );
}

export function PageHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  const { theme: t } = useThemeContext();
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  return (
    <View style={{ marginTop: 36, marginBottom: 32 }}>
      <Text style={{ color: t.accent, fontSize: 13, fontWeight: '500', fontFamily: fonts.body, marginBottom: 14 }}>{eyebrow}</Text>
      <Text
        style={{
          color: t.text,
          fontSize: wide ? 48 : 34,
          lineHeight: wide ? 56 : 42,
          fontWeight: '600',
          letterSpacing: -1,
          fontFamily: fonts.display,
        }}>
        {title}
      </Text>
      {sub ? (
        <Text style={{ color: t.muted, fontSize: 16, lineHeight: 26, marginTop: 16, maxWidth: 620, fontFamily: fonts.body }}>{sub}</Text>
      ) : null}
    </View>
  );
}
