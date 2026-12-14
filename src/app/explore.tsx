import { router, type Href } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlaceCard } from '@/components/places/PlaceCard';
import { PlaceEmptyState } from '@/components/places/PlaceStates';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  getPlaceDetailRoute,
  MOCK_PLACES,
  PLACE_CATEGORIES,
  useFilteredPlaces,
  type Place,
  type PlaceCategoryFilter,
} from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

const TWO_COLUMN_BREAKPOINT = 640;
const WEB_FLOATING_TAB_CLEARANCE = 88;

export default function ExploreScreen() {
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategoryFilter>('All');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filteredPlaces = useFilteredPlaces(MOCK_PLACES, searchQuery, selectedCategory);

  const isWideLayout = width >= TWO_COLUMN_BREAKPOINT;
  const numColumns = isWideLayout ? 2 : 1;
  const horizontalPadding = isWideLayout ? Spacing.four : Spacing.three;
  const contentWidth = Math.min(width, MaxContentWidth) - horizontalPadding * 2;
  const wideCardWidth = isWideLayout ? (contentWidth - Spacing.three) / 2 : undefined;

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedCategory !== 'All';

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
  }, []);

  const handlePlacePress = useCallback((place: Place) => {
    // Typed routes pick up `/place/[id]` once the Details screen exists.
    router.push(getPlaceDetailRoute(place.id) as Href);
  }, []);

  const topPadding = Platform.select({
    web: Spacing.five,
    default: safeAreaInsets.top + Spacing.three,
  });

  const bottomPadding =
    Math.max(BottomTabInset, Platform.OS === 'web' ? WEB_FLOATING_TAB_CLEARANCE : 0) +
    safeAreaInsets.bottom +
    Spacing.four;

  const resultLabel = `${filteredPlaces.length} ${filteredPlaces.length === 1 ? 'place' : 'places'}${
    selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''
  }`;

  const renderPlaceItem = useCallback(
    ({ item }: { item: Place }) => (
      <View style={isWideLayout ? { width: wideCardWidth } : styles.singleColumnCard}>
        <PlaceCard place={item} onPress={handlePlacePress} />
      </View>
    ),
    [handlePlacePress, isWideLayout, wideCardWidth]
  );

  return (
    <ThemedView style={styles.screen}>
      <FlatList
        key={`explore-grid-${numColumns}`}
        data={filteredPlaces}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        renderItem={renderPlaceItem}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={styles.list}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: topPadding,
            paddingBottom: bottomPadding,
            paddingHorizontal: horizontalPadding,
          },
        ]}
        columnWrapperStyle={isWideLayout ? styles.columnWrapper : undefined}
        ItemSeparatorComponent={() => <View style={styles.rowSeparator} />}
        ListHeaderComponent={
          <View style={styles.headerSection}>
            <View style={styles.titleBlock}>
              <ThemedText type="subtitle" style={styles.screenTitle}>
                Explore Places
              </ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.screenSubtitle}>
                Find hotels, restaurants, cafes and places to visit on your next trip.
              </ThemedText>
            </View>

            <ThemedView
              type="backgroundElement"
              style={[
                styles.searchBar,
                {
                  borderColor: isSearchFocused ? theme.text : theme.backgroundSelected,
                },
              ]}>
              <SymbolView
                name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
                size={18}
                tintColor={isSearchFocused ? theme.text : theme.textSecondary}
              />

              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Search places..."
                placeholderTextColor={theme.textSecondary}
                returnKeyType="search"
                autoCorrect={false}
                autoCapitalize="none"
                clearButtonMode="never"
                accessibilityLabel="Search places"
                style={[styles.searchInput, { color: theme.text }]}
              />

              {searchQuery.length > 0 && (
                <Pressable
                  onPress={() => setSearchQuery('')}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                  style={({ pressed }) => [
                    styles.clearButton,
                    { backgroundColor: theme.backgroundSelected },
                    pressed && styles.pressed,
                  ]}>
                  <SymbolView
                    name={{ ios: 'xmark', android: 'close', web: 'close' }}
                    size={12}
                    weight="bold"
                    tintColor={theme.text}
                  />
                </Pressable>
              )}
            </ThemedView>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsContainer}
              accessibilityRole="tablist"
              accessibilityLabel="Place categories">
              {PLACE_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <Pressable
                    key={category}
                    onPress={() => setSelectedCategory(category)}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: isSelected }}
                    accessibilityLabel={`Filter by ${category}`}
                    style={({ pressed }) => [
                      styles.chip,
                      isSelected
                        ? {
                            backgroundColor: theme.text,
                            borderColor: theme.text,
                          }
                        : {
                            backgroundColor: theme.backgroundElement,
                            borderColor: theme.backgroundSelected,
                          },
                      pressed && styles.pressed,
                    ]}>
                    <ThemedText
                      style={[
                        styles.chipLabel,
                        { color: isSelected ? theme.background : theme.textSecondary },
                      ]}>
                      {category}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={styles.resultsBar}>
              <ThemedText
                type="small"
                themeColor="textSecondary"
                accessibilityLiveRegion="polite">
                {resultLabel}
              </ThemedText>

              {hasActiveFilters && (
                <Pressable
                  onPress={handleResetFilters}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Clear active filters"
                  style={({ pressed }) => pressed && styles.pressed}>
                  <ThemedText type="smallBold">Clear filters</ThemedText>
                </Pressable>
              )}
            </View>
          </View>
        }
        ListEmptyComponent={
          <PlaceEmptyState
            query={searchQuery}
            category={selectedCategory}
            onReset={handleResetFilters}
          />
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  listContent: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    flexGrow: 1,
  },
  headerSection: {
    gap: Spacing.three,
    marginBottom: Spacing.three,
  },
  titleBlock: {
    gap: Spacing.one + 2,
  },
  screenTitle: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  screenSubtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
    paddingHorizontal: Spacing.three,
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
    paddingVertical: Spacing.two + 2,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : {}),
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsContainer: {
    gap: Spacing.two,
    paddingVertical: Spacing.half,
  },
  chip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipLabel: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },
  resultsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.one,
  },
  singleColumnCard: {
    width: '100%',
  },
  columnWrapper: {
    gap: Spacing.three,
  },
  rowSeparator: {
    height: Spacing.three,
  },
  pressed: {
    opacity: 0.72,
  },
});
