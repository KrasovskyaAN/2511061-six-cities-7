import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Review from './review';
import type { Review as ReviewType } from '../../store/types';

const makeReview = (): ReviewType => ({
  id: '1',
  date: '2024-03-15T12:00:00.000Z',
  user: { name: 'Alice', avatarUrl: 'a.jpg', isPro: true },
  comment: 'Great place!',
  rating: 5,
});

describe('Review', () => {
  it('should render user name and comment', () => {
    render(<Review review={makeReview()} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Great place!')).toBeInTheDocument();
  });

  it('should render formatted date', () => {
    render(<Review review={makeReview()} />);
    expect(screen.getByText(/March 2024/)).toBeInTheDocument();
  });
});
