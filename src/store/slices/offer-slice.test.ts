import { describe, it, expect } from 'vitest';
import {
  offerReducer,
  setOffer,
  setNearbyOffers,
  setComments,
  setOfferLoading,
  setCommentSending,
  addComment,
  updateCurrentOfferFavoriteStatus,
} from './offer-slice';
import type { Offer, OfferDetails, Review } from '../types';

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

const makeReview = (id: string): Review => ({
  id,
  date: '2024-01-01',
  user: { name: 'User', avatarUrl: 'a.jpg', isPro: false },
  comment: 'Nice',
  rating: 5,
});

describe('offerSlice', () => {
  it('should return initial state', () => {
    const state = offerReducer(undefined, { type: '' });
    expect(state).toEqual({
      offer: null,
      nearbyOffers: [],
      comments: [],
      isOfferLoading: false,
      isCommentSending: false,
    });
  });

  it('should set offer', () => {
    const offer = makeOfferDetails('1');
    const state = offerReducer(undefined, setOffer(offer));
    expect(state.offer).toEqual(offer);
  });

  it('should reset offer to null', () => {
    const prev = offerReducer(undefined, setOffer(makeOfferDetails('1')));
    const state = offerReducer(prev, setOffer(null));
    expect(state.offer).toBeNull();
  });

  it('should set nearby offers', () => {
    const nearby = [makeOffer('2'), makeOffer('3')];
    const state = offerReducer(undefined, setNearbyOffers(nearby));
    expect(state.nearbyOffers).toEqual(nearby);
  });

  it('should set comments', () => {
    const comments = [makeReview('1'), makeReview('2')];
    const state = offerReducer(undefined, setComments(comments));
    expect(state.comments).toEqual(comments);
  });

  it('should set offer loading flag', () => {
    const state = offerReducer(undefined, setOfferLoading(true));
    expect(state.isOfferLoading).toBe(true);
  });

  it('should set comment sending flag', () => {
    const state = offerReducer(undefined, setCommentSending(true));
    expect(state.isCommentSending).toBe(true);
  });

  it('should add comment to the beginning', () => {
    const prev = offerReducer(undefined, setComments([makeReview('1')]));
    const newComment = makeReview('2');
    const state = offerReducer(prev, addComment(newComment));
    expect(state.comments).toHaveLength(2);
    expect(state.comments[0]).toEqual(newComment);
  });

  it('should update favorite status of current offer', () => {
    const prev = offerReducer(undefined, setOffer(makeOfferDetails('1')));
    const state = offerReducer(prev, updateCurrentOfferFavoriteStatus(true));
    expect(state.offer?.isFavorite).toBe(true);
  });

  it('should not fail when updating favorite status without offer', () => {
    const state = offerReducer(undefined, updateCurrentOfferFavoriteStatus(true));
    expect(state.offer).toBeNull();
  });
});
