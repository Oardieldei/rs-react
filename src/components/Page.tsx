import { useCallback, useState } from 'react';
import Header from './Header';
import Main from './Main';
import Saves from './Saves';
import ErrorBoundary from './ErrorBoundary';
import { savedReducer, type Action } from '../reducer/savedReducer';
import useLocalStorage from '../hooks/useLocalStorage';
import type { SavedLocation } from '../types';

const Page = () => {
  const [query, setQuery] = useState('');
  const [fahrenheit, setFahrenheit] = useState(false);
  const [shouldThrow, setShouldThrow] = useState(false);
  const [savedCities, setSavedCities] = useLocalStorage<SavedLocation[]>('saved-cities', []);

  const getInputValue = (value: string) => {
    setQuery(value);
  };

  const changeFahrenheitFlag = () => {
    setFahrenheit(!fahrenheit);
  };

  const dispatch = useCallback(
    (action: Action) => setSavedCities((prev) => savedReducer(prev, action)),
    [setSavedCities],
  );

  return (
    <ErrorBoundary onReset={() => setShouldThrow(false)}>
      <Header
        onSearch={getInputValue}
        isFahrenheit={fahrenheit}
        changeFahrenheit={changeFahrenheitFlag}
        onCrash={() => setShouldThrow(true)}
      />
      <Main city={query} tempType={fahrenheit} shouldThrow={shouldThrow} dispatch={dispatch} />
      <Saves savedCities={savedCities} dispatch={dispatch} />
    </ErrorBoundary>
  );
};

export default Page;
