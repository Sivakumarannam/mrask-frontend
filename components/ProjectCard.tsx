import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Chip } from '@/components/ui';
import { ProjectCover } from '@/components/ProjectCover';
import { fonts, useTheme } from '@/constants/theme';
import type { Project } from '@/data/projects';
import { openLink } from '@/lib/links';

/** Case-study card: designed cover, title, one-line pitch, stack and links. */
export function ProjectCard({ p, index = 0 }: { p: Project; index?: number }) {
  const t = useTheme();
  const router = useRouter();
  const open = () => router.push(('/project/' + p.id) as never);

  return (
    <View style={{ flexGrow: 1, flexBasis: 420, minWidth: 300, marginBottom: 12 }}>
      <ProjectCover project={p} index={index} onPress={open} />

      <View style={{ paddingTop: 18 }}>
        <Text style={{ color: t.muted, fontSize: 14, lineHeight: 22, fontFamily: fonts.body }}>{p.tagline}</Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
          {p.stack.slice(0, 6).map((s) => (
            <Chip key={s} label={s} />
          ))}
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 22, marginTop: 18 }}>
          <Pressable onPress={open}>
            <Text style={{ color: t.accent, fontSize: 14, fontWeight: '600', fontFamily: fonts.body }}>View case study →</Text>
          </Pressable>
          {p.demoUrl ? (
            <Pressable onPress={() => openLink(p.demoUrl as string)}>
              <Text style={{ color: t.text, fontSize: 14, fontFamily: fonts.body }}>Live demo ↗</Text>
            </Pressable>
          ) : null}
          {p.github && p.github.trim() !== '' ? (
            <Pressable onPress={() => openLink(p.github)}>
              <Text style={{ color: t.text, fontSize: 14, fontFamily: fonts.body }}>Source code ↗</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}
