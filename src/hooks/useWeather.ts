import { useEffect, useState } from 'react';
import { getFullInfo } from '../api/getFullInfo';

interface WeatherInfo {
  name: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
  latitude: number;
  longitude: number;
}

const useWeather = (city: string, tempType: boolean) => {
  const [info, setInfo] = useState<WeatherInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  const isLoading = city.trim() !== '' && loadedFor !== `${city}|${tempType}`;

  useEffect(() => {
    if (!city.trim()) return;
    let ignore = false;

    async function loadInfo() {
      try {
        const fullInfo = await getFullInfo(city, tempType);
        if (!ignore) {
          setError(null);
          setInfo(fullInfo);
          setLoadedFor(`${city}|${tempType}`);
        }
      } catch (err) {
        if (!ignore) {
          const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
          setError(message);
          setInfo(null);
          setLoadedFor(`${city}|${tempType}`);
        }
      }
    }

    loadInfo();

    return () => {
      ignore = true;
    };
  }, [city, tempType]);

  return { info, isLoading, error };
};

export default useWeather;
