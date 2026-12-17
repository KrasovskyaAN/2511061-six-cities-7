import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import Card from './card';
import { reducer } from '../../store/reducer';
import type { Offer } from '../../store/types';

const makeOffer = (overrides: Partial<Offer> = {}): Offer => ({
  id: '1',
  title: 'Beautiful apartment',
  type: 'apartment',
  price: 120,
  previewImage: 'img.jpg',
  city: { name: 'Paris', location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite: false,
  isPremium: false,
  rating: 4.5,
  ...overrides,
});

const renderCard = (offer: Offer, favorites: Offer[] = []) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      offers: {
        city: 'Paris',
        offers: [],
        isOffersLoading: false,
        favorites,
      },
    },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Card offer={offer} />
      </MemoryRouter>
    </Provider>
  );
};

describe('Card', () => {
  it('should render title, price and type', () => {
    renderCard(makeOffer());
    expect(screen.getByText('Beautiful apartment')).toBeInTheDocument();
    expect(screen.getByText(/120/)).toBeInTheDocument();
    expect(screen.getByText('apartment')).toBeInTheDocument();
  });

  it('should render Premium mark when isPremium is true', () => {
    renderCard(makeOffer({ isPremium: true }));
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('should not render Premium mark when isPremium is false', () => {
    renderCard(makeOffer({ isPremium: false }));
    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });

  it('should add active class to bookmark when offer is in favorites', () => {
    const offer = makeOffer({ isFavorite: true });
    const { container } = renderCard(offer, [offer]);
    const button = container.querySelector('.place-card__bookmark-button');
    expect(button).toHaveClass('place-card__bookmark-button--active');
  });

  it('should not add active class to bookmark when offer is not in favorites', () => {
    const { container } = renderCard(makeOffer({ isFavorite: false }));
    const button = container.querySelector('.place-card__bookmark-button');
    expect(button).not.toHaveClass('place-card__bookmark-button--active');
  });

  it('should link to offer page', () => {
    renderCard(makeOffer({ id: '42' }));
    const links = screen.getAllByRole('link');
    expect(links.some((link) => link.getAttribute('href') === '/offer/42')).toBe(true);
  });
});
