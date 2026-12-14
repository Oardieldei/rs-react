import type { SavedLocation } from '../types';
import type { Action } from '../reducer/savedReducer';
import SavedCity from './SavedCity';

interface SavesProps {
  savedCities: SavedLocation[];
  dispatch: (action: Action) => void;
}

const Saves = (props: SavesProps) => {
  const { savedCities, dispatch } = props;
  return (
    <div className="saves">
      {savedCities.map((city) => (
        <SavedCity className="saves__item" key={city.id} savedCity={city} dispatch={dispatch} />
      ))}
    </div>
  );
};

export default Saves;
