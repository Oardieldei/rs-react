export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface WeatherInfo {
  name: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
  latitude: number;
  longitude: number;
}
