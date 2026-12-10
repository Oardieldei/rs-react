import Button from './Button';
import Search from './Search';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

const Header = (props: HeaderProps) => {
  const { onSearch } = props;

  return (
    <header className="header">
      <Search onSearch={onSearch} />
      <Button className="change_temp__button">°C</Button>
      <Button className="error__button">Error</Button>
    </header>
  );
};

export default Header;
