import { getFullInfo } from './getFullInfo';
import { getCityInfo } from './cityApi';
import { getWeatherInfo } from './weatherApi';

vi.mock('./cityApi', () => ({
  getCityInfo: vi.fn(),
}));

vi.mock('./weatherApi', () => ({
  getWeatherInfo: vi.fn(),
}));

describe('getFullInfo', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it('returns full city and weather information', async () => {
    vi.mocked(getCityInfo).mockResolvedValue({
      results: [
        {
          name: 'Minsk',
          country: 'Belarus',
          latitude: 53.9,
          longitude: 27.56,
        },
      ],
    });

    vi.mocked(getWeatherInfo).mockResolvedValue({
      current_weather: {
        temperature: 5,
        windspeed: 3,
        weathercode: 61,
      },
    });

    const result = await getFullInfo('Minsk', false);

    expect(result).toEqual({
      name: 'Minsk',
      country: 'Belarus',
      temperature: 5,
      windspeed: 3,
      weathercode: 61,
      latitude: 53.9,
      longitude: 27.56,
    });
  });

  it('uses an empty string if country is missing', async () => {
    vi.mocked(getCityInfo).mockResolvedValue({
      results: [
        {
          name: 'Minsk',
          latitude: 53.9,
          longitude: 27.56,
        },
      ],
    });

    vi.mocked(getWeatherInfo).mockResolvedValue({
      current_weather: {
        temperature: 5,
        windspeed: 3,
        weathercode: 61,
      },
    });

    const result = await getFullInfo('Minsk', false);

    expect(result.country).toBe('');
  });

  it('throws an error if city is not found', async () => {
    vi.mocked(getCityInfo).mockResolvedValue({
      results: [],
    });

    await expect(getFullInfo('Neverland', false)).rejects.toThrow('Город не найден');

    expect(getWeatherInfo).not.toHaveBeenCalled();
  });

  it('throws an error if weather data is missing', async () => {
    vi.mocked(getCityInfo).mockResolvedValue({
      results: [
        {
          name: 'Minsk',
          country: 'Belarus',
          latitude: 53.9,
          longitude: 27.56,
        },
      ],
    });

    vi.mocked(getWeatherInfo).mockResolvedValue({
      current_weather: undefined,
    });

    await expect(getFullInfo('Minsk', false)).rejects.toThrow('Погода не дошла');
  });

  it('passes city coordinates and temperature type to getWeatherInfo', async () => {
    vi.mocked(getCityInfo).mockResolvedValue({
      results: [
        {
          name: 'Minsk',
          country: 'Belarus',
          latitude: 53.9,
          longitude: 27.56,
        },
      ],
    });

    vi.mocked(getWeatherInfo).mockResolvedValue({
      current_weather: {
        temperature: 5,
        windspeed: 3,
        weathercode: 61,
      },
    });

    await getFullInfo('Minsk', true);

    expect(getCityInfo).toHaveBeenCalledWith('Minsk');
    expect(getWeatherInfo).toHaveBeenCalledWith(53.9, 27.56, true);
  });
});
