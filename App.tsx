import React, { useMemo, useState } from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <Home />
    </SafeAreaProvider>
  );
}

function Home() {
  const isDarkMode = useColorScheme() === 'dark';
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [text, setText] = useState('');

  const theme = useMemo(
    () =>
      isDarkMode
        ? {
            background: '#0F172A',
            surface: '#1E293B',
            text: '#F1F5F9',
            muted: '#94A3B8',
            accent: '#818CF8',
            border: '#334155',
            placeholder: '#64748B',
          }
        : {
            background: '#EEF2F7',
            surface: '#FFFFFF',
            text: '#0F172A',
            muted: '#64748B',
            accent: '#4F46E5',
            border: '#E2E8F0',
            placeholder: '#94A3B8',
          },
    [isDarkMode],
  );

  const hasText = text.trim().length > 0;
  const qrSize = Math.min(width * 0.52, 264);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View
        style={[
          styles.centerBlock,
          {
            paddingTop: insets.top + 24,
            paddingBottom: insets.bottom + 24,
          },
        ]}>
        {hasText && (
          <View style={[styles.card, { borderColor: theme.border }]}>
            <QRCode
              value={text}
              size={qrSize}
              color="#0F172A"
              backgroundColor="#FFFFFF"
            />
          </View>
        )}

        <Text style={[styles.hint, { color: theme.muted }]}>
          Digite algo para gerar seu QR Code
        </Text>

        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}>
          <View style={[styles.badge, { backgroundColor: theme.accent }]}>
            <Text style={styles.badgeText}>QR</Text>
          </View>
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Seu texto ou link..."
            placeholderTextColor={theme.placeholder}
            value={text}
            onChangeText={setText}
            autoCapitalize="none"
            autoCorrect={false}
            selectionColor={theme.accent}
            returnKeyType="done"
          />
          {hasText && (
            <Pressable
              onPress={() => setText('')}
              hitSlop={8}
              style={({ pressed }) => [
                styles.clearButton,
                pressed && styles.clearButtonPressed,
              ]}>
              <Text style={[styles.clearText, { color: theme.muted }]}>✕</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  card: {
    borderRadius: 24,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 20,
  },
  hint: {
    marginBottom: 14,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    maxWidth: 360,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  badge: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  clearButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearButtonPressed: {
    opacity: 0.5,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '700',
  },
});

export default App;
