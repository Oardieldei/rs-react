import { getWeatherLabel } from '../api/getWeatherLabel';
import useWeather from '../hooks/useWeather';
import { toSavedLocation } from '../reducer/addCity';
import type { Action } from '../reducer/savedReducer';
import Button from './Button';

interface MainProps {
  city: string;
  tempType: boolean;
  shouldThrow: boolean;
  dispatch: (action: Action) => void;
}

const Main = (props: MainProps) => {
  const { city, tempType, shouldThrow, dispatch } = props;

  const infoData = useWeather(city, tempType);
  const info = infoData.info;
  const infoIsLoading = infoData.isLoading;
  const infoError = infoData.error;

  if (shouldThrow) throw new Error('[444] Страница упала! Они уже идут! Бегите!');

  const tempaUnits = tempType ? '°F' : '°C';

  return (
    <main className="main">
      <h1 className="main__title">Weather Dashboard</h1>
      {infoIsLoading && <p>Загрузка...</p>}
      {infoError && !infoIsLoading && <p>Кошмарная ошибка: {infoError}</p>}
      {info && !infoIsLoading && !infoError && (
        <>
          <p className="city__name">{info.name}</p>
          {info.country && <p className="city__country">({info.country})</p>}
          <p className="city__tempa">
            {info.temperature}
            {tempaUnits}
          </p>
          <p className="city__wind">Cкорость ветра: {info.windspeed}</p>
          <p className="city__type">{getWeatherLabel(info.weathercode)}</p>
          <Button
            onClick={() => {
              dispatch({ type: 'add', item: toSavedLocation(info, tempType) });
            }}
            className="city__saving__bbtn"
          >
            Сохранить город
          </Button>
        </>
      )}
      {!infoIsLoading && !infoError && !info && <p>Введите город в поиске...</p>}
    </main>
  );
};

export default Main;
