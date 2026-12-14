import { savedReducer } from './savedReducer';
import type { SavedLocation } from '../types';

const london: SavedLocation = {
  id: '13',
  name: 'london',
  latitude: 2,
  longitude: 3,
  units: 'metric',
  status: 'success',
};

const astana: SavedLocation = {
  id: '133',
  name: 'astana',
  latitude: 2,
  longitude: 3,
  units: 'metric',
  status: 'success',
};

const omsk: SavedLocation = {
  id: '1113',
  name: 'omsk',
  latitude: 2,
  longitude: 3,
  units: 'metric',
  status: 'success',
};

const neverland: SavedLocation = {
  id: '11143',
  name: 'neverland',
  latitude: 2,
  longitude: 3,
  units: 'metric',
  status: 'success',
};

const kievAgain: SavedLocation = {
  id: '11143',
  name: 'kiev',
  latitude: 2,
  longitude: 3,
  units: 'metric',
  status: 'success',
};

const aFewCities: SavedLocation[] = [
  {
    id: '1',
    name: 'kiev',
    latitude: 2,
    longitude: 3,
    units: 'metric',
    status: 'success',
  },
  {
    id: '2',
    name: 'minsk',
    latitude: 213,
    longitude: 33,
    units: 'imperial',
    status: 'success',
  },
  {
    id: '3',
    name: 'moskow',
    latitude: 22.1,
    longitude: 3222,
    units: 'metric',
    status: 'success',
  },
];

const manyCities: SavedLocation[] = [
  {
    id: '1',
    name: 'kiev',
    latitude: 2,
    longitude: 3,
    units: 'metric',
    status: 'success',
  },
  {
    id: '2',
    name: 'minsk',
    latitude: 213,
    longitude: 33,
    units: 'imperial',
    status: 'success',
  },
  {
    id: '3',
    name: 'moskow',
    latitude: 22.1,
    longitude: 3222,
    units: 'metric',
    status: 'success',
  },
  {
    id: '13',
    name: 'london',
    latitude: 2,
    longitude: 3,
    units: 'metric',
    status: 'success',
  },
  {
    id: '133',
    name: 'astana',
    latitude: 2,
    longitude: 3,
    units: 'metric',
    status: 'success',
  },
  {
    id: '1113',
    name: 'omsk',
    latitude: 2,
    longitude: 3,
    units: 'metric',
    status: 'success',
  },
];

describe('savedReducer', () => {
  it('adds a new city to an empty list', () => {
    const result = savedReducer([], { type: 'add', item: london });
    expect(result).toEqual([london]);
  });

  it('removes a city from a list', () => {
    const result = savedReducer(aFewCities, { type: 'remove', id: '2' });
    expect(result).toEqual([
      {
        id: '1',
        name: 'kiev',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
      {
        id: '3',
        name: 'moskow',
        latitude: 22.1,
        longitude: 3222,
        units: 'metric',
        status: 'success',
      },
    ]);
  });

  it('does not remove city with wrong id from a list', () => {
    const result = savedReducer(aFewCities, { type: 'remove', id: '23' });
    expect(result).toEqual([
      {
        id: '1',
        name: 'kiev',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
      {
        id: '2',
        name: 'minsk',
        latitude: 213,
        longitude: 33,
        units: 'imperial',
        status: 'success',
      },
      {
        id: '3',
        name: 'moskow',
        latitude: 22.1,
        longitude: 3222,
        units: 'metric',
        status: 'success',
      },
    ]);
  });

  it('deletes first city when adding if a list length === 5', () => {
    const result1 = savedReducer(aFewCities, { type: 'add', item: london });
    const result2 = savedReducer(result1, { type: 'add', item: astana });
    const result3 = savedReducer(result2, { type: 'add', item: omsk });
    expect(result3).toEqual([
      {
        id: '2',
        name: 'minsk',
        latitude: 213,
        longitude: 33,
        units: 'imperial',
        status: 'success',
      },
      {
        id: '3',
        name: 'moskow',
        latitude: 22.1,
        longitude: 3222,
        units: 'metric',
        status: 'success',
      },
      {
        id: '13',
        name: 'london',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
      {
        id: '133',
        name: 'astana',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
      {
        id: '1113',
        name: 'omsk',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
    ]);
  });

  it('deletes cities when adding if a list length > 5', () => {
    const result = savedReducer(manyCities, { type: 'add', item: neverland });
    expect(result).toEqual([
      {
        id: '3',
        name: 'moskow',
        latitude: 22.1,
        longitude: 3222,
        units: 'metric',
        status: 'success',
      },
      {
        id: '13',
        name: 'london',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
      {
        id: '133',
        name: 'astana',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
      {
        id: '1113',
        name: 'omsk',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
      {
        id: '11143',
        name: 'neverland',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
    ]);
  });

  it('updates city info if it is already in the list', () => {
    const result = savedReducer(aFewCities, { type: 'add', item: kievAgain });
    expect(result).toEqual([
      {
        id: '1',
        name: 'kiev',
        latitude: 2,
        longitude: 3,
        units: 'metric',
        status: 'success',
      },
      {
        id: '2',
        name: 'minsk',
        latitude: 213,
        longitude: 33,
        units: 'imperial',
        status: 'success',
      },
      {
        id: '3',
        name: 'moskow',
        latitude: 22.1,
        longitude: 3222,
        units: 'metric',
        status: 'success',
      },
    ]);
  });

  it('sets loading status on refetchStart', () => {
    const result = savedReducer(aFewCities, { type: 'refetchStart', id: '2' });
    expect(result).toEqual([
      aFewCities[0],
      { ...aFewCities[1], status: 'loading', error: undefined },
      aFewCities[2],
    ]);
  });

  it('stores weather and success status on refetchSuccess', () => {
    const weather = { tempC: 10, code: 61, fetchedAt: 123 };
    const result = savedReducer(aFewCities, { type: 'refetchSuccess', id: '2', weather });
    expect(result).toEqual([
      aFewCities[0],
      { ...aFewCities[1], weather, status: 'success', error: undefined },
      aFewCities[2],
    ]);
  });

  it('sets error status and message on refetchError', () => {
    const result = savedReducer(aFewCities, {
      type: 'refetchError',
      id: '2',
      error: 'Город не найден',
    });
    expect(result).toEqual([
      aFewCities[0],
      { ...aFewCities[1], status: 'error', error: 'Город не найден' },
      aFewCities[2],
    ]);
  });
});
