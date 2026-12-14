import { toSavedLocation } from './addCity';

describe('toSavedLocation', () => {
  it('maps weather info fields', () => {
    const info = {
      name: 'Moscow',
      country: 'Russia',
      temperature: 5,
      windspeed: 3,
      weathercode: 61,
      latitude: 55.75,
      longitude: 37.61,
    };
    const result = toSavedLocation(info, false);
    expect(result.name).toBe('Moscow');
    expect(result.weather?.tempC).toBe(5);
    expect(result.weather?.code).toBe(61);
    expect(result.status).toBe('success');
  });

  it('adds new ID', () => {
    const info = {
      name: 'Moscow',
      country: 'Russia',
      temperature: 5,
      windspeed: 3,
      weathercode: 61,
      latitude: 55.75,
      longitude: 37.61,
    };
    const result = toSavedLocation(info, false);
    expect(result.id).toEqual(expect.any(String));
  });

  it('adds time', () => {
    const info = {
      name: 'Moscow',
      country: 'Russia',
      temperature: 5,
      windspeed: 3,
      weathercode: 61,
      latitude: 55.75,
      longitude: 37.61,
    };
    const result = toSavedLocation(info, false);
    expect(result.weather?.fetchedAt).toBeGreaterThan(0);
  });

  it('correct use metric units', () => {
    const info = {
      name: 'Moscow',
      country: 'Russia',
      temperature: 5,
      windspeed: 3,
      weathercode: 61,
      latitude: 55.75,
      longitude: 37.61,
    };
    const result = toSavedLocation(info, false);
    expect(result.units).toBe('metric');
  });

  it('correct use imperial units', () => {
    const info = {
      name: 'Moscow',
      country: 'Russia',
      temperature: 5,
      windspeed: 3,
      weathercode: 61,
      latitude: 55.75,
      longitude: 37.61,
    };
    const result = toSavedLocation(info, true);
    expect(result.units).toBe('imperial');
  });
});
