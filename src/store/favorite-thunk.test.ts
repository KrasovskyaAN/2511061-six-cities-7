import { describe, it, expect, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { fetchFavorites, toggleFavorite } from './favorite-thunk';
import { reducer } from './reducer';
import type { Offer } from './types';

const makeOffer = (id: string, isFavorite = false): Offer => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price: 100,
  previewImage: 'img.jpg',
  city: { name: 'Paris', location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite,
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

describe('fetchFavorites thunk', () => {
  it('should load favorites into offers.favorites', async () => {
    const favorites = [makeOffer('1', true), makeOffer('2', true)];
    const api = makeMockApi({
      get: vi.fn().mockResolvedValue({ data: favorites }),
    });
    const store = makeStore(api);

    await store.dispatch(fetchFavorites());

    expect(store.getState().offers.favorites).toEqual(favorites);
    expect(api.get).toHaveBeenCalledWith('/favorite');
  });

  it('should reject fetchFavorites on error', async () => {
    const api = makeMockApi({
      get: vi.fn().mockRejectedValue(new Error('Network')),
    });
    const store = makeStore(api);

    const result = await store.dispatch(fetchFavorites());

    expect(result.type).toBe('favorites/fetch/rejected');
    expect(result.payload).toBe('Failed to load favorites');
  });
});

describe('toggleFavorite thunk', () => {
  it('should add offer to favorites when status is 1', async () => {
    const offer = makeOffer('1', true);
    const api = makeMockApi({
      post: vi.fn().mockResolvedValue({ data: offer }),
    });
    const store = makeStore(api);

    await store.dispatch(toggleFavorite({ id: '1', status: 1 }));

    const state = store.getState();
    expect(state.offers.favorites).toEqual([offer]);
    expect(api.post).toHaveBeenCalledWith('/favorite/1/1');
  });

  it('should remove offer from favorites when status is 0', async () => {
    const offer = makeOffer('1', false);
    const api = makeMockApi({
      post: vi.fn().mockResolvedValue({ data: offer }),
    });
    const store = makeStore(api);

    await store.dispatch(toggleFavorite({ id: '1', status: 0 }));

    expect(store.getState().offers.favorites).toEqual([]);
    expect(api.post).toHaveBeenCalledWith('/favorite/1/0');
  });

  it('should update nearby offers favorite status', async () => {
    const offer = makeOffer('1', true);
    const nearby = makeOffer('2', false);
    const api = makeMockApi({
      post: vi.fn().mockResolvedValue({ data: offer }),
    });
    const store = configureStore({
      reducer,
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ thunk: { extraArgument: api } }),
      preloadedState: {
        offer: {
          offer: null,
          nearbyOffers: [nearby],
          comments: [],
          isOfferLoading: false,
          isCommentSending: false,
        },
      },
    });

    await store.dispatch(toggleFavorite({ id: '1', status: 1 }));
    expect(store.getState().offer.nearbyOffers).toHaveLength(1);
  });

  it('should reject toggleFavorite on error', async () => {
    const api = makeMockApi({
      post: vi.fn().mockRejectedValue(new Error('Network')),
    });
    const store = makeStore(api);

    const result = await store.dispatch(toggleFavorite({ id: '1', status: 1 }));

    expect(result.type).toBe('favorites/toggle/rejected');
    expect(result.payload).toBe('Failed to toggle favorite');
  });
});
