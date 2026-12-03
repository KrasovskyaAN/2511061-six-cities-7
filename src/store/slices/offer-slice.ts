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
  },
});

export const {
  setOffer, setNearbyOffers, setComments, setOfferLoading, setCommentSending, addComment, updateCurrentOfferFavoriteStatus
} = offerSlice.actions;
export const offerReducer = offerSlice.reducer;
