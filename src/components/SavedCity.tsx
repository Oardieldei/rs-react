import type { SavedLocation } from '../types';
import Button from './Button';
import type { Action } from '../reducer/savedReducer';
import { useRefetch } from '../hooks/useRefetch';

interface SavedProps {
  savedCity: SavedLocation;
  className: string;
  dispatch: (action: Action) => void;
}

const SavedCity = (props: SavedProps) => {
  const { savedCity, className, dispatch } = props;
  useRefetch(savedCity, dispatch);

  let tempaValue = 'Ошибка загрузки погоды';
  if (savedCity.weather) {
    tempaValue = String(savedCity.weather.tempC);
    tempaValue += savedCity.units === 'metric' ? '°C' : '°F';
  }

  const statustext = {
    idle: 'Не обновлялось',
    loading: 'Обновление...',
    success: 'Обновлено',
    error: 'Ошибка!',
    errorText: savedCity.error,
  };

  return (
    <div className={className}>
      <p className="saves__item_name">{savedCity.name}</p>
      <p className="saves__item_tempa">{tempaValue}</p>
      <p className="saves__item_status">{statustext[savedCity.status]}</p>
      {savedCity.error && <p className="saves__item_error">{statustext.errorText}</p>}
      <Button
        onClick={() => dispatch({ type: 'refetchStart', id: savedCity.id })}
        disabled={savedCity.status === 'loading'}
        className="btn__update"
      >
        Обновить
      </Button>
      <Button onClick={() => dispatch({ type: 'remove', id: savedCity.id })} className="btn_delete">
        Удалить
      </Button>
    </div>
  );
};

export default SavedCity;
