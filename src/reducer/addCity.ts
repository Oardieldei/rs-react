import type { SavedLocation, WeatherInfo } from '../types';

export function toSavedLocation(info: WeatherInfo, isFahrenheit: boolean): SavedLocation {
  const result: SavedLocation = {
    id: crypto.randomUUID(),
    name: info.name,
    latitude: info.latitude,
    longitude: info.longitude,
    units: isFahrenheit ? 'imperial' : 'metric',
    weather: { tempC: info.temperature, code: info.weathercode, fetchedAt: Date.now() },
    status: 'success',
  };

  return result;
}
