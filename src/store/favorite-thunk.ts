// src/store/favorite-thunk.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState, ThunkExtraArg } from './index';
import {
  setFavorites,
  updateOfferFavoriteStatus,
  removeFavoriteOffer,
  addFavoriteOffer,
} from './slices/offers-slice';
import {
  updateCurrentOfferFavoriteStatus,
  updateNearbyFavoriteStatus,
} from './slices/offer-slice';
import type { Offer } from './types';

export const fetchFavorites = createAsyncThunk<
  Offer[],
  void,
  { state: RootState; extra: ThunkExtraArg; rejectValue: string }
>('favorites/fetch', async (_arg, { extra, dispatch, rejectWithValue }) => {
  try {
    const { data } = await extra.get<Offer[]>('/favorite');
    dispatch(setFavorites(data));
    return data;
  } catch (error: unknown) {
    if (axios.isAxiosError<{ message?: string }>(error)) {
      return rejectWithValue(
        error.response?.data?.message ?? 'Failed to load favorites'
      );
    }
    return rejectWithValue('Failed to load favorites');
  }
});

export const toggleFavorite = createAsyncThunk<
  void,
  { id: string; status: number },
  { state: RootState; extra: ThunkExtraArg; rejectValue: string }
>('favorites/toggle', async ({ id, status }, { extra, dispatch, rejectWithValue }) => {
  try {
    const { data } = await extra.post<Offer>(`/favorite/${id}/${status}`);

    dispatch(updateOfferFavoriteStatus({ id, isFavorite: data.isFavorite }));
    dispatch(updateCurrentOfferFavoriteStatus(data.isFavorite));
    dispatch(updateNearbyFavoriteStatus({ id, isFavorite: data.isFavorite }));

    if (data.isFavorite) {
      dispatch(addFavoriteOffer(data));
    } else {
      dispatch(removeFavoriteOffer(id));
    }
  } catch (error: unknown) {
    if (axios.isAxiosError<{ message?: string }>(error)) {
      return rejectWithValue(
        error.response?.data?.message ?? 'Failed to toggle favorite'
      );
    }
    return rejectWithValue('Failed to toggle favorite');
  }
});
