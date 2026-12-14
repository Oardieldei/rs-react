import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getFullInfo } from '../api/getFullInfo';
import type { WeatherInfo } from '../types';
import useWeather from './useWeather';

vi.mock('../api/getFullInfo', () => ({
  getFullInfo: vi.fn(),
}));

const mockWeather = {
  current_weather: {
    temperature: 15,
    weathercode: 1,
  },
} as unknown as WeatherInfo;

describe('useWeather', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not fetch when city is empty', () => {
    const { result } = renderHook(() => useWeather('', false));

    expect(getFullInfo).not.toHaveBeenCalled();
    expect(result.current).toEqual({
      info: null,
      isLoading: false,
      error: null,
    });
  });

  it('does not fetch when city contains only spaces', () => {
    const { result } = renderHook(() => useWeather('   ', false));

    expect(getFullInfo).not.toHaveBeenCalled();
    expect(result.current.isLoading).toBe(false);
  });

  it('returns loading state while fetching', () => {
    vi.mocked(getFullInfo).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useWeather('Minsk', false));

    expect(result.current.isLoading).toBe(true);
    expect(result.current.info).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('returns weather information after successful request', async () => {
    vi.mocked(getFullInfo).mockResolvedValue(mockWeather);

    const { result } = renderHook(() => useWeather('Minsk', false));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.info).toBe(mockWeather);
    expect(result.current.error).toBeNull();
    expect(getFullInfo).toHaveBeenCalledWith('Minsk', false);
  });

  it('returns an error after failed request', async () => {
    vi.mocked(getFullInfo).mockRejectedValue(new Error('City not found'));

    const { result } = renderHook(() => useWeather('Unknown', false));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe('City not found');
    expect(result.current.info).toBeNull();
  });

  it('handles non-Error rejection', async () => {
    vi.mocked(getFullInfo).mockRejectedValue('unknown');

    const { result } = renderHook(() => useWeather('Minsk', false));

    await waitFor(() => {
      expect(result.current.error).toBe('Неизвестная ошибка');
    });

    expect(result.current.info).toBeNull();
  });

  it('fetches again when city changes', async () => {
    vi.mocked(getFullInfo).mockResolvedValue(mockWeather);

    const { rerender } = renderHook(({ city }) => useWeather(city, false), {
      initialProps: { city: 'Minsk' },
    });

    await waitFor(() => {
      expect(getFullInfo).toHaveBeenCalledTimes(1);
    });

    rerender({ city: 'Warsaw' });

    await waitFor(() => {
      expect(getFullInfo).toHaveBeenCalledTimes(2);
    });

    expect(getFullInfo).toHaveBeenLastCalledWith('Warsaw', false);
  });

  it('fetches again when temperature type changes', async () => {
    vi.mocked(getFullInfo).mockResolvedValue(mockWeather);

    const { rerender } = renderHook(({ tempType }) => useWeather('Minsk', tempType), {
      initialProps: { tempType: false },
    });

    await waitFor(() => {
      expect(getFullInfo).toHaveBeenCalledTimes(1);
    });

    rerender({ tempType: true });

    await waitFor(() => {
      expect(getFullInfo).toHaveBeenCalledTimes(2);
    });

    expect(getFullInfo).toHaveBeenLastCalledWith('Minsk', true);
  });

  it('ignores result of previous request after city changes', async () => {
    let resolveFirst!: (value: WeatherInfo) => void;

    vi.mocked(getFullInfo)
      .mockReturnValueOnce(
        new Promise((resolve) => {
          resolveFirst = resolve;
        }),
      )
      .mockResolvedValueOnce(mockWeather);

    const { result, rerender } = renderHook(({ city }) => useWeather(city, false), {
      initialProps: { city: 'Minsk' },
    });

    rerender({ city: 'Warsaw' });

    await waitFor(() => {
      expect(result.current.info).toBe(mockWeather);
    });

    const previousWeather = {
      current_weather: {
        temperature: 30,
        weathercode: 2,
      },
    } as unknown as WeatherInfo;

    await act(async () => {
      resolveFirst(previousWeather);
    });

    expect(result.current.info).toBe(mockWeather);
  });
});
