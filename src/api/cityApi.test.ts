import { getCityInfo } from './cityApi';

describe('getCityInfo', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetAllMocks();
  });

  it('returns parsed geocoding data', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        results: [{ name: 'Moscow', latitude: 55.75, longitude: 37.61, country: 'Russia' }],
      }),
    } as Response);

    const data = await getCityInfo('Moscow');
    expect(data.results?.[0].name).toBe('Moscow');
  });

  it('throws on HTTP error', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    } as Response);

    await expect(getCityInfo('Moscow')).rejects.toThrow('Ошибка HTTP: 500');
  });

  it('adds language=ru for Cyrillic city names', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({ results: [] }),
    } as Response);

    await getCityInfo('Москва');
    const url = String(vi.mocked(fetch).mock.calls[0][0]);
    expect(url).toContain('language=ru');
  });
});
