import { useEffect, useState } from 'react';
import { getFullInfo } from '../api/getFullInfo';

interface WeatherInfo {
  name: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

const useWeather = (city: string) => {
  const [info, setInfo] = useState<WeatherInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedCity, setLoadedCity] = useState<string | null>(null);

  const isLoading = city.trim() !== '' && loadedCity !== city;

  useEffect(() => {
    if (!city.trim()) return;
    let ignore = false;

    async function loadInfo() {
      try {
        const fullInfo = await getFullInfo(city);
        if (!ignore) {
          setError(null);
          setInfo(fullInfo);
          setLoadedCity(city);
        }
      } catch (err) {
        if (!ignore) {
          const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
          setError(message);
          setInfo(null);
          setLoadedCity(city);
        }
      }
    }

    loadInfo();

    return () => {
      ignore = true;
    };
  }, [city]);

  return { info, isLoading, error };
};

export default useWeather;
