import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ReviewsList from './reviews-list';
import type { Review } from '../../store/types';

const makeReview = (id: string, comment: string): Review => ({
  id,
  date: '2024-01-01',
  user: { name: `User ${id}`, avatarUrl: 'a.jpg', isPro: false },
  comment,
  rating: 5,
});

describe('ReviewsList', () => {
  it('should render amount and comments', () => {
    render(
      <ReviewsList
        reviews={[makeReview('1', 'First'), makeReview('2', 'Second')]}
      />
    );
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
  });

  it('should render 0 when no reviews', () => {
    render(<ReviewsList reviews={[]} />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});
