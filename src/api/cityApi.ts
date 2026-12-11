interface GeocodingResponse {
  results?: Array<{
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
  }>;
}

function isRussianText(text: string): boolean {
  return /[а-яё]/iu.test(text);
}

export async function getCityInfo(cityName: string): Promise<GeocodingResponse> {
  const encodedCity = encodeURIComponent(cityName.trim());
  const isRu = isRussianText(cityName);
  const langParam = isRu ? '&language=ru' : '';

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedCity}&count=1${langParam}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  return response.json();
}
