import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Sorting from './sorting';
import { SortType } from '../../const';

describe('Sorting', () => {
  it('should render active sort type', () => {
    const { container } = render(
      <Sorting activeSort={SortType.Popular} onSortChange={vi.fn()} />
    );
    const current = container.querySelector('.places__sorting-type');
    expect(current).toHaveTextContent(SortType.Popular);
  });

  it('should render all sort options', () => {
    render(<Sorting activeSort={SortType.Popular} onSortChange={vi.fn()} />);
    expect(screen.getByText(SortType.PriceLowToHigh)).toBeInTheDocument();
    expect(screen.getByText(SortType.PriceHighToLow)).toBeInTheDocument();
    expect(screen.getByText(SortType.TopRatedFirst)).toBeInTheDocument();
  });

  it('should mark active option', () => {
    const { container } = render(
      <Sorting activeSort={SortType.TopRatedFirst} onSortChange={vi.fn()} />
    );
    const active = container.querySelector('.places__option--active');
    expect(active).toHaveTextContent(SortType.TopRatedFirst);
  });
});
