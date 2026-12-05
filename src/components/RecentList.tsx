import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

type Props = { onSelect: (city: string) => void };

export function RecentList({ onSelect }: Props) {
  const { recent, remove } = useRecentSearches();
  const theme = useTheme();

  if (recent.length === 0) return null;

  return (
    <View style={styles.wrap}>
      <Text
        style={{
          color: theme.colors.text,
          fontSize: theme.sizes.subtitle,
          fontFamily: theme.font,
          fontWeight: '600',
        }}
      >
        Recent searches
      </Text>
      <Text
        style={{
          color: theme.colors.textMuted,
          fontSize: theme.sizes.caption,
          fontFamily: theme.font,
        }}
      >
        Tap a city to search again, long-press to remove it.
      </Text>
      {recent.map((city) => (
        <Pressable
          key={city}
          onPress={() => onSelect(city)}
          onLongPress={() => remove(city)}
          accessibilityRole="button"
          accessibilityHint="Tap to search again, long-press to remove"
          style={({ pressed }) => [
            styles.row,
            {
              backgroundColor: pressed ? theme.colors.surfacePressed : theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.sizes.body,
              fontFamily: theme.font,
            }}
          >
            {city}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  row: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 10, borderWidth: 1 },
});