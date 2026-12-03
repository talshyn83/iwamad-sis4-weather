import { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme } from '../../src/theme';

function decodeCityParam(param: string | string[] | undefined): string {
  const raw = Array.isArray(param) ? param[0] : param;
  if (!raw) return '';
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}

export default function WeatherScreen() {
  const theme = useTheme();
  const { city } = useLocalSearchParams<{ city: string }>();
  const cityName = decodeCityParam(city);

  const { data, isPending, isError, error, refetch, isRefetching } =
    useCityWeather(cityName);
  const { add } = useRecentSearches();

  useEffect(() => {
    if (data) add(data.city.name);
  }, [data]);

  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const headerTitle = data ? data.city.name : cityName || 'Weather';

  if (!cityName) {
    return (
      <View
        style={[
          styles.centerContainer,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <Stack.Screen options={{ title: 'Weather' }} />
        <Text
          style={[
            styles.stateTitle,
            {
              color: theme.colors.error,
              fontSize: theme.sizes.title,
              fontFamily: theme.font,
            },
          ]}
        >
          City not found
        </Text>
        <Pressable
          onPress={handleGoBack}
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
            Back to search
          </Text>
        </Pressable>
      </View>
    );
  }

  if (isPending) {
    return (
      <View
        style={[
          styles.centerContainer,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <Stack.Screen options={{ title: headerTitle }} />
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text
          style={[
            styles.stateText,
            {
              color: theme.colors.textMuted,
              fontSize: theme.sizes.body,
              fontFamily: theme.font,
            },
          ]}
        >
          Loading weather
        </Text>
      </View>
    );
  }

  if (isError) {
    const isNotFound = error?.message === 'City not found';

    return (
      <View
        style={[
          styles.centerContainer,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <Stack.Screen options={{ title: headerTitle }} />
        <View
          style={[
            styles.errorBox,
            {
              backgroundColor: theme.colors.errorBackground,
              borderColor: theme.colors.error,
            },
          ]}
        >
          <Text
            style={[
              styles.stateTitle,
              {
                color: theme.colors.error,
                fontSize: theme.sizes.title,
                fontFamily: theme.font,
              },
            ]}
          >
            {isNotFound ? 'City not found' : 'Could not load the weather'}
          </Text>
          <Text
            style={[
              styles.stateText,
              {
                color: theme.colors.textMuted,
                fontSize: theme.sizes.body,
                fontFamily: theme.font,
              },
            ]}
          >
            {isNotFound
              ? `We could not find "${cityName}". Try another city.`
              : 'Check your connection and try again.'}
          </Text>

          {isNotFound ? (
            <Pressable
              onPress={handleGoBack}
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
                Back to search
              </Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={() => refetch()}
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
                Retry
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    );
  }

  const roundedTemp = Math.round(data.weather.temperature);
  const displayTemp = roundedTemp === 0 ? 0 : roundedTemp;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => {
            refetch();
          }}
          tintColor={theme.colors.primary}
          colors={[theme.colors.primary]}
        />
      }
    >
      <Stack.Screen options={{ title: headerTitle }} />

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Text
          style={[
            styles.cityName,
            {
              color: theme.colors.text,
              fontSize: theme.sizes.heading,
              fontFamily: theme.font,
            },
          ]}
        >
          {data.city.name}
        </Text>
        {data.city.country ? (
          <Text
            style={[
              styles.country,
              {
                color: theme.colors.textMuted,
                fontSize: theme.sizes.body,
                fontFamily: theme.font,
              },
            ]}
          >
            {data.city.country}
          </Text>
        ) : null}

        <Text
          style={[
            styles.temperature,
            {
              color: theme.colors.primary,
              fontSize: theme.sizes.temperature,
              fontFamily: theme.font,
            },
          ]}
        >
          {displayTemp}°C
        </Text>

        <Text
          style={[
            styles.condition,
            {
              color: theme.colors.text,
              fontSize: theme.sizes.title,
              fontFamily: theme.font,
            },
          ]}
        >
          {data.weather.condition}
        </Text>

        <View
          style={[
            styles.divider,
            { backgroundColor: theme.colors.border },
          ]}
        />

        <View style={styles.detailRow}>
          <Text
            style={[
              styles.detailLabel,
              {
                color: theme.colors.textMuted,
                fontSize: theme.sizes.body,
                fontFamily: theme.font,
              },
            ]}
          >
            Humidity
          </Text>
          <Text
            style={[
              styles.detailValue,
              {
                color: theme.colors.text,
                fontSize: theme.sizes.subtitle,
                fontFamily: theme.font,
              },
            ]}
          >
            {data.weather.humidity}%
          </Text>
        </View>
      </View>

      <Text
        style={[
          styles.hint,
          {
            color: theme.colors.textMuted,
            fontSize: theme.sizes.caption,
            fontFamily: theme.font,
          },
        ]}
      >
        Pull down to refresh
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    gap: 16,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  errorBox: {
    width: '100%',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    gap: 12,
  },
  stateTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  stateText: {
    textAlign: 'center',
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  buttonText: {
    fontWeight: '600',
  },
  card: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    gap: 8,
  },
  cityName: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  country: {
    textAlign: 'center',
  },
  temperature: {
    fontWeight: 'bold',
    marginTop: 12,
  },
  condition: {
    fontWeight: '600',
    marginBottom: 8,
  },
  divider: {
    width: '100%',
    height: 1,
    marginVertical: 12,
  },
  detailRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontWeight: '500',
  },
  detailValue: {
    fontWeight: '600',
  },
  hint: {
    textAlign: 'center',
  },
});
