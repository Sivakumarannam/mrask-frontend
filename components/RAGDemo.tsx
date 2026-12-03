import { useRef, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { Button, Chip } from '@/components/ui';
import { fonts, useTheme } from '@/constants/theme';
import { COLD_START_TIMEOUT_MS, streamRagQuestion } from '@/lib/api';

const SAMPLE_NAME = 'sample-employee-handbook.txt';
const SAMPLE_TEXT = `Employee Handbook (sample document)

Leave policy
Every full-time employee receives 24 days of paid leave per year, plus 10 public holidays. Up to 8 unused leave days can be carried over to the next calendar year. Sick leave is separate: 12 days per year, and a doctor's note is needed for absences longer than 3 consecutive days.

Remote work
Employees may work remotely up to 3 days per week with their manager's approval. Everyone is expected to be reachable between 10:00 and 16:00 local time. Core team meetings are held every Tuesday and Thursday at 11:00.

Expenses and travel
Business travel must be approved at least 7 days in advance. Hotel stays are reimbursed up to 150 USD per night. Meals are reimbursed up to 40 USD per day. Receipts must be submitted within 30 days of the trip.

Equipment
New joiners receive a laptop and a monitor. Equipment must be returned within 5 working days of leaving the company.`;

const SAMPLE_QUESTIONS = [
  'How many days of paid leave do employees get?',
  'Can unused leave be carried over?',
  'What is the hotel reimbursement limit?',
];
const GENERIC_QUESTIONS = ['Summarize this document.', 'What are the key points?', 'List any dates, amounts or deadlines mentioned.'];

type Source = { name: string; size: number; file: File | Blob; isSample: boolean };
type QA = { id: string; question: string; answer: string; sources: string[]; state: 'working' | 'done' | 'error'; error?: string };

const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);
const ext = (name: string) => (name.split('.').pop() || '').toUpperCase().slice(0, 4);

