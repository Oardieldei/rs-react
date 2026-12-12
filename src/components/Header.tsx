import Button from './Button';
import Search from './Search';

interface HeaderProps {
  onSearch?: (query: string) => void;
  isFahrenheit: boolean;
  changeFahrenheit?: () => void;
}

const Header = (props: HeaderProps) => {
  const { onSearch, isFahrenheit, changeFahrenheit } = props;

  const tempaBtnText = isFahrenheit ? '°F' : '°C';

  return (
    <header className="header">
      <Search onSearch={onSearch} />
      <Button className="change_temp__button" onClick={changeFahrenheit}>
        {tempaBtnText}
      </Button>
      <Button className="error__button">Error</Button>
    </header>
  );
};

export default Header;
