import { useState, type SubmitEvent, type ChangeEvent } from 'react';
import Button from './Button';

interface SearchProps {
  onSearch?: (query: string) => void;
}

const Search = ({ onSearch }: SearchProps) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (onSearch) {
      onSearch(query);
    }

    console.log(query);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  return (
    <form className="search_form" onSubmit={handleSubmit}>
      <input
        className="search__input"
        id="search-input"
        placeholder="Search something..."
        autoComplete="off"
        type="search"
        value={query}
        onChange={handleChange}
      />
      <Button className="search__button" type="submit">
        🔍
      </Button>
    </form>
  );
};

export default Search;
