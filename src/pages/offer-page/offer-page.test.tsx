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

describe('OfferPage', () => {
  it('should render offer title and details', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offer: {
          offer,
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

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path="/offer/:id" element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Offer title')).toBeInTheDocument();
    expect(screen.getByText('desc')).toBeInTheDocument();
    expect(screen.getByText('Host')).toBeInTheDocument();
  });

  it('should render NotFoundPage if offer is null', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offer: {
          offer: null,
          nearbyOffers: [],
          comments: [],
          isOfferLoading: false,
          isCommentSending: false,
        },
        offers: {
          city: 'Paris',
          offers: [],
          isOffersLoading: false,
          favorites: [],
        },
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/999']}>
          <Routes>
            <Route path="/offer/:id" element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('should mark bookmark button active when offer is in favorites', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offer: {
          offer,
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
          favorites: [offer],
        },
      },
    });

    const { container } = render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path="/offer/:id" element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    const button = container.querySelector('.offer__bookmark-button');
    expect(button).toHaveClass('offer__bookmark-button--active');
  });

  it('should not mark bookmark button active when offer is not in favorites', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offer: {
          offer,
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

    const { container } = render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path="/offer/:id" element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    const button = container.querySelector('.offer__bookmark-button');
    expect(button).not.toHaveClass('offer__bookmark-button--active');
  });
});
