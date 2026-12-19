import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import OfferPage from './offer-page';
import { reducer } from '../../store/reducer';
import type { OfferDetails } from '../../store/types';

vi.mock('../../components/map/map', () => ({ default: () => <div /> }));
vi.mock('../../components/comment-form/comment-form', () => ({ default: () => <div /> }));
vi.mock('../../store/offer-thunk', () => ({
  fetchOfferData: vi.fn(() => ({ type: 'offer/fetchData/mock' })),
  postComment: vi.fn(),
}));

const offer: OfferDetails = {
  id: '1',
  title: 'Offer title',
  type: 'apartment',
  price: 100,
  previewImage: 'img.jpg',
  city: { name: 'Paris', location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite: false,
  isPremium: false,
  rating: 4.5,
  description: 'desc',
  bedrooms: 2,
  goods: ['wifi'],
  host: { name: 'Host', avatarUrl: 'a.jpg', isPro: false },
  images: ['1.jpg'],
  maxAdults: 4,
};

const renderOfferPage = (offerState: OfferDetails | null = offer) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      offer: {
        offer: offerState,
        nearbyOffers: [],
        comments: [],
        isOfferLoading: false,
        isCommentSending: false,
      },
      user: { authorizationStatus: 'AUTH', userEmail: 'a@b.c' },
      offers: {
        city: 'Paris',
        offers: [],
        isOffersLoading: false,
        favorites: [],
      },
    },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/offer/1']}>
        <Routes>
          <Route path="/offer/:id" element={<OfferPage />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('OfferPage', () => {
  it('should render offer title and details', () => {
    renderOfferPage();
    expect(screen.getByText('Offer title')).toBeInTheDocument();
    expect(screen.getByText('desc')).toBeInTheDocument();
    expect(screen.getByText('Host')).toBeInTheDocument();
  });

  it('should render NotFoundPage if offer is null', () => {
    renderOfferPage(null);
    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('should mark bookmark button active when offer.isFavorite is true', () => {
    const favoriteOffer: OfferDetails = { ...offer, isFavorite: true };
    const { container } = renderOfferPage(favoriteOffer);
    const button = container.querySelector('.offer__bookmark-button');
    expect(button).toHaveClass('offer__bookmark-button--active');
  });

  it('should not mark bookmark button active when offer.isFavorite is false', () => {
    const { container } = renderOfferPage({ ...offer, isFavorite: false });
    const button = container.querySelector('.offer__bookmark-button');
    expect(button).not.toHaveClass('offer__bookmark-button--active');
  });
});
