import { combineReducers } from '@reduxjs/toolkit';
import { userReducer } from './slices/user-slice';
import { offersReducer } from './slices/offers-slice';
import { offerReducer } from './slices/offer-slice';

export const reducer = combineReducers({
  user: userReducer,
  offers: offersReducer,
  offer: offerReducer,
});
