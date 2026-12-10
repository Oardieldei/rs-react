import { useState } from 'react';
import Header from './Header';
import Main from './Main';
import Saves from './Saves';

const Page = () => {
  const [query, setQuery] = useState('');

  const getInputValue = (value: string) => {
    setQuery(value);
  };

  return (
    <>
      <Header onSearch={getInputValue} />
      <Main city={query} />
      <Saves />
    </>
  );
};

export default Page;
