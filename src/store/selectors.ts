import type { RootState } from './index';

export const selectAuthorizationStatus = (state: RootState) => state.authorizationStatus;
export const selectUserEmail = (state: RootState) => state.userEmail;
