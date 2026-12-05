import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { RecentList } from '../src/components/RecentList';
import { useTheme } from '../src/theme';

export default function SearchScreen() {
  const theme = useTheme();
  const [city, setCity] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSearch = () => {
    const trimmed = city.trim();
    if (!trimmed) {
      setErrorMessage('Please enter a city name');
      return;
    }
    setErrorMessage('');
    router.push(`/weather/${encodeURIComponent(trimmed)}`);
  };

  const handleChangeText = (value: string) => {
    setCity(value);
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          style={[
            styles.heading,
            {
              color: theme.colors.text,
              fontSize: theme.sizes.heading,
              fontFamily: theme.font,
            },
          ]}
        >
          Weather Forecast
        </Text>
        <Text
          style={[
            styles.subtitle,
            {
              color: theme.colors.textMuted,
              fontSize: theme.sizes.body,
              fontFamily: theme.font,
            },
          ]}
        >
          Search a city to check its temperature, humidity and conditions.
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.background,
                borderColor: errorMessage ? theme.colors.error : theme.colors.border,
                color: theme.colors.text,
                fontSize: theme.sizes.body,
                fontFamily: theme.font,
              },
            ]}
            placeholder="Enter a city (e.g. Almaty)"
            placeholderTextColor={theme.colors.textMuted}
            value={city}
            onChangeText={handleChangeText}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            autoCapitalize="words"
            autoCorrect={false}
          />

          {errorMessage !== '' && (
            <Text
              style={[
                styles.errorText,
                {
                  color: theme.colors.error,
                  fontSize: theme.sizes.caption,
                  fontFamily: theme.font,
                },
              ]}
            >
              {errorMessage}
            </Text>
          )}

          <Pressable
            onPress={handleSearch}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: pressed
                  ? theme.colors.primaryPressed
                  : theme.colors.primary,
              },
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                {
                  color: theme.colors.primaryText,
                  fontSize: theme.sizes.body,
                  fontFamily: theme.font,
                },
              ]}
            >
              Search
            </Text>
          </Pressable>
        </View>

        <RecentList
          onSelect={(name) => router.push(`/weather/${encodeURIComponent(name)}`)}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  heading: {
    fontWeight: 'bold',
  },
  subtitle: {
    lineHeight: 22,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  errorText: {
    fontWeight: '500',
  },
  button: {
    minHeight: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  buttonText: {
    fontWeight: '600',
  },
});