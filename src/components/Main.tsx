import useWeather from '../hooks/useWeather';
import Button from './Button';

interface MainProps {
  city: string;
  tempType: boolean;
  shouldThrow: boolean;
}

const Main = (props: MainProps) => {
  const { city, tempType, shouldThrow } = props;

  const infoData = useWeather(city, tempType);
  const info = infoData.info;
  const infoIsLoading = infoData.isLoading;
  const infoError = infoData.error;

  if (shouldThrow) throw new Error('[444] Страница упала! Они уже идут! Бегите!');

  return (
    <main className="main">
      <h1>Weather Dashboard</h1>
      {infoIsLoading && <p>Загрузка...</p>}
      {infoError && !infoIsLoading && <p>Кошмарная ошибка: {infoError}</p>}
      {info && !infoIsLoading && !infoError && (
        <>
          <p>Город выбран {info.name}</p>
          {info.country && <p>Страна вот такая {info.country}</p>}
          <p>Это температура {info.temperature}</p>
          <p>Еще есть скорость ветра {info.windspeed}</p>
          <p>Ну и код погоды {info.weathercode}</p>
          <Button>Сохранить город</Button>
        </>
      )}
      {!infoIsLoading && !infoError && !info && <p>Введите город в поиске...</p>}
    </main>
  );
};

export default Main;
