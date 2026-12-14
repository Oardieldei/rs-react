import { describe, expect, it } from 'vitest';
import { getWeatherLabel } from './getWeatherLabel';

describe('getWeatherLabel', () => {
  it.each([
    [0, 'Ясно'],
    [2, 'Облачно'],
    [3, 'Облачно'],
    [45, 'Туман'],
    [48, 'Туман'],
    [51, 'Дождь'],
    [61, 'Дождь'],
    [67, 'Дождь'],
    [71, 'Снег'],
    [77, 'Снег'],
    [80, 'Дождь'],
    [82, 'Дождь'],
    [85, 'Снег'],
    [86, 'Снег'],
    [95, 'Гроза'],
    [99, 'Гроза'],
    [100, 'Неизвестный тип погоды'],
  ])('code %i -> %s', (code, label) => {
    expect(getWeatherLabel(code)).toBe(label);
  });
});
