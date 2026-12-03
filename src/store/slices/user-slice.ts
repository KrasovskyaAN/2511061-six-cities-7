import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthorizationStatus } from '../types';

type UserState = {
  authorizationStatus: AuthorizationStatus;
  userEmail: string | null;
};

const initialState: UserState = {
  authorizationStatus: 'UNKNOWN',
  userEmail: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setAuthorizationStatus(state, action: PayloadAction<AuthorizationStatus>) {
      state.authorizationStatus = action.payload;
    },
    setUserEmail(state, action: PayloadAction<string | null>) {
      state.userEmail = action.payload;
    },
  },
});

export const { setAuthorizationStatus, setUserEmail } = userSlice.actions;
export const userReducer = userSlice.reducer;
