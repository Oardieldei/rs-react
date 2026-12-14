import { getCityInfo } from './cityApi';
import { getWeatherInfo } from './weatherApi';

export async function getFullInfo(city: string, tempType: boolean) {
  const geoData = await getCityInfo(city);
  const place = geoData.results?.[0];

  if (!place) throw new Error('Город не найден');

  const weatherData = await getWeatherInfo(place.latitude, place.longitude, tempType);
  const weather = weatherData.current_weather;

  if (!weather) throw new Error('Погода не дошла');

  const fullInfo = {
    name: place.name,
    country: place.country ?? '',
    temperature: weather.temperature,
    windspeed: weather.windspeed,
    weathercode: weather.weathercode,
    latitude: place.latitude,
    longitude: place.longitude,
  };

  return fullInfo;
}
