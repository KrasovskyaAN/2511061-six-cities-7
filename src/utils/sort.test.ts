import { describe, it, expect } from 'vitest';
import { sortOffers } from './sort';
import { SortType } from '../const';
import type { Offer } from '../store/types';

const makeOffer = (id: string, price: number, rating: number): Offer => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price,
  previewImage: 'img.jpg',
  city: { name: 'Paris', location: { latitude: 0, longitude: 0, zoom: 12 } },
  location: { latitude: 0, longitude: 0, zoom: 12 },
  isFavorite: false,
  isPremium: false,
  rating,
});

describe('sortOffers', () => {
  const offers = [
    makeOffer('1', 300, 4.0),
    makeOffer('2', 100, 5.0),
    makeOffer('3', 200, 3.5),
  ];

  it('should return offers as is for Popular', () => {
    expect(sortOffers(offers, SortType.Popular)).toEqual(offers);
  });

  it('should sort by price low to high', () => {
    const result = sortOffers(offers, SortType.PriceLowToHigh);
    expect(result.map((o) => o.price)).toEqual([100, 200, 300]);
  });

  it('should sort by price high to low', () => {
    const result = sortOffers(offers, SortType.PriceHighToLow);
    expect(result.map((o) => o.price)).toEqual([300, 200, 100]);
  });

  it('should sort by rating high to low', () => {
    const result = sortOffers(offers, SortType.TopRatedFirst);
    expect(result.map((o) => o.rating)).toEqual([5.0, 4.0, 3.5]);
  });

  it('should not mutate original array', () => {
    const original = [...offers];
    sortOffers(offers, SortType.PriceLowToHigh);
    expect(offers).toEqual(original);
  });
});
