import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import CommentForm from './comment-form';
import { reducer } from '../../store/reducer';
import type { Review } from '../../store/types';

const makeReview = (): Review => ({
  id: 'new',
  date: '2024-05-01',
  user: { name: 'User', avatarUrl: 'a.jpg', isPro: false },
  comment: 'a'.repeat(60),
  rating: 5,
});

const makeMockApi = (overrides: Record<string, unknown> = {}): AxiosInstance =>
  ({
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn().mockResolvedValue({ data: makeReview() }),
    delete: vi.fn().mockResolvedValue({ data: null }),
    ...overrides,
  } as unknown as AxiosInstance);

const renderForm = (api: AxiosInstance = makeMockApi()) => {
  const store = configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ thunk: { extraArgument: api } }),
    preloadedState: {
      offer: {
        offer: null,
        nearbyOffers: [],
        comments: [],
        isOfferLoading: false,
        isCommentSending: false,
      },
    },
  });
  return {
    store,
    api,
    ...render(
      <Provider store={store}>
        <CommentForm offerId="1" />
      </Provider>
    ),
  };
};

describe('CommentForm', () => {
  it('should disable submit initially', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled();
  });

  it('should enable submit when valid rating and comment entered', async () => {
    renderForm();
    const user = userEvent.setup();

    await user.click(document.getElementById('5-stars') as HTMLElement);
    await user.type(
      screen.getByPlaceholderText(/Tell how was your stay/i),
      'a'.repeat(60)
    );

    expect(screen.getByRole('button', { name: /submit/i })).toBeEnabled();
  });

  it('should send comment on submit', async () => {
    const { api } = renderForm();
    const user = userEvent.setup();

    await user.click(document.getElementById('5-stars') as HTMLElement);
    await user.type(
      screen.getByPlaceholderText(/Tell how was your stay/i),
      'a'.repeat(60)
    );
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(api.post).toHaveBeenCalledWith('/comments/1', {
      comment: 'a'.repeat(60),
      rating: 5,
    });
  });
});
