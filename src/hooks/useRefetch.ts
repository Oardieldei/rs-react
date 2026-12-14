import { useEffect } from 'react';
import { getWeatherInfo } from '../api/weatherApi';
import type { SavedLocation } from '../types';
import type { Action } from '../reducer/savedReducer';

export function useRefetch(item: SavedLocation, dispatch: (action: Action) => void) {
  useEffect(() => {
    if (item.status !== 'loading') return;
    let ignore = false;
    getWeatherInfo(item.latitude, item.longitude, item.units === 'imperial')
      .then((data) => {
        const w = data.current_weather;
        if (!w) throw new Error('Погода не дошла');
        if (!ignore)
          dispatch({
            type: 'refetchSuccess',
            id: item.id,
            weather: { tempC: w.temperature, code: w.weathercode, fetchedAt: Date.now() },
          });
      })
      .catch((err) => {
        if (!ignore)
          dispatch({
            type: 'refetchError',
            id: item.id,
            error: err instanceof Error ? err.message : 'Неивестная ошибка',
          });
      });
    return () => {
      ignore = true;
    };
  }, [item.id, item.status, item.latitude, item.longitude, item.units, dispatch]);
}
