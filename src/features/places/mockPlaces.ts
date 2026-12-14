import type { ImageSource } from 'expo-image';
import { useMemo } from 'react';

export const PLACE_CATEGORIES = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
] as const;

export type PlaceCategoryFilter = (typeof PLACE_CATEGORIES)[number];
export type PlaceCategory = Exclude<PlaceCategoryFilter, 'All'>;

export interface Place {
  readonly id: string;
  readonly name: string;
  readonly category: PlaceCategory;
  readonly location: string;
  readonly image: ImageSource;
}

// The Details screen is a separate issue, so this just builds the path for now.
export function getPlaceDetailRoute(placeId: string): string {
  return `/place/${placeId}`;
}

export const MOCK_PLACES: readonly Place[] = [
  {
    id: 'place-hotel-palm-cove',
    name: 'Palm Cove Beachfront Resort',
    category: 'Hotels',
    location: 'Goa, India',
    image: require('@/assets/images/places/grand-palace-hotel.jpg'),
  },
  {
    id: 'place-attraction-hawa-mahal',
    name: 'Hawa Mahal Palace of Winds',
    category: 'Attractions',
    location: 'Jaipur, Rajasthan, India',
    image: require('@/assets/images/places/hawa-mahal.jpg'),
  },
  {
    id: 'place-restaurant-saffron-kitchen',
    name: 'The Saffron Courtyard Kitchen',
    category: 'Restaurants',
    location: 'Jaipur, Rajasthan, India',
    image: require('@/assets/images/places/saffron-courtyard.jpg'),
  },
  {
    id: 'place-cafe-greenhouse-brew',
    name: 'Botanical Greenhouse Coffee Bar',
    category: 'Cafes',
    location: 'Bengaluru, Karnataka, India',
    image: require('@/assets/images/places/montmartre-espresso.jpg'),
  },
  {
    id: 'place-park-sycamore-promenade',
    name: 'Sycamore Promenade Heritage Park',
    category: 'Parks',
    location: 'New Delhi, India',
    image: require('@/assets/images/places/central-park-lawns.jpg'),
  },
  {
    id: 'place-museum-louvre-courtyard',
    name: 'Louvre Museum & Glass Pyramid Courtyard',
    category: 'Museums',
    location: 'Paris, France',
    image: require('@/assets/images/places/louvre-museum.jpg'),
  },
  {
    id: 'place-hotel-cyclades-terrace',
    name: 'Cyclades Whitewash Boutique Hotel',
    category: 'Hotels',
    location: 'Paros, Greece',
    image: require('@/assets/images/places/amalfi-cliffside.jpg'),
  },
  {
    id: 'place-attraction-oia-overlook',
    name: 'Oia Sunset Caldera Overlook',
    category: 'Attractions',
    location: 'Santorini, Greece',
    image: require('@/assets/images/places/oia-overlook.jpg'),
  },
  {
    id: 'place-restaurant-banyan-loft',
    name: 'Banyan Tree Loft & Open Kitchen',
    category: 'Restaurants',
    location: 'Canggu, Bali, Indonesia',
    image: require('@/assets/images/places/kyoto-riverfront.jpg'),
  },
  {
    id: 'place-cafe-lantern-roastery',
    name: 'Lantern House Espresso & Roastery',
    category: 'Cafes',
    location: 'Berlin, Germany',
    image: require('@/assets/images/places/veranda-roasters.jpg'),
  },
  {
    id: 'place-park-black-forest-trail',
    name: 'Emerald Woodland Canopy Nature Reserve',
    category: 'Parks',
    location: 'Black Forest, Germany',
    image: require('@/assets/images/places/botanical-gardens.jpg'),
  },
  {
    id: 'place-museum-national-portraits',
    name: 'National Gallery of Classical & Contemporary Portraits',
    category: 'Museums',
    location: 'London, United Kingdom',
    image: require('@/assets/images/places/heritage-museum.jpg'),
  },
];

export function filterPlaces(
  places: readonly Place[],
  query: string,
  category: PlaceCategoryFilter
): Place[] {
  const normalizedQuery = query.trim().toLowerCase();

  return places.filter((place) => {
    const matchesCategory = category === 'All' || place.category === category;
    const matchesQuery =
      normalizedQuery.length === 0 || place.name.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
}

export function useFilteredPlaces(
  places: readonly Place[],
  query: string,
  category: PlaceCategoryFilter
): Place[] {
  return useMemo(
    () => filterPlaces(places, query, category),
    [places, query, category]
  );
}
