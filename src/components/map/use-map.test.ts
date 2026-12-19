import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useRef } from 'react';
import leaflet from 'leaflet';
import useMap from './use-map';

vi.mock('leaflet', () => {
  const mapInstance = {
    setView: vi.fn(),
    addLayer: vi.fn(),
  };
  return {
    default: {
      map: vi.fn(() => mapInstance),
      tileLayer: vi.fn(() => ({ addTo: vi.fn() })),
    },
  };
});

describe('useMap hook', () => {
  const city = { lat: 48.85661, lng: 2.351499, zoom: 12 };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return null initially when ref is empty', () => {
    const { result } = renderHook(() => {
      const ref = useRef<HTMLElement>(null);
      return useMap(ref, city);
    });

    expect(result.current).toBeNull();
    expect(leaflet.map).not.toHaveBeenCalled();
  });

  it('should initialize map when ref points to element', () => {
    const div = document.createElement('div');
    const { result } = renderHook(() => {
      const ref = useRef<HTMLElement>(div);
      return useMap(ref, city);
    });

    expect(leaflet.map).toHaveBeenCalledTimes(1);
    expect(leaflet.tileLayer).toHaveBeenCalledTimes(1);
    expect(result.current).not.toBeNull();
  });

  it('should call setView when city changes', () => {
    const div = document.createElement('div');
    const { result, rerender } = renderHook(
      ({ c }) => {
        const ref = useRef<HTMLElement>(div);
        return useMap(ref, c);
      },
      { initialProps: { c: city } }
    );

    const mapInstance = result.current;
    expect(mapInstance?.setView).toHaveBeenCalledWith([city.lat, city.lng], city.zoom);

    const newCity = { lat: 50.93, lng: 6.95, zoom: 10 };
    rerender({ c: newCity });

    expect(mapInstance?.setView).toHaveBeenCalledWith([newCity.lat, newCity.lng], newCity.zoom);
  });
});
