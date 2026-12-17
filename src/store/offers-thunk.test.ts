import { describe, it, expect, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { fetchOffers } from './offers-thunk';
import { reducer } from './reducer';
import type { Offer } from './types';

const makeOffer = (id: string): Offer => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price: 100,
  previewImage: 'img.jpg',
  city: { name: 'Paris', location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite: false,
  isPremium: false,
  rating: 4.5,
});

const makeStore = (extra: AxiosInstance) =>
  configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: { extraArgument: extra },
      }),
  });

const makeMockApi = (overrides: Partial<AxiosInstance> = {}): AxiosInstance =>
  ({
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn().mockResolvedValue({ data: {} }),
    delete: vi.fn().mockResolvedValue({ data: null }),
    ...overrides,
  } as unknown as AxiosInstance);

describe('fetchOffers thunk', () => {
  it('should load offers and reset loading flag', async () => {
    const offers = [makeOffer('1'), makeOffer('2')];
    const api = makeMockApi({
      get: vi.fn().mockResolvedValue({ data: offers }),
    });
    const store = makeStore(api);

    await store.dispatch(fetchOffers());

    const state = store.getState();
    expect(state.offers.offers).toEqual(offers);
    expect(state.offers.isOffersLoading).toBe(false);
    expect(api.get).toHaveBeenCalledWith('/offers');
  });

  it('should reset loading flag on error', async () => {
    const api = makeMockApi({
      get: vi.fn().mockRejectedValue(new Error('Network')),
    });
    const store = makeStore(api);

    await store.dispatch(fetchOffers());

    const state = store.getState();
    expect(state.offers.isOffersLoading).toBe(false);
    expect(state.offers.offers).toEqual([]);
  });
});
