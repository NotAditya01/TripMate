import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { PlaceCategoryFilter } from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

export interface PlaceLoadingStateProps {
  columns?: number;
  count?: number;
}

export function PlaceLoadingState({ columns = 1, count = 4 }: PlaceLoadingStateProps) {
  const theme = useTheme();

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Loading places"
      style={[
        styles.skeletonGrid,
        columns > 1 && styles.skeletonGridWide,
      ]}>
      {Array.from({ length: count }).map((_, index) => (
        <ThemedView
          key={`place-skeleton-${index}`}
          type="backgroundElement"
          style={[
            styles.skeletonCard,
            columns > 1 && styles.skeletonCardWide,
            { borderColor: theme.backgroundSelected },
          ]}>
          <View style={[styles.skeletonImage, { backgroundColor: theme.backgroundSelected }]} />
          <View style={styles.skeletonBody}>
            <View style={[styles.skeletonTitle, { backgroundColor: theme.backgroundSelected }]} />
            <View style={[styles.skeletonSubtitle, { backgroundColor: theme.backgroundSelected }]} />
          </View>
        </ThemedView>
      ))}
    </View>
  );
}

export interface PlaceEmptyStateProps {
  query?: string;
  category?: PlaceCategoryFilter;
  onReset: () => void;
}

export function PlaceEmptyState({ query, category, onReset }: PlaceEmptyStateProps) {
  const theme = useTheme();
  const trimmedQuery = query?.trim() ?? '';
  const hasCategoryFilter = Boolean(category && category !== 'All');

  let description = 'No places match your current filters.';
  if (trimmedQuery && hasCategoryFilter) {
    description = `No ${category?.toLowerCase()} matched "${trimmedQuery}".`;
  } else if (trimmedQuery) {
    description = `No places matched "${trimmedQuery}". Try a different name or clear your search.`;
  } else if (hasCategoryFilter) {
    description = `No places found under ${category} right now.`;
  }

  return (
    <ThemedView
      type="backgroundElement"
      style={[
        styles.stateContainer,
        { borderColor: theme.backgroundSelected },
      ]}>
      <ThemedView type="backgroundSelected" style={styles.iconCircle}>
        <SymbolView
          name={{ ios: 'magnifyingglass', android: 'search_off', web: 'search_off' }}
          size={24}
          tintColor={theme.text}
        />
      </ThemedView>

      <View style={styles.stateTextGroup}>
        <ThemedText style={styles.stateTitle}>No places found</ThemedText>
        <ThemedText
          type="small"
          themeColor="textSecondary"
          style={styles.stateDescription}>
          {description}
        </ThemedText>
      </View>

      <Pressable
        onPress={onReset}
        accessibilityRole="button"
        accessibilityLabel="Reset filters"
        style={({ pressed }) => [
          styles.actionButton,
          { backgroundColor: theme.text },
          pressed && styles.buttonPressed,
        ]}>
        <ThemedText style={[styles.actionButtonText, { color: theme.background }]}>
          Reset filters
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
}

export interface PlaceErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function PlaceErrorState({
  message = 'Something went wrong while loading places. Please try again.',
  onRetry,
}: PlaceErrorStateProps) {
  const theme = useTheme();

  return (
    <ThemedView
      type="backgroundElement"
      style={[
        styles.stateContainer,
        { borderColor: theme.backgroundSelected },
      ]}>
      <ThemedView type="backgroundSelected" style={styles.iconCircle}>
        <SymbolView
          name={{ ios: 'exclamationmark.triangle', android: 'error', web: 'error' }}
          size={24}
          tintColor={theme.text}
        />
      </ThemedView>

      <View style={styles.stateTextGroup}>
        <ThemedText style={styles.stateTitle}>Couldn&apos;t load places</ThemedText>
        <ThemedText
          type="small"
          themeColor="textSecondary"
          style={styles.stateDescription}>
          {message}
        </ThemedText>
      </View>

      <Pressable
        onPress={onRetry}
        accessibilityRole="button"
        accessibilityLabel="Retry loading places"
        style={({ pressed }) => [
          styles.actionButton,
          { backgroundColor: theme.text },
          pressed && styles.buttonPressed,
        ]}>
        <SymbolView
          name={{ ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' }}
          size={15}
          tintColor={theme.background}
        />
        <ThemedText style={[styles.actionButtonText, { color: theme.background }]}>
          Try again
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  skeletonGrid: {
    gap: Spacing.three,
  },
  skeletonGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skeletonCard: {
    width: '100%',
    borderRadius: Spacing.three,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  skeletonCardWide: {
    width: '48.5%',
  },
  skeletonImage: {
    width: '100%',
    aspectRatio: 16 / 10,
  },
  skeletonBody: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  skeletonTitle: {
    height: 18,
    width: '72%',
    borderRadius: Spacing.one,
  },
  skeletonSubtitle: {
    height: 14,
    width: '48%',
    borderRadius: Spacing.one,
  },
  stateContainer: {
    borderRadius: Spacing.three,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.five,
    alignItems: 'center',
    gap: Spacing.three,
    marginTop: Spacing.two,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateTextGroup: {
    alignItems: 'center',
    gap: Spacing.one + 2,
    maxWidth: 340,
  },
  stateTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    textAlign: 'center',
  },
  stateDescription: {
    textAlign: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two + 2,
    borderRadius: 999,
    marginTop: Spacing.one,
  },
  actionButtonText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.78,
  },
});
