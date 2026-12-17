import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Offer, OfferDetails, Review } from '../types';

type OfferState = {
  offer: OfferDetails | null;
  nearbyOffers: Offer[];
  comments: Review[];
  isOfferLoading: boolean;
  isCommentSending: boolean;
};

const initialState: OfferState = {
  offer: null,
  nearbyOffers: [],
  comments: [],
  isOfferLoading: false,
  isCommentSending: false,
};

const offerSlice = createSlice({
  name: 'offer',
  initialState,
  reducers: {
    setOffer(state, action: PayloadAction<OfferDetails | null>) {
      state.offer = action.payload;
    },
    setNearbyOffers(state, action: PayloadAction<Offer[]>) {
      state.nearbyOffers = action.payload;
    },
    setComments(state, action: PayloadAction<Review[]>) {
      state.comments = action.payload;
    },
    setOfferLoading(state, action: PayloadAction<boolean>) {
      state.isOfferLoading = action.payload;
    },
    setCommentSending(state, action: PayloadAction<boolean>) {
      state.isCommentSending = action.payload;
    },
    addComment(state, action: PayloadAction<Review>) {
      state.comments = [action.payload, ...state.comments];
    },
    updateCurrentOfferFavoriteStatus(state, action: PayloadAction<boolean>) {
      if (state.offer) {
        state.offer.isFavorite = action.payload;
      }
    },
    updateNearbyFavoriteStatus(state, action: PayloadAction<{ id: string; isFavorite: boolean }>) {
      const offer = state.nearbyOffers.find((o) => o.id === action.payload.id);
      if (offer) {
        offer.isFavorite = action.payload.isFavorite;
      }
    },
    clearOfferFavorites(state) {
      if (state.offer) {
        state.offer.isFavorite = false;
      }
      state.nearbyOffers.forEach((offer) => {
        offer.isFavorite = false;
      });
    },
  },
});

export const {
  setOffer, setNearbyOffers, setComments, setOfferLoading, setCommentSending, addComment, updateCurrentOfferFavoriteStatus, updateNearbyFavoriteStatus, clearOfferFavorites
} = offerSlice.actions;
export const offerReducer = offerSlice.reducer;
