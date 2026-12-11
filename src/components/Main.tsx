import { useEffect, useState } from 'react';
import { getCityInfo } from '../api/cityApi';
import { getWeatherInfo } from '../api/weatherApi';

interface MainProps {
  city: string;
}

interface WeatherInfo {
  name: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

const Main = (props: MainProps) => {
  const [info, setInfo] = useState<WeatherInfo | null>(null);

  const { city } = props;

  useEffect(() => {
    if (!city.trim()) return;

    let ignore = false;

    async function loadInfo() {
      try {
        const geoData = await getCityInfo(city);
        const place = geoData.results?.[0];

        if (!place) {
          throw new Error('Город не найден');
        }

        const weatherData = await getWeatherInfo(place.latitude, place.longitude);
        const weather = weatherData.current_weather;

        if (!weather) {
          throw new Error('Погода не дошла');
        }

        if (!ignore) {
          const fullInfo = {
            name: place.name,
            country: place.country ?? '',
            temperature: weather.temperature,
            windspeed: weather.windspeed,
            weathercode: weather.weathercode,
          };

          setInfo(fullInfo);
        }
      } catch (error) {
        if (!ignore) {
          setInfo(null);
          console.error('Ошибка в Main.tsx loadInfo():', error);
        }
      }
    }

    loadInfo();

    return () => {
      ignore = true;
    };
  }, [city]);

  return (
    <main className="main">
      <h1>Weather Dashboard</h1>
      {info && (
        <>
          <p>Город выбран {info.name}</p>
          {info.country && <p>Страна вот такая {info.country}</p>}
          <p>Это температура {info.temperature}</p>
          <p>Еще есть скорость ветра {info.windspeed}</p>
          <p>Ну и код погоды {info.weathercode}</p>
        </>
      )}
    </main>
  );
};

export default Main;
