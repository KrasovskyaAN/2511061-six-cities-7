import { describe, it, expect } from 'vitest';
import {
  offersReducer,
  changeCity,
  fillOffers,
  setOffersLoading,
  setFavorites,
  updateOfferFavoriteStatus,
  addFavoriteOffer,
  removeFavoriteOffer,
} from './offers-slice';
import type { Offer } from '../types';

const makeOffer = (id: string, isFavorite = false): Offer => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price: 100,
  previewImage: 'img.jpg',
  city: {
    name: 'Paris',
    location: { latitude: 48.85, longitude: 2.35, zoom: 12 },
  },
  location: { latitude: 48.85, longitude: 2.35, zoom: 12 },
  isFavorite,
  isPremium: false,
  rating: 4.5,
});

describe('offersSlice', () => {
  it('should return initial state', () => {
    const state = offersReducer(undefined, { type: '' });
    expect(state).toEqual({
      city: 'Paris',
      offers: [],
      isOffersLoading: false,
      favorites: [],
    });
  });

  it('should change city', () => {
    const state = offersReducer(undefined, changeCity('Amsterdam'));
    expect(state.city).toBe('Amsterdam');
  });

  it('should fill offers', () => {
    const offers = [makeOffer('1'), makeOffer('2')];
    const state = offersReducer(undefined, fillOffers(offers));
    expect(state.offers).toEqual(offers);
    expect(state.offers).toHaveLength(2);
  });

  it('should set offers loading flag', () => {
    const state = offersReducer(undefined, setOffersLoading(true));
    expect(state.isOffersLoading).toBe(true);
  });

  it('should set favorites', () => {
    const favorites = [makeOffer('1', true)];
    const state = offersReducer(undefined, setFavorites(favorites));
    expect(state.favorites).toEqual(favorites);
  });

  it('should update favorite status in offers list', () => {
    const prev = offersReducer(undefined, fillOffers([makeOffer('1', false)]));
    const state = offersReducer(
      prev,
      updateOfferFavoriteStatus({ id: '1', isFavorite: true })
    );
    expect(state.offers[0].isFavorite).toBe(true);
  });

  it('should ignore update for unknown offer id', () => {
    const prev = offersReducer(undefined, fillOffers([makeOffer('1', false)]));
    const state = offersReducer(
      prev,
      updateOfferFavoriteStatus({ id: '999', isFavorite: true })
    );
    expect(state.offers[0].isFavorite).toBe(false);
  });

  it('should add favorite offer', () => {
    const offer = makeOffer('1', true);
    const state = offersReducer(undefined, addFavoriteOffer(offer));
    expect(state.favorites).toEqual([offer]);
  });

  it('should remove favorite offer by id', () => {
    const prev = offersReducer(
      undefined,
      setFavorites([makeOffer('1', true), makeOffer('2', true)])
    );
    const state = offersReducer(prev, removeFavoriteOffer('1'));
    expect(state.favorites).toHaveLength(1);
    expect(state.favorites[0].id).toBe('2');
  });
});
