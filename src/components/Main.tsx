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
          <Button
            onClick={() => {
              dispatch({ type: 'add', item: toSavedLocation(info, tempType) });
            }}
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
