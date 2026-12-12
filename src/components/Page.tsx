import { useState } from 'react';
import Header from './Header';
import Main from './Main';
import Saves from './Saves';

const Page = () => {
  const [query, setQuery] = useState('');
  const [fahrenheit, setFahrenheit] = useState(false);

  const getInputValue = (value: string) => {
    setQuery(value);
  };

  const changeFahrenheitFlag = () => {
    setFahrenheit(!fahrenheit);
  };

  return (
    <>
      <Header
        onSearch={getInputValue}
        isFahrenheit={fahrenheit}
        changeFahrenheit={changeFahrenheitFlag}
      />
      <Main city={query} tempType={fahrenheit} />
      <Saves />
    </>
  );
};

export default Page;
