import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SavedLocation } from '../types';
import SavedCity from './SavedCity';

vi.mock('../hooks/useRefetch', () => ({
  useRefetch: vi.fn(),
}));

const createCity = (overrides: Partial<SavedLocation> = {}): SavedLocation =>
  ({
    id: 'city-1',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.5,
    units: 'metric',
    status: 'success',
    weather: null,
    error: null,
    ...overrides,
  }) as SavedLocation;

describe('SavedCity', () => {
  const dispatch = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders city name and fallback temperature', () => {
    render(<SavedCity savedCity={createCity()} className="saved-city" dispatch={dispatch} />);

    expect(screen.getByText('Minsk')).toBeInTheDocument();
    expect(screen.getByText('Ошибка загрузки погоды')).toBeInTheDocument();
    expect(screen.getByText('Обновлено')).toBeInTheDocument();
  });

  it('renders temperature in Celsius', () => {
    render(
      <SavedCity
        savedCity={createCity({
          weather: { tempC: 15 } as SavedLocation['weather'],
        })}
        className="saved-city"
        dispatch={dispatch}
      />,
    );

    expect(screen.getByText('15°C')).toBeInTheDocument();
  });

  it('renders temperature in Fahrenheit', () => {
    render(
      <SavedCity
        savedCity={createCity({
          units: 'imperial',
          weather: { tempC: 59 } as SavedLocation['weather'],
        })}
        className="saved-city"
        dispatch={dispatch}
      />,
    );

    expect(screen.getByText('59°F')).toBeInTheDocument();
  });

  it('renders loading status and disables update button', () => {
    render(
      <SavedCity
        savedCity={createCity({ status: 'loading' })}
        className="saved-city"
        dispatch={dispatch}
      />,
    );

    expect(screen.getByText('Обновление...')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Обновить' })).toBeDisabled();
  });

  it('renders idle status', () => {
    render(
      <SavedCity
        savedCity={createCity({ status: 'idle' })}
        className="saved-city"
        dispatch={dispatch}
      />,
    );

    expect(screen.getByText('Загружено из кеша')).toBeInTheDocument();
  });

  it('renders error status and error message', () => {
    render(
      <SavedCity
        savedCity={createCity({
          status: 'error',
          error: 'Network error',
        })}
        className="saved-city"
        dispatch={dispatch}
      />,
    );

    expect(screen.getByText('Ошибка!')).toBeInTheDocument();
    expect(screen.getByText('Network error')).toBeInTheDocument();
  });

  it('dispatches refetchStart when update button is clicked', () => {
    render(<SavedCity savedCity={createCity()} className="saved-city" dispatch={dispatch} />);

    fireEvent.click(screen.getByRole('button', { name: 'Обновить' }));

    expect(dispatch).toHaveBeenCalledWith({
      type: 'refetchStart',
      id: 'city-1',
    });
  });

  it('dispatches remove when delete button is clicked', () => {
    render(<SavedCity savedCity={createCity()} className="saved-city" dispatch={dispatch} />);

    fireEvent.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(dispatch).toHaveBeenCalledWith({
      type: 'remove',
      id: 'city-1',
    });
  });
});
