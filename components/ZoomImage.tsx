import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Image, Modal, Platform, Pressable, Text, View, useWindowDimensions } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { fonts, useTheme } from '@/constants/theme';

/**
 * Image that zooms in smoothly on hover and, on click, opens a full-screen viewer where the whole
 * image is fitted to the screen. Pass `onPress` to override the click (e.g. to navigate instead).
 */
export function ZoomImage({
  uri,
  label,
  fit = 'cover',
  style,
  onPress,
  children,
}: {
  uri: string;
  label: string;
  fit?: 'cover' | 'contain';
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  children?: ReactNode;
}) {
  const t = useTheme();
  const { width, height } = useWindowDimensions();
  const [open, setOpen] = useState(false);

  // Close the viewer with Escape on web.
  useEffect(() => {
    if (!open || Platform.OS !== 'web') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const webOnly = (o: object) => (Platform.OS === 'web' ? o : {});

  return (
    <>
      <Pressable
        // Hover zoom is pure CSS (see app/+html.tsx) so it works on every browser, with no JS hover state.
        {...({ dataSet: { zoom: '1' } } as object)}
        accessibilityRole="imagebutton"
        accessibilityLabel={label}
        onPress={onPress ?? (() => setOpen(true))}
        style={[
          { overflow: 'hidden', borderRadius: 6, borderWidth: 1, borderColor: t.border, backgroundColor: '#05070A' },
          webOnly({ cursor: onPress ? 'pointer' : 'zoom-in' }),
          style,
        ]}>
        <Image
          {...({ dataSet: { zoomimg: '1' } } as object)}
          source={{ uri }}
          resizeMode={fit}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        />
        {children}
        {!onPress ? (
          <View
            {...({ dataSet: { zoomhint: '1' } } as object)}
            pointerEvents="none"
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              backgroundColor: 'rgba(10,10,10,0.8)',
              borderRadius: 4,
              paddingHorizontal: 10,
              paddingVertical: 5,
              opacity: 0,
            }}>
            <Text style={{ color: '#fff', fontSize: 12, fontFamily: fonts.body }}>Click to enlarge</Text>
          </View>
        ) : null}
      </Pressable>

      {!onPress ? (
        <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
          <Pressable
            onPress={() => setOpen(false)}
            style={{ flex: 1, backgroundColor: 'rgba(5,5,5,0.94)', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <Image
              source={{ uri }}
              accessibilityLabel={label}
              resizeMode="contain"
              style={{ width: width - 32, height: height - 110 }}
            />
            <Text style={{ color: '#cfcfc8', fontSize: 13, marginTop: 14, fontFamily: fonts.body }}>
              {label} · Click anywhere or press Esc to close
            </Text>
          </Pressable>
        </Modal>
      ) : null}
    </>
  );
}
