import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getWeatherInfo } from '../api/weatherApi';
import type { SavedLocation } from '../types';
import { useRefetch } from './useRefetch';

vi.mock('../api/weatherApi', () => ({
  getWeatherInfo: vi.fn(),
}));

const createItem = (status: SavedLocation['status']): SavedLocation =>
  ({
    id: '1',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.5,
    units: 'metric',
    status,
  }) as SavedLocation;

describe('useRefetch', () => {
  const dispatch = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not fetch weather when status is not loading', () => {
    const item = createItem('success');

    renderHook(() => useRefetch(item, dispatch));

    expect(getWeatherInfo).not.toHaveBeenCalled();
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('dispatches refetchSuccess when weather is fetched', async () => {
    const item = createItem('loading');

    vi.mocked(getWeatherInfo).mockResolvedValue({
      current_weather: {
        temperature: 15,
        weathercode: 1,
      },
    } as Awaited<ReturnType<typeof getWeatherInfo>>);

    renderHook(() => useRefetch(item, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'refetchSuccess',
          id: '1',
          weather: {
            tempC: 15,
            code: 1,
            fetchedAt: expect.any(Number),
          },
        }),
      );
    });

    expect(getWeatherInfo).toHaveBeenCalledWith(53.9, 27.5, false);
  });

  it('uses imperial units when requested', () => {
    const item = {
      ...createItem('loading'),
      units: 'imperial',
    } as SavedLocation;

    vi.mocked(getWeatherInfo).mockResolvedValue({
      current_weather: {
        temperature: 59,
        weathercode: 1,
      },
    } as Awaited<ReturnType<typeof getWeatherInfo>>);

    renderHook(() => useRefetch(item, dispatch));

    expect(getWeatherInfo).toHaveBeenCalledWith(53.9, 27.5, true);
  });

  it('dispatches an error when current_weather is missing', async () => {
    const item = createItem('loading');

    vi.mocked(getWeatherInfo).mockResolvedValue({} as Awaited<ReturnType<typeof getWeatherInfo>>);

    renderHook(() => useRefetch(item, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refetchError',
        id: '1',
        error: 'Погода не дошла',
      });
    });
  });

  it('dispatches an API error', async () => {
    const item = createItem('loading');

    vi.mocked(getWeatherInfo).mockRejectedValue(new Error('Network error'));

    renderHook(() => useRefetch(item, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refetchError',
        id: '1',
        error: 'Network error',
      });
    });
  });

  it('dispatches an unknown error for non-Error rejection', async () => {
    const item = createItem('loading');

    vi.mocked(getWeatherInfo).mockRejectedValue('something went wrong');

    renderHook(() => useRefetch(item, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refetchError',
        id: '1',
        error: 'Неивестная ошибка',
      });
    });
  });

  it('does not dispatch after unmount', async () => {
    const item = createItem('loading');

    let resolveRequest!: (value: Awaited<ReturnType<typeof getWeatherInfo>>) => void;

    vi.mocked(getWeatherInfo).mockReturnValue(
      new Promise((resolve) => {
        resolveRequest = resolve;
      }),
    );

    const { unmount } = renderHook(() => useRefetch(item, dispatch));

    unmount();

    await act(async () => {
      resolveRequest({
        current_weather: {
          temperature: 15,
          weathercode: 1,
        },
      } as Awaited<ReturnType<typeof getWeatherInfo>>);
    });

    expect(dispatch).not.toHaveBeenCalled();
  });
});
