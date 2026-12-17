import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MainEmpty from './main-empty';

describe('MainEmpty', () => {
  it('should render city name and message', () => {
    render(<MainEmpty city="Paris" />);
    expect(screen.getByText(/No places to stay available/)).toBeInTheDocument();
    expect(screen.getByText(/Paris/)).toBeInTheDocument();
  });
});
