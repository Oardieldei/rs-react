import type { SavedLocation } from '../types';

export type Action =
  | { type: 'add'; item: SavedLocation }
  | { type: 'remove'; id: string }
  | { type: 'refetchStart'; id: string }
  | { type: 'refetchSuccess'; id: string; weather: NonNullable<SavedLocation['weather']> }
  | { type: 'refetchError'; id: string; error: string };

export function savedReducer(state: SavedLocation[], action: Action): SavedLocation[] {
  switch (action.type) {
    case 'remove':
      return state.filter((item) => item.id !== action.id);
    case 'add': {
      const exists = state.some((item) => item.name === action.item.name);
      if (exists) {
        return state.map((item) =>
          item.name === action.item.name ? { ...item, ...action.item, id: item.id } : item,
        );
      }
      let trimmed = state;
      while (trimmed.length >= 5) trimmed = trimmed.slice(1);
      return [...trimmed, action.item];
    }
    case 'refetchStart':
      return state.map((item) =>
        item.id === action.id ? { ...item, status: 'loading', error: undefined } : item,
      );
    case 'refetchSuccess':
      return state.map((item) =>
        item.id === action.id
          ? { ...item, weather: action.weather, status: 'success', error: undefined }
          : item,
      );
    case 'refetchError':
      return state.map((item) =>
        item.id === action.id ? { ...item, status: 'error', error: action.error } : item,
      );
    default:
      return state;
  }
}
