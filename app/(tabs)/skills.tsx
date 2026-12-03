import { Text, View, useWindowDimensions } from 'react-native';

import { GlassCard, GlassChip, GlassPage, PageHeader } from '@/components/glass';
import { fonts, useTheme } from '@/constants/theme';
import { skillGroups } from '@/data/profile';

export default function Skills() {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const wide = width >= 900;

  return (
    <GlassPage>
      <PageHeader
        eyebrow="Skills"
        title="Tools I work with"
        sub="The languages, frameworks and platforms I use to build, automate and ship software."
      />

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
        {skillGroups.map((group, i) => (
          <GlassCard key={group.title} padding={24} style={{ flexGrow: 1, flexBasis: wide ? '47%' : '100%' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
              <Text style={{ color: t.text, fontSize: 18, fontWeight: '600', fontFamily: fonts.display, flex: 1 }}>{group.title}</Text>
              <Text style={{ color: t.accent, fontSize: 13, fontFamily: fonts.body }}>{String(i + 1).padStart(2, '0')}</Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {group.items.map((item) => (
                <GlassChip key={item} label={item} />
              ))}
            </View>
          </GlassCard>
        ))}
      </View>
      <View style={{ height: 32 }} />
    </GlassPage>
  );
}
