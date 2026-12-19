import { combineReducers } from '@reduxjs/toolkit';
import { userReducer, offersReducer, offerReducer } from './slices';

export const reducer = combineReducers({
  user: userReducer,
  offers: offersReducer,
  offer: offerReducer,
});
