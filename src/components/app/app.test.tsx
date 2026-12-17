// src/components/app/app.test.tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import App from './app';
import { reducer } from '../../store/reducer';
import { AppRoute } from '../../const';

vi.mock('../../pages/main-page/main-page', () => ({
  default: () => <div>MainPage</div>,
}));
vi.mock('../../pages/login-page/login-page', () => ({
  default: () => <div>LoginPage</div>,
}));
vi.mock('../../pages/favorites-page/favorites-page', () => ({
  default: () => <div>FavoritesPage</div>,
}));
vi.mock('../../pages/offer-page/offer-page', () => ({
  default: () => <div>OfferPage</div>,
}));
vi.mock('../../pages/not-found-page/not-found-page', () => ({
  default: () => <div>NotFoundPage</div>,
}));

vi.mock('../../store/offers-thunk', () => ({
  fetchOffers: () => ({ type: 'offers/fetch/mock' }),
}));
vi.mock('../../store/user-thunk', () => ({
  checkAuth: () => ({ type: 'user/checkAuth/mock' }),
}));
vi.mock('../../store/favorite-thunk', () => ({
  fetchFavorites: () => ({ type: 'favorites/fetch/mock' }),
  toggleFavorite: () => ({ type: 'favorites/toggle/mock' }),
}));

let initialPath = '/';
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>(
    'react-router-dom'
  );
  return {
    ...actual,
    BrowserRouter: ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={[initialPath]}>{children}</MemoryRouter>
    ),
  };
});

const makeStore = (
  authorizationStatus: 'AUTH' | 'NO_AUTH' | 'UNKNOWN' = 'AUTH'
) =>
  configureStore({
    reducer,
    preloadedState: {
      user: { authorizationStatus, userEmail: null },
    },
  });

const renderAt = (
  path: string,
  status: 'AUTH' | 'NO_AUTH' | 'UNKNOWN' = 'AUTH'
) => {
  initialPath = path;
  const store = makeStore(status);
  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
};

describe('App routing', () => {
  beforeEach(() => {
    initialPath = '/';
  });

  it('should render MainPage at /', () => {
    renderAt(AppRoute.Main);
    expect(screen.getByText('MainPage')).toBeInTheDocument();
  });

  it('should render LoginPage at /login', () => {
    renderAt(AppRoute.Login);
    expect(screen.getByText('LoginPage')).toBeInTheDocument();
  });

  it('should render FavoritesPage at /favorites when authorized', () => {
    renderAt(AppRoute.Favorites, 'AUTH');
    expect(screen.getByText('FavoritesPage')).toBeInTheDocument();
  });

  it('should redirect to /login when unauthorized', () => {
    renderAt(AppRoute.Favorites, 'NO_AUTH');
    expect(screen.getByText('LoginPage')).toBeInTheDocument();
    expect(screen.queryByText('FavoritesPage')).not.toBeInTheDocument();
  });

  it('should render OfferPage at /offer/:id', () => {
    renderAt('/offer/42');
    expect(screen.getByText('OfferPage')).toBeInTheDocument();
  });

  it('should render NotFoundPage for unknown route', () => {
    renderAt('/unknown-route');
    expect(screen.getByText('NotFoundPage')).toBeInTheDocument();
  });
});
