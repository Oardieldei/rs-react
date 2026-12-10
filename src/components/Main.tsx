import { useEffect } from 'react';
import { getCityInfo } from '../api/cityApi';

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
        const data = await getCityInfo(city);
        if (!ignore) console.log('Полученная информация:', data);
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
