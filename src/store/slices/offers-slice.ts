import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Offer } from '../types';

type OffersState = {
  city: string;
  offers: Offer[];
  isOffersLoading: boolean;
};

const initialState: OffersState = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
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
  },
});

export const { changeCity, fillOffers, setOffersLoading } = offersSlice.actions;
export const offersReducer = offersSlice.reducer;
