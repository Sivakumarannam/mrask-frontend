import { LinearGradient } from 'expo-linear-gradient';
import { Platform, Text, View } from 'react-native';

import { ZoomImage } from '@/components/ZoomImage';
import { fonts, useTheme } from '@/constants/theme';
import type { Project } from '@/data/projects';

export function projectCategory(p: Pick<Project, 'demoKind'>) {
  if (p.demoKind === 'rag') return 'AI · RAG';
  if (p.demoKind === 'weather') return 'Full-stack · API';
  return 'Engineering';
}

/**
 * Cover for a project: the project's main image fills the whole area (zooms on hover) with the
 * category, number and title overlaid. Falls back to a designed panel when there is no image.
 * Pass `onPress` to make the cover navigate; without it a click opens the full-screen viewer.
 */
export function ProjectCover({
  project,
  index,
  height = 260,
  onPress,
}: {
  project: Project;
  index: number;
  height?: number;
  onPress?: () => void;
}) {
  const t = useTheme();
  const image = project.images?.[0];

  const overlay = (
    <>
      <LinearGradient
        colors={['rgba(10,10,10,0.55)', 'rgba(10,10,10,0)', 'rgba(10,10,10,0.88)']}
        locations={[0, 0.45, 1]}
        pointerEvents="none"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <View style={{ flex: 1, padding: 22, justifyContent: 'space-between' }} pointerEvents="none">
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: t.accent, fontSize: 13, fontWeight: '600', fontFamily: fonts.body }}>
            {projectCategory(project)}
          </Text>
          <Text style={{ color: '#F4F4F0', fontSize: 13, fontFamily: fonts.body, opacity: 0.8 }}>
            {String(index + 1).padStart(2, '0')}
          </Text>
        </View>
        <View>
          <Text
            style={{
              color: '#F4F4F0',
              fontSize: 26,
              lineHeight: 32,
              fontWeight: '600',
              letterSpacing: -0.4,
              fontFamily: fonts.display,
            }}
            numberOfLines={2}>
            {project.title}
          </Text>
          <Text style={{ color: '#CFCFC8', fontSize: 13, marginTop: 10, fontFamily: fonts.body }} numberOfLines={1}>
            {project.stack.slice(0, 4).join('  ·  ')}
          </Text>
        </View>
      </View>
    </>
  );

  if (image) {
    return (
      <ZoomImage uri={image.url} label={image.caption} style={{ height }} onPress={onPress}>
        {overlay}
      </ZoomImage>
    );
  }

  const grid =
    Platform.OS === 'web'
      ? ({
          backgroundImage: `linear-gradient(${t.border} 1px, transparent 1px), linear-gradient(90deg, ${t.border} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        } as object)
      : {};
  return <View style={[{ height, borderRadius: 6, overflow: 'hidden', borderWidth: 1, borderColor: t.border, backgroundColor: t.cardAlt }, grid]}>{overlay}</View>;
}
