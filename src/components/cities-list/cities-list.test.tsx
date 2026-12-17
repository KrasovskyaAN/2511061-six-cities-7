import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import CitiesList from './cities-list';

const CITIES = ['Paris', 'Cologne', 'Brussels'];

describe('CitiesList', () => {
  it('should render all cities', () => {
    render(
      <CitiesList cities={CITIES} activeCity="Paris" onCityChange={vi.fn()} />
    );
    CITIES.forEach((city) => {
      expect(screen.getByText(city)).toBeInTheDocument();
    });
  });

  it('should mark active city with active class', () => {
    const { container } = render(
      <CitiesList cities={CITIES} activeCity="Cologne" onCityChange={vi.fn()} />
    );
    const active = container.querySelector('.tabs__item--active');
    expect(active).toHaveTextContent('Cologne');
  });
});
