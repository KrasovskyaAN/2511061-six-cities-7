import { describe, it, expect } from 'vitest';
import { userReducer, setAuthorizationStatus, setUserEmail } from './user-slice';

describe('userSlice', () => {
  it('should return initial state', () => {
    const state = userReducer(undefined, { type: '' });
    expect(state).toEqual({
      authorizationStatus: 'UNKNOWN',
      userEmail: null,
    });
  });

  it('should set authorization status to AUTH', () => {
    const state = userReducer(undefined, setAuthorizationStatus('AUTH'));
    expect(state.authorizationStatus).toBe('AUTH');
  });

  it('should set authorization status to NO_AUTH', () => {
    const state = userReducer(undefined, setAuthorizationStatus('NO_AUTH'));
    expect(state.authorizationStatus).toBe('NO_AUTH');
  });

  it('should set user email', () => {
    const state = userReducer(undefined, setUserEmail('test@example.com'));
    expect(state.userEmail).toBe('test@example.com');
  });

  it('should reset user email to null', () => {
    const prev = userReducer(undefined, setUserEmail('test@example.com'));
    const state = userReducer(prev, setUserEmail(null));
    expect(state.userEmail).toBeNull();
  });
});
