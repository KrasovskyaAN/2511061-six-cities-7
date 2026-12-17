import type { RootState } from './index';
import { createSelector } from '@reduxjs/toolkit';
import { sortOffers } from '../utils/sort';
import { SortTypeValue } from '../const';

export const selectAuthorizationStatus = (state: RootState) => state.user.authorizationStatus;
export const selectUserEmail = (state: RootState) => state.user.userEmail;

export const selectOffers = (state: RootState) => state.offers.offers;
export const selectCity = (state: RootState) => state.offers.city;
export const selectIsOffersLoading = (state: RootState) => state.offers.isOffersLoading;

export const selectOffer = (state: RootState) => state.offer.offer;
export const selectNearbyOffers = (state: RootState) => state.offer.nearbyOffers;
export const selectComments = (state: RootState) => state.offer.comments;
export const selectIsOfferLoading = (state: RootState) => state.offer.isOfferLoading;
export const selectIsCommentSending = (state: RootState) => state.offer.isCommentSending;

export const selectFavoriteCount = (state: RootState) =>
  state.offers.favorites.length;
export const selectFavorites = (state: RootState) => state.offers.favorites;
export const selectIsFavoriteById = (state: RootState, id: string) =>
  state.offers.favorites.some((offer) => offer.id === id);

export const makeSelectSortedCityOffers = () =>
  createSelector(
    [selectOffers, selectCity, (_: RootState, sort: SortTypeValue) => sort],
    (offers, city, sort) => {
      const cityOffers = offers.filter((offer) => offer.city.name === city);
      return sortOffers(cityOffers, sort);
    }
  );
