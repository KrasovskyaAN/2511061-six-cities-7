import { describe, it, expect, vi, beforeEach } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { checkAuth, login, logout } from './user-thunk';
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

const authData = {
  email: 'user@example.com',
  token: 't',
  name: 'U',
  avatarUrl: '',
  isPro: false,
};

describe('user thunks', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('checkAuth', () => {
    it('should set AUTH and email on success', async () => {
      const api = makeMockApi({
        get: vi.fn().mockResolvedValue({ data: authData }),
      });
      const store = makeStore(api);

      await store.dispatch(checkAuth());

      const state = store.getState();
      expect(state.user.authorizationStatus).toBe('AUTH');
      expect(state.user.userEmail).toBe('user@example.com');
    });

    it('should set NO_AUTH and null email on error', async () => {
      const api = makeMockApi({
        get: vi.fn().mockRejectedValue(new Error('401')),
      });
      const store = makeStore(api);

      await store.dispatch(checkAuth());

      const state = store.getState();
      expect(state.user.authorizationStatus).toBe('NO_AUTH');
      expect(state.user.userEmail).toBeNull();
    });
  });

  describe('login', () => {
    it('should set AUTH and email on success', async () => {
      const api = makeMockApi({
        post: vi.fn().mockResolvedValue({ data: authData }),
      });
      const store = makeStore(api);

      await store.dispatch(
        login({ email: 'user@example.com', password: 'pass1' })
      );

      const state = store.getState();
      expect(state.user.authorizationStatus).toBe('AUTH');
      expect(state.user.userEmail).toBe('user@example.com');
      expect(api.post).toHaveBeenCalledWith('/login', {
        email: 'user@example.com',
        password: 'pass1',
      });
    });

    it('should reject on error', async () => {
      const api = makeMockApi({
        post: vi.fn().mockRejectedValue(new Error('400')),
      });
      const store = makeStore(api);

      const result = await store.dispatch(
        login({ email: 'a@b.c', password: 'pass1' })
      );

      expect(result.type).toBe('user/login/rejected');
      expect(store.getState().user.authorizationStatus).toBe('UNKNOWN');
    });
  });

  describe('logout', () => {
    it('should set NO_AUTH and null email on success', async () => {
      const api = makeMockApi({
        delete: vi.fn().mockResolvedValue({ data: null }),
      });
      const store = makeStore(api);

      await store.dispatch(logout());

      const state = store.getState();
      expect(state.user.authorizationStatus).toBe('NO_AUTH');
      expect(state.user.userEmail).toBeNull();
      expect(api.delete).toHaveBeenCalledWith('/logout');
    });

    it('should reset auth state even if request fails', async () => {
      const api = makeMockApi({
        delete: vi.fn().mockRejectedValue(new Error('500')),
      });
      const store = makeStore(api);

      await store.dispatch(logout());

      const state = store.getState();
      expect(state.user.authorizationStatus).toBe('NO_AUTH');
      expect(state.user.userEmail).toBeNull();
    });

    it('should clear favorites and favorite flags on logout', async () => {
      const api = makeMockApi({
        delete: vi.fn().mockResolvedValue({ data: null }),
      });
      const store = configureStore({
        reducer,
        middleware: (getDefaultMiddleware) =>
          getDefaultMiddleware({ thunk: { extraArgument: api } }),
        preloadedState: {
          offers: {
            city: 'Paris',
            offers: [makeOffer('1', true)],
            isOffersLoading: false,
            favorites: [makeOffer('1', true)],
          },
          offer: {
            offer: null,
            nearbyOffers: [makeOffer('1', true)],
            comments: [],
            isOfferLoading: false,
            isCommentSending: false,
          },
        },
      });

      await store.dispatch(logout());

      const state = store.getState();
      expect(state.offers.favorites).toEqual([]);
      expect(state.offers.offers[0].isFavorite).toBe(false);
      expect(state.offer.nearbyOffers[0].isFavorite).toBe(false);
    });
  });
});
