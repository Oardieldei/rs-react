import { useEffect } from 'react';
import { getCityInfo } from '../api/cityApi';
import { getWeatherInfo } from '../api/weatherApi';

interface MainProps {
  city: string;
}

const Main = (props: MainProps) => {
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
            country: place.country,
            temperature: weather.temperature,
            windspeed: weather.windspeed,
            weathercode: weather.weathercode,
          };

          console.log(fullInfo);
        }
      } catch (error) {
        if (!ignore) console.error('Ошибка в Main.tsx loadInfo():', error);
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
      {city && <p>{city}</p>}
    </main>
  );
};

export default Main;
