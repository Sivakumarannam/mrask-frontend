import { useRouter } from 'expo-router';
import { Image, Text, View, useWindowDimensions } from 'react-native';

import { GlassButton, GlassCard, GlassChip, GlassPage, PageHeader } from '@/components/glass';
import { fonts, useTheme } from '@/constants/theme';
import { profile } from '@/data/profile';
import { openGmail, openLink } from '@/lib/links';

const experience = [
  'Python and Perl automation for monitoring, reporting and operations, reducing manual effort by roughly 30–40%.',
  'Network service assurance on SevOne NMS and DISHA (Assure1) for Tata Communications.',
  'MySQL to PostgreSQL database migration and Django REST API work.',
];

const principles = [
  ['Start from the problem', 'I clarify what needs to work and for whom before choosing tools.'],
  ['Build end to end', 'From the interface to the API to the database, so the pieces actually fit together.'],
  ['Keep it dependable', 'Clear errors, sensible limits and simple designs that are easy to maintain.'],
];

export default function About() {
  const t = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= 900;

  const label = (text: string) => (
    <Text style={{ color: t.accent, fontSize: 13, fontWeight: '500', marginBottom: 12, fontFamily: fonts.body }}>{text}</Text>
  );

  return (
    <GlassPage>
      <PageHeader eyebrow="About" title="Hi, I'm Siva Kumar Annam." sub={profile.openTo + '.'} />

      {/* Profile */}
      <GlassCard padding={wide ? 32 : 22}>
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 36 : 22 }}>
          <Image
            source={require('@/assets/images/profile-photo.png')}
            style={{
              width: wide ? 200 : '100%',
              height: wide ? 240 : 300,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.15)',
            }}
            resizeMode="cover"
          />
          <View style={{ flex: 1 }}>
            <Text style={{ color: t.text, fontSize: 26, fontWeight: '600', fontFamily: fonts.display }}>{profile.name}</Text>
            <Text style={{ color: t.accent, fontSize: 16, marginTop: 6, fontFamily: fonts.body }}>{profile.title}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
              <GlassChip label={profile.location} />
              <GlassChip label={`${profile.experienceYears} experience`} />
              <GlassChip label="Open to opportunities" strong />
            </View>
            <Text style={{ color: t.muted, fontSize: 15.5, lineHeight: 26, marginTop: 18, fontFamily: fonts.body }}>{profile.summary}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
              <GlassButton primary label="Email me" onPress={() => openGmail()} />
              <GlassButton label="LinkedIn" onPress={() => openLink(profile.linkedin)} />
              <GlassButton label="GitHub" onPress={() => openLink(profile.github)} />
            </View>
          </View>
        </View>
      </GlassCard>

      {/* Experience */}
      <View style={{ marginTop: 56 }}>
        {label('Experience')}
        <GlassCard padding={wide ? 30 : 22}>
          <Text style={{ color: t.text, fontSize: 20, fontWeight: '600', fontFamily: fonts.display }}>Associate Software Engineer</Text>
          <Text style={{ color: t.muted, fontSize: 14, marginTop: 6, fontFamily: fonts.body }}>
            {profile.company} · Client: {profile.client} · ~2 years
          </Text>
          <View style={{ marginTop: 18, gap: 12 }}>
            {experience.map((line) => (
              <View key={line} style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: t.accent, marginTop: 9 }} />
                <Text style={{ color: t.text, fontSize: 15, lineHeight: 25, flex: 1, fontFamily: fonts.body }}>{line}</Text>
              </View>
            ))}
          </View>
        </GlassCard>
      </View>

      {/* Education + certifications */}
      <View style={{ marginTop: 56 }}>
        {label('Education & certifications')}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
          {profile.education.map((e) => (
            <GlassCard key={e.degree} padding={22} style={{ flexGrow: 1, flexBasis: wide ? '30%' : '100%' }}>
              <Text style={{ color: t.accent, fontSize: 13, fontFamily: fonts.body }}>{e.period}</Text>
              <Text style={{ color: t.text, fontSize: 16, fontWeight: '600', marginTop: 8, lineHeight: 22, fontFamily: fonts.body }}>{e.degree}</Text>
              <Text style={{ color: t.muted, fontSize: 14, marginTop: 6, lineHeight: 20, fontFamily: fonts.body }}>{e.institution}</Text>
              <Text style={{ color: t.muted, fontSize: 13, marginTop: 8, fontFamily: fonts.body }}>{e.score}</Text>
            </GlassCard>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
          {profile.certifications.map((c) => (
            <GlassChip key={c.name} label={`${c.name}${'institution' in c && c.institution ? ' · ' + c.institution : ''} · ${c.year}`} />
          ))}
        </View>
      </View>

      {/* How I work */}
      <View style={{ marginTop: 56 }}>
        {label('How I work')}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
          {principles.map(([title, body], i) => (
            <GlassCard key={title} padding={24} style={{ flexGrow: 1, flexBasis: wide ? '30%' : '100%' }}>
              <Text style={{ color: t.accent, fontSize: 13, fontFamily: fonts.body }}>{String(i + 1).padStart(2, '0')}</Text>
              <Text style={{ color: t.text, fontSize: 18, fontWeight: '600', marginTop: 24, fontFamily: fonts.display }}>{title}</Text>
              <Text style={{ color: t.muted, fontSize: 14.5, lineHeight: 23, marginTop: 8, fontFamily: fonts.body }}>{body}</Text>
            </GlassCard>
          ))}
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 48, marginBottom: 24 }}>
        <GlassButton primary label="See my skills" onPress={() => router.push('/skills' as never)} />
        <GlassButton label="View my work" onPress={() => router.push('/projects' as never)} />
      </View>
    </GlassPage>
  );
}
