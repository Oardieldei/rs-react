import useWeather from '../hooks/useWeather';

interface MainProps {
  city: string;
  tempType: boolean;
}

const Main = (props: MainProps) => {
  const { city, tempType } = props;

  const infoData = useWeather(city, tempType);
  const info = infoData.info;
  const infoIsLoading = infoData.isLoading;
  const infoError = infoData.error;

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
        </>
      )}
      {!infoIsLoading && !infoError && !info && <p>Введите город в поиске...</p>}
    </main>
  );
};

export default Main;
