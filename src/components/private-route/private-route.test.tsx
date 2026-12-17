import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import PrivateRoute from './private-route';
import { reducer } from '../../store/reducer';
import { AppRoute } from '../../const';

const renderWithStatus = (
  status: 'AUTH' | 'NO_AUTH' | 'UNKNOWN',
  initialPath = AppRoute.Favorites
) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      user: { authorizationStatus: status, userEmail: null },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path={AppRoute.Login} element={<div>LoginPage</div>} />
          <Route
            path={AppRoute.Favorites}
            element={
              <PrivateRoute>
                <div>SecretFavorites</div>
              </PrivateRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('PrivateRoute', () => {
  it('should render spinner when status is UNKNOWN', () => {
    renderWithStatus('UNKNOWN');
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should render children when status is AUTH', () => {
    renderWithStatus('AUTH');
    expect(screen.getByText('SecretFavorites')).toBeInTheDocument();
  });

  it('should redirect to login when status is NO_AUTH', () => {
    renderWithStatus('NO_AUTH');
    expect(screen.getByText('LoginPage')).toBeInTheDocument();
    expect(screen.queryByText('SecretFavorites')).not.toBeInTheDocument();
  });
});
