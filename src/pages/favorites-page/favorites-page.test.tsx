import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import FavoritesPage from './favorites-page';
import { reducer } from '../../store/reducer';
import type { Offer } from '../../store/types';

vi.mock('../../store/favorite-thunk', () => ({
  fetchFavorites: vi.fn(() => ({ type: 'favorites/fetch/mock' })),
}));
vi.mock('../../components/header/header', () => ({
  default: () => <div>Header</div>,
}));

const makeOffer = (id: string, city = 'Paris'): Offer => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price: 100,
  previewImage: 'img.jpg',
  city: { name: city, location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite: true,
  isPremium: false,
  rating: 4.5,
});

const renderFavorites = (favorites: Offer[]) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      offers: { city: 'Paris', offers: [], isOffersLoading: false, favorites },
    },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <FavoritesPage />
      </MemoryRouter>
    </Provider>
  );
};

describe('FavoritesPage', () => {
  it('should render empty state', () => {
    renderFavorites([]);
    expect(screen.getByText(/Nothing yet saved/)).toBeInTheDocument();
  });

  it('should render favorites grouped by city', () => {
    renderFavorites([makeOffer('1', 'Paris'), makeOffer('2', 'Amsterdam')]);
    expect(screen.getByText('Saved listing')).toBeInTheDocument();
    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(screen.getByText('Amsterdam')).toBeInTheDocument();
    expect(screen.getByText('Offer 1')).toBeInTheDocument();
    expect(screen.getByText('Offer 2')).toBeInTheDocument();
  });
});
