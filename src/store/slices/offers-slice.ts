import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Offer } from '../types';

type OffersState = {
  city: string;
  offers: Offer[];
  isOffersLoading: boolean;
  favorites: Offer[];
};

const initialState: OffersState = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
  favorites: [],
};

const offersSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {
    changeCity(state, action: PayloadAction<string>) {
      state.city = action.payload;
    },
    fillOffers(state, action: PayloadAction<Offer[]>) {
      state.offers = action.payload;
    },
    setOffersLoading(state, action: PayloadAction<boolean>) {
      state.isOffersLoading = action.payload;
    },
    setFavorites(state, action: PayloadAction<Offer[]>) {
      state.favorites = action.payload;
    },
    updateOfferFavoriteStatus(state, action: PayloadAction<{ id: string; isFavorite: boolean }>) {
      const offer = state.offers.find((o) => o.id === action.payload.id);
      if (offer) {
        offer.isFavorite = action.payload.isFavorite;
      }
    },
    updateFavoriteStatus(state, action: PayloadAction<{ id: string; isFavorite: boolean }>) {
      const offer = state.favorites.find((o) => o.id === action.payload.id);
      if (offer) {
        offer.isFavorite = action.payload.isFavorite;
      }
    },
    addFavoriteOffer(state, action: PayloadAction<Offer>) {
      state.favorites.push(action.payload);
    },
    removeFavoriteOffer(state, action: PayloadAction<string>) {
      state.favorites = state.favorites.filter((offer) => offer.id !== action.payload);
    },
  },
});

export const { changeCity, fillOffers, setOffersLoading, setFavorites, updateOfferFavoriteStatus, updateFavoriteStatus, addFavoriteOffer, removeFavoriteOffer } = offersSlice.actions;
export const offersReducer = offersSlice.reducer;
