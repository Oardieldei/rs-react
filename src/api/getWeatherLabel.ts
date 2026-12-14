export function getWeatherLabel(code: number): string {
  const weatherType =
    code < 2
      ? 'Ясно'
      : code < 45
        ? 'Облачно'
        : code < 51
          ? 'Туман'
          : code < 71
            ? 'Дождь'
            : code < 78
              ? 'Снег'
              : code < 85
                ? 'Дождь'
                : code < 95
                  ? 'Снег'
                  : code < 100
                    ? 'Гроза'
                    : 'Неизвестный тип погоды';
  return weatherType;
}
