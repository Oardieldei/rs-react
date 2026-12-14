import type { SavedLocation } from '../types';
import Button from './Button';
import type { Action } from '../reducer/savedReducer';

interface SavedProps {
  savedCity: SavedLocation;
  className: string;
  dispatch: (action: Action) => void;
}

const SavedCity = (props: SavedProps) => {
  const { savedCity, className, dispatch } = props;
  let tempaValue = 'Ошибка загрузки погоды';
  if (savedCity.weather) {
    tempaValue = String(savedCity.weather.tempC);
    tempaValue += savedCity.units === 'metric' ? '°C' : '°F';
  }

  const statustext = {
    idle: 'Загружено из кеша',
    loading: 'Обновление...',
    success: 'Обновлено',
    error: 'Ошибка!',
    errorText: savedCity.error,
  };

  return (
    <div className={className}>
      <p className="saves__item_name">{savedCity.name}</p>
      <p className="saves__item_tempa">{tempaValue}</p>
      <p className="saves__item_error">{statustext.error}</p>
      {savedCity.error && <p className="saves__item_error">{statustext.errorText}</p>}
      <Button onClick={() => dispatch({ type: 'remove', id: savedCity.id })}>Удалить</Button>
    </div>
  );
};

export default SavedCity;