export function RAGDemo() {
  const t = useTheme();
  const [source, setSource] = useState<Source | null>(null);
  const [fileError, setFileError] = useState('');
  const [question, setQuestion] = useState('');
  const [thread, setThread] = useState<QA[]>([]);
  const busy = thread.some((q) => q.state === 'working');
  const scrollRef = useRef<ScrollView>(null);

  const panel = { borderWidth: 1, borderColor: t.border, borderRadius: 6, backgroundColor: t.card } as const;
  const stepLabel = (n: number, text: string) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
      <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: t.accent, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#0A0A0A', fontSize: 12, fontWeight: '700', fontFamily: fonts.body }}>{n}</Text>
      </View>
      <Text style={{ color: t.text, fontSize: 15, fontWeight: '600', fontFamily: fonts.body }}>{text}</Text>
    </View>
  );

  const browse = () => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.docx,.txt';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      if (!/\.(pdf|docx|txt)$/i.test(file.name)) {
        setFileError('Please choose a PDF, DOCX or TXT file.');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setFileError('That file is larger than 10 MB. Please choose a smaller one.');
        return;
      }
      setFileError('');
      setThread([]);
      setSource({ name: file.name, size: file.size, file, isSample: false });
    };
    input.click();
  };

  const useSample = () => {
    const blob = new Blob([SAMPLE_TEXT], { type: 'text/plain' });
    setFileError('');
    setThread([]);
    setSource({ name: SAMPLE_NAME, size: blob.size, file: blob, isSample: true });
  };

  const ask = async (raw?: string) => {
    const q = (raw ?? question).trim();
    if (!q || !source || busy) return;
    const id = String(Date.now());
    setQuestion('');
    setThread((prev) => [...prev, { id, question: q, answer: '', sources: [], state: 'working' }]);
    const update = (patch: (x: QA) => QA) => setThread((prev) => prev.map((x) => (x.id === id ? patch(x) : x)));

    try {
      // Generous timeout: the free-tier API can take a while to wake up on the first request.
      const file = source.file instanceof File ? source.file : new File([source.file], source.name, { type: 'text/plain' });
      await streamRagQuestion(
        file,
        q,
        (token) => update((x) => ({ ...x, answer: x.answer + token })),
        (chunks) => update((x) => ({ ...x, sources: chunks })),
        COLD_START_TIMEOUT_MS,
      );
      update((x) => (x.answer.trim() ? { ...x, state: 'done' } : { ...x, state: 'error', error: 'No answer came back for that question. Try rephrasing it.' }));
    } catch (e) {
      // Network failures / timeouts get a friendly message; real server errors keep their own detail.
      const isServerDetail = e instanceof Error && !(e instanceof TypeError) && e.message && !/abort/i.test(e.message);
      const message = isServerDetail
        ? (e as Error).message
        : 'Could not reach the document service. It may be waking up — please try again in a few seconds.';
      update((x) => ({ ...x, state: 'error', error: message }));
    }
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
  };

  const suggestions = source?.isSample ? SAMPLE_QUESTIONS : GENERIC_QUESTIONS;

  return (
    <View style={{ gap: 16 }}>
      {/* STEP 1 — upload */}
      <View style={[panel, { padding: 22 }]}>
        {stepLabel(1, 'Upload a document')}
        {!source ? (
          <Pressable
            onPress={browse}
            style={({ pressed }) => ({
              borderWidth: 1.5,
              borderStyle: 'dashed',
              borderColor: t.inputBorder,
              borderRadius: 6,
              paddingVertical: 34,
              paddingHorizontal: 20,
              alignItems: 'center',
              opacity: pressed ? 0.8 : 1,
            })}>
            <Text style={{ color: t.text, fontSize: 16, fontWeight: '600', fontFamily: fonts.body }}>Click to choose a file</Text>
            <Text style={{ color: t.muted, fontSize: 13, marginTop: 6, fontFamily: fonts.body }}>PDF, DOCX or TXT · up to 10 MB</Text>
          </Pressable>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 1, borderColor: t.border, borderRadius: 6, padding: 14, backgroundColor: t.cardAlt }}>
            <View style={{ width: 44, height: 44, borderRadius: 6, backgroundColor: t.navActive, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: t.accent, fontSize: 12, fontWeight: '700', fontFamily: fonts.body }}>{ext(source.name)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: t.text, fontSize: 14, fontWeight: '600', fontFamily: fonts.body }} numberOfLines={1}>{source.name}</Text>
              <Text style={{ color: t.muted, fontSize: 12, marginTop: 2, fontFamily: fonts.body }}>
                {formatSize(source.size)} · Ready for questions
              </Text>
            </View>
            <Pressable onPress={() => { setSource(null); setThread([]); }}>
              <Text style={{ color: t.muted, fontSize: 13, fontFamily: fonts.body }}>Remove</Text>
            </Pressable>
          </View>
        )}
        {fileError ? <Text style={{ color: '#F87171', fontSize: 13, marginTop: 10, fontFamily: fonts.body }}>{fileError}</Text> : null}
        {!source ? (
          <Pressable onPress={useSample} style={{ marginTop: 14, alignSelf: 'flex-start' }}>
            <Text style={{ color: t.accent, fontSize: 14, fontFamily: fonts.body }}>No file handy? Try a sample document →</Text>
          </Pressable>
        ) : null}
      </View>

      {/* STEP 2 — ask */}
      <View style={[panel, { padding: 22, opacity: source ? 1 : 0.55 }]}>
        {stepLabel(2, 'Ask a question about it')}
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TextInput
            value={question}
            onChangeText={setQuestion}
            onSubmitEditing={() => ask()}
            editable={!!source}
            placeholder={source ? 'e.g. What is the notice period?' : 'Upload a document first'}
            placeholderTextColor={t.muted}
            returnKeyType="send"
            style={[
              { flex: 1, color: t.text, fontSize: 15, fontFamily: fonts.body, borderWidth: 1, borderColor: t.inputBorder, backgroundColor: t.inputBg, borderRadius: 4, paddingHorizontal: 14, paddingVertical: 12 },
              Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : {},
            ]}
          />
          <Button label={busy ? 'Working…' : 'Ask'} onPress={() => ask()} />
        </View>
        {source ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
            {suggestions.map((s) => (
              <Chip key={s} label={s} onPress={() => ask(s)} />
            ))}
          </View>
        ) : null}
      </View>

      {/* STEP 3 — answers */}
      <View style={[panel, { padding: 22 }]}>
        {stepLabel(3, 'Answer')}
        {thread.length === 0 ? (
          <Text style={{ color: t.muted, fontSize: 14, lineHeight: 22, fontFamily: fonts.body }}>
            Your answer appears here, together with the passages from the document it is based on.
          </Text>
        ) : (
          <ScrollView ref={scrollRef} style={{ maxHeight: 520 }} nestedScrollEnabled showsVerticalScrollIndicator={false}>
            {thread.map((qa) => (
              <View key={qa.id} style={{ marginBottom: 22 }}>
                <Text style={{ color: t.muted, fontSize: 13, fontFamily: fonts.body }}>Question</Text>
                <Text style={{ color: t.text, fontSize: 15, fontWeight: '600', marginTop: 4, fontFamily: fonts.body }}>{qa.question}</Text>

                {qa.state === 'working' && !qa.answer ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 14 }}>
                    <ActivityIndicator size="small" color={t.accent} />
                    <Text style={{ color: t.muted, fontSize: 14, fontFamily: fonts.body }}>Reading the document and finding relevant passages… The first request can take up to a minute while the free server wakes up.</Text>
                  </View>
                ) : null}

                {qa.answer ? (
                  <Text style={{ color: t.text, fontSize: 15, lineHeight: 25, marginTop: 14, fontFamily: fonts.body }}>
                    {qa.answer.replace(/\*\*/g, '')}
                  </Text>
                ) : null}

                {qa.state === 'error' ? (
                  <View style={{ marginTop: 14, gap: 8, alignItems: 'flex-start' }}>
                    <Text style={{ color: '#F87171', fontSize: 14, lineHeight: 21, fontFamily: fonts.body }}>{qa.error}</Text>
                    <Pressable onPress={() => ask(qa.question)}>
                      <Text style={{ color: t.accent, fontSize: 14, fontFamily: fonts.body }}>Try again</Text>
                    </Pressable>
                  </View>
                ) : null}

                {qa.sources.length > 0 ? (
                  <View style={{ marginTop: 16 }}>
                    <Text style={{ color: t.muted, fontSize: 12, marginBottom: 8, fontFamily: fonts.body }}>
                      Based on {qa.sources.length} passage{qa.sources.length > 1 ? 's' : ''} from your document
                    </Text>
                    {qa.sources.slice(0, 3).map((chunk, i) => (
                      <View key={i} style={{ borderLeftWidth: 2, borderLeftColor: t.accent, paddingLeft: 12, marginBottom: 8 }}>
                        <Text style={{ color: t.muted, fontSize: 13, lineHeight: 20, fontFamily: fonts.body }} numberOfLines={4}>
                          {chunk}
                        </Text>
                      </View>
                    ))}
                  </View>
                ) : null}
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </View>
  );
}
