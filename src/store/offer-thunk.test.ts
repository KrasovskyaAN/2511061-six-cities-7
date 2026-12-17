import { describe, it, expect, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { fetchOfferData, postComment } from './offer-thunk';
import { reducer } from './reducer';
import type { Offer, OfferDetails, Review } from './types';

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

const makeOfferDetails = (id: string): OfferDetails => ({
  ...makeOffer(id),
  description: 'desc',
  bedrooms: 2,
  goods: ['wifi'],
  host: { name: 'Host', avatarUrl: 'a.jpg', isPro: false },
  images: ['1.jpg'],
  maxAdults: 4,
});

const makeReview = (id: string, date: string): Review => ({
  id,
  date,
  user: { name: 'User', avatarUrl: 'a.jpg', isPro: false },
  comment: 'Nice',
  rating: 5,
});

const makeStore = (extra: AxiosInstance) =>
  configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: { extraArgument: extra },
      }),
  });

const makeMockApi = (overrides: Record<string, unknown> = {}): AxiosInstance =>
  ({
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn().mockResolvedValue({ data: {} }),
    delete: vi.fn().mockResolvedValue({ data: null }),
    ...overrides,
  } as unknown as AxiosInstance);

describe('fetchOfferData thunk', () => {
  it('should load offer, nearby and sort comments by date desc', async () => {
    const offer = makeOfferDetails('1');
    const nearby = [makeOffer('2'), makeOffer('3')];
    const comments = [
      makeReview('a', '2024-01-01'),
      makeReview('b', '2024-03-01'),
      makeReview('c', '2024-02-01'),
    ];

    const api = makeMockApi({
      get: vi.fn().mockImplementation((url: string) => {
        if (url === '/offers/1') {
          return Promise.resolve({ data: offer });
        }
        if (url === '/offers/1/nearby') {
          return Promise.resolve({ data: nearby });
        }
        if (url === '/comments/1') {
          return Promise.resolve({ data: comments });
        }
        return Promise.reject(new Error(`unexpected url ${url}`));
      }),
    });
    const store = makeStore(api);

    await store.dispatch(fetchOfferData('1'));

    const state = store.getState();
    expect(state.offer.offer).toEqual(offer);
    expect(state.offer.nearbyOffers).toEqual(nearby);
    expect(state.offer.comments.map((c) => c.id)).toEqual(['b', 'c', 'a']);
    expect(state.offer.isOfferLoading).toBe(false);
  });

  it('should reject with NOT_FOUND on 404', async () => {
    const error = Object.assign(new Error('Not found'), {
      isAxiosError: true,
      response: { status: 404 },
    });
    const api = makeMockApi({
      get: vi.fn().mockRejectedValue(error),
    });
    const store = makeStore(api);

    const result = await store.dispatch(fetchOfferData('999'));

    expect(result.type).toBe('offer/fetchData/rejected');
    expect(result.payload).toBe('NOT_FOUND');
    expect(store.getState().offer.isOfferLoading).toBe(false);
  });

  it('should reject with ERROR on other errors', async () => {
    const api = makeMockApi({
      get: vi.fn().mockRejectedValue(new Error('Network')),
    });
    const store = makeStore(api);

    const result = await store.dispatch(fetchOfferData('1'));

    expect(result.type).toBe('offer/fetchData/rejected');
    expect(result.payload).toBe('ERROR');
  });
});

describe('postComment thunk', () => {
  it('should add comment on success', async () => {
    const review = makeReview('new', '2024-05-01');
    const api = makeMockApi({
      post: vi.fn().mockResolvedValue({ data: review }),
    });
    const store = makeStore(api);

    await store.dispatch(
      postComment({ offerId: '1', comment: 'Great', rating: 5 })
    );

    const state = store.getState();
    expect(state.offer.comments).toHaveLength(1);
    expect(state.offer.comments[0]).toEqual(review);
    expect(state.offer.isCommentSending).toBe(false);
    expect(api.post).toHaveBeenCalledWith('/comments/1', {
      comment: 'Great',
      rating: 5,
    });
  });

  it('should reject on error and reset sending flag', async () => {
    const api = makeMockApi({
      post: vi.fn().mockRejectedValue(new Error('Bad')),
    });
    const store = makeStore(api);

    const result = await store.dispatch(
      postComment({ offerId: '1', comment: 'x', rating: 5 })
    );

    expect(result.type).toBe('offer/postComment/rejected');
    expect(store.getState().offer.isCommentSending).toBe(false);
  });
});
