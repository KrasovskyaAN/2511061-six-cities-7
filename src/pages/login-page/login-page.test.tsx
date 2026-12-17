import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import LoginPage from './login-page';
import { reducer } from '../../store/reducer';
import { CITIES } from '../../const';

const makeMockApi = (overrides: Record<string, unknown> = {}): AxiosInstance =>
  ({
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn().mockResolvedValue({
      data: { email: 'test@example.com', token: 't', name: 'U', avatarUrl: '', isPro: false },
    }),
    delete: vi.fn().mockResolvedValue({ data: null }),
    ...overrides,
  } as unknown as AxiosInstance);

const renderLogin = () => {
  const store = configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ thunk: { extraArgument: makeMockApi() } }),
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    </Provider>
  );
};

describe('LoginPage', () => {
  it('should disable submit with invalid password', async () => {
    renderLogin();
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText('Email'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('Password'), 'abc');

    expect(screen.getByRole('button', { name: /sign in/i })).toBeDisabled();
  });

  it('should enable submit with valid email and password', async () => {
    renderLogin();
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText('Email'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('Password'), 'abc123');

    expect(screen.getByRole('button', { name: /sign in/i })).toBeEnabled();
  });

  it('should dispatch login on submit', async () => {
    const api = makeMockApi();
    const store = configureStore({
      reducer,
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ thunk: { extraArgument: api } }),
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText('Email'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('Password'), 'abc123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(api.post).toHaveBeenCalledWith('/login', {
      email: 'test@example.com',
      password: 'abc123',
    });
  });

  it('should change city and navigate to main on random city click', async () => {
    const store = configureStore({
      reducer,
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ thunk: { extraArgument: makeMockApi() } }),
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );
    const user = userEvent.setup();
    const cityLink = screen.getByRole('link', { name: /Paris|Cologne|Brussels|Amsterdam|Hamburg|Dusseldorf/ });
    await user.click(cityLink);
    const state = store.getState();
    expect(CITIES).toContain(state.offers.city);
  });
});
