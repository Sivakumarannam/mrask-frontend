import { useRouter } from 'expo-router';
import { Text, View, useWindowDimensions } from 'react-native';

import { GlassButton, GlassCard, GlassPage, PageHeader } from '@/components/glass';
import { fonts, useTheme } from '@/constants/theme';
import { services } from '@/data/services';

export default function Services() {
  const t = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= 900;

  return (
    <GlassPage>
      <PageHeader
        eyebrow="Services"
        title="How I can help"
        sub="The kinds of engineering work I take on, from backend APIs to automation, cloud delivery and AI features."
      />

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
        {services.map((s) => (
          <GlassCard key={s.n} padding={wide ? 30 : 22} style={{ flexGrow: 1, flexBasis: wide ? '47%' : '100%' }}>
            <Text style={{ color: t.accent, fontSize: 13, fontFamily: fonts.body }}>{s.n}</Text>
            <Text style={{ color: t.text, fontSize: 22, fontWeight: '600', marginTop: 28, fontFamily: fonts.display }}>{s.title}</Text>
            <Text style={{ color: t.muted, fontSize: 15, lineHeight: 24, marginTop: 10, fontFamily: fonts.body }}>{s.body}</Text>
            <View style={{ marginTop: 18, gap: 8 }}>
              {s.points.map((p) => (
                <View key={p} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                  <Text style={{ color: t.accent, fontSize: 14, lineHeight: 22 }}>✓</Text>
                  <Text style={{ color: t.text, fontSize: 14, lineHeight: 22, flex: 1, fontFamily: fonts.body }}>{p}</Text>
                </View>
              ))}
            </View>
          </GlassCard>
        ))}
      </View>

      <View style={{ marginTop: 40, marginBottom: 32, flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <GlassButton primary label="Start a conversation" onPress={() => router.push('/contact' as never)} />
        <GlassButton label="View my work" onPress={() => router.push('/projects' as never)} />
      </View>
    </GlassPage>
  );
}
