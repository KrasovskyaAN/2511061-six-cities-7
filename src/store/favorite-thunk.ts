// src/store/favorite-thunk.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import { RootState, ThunkExtraArg } from './index';
import { setFavorites, updateOfferFavoriteStatus, removeFavoriteOffer, addFavoriteOffer } from './slices/offers-slice';
import { updateCurrentOfferFavoriteStatus } from './slices/offer-slice';
import type { Offer } from './types';

export const fetchFavorites = createAsyncThunk<
  Offer[],
  void,
  { state: RootState; extra: ThunkExtraArg }
>('favorites/fetch', async (_arg, { extra, dispatch }) => {
  const { data } = await extra.get<Offer[]>('/favorite');
  dispatch(setFavorites(data));
  return data;
});

export const toggleFavorite = createAsyncThunk<
  void,
  { id: string; status: number },
  { state: RootState; extra: ThunkExtraArg }
>('favorites/toggle', async ({ id, status }, { extra, dispatch }) => {
  const { data } = await extra.post<Offer>(`/favorite/${id}/${status}`);

  dispatch(updateOfferFavoriteStatus({ id, isFavorite: data.isFavorite }));
  dispatch(updateCurrentOfferFavoriteStatus(data.isFavorite));

  if (data.isFavorite) {
    dispatch(addFavoriteOffer(data));
  } else {
    dispatch(removeFavoriteOffer(id));
  }
});
