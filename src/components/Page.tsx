import { useState } from 'react';
import Header from './Header';
import Main from './Main';
import Saves from './Saves';
import ErrorBoundary from './ErrorBoundary';

const Page = () => {
  const [query, setQuery] = useState('');
  const [fahrenheit, setFahrenheit] = useState(false);
  const [shouldThrow, setShouldThrow] = useState(false);

  const getInputValue = (value: string) => {
    setQuery(value);
  };

  const changeFahrenheitFlag = () => {
    setFahrenheit(!fahrenheit);
  };

  return (
    <ErrorBoundary onReset={() => setShouldThrow(false)}>
      <Header
        onSearch={getInputValue}
        isFahrenheit={fahrenheit}
        changeFahrenheit={changeFahrenheitFlag}
        onCrash={() => setShouldThrow(true)}
      />
      <Main city={query} tempType={fahrenheit} shouldThrow={shouldThrow} />
      <Saves />
    </ErrorBoundary>
  );
};

export default Page;
