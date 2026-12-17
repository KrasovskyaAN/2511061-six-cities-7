import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import OffersList from './offers-list';
import { reducer } from '../../store/reducer';
import type { Offer } from '../../store/types';

const makeOffer = (id: string): Offer => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price: 100,
  previewImage: 'img.jpg',
  city: { name: 'Paris', location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite: false,
  isPremium: false,
  rating: 4.5,
});

const renderList = (offers: Offer[], props: Partial<React.ComponentProps<typeof OffersList>> = {}) => {
  const store = configureStore({ reducer });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <OffersList offers={offers} {...props} />
      </MemoryRouter>
    </Provider>
  );
};

describe('OffersList', () => {
  it('should render all offers', () => {
    renderList([makeOffer('1'), makeOffer('2')]);
    expect(screen.getByText('Offer 1')).toBeInTheDocument();
    expect(screen.getByText('Offer 2')).toBeInTheDocument();
  });

  it('should render empty container when no offers', () => {
    const { container } = renderList([]);
    const list = container.querySelector('.places__list');
    expect(list).toBeInTheDocument();
    expect(list?.children).toHaveLength(0);
  });

  it('should apply custom listClassName', () => {
    const { container } = renderList([makeOffer('1')], {
      listClassName: 'custom-class',
    });
    expect(container.querySelector('.custom-class')).toBeInTheDocument();
  });

  it('should render with near-places variant', () => {
    const { container } = renderList([makeOffer('1')], {
      variant: 'near-places',
    });
    expect(container.querySelector('.near-places__card')).toBeInTheDocument();
  });
});
