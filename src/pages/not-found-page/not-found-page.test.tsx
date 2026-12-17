import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import NotFoundPage from './not-found-page';
import { reducer } from '../../store/reducer';

vi.mock('../../components/header/header', () => ({
  default: () => <div>Header</div>,
}));

describe('NotFoundPage', () => {
  it('should render 404 and link to main', () => {
    const store = configureStore({ reducer });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <NotFoundPage />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Page not found')).toBeInTheDocument();
  });
});
