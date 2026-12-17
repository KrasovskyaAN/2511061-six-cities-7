import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import MainPage from './main-page';
import { reducer } from '../../store/reducer';
import type { Offer } from '../../store/types';

vi.mock('../../components/map/map', () => ({
  default: () => <div data-testid="map" />,
}));

const makeOffer = (id: string, city = 'Paris'): Offer => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price: 100,
  previewImage: 'img.jpg',
  city: { name: city, location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite: false,
  isPremium: false,
  rating: 4.5,
});

const renderMain = (offers: Offer[] = [makeOffer('1')]) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      offers: { city: 'Paris', offers, isOffersLoading: false, favorites: [] },
    },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <MainPage />
      </MemoryRouter>
    </Provider>
  );
};

describe('MainPage', () => {
  it('should render spinner when loading', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offers: { city: 'Paris', offers: [], isOffersLoading: true, favorites: [] },
      },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <MainPage />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should render MainEmpty when no offers in city', () => {
    renderMain([]);
    expect(screen.getByText(/No places to stay available/)).toBeInTheDocument();
  });

  it('should render offers and count', () => {
    renderMain([makeOffer('1'), makeOffer('2')]);
    expect(screen.getByText(/2 places to stay in Paris/)).toBeInTheDocument();
    expect(screen.getByText('Offer 1')).toBeInTheDocument();
    expect(screen.getByText('Offer 2')).toBeInTheDocument();
  });

  it('should change city when city clicked', async () => {
    renderMain([makeOffer('1')]);
    const user = userEvent.setup();
    await user.click(screen.getByText('Amsterdam'));
    expect(screen.getByText(/0 places to stay in Amsterdam|No places to stay available/)).toBeInTheDocument();
  });
});
