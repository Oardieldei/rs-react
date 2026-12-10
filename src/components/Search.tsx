import Button from './Button';

const Search = () => {
  return (
    <form className="search_form">
      <input
        className="search__input"
        id="search-input"
        placeholder="Search something..."
        autoComplete="off"
        type="search"
      />
      <Button className="search__button" type="submit">
        🔍
      </Button>
    </form>
  );
};

export default Search;
