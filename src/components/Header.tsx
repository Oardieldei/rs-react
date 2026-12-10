import Button from './Button';
import Search from './Search';

const Header = () => {
  return (
    <header className="header">
      <Search />
      <Button className="change_temp__button">°C</Button>
      <Button className="error__button">Error</Button>
    </header>
  );
};

export default Header;
