import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import Header from './header';
import { reducer } from '../../store/reducer';

vi.mock('../../store/user-thunk', () => ({
  logout: vi.fn(() => ({ type: 'user/logout/mock' })),
}));

const renderHeader = (status: 'AUTH' | 'NO_AUTH' = 'NO_AUTH', email: string | null = null) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      user: { authorizationStatus: status, userEmail: email },
      offers: { city: 'Paris', offers: [], isOffersLoading: false, favorites: [] },
    },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </Provider>
  );
};

describe('Header', () => {
  it('should render Sign in link for guest', () => {
    renderHeader('NO_AUTH');
    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.queryByText('Sign out')).not.toBeInTheDocument();
  });

  it('should render email and Sign out for authorized user', () => {
    renderHeader('AUTH', 'user@example.com');
    expect(screen.getByText('user@example.com')).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
  });

  it('should call logout when Sign out clicked', async () => {
    const { logout } = await import('../../store/user-thunk');
    renderHeader('AUTH', 'user@example.com');

    const user = userEvent.setup();
    await user.click(screen.getByText('Sign out'));

    expect(logout).toHaveBeenCalled();
  });
});
