import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Place } from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

export interface PlaceCardProps {
  place: Place;
  onPress?: (place: Place) => void;
  style?: StyleProp<ViewStyle>;
}

export function PlaceCard({ place, onPress, style }: PlaceCardProps) {
  const theme = useTheme();

  const handlePress = () => {
    onPress?.(place);
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${place.category}, ${place.location}`}
      accessibilityHint="Opens details for this place"
      style={({ pressed }) => [
        styles.pressable,
        style,
        pressed && styles.pressed,
      ]}>
      <ThemedView
        type="backgroundElement"
        style={[
          styles.card,
          { borderColor: theme.backgroundSelected },
        ]}>
        <View style={[styles.imageContainer, { backgroundColor: theme.backgroundSelected }]}>
          <Image
            source={place.image}
            style={styles.image}
            contentFit="cover"
            transition={200}
            accessibilityLabel={`Photo of ${place.name}`}
          />
          <ThemedView
            type="background"
            style={[
              styles.categoryPill,
              { borderColor: theme.backgroundSelected },
            ]}>
            <ThemedText style={styles.categoryText}>{place.category}</ThemedText>
          </ThemedView>
        </View>

        <View style={styles.body}>
          <ThemedText
            style={styles.name}
            numberOfLines={2}
            ellipsizeMode="tail">
            {place.name}
          </ThemedText>

          <View style={styles.footerRow}>
            <View style={styles.locationRow}>
              <SymbolView
                name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
                size={15}
                tintColor={theme.textSecondary}
              />
              <ThemedText
                type="small"
                themeColor="textSecondary"
                style={styles.locationText}
                numberOfLines={1}
                ellipsizeMode="tail">
                {place.location}
              </ThemedText>
            </View>

            <SymbolView
              name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
              size={14}
              weight="semibold"
              tintColor={theme.textSecondary}
            />
          </View>
        </View>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.985 }],
  },
  card: {
    flex: 1,
    borderRadius: Spacing.three,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 16 / 10,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  categoryPill: {
    position: 'absolute',
    top: Spacing.two + 4,
    left: Spacing.two + 4,
    paddingHorizontal: Spacing.two + 2,
    paddingVertical: Spacing.one,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    opacity: 0.94,
  },
  categoryText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  body: {
    flex: 1,
    padding: Spacing.three,
    gap: Spacing.two,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  locationRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
  },
  locationText: {
    flex: 1,
  },
});
