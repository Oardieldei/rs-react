import { getWeatherInfo } from './weatherApi';

describe('getWeatherInfo', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetAllMocks();
  });

  it('returns parsed weather data', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        current_weather: { temperature: 5, windspeed: 3, weathercode: 61 },
      }),
    } as Response);

    const data = await getWeatherInfo(55.75, 37.61, false);
    expect(data.current_weather?.temperature).toBe(5);
  });

  it('adds temperature_unit=fahrenheit for imperial units', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({ results: [] }),
    } as Response);

    await getWeatherInfo(55.7817, 37.570797, true);
    const url = String(vi.mocked(fetch).mock.calls[0][0]);
    expect(url).toContain('temperature_unit=fahrenheit');
  });

  it('throws on HTTP error', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    } as Response);

    await expect(getWeatherInfo(55.7817, 37.570797, true)).rejects.toThrow('Ошибка HTTP: 500');
  });
});
