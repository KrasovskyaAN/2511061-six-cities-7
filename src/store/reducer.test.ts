import { describe, it, expect } from 'vitest';
import { reducer } from './reducer';
import { setAuthorizationStatus } from './slices/user-slice';
import { changeCity } from './slices/offers-slice';
import { setOfferLoading } from './slices/offer-slice';

describe('root reducer', () => {
  it('should return initial state with all slices', () => {
    const state = reducer(undefined, { type: '' });
    expect(state).toHaveProperty('user');
    expect(state).toHaveProperty('offers');
    expect(state).toHaveProperty('offer');
    expect(state.user.authorizationStatus).toBe('UNKNOWN');
    expect(state.offers.city).toBe('Paris');
    expect(state.offer.offer).toBeNull();
  });

  it('should handle actions from user slice', () => {
    const state = reducer(undefined, setAuthorizationStatus('AUTH'));
    expect(state.user.authorizationStatus).toBe('AUTH');
  });

  it('should handle actions from offers slice', () => {
    const state = reducer(undefined, changeCity('Amsterdam'));
    expect(state.offers.city).toBe('Amsterdam');
  });

  it('should handle actions from offer slice', () => {
    const state = reducer(undefined, setOfferLoading(true));
    expect(state.offer.isOfferLoading).toBe(true);
  });
});
