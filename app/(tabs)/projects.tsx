import { Text, View } from 'react-native';

import { ProjectCard } from '@/components/ProjectCard';
import { ProjectSkeletonCard } from '@/components/Skeleton';
import { Screen } from '@/components/ui';
import { fonts, useTheme } from '@/constants/theme';
import { useProjects } from '@/lib/useProjects';

export default function Projects() {
  const t = useTheme();
  const { projects, loading } = useProjects();

  return (
    <Screen>
      <View style={{ marginTop: 36, marginBottom: 32 }}>
        <Text style={{ color: t.accent, fontSize: 13, fontWeight: '500', fontFamily: fonts.body, marginBottom: 14 }}>
          Selected work
        </Text>
        <Text
          style={{
            color: t.text,
            fontSize: 44,
            lineHeight: 52,
            fontWeight: '600',
            letterSpacing: -1,
            fontFamily: fonts.display,
          }}>
          Projects I&apos;ve built
        </Text>
        <Text style={{ color: t.muted, fontSize: 16, lineHeight: 26, marginTop: 16, maxWidth: 560, fontFamily: fonts.body }}>
          A few products I designed and built end to end, with the code, the thinking behind them and, where it
          makes sense, a live demo you can try.
        </Text>
      </View>

      {loading && projects.length === 0 ? (
        <>
          <ProjectSkeletonCard />
          <ProjectSkeletonCard />
        </>
      ) : null}

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 28 }}>
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} index={i} />
        ))}
      </View>
    </Screen>
  );
}
