import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, Text, useWindowDimensions, View } from 'react-native';

import { ProjectCover, projectCategory } from '@/components/ProjectCover';
import { RAGDemo } from '@/components/RAGDemo';
import { ZoomImage } from '@/components/ZoomImage';
import { WeatherDemo } from '@/components/WeatherDemo';
import { Button, Chip, Screen } from '@/components/ui';
import { fonts, useTheme } from '@/constants/theme';
import { projects as defaultProjects } from '@/data/projects';
import { openLink } from '@/lib/links';
import { useProjects } from '@/lib/useProjects';

export function generateStaticParams(): { slug: string }[] {
  return defaultProjects.map((p) => ({ slug: p.id }));
}

function Section({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ marginTop: 64 }}>
      <Text style={{ color: t.accent, fontSize: 13, fontWeight: '500', fontFamily: fonts.body, marginBottom: 10 }}>{label}</Text>
      <Text
        style={{
          color: t.text,
          fontSize: 28,
          lineHeight: 34,
          fontWeight: '600',
          letterSpacing: -0.5,
          fontFamily: fonts.display,
          marginBottom: 22,
        }}>
        {title}
      </Text>
      {children}
    </View>
  );
}

export default function ProjectDetail() {
  const t = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { projects, loading } = useProjects();

  const index = projects.findIndex((x) => x.id === slug);
  const p = index >= 0 ? projects[index] : undefined;
  // images[1] is the architecture diagram; images[0] was an app mockup with placeholder content, so it is not shown.
  const archImage = p?.images?.[1];

  return (
    <Screen>
      <Stack.Screen options={{ headerShown: false }} />

      <Pressable onPress={() => router.replace('/projects')} style={{ marginTop: 28, alignSelf: 'flex-start' }}>
        <Text style={{ color: t.muted, fontSize: 14, fontFamily: fonts.body }}>← All projects</Text>
      </Pressable>

      {loading && !p ? <ActivityIndicator color={t.accent} style={{ marginTop: 40 }} /> : null}
      {!loading && !p ? (
        <Text style={{ color: t.text, fontSize: 18, marginTop: 30, fontFamily: fonts.body }}>Project not found.</Text>
      ) : null}

      {p ? (
        <>
          {/* Header */}
          <View style={{ marginTop: 28 }}>
            <Text style={{ color: t.accent, fontSize: 13, fontWeight: '500', fontFamily: fonts.body, marginBottom: 14 }}>
              {projectCategory(p)}
            </Text>
            <Text
              style={{
                color: t.text,
                fontSize: wide ? 52 : 32,
                lineHeight: wide ? 60 : 40,
                fontWeight: '600',
                letterSpacing: -1.2,
                fontFamily: fonts.display,
              }}>
              {p.title}
            </Text>
            <Text style={{ color: t.muted, fontSize: 18, lineHeight: 28, marginTop: 18, maxWidth: 680, fontFamily: fonts.body }}>
              {p.tagline}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 26 }}>
              {p.demoUrl ? <Button label="Open live demo" onPress={() => openLink(p.demoUrl as string)} /> : null}
              {p.github && p.github.trim() !== '' ? (
                <Button label="View source" variant="secondary" onPress={() => openLink(p.github)} />
              ) : null}
            </View>
          </View>

          <View style={{ marginTop: 40 }}>
            <ProjectCover project={p} index={index} height={wide ? 360 : 240} />
          </View>

          {/* Facts row */}
          <View
            style={{
              flexDirection: wide ? 'row' : 'column',
              gap: wide ? 40 : 18,
              marginTop: 40,
              paddingTop: 24,
              borderTopWidth: 1,
              borderTopColor: t.border,
            }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: t.muted, fontSize: 13, fontFamily: fonts.body }}>Role</Text>
              <Text style={{ color: t.text, fontSize: 15, marginTop: 6, lineHeight: 22, fontFamily: fonts.body }}>{p.role}</Text>
            </View>
            <View style={{ flex: 2 }}>
              <Text style={{ color: t.muted, fontSize: 13, fontFamily: fonts.body }}>Built with</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                {p.stack.map((s) => (
                  <Chip key={s} label={s} />
                ))}
              </View>
            </View>
          </View>

          {/* Overview */}
          <Section label="Overview" title="About the project">
            <Text style={{ color: t.muted, fontSize: 16, lineHeight: 28, maxWidth: 760, fontFamily: fonts.body }}>{p.summary}</Text>
          </Section>

          {/* Results */}
          {p.architecture?.metrics?.length ? (
            <Section label="Results" title="Highlights in numbers">
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
                {p.architecture.metrics.map((m) => (
                  <View
                    key={m.label}
                    style={{
                      flexGrow: 1,
                      flexBasis: wide ? '22%' : '45%',
                      borderWidth: 1,
                      borderColor: t.border,
                      borderRadius: 6,
                      backgroundColor: t.card,
                      padding: 20,
                    }}>
                    <Text style={{ color: t.text, fontSize: 26, fontWeight: '600', fontFamily: fonts.display }}>{m.value}</Text>
                    <Text style={{ color: t.muted, fontSize: 13, lineHeight: 18, marginTop: 8, fontFamily: fonts.body }}>{m.label}</Text>
                  </View>
                ))}
              </View>
            </Section>
          ) : null}

          {/* Live demos (these call the real backend) */}
          {p.demoKind === 'weather' ? (
            <Section label="Live demo" title="Try the weather API">
              <Text style={{ color: t.muted, fontSize: 15, lineHeight: 24, maxWidth: 720, marginTop: -8, marginBottom: 20, fontFamily: fonts.body }}>
                Type any city. The app calls this project&apos;s Django API at /api/weather/, which gets the city&apos;s
                coordinates from the Open-Meteo Geocoding API and the forecast from the Open-Meteo Forecast API, then
                returns the result below.
              </Text>
              <View style={{ borderWidth: 1, borderColor: t.border, borderRadius: 6, backgroundColor: t.card, padding: 22 }}>
                <WeatherDemo />
              </View>
            </Section>
          ) : null}
          {p.demoKind === 'rag' ? (
            <Section label="Live demo" title="Try it with your own document">
              <RAGDemo />
            </Section>
          ) : null}

          {/* What I built */}
          <Section label="Contribution" title="What I built">
            {p.highlights.map((h, i) => (
              <View
                key={h}
                style={{
                  flexDirection: 'row',
                  gap: 18,
                  paddingVertical: 16,
                  borderTopWidth: 1,
                  borderTopColor: t.border,
                  borderBottomWidth: i === p.highlights.length - 1 ? 1 : 0,
                  borderBottomColor: t.border,
                }}>
                <Text style={{ color: t.accent, fontSize: 13, width: 28, fontFamily: fonts.body }}>{String(i + 1).padStart(2, '0')}</Text>
                <Text style={{ color: t.text, fontSize: 15, lineHeight: 24, flex: 1, fontFamily: fonts.body }}>{h}</Text>
              </View>
            ))}
          </Section>

          {/* How it works */}
          {p.architecture?.flow?.length ? (
            <Section label="Architecture" title="How it works">
              {p.architecture.description ? (
                <Text style={{ color: t.muted, fontSize: 16, lineHeight: 28, maxWidth: 760, marginBottom: 26, fontFamily: fonts.body }}>
                  {p.architecture.description}
                </Text>
              ) : null}

              {/* Architecture diagram (second image of the project) with its explanation */}
              {archImage ? (
                <View style={{ marginBottom: 30 }}>
                  <ZoomImage uri={archImage.url} label={archImage.caption} fit="contain" style={{ width: '100%', aspectRatio: 1376 / 768 }} />
                  <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 40 : 8, marginTop: 16 }}>
                    <Text style={{ color: t.text, fontSize: 15, fontWeight: '600', flex: 1, lineHeight: 22, fontFamily: fonts.body }}>
                      {archImage.caption}
                    </Text>
                    <Text style={{ color: t.muted, fontSize: 14, lineHeight: 22, flex: 2, fontFamily: fonts.body }}>
                      {archImage.technicalDetails}
                    </Text>
                  </View>
                </View>
              ) : null}
              <View>
                {p.architecture.flow.map((stage, i) => {
                  const [title, ...rest] = stage.split('➔');
                  const detail = rest.join('➔').trim();
                  const last = i === p.architecture.flow.length - 1;
                  return (
                    <View key={stage} style={{ flexDirection: 'row', gap: 18 }}>
                      <View style={{ alignItems: 'center' }}>
                        <View
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 17,
                            backgroundColor: t.accent,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                          <Text style={{ color: '#0A0A0A', fontSize: 14, fontWeight: '700', fontFamily: fonts.body }}>{i + 1}</Text>
                        </View>
                        {!last ? <View style={{ width: 2, flex: 1, backgroundColor: t.border, marginVertical: 4 }} /> : null}
                      </View>
                      <View style={{ flex: 1, paddingBottom: last ? 0 : 26 }}>
                        <Text style={{ color: t.muted, fontSize: 12, fontFamily: fonts.body }}>Step {i + 1}</Text>
                        <Text style={{ color: t.text, fontSize: 18, fontWeight: '600', marginTop: 2, fontFamily: fonts.display }}>
                          {title.trim()}
                        </Text>
                        {detail ? (
                          <Text style={{ color: t.muted, fontSize: 15, lineHeight: 24, marginTop: 6, fontFamily: fonts.body }}>{detail}</Text>
                        ) : null}
                      </View>
                    </View>
                  );
                })}
              </View>
            </Section>
          ) : null}

          <View style={{ height: 40 }} />
        </>
      ) : null}
    </Screen>
  );
}
