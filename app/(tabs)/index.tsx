import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { ActivityIndicator, Image, Platform, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';

import { Button, Chip, Screen, Stat } from '@/components/ui';
import { fonts, useTheme } from '@/constants/theme';
import { profile, skillGroups } from '@/data/profile';
import { services } from '@/data/services';
import { openGmail, openLink } from '@/lib/links';
import { useProjects } from '@/lib/useProjects';

/** `// LABEL` mono eyebrow used by every section, as in the Dribbble concept. */
function Eyebrow({ children }: { children: string }) {
  const t = useTheme();
  return (
    <Text style={{ color: t.accent, fontSize: 12, letterSpacing: 1.4, fontFamily: fonts.mono, marginBottom: 12 }}>
      {'// '}
      {children}
    </Text>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  const t = useTheme();
  return (
    <Text
      style={{
        color: t.text,
        fontSize: 34,
        lineHeight: 38,
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: -0.5,
        fontFamily: fonts.display,
      }}>
      {children}
    </Text>
  );
}

export default function Home() {
  const t = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { projects, loading } = useProjects();
  const wide = width >= 900;
  const gridBg =
    Platform.OS === 'web'
      ? ({
          backgroundImage: `linear-gradient(${t.border} 1px, transparent 1px), linear-gradient(90deg, ${t.border} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        } as object)
      : {};

  return (
    <Screen>
      {/* HERO */}
      <View
        style={[
          {
            marginTop: 8,
            borderWidth: 1,
            borderColor: t.border,
            borderRadius: 8,
            backgroundColor: t.card,
            overflow: 'hidden',
            paddingHorizontal: wide ? 56 : 22,
            paddingTop: wide ? 72 : 40,
            paddingBottom: 28,
          },
          gridBg,
        ]}>
        <LinearGradient
          colors={['rgba(198,244,50,0.16)', 'rgba(198,244,50,0)']}
          start={{ x: 1, y: 0 }}
          end={{ x: 0.3, y: 0.7 }}
          pointerEvents="none"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />

        <Text
          style={{
            color: t.text,
            fontSize: wide ? 84 : 38,
            lineHeight: wide ? 92 : 46,
            fontWeight: '600',
            letterSpacing: wide ? -2 : -1,
            fontFamily: fonts.display,
          }}>
          Siva Kumar{'\n'}Annam
        </Text>
        <Text style={{ color: t.muted, fontSize: wide ? 22 : 17, marginTop: 20, fontFamily: fonts.body }}>
          {profile.title}
        </Text>

        <View
          style={{
            flexDirection: wide ? 'row' : 'column',
            justifyContent: 'space-between',
            alignItems: wide ? 'flex-end' : 'flex-start',
            gap: 24,
            marginTop: wide ? 40 : 24,
          }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Button label="View my work" onPress={() => router.push('/projects' as never)} />
            <Button label="Email me" variant="secondary" onPress={() => openGmail()} />
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 8,
            marginTop: wide ? 56 : 32,
            borderTopWidth: 1,
            borderTopColor: t.border,
            paddingTop: 16,
          }}>
          <Text style={{ color: t.muted, fontSize: 13, fontFamily: fonts.body }}>
            {profile.location}
          </Text>
          <Text style={{ color: t.accent, fontSize: 13, fontFamily: fonts.body }}>
            Available for new opportunities
          </Text>
        </View>
      </View>

      {/* PHILOSOPHY / ABOUT */}
      <View
        style={{
          flexDirection: wide ? 'row' : 'column',
          gap: wide ? 56 : 28,
          marginTop: wide ? 88 : 56,
          alignItems: wide ? 'center' : 'stretch',
        }}>
        <View
          style={{
            width: wide ? 340 : '100%',
            aspectRatio: wide ? 0.85 : 1.2,
            borderRadius: 4,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: t.border,
            backgroundColor: t.card,
          }}>
          <Image
            source={require('@/assets/images/profile-photo.png')}
            style={{ width: '100%', height: '100%', ...(Platform.OS === 'web' ? ({ filter: 'grayscale(1) contrast(1.05)' } as object) : {}) }}
            resizeMode="cover"
          />
        </View>
        <View style={{ flex: 1 }}>
          <Eyebrow>ABOUT</Eyebrow>
          <Text
            style={{
              color: t.text,
              fontSize: wide ? 36 : 26,
              lineHeight: wide ? 42 : 32,
              fontWeight: '700',
              fontFamily: fonts.display,
            }}>
            Reliable systems, built with quiet precision.
          </Text>
          <Text style={{ color: t.muted, fontSize: 15, lineHeight: 24, marginTop: 18, maxWidth: 640, fontFamily: fonts.body }}>
            {profile.summary}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
            <Stat value={profile.experienceYears.replace(' ', '')} label="Experience" />
            <Stat value={String(projects.length || 4)} label="Featured projects" />
            <Stat value="35%" label="Manual effort cut" />
          </View>
        </View>
      </View>

      {/* SERVICES */}
      <View style={{ marginTop: wide ? 96 : 64 }}>
        <Eyebrow>EXPERTISE</Eyebrow>
        <SectionTitle>Services</SectionTitle>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 24 }}>
          {services.map((s) => (
            <View
              key={s.n}
              style={{
                flexGrow: 1,
                flexBasis: wide ? '23%' : '100%',
                minWidth: wide ? 220 : 0,
                borderWidth: 1,
                borderColor: t.border,
                borderRadius: 4,
                backgroundColor: t.card,
                padding: 22,
                minHeight: 200,
              }}>
              <Text style={{ color: t.accent, fontSize: 12, fontFamily: fonts.mono }}>{s.n}</Text>
              <Text style={{ color: t.text, fontSize: 18, fontWeight: '700', marginTop: 40, fontFamily: fonts.display }}>
                {s.title}
              </Text>
              <Text style={{ color: t.muted, fontSize: 13, lineHeight: 20, marginTop: 10, fontFamily: fonts.body }}>{s.body}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* TECH STRIP */}
      <View style={{ marginTop: 40, borderTopWidth: 1, borderBottomWidth: 1, borderColor: t.border, paddingVertical: 18 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 36, alignItems: 'center' }}>
          {['Python', 'Django', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS', 'LangChain', 'React Native', 'SevOne', 'Terraform'].map(
            (name) => (
              <Text key={name} style={{ color: t.muted, fontSize: 15, fontWeight: '700', fontFamily: fonts.display }}>
                {name}
              </Text>
            ),
          )}
        </ScrollView>
      </View>

      {/* SELECTED WORK */}
      <View style={{ marginTop: wide ? 96 : 64 }}>
        <Eyebrow>PORTFOLIO</Eyebrow>
        <SectionTitle>Selected artifacts</SectionTitle>
        {loading ? <ActivityIndicator color={t.accent} style={{ marginVertical: 20 }} /> : null}
        <View style={{ marginTop: 24, borderTopWidth: 1, borderTopColor: t.border }}>
          {projects.map((p, i) => (
            <Pressable
              key={p.id}
              onPress={() => router.push(('/project/' + p.id) as never)}
              style={({ pressed }) => ({
                flexDirection: wide ? 'row' : 'column',
                alignItems: wide ? 'center' : 'flex-start',
                gap: wide ? 32 : 10,
                paddingVertical: 26,
                borderBottomWidth: 1,
                borderBottomColor: t.border,
                opacity: pressed ? 0.75 : 1,
              })}>
              <Text style={{ color: t.accent, fontSize: 12, fontFamily: fonts.mono, width: 36 }}>
                {String(i + 1).padStart(2, '0')}
              </Text>
              <View style={{ flex: 1 }}>
                <Text style={{ color: t.text, fontSize: wide ? 24 : 19, fontWeight: '700', fontFamily: fonts.display }}>
                  {p.title}
                </Text>
                <Text style={{ color: t.muted, fontSize: 14, lineHeight: 21, marginTop: 6, fontFamily: fonts.body }}>
                  {p.tagline}
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                  {p.stack.slice(0, 5).map((s) => (
                    <Chip key={s} label={s} />
                  ))}
                </View>
              </View>
              <Text style={{ color: t.accent, fontSize: 24 }}>↗</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* SKILLS */}
      <View style={{ marginTop: wide ? 96 : 64 }}>
        <Eyebrow>STACK</Eyebrow>
        <SectionTitle>Tools of the trade</SectionTitle>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 24 }}>
          {skillGroups.map((g) => (
            <View
              key={g.title}
              style={{
                flexGrow: 1,
                flexBasis: wide ? '31%' : '100%',
                borderWidth: 1,
                borderColor: t.border,
                borderRadius: 4,
                backgroundColor: t.card,
                padding: 20,
              }}>
              <Text style={{ color: t.text, fontWeight: '700', marginBottom: 12, fontFamily: fonts.display }}>{g.title}</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                {g.items.map((s) => (
                  <Chip key={s} label={s} />
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* CTA */}
      <View
        style={{
          marginTop: wide ? 96 : 64,
          borderWidth: 1,
          borderColor: t.border,
          borderRadius: 8,
          backgroundColor: t.card,
          padding: wide ? 64 : 28,
          alignItems: 'center',
          overflow: 'hidden',
        }}>
        <LinearGradient
          colors={['rgba(198,244,50,0)', 'rgba(198,244,50,0.18)']}
          pointerEvents="none"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />
        <Text
          style={{
            color: t.text,
            textAlign: 'center',
            fontSize: wide ? 56 : 30,
            lineHeight: wide ? 60 : 34,
            fontWeight: '800',
            textTransform: 'uppercase',
            fontFamily: fonts.display,
          }}>
          Let&apos;s create{'\n'}something extraordinary
        </Text>
        <Text style={{ color: t.muted, textAlign: 'center', fontSize: 15, marginTop: 16, maxWidth: 480, fontFamily: fonts.body }}>
          {profile.openTo}.
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 28, justifyContent: 'center' }}>
          <Button label="Start a conversation" onPress={() => router.push('/contact' as never)} />
          <Button label="GitHub" variant="secondary" onPress={() => openLink(profile.github)} />
          <Button label="LinkedIn" variant="secondary" onPress={() => openLink(profile.linkedin)} />
        </View>
      </View>
    </Screen>
  );
}
