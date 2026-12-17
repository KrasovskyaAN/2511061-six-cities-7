import { describe, it, expect } from 'vitest';
import {
  selectAuthorizationStatus,
  selectUserEmail,
  selectOffers,
  selectCity,
  selectIsOffersLoading,
  selectFavoriteCount,
  makeSelectSortedCityOffers,
  selectIsFavoriteById,
} from './selectors';
import { SortType } from '../const';
import type { RootState } from './index';
import type { Offer } from './types';

const makeOffer = (id: string, city: string, price: number, isFavorite = false): Offer => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price,
  previewImage: 'img.jpg',
  city: { name: city, location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite,
  isPremium: false,
  rating: 4.5,
});

const makeState = (overrides: Partial<RootState> = {}): RootState =>
  ({
    user: { authorizationStatus: 'AUTH', userEmail: 'user@example.com' },
    offers: {
      city: 'Paris',
      offers: [makeOffer('1', 'Paris', 200), makeOffer('2', 'Paris', 100), makeOffer('3', 'Amsterdam', 50)],
      isOffersLoading: false,
      favorites: [makeOffer('1', 'Paris', 200, true)],
    },
    offer: {
      offer: null,
      nearbyOffers: [],
      comments: [],
      isOfferLoading: false,
      isCommentSending: false,
    },
    ...overrides,
  } as RootState);

describe('selectors', () => {
  it('selectAuthorizationStatus returns status', () => {
    expect(selectAuthorizationStatus(makeState())).toBe('AUTH');
  });

  it('selectUserEmail returns email', () => {
    expect(selectUserEmail(makeState())).toBe('user@example.com');
  });

  it('selectCity returns current city', () => {
    expect(selectCity(makeState())).toBe('Paris');
  });

  it('selectIsOffersLoading returns loading flag', () => {
    expect(selectIsOffersLoading(makeState())).toBe(false);
  });

  it('selectOffers returns offers array', () => {
    expect(selectOffers(makeState())).toHaveLength(3);
  });

  it('selectFavoriteCount returns number of favorite offers', () => {
    expect(selectFavoriteCount(makeState())).toBe(1);
  });

  it('makeSelectSortedCityOffers filters by city and sorts', () => {
    const state = makeState();
    const selectSorted = makeSelectSortedCityOffers();
    const result = selectSorted(state, SortType.PriceLowToHigh);
    expect(result).toHaveLength(2);
    expect(result.map((o) => o.price)).toEqual([100, 200]);
  });

  it('makeSelectSortedCityOffers memoizes result', () => {
    const state = makeState();
    const selectSorted = makeSelectSortedCityOffers();
    const first = selectSorted(state, SortType.Popular);
    const second = selectSorted(state, SortType.Popular);
    expect(first).toBe(second);
  });

  it('selectIsFavoriteById returns true when offer in favorites', () => {
    const state = makeState();
    expect(selectIsFavoriteById(state, '1')).toBe(true);
    expect(selectIsFavoriteById(state, '2')).toBe(false);
  });
});
